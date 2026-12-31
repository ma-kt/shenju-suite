const { contextBridge, ipcRenderer } = require("electron");
var appVersion = "";
try { appVersion = ipcRenderer.sendSync("get-app-version") || ""; } catch (e) {}
contextBridge.exposeInMainWorld("shenjuApp", {
  version: appVersion,
  isDesktop: true,
  onUpdate: function (cb) {
    if (typeof cb !== "function") return;
    ipcRenderer.on("update-state", function (_e, state) {
      try { cb(state); } catch (e) {}
    });
  },
  installUpdate: function () {
    ipcRenderer.send("update-install");
  },
  checkUpdate: function () {
    ipcRenderer.send("check-update");
  },
  skipVersion: function (v) {
    ipcRenderer.send("update-skip", v);
  },
  downloadFile: function (payload) {
    try { return ipcRenderer.invoke("download-file", payload); } catch (e) { return Promise.resolve({ ok: false, canceled: false, error: (e && e.message) || "" }); }
  },
  onDownload: function (cb) {
    if (typeof cb !== "function") return;
    ipcRenderer.on("download-state", function (_e, state) {
      try { cb(state); } catch (e) {}
    });
  }
});
