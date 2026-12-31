(function () {
  var KEY = "sj_theme";
  function current() { try { return localStorage.getItem(KEY) || "light"; } catch (e) { return "light"; } }
  function apply(mode) {
    var m = mode === "dark" ? "dark" : "light";
    try { localStorage.setItem(KEY, m); } catch (e) {}
    var r = document.documentElement;
    r.classList.remove("dm-theme-dark", "dm-theme-light");
    r.classList.add("dm-theme-" + m);
  }
  window.SJTheme = { current: current, apply: apply, toggle: function () { apply(current() === "dark" ? "light" : "dark"); } };
  apply(current());
})();

(function () {
  const S = window.SJ;
  if (!S) return;
  const root = S.root;
  S.attachViews({ mobile: S.mobile || null, desktop: S.desktop || null });
  root.addEventListener("click", S.onClick);
  root.addEventListener("input", S.onInput);
  root.addEventListener("keydown", S.onKeydown);
  root.addEventListener("change", S.onChange);
  if (window.MiniUI) window.MiniUI.init({ state: S.state, toast: S.toast });
  if (S.mode === "mobile" && S.mobile && S.mobile.bindMiniGesture) S.mobile.bindMiniGesture();
    S.start();
  startAutoUpdate();
})();

function startAutoUpdate() {
  var KEY = "sj_app_hash";
  var last = "";
  var first = true;
  var skip = 0;
  var started = false;
  function maybeReload(hash) {
    if (!hash) return;
    if (first) {
      first = false;
      last = hash;
      try { localStorage.setItem(KEY, last); } catch (e) {}
      return;
    }
    if (hash === last) return;
    try { localStorage.setItem(KEY, hash); } catch (e) {}
    if (!window.SJ || !SJ.state || !SJ.state.user || SJ.state.booting) {
      last = hash;
      return;
    }
    var el = document.activeElement;
    var typing = el && (el.tagName === "TEXTAREA" || el.tagName === "INPUT" || el.isContentEditable);
    if (typing && skip < 3) {
      skip++;
      return;
    }
    skip = 0;
    if (window.SJ && SJ.toast) SJ.toast("发现新版本，正在更新…");
    last = hash;
    location.reload();
  }
  function apply(d) {
    if (!d || !d.assetHash) return;
    maybeReload(d.assetHash);
  }
  function ping() {
    if (document.hidden) return;
    fetch("/api/app/version", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(apply)
      .catch(function () {});
  }
  function connectSSE() {
    if (typeof EventSource === "undefined") return false;
    var es = new EventSource("/api/app/updates");
    function onMsg(e) {
      try { maybeReload(JSON.parse(e.data).assetHash); } catch (err) {}
    }
    es.addEventListener("ready", onMsg);
    es.addEventListener("update", onMsg);
    es.onerror = function () {};
    return true;
  }
  function start() {
    if (started) return;
    started = true;
    connectSSE();
    setInterval(ping, 30000);
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) ping();
    });
    ping();
  }
  start();
}

