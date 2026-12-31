const { app, BrowserWindow, shell, ipcMain, dialog } = require("electron");
const path = require("path");
const net = require("net");
const fs = require("fs");
const { autoUpdater } = require("electron-updater");

const SERVER_ENTRY = path.join(__dirname, "..", "server.js");
const ICON_PATH = path.join(__dirname, "icon.png");
let mainWin = null;
let serverPort = null;
let booting = false;
let pendingUpdate = null;
let lastDownloadDir = null;
const pendingSaves = Object.create(null);
function setupDownloads() {
  try {
    const { session } = require("electron");
    session.defaultSession.on("will-download", function (event, item, webContents) {
      let fn = "";
      try {
        fn = item.getFilename();
        let fp = null;
        try { const u = item.getURL(); if (u && pendingSaves[u]) { fp = pendingSaves[u]; delete pendingSaves[u]; } } catch (e) {}
        if (!fp) fp = path.join(lastDownloadDir || app.getPath("downloads"), fn);
        item.setSavePath(fp);
      } catch (e) { return; }
      try {
        const isVideo = /\.(mp4|mov|mkv|avi|flv|webm|m4v)$/i.test(fn);
        let last = 0;
        const send = function (st) {
          try { if (mainWin && !mainWin.isDestroyed()) mainWin.webContents.send("download-state", st); } catch (e) {}
        };
        send({ status: "start", filename: fn, isVideo: isVideo });
        item.on("updated", function (_e, state) {
          if (state !== "progressing") return;
          const total = item.getTotalBytes();
          const received = item.getReceivedBytes();
          const percent = total > 0 ? Math.round((received / total) * 100) : 0;
          const now = Date.now();
          if (now - last >= 400 || percent >= 100) {
            last = now;
            send({ status: "progress", filename: fn, isVideo: isVideo, received: received, total: total, percent: percent });
          }
        });
        item.once("done", function (_e, state) {
          send({ status: state === "completed" ? "done" : "fail", filename: fn, isVideo: isVideo, path: item.getSavePath() });
        });
      } catch (e) {}
    });
  } catch (e) {}
}