/* ===== 深聚桌面更新提示横幅（跟随全局主题） ===== */
(function () {
  if (!window.shenjuApp || typeof window.shenjuApp.onUpdate !== "function") return;
  var bar = null, cur = null;
  function ensure() {
    if (bar) return bar;
    bar = document.createElement("div");
    bar.className = "sj-update-bar";
    bar.innerHTML =
      '<div class="sj-upd-inner">' +
      '<span class="sj-upd-icon">⟳</span>' +
      '<span class="sj-upd-text"></span>' +
      '<div class="sj-upd-prog"><div class="sj-upd-prog-fill"></div></div>' +
      '<span class="sj-upd-pct"></span>' +
      '<button class="sj-upd-btn primary" data-act="install">立即重启安装</button>' +
      '<button class="sj-upd-btn" data-act="later">稍后</button>' +
      '<button class="sj-upd-btn" data-act="skip">忽略此版本</button>' +
      '<button class="sj-upd-x" data-act="close" title="关闭">×</button>' +
      '</div>';
    document.body.appendChild(bar);
    bar.addEventListener("click", function (e) {
      var t = e.target.getAttribute("data-act");
      if (!t) return;
      if (t === "install") { try { window.shenjuApp.installUpdate(); } catch (err) {} hide(); }
      else if (t === "later") hide();
      else if (t === "skip") { if (cur && cur.version) { try { localStorage.setItem("sj_skip_ver", cur.version); window.shenjuApp.skipVersion(cur.version); } catch (err) {} } hide(); }
      else if (t === "close") hide();
    });
    return bar;
  }
  function show() { ensure().style.display = "flex"; }
  function hide() { if (bar) bar.style.display = "none"; }
  function txt(s) { var el = bar && bar.querySelector(".sj-upd-text"); if (el) el.textContent = s; }
  function pct(p) {
    var fill = bar && bar.querySelector(".sj-upd-prog-fill");
    var pp = bar && bar.querySelector(".sj-upd-pct");
    if (fill) fill.style.width = Math.max(0, Math.min(100, p)) + "%";
    if (pp) pp.textContent = p + "%";
  }
  function setMode(downloading, downloaded) {
    if (!bar) return;
    bar.querySelector(".sj-upd-prog").style.display = downloading ? "block" : "none";
    bar.querySelector(".sj-upd-pct").style.display = downloading ? "inline" : "none";
    var inst = bar.querySelector('[data-act="install"]');
    inst.style.display = downloaded ? "inline-block" : "inline-block";
    inst.textContent = downloaded ? "立即重启安装" : "立即更新";
    var skip = bar.querySelector('[data-act="skip"]');
    skip.style.display = downloaded ? "none" : "inline-block";
  }
  window.shenjuApp.onUpdate(function (st) {
    if (!st || !st.status) return;
    cur = st;
    var s = st.status;
    if (s === "available") {
      try { if (localStorage.getItem("sj_skip_ver") === st.version) { window.shenjuApp.skipVersion(st.version); return; } } catch (e) {}
      show(); txt("发现新版本 v" + (st.version || "") + "，正在准备下载…"); setMode(false, false); pct(0);
    } else if (s === "downloading") {
      show(); txt("正在下载更新 v" + (cur.version || "")); setMode(true, false); pct(st.percent || 0);
    } else if (s === "downloaded") {
      show(); txt("新版本 v" + (st.version || "") + " 已下载完成，点击安装即可使用"); setMode(false, true); pct(100);
    }
  });
  var css =
    ".sj-update-bar{position:fixed;top:12px;right:12px;z-index:2147483647;display:none;max-width:400px;background:var(--bg-card);color:var(--txt);border:1px solid var(--line);border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.18);font:13px/1.5 -apple-system,\"Segoe UI\",sans-serif;}" +
    ".sj-upd-inner{display:flex;align-items:center;gap:8px;padding:10px 12px;flex-wrap:wrap;}" +
    ".sj-upd-icon{color:var(--accent);font-weight:700;font-size:16px;}" +
    ".sj-upd-text{flex:1;min-width:150px;}" +
    ".sj-upd-prog{display:none;width:120px;height:6px;background:var(--line-soft);border-radius:3px;overflow:hidden;}" +
    ".sj-upd-prog-fill{height:100%;width:0;background:var(--accent);transition:width .25s;}" +
    ".sj-upd-pct{display:none;color:var(--txt-2);font-size:12px;min-width:34px;text-align:right;}" +
    ".sj-upd-btn{border:0;background:var(--line-soft);color:var(--txt);padding:5px 10px;border-radius:6px;cursor:pointer;font-size:12px;}" +
    ".sj-upd-btn:hover{background:var(--line);}" +
    ".sj-upd-btn.primary{background:var(--accent);color:#fff;}" +
    ".sj-upd-x{border:0;background:transparent;color:var(--txt-3);cursor:pointer;font-size:16px;line-height:1;padding:0 2px;}";
  var stEl = document.createElement("style"); stEl.textContent = css; document.head.appendChild(stEl);
})();