/* ---------- 热更新加强：静默下载 + 空闲自动安装 + UI 提示 + 退避重试 + 可切换更新源 ---------- */
function ud() { try { return app.getPath("userData"); } catch (e) { return ""; } }
function updateLogFile() { return path.join(ud(), "update.log"); }
function updateSkipFile() { return path.join(ud(), "update-skip.json"); }
function updateFeedFile() { return path.join(ud(), "update-feed.txt"); }
let updateFailCount = 0;
let updateBackoffTimer = null;
let updateLastCheck = 0;
let feedApplied = false;
function updateLog(msg) {
  try { fs.appendFileSync(updateLogFile(), "[" + new Date().toISOString() + "] " + msg + "\n"); } catch (e) {}
}
function readSkipVersion() {
  try { return (JSON.parse(fs.readFileSync(updateSkipFile(), "utf8") || "{}").version) || ""; } catch (e) { return ""; }
}
function writeSkipVersion(v) {
  try { fs.writeFileSync(updateSkipFile(), JSON.stringify({ version: v }), "utf8"); } catch (e) {}
}
function readFeedOverride() {
  try {
    var fromEnv = process.env.SHENJU_UPDATE_URL;
    if (fromEnv && (fromEnv.indexOf("http://") === 0 || fromEnv.indexOf("https://") === 0)) return fromEnv.trim();
    if (fs.existsSync(updateFeedFile())) {
      var t = (fs.readFileSync(updateFeedFile(), "utf8") || "").trim();
      if (t.indexOf("http://") === 0 || t.indexOf("https://") === 0) return t;
    }
  } catch (e) {}
  return "";
}
function applyFeedOverride() {
  var url = readFeedOverride();
  if (!url) return false;
  try {
    autoUpdater.setFeedURL({ provider: "generic", url: url.replace(/\/+$/, "") });
    updateLog("feed override -> " + url);
    return true;
  } catch (e) { updateLog("feed override failed: " + (e && e.message)); return false; }
}
function ensureFeed() { if (!feedApplied) { feedApplied = true; applyFeedOverride(); } }
function isAppIdle() {
  if (!mainWin || mainWin.isDestroyed()) return true;
  return mainWin.isMinimized() || !mainWin.isVisible() || !mainWin.isFocused();
}
function sendUpdate(state) {
  try {
    if (mainWin && !mainWin.isDestroyed()) {
      state.currentVersion = app.getVersion();
      mainWin.webContents.send("update-state", state);
    }
  } catch (e) {}
}
function checkForUpdates() {
  ensureFeed();
  var now = Date.now();
  if (now - updateLastCheck < 15000) return;
  updateLastCheck = now;
  updateLog("checkForUpdates");
  try {
    var p = autoUpdater.checkForUpdates();
    if (p && typeof p.catch === "function") p.catch(function () {});
  } catch (e) { updateLog("check error: " + (e && e.message)); }
}
function scheduleBackoffRetry() {
  if (updateBackoffTimer) { try { clearTimeout(updateBackoffTimer); } catch (e) {} }
  updateFailCount++;
  var sec = Math.min(600, 30 * Math.pow(2, Math.min(updateFailCount - 1, 5)));
  updateLog("backoff retry in " + sec + "s (fail=" + updateFailCount + ")");
  updateBackoffTimer = setTimeout(function () { updateBackoffTimer = null; checkForUpdates(); }, sec * 1000);
}
function tryInstallIfReady() {
  if (pendingUpdate && isAppIdle()) {
    var info = pendingUpdate;
    pendingUpdate = null;
    setTimeout(function () {
      try { autoUpdater.quitAndInstall(false, true); } catch (e) { updateLog("install failed: " + (e && e.message)); }
    }, 600);
  }
}
try {
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.autoDownload = true;
  autoUpdater.allowDowngrade = false;
  autoUpdater.on("checking-for-update", function () { updateLog("checking"); sendUpdate({ status: "checking" }); });
  autoUpdater.on("update-available", function (info) {
    updateFailCount = 0;
    var ver = info && info.version;
    updateLog("available v" + ver);
    if (ver && readSkipVersion() === ver) { updateLog("skipped v" + ver); sendUpdate({ status: "skipped", version: ver }); return; }
    sendUpdate({ status: "available", version: ver, releaseNotes: info && info.releaseNotes });
  });
  autoUpdater.on("update-not-available", function (info) { updateFailCount = 0; updateLog("latest"); sendUpdate({ status: "latest", version: info && info.version }); });
  autoUpdater.on("download-progress", function (p) {
    sendUpdate({ status: "downloading", percent: Math.round(p.percent || 0), bytesPerSecond: p.bytesPerSecond, total: p.total, transferred: p.transferred });
  });
  autoUpdater.on("update-downloaded", function (info) {
    pendingUpdate = info || true;
    updateLog("downloaded v" + (info && info.version));
    sendUpdate({ status: "downloaded", version: info && info.version, releaseNotes: info && info.releaseNotes });
    tryInstallIfReady();
  });
  autoUpdater.on("error", function (e) {
    var msg = (e && e.message) || String(e);
    updateLog("error: " + msg);
    sendUpdate({ status: "error", message: msg });
    scheduleBackoffRetry();
  });
} catch (e) { updateLog("init error: " + (e && e.message)); }
ipcMain.on("get-app-version", function (e) { try { e.returnValue = app.getVersion(); } catch (err) { e.returnValue = ""; } });
ipcMain.on("update-install", function () { tryInstallIfReady(); });
ipcMain.on("check-update", function () { checkForUpdates(); });
ipcMain.on("update-skip", function (_e, v) { if (v) { writeSkipVersion(String(v)); updateLog("skip v" + v); } });
ipcMain.handle("download-file", async function (_e, payload) {
  try {
    const url = String((payload && payload.url) || "");
    if (!url) return { ok: false, canceled: false, error: "empty url" };
    const filename = String((payload && payload.filename) || "download").replace(/[\\/:*?"<>|]/g, "_").slice(0, 180) || "download";
    const isVideo = !!(payload && payload.isVideo);
    const ext = (path.extname(filename) || "").replace(/^\./, "").toLowerCase();
    const filters = ext
      ? [{ name: isVideo ? "视频" : "文件", extensions: [ext] }]
      : (isVideo
        ? [{ name: "视频", extensions: ["mp4", "mov", "mkv", "avi", "flv", "webm", "m4v"] }]
        : [{ name: "所有文件", extensions: ["*"] }]);
    const defaultDir = lastDownloadDir || app.getPath("downloads");
    const r = await dialog.showSaveDialog(mainWin, { title: "保存到…", defaultPath: path.join(defaultDir, filename), filters: filters });
    if (r.canceled || !r.filePath) return { ok: false, canceled: true };
    try { lastDownloadDir = path.dirname(r.filePath); } catch (e) {}
    pendingSaves[url] = r.filePath;
    if (mainWin && !mainWin.isDestroyed()) mainWin.webContents.downloadURL(url);
    return { ok: true, path: r.filePath };
  } catch (e) { return { ok: false, canceled: false, error: (e && e.message) || "" }; }
});

function extractDocx(argv) {
  for (let i = 1; i < argv.length; i++) {
    const a = argv[i];
    if (typeof a === "string" && /\.docx$/i.test(a)) {
      try {
        const r = path.resolve(a);
        if (fs.existsSync(r)) return r;
      } catch (e) {}
    }
  }
  return null;
}

const initialFile = extractDocx(process.argv);

const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on("second-instance", function (event, argv) {
    const f = extractDocx(argv);
    if (f) openLocalFile(f);
    if (mainWin) {
      if (mainWin.isMinimized()) mainWin.restore();
      mainWin.focus();
    } else {
      createMainWin();
    }
  });
}

function baseUrl() { return "http://127.0.0.1:" + serverPort; }

function portFree(p) {
  return new Promise(function (resolve) {
    const srv = net.createServer();
    srv.once("error", function () { resolve(false); });
    srv.once("listening", function () { srv.close(function () { resolve(true); }); });
    srv.listen(p);
  });
}

async function pickPort() {
  for (let p = 5050; p < 5130; p++) { if (await portFree(p)) return p; }
  return 5050;
}

function startServer(port) {
  process.env.PORT = String(port);
  process.env.SHENJU_DATA_DIR = app.getPath("userData");
  process.env.PUBLIC_BASE = "";
  delete require.cache[require.resolve(SERVER_ENTRY)];
  require(SERVER_ENTRY);
  serverPort = port;
}

function waitForPort(port, timeout) {
  return new Promise(function (resolve, reject) {
    const start = Date.now();
    (function check() {
      const sock = net.connect({ port: port, host: "127.0.0.1" });
      sock.on("connect", function () { sock.destroy(); resolve(true); });
      sock.on("error", function () {
        sock.destroy();
        if (Date.now() - start > timeout) reject(new Error("server boot timeout"));
        else setTimeout(check, 120);
      });
    })();
  });
}

function commonWebPrefs() {
  return {
    contextIsolation: true,
    nodeIntegration: false,
    sandbox: true,
    preload: path.join(__dirname, "preload.js")
  };
}

function createMainWin() {
  if (mainWin) return mainWin;
  mainWin = new BrowserWindow({
    width: 1280, height: 820, minWidth: 900, minHeight: 600,
    title: "深聚",
    icon: ICON_PATH,
    autoHideMenuBar: true,
    backgroundColor: "#ffffff",
    show: false,
    webPreferences: commonWebPrefs()
  });
  mainWin.once("ready-to-show", function () { try { if (!mainWin.isMaximized()) mainWin.maximize(); mainWin.show(); } catch (e) {} });
  mainWin.loadURL(baseUrl() + "/desktop");
  mainWin.on("closed", function () { mainWin = null; });
  mainWin.on("minimize", function () { checkForUpdates(); tryInstallIfReady(); });
  mainWin.on("hide", function () { checkForUpdates(); tryInstallIfReady(); });
  mainWin.on("blur", function () { setTimeout(tryInstallIfReady, 2500); });
  mainWin.on("focus", function () { if (Date.now() - updateLastCheck > 5 * 60 * 1000) checkForUpdates(); });
  mainWin.on("restore", function () { checkForUpdates(); tryInstallIfReady(); });
  mainWin.webContents.setWindowOpenHandler(function (d) {
    if (d.url && /^https?:/i.test(d.url)) { shell.openExternal(d.url); }
    return { action: "deny" };
  });
  return mainWin;
}

function openLocalFile(absPath) {
  if (!serverPort) return;
  const win = new BrowserWindow({
    width: 1120, height: 800, minWidth: 720, minHeight: 520,
    title: path.basename(absPath) + " - 深聚办公",
    icon: ICON_PATH,
    autoHideMenuBar: true,
    backgroundColor: "#ffffff",
    show: false,
    webPreferences: commonWebPrefs()
  });
  win.once("ready-to-show", function () { try { win.show(); } catch (e) {} });
  win.loadURL(baseUrl() + "/office-local?file=" + encodeURIComponent(absPath));
  win.webContents.setWindowOpenHandler(function (d) {
    if (d.url && /^https?:/i.test(d.url)) { shell.openExternal(d.url); }
    return { action: "deny" };
  });
}

async function boot() {
  if (booting) return;
  booting = true;
  setupDownloads();
  const port = await pickPort();
  startServer(port);
  try { await waitForPort(port, 10000); } catch (e) {}
  if (initialFile) openLocalFile(initialFile);
  else createMainWin();
  // 启动后 2 秒静默检查；之后每 1 分钟静默检查
  setTimeout(checkForUpdates, 2000);
  setInterval(checkForUpdates, 10 * 60 * 1000);
}

app.whenReady().then(boot);

app.on("activate", function () {
  if (BrowserWindow.getAllWindows().length === 0) {
    if (serverPort) createMainWin(); else boot();
  }
});

app.on("window-all-closed", function () {
  if (process.platform !== "darwin") app.quit();
});
