window.ic = window.ic || function (n) {
  var a = {
    "x": ["M18 6 6 18", "M6 6l12 12"],
    "check": ["M20 6 9 17l-5-5"],
    "check-circle": ["M22 11.08V12a10 10 0 1 1-5.93-9.14", "m9 11 3 3L22 4"],
    "search": ["m21 21-4.3-4.3", "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z"],
    "message-circle": ["M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z", "M8 10h8", "M8 14h5"],
    "users": ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 7a4 4 0 1 0 0 8 4 4 0 0 0 0-8z", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
    "chevron-down": ["m6 9 6 6 6-6"],
    "chevron-up": ["m18 15-6-6-6 6"],
    "chevron-left": ["m15 18-6-6 6-6"],
    "chevron-right": ["m9 18 6-6-6-6"],
    "corner-up-left": ["M9 14l-4-4 4-4", "M5 10h11a4 4 0 0 1 4 4v6"],
    "volume-2": ["M11 5 6 9H2v6h4l5 4V5z", "M15.54 8.46a5 5 0 0 1 0 7.07", "M19.07 4.93a10 10 0 0 1 0 14.14"],
    "file-text": ["M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z", "M14 2v6h6", "M16 13H8", "M16 17H8", "M10 9H8"],
    "log-out": ["M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4", "m16 17 5-5-5-5", "M21 12H9"],
    "megaphone": ["m3 11 18-5v12L3 14v-3z", "M11.6 16.8a3 3 0 1 1-5.8-1.6"],
    "pen": ["M12 20h9", "M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"],
    "trash": ["M3 6h18", "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6", "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2", "m10 11 6 6", "m16 11-6 6"],
    "coins": ["M8 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", "M18.09 10.37A6 6 0 1 1 10.34 18", "M7 6h1v4", "m16.71 13.88.7.71-2.82 2.82"],
    "gift": ["M20 12v10H4V12", "M2 7h20v5H2z", "M12 22V7", "M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z", "M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"],
    "clipboard-list": ["M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2", "M9 2h6v4H9z", "M8 12h2", "M8 16h2", "M14 12h2", "M14 16h2"],
    "settings": ["M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
    "building": ["M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z", "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2", "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2", "M10 6h4", "M10 10h4", "M10 14h4", "M10 18h4"],
    "eye": ["M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z", "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
    "video": ["m22 8-6 4 6 4V8Z", "M14 6H4a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2z"],
    "package": ["m7.5 4.27 9 5.15", "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z", "m3.3 7 8.7 5 8.7-5", "M12 22V12"],
    "puzzle": ["M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 1.998c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02Z"],
    "rocket": ["M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z", "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z", "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0", "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"],
    "key": ["m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4", "m21 2-9.6 9.6", "M17.6 16.6 18 14l-5 5H8v2l3 3 2-2 2.6 2.6a2 2 0 0 0 2.8 0l2.2-2.2a2 2 0 0 0 0-2.8z"],
    "bar-chart": ["M3 3v18h18", "M7 16v-5", "M12 16V8", "M17 16v-3"],
    "music": ["M9 18V5l12-2v13", "M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z", "M21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"],
    "grid": ["M3 3h7v7H3z", "M14 3h7v7h-7z", "M14 14h7v7h-7z", "M3 14h7v7H3z"],
    "gamepad": ["M6 12h4", "M8 10v4", "M15 13h.01", "M18 11h.01", "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"],
    "user": ["M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"],
    "bell": ["M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9", "M10.3 21a1.94 1.94 0 0 0 3.4 0"],
    "home": ["m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z", "M9 22V12h6v10"],
    "menu": ["M4 6h16", "M4 12h16", "M4 18h16"],
    "arrow-left": ["m12 19-7-7 7-7", "M19 12H5"],
    "shopping-cart": ["M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z", "M3 6h18", "M16 10a4 4 0 0 1-8 0"],
    "wrench": ["M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"],
    "sparkle": ["M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z"],
    "book-open": ["M12 7v14", "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"],
    "pause": ["M8 5v14", "M16 5v14"],
    "play": ["M6 4l14 8-14 8z"],
    "skip-back": ["M19 20 9 12l10-8v16z", "M5 19V5"],
    "skip-forward": ["M5 4l10 8-10 8V4z", "M19 5v14"]
  };
  var p = a[n];
  if (!p) return n;
  var d = '';
  for (var i = 0; i < p.length; i++) d += '<path d="' + p[i] + '"/>';
  return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
};



(function () {
  "use strict";

  var SCHOOL_NAME = "广东省汕头市潮阳区贵屿中学 2026-2027 学年度 八年级（1）（2）班 道德与法治";
  var SCHOOL_FULL = "贵屿中学 · 道德与法治网";
  var SCHOOL_SHORT = "贵屿中学 · 八（1）（2）班 道法";
  var TOAST = function () {};
  var APP_STATE = null;
  var LAYER = null;
  var RENDER = function () { paint(); };
  var STYLES_INJECTED = false;

  var MINI_APPS = [
    { id: "guiyu", name: "贵屿中学·道德与法治网", sub: "八（1）（2）班 · 背诵作业平台", icon: window.ic("book-open"), color: "#2563eb", ready: true, full: SCHOOL_NAME, keywords: ["道法", "贵屿", "八年级", "背诵", "作业", "道德与法治"] },
    { id: "soon-read", name: "课文朗读", sub: "敬请期待", icon: window.ic("volume-2"), color: "#059669", ready: false, full: "", keywords: ["朗读", "课文"] },
    { id: "soon-exam", name: "在线测验", sub: "敬请期待", icon: window.ic("clipboard-list"), color: "#d97706", ready: false, full: "", keywords: ["测验", "考试"] }
  ];

  var ROLE_LABEL = { student: "组员", A: "A级课代表", B: "B级课代表", C: "组长" };
  var ROLE_BADGE = { student: "组员", A: "A级", B: "B级", C: "组长" };
  var ROLE_DESC = { A: "管理两班全部事务", B: "仅管理 801 班", C: "仅管理本组", student: "仅查看本人" };
  var CLASS_LABEL = { "801": "八年级（1）班", "802": "八年级（2）班" };
  var CLASS_IDS = ["801", "802"];

  var TYPE_META = {
    dictation: { label: "默写·自行准备", short: "默写", color: "#2563eb", upload: false, icon: "pen" },
    written: { label: "书面作业", short: "书面", color: "#7c3aed", upload: false, icon: "file-text" },
    video: { label: "背诵视频", short: "视频", color: "#dc2626", upload: true, icon: "video" },
    recite: { label: "背诵任务", short: "背诵", color: "#059669", upload: false, icon: "check-circle" }
  };
  var TYPE_IDS = ["dictation", "written", "video", "recite"];

  var STATUS_META = {
    published: { label: "已发布", cls: "good" },
    pending: { label: "待发布", cls: "" },
    withdrawn: { label: "已撤回", cls: "bad" },
    rejected: { label: "已驳回", cls: "bad" },
    approved: { label: "已通过", cls: "good" }
  };
  var SUB_STATUS = {
    pending: { label: "待审核", cls: "" },
    approved: { label: "已通过", cls: "good" },
    rejected: { label: "已驳回", cls: "bad" }
  };
  var NOTIF_META = {
    assignment: { label: "作业", color: "#2563eb", icon: "file-text" },
    recite: { label: "背诵", color: "#059669", icon: "check-circle" },
    video: { label: "视频", color: "#dc2626", icon: "video" },
    joint: { label: "审批", color: "#d97706", icon: "clipboard-list" },
    info: { label: "通知", color: "#64748b", icon: "bell" }
  };

  var LESSONS = [
    "第1课 踏上强国之路", "第2课 创新驱动发展", "第3课 追求民主价值", "第4课 建设法治中国",
    "第5课 守望精神家园", "第6课 建设美丽中国", "第7课 中华一家亲", "第8课 中国人 中国梦",
    "第9课 树立总体国家安全观", "第10课 建设美好祖国", "第11课 踏上新征程", "第12课 走向未来的少年"
  ];
  function frameCodes() { var out = []; for (var l = 1; l <= 12; l++) for (var b = 1; b <= 2; b++) out.push(l + "." + b); return out; }
  function lessonOf(code) { var p = String(code).split("."); return LESSONS[(Number(p[0]) || 1) - 1] || ""; }
  function frameName(code) { var p = String(code).split("."); var l = Number(p[0]) || 1, b = Number(p[1]) || 1; return "第" + l + "课 第" + (b === 1 ? "一" : "二") + "框题"; }

  var CAPTCHA_STYLE = [
    ".mi-cap{margin:14px 0;padding:12px;background:#f8fafc;border-radius:10px;border:1px solid #e2e8f0;}",
    ".mi-cap-tip{font-size:12px;color:#64748b;margin-bottom:8px;}",
    ".mi-cap-canvas{display:block;width:100%;height:auto;border-radius:8px;background:linear-gradient(120deg,#93c5fd,#a5f3fc);}",
    ".mi-cap-track{position:relative;margin-top:10px;height:40px;background:#e2e8f0;border-radius:20px;overflow:hidden;}",
    ".mi-cap-slider{position:absolute;left:0;top:0;width:46px;height:40px;border-radius:20px;background:#2563eb;color:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;cursor:pointer;touch-action:none;user-select:none;}",
    ".mi-cap-slider.drag{background:#1d4ed8;}",
    ".mi-cap-track.tip-ok{background:#dcfce7;}.mi-cap-track.tip-ok .mi-cap-slider{background:#16a34a;}",
    ".mi-cap-track.tip-bad{background:#fee2e2;}.mi-cap-track.tip-bad .mi-cap-slider{background:#dc2626;}"
  ].join("");

  var PAGE_STYLE = [
    ".mi-steps{display:flex;gap:6px;margin:10px 0 14px;}",
    ".mi-step{flex:1;height:6px;border-radius:3px;background:#e2e8f0;}",
    ".mi-step.on{background:#2563eb;}",
    ".mi-tiles{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px;}",
    ".mi-tile{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px 12px;text-align:left;cursor:pointer;}",
    ".mi-tile:active{transform:scale(.98);}",
    ".mi-tile-ico{width:38px;height:38px;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;margin-bottom:8px;}",
    ".mi-tile b{display:block;font-size:15px;color:#0f172a;}",
    ".mi-tile span{font-size:12px;color:#64748b;}",
    ".mi-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0;}",
    ".mi-chip{padding:4px 10px;border-radius:999px;background:#f1f5f9;color:#475569;font-size:12px;border:1px solid transparent;cursor:pointer;}",
    ".mi-chip.active{background:#2563eb;color:#fff;}",
    ".mi-chip.ghost{background:#fff;border-color:#cbd5e1;}",
    ".mi-mx{overflow:auto;border:1px solid #e2e8f0;border-radius:10px;background:#fff;}",
    ".mi-mx table{border-collapse:collapse;width:max-content;min-width:100%;}",
    ".mi-mx th,.mi-mx td{border:1px solid #e2e8f0;padding:4px 6px;font-size:11px;text-align:center;white-space:nowrap;}",
    ".mi-mx th{background:#f8fafc;color:#475569;position:sticky;top:0;}",
    ".mi-mx td.name{text-align:left;position:sticky;left:0;background:#fff;z-index:1;font-weight:600;}",
    ".mi-mx th.name{position:sticky;left:0;background:#f8fafc;z-index:2;}",
    ".mi-cell-dot{width:22px;height:22px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;font-size:12px;}",
    ".mi-cell-dot.on{background:#dcfce7;color:#16a34a;}",
    ".mi-cell-dot.off{background:#f1f5f9;color:#cbd5e1;cursor:pointer;}",
    ".mi-cell-dot.self{background:#dbeafe;color:#2563eb;}",
    ".mi-modal-mask{position:fixed;inset:0;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;z-index:999;padding:16px;}",
    ".mi-modal{background:#fff;border-radius:14px;width:100%;max-width:420px;max-height:86vh;overflow:auto;padding:16px;}",
    ".mi-modal h3{margin:0 0 8px;font-size:16px;}",
    ".mi-modal-foot{display:flex;gap:8px;justify-content:flex-end;margin-top:12px;}",
    ".mi-up{margin:10px 0;border:1px dashed #cbd5e1;border-radius:10px;padding:12px;text-align:center;background:#f8fafc;}",
    ".mi-up video{max-width:100%;border-radius:8px;}",
    ".mi-bar{height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden;margin-top:8px;}",
    ".mi-bar i{display:block;height:100%;background:#2563eb;width:0;}",
    ".mi-meta{font-size:12px;color:#64748b;margin-top:4px;}",
    ".mi-frame-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:8px;}",
    ".mi-frame-card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:10px;cursor:pointer;}",
    ".mi-frame-card .code{font-weight:700;color:#0f172a;}",
    ".mi-frame-card .nm{font-size:11px;color:#64748b;margin-top:2px;}",
    ".mi-frame-card.on{border-color:#16a34a;background:#f0fdf4;}",
    ".mi-frame-card.on .code{color:#16a34a;}",
    ".mi-kv{display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #f1f5f9;font-size:13px;}",
    ".mi-kv b{color:#0f172a;}",
    ".mi-kv span{color:#64748b;}",
    ".mi-tabs{display:flex;gap:2px;border-bottom:1px solid #e2e8f0;margin-bottom:10px;}",
    ".mi-tabs .mi-tab2{padding:8px 12px;font-size:13px;color:#64748b;border-bottom:2px solid transparent;cursor:pointer;}",
    ".mi-tabs .mi-tab2.active{color:#2563eb;border-bottom-color:#2563eb;font-weight:600;}",
    ".mi-pill{display:inline-block;padding:2px 8px;border-radius:999px;font-size:11px;font-weight:600;}",
    ".mi-pill.good{background:#dcfce7;color:#16a34a;}",
    ".mi-pill.bad{background:#fee2e2;color:#dc2626;}",
    ".mi-pill.info{background:#dbeafe;color:#2563eb;}",
    ".mi-pill.warn{background:#fef3c7;color:#d97706;}",
    ".mi-pill.muted{background:#f1f5f9;color:#64748b;}",
    ".mi-video-card{background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:12px;margin-bottom:10px;}",
    ".mi-video-card video{width:100%;border-radius:8px;background:#000;}",
    ".mi-grid-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;}",
    ".mi-hero{background:linear-gradient(135deg,#2563eb,#7c3aed);color:#fff;border-radius:14px;padding:16px;margin-bottom:12px;}",
    ".mi-hero b{font-size:17px;}",
    ".mi-hero p{margin:4px 0 0;opacity:.9;font-size:12px;}",
    ".mi-ring{width:120px;height:120px;border-radius:50%;background:conic-gradient(#16a34a var(--p,0%),#e2e8f0 0);display:flex;align-items:center;justify-content:center;margin:0 auto;}",
    ".mi-ring i{width:96px;height:96px;border-radius:50%;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font-style:normal;}",
    ".mi-ring b{font-size:22px;color:#0f172a;}",
    ".mi-ring span{font-size:11px;color:#64748b;}"
  ].join("");

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function escAttr(s) { return esc(s); }
  function trunc(s, n) { s = String(s == null ? "" : s); return s.length > n ? s.slice(0, n) + "…" : s; }

  function fmtTime(ts) {
    if (!ts) return "—";
    var d = new Date(Number(ts));
    if (isNaN(d.getTime())) return "—";
    function p(n) { return n < 10 ? "0" + n : "" + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate()) + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }
  function fmtDate(ts) {
    if (!ts) return "—";
    var d = new Date(Number(ts)); if (isNaN(d.getTime())) return "—";
    function p(n) { return n < 10 ? "0" + n : "" + n; }
    return d.getFullYear() + "-" + p(d.getMonth() + 1) + "-" + p(d.getDate());
  }
  function fmtCountdown(ts) {
    if (!ts) return "";
    var diff = Number(ts) - Date.now();
    if (diff <= 0) return "已截止";
    var d = Math.floor(diff / 86400000), h = Math.floor(diff % 86400000 / 3600000), m = Math.floor(diff % 3600000 / 60000);
    if (d > 0) return "剩 " + d + " 天 " + h + " 小时";
    if (h > 0) return "剩 " + h + " 小时 " + m + " 分";
    return "剩 " + m + " 分钟";
  }
  function fmtSize(b) {
    b = Number(b) || 0;
    if (b < 1024) return b + " B";
    if (b < 1048576) return (b / 1024).toFixed(1) + " KB";
    return (b / 1048576).toFixed(1) + " MB";
  }
  function roleBadgeHtml(role) {
    var r = ROLE_BADGE[role] || "";
    return r ? '<span class="mi-badge">' + esc(r) + '</span>' : "";
  }
  function typePillHtml(type) {
    var t = TYPE_META[type] || { short: type, color: "#64748b" };
    return '<span class="mi-pill" style="background:' + t.color + '1a;color:' + t.color + '">' + esc(t.short) + '</span>';
  }
  function statusPillHtml(status) {
    var s = STATUS_META[status] || { label: status, cls: "muted" };
    return '<span class="mi-pill ' + (s.cls || "muted") + '">' + esc(s.label) + '</span>';
  }
  function subStatusPill(st) {
    var s = SUB_STATUS[st] || { label: st, cls: "muted" };
    return '<span class="mi-pill ' + (s.cls || "muted") + '">' + esc(s.label) + '</span>';
  }
  function emptyHtml(icon, text) {
    return '<div class="mi-empty">' + window.ic(icon || "inbox") + '<br>' + esc(text || "暂无数据") + '</div>';
  }
  function loadingHtml() { return '<div class="mi-loading">加载中…</div>'; }
  function skeletonHtml(n) { var h = '<div class="mi-loading">加载中…</div>'; return h; }
  function pct(a, b) { b = Number(b) || 0; if (!b) return 0; return Math.round(Number(a) / b * 100); }

  function canManage(session) { return !!(session && session.role && session.role !== "student"); }
  function canReview(session) { return !!(session && (session.role === "A" || session.role === "B" || session.role === "C")); }
  function canManageClass(session, classId) {
    if (!session) return false;
    if (session.role === "A") return true;
    if (session.role === "B") return classId === "801";
    if (session.role === "C") return session.classId === classId;
    return false;
  }
  function canPassStudent(session, targetAcc) {
    if (!session || !targetAcc) return false;
    if (session.role === "A") return true;
    if (session.role === "B") return targetAcc.classId === "801";
    if (session.role === "C") return targetAcc.classId === session.classId && targetAcc.groupNo === session.groupNo;
    return false;
  }
  function managedClasses(session) {
    if (!session) return [];
    if (session.role === "A") return ["801", "802"];
    if (session.role === "B") return ["801"];
    return [session.classId];
  }

  function api(method, url, body) {
    var opt = { method: method, credentials: "same-origin", headers: {} };
    if (body !== undefined && body !== null) {
      opt.headers["Content-Type"] = "application/json";
      opt.body = JSON.stringify(body);
    }
    return fetch(url, opt).then(function (r) {
      return r.text().then(function (t) {
        var d = null;
        try { d = t ? JSON.parse(t) : {}; } catch (e) { d = { _raw: t }; }
        if (!r.ok) { var err = (d && d.error) || ("HTTP " + r.status); throw new Error(err); }
        return d;
      });
    });
  }
  function apiUpload(url, file, onProgress) {
    return new Promise(function (resolve, reject) {
      var xhr = new XMLHttpRequest();
      xhr.open("POST", url, true);
      xhr.withCredentials = true;
      xhr.onload = function () {
        var d = {};
        try { d = JSON.parse(xhr.responseText || "{}"); } catch (e) { d = { _raw: xhr.responseText }; }
        if (xhr.status >= 200 && xhr.status < 300) resolve(d);
        else reject(new Error((d && d.error) || ("HTTP " + xhr.status)));
      };
      xhr.onerror = function () { reject(new Error("上传失败，请检查网络")); };
      if (onProgress && xhr.upload) xhr.upload.onprogress = function (e) { if (e.lengthComputable) onProgress(Math.round(e.loaded / e.total * 100)); };
      xhr.send(file);
    });
  }

  function M() { return APP_STATE && APP_STATE.mini; }

  function ensureStyles() {
    if (STYLES_INJECTED || !document.head) return;
    STYLES_INJECTED = true;
    var s = document.createElement("style");
    s.textContent = CAPTCHA_STYLE + PAGE_STYLE;
    document.head.appendChild(s);
  }

  function baseState() {
    return {
      open: false, appId: null, search: "", loading: false, error: "", info: "",
      authMode: "login", authStep: 1,
      form: { classId: "", studentNo: "", name: "", displayName: "", password: "", captchaToken: "", captchaX: 0 },
      roster: null, rosterLoading: false,
      captcha: null, capX: 0, capBusy: false,
      session: null, screen: "auth", home: null, activeTab: "home",
      assignments: null, asgFilter: { type: "", status: "" }, asgLoading: false,
      assignment: null, asgId: "", asgLoading: false,
      editor: { type: "dictation", title: "", content: "", classIds: [], frameCode: "", deadline: "", joint: false, jointAutoHours: 24, sending: false },
      sets: null, setsLoading: false, setCode: "", setList: null,
      frames: null, framesLoading: false,
      myProgress: null, myProgLoading: false,
      matrix: null, mxFilter: { classId: "", groupNo: 0 }, mxLoading: false, mxExportText: "",
      submissions: null, subLoading: false,
      review: { tab: "pending", list: null, loading: false, rejectId: "", rejectNote: "", detail: null },
      notifications: null, notifLoading: false,
      reports: null, reportsLoading: false,
      video: { uploading: false, progress: 0, videoId: "", size: 0, error: "", preview: "" },
      submitText: "",
      modal: null
    };
  }

  function init(opts) {
    TOAST = (opts && opts.toast) || TOAST;
    APP_STATE = opts && opts.state;
    var m = APP_STATE.mini || {};
    var base = baseState();
    Object.keys(base).forEach(function (k) { if (m[k] === undefined) m[k] = base[k]; });
    if (!m.form) m.form = base.form;
    if (!m.asgFilter) m.asgFilter = base.asgFilter;
    if (!m.editor) m.editor = base.editor;
    if (!m.mxFilter) m.mxFilter = base.mxFilter;
    if (!m.review) m.review = base.review;
    if (!m.video) m.video = base.video;
    APP_STATE.mini = m;
    ensureStyles();
    ensureLayer();
    bindLayer();
    paint();
  }

  function ensureLayer() {
    if (LAYER && LAYER.parentNode) return LAYER;
    LAYER = document.createElement("div");
    LAYER.className = "mi-layer";
    document.body.appendChild(LAYER);
    return LAYER;
  }

  function paint() {
    if (!APP_STATE || !APP_STATE.mini) return;
    var layer = ensureLayer();
    var m = M();
    if (!m.open) { layer.innerHTML = ""; layer.classList.remove("on"); return; }
    layer.classList.add("on");
    var inner = m.appId ? shellHtml() : centerHtml();
    layer.innerHTML = '<div class="mi-overlay">' + inner + "</div>";
    if (!m.appId) applySearchFilter(m.search);
    afterPaint();
  }

  function RENDER_FN() { paint(); }
  function fail(msg) { var m = M(); if (!m) return; m.error = msg; m.info = ""; RENDER(); }
  function done(msg) { var m = M(); if (!m) return; m.error = ""; m.info = msg; RENDER(); setTimeout(function () { var mm = M(); if (mm && mm.info === msg) { mm.info = ""; RENDER(); } }, 2600); }
  function toast(msg) { if (TOAST) TOAST(msg); }

  function afterPaint() {
    var m = M(); if (!m) return;
    if (m.appId === "guiyu" && m.screen === "auth" && m.authStep === 4 && m.captcha) mountSlider();
    restoreInputs();
  }
  function restoreInputs() {
    if (!LAYER) return;
    var m = M(); if (!m) return;
    var set = function (sel, val) { var el = LAYER.querySelector(sel); if (el && document.activeElement !== el) el.value = val == null ? "" : val; };
    set('[data-mf="miniSearch"]', m.search);
    set('[data-mf="auth.password"]', m.form ? m.form.password : "");
    set('[data-mf="ed.title"]', m.editor ? m.editor.title : "");
    set('[data-mf="ed.content"]', m.editor ? m.editor.content : "");
    set('[data-mf="ed.deadline"]', m.editor ? m.editor.deadline : "");
    set('[data-mf="ed.jointHours"]', m.editor ? m.editor.jointAutoHours : "");
    set('[data-mf="submit.text"]', m.submitText);
    set('[data-mf="reject.note"]', m.review ? m.review.rejectNote : "");
  }

  function bindLayer() {
    var layer = ensureLayer();
    if (layer.getAttribute("data-bound")) return;
    layer.setAttribute("data-bound", "1");
    layer.addEventListener("click", function (e) {
      var el = e.target.closest ? e.target.closest("[data-mia]") : null;
      if (!el) {
        var mask = e.target.closest ? e.target.closest(".mi-overlay") : null;
        if (mask && !e.target.closest(".mi-center") && !e.target.closest(".mi-app")) closeCenter();
        return;
      }
      action(el.getAttribute("data-mia"), el);
    });
    layer.addEventListener("input", function (e) {
      var el = e.target.closest ? e.target.closest("[data-mf]") : null;
      if (!el) return;
      onField(el.getAttribute("data-mf"), el.value);
    });
    layer.addEventListener("change", function (e) {
      var t = e.target;
      var el = t.closest ? t.closest("[data-mf]") : null;
      if (el) { onField(el.getAttribute("data-mf"), el.value); }
      var fel = t.closest ? t.closest("[data-mff]") : null;
      if (fel && t.files && t.files[0]) onFile(fel.getAttribute("data-mff"), t.files[0]);
    });
  }

  function openCenter() { var m = M(); if (!m) return; m.open = true; m.appId = null; m.search = ""; RENDER(); }
  function closeCenter() { var m = M(); if (!m) return; m.open = false; m.appId = null; RENDER(); }
  function isOpen() { return !!(M() && M().open); }
  function isInApp() { return isOpen() && !!M().appId; }
  function openApp(id) {
    var app = MINI_APPS.filter(function (x) { return x.id === id; })[0];
    if (!app) return;
    if (!app.ready) { toast("该小程序暂未上线"); return; }
    var m = M();
    m.open = true;
    m.appId = id; m.screen = "auth"; m.authMode = "login"; m.authStep = 1; m.activeTab = "home";
    m.roster = null; m.captcha = null; m.error = ""; m.info = "";
    RENDER();
    api("GET", "/api/mini/session").then(function (d) {
      if (d && d.account) { m.session = d.account; m.screen = "home"; RENDER(); loadHome(); }
    }).catch(function () {});
  }
  function leaveApp() { var m = M(); if (!m) return; m.appId = null; m.screen = "auth"; RENDER(); }
  function go(screen) { var m = M(); if (!m) return; m.screen = screen; m.error = ""; m.info = ""; RENDER(); var ld = screenLoaders[screen]; if (ld) ld(); }

  function searchText(a) {
    var parts = [a.name, a.sub, a.full || ""];
    (a.keywords || []).forEach(function (k) { parts.push(k); });
    return norm(parts.join(" "));
  }
  function norm(s) { return String(s == null ? "" : s).toLowerCase().replace(/[\s\u3000]+/g, "").replace(/\u2014|\u2013/g, "-"); }
  function applySearchFilter(q) {
    if (!LAYER) return;
    var key = norm(q);
    var cards = LAYER.querySelectorAll(".mi-card");
    var shown = 0;
    Array.prototype.forEach.call(cards, function (c) {
      var hit = !key || norm(c.getAttribute("data-search") || "").indexOf(key) >= 0;
      c.hidden = !hit; if (hit) shown++;
    });
    var empty = LAYER.querySelector(".mi-empty");
    if (empty) empty.hidden = shown > 0;
    var clr = LAYER.querySelector(".mi-search-clear");
    if (clr) clr.hidden = !key;
  }

  function centerHtml() {
    var m = M();
    var html = '<div class="mi-center">';
    html += '<div class="mi-center-head"><h1>小程序中心</h1><button class="mi-close" data-mia="close-center">' + window.ic("x") + "</button></div>";
    html += '<div class="mi-search"><span class="mi-search-ico">' + window.ic("search") + "</span>";
    html += '<input class="mi-search-input" type="search" data-mf="miniSearch" autocomplete="off" placeholder="搜索小程序、学校、班级" value="' + esc(m.search) + '">';
    html += '<button class="mi-search-clear" data-mia="clear-search"' + (m.search ? "" : " hidden") + ">" + window.ic("x") + "</button></div>";
    html += '<div class="mi-grid">';
    MINI_APPS.forEach(function (a) {
      html += '<button class="mi-card' + (a.ready ? "" : " disabled") + '" data-mia="open-app" data-id="' + a.id + '" data-search="' + esc(searchText(a)) + '">';
      html += '<span class="mi-card-icon" style="background:' + a.color + '">' + a.icon + "</span>";
      html += "<b>" + esc(a.name) + "</b><span>" + esc(a.sub) + "</span></button>";
    });
    html += "</div>";
    html += '<div class="mi-empty" hidden>未找到相关小程序</div>';
    html += '<div class="mi-center-tip">向上滑动 / 点击入口 即可打开小程序中心</div>';
    html += "</div>";
    return html;
  }

  function tabBarHtml() {
    var m = M();
    var tabs = [
      { id: "home", label: "首页", icon: "home" },
      { id: "assignments", label: "作业", icon: "file-text" },
      { id: "progress", label: "进度", icon: "bar-chart" },
      { id: "frames", label: "框题", icon: "grid" },
      { id: "profile", label: "我的", icon: "user" }
    ];
    var html = '<div class="mi-tabbar">';
    tabs.forEach(function (t) {
      var active = (m.screen === t.id) ? " active" : "";
      html += '<button class="mi-tab' + active + '" data-mia="tab" data-id="' + t.id + '">' + window.ic(t.icon) + "<span>" + esc(t.label) + "</span></button>";
    });
    html += "</div>";
    return html;
  }

  function shellHtml() {
    var m = M();
    var app = MINI_APPS.filter(function (x) { return x.id === m.appId; })[0] || MINI_APPS[0];
    var showTabbar = !!(m.session && m.screen !== "auth");
    var html = '<div class="mi-app">';
    html += '<div class="mi-nav"><button class="mi-back" data-mia="leave-app">' + window.ic("arrow-left") + "</button>";
    html += '<div class="mi-nav-title"><b>' + esc(app.name) + "</b><span>" + esc(app.sub) + "</span></div>";
    if (m.session) html += roleBadgeHtml(m.session.role);
    else html += '<span class="mi-nav-spacer"></span>';
    html += "</div>";
    html += '<div class="mi-body">';
    if (m.loading) html += loadingHtml();
    else if (m.screen === "auth" || !m.session) html += authHtml();
    else if (m.screen === "home") html += homeHtml();
    else if (m.screen === "assignments") html += assignmentsHtml();
    else if (m.screen === "assignment") html += assignmentDetailHtml();
    else if (m.screen === "assignment-new") html += assignmentEditorHtml();
    else if (m.screen === "sets") html += setsHtml();
    else if (m.screen === "set") html += setDetailHtml();
    else if (m.screen === "frames") html += framesHtml();
    else if (m.screen === "progress") html += progressHtml();
    else if (m.screen === "progress-me") html += progressMeHtml();
    else if (m.screen === "review") html += reviewHtml();
    else if (m.screen === "notifications") html += notificationsHtml();
    else if (m.screen === "reports") html += reportsHtml();
    else if (m.screen === "profile") html += profileHtml();
    else if (m.screen === "frame") html += frameDetailHtml();
    else if (m.screen === "my-submissions") html += mySubmissionsHtml();
    else if (m.screen === "ranking") html += rankingHtml();
    else if (m.screen === "heatmap") html += heatmapHtml();
    else if (m.screen === "about") html += aboutHtml();
    else html += placeholderHtml(m.screen);
    html += "</div>";
    if (showTabbar) html += tabBarHtml();
    if (m.modal) html += modalHtml(m.modal);
    if (m.error) html += '<div class="mi-alert err">' + esc(m.error) + "</div>";
    else if (m.info) html += '<div class="mi-alert ok">' + esc(m.info) + "</div>";
    html += "</div>";
    return html;
  }

  function placeholderHtml(screen) {
    var titles = { sets: "作业集", review: "视频审核", notifications: "通知", reports: "统计报表" };
    var t = titles[screen] || "功能";
    var html = '<div class="mi-empty">' + window.ic("sparkle") + '<br>' + esc(t) + ' 页面</div>';
    html += '<div class="mi-btn-row"><button class="mi-btn ghost" data-mia="tab" data-id="home">← 返回首页</button></div>';
    return html;
  }

  function modalHtml(modal) {
    var html = '<div class="mi-modal-mask" data-mia="modal-mask">';
    html += '<div class="mi-modal" onclick="event.stopPropagation()">';
    html += "<h3>" + esc(modal.title || "提示") + "</h3>";
    if (modal.body) html += '<div style="font-size:13px;color:#475569;line-height:1.6;">' + modal.body + "</div>";
    if (modal.field) {
      html += '<div class="mi-field"><span>' + esc(modal.fieldLabel || "请输入") + '</span>';
      html += '<input type="text" data-mf="' + modal.field + '" placeholder="' + esc(modal.placeholder || "") + '"></div>';
    }
    html += '<div class="mi-modal-foot">';
    if (modal.cancelText) html += '<button class="mi-btn ghost" data-mia="modal-cancel">' + esc(modal.cancelText) + "</button>";
    html += '<button class="mi-btn primary" data-mia="modal-ok" data-id="' + esc(modal.okId || "") + '">' + esc(modal.okText || "确定") + "</button>";
    html += "</div></div></div>";
    return html;
  }
  function openModal(opt) { var m = M(); if (!m) return; m.modal = opt || {}; RENDER(); }
  function closeModal() { var m = M(); if (!m) return; m.modal = null; RENDER(); }

  function authHtml() {
    var m = M();
    var f = m.form;
    var html = '<div class="mi-auth">';
    html += '<div class="mi-auth-title">' + esc(SCHOOL_FULL) + "</div>";
    html += '<div class="mi-note big" style="text-align:center;margin-bottom:6px;">' + esc(SCHOOL_NAME) + "</div>";
    html += '<div class="mi-seg">';
    html += '<button class="mi-seg-btn' + (m.authMode === "login" ? " active" : "") + '" data-mia="auth-mode" data-id="login">登录</button>';
    html += '<button class="mi-seg-btn' + (m.authMode === "register" ? " active" : "") + '" data-mia="auth-mode" data-id="register">注册</button>';
    html += "</div>";
    html += '<div class="mi-steps">';
    for (var i = 1; i <= 4; i++) html += '<div class="mi-step' + (m.authStep >= i ? " on" : "") + '"></div>';
    html += "</div>";

    if (m.authStep === 1) {
      html += '<div class="mi-sub-title">第 1 步：选择班级</div>';
      html += '<div class="mi-grid">';
      CLASS_IDS.forEach(function (cid) {
        html += '<button class="mi-card" data-mia="auth-class" data-id="' + cid + '">';
        html += '<span class="mi-card-icon" style="background:#2563eb">' + window.ic("building") + "</span>";
        html += "<b>" + esc(CLASS_LABEL[cid]) + "</b><span>" + (m.authMode === "register" ? "注册本班新账号" : "查看本班可登录名单") + "</span></button>";
      });
      html += "</div>";
      html += '<div class="mi-hint">首次使用请先注册；学号与姓名以班级名单为准。</div>';
    } else if (m.authStep === 2) {
      html += '<div class="mi-sub-title">第 2 步：选择你的学号姓名卡</div>';
      html += '<div class="mi-note">当前班级：' + esc(CLASS_LABEL[f.classId] || f.classId) + '</div>';
      if (m.rosterLoading) html += loadingHtml();
      else if (!m.roster || !m.roster.length) {
        html += emptyHtml("users", m.authMode === "register" ? "本班名单已全部注册" : "暂无可登录学生，请先注册");
        html += '<div class="mi-btn-row">';
        if (m.authMode !== "register") html += '<button class="mi-btn primary" data-mia="auth-mode" data-id="register">去注册</button>';
        html += '<button class="mi-btn ghost" data-mia="auth-back">← 重选班级</button></div>';
      } else {
        html += '<div class="mi-check-list">';
        m.roster.forEach(function (r) {
          var active = (String(f.studentNo) === String(r.studentNo));
          html += '<div class="mi-check' + (active ? " on" : "") + '" data-mia="auth-pick" data-id="' + esc(r.studentNo) + '">';
          html += '<span class="mi-check-box">' + (active ? window.ic("check") : "") + "</span>";
          html += "<b>" + esc(r.displayName || r.name) + "</b>";
          html += "<em>学号 " + esc(r.studentNo) + " · " + esc(r.groupLabel || "") + "</em>";
          if (r.role && r.role !== "student") html += '<span class="mi-tag">' + esc(ROLE_LABEL[r.role] || r.role) + "</span>";
          html += "</div>";
        });
        html += "</div>";
        html += '<div class="mi-btn-row"><button class="mi-btn ghost" data-mia="auth-back">← 重选班级</button></div>';
      }
    } else if (m.authStep === 3) {
      var isLogin = m.authMode === "login";
      html += '<div class="mi-sub-title">第 3 步：' + (isLogin ? "填写密码" : "设置密码") + '</div>';
      html += '<div class="mi-ann">';
      html += '<div class="mi-ann-head"><span class="mi-ann-type" style="background:#2563eb">' + window.ic("user") + "</span>";
      html += "<b>" + esc(f.displayName || f.name) + "</b></div>";
      html += "<p>" + esc(CLASS_LABEL[f.classId] || "") + " · 学号 " + esc(f.studentNo) + "</p></div>";
      html += '<div class="mi-form"><div class="mi-field"><span>' + (isLogin ? "登录密码" : "设置登录密码（至少 6 位）") + "</span>";
      html += '<input type="password" data-mf="auth.password" autocomplete="new-password" placeholder="请输入密码" value="' + esc(f.password) + '"></div></div>';
      html += '<div class="mi-hint">密码仅保存在本校服务器，用于身份核验。</div>';
      html += '<div class="mi-btn-row">';
      html += '<button class="mi-btn ghost" data-mia="auth-back">← 上一步</button>';
      html += '<button class="mi-btn primary" data-mia="auth-next">' + (isLogin ? "下一步：验证" : "下一步：验证") + "</button></div>";
    } else if (m.authStep === 4) {
      html += '<div class="mi-sub-title">第 4 步：滑动拼图验证</div>';
      html += captchaHtml();
      html += '<div class="mi-btn-row"><button class="mi-btn ghost" data-mia="auth-back">← 上一步</button></div>';
    }
    html += "</div>";
    return html;
  }

  function loadRoster() {
    var m = M(); if (!m) return;
    var cid = m.form.classId;
    if (!cid) return;
    m.rosterLoading = true; m.roster = null; RENDER();
    var url = m.authMode === "register"
      ? "/api/mini/roster/students?classId=" + encodeURIComponent(cid)
      : "/api/mini/roster/registered?classId=" + encodeURIComponent(cid);
    api("GET", url).then(function (d) {
      m.rosterLoading = false;
      m.roster = (d && d.list) || [];
      RENDER();
    }).catch(function (e) { m.rosterLoading = false; m.roster = []; fail(e.message || "加载名单失败"); });
  }

  function captchaHtml() {
    var m = M();
    if (!m.captcha) {
      return '<div class="mi-empty" style="padding:20px;">' + window.ic("puzzle") + '<br>正在生成验证图…</div>';
    }
    var c = m.captcha;
    var trackCls = "mi-cap-track" + (m.capBusy ? " drag" : "");
    var W = c.W || 320, H = c.H || 160, PW = c.PW || 46, top = c.top || 57, gapX = c.gapX || 120;
    var svg = '<svg class="mi-cap-canvas" viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid slice">';
    svg += '<defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#93c5fd"/><stop offset="1" stop-color="#a5f3fc"/></linearGradient></defs>';
    svg += '<rect width="' + W + '" height="' + H + '" fill="url(#cg)"/>';
    for (var i = 0; i < 14; i++) {
      var cx = (i * 53) % W, cy = (i * 37) % H, r = 8 + (i % 4) * 5;
      svg += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="rgba(255,255,255,.35)"/>';
    }
    svg += '<rect x="' + gapX + '" y="' + top + '" width="' + PW + '" height="' + PW + '" rx="8" fill="rgba(15,23,42,.35)" stroke="#fff" stroke-width="2"/>';
    var pieceX = m.capBusy ? m.capX : 0;
    svg += '<g transform="translate(' + pieceX + "," + top + ')"><rect width="' + PW + '" height="' + PW + '" rx="8" fill="#2563eb" stroke="#fff" stroke-width="2"/><path d="M' + (PW / 2) + ' 6 L' + (PW - 6) + " " + (PW / 2) + " L" + (PW / 2) + " " + (PW - 6) + " L6 " + (PW / 2) + ' Z" fill="rgba(255,255,255,.85)"/></g>';
    svg += "</svg>";
    var html = '<div class="mi-cap">';
    html += '<div class="mi-cap-tip">按住下方滑块向右拖动，使拼图对齐缺口（公差 ±6px）</div>';
    html += '<div class="mi-cap-stage" style="position:relative;">' + svg + '</div>';
    html += '<div class="' + trackCls + '" id="mi-cap-track"><div class="mi-cap-slider" id="mi-cap-slider">' + window.ic("chevron-right") + window.ic("chevron-right") + "</div></div>";
    html += "</div>";
    return html;
  }

  function beginCaptcha() {
    var m = M(); if (!m) return;
    m.authStep = 4; m.captcha = null; m.capX = 0; m.capBusy = false; RENDER();
    api("GET", "/api/mini/captcha").then(function (d) {
      if (!d || !d.token) { fail("验证图获取失败"); return; }
      m.captcha = d; m.capX = 0; m.capBusy = false; RENDER();
      mountSlider();
    }).catch(function (e) { fail(e.message || "验证图获取失败"); });
  }

  var SLIDER_BOUND = false;
  function mountSlider() {
    if (!LAYER) return;
    var track = LAYER.querySelector("#mi-cap-track");
    var slider = LAYER.querySelector("#mi-cap-slider");
    if (!track || !slider) return;
    var m = M(); if (!m || !m.captcha) return;
    if (SLIDER_BOUND) return;
    var c = m.captcha;
    var W = c.W || 320, PW = c.PW || 46;
    var startX = 0, curX = 0, dragging = false, trackW = 0;
    function maxX() { return Math.max(0, trackW - PW); }
    function onDown(e) {
      if (m.capBusy) return;
      dragging = true; m.capBusy = true;
      var p = e.touches ? e.touches[0] : e;
      startX = p.clientX; trackW = track.clientWidth || W; curX = 0;
      slider.classList.add("drag");
      e.preventDefault();
    }
    function onMove(e) {
      if (!dragging) return;
      var p = e.touches ? e.touches[0] : e;
      var dx = p.clientX - startX;
      var mx = maxX();
      curX = Math.max(0, Math.min(mx, dx));
      m.capX = Math.round(curX / mx * (W - PW));
      slider.style.left = curX + "px";
      var svg = LAYER.querySelector(".mi-cap-canvas");
      if (svg) {
        var g = svg.querySelector("g");
        if (g) g.setAttribute("transform", "translate(" + m.capX + "," + (c.top || 57) + ")");
      }
      e.preventDefault();
    }
    function onUp() {
      if (!dragging) return;
      dragging = false;
      var tol = 6;
      if (Math.abs(m.capX - (c.gapX || 120)) <= tol) {
        track.classList.add("tip-ok");
        m.form.captchaToken = c.token;
        m.form.captchaX = m.capX;
        setTimeout(doAuthSubmit, 280);
      } else {
        track.classList.add("tip-bad");
        setTimeout(function () {
          track.classList.remove("tip-bad");
          slider.classList.remove("drag");
          slider.style.left = "0px";
          m.capX = 0; m.capBusy = false;
          var g = LAYER.querySelector(".mi-cap-canvas g");
          if (g) g.setAttribute("transform", "translate(0," + (c.top || 57) + ")");
        }, 600);
      }
    }
    slider.addEventListener("mousedown", onDown);
    slider.addEventListener("touchstart", onDown, { passive: false });
    document.addEventListener("mousemove", onMove);
    document.addEventListener("touchmove", onMove, { passive: false });
    document.addEventListener("mouseup", onUp);
    document.addEventListener("touchend", onUp);
    SLIDER_BOUND = true;
    function cleanup() {
      slider.removeEventListener("mousedown", onDown);
      slider.removeEventListener("touchstart", onDown);
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("touchmove", onMove);
      document.removeEventListener("mouseup", onUp);
      document.removeEventListener("touchend", onUp);
      SLIDER_BOUND = false;
    }
    if (typeof M === "function") {
      var orig = RENDER;
      // store cleanup on slider
      slider._cleanup = cleanup;
    }
  }
  function unmountSlider() {
    if (!LAYER) return;
    var sliders = LAYER.querySelectorAll("#mi-cap-slider");
    Array.prototype.forEach.call(sliders, function (s) { if (s._cleanup) { s._cleanup(); s._cleanup = null; } });
    SLIDER_BOUND = false;
  }

  function doAuthSubmit() {
    var m = M(); if (!m) return;
    var f = m.form;
    if (!f.classId || !f.studentNo) { fail("请先选择班级与学号"); return; }
    if (f.password.length < 6) { fail("密码至少 6 位"); m.captcha = null; RENDER(); beginCaptcha(); return; }
    if (!f.captchaToken) { fail("请完成滑动验证"); return; }
    var body = {
      classId: f.classId, studentNo: f.studentNo, name: f.name, password: f.password,
      captchaToken: f.captchaToken, captchaX: f.captchaX
    };
    var url = m.authMode === "register" ? "/api/mini/register" : "/api/mini/login";
    api("POST", url, body).then(function (d) {
      if (d && d.account) {
        m.session = d.account; m.screen = "home"; m.authStep = 1;
        m.captcha = null; m.capX = 0; m.capBusy = false; SLIDER_BOUND = false;
        m.form = { classId: "", studentNo: "", name: "", displayName: "", password: "", captchaToken: "", captchaX: 0 };
        m.roster = null; m.error = ""; m.info = (m.authMode === "register" ? "注册成功，已登录" : "登录成功");
        RENDER();
        loadHome();
      } else {
        fail("返回数据异常，请重试"); m.captcha = null; RENDER(); beginCaptcha();
      }
    }).catch(function (e) {
      fail(e.message || "提交失败，请重试");
      m.captcha = null; m.capX = 0; m.capBusy = false; SLIDER_BOUND = false;
      RENDER(); beginCaptcha();
    });
  }

  function loadHome() {
    var m = M(); if (!m) return;
    m.loading = true; RENDER();
    api("GET", "/api/mini/bootstrap").then(function (d) {
      m.loading = false; m.home = d || {}; RENDER();
    }).catch(function (e) { m.loading = false; fail(e.message || "加载首页失败"); });
  }

  function tileHtml(act, color, ico, title, sub, badge) {
    var html = '<button class="mi-tile" data-mia="' + act + '">';
    html += '<span class="mi-tile-ico" style="background:' + color + '">' + ico + "</span>";
    html += "<b>" + esc(title) + "</b><span>" + esc(sub) + "</span>";
    if (badge) html += '<span class="mi-pill warn" style="position:absolute;top:8px;right:8px;">' + esc(badge) + "</span>";
    html += "</button>";
    return html;
  }

  function homeHtml() {
    var m = M();
    var s = m.session || {};
    var h = m.home || {};
    var todo = h.todo || {};
    var prog = h.progress || {};
    var done = prog.done != null ? prog.done : 0;
    var total = prog.total != null ? prog.total : 24;
    var pp = pct(done, total);
    var unread = h.unreadNotifications || 0;
    var videoPending = todo.videoToAudit || 0;

    var html = '<div class="mi-hero">';
    html += "<b>你好，" + esc(s.displayName || s.name || "同学") + "</b>";
    html += "<p>" + esc(CLASS_LABEL[s.classId] || "") + " · 学号 " + esc(s.studentNo || "") + " · " + esc(ROLE_LABEL[s.role] || "组员") + "</p>";
    html += "</div>";

    html += '<div class="mi-ring-wrap" style="text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:12px;">';
    html += '<div class="mi-ring" style="--p:' + pp + '%"><i><b>' + done + "/" + total + "</b><span>已背框题</span></i></div>";
    html += '<div class="mi-meta">完成度 ' + pp + '% · 距全部完成还差 ' + Math.max(0, total - done) + " 框</div>";
    html += '<button class="mi-btn ghost" data-mia="goto" data-id="progress-me" style="margin-top:8px;">查看我的进度 →</button>';
    html += "</div>";
    var _mp = m.myProgress || {}; var _mf = _mp.frames || {}; var _mc = _mp.codes && _mp.codes.length ? _mp.codes : frameCodes();
    var _undone = _mc.filter(function (c) { return !_mf[c]; });
    if (_undone.length) {
      html += '<div class="mi-section-head" style="margin-top:12px;"><b>待背框题</b><span>' + _undone.length + " 个</span></div>";
      html += '<div class="mi-check-list">';
      _undone.slice(0, 12).forEach(function (c) {
        html += '<div class="mi-check" data-mia="frame-open" data-id="' + esc(c) + '"><span class="mi-check-box">' + window.ic("book") + "</span><b>" + esc(c + " " + frameName(c)) + "</b><em>点击查看该框题下作业</em></div>";
      });
      if (_undone.length > 12) html += '<div class="mi-meta" style="padding:6px 10px;">其余 ' + (_undone.length - 12) + " 个框题请见「我的进度」</div>";
      html += "</div>";
    }

    html += '<div class="mi-section-head"><b>待办提醒</b><span>及时处理</span></div>';
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + (todo.assignmentActive != null ? todo.assignmentActive : 0) + "</b><span>进行中作业</span></div>";
    html += '<div class="mi-stat"><b>' + (todo.recitePending != null ? todo.recitePending : (total - done)) + "</b><span>未背框题</span></div>";
    html += '<div class="mi-stat"><b>' + unread + "</b><span>未读通知</span></div>";
    if (canReview(s)) html += '<div class="mi-stat"><b>' + videoPending + "</b><span>待审视频</span></div>";
    html += "</div>";

    html += '<div class="mi-section-head"><b>常用功能</b></div>';
    html += '<div class="mi-tiles" style="position:relative;">';
    html += tileHtml("goto:assignments", "#2563eb", window.ic("file-text"), "作业", "查看与提交作业");
    html += tileHtml("goto:progress", "#059669", window.ic("bar-chart"), "背诵进度", "班级完成矩阵");
    html += tileHtml("goto:frames", "#7c3aed", window.ic("grid"), "24 框题", "按课查看框题");
    html += tileHtml("goto:sets", "#d97706", window.ic("package"), "作业集", "按框题归档复习");
    if (canReview(s)) html += tileHtml("goto:review", "#dc2626", window.ic("video"), "视频审核", videoPending ? ("待审核 " + videoPending) : "暂无待审", videoPending ? String(videoPending) : "");
    html += tileHtml("goto:notifications", "#0891b2", window.ic("bell"), "通知中心", unread ? (unread + " 条未读") : "全部已读", unread ? String(unread) : "");
    if (canManage(s)) html += tileHtml("goto:reports", "#475569", window.ic("bar-chart"), "统计报表", "班级数据总览");
    if (canManage(s)) html += tileHtml("asg-new", "#ea580c", window.ic("pen"), "布置作业", "发布新作业");
    html += tileHtml("goto:my-submissions", "#0d9488", window.ic("send"), "我的提交", "查看提交记录");
    if (canReview(s)) html += tileHtml("goto:ranking", "#db2777", window.ic("trophy"), "完成排行", "学生/小组排行");
    if (canReview(s)) html += tileHtml("goto:heatmap", "#9333ea", window.ic("grid"), "框题热力图", "24 框题完成分布");
    html += tileHtml("goto:about", "#64748b", window.ic("info"), "关于帮助", "使用说明");
    html += "</div>";

    if (h.recentAssignments && h.recentAssignments.length) {
      html += '<div class="mi-section-head"><b>最新作业</b><button class="mi-mini-btn" data-mia="goto" data-id="assignments">全部 →</button></div>';
      h.recentAssignments.slice(0, 5).forEach(function (a) { html += assignmentRowHtml(a, true); });
    }

    if (canManage(s)) {
      html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn primary" data-mia="asg-new">' + window.ic("pen") + " 布置新作业</button></div>";
    }
    return html;
  }

  function profileHtml() {
    var m = M(); var s = m.session || {};
    var html = '<div class="mi-profile big"><div class="mi-avatar">' + window.ic("user") + "</div>";
    html += '<div class="mi-profile-main"><b>' + esc(s.displayName || s.name || "") + "</b>";
    html += "<span>" + esc(CLASS_LABEL[s.classId] || "") + " · 学号 " + esc(s.studentNo || "") + "</span>";
    html += '<span class="mi-tag">' + esc(ROLE_LABEL[s.role] || "组员") + " · " + esc(s.groupLabel || "") + "</span></div></div>";
    html += '<div class="mi-section-head"><b>账号信息</b></div>';
    html += '<div class="mi-kv"><span>姓名</span><b>' + esc(s.name || "") + "</b></div>";
    html += '<div class="mi-kv"><span>显示名</span><b>' + esc(s.displayName || "") + "</b></div>";
    html += '<div class="mi-kv"><span>班级</span><b>' + esc(CLASS_LABEL[s.classId] || s.classId) + "</b></div>";
    html += '<div class="mi-kv"><span>学号</span><b>' + esc(s.studentNo || "") + "</b></div>";
    html += '<div class="mi-kv"><span>角色</span><b>' + esc(ROLE_LABEL[s.role] || s.role) + "</b></div>";
    html += '<div class="mi-kv"><span>管理范围</span><b>' + esc(ROLE_DESC[s.role] || "仅本人") + "</b></div>";
    html += '<div class="mi-kv"><span>注册时间</span><b>' + esc(fmtTime(s.createdAt)) + "</b></div>";
    html += '<div class="mi-section-head"><b>快捷入口</b></div>';
    html += '<div class="mi-tiles">';
    html += tileHtml("goto:notifications", "#0891b2", window.ic("bell"), "通知中心", "查看所有通知");
    html += tileHtml("goto:progress-me", "#059669", window.ic("check-circle"), "我的背诵", "24 框题完成情况");
    html += tileHtml("goto:my-submissions", "#0d9488", window.ic("send"), "我的提交", "提交记录");
    if (canReview(s)) html += tileHtml("goto:ranking", "#db2777", window.ic("trophy"), "完成排行", "");
    html += tileHtml("goto:about", "#64748b", window.ic("info"), "关于帮助", "使用说明");
    html += "</div>";
    html += '<div class="mi-note" style="margin-top:12px;">' + esc(SCHOOL_FULL) + " · " + esc(SCHOOL_NAME) + "</div>";
    html += '<div class="mi-btn-row" style="margin-top:14px;"><button class="mi-btn danger" data-mia="logout">' + window.ic("log-out") + " 退出登录</button></div>";
    return html;
  }

  function deadlineActive(a) {
    if (!a || a.status !== "published") return false;
    if (!a.deadline) return true;
    return Number(a.deadline) >= Date.now();
  }
  function assignmentRowHtml(a, compact) {
    var m = M();
    var s = m.session;
    var active = deadlineActive(a);
    var meta = [];
    meta.push(typePillHtml(a.type));
    if (a.joint) meta.push('<span class="mi-pill warn">共同发布</span>');
    if (a.status && a.status !== "published") meta.push(statusPillHtml(a.status));
    if (a.frameCode) meta.push('<span class="mi-pill info">' + esc(a.frameCode) + "</span>");
    var sub = "";
    if (a.classIds && a.classIds.length) sub += a.classIds.map(function (c) { return CLASS_LABEL[c] || c; }).join("、");
    if (a.deadline) sub += (sub ? " · " : "") + "截止 " + fmtTime(a.deadline);
    var right = active ? '<span class="mi-status">' + esc(fmtCountdown(a.deadline)) + "</span>" : (a.deadline ? '<span class="mi-status bad">已截止</span>' : '<span class="mi-status">长期</span>');
    var html = '<div class="mi-row" data-mia="asg-open" data-id="' + esc(a.id) + '">';
    html += '<div class="mi-row-main"><b>' + esc(a.title) + "</b>";
    if (compact) html += "<span>" + meta.join(" ") + " " + esc(sub) + "</span>";
    else { html += "<span>" + esc(sub) + "</span>"; html += '<div class="mi-meta">' + meta.join(" ") + (a.createdByName ? " · 发布人 " + esc(a.createdByName) : "") + "</div>"; }
    html += "</div>" + right + "</div>";
    return html;
  }

  function loadAssignments() {
    var m = M(); if (!m) return;
    m.asgLoading = true; RENDER();
    var f = m.asgFilter || {};
    var url = "/api/mini/assignments";
    var qs = [];
    if (f.type) qs.push("type=" + encodeURIComponent(f.type));
    if (f.status) qs.push("status=" + encodeURIComponent(f.status));
    if (qs.length) url += "?" + qs.join("&");
    api("GET", url).then(function (d) {
      m.asgLoading = false; m.assignments = (d && d.list) || []; RENDER();
    }).catch(function (e) { m.asgLoading = false; fail(e.message || "加载作业失败"); });
  }

  function assignmentsHtml() {
    var m = M(); var s = m.session || {};
    var html = '<div class="mi-section-head"><b>作业</b><span>' + esc(CLASS_LABEL[s.classId] || "") + '</span></div>';
    if (canManage(s)) html += '<button class="mi-btn primary" data-mia="asg-new" style="width:100%;margin-bottom:8px;">' + window.ic("pen") + " 布置新作业</button>";
    var types = [{ id: "", label: "全部类型" }].concat(TYPE_IDS.map(function (t) { return { id: t, label: (TYPE_META[t] || {}).short || t }; }));
    html += '<div class="mi-chips">';
    types.forEach(function (t) {
      html += '<button class="mi-chip' + ((m.asgFilter.type || "") === t.id ? " active" : "") + '" data-mia="asg-filter-type" data-id="' + esc(t.id) + '">' + esc(t.label) + "</button>";
    });
    html += "</div>";
    var statuses = [
      { id: "", label: "全部状态" },
      { id: "active", label: "进行中" },
      { id: "ended", label: "已截止" },
      { id: "pending", label: "待发布" },
      { id: "withdrawn", label: "已撤回" },
      { id: "rejected", label: "已驳回" }
    ];
    html += '<div class="mi-chips">';
    statuses.forEach(function (t) {
      html += '<button class="mi-chip ghost' + ((m.asgFilter.status || "") === t.id ? " active" : "") + '" data-mia="asg-filter-status" data-id="' + esc(t.id) + '">' + esc(t.label) + "</button>";
    });
    html += "</div>";
    if (m.asgLoading) { html += loadingHtml(); return html; }
    var list = m.assignments || [];
    var f = m.asgFilter || {};
    list = list.filter(function (a) {
      if (f.status === "active") return deadlineActive(a);
      if (f.status === "ended") return a.status === "published" && a.deadline && Number(a.deadline) < Date.now();
      if (f.status === "pending") return a.status === "pending";
      if (f.status === "withdrawn") return a.status === "withdrawn";
      if (f.status === "rejected") return a.status === "rejected";
      return true;
    });
    if (!list.length) { html += emptyHtml("file-text", "暂无符合条件的作业"); return html; }
    html += '<div class="mi-meta" style="margin:6px 0;">共 ' + list.length + " 条</div>";
    list.forEach(function (a) { html += assignmentRowHtml(a, false); });
    return html;
  }

  function loadAssignmentDetail(id) {
    var m = M(); if (!m) return;
    m.asgId = id; m.asgLoading = true; m.assignment = null; m.submitText = "";
    m.video = { uploading: false, progress: 0, videoId: "", size: 0, error: "", preview: "" };
    RENDER();
    api("GET", "/api/mini/assignments/" + encodeURIComponent(id)).then(function (d) {
      m.asgLoading = false; m.assignment = d && d.assignment; RENDER();
    }).catch(function (e) { m.asgLoading = false; fail(e.message || "加载作业失败"); });
  }

  function assignmentDetailHtml() {
    var m = M(); var s = m.session || {};
    if (m.asgLoading) return loadingHtml();
    var a = m.assignment;
    if (!a) return emptyHtml("file-text", "作业不存在");
    var html = '<div class="mi-section-head"><b>' + esc(a.title) + "</b>" + typePillHtml(a.type) + "</div>";
    html += '<div class="mi-ann"><div class="mi-ann-head">';
    html += '<span class="mi-ann-type" style="background:' + ((TYPE_META[a.type] || {}).color || "#2563eb") + '">' + window.ic((TYPE_META[a.type] || {}).icon || "file-text") + "</span>";
    html += "<b>" + esc(a.title) + "</b></div>";
    html += "<p>" + esc(a.content || "（无附加说明）") + "</p>";
    html += '<div class="mi-ann-foot">';
    if (a.frameCode) html += '<span class="mi-pill info">' + esc(a.frameCode) + " " + esc(frameName(a.frameCode)) + "</span>";
    if (a.joint) html += '<span class="mi-pill warn">共同发布 · ' + esc(a.jointStatus === "pending" ? "待审批" : (a.jointStatus || "")) + "</span>";
    html += statusPillHtml(a.status);
    html += "</div></div>";

    html += '<div class="mi-kv"><span>面向班级</span><b>' + esc((a.classIds || []).map(function (c) { return CLASS_LABEL[c] || c; }).join("、")) + "</b></div>";
    html += '<div class="mi-kv"><span>截止时间</span><b>' + esc(a.deadline ? fmtTime(a.deadline) : "长期有效") + "</b></div>";
    if (a.deadline) html += '<div class="mi-kv"><span>剩余时间</span><b>' + esc(fmtCountdown(a.deadline)) + "</b></div>";
    html += '<div class="mi-kv"><span>发布人</span><b>' + esc(a.createdByName || "—") + "</b></div>";
    html += '<div class="mi-kv"><span>发布时间</span><b>' + esc(fmtTime(a.createdAt)) + "</b></div>";
    if (a.jointAutoNote) html += '<div class="mi-alert ok">' + esc(a.jointAutoNote) + "</div>";
    if (a.rejectNote) html += '<div class="mi-alert err">驳回原因：' + esc(a.rejectNote) + "</div>";

    if (a.canManage) {
      html += '<div class="mi-section-head"><b>管理操作</b></div>';
      if (a.status === "published" && canManage(s)) {
        html += '<div class="mi-btn-row"><button class="mi-btn danger" data-mia="asg-withdraw" data-id="' + esc(a.id) + '">撤回作业（15 分钟内）</button></div>';
      }
      if (a.joint && a.jointStatus === "pending" && s.role === "A") {
        html += '<div class="mi-alert">该作业为共同发布，待您审批后生效</div>';
        html += '<div class="mi-btn-row">';
        html += '<button class="mi-btn primary" data-mia="asg-joint-approve" data-id="' + esc(a.id) + '">通过并发布</button>';
        html += '<button class="mi-btn ghost" data-mia="asg-joint-reject" data-id="' + esc(a.id) + '">驳回</button>';
        html += "</div>";
      }
    }

    var targets = a.targets || [];
    if (targets.length) {
      html += '<div class="mi-section-head"><b>发布对象</b><span>' + targets.length + " 人</span></div>";
      html += '<div class="mi-check-list">';
      targets.forEach(function (t) {
        html += '<div class="mi-check"><span class="mi-check-box">' + window.ic("user") + "</span><b>" + esc(t.displayName || t.name) + "</b><em>学号 " + esc(t.studentNo) + " · " + esc(t.groupLabel || "") + "</em></div>";
      });
      html += "</div>";
    }

    if (s.role === "student" && a.status === "published" && (a.classIds || []).indexOf(s.classId) >= 0) {
      var mySub = (a.submissions || []).filter(function (x) { return x.account && x.account.id === s.id; })[0];
      if (mySub) {
        html += '<div class="mi-section-head"><b>我的提交</b></div>';
        html += '<div class="mi-video-card"><div class="mi-meta">状态：' + subStatusPill(mySub.status) + " · 提交于 " + esc(fmtTime(mySub.createdAt)) + "</div>";
        if (mySub.text) html += '<p style="white-space:pre-wrap;font-size:13px;color:#334155;">' + esc(mySub.text) + "</p>";
        if (mySub.videoId) html += '<video controls src="/api/mini/video/' + esc(mySub.videoId) + '"></video>';
        if (mySub.note) html += '<div class="mi-alert err">审核备注：' + esc(mySub.note) + "</div>";
        html += "</div>";
      } else {
        html += '<div class="mi-section-head"><b>提交作业</b></div>';
        html += submitAreaHtml(a);
      }
    }

    var subs = (a.submissions || []).filter(function (x) { return x.account; });
    if (a.canManage || canReview(s)) {
      var subRate = targets.length ? pct(subs.length, targets.length) : 0;
      html += '<div class="mi-section-head"><b>提交情况</b><span>' + subs.length + "/" + (targets.length || 0) + " 已提交 · " + subRate + "%</span></div>";
      html += miniBarHtml("提交率", subs.length, targets.length || 0, "#2563eb");
    }
    if (subs.length && (a.canManage || canReview(s))) {
      html += '<div class="mi-section-head"><b>提交记录</b><span>' + subs.length + " 份</span></div>";
      subs.forEach(function (sb) {
        html += '<div class="mi-row"><div class="mi-row-main"><b>' + esc(sb.account.displayName || sb.account.name) + "</b>";
        html += "<span>" + esc(sb.account.groupLabel || "") + " · " + esc(fmtTime(sb.createdAt)) + "</span>";
        if (sb.text) html += '<div class="mi-meta" style="white-space:pre-wrap;color:#334155;">' + esc(sb.text) + "</div>";
        if (sb.videoId) html += '<video controls src="/api/mini/video/' + esc(sb.videoId) + '" style="max-height:160px;"></video>';
        if (sb.note) html += '<div class="mi-meta" style="color:#dc2626;">备注：' + esc(sb.note) + "</div>";
        html += '</div><div style="text-align:right;">';
        html += subStatusPill(sb.status);
        if ((a.canManage || canReview(s)) && sb.status === "pending") {
          html += '<div class="mi-btn-row" style="margin-top:6px;justify-content:flex-end;">';
          html += '<button class="mi-btn primary" data-mia="sub-approve" data-id="' + esc(sb.id) + '" style="padding:4px 10px;font-size:12px;">通过</button>';
          html += '<button class="mi-btn ghost" data-mia="sub-reject" data-id="' + esc(sb.id) + '" style="padding:4px 10px;font-size:12px;">驳回</button></div>';
        }
        html += "</div></div>";
      });
    }
    if ((a.canManage || canReview(s)) && targets.length) {
      var submittedIds = {}; subs.forEach(function (x) { if (x.account) submittedIds[x.account.id] = true; });
      var missing = targets.filter(function (t) { return !submittedIds[t.id]; });
      if (missing.length) {
        html += '<div class="mi-section-head"><b>未提交名单</b><span>' + missing.length + " 人</span></div>";
        html += '<div class="mi-check-list">';
        missing.forEach(function (t) {
          html += '<div class="mi-check"><span class="mi-check-box">' + window.ic("user") + "</span><b>" + esc(t.displayName || t.name) + "</b><em>学号 " + esc(t.studentNo) + " · " + esc(t.groupLabel || "") + "</em></div>";
        });
        html += "</div>";
      }
    }
    html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn ghost" data-mia="goto" data-id="assignments">← 返回作业列表</button></div>';
    return html;
  }

  function submitAreaHtml(a) {
    var m = M();
    var v = m.video;
    var html = "";
    if (a.type === "video") {
      html += '<div class="mi-up">';
      if (v.videoId) {
        html += '<div class="mi-meta" style="color:#16a34a;">' + window.ic("check-circle") + " 视频已上传（" + fmtSize(v.size) + "），点击下方提交</div>";
        html += '<video controls src="/api/mini/video/' + esc(v.videoId) + '"></video>';
        html += '<div class="mi-btn-row"><button class="mi-btn primary" data-mia="submit-video" data-id="' + esc(a.id) + '">提交作业</button>';
        html += '<button class="mi-btn ghost" data-mia="video-clear">重新上传</button></div>';
      } else if (v.uploading) {
        html += '<div class="mi-meta">正在上传… ' + v.progress + "%</div>";
        html += '<div class="mi-bar"><i style="width:' + v.progress + '%"></i></div>';
      } else {
        if (v.error) html += '<div class="mi-alert err">' + esc(v.error) + "</div>";
        html += '<div class="mi-meta">请上传背诵视频（mp4，≤100MB），上传后提交等待审核</div>';
        html += '<label class="mi-btn ghost" style="display:inline-block;">' + window.ic("video") + ' 选择视频<input type="file" accept="video/mp4,video/*" data-mff="assignment-video" style="display:none;"></label>';
      }
      html += "</div>";
    } else {
      html += '<div class="mi-form"><div class="mi-field"><span>作业内容</span>';
      html += '<textarea rows="5" data-mf="submit.text" placeholder="在此填写' + esc((TYPE_META[a.type] || {}).label || "作业") + '内容…">' + esc(m.submitText) + "</textarea></div></div>";
      html += '<div class="mi-hint">提交后将自动完成本题框题进度（如关联框题）。</div>';
      html += '<div class="mi-btn-row"><button class="mi-btn primary" data-mia="submit-text" data-id="' + esc(a.id) + '">提交作业</button></div>';
    }
    return html;
  }

  function uploadVideo(file) {
    var m = M(); if (!m) return;
    if (!file) return;
    if (file.size > 100 * 1024 * 1024) { fail("视频超过 100MB 限制"); return; }
    m.video = { uploading: true, progress: 0, videoId: "", size: file.size, error: "", preview: "" };
    RENDER();
    apiUpload("/api/mini/video/upload", file, function (p) {
      m.video.progress = p; RENDER();
    }).then(function (d) {
      m.video.uploading = false; m.video.progress = 100;
      m.video.videoId = d && d.videoId ? d.videoId : ""; m.video.size = (d && d.size) || file.size;
      if (!m.video.videoId) { m.video.error = "上传返回异常"; }
      RENDER();
    }).catch(function (e) {
      m.video.uploading = false; m.video.error = e.message || "上传失败"; RENDER();
    });
  }
  function clearVideo() { var m = M(); if (!m) return; m.video = { uploading: false, progress: 0, videoId: "", size: 0, error: "", preview: "" }; RENDER(); }

  function doSubmitText(id) {
    var m = M(); if (!m) return;
    api("POST", "/api/mini/submissions", { assignmentId: id, text: m.submitText || "" }).then(function () {
      m.submitText = ""; done("提交成功"); loadAssignmentDetail(id);
    }).catch(function (e) { fail(e.message || "提交失败"); });
  }
  function doSubmitVideo(id) {
    var m = M(); if (!m) return;
    if (!m.video.videoId) { fail("请先上传视频"); return; }
    api("POST", "/api/mini/submissions", { assignmentId: id, videoId: m.video.videoId }).then(function () {
      clearVideo(); done("提交成功，等待审核"); loadAssignmentDetail(id);
    }).catch(function (e) { fail(e.message || "提交失败"); });
  }

  function resetEditor() {
    var m = M(); if (!m) return;
    var s = m.session || {};
    m.editor = { type: "dictation", title: "", content: "", classIds: [s.classId].filter(Boolean), frameCode: "", deadline: "", joint: false, jointAutoHours: 24, sending: false };
  }
  function loadEditor() { resetEditor(); RENDER(); }

  function assignmentEditorHtml() {
    var m = M(); var s = m.session || {}; var e = m.editor || {};
    var managed = managedClasses(s);
    var html = '<div class="mi-section-head"><b>布置作业</b></div>';
    html += '<div class="mi-editor">';
    html += '<div class="mi-editor-head"><b>作业信息</b></div>';
    html += '<div class="mi-form">';
    html += '<div class="mi-field"><span>作业类型</span><select data-mf="ed.type">';
    TYPE_IDS.forEach(function (t) { var meta = TYPE_META[t] || {}; html += '<option value="' + t + '"' + (e.type === t ? " selected" : "") + ">" + esc(meta.label || t) + "</option>"; });
    html += "</select></div>";
    html += '<div class="mi-field"><span>作业标题</span><input type="text" data-mf="ed.title" placeholder="例如：默写 1.1 框题" value="' + esc(e.title) + '"></div>';
    html += '<div class="mi-field"><span>作业说明（可选）</span><textarea rows="3" data-mf="ed.content" placeholder="补充要求、范围、注意事项…">' + esc(e.content) + "</textarea></div>";
    html += '<div class="mi-field"><span>关联框题（可选）</span><select data-mf="ed.frameCode">';
    html += '<option value="">不关联框题</option>';
    frameCodes().forEach(function (c) { html += '<option value="' + c + '"' + (e.frameCode === c ? " selected" : "") + ">" + c + " " + esc(frameName(c)) + "</option>"; });
    html += "</select></div>";
    html += '<div class="mi-field"><span>截止时间（可选）</span><input type="datetime-local" data-mf="ed.deadline" value="' + esc(e.deadline) + '"></div>';
    html += '<div class="mi-field"><span>发布班级</span>';
    managed.forEach(function (cid) {
      var checked = (e.classIds || []).indexOf(cid) >= 0;
      html += '<label style="display:flex;gap:6px;align-items:center;margin:4px 0;font-size:13px;">';
      html += '<input type="checkbox" data-mf="ed.classIds" value="' + cid + '"' + (checked ? " checked" : "") + "> " + esc(CLASS_LABEL[cid] || cid) + "</label>";
    });
    html += "</div>";
    if (s.role !== "A") {
      html += '<div class="mi-field"><span>共同发布（跨班需 A 级审批）</span>';
      html += '<label style="font-size:13px;"><input type="checkbox" data-mf="ed.joint"' + (e.joint ? " checked" : "") + "> 作为共同发布提交，由 A 级课代表审批后生效</label></div>";
      if (e.joint) {
        html += '<div class="mi-field"><span>自动发布时长（小时）</span><input type="number" min="1" data-mf="ed.jointHours" value="' + esc(e.jointAutoHours) + '"></div>';
        html += '<div class="mi-hint">超过该时长未处理，将按原稿自动发布。</div>';
      }
    }
    html += "</div></div>";
    html += '<div class="mi-btn-row" style="margin-top:12px;">';
    html += '<button class="mi-btn ghost" data-mia="goto" data-id="assignments">取消</button>';
    html += '<button class="mi-btn primary" data-mia="ed-submit" ' + (e.sending ? "disabled" : "") + ">" + (e.sending ? "发布中…" : "发布作业") + "</button>";
    html += "</div>";
    return html;
  }

  function submitEditor() {
    var m = M(); if (!m) return; var e = m.editor;
    if (!e.title || !e.title.trim()) { fail("请填写作业标题"); return; }
    if (!(e.classIds || []).length) { fail("请选择发布班级"); return; }
    if (!TYPE_META[e.type]) { fail("作业类型无效"); return; }
    e.sending = true; RENDER();
    var body = {
      type: e.type, title: e.title.trim(), content: e.content || "",
      classIds: e.classIds, frameCode: e.frameCode || "",
      deadline: e.deadline ? new Date(e.deadline).getTime() : 0,
      joint: !!e.joint, jointAutoHours: Number(e.jointAutoHours) || 24
    };
    api("POST", "/api/mini/assignments", body).then(function (d) {
      e.sending = false;
      done(d && d.joint ? "已提交共同发布，等待 A 级审批" : "作业发布成功");
      var id = d && d.assignment && d.assignment.id;
      if (id) loadAssignmentDetail(id); else go("assignments");
    }).catch(function (e2) { e.sending = false; fail(e2.message || "发布失败"); });
  }

  function loadSets() {
    var m = M(); if (!m) return;
    m.setsLoading = true; RENDER();
    api("GET", "/api/mini/sets").then(function (d) {
      m.setsLoading = false; m.sets = (d && d.list) || []; RENDER();
    }).catch(function (e) { m.setsLoading = false; fail(e.message || "加载作业集失败"); });
  }
  function setsHtml() {
    var m = M();
    var html = '<div class="mi-section-head"><b>作业集</b><span>按框题归档</span></div>';
    html += '<div class="mi-hint">将所有作业按 24 框题归类，便于按课复习。</div>';
    if (m.setsLoading) return html + loadingHtml();
    var list = m.sets || [];
    if (!list.length) return html + emptyHtml("package", "暂无作业集");
    list.forEach(function (g) {
      var code = g.frameCode || "_none";
      var label = code === "_none" ? "未关联框题" : (code + " " + frameName(code));
      html += '<div class="mi-row" data-mia="set-open" data-id="' + esc(code) + '">';
      html += '<div class="mi-row-main"><b>' + esc(label) + "</b><span>共 " + g.assignments.length + " 份作业</span></div>";
      html += '<span class="mi-status">' + esc(lessonOf(code === "_none" ? "" : code)) + "</span></div>";
    });
    return html;
  }
  function loadSetDetail(code) {
    var m = M(); if (!m) return;
    m.setCode = code; m.setList = null; m.asgLoading = true; RENDER();
    api("GET", "/api/mini/sets/" + encodeURIComponent(code)).then(function (d) {
      m.asgLoading = false; m.setList = (d && d.list) || []; RENDER();
    }).catch(function (e) { m.asgLoading = false; fail(e.message || "加载失败"); });
  }
  function setDetailHtml() {
    var m = M();
    var code = m.setCode;
    var label = code === "_none" ? "未关联框题" : (code + " " + frameName(code));
    var html = '<div class="mi-section-head"><b>' + esc(label) + '</b><span>' + esc(lessonOf(code === "_none" ? "" : code)) + '</span></div>';
    if (m.asgLoading) return html + loadingHtml();
    var list = m.setList || [];
    if (!list.length) return html + emptyHtml("package", "该框题暂无作业");
    list.forEach(function (a) { html += assignmentRowHtml(a, false); });
    html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn ghost" data-mia="goto" data-id="sets">← 返回作业集</button></div>';
    return html;
  }

  function loadFrames() {
    var m = M(); if (!m) return;
    m.framesLoading = true; RENDER();
    api("GET", "/api/mini/frames").then(function (d) {
      m.framesLoading = false; m.frames = (d && d.list) || [];
      if (!m.myProgress) loadMyProgress(); else RENDER();
    }).catch(function (e) { m.framesLoading = false; fail(e.message || "加载框题失败"); });
  }
  function loadMyProgress() {
    var m = M(); if (!m) return;
    api("GET", "/api/mini/progress/me").then(function (d) {
      m.myProgress = d || {}; RENDER();
    }).catch(function () {});
  }
  function framesHtml() {
    var m = M();
    var frames = m.frames;
    var my = (m.myProgress && m.myProgress.frames) || {};
    var codes = frames ? frames.map(function (f) { return f.code; }) : frameCodes();
    var html = '<div class="mi-section-head"><b>24 框题</b><span>八年级道德与法治</span></div>';
    html += '<div class="mi-hint">点击框题查看该框题下的作业。绿色表示你已完成该框题背诵。</div>';
    if (m.framesLoading && !frames) return html + loadingHtml();
    for (var l = 1; l <= 12; l++) {
      html += '<div class="mi-section-head" style="margin-top:10px;"><b>' + esc(LESSONS[l - 1]) + "</b></div>";
      html += '<div class="mi-frame-grid">';
      for (var b = 1; b <= 2; b++) {
        var code = l + "." + b;
        var on = !!my[code];
        html += '<div class="mi-frame-card' + (on ? " on" : "") + '" data-mia="frame-open" data-id="' + code + '">';
        html += '<div class="code">' + code + " " + (on ? window.ic("check") : "") + "</div>";
        html += '<div class="nm">' + esc(frameName(code).replace(/^第\d+课 /, "")) + "</div></div>";
      }
      html += "</div>";
    }
    return html;
  }
  function progressMeHtml() {
    var m = M();
    var my = m.myProgress;
    var frames = my ? my.frames : {};
    var codes = (my && my.codes && my.codes.length) ? my.codes : frameCodes();
    var done = codes.filter(function (c) { return !!frames[c]; }).length;
    var pp = pct(done, codes.length);
    var html = '<div class="mi-section-head"><b>我的背诵进度</b></div>';
    html += '<div style="text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">';
    html += '<div class="mi-ring" style="--p:' + pp + '%"><i><b>' + done + "/" + codes.length + "</b><span>已完成</span></i></div>";
    html += '<div class="mi-meta">完成度 ' + pp + '%</div></div>';
    html += '<div class="mi-section-head" style="margin-top:12px;"><b>24 框题完成情况</b></div>';
    for (var l = 1; l <= 12; l++) {
      html += '<div class="mi-section-head" style="margin-top:8px;"><b style="font-size:12px;">' + esc(LESSONS[l - 1]) + "</b></div>";
      html += '<div class="mi-frame-grid">';
      for (var b = 1; b <= 2; b++) {
        var code = l + "." + b; var on = !!frames[code];
        var info = frames[code];
        html += '<div class="mi-frame-card' + (on ? " on" : "") + '" data-mia="frame-open" data-id="' + code + '">';
        html += '<div class="code">' + code + (on ? " ✓" : "") + "</div>";
        html += '<div class="nm">' + esc(frameName(code).replace(/^第\d+课 /, "")) + "</div>";
        if (on && info) html += '<div class="mi-meta">' + esc(info.byName || "") + " " + esc(fmtDate(info.at)) + "</div>";
        html += "</div>";
      }
      html += "</div>";
    }
    html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn ghost" data-mia="tab" data-id="progress">查看班级矩阵 →</button></div>';
    return html;
  }

  function loadProgressMatrix() {
    var m = M(); if (!m) return;
    m.mxLoading = true; RENDER();
    var f = m.mxFilter || {};
    var url = "/api/mini/progress/matrix";
    var qs = [];
    if (f.classId) qs.push("classId=" + encodeURIComponent(f.classId));
    if (f.groupNo) qs.push("groupNo=" + encodeURIComponent(f.groupNo));
    if (qs.length) url += "?" + qs.join("&");
    api("GET", url).then(function (d) {
      m.mxLoading = false; m.matrix = d || {}; RENDER();
    }).catch(function (e) { m.mxLoading = false; fail(e.message || "加载进度失败"); });
  }
  function progressHtml() {
    var m = M(); var s = m.session || {};
    var isStudent = !canReview(s);
    if (isStudent) {
      if (!m.myProgress) loadMyProgress();
      return progressMeHtml();
    }
    var html = '<div class="mi-section-head"><b>背诵进度矩阵</b></div>';
    var managed = managedClasses(s);
    var f = m.mxFilter || {};
    html += '<div class="mi-tabs">';
    managed.forEach(function (cid) {
      html += '<div class="mi-tab2' + ((f.classId || "") === cid ? " active" : "") + '" data-mia="mx-class" data-id="' + cid + '">' + esc(CLASS_LABEL[cid] || cid) + "</div>";
    });
    html += '<div class="mi-tab2' + (!f.classId ? " active" : "") + '" data-mia="mx-class" data-id="">全部</div>';
    html += "</div>";
    if (s.role !== "C") {
      html += '<div class="mi-chips">';
      html += '<button class="mi-chip' + (!f.groupNo ? " active" : "") + '" data-mia="mx-group" data-id="0">全部组</button>';
      for (var g = 1; g <= 10; g++) html += '<button class="mi-chip' + (Number(f.groupNo) === g ? " active" : "") + '" data-mia="mx-group" data-id="' + g + '">第' + g + "组</button>";
      html += "</div>";
    }
    html += '<div class="mi-grid-actions">';
    html += '<button class="mi-btn ghost" data-mia="mx-export">' + window.ic("file-text") + " 导出未完成名单</button>";
    html += '<button class="mi-btn ghost" data-mia="mx-refresh">' + window.ic("check-circle") + " 刷新</button>";
    html += "</div>";
    if (m.mxLoading) return html + loadingHtml();
    var mx = m.matrix;
    if (!mx || !mx.rows) return html + emptyHtml("bar-chart", "暂无进度数据");
    var codes = mx.codes || frameCodes();
    var rows = mx.rows || [];
    html += '<div class="mi-meta" style="margin:6px 0;">共 ' + rows.length + " 人 · " + codes.length + " 框题 · 横向滑动查看全部</div>";
    html += matrixTableHtml(rows, codes, s);
    if (m.mxExportText) {
      html += '<div class="mi-section-head"><b>导出结果</b><button class="mi-mini-btn" data-mia="mx-copy">复制</button></div>';
      html += '<pre style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:10px;font-size:12px;white-space:pre-wrap;max-height:240px;overflow:auto;">' + esc(m.mxExportText) + "</pre>";
    }
    return html;
  }
  function matrixTableHtml(rows, codes, session) {
    var html = '<div class="mi-mx"><table><thead><tr><th class="name">学生</th>';
    codes.forEach(function (c) { html += "<th>" + c + "</th>"; });
    html += "<th>完成</th></tr></thead><tbody>";
    rows.forEach(function (r) {
      var acc = r.account || {};
      var frames = r.frames || {};
      var done = codes.filter(function (c) { return !!frames[c]; }).length;
      html += '<tr><td class="name">' + esc(acc.displayName || acc.name || "—") + "<br><span style=\"font-weight:400;color:#64748b;font-size:10px;\">" + esc(acc.studentNo || "") + " " + esc((acc.groupLabel) || ("第" + (r.groupNo || "") + "组")) + "</span></td>";
      codes.forEach(function (c) {
        var on = !!frames[c];
        var can = canPassStudent(session, acc);
        var cls = on ? (frames[c] && frames[c].by === "self" ? "self" : "on") : (can ? "off" : "");
        var act = can ? (on ? 'data-mia="mx-unpass"' : 'data-mia="mx-pass"') : "";
        html += '<td><span class="mi-cell-dot ' + cls + '" ' + act + ' data-acc="' + esc(acc.id || "") + '" data-code="' + c + '">' + (on ? "✓" : (can ? "·" : "")) + "</span></td>";
      });
      html += "<td><b>" + done + "/" + codes.length + "</b></td></tr>";
    });
    html += "</tbody></table></div>";
    return html;
  }
  function mxPass(targetAccountId, code) {
    var m = M(); if (!m) return;
    api("POST", "/api/mini/progress/pass", { targetAccountId: targetAccountId, frameCode: code }).then(function (d) {
      done(code + " 已标记通过");
      if (m.matrix && m.matrix.rows) {
        m.matrix.rows.forEach(function (r) { if (r.account && r.account.id === targetAccountId) { r.frames = d.frames || r.frames; } });
      }
      loadMyProgress(); RENDER();
    }).catch(function (e) { fail(e.message || "标记失败"); });
  }
  function mxUnpass(targetAccountId, code) {
    var m = M(); if (!m) return;
    api("POST", "/api/mini/progress/unpass", { targetAccountId: targetAccountId, frameCode: code }).then(function (d) {
      done(code + " 已撤销通过");
      if (m.matrix && m.matrix.rows) {
        m.matrix.rows.forEach(function (r) { if (r.account && r.account.id === targetAccountId) { r.frames = d.frames || r.frames; } });
      }
      loadMyProgress(); RENDER();
    }).catch(function (e) { fail(e.message || "撤销失败"); });
  }
  function mxExport() {
    var m = M(); if (!m) return;
    var f = m.mxFilter || {};
    var url = "/api/mini/progress/export";
    var qs = [];
    if (f.classId) qs.push("classId=" + encodeURIComponent(f.classId));
    if (f.groupNo) qs.push("groupNo=" + encodeURIComponent(f.groupNo));
    if (qs.length) url += "?" + qs.join("&");
    api("GET", url).then(function (d) { m.mxExportText = (d && d.text) || ""; RENDER(); })
      .catch(function (e) { fail(e.message || "导出失败"); });
  }
  function mxCopy() {
    var m = M(); if (!m || !m.mxExportText) return;
    var txt = m.mxExportText;
    if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { done("已复制到剪贴板"); }, function () { fallbackCopy(txt); });
    else fallbackCopy(txt);
  }
  function fallbackCopy(txt) {
    try {
      var ta = document.createElement("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
      document.execCommand("copy"); document.body.removeChild(ta); done("已复制到剪贴板");
    } catch (e) { fail("复制失败，请手动选择"); }
  }

  function loadReview() {
    var m = M(); if (!m) return;
    m.reviewLoading = true; RENDER();
    api("GET", "/api/mini/video/review").then(function (d) {
      m.reviewLoading = false; m.reviewList = (d && d.list) || []; RENDER();
    }).catch(function (e) { m.reviewLoading = false; fail(e.message || "加载审核列表失败"); });
  }
  function reviewHtml() {
    var m = M(); var s = m.session || {};
    if (!canReview(s)) return emptyHtml("video", "无审核权限");
    var html = '<div class="mi-section-head"><b>视频审核</b><span>背诵视频合规性</span></div>';
    html += '<div class="mi-hint">审核通过后系统自动标记对应框题「已背」。驳回需填写原因。</div>';
    if (m.reviewLoading) return html + loadingHtml();
    var list = m.reviewList || [];
    if (!list.length) return html + emptyHtml("check-circle", "暂无待审视频");
    html += '<div class="mi-meta" style="margin:6px 0;">待审核 ' + list.length + " 条</div>";
    list.forEach(function (sb) {
      var acc = sb.account || {};
      var asg = sb.assignment || {};
      html += '<div class="mi-video-card">';
      html += '<video controls src="/api/mini/video/' + esc(sb.videoId) + '"></video>';
      html += '<div class="mi-row" style="border:none;padding:6px 0;"><div class="mi-row-main"><b>' + esc(acc.displayName || acc.name) + "</b>";
      html += "<span>" + esc(CLASS_LABEL[acc.classId] || acc.classId) + " · " + esc(acc.groupLabel || "") + " · 提交 " + esc(fmtTime(sb.createdAt)) + "</span></div>";
      html += subStatusPill(sb.status) + "</div>";
      if (asg.id) html += '<div class="mi-meta">作业：' + esc(asg.title) + " · " + typePillHtml(asg.type) + (asg.frameCode ? ' <span class="mi-pill info">' + esc(asg.frameCode) + "</span>" : "") + "</div>";
      html += '<div class="mi-btn-row">';
      html += '<button class="mi-btn primary" data-mia="vid-pass" data-id="' + esc(sb.id) + '">' + window.ic("check-circle") + " 通过</button>";
      html += '<button class="mi-btn ghost" data-mia="vid-reject" data-id="' + esc(sb.id) + '">' + window.ic("x-circle") + " 驳回</button>";
      html += "</div></div>";
    });
    return html;
  }
  function videoPass(id) {
    var m = M(); if (!m) return;
    api("POST", "/api/mini/video/" + encodeURIComponent(id) + "/review", { action: "pass" }).then(function () {
      done("已通过"); loadReview(); loadMyProgress();
    }).catch(function (e) { fail(e.message || "操作失败"); });
  }
  function videoReject(id) {
    openModal({ title: "驳回视频", body: "请填写驳回原因，学生将收到通知。", field: "rejectNote", fieldLabel: "驳回原因", placeholder: "例如：画面/声音不清，请重新录制", okText: "确认驳回", okId: "vid-reject:" + id, cancelText: "取消" });
  }
  function videoRejectDo(id, note) {
    api("POST", "/api/mini/video/" + encodeURIComponent(id) + "/review", { action: "reject", note: note || "视频不合格，请重新提交" }).then(function () {
      done("已驳回"); closeModal(); loadReview();
    }).catch(function (e) { closeModal(); fail(e.message || "操作失败"); });
  }

  function loadNotifications() {
    var m = M(); if (!m) return;
    m.notiLoading = true; RENDER();
    api("GET", "/api/mini/notifications").then(function (d) {
      m.notiLoading = false; m.notifications = (d && d.list) || []; RENDER();
    }).catch(function (e) { m.notiLoading = false; fail(e.message || "加载通知失败"); });
  }
  function notiPillHtml(kind) {
    var map = { info: { c: "#2563eb", t: "通知" }, ok: { c: "#16a34a", t: "已通过" }, warn: { c: "#d97706", t: "提醒" }, err: { c: "#dc2626", t: "驳回" } };
    var meta = map[kind] || map.info;
    return '<span class="mi-pill" style="background:' + meta.c + '">' + meta.t + "</span>";
  }
  function notificationsHtml() {
    var m = M();
    var html = '<div class="mi-section-head"><b>通知中心</b><button class="mi-mini-btn" data-mia="noti-readall">全部已读</button></div>';
    var kinds = [{ id: "", label: "全部" }, { id: "assignment", label: "作业" }, { id: "video", label: "视频" }, { id: "recite", label: "背诵" }, { id: "joint", label: "共同发布" }, { id: "system", label: "系统" }];
    html += '<div class="mi-chips">';
    kinds.forEach(function (k) { html += '<button class="mi-chip' + ((m.notiFilter || "") === k.id ? " active" : "") + '" data-mia="noti-filter" data-id="' + esc(k.id) + '">' + esc(k.label) + "</button>"; });
    html += "</div>";
    if (m.notiLoading) return html + loadingHtml();
    var list = (m.notifications || []).filter(function (n) { return !(m.notiFilter) || n.kind === m.notiFilter; });
    if (!list.length) return html + emptyHtml("bell", "暂无通知");
    list.forEach(function (n) {
      var cls = "mi-noti" + (n.read ? "" : " unread");
      html += '<div class="' + cls + '" data-mia="noti-open" data-id="' + esc(n.id) + '">';
      html += '<div class="mi-noti-head">' + notiPillHtml(n.kind) + "<b>" + esc(n.title) + "</b>";
      if (!n.read) html += '<span class="mi-dot"></span>';
      html += '<span class="mi-time">' + esc(fmtTime(n.createdAt)) + "</span></div>";
      html += "<p>" + esc(n.body || "") + "</p>";
      if (n.assignmentId) html += '<div class="mi-meta">关联作业 →</div>';
      html += "</div>";
    });
    return html;
  }
  function openNotification(id) {
    var m = M(); if (!m) return;
    var n = (m.notifications || []).filter(function (x) { return x.id === id; })[0];
    if (n && !n.read) { n.read = true; RENDER(); }
    api("POST", "/api/mini/notifications/" + encodeURIComponent(id) + "/read").then(function () {}).catch(function () {});
    if (n && n.assignmentId) loadAssignmentDetail(n.assignmentId);
  }
  function markAllRead() {
    api("POST", "/api/mini/notifications/read").then(function () { (this && this.loadNotifications) || loadNotifications(); done("已全部标记为已读"); }.bind(this)).catch(function (e) { fail(e.message || "操作失败"); });
  }

  function loadReports() {
    var m = M(); if (!m) return;
    m.repLoading = true; RENDER();
    api("GET", "/api/mini/reports/overview").then(function (d) {
      m.repLoading = false; m.report = d || {}; RENDER();
    }).catch(function (e) { m.repLoading = false; fail(e.message || "加载统计失败"); });
  }
  function reportsHtml() {
    var m = M(); var s = m.session || {};
    if (!canManage(s)) return emptyHtml("bar-chart", "无统计权限");
    var r = m.report || {};
    var html = '<div class="mi-section-head"><b>统计报表</b><span>' + esc((r.scope && r.scope.label) || "") + '</span></div>';
    if (m.repLoading) return html + loadingHtml();
    var prog = r.progress || {};
    var assign = r.assignments || {};
    var cls = r.classes || {};
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + (prog.total != null ? prog.total : 0) + "</b><span>学生总数</span></div>";
    html += '<div class="mi-stat"><b>' + pct(prog.doneFrames, prog.totalFrames) + "%</b><span>框题总完成率</span></div>";
    html += '<div class="mi-stat"><b>' + (assign.active || 0) + "</b><span>进行中作业</span></div>";
    html += '<div class="mi-stat"><b>' + (assign.total || 0) + "</b><span>累计作业</span></div>";
    html += "</div>";

    html += '<div class="mi-section-head"><b>各班完成率</b></div>';
    (cls.rows || []).forEach(function (c) {
      var pp = pct(c.doneFrames, c.totalFrames);
      html += '<div class="mi-row" style="flex-direction:column;align-items:stretch;">';
      html += '<div style="display:flex;justify-content:space-between;"><b>' + esc(c.label) + "</b><span class=\"mi-status\">" + c.doneStudents + "/" + c.totalStudents + " 人 · " + pp + "% 框题</span></div>";
      html += '<div class="mi-bar"><i style="width:' + pp + '%"></i></div></div>';
    });

    html += '<div class="mi-section-head"><b>框题完成排行（未完成较多）</b></div>';
    var fc = (r.frameCounts || []).slice().sort(function (a, b) { return (a.done || 0) - (b.done || 0); }).slice(0, 8);
    if (!fc.length) html += emptyHtml("grid", "暂无数据");
    fc.forEach(function (f) {
      var total = prog.total || 0;
      var pp = total ? pct(f.done, total) : 0;
      html += '<div class="mi-row" style="flex-direction:column;align-items:stretch;">';
      html += '<div style="display:flex;justify-content:space-between;"><b>' + esc(f.code) + " " + esc(f.name) + '</b><span class="mi-status">' + (f.done || 0) + "/" + total + " 人</span></div>";
      html += '<div class="mi-bar"><i style="width:' + pp + '%"></i></div></div>';
    });

    html += '<div class="mi-section-head"><b>作业完成情况</b></div>';
    (assign.byType || []).forEach(function (t) {
      html += '<div class="mi-kv"><span>' + esc((TYPE_META[t.type] || {}).label || t.type) + '</span><b>' + (t.submitted || 0) + " / " + (t.targets || 0) + " 提交</b></div>";
    });
    html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn ghost" data-mia="goto" data-id="progress">查看背诵矩阵 →</button></div>';
    return html;
  }

  function miniBarHtml(label, done, total, color) {
    var pp = pct(done, total);
    var c = color || "#2563eb";
    var html = '<div class="mi-row" style="flex-direction:column;align-items:stretch;">';
    html += '<div style="display:flex;justify-content:space-between;font-size:13px;"><span style="color:#475569;">' + esc(label) + '</span><b style="color:#0f172a;">' + done + "/" + total + " · " + pp + "%</b></div>";
    html += '<div class="mi-bar"><i style="width:' + pp + '%;background:' + c + '"></i></div></div>';
    return html;
  }
  function tagHtml(text, color) { return '<span class="mi-pill" style="background:' + (color || "#f1f5f9") + ';color:#475569;">' + esc(text) + "</span>"; }
  function lessonGroupHtml(activeCode, onPick) {
    var html = "";
    for (var l = 1; l <= 12; l++) {
      html += '<div class="mi-section-head" style="margin-top:8px;"><b style="font-size:12px;">' + esc(LESSONS[l - 1]) + "</b></div>";
      html += '<div class="mi-frame-grid">';
      for (var b = 1; b <= 2; b++) {
        var code = l + "." + b;
        html += '<div class="mi-frame-card' + (activeCode === code ? " on" : "") + '" data-mia="' + (onPick || "frame-open") + '" data-id="' + code + '">';
        html += '<div class="code">' + code + "</div><div class=\"nm\">" + esc(frameName(code).replace(/^第\d+课 /, "")) + "</div></div>";
      }
      html += "</div>";
    }
    return html;
  }

  function loadFrameDetail(code) {
    var m = M(); if (!m) return;
    m.frameCode = code; m.frameLoading = true; m.frameDetail = null; RENDER();
    var f = m.mxFilter || {};
    var murl = "/api/mini/progress/matrix";
    var qs = []; if (f.classId) qs.push("classId=" + encodeURIComponent(f.classId)); if (f.groupNo) qs.push("groupNo=" + encodeURIComponent(f.groupNo));
    if (qs.length) murl += "?" + qs.join("&");
    Promise.all([api("GET", "/api/mini/sets/" + encodeURIComponent(code)), api("GET", murl)]).then(function (rs) {
      var asgs = (rs[0] && rs[0].list) || [];
      var mx = rs[1] || {};
      var rows = mx.rows || [];
      var codes = mx.codes || frameCodes();
      var done = 0, total = rows.length;
      var undone = [];
      rows.forEach(function (r) {
        var frames = r.frames || {};
        if (frames[code]) done++; else undone.push(r.account);
      });
      m.frameDetail = {
        code: code, assignments: asgs, rows: rows, codes: codes,
        done: done, total: total, undone: undone, scope: mx.classId ? (CLASS_LABEL[mx.classId] || mx.classId) : "全部班级"
      };
      m.frameLoading = false; RENDER();
    }).catch(function (e) { m.frameLoading = false; fail(e.message || "加载框题详情失败"); });
  }

  function frameDetailHtml() {
    var m = M(); var s = m.session || {};
    var code = m.frameCode;
    var html = '<div class="mi-section-head"><b>' + esc(code + " " + frameName(code)) + '</b><span>' + esc(lessonOf(code)) + '</span></div>';
    if (m.frameLoading) return html + loadingHtml();
    var fd = m.frameDetail;
    if (!fd) return html + emptyHtml("grid", "暂无数据");
    var my = m.myProgress ? m.myProgress.frames : null;
    var mine = my ? !!my[code] : false;
    html += '<div class="mi-ann"><div class="mi-ann-head">';
    html += '<span class="mi-ann-type" style="background:#7c3aed">' + window.ic("grid") + "</span><b>" + esc(code) + " " + esc(frameName(code)) + "</b></div>";
    html += "<p>" + esc(lessonOf(code)) + " · 八年级道德与法治上册</p>";
    html += '<div class="mi-ann-foot">' + (mine ? '<span class="mi-pill good">我已完成</span>' : '<span class="mi-pill warn">我未完成</span>');
    html += '<span class="mi-pill info">' + esc(fd.scope) + " · 完成 " + fd.done + "/" + fd.total + "</span></div></div>";

    if (canReview(s)) {
      html += '<div class="mi-section-head"><b>班级完成情况</b><span>' + esc(fd.scope) + '</span></div>';
      html += miniBarHtml(code + " 框题完成率", fd.done, fd.total, "#7c3aed");
      if (fd.undone.length) {
        html += '<div class="mi-section-head"><b>未完成名单</b><button class="mi-mini-btn" data-mia="frame-export" data-id="' + code + '">导出</button></div>';
        html += '<div class="mi-check-list">';
        fd.undone.slice(0, 60).forEach(function (acc) {
          html += '<div class="mi-check"><span class="mi-check-box">' + window.ic("user") + "</span><b>" + esc(acc.displayName || acc.name) + "</b><em>" + esc(CLASS_LABEL[acc.classId] || acc.classId) + " · 学号 " + esc(acc.studentNo) + "</em></div>";
        });
        if (fd.undone.length > 60) html += '<div class="mi-meta">…共 ' + fd.undone.length + " 人，仅显示前 60 人</div>";
        html += "</div>";
      } else {
        html += emptyHtml("check-circle", "该框题全员已完成");
      }
    } else {
      html += '<div class="mi-section-head"><b>我的状态</b></div>';
      html += '<div class="mi-ring-wrap" style="text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;">';
      html += '<div class="mi-ring" style="--p:' + (mine ? 100 : 0) + '%"><i><b>' + (mine ? "✓" : "—") + "</b><span>" + (mine ? "已完成" : "未完成") + "</span></i></div></div>";
    }

    html += '<div class="mi-section-head"><b>该框题作业</b><span>' + fd.assignments.length + " 份</span></div>";
    if (!fd.assignments.length) html += emptyHtml("package", "该框题暂无作业");
    fd.assignments.forEach(function (a) { html += assignmentRowHtml(a, false); });

    html += '<div class="mi-section-head"><b>切换框题</b></div>';
    html += lessonGroupHtml(code, "frame-open");
    html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn ghost" data-mia="goto" data-id="frames">← 返回框题目录</button>';
    html += '<button class="mi-btn ghost" data-mia="set-open" data-id="' + esc(code) + '">查看作业集 →</button></div>';
    return html;
  }

  function loadMySubmissions() {
    var m = M(); if (!m) return;
    m.subsLoading = true; RENDER();
    api("GET", "/api/mini/submissions").then(function (d) {
      m.subsLoading = false; m.mySubs = (d && d.list) || [];
      var ids = {}; (m.mySubs || []).forEach(function (s) { ids[s.assignmentId] = true; });
      return api("GET", "/api/mini/assignments").then(function (ad) {
        var map = {}; ((ad && ad.list) || []).forEach(function (a) { map[a.id] = a; });
        (m.mySubs || []).forEach(function (s) { s.assignment = map[s.assignmentId] || null; });
        RENDER();
      });
    }).catch(function (e) { m.subsLoading = false; fail(e.message || "加载提交记录失败"); });
  }

  function mySubmissionsHtml() {
    var m = M(); var s = m.session || {};
    var html = '<div class="mi-section-head"><b>提交记录</b><span>' + (s.role === "student" ? "我的提交" : "范围内提交") + '</span></div>';
    var types = [{ id: "", label: "全部" }].concat(TYPE_IDS.map(function (t) { return { id: t, label: (TYPE_META[t] || {}).short || t }; }));
    html += '<div class="mi-chips">';
    types.forEach(function (t) { html += '<button class="mi-chip' + ((m.subsFilter || "") === t.id ? " active" : "") + '" data-mia="subs-filter" data-id="' + esc(t.id) + '">' + esc(t.label) + "</button>"; });
    html += "</div>";
    if (m.subsLoading) return html + loadingHtml();
    var list = m.mySubs || [];
    var f = m.subsFilter || "";
    if (f) list = list.filter(function (x) { return x.type === f; });
    if (!list.length) return html + emptyHtml("file-text", "暂无提交记录");
    html += '<div class="mi-meta" style="margin:6px 0;">共 ' + list.length + " 条</div>";
    list.forEach(function (sb) {
      var acc = sb.account || {}; var asg = sb.assignment || {};
      html += '<div class="mi-row" data-mia="asg-open" data-id="' + esc(sb.assignmentId) + '">';
      html += '<div class="mi-row-main"><b>' + esc(asg.title || ("作业 " + sb.assignmentId)) + "</b>";
      var meta = [typePillHtml(sb.type)];
      if (s.role !== "student") meta.push('<span class="mi-meta" style="display:inline;">' + esc(acc.displayName || acc.name) + " · " + esc(CLASS_LABEL[acc.classId] || acc.classId) + '</span>');
      html += "<span>" + meta.join(" ") + " · 提交 " + esc(fmtTime(sb.createdAt)) + "</span>";
      if (sb.note) html += '<div class="mi-meta" style="color:#dc2626;">备注：' + esc(sb.note) + "</div>";
      html += "</div>" + subStatusPill(sb.status) + "</div>";
    });
    return html;
  }

  function doSubApprove(id) {
    api("POST", "/api/mini/submissions/" + encodeURIComponent(id) + "/approve", {}).then(function () {
      done("已通过"); if (M().screen === "assignment") loadAssignmentDetail(M().asgId); else loadMySubmissions();
      loadMyProgress();
    }).catch(function (e) { fail(e.message || "操作失败"); });
  }
  function doSubReject(id) {
    openModal({ title: "驳回提交", body: "请填写驳回原因，提交人将收到通知。", field: "subRejectNote", fieldLabel: "驳回原因", placeholder: "例如：内容不完整，请重新提交", okText: "确认驳回", okId: "sub-reject:" + id, cancelText: "取消" });
  }
  function doSubRejectDo(id, note) {
    api("POST", "/api/mini/submissions/" + encodeURIComponent(id) + "/reject", { note: note || "不符合要求，请重新提交" }).then(function () {
      closeModal(); done("已驳回"); var mm = M(); if (mm.screen === "assignment") loadAssignmentDetail(mm.asgId); else loadMySubmissions();
    }).catch(function (e) { closeModal(); fail(e.message || "操作失败"); });
  }

  function aboutHtml() {
    var m = M();
    var html = '<div class="mi-section-head"><b>关于与帮助</b></div>';
    html += '<div class="mi-hero"><b>' + esc(SCHOOL_FULL) + "</b><p>" + esc(SCHOOL_NAME) + "</p></div>";
    html += '<div class="mi-section-head"><b>这是什么</b></div>';
    html += '<div class="mi-note">本小程序面向贵屿中学八年级（1）（2）班道德与法治科目，用于发布背诵与书面作业、记录 24 框题背诵进度、审核背诵视频。所有数据仅保存在本校服务器。</div>';
    html += '<div class="mi-section-head"><b>24 框题说明</b></div>';
    html += '<div class="mi-note">教材共 12 课，每课 2 框题，合计 24 框题。框题编号格式为「课号.框号」，例如 3.2 表示第 3 课第 2 框题。在「进度」页可查看全班矩阵，绿色表示已背。</div>';
    html += '<div class="mi-section-head"><b>角色与权限</b></div>';
    html += '<div class="mi-kv"><span>A 级课代表</span><b>两班全量管理、共同发布审批</b></div>';
    html += '<div class="mi-kv"><span>B 级课代表</span><b>仅 801 班管理</b></div>';
    html += '<div class="mi-kv"><span>C 级组长</span><b>仅本小组管理</b></div>';
    html += '<div class="mi-kv"><span>学生</span><b>仅查看与提交本人作业</b></div>';
    html += '<div class="mi-section-head"><b>作业类型</b></div>';
    TYPE_IDS.forEach(function (t) { var meta = TYPE_META[t] || {}; html += '<div class="mi-kv"><span>' + esc(meta.short) + '</span><b>' + esc(meta.label) + (meta.upload ? "（需上传视频）" : "") + "</b></div>"; });
    html += '<div class="mi-section-head"><b>使用流程</b></div>';
    html += '<div class="mi-note">① 首次进入选择「注册」→ 选班级 → 选学号姓名卡 → 设密码 → 滑动验证；② 登录后在首页查看待办；③ 在「作业」页提交作业，视频作业先上传再提交；④ 课代表在「进度」页标记背诵通过，在「视频审核」页审核背诵视频。</div>';
    html += '<div class="mi-section-head"><b>共同发布</b></div>';
    html += '<div class="mi-note">非 A 级课代表若向自己无权管理的班级布置作业，需勾选「共同发布」，提交后由 A 级课代表审批通过才会发布；超过约定时长未处理将自动按原稿发布。</div>';
    html += '<div class="mi-section-head"><b>数据与隐私</b></div>';
    html += '<div class="mi-note">背诵视频仅本人与有权限的课代表可见。框题通过记录包含标记人，便于追溯。退出登录不会清除服务器数据。</div>';
    html += '<div class="mi-section-head"><b>快捷入口</b></div>';
    html += '<div class="mi-tiles">';
    html += tileHtml("goto:home", "#2563eb", window.ic("home"), "返回首页", "");
    html += tileHtml("goto:progress", "#059669", window.ic("bar-chart"), "背诵进度", "");
    html += tileHtml("goto:frames", "#7c3aed", window.ic("grid"), "24 框题", "");
    html += tileHtml("goto:notifications", "#0891b2", window.ic("bell"), "通知中心", "");
    html += "</div>";
    html += '<div class="mi-meta" style="text-align:center;margin-top:14px;">' + esc(SCHOOL_SHORT) + " · 版本 v1.0</div>";
    return html;
  }

  var screenLoaders = {
    home: loadHome,
    assignments: loadAssignments,
    "assignment-new": loadEditor,
    sets: loadSets,
    frames: loadFrames,
    progress: function () { var s = (M() && M().session) || {}; if (canReview(s)) loadProgressMatrix(); else loadMyProgress(); },
    "progress-me": loadMyProgress,
    review: loadReview,
    notifications: loadNotifications,
    reports: loadReports,
    frame: loadFrameDetail,
    "my-submissions": loadMySubmissions,
    ranking: loadRanking,
    heatmap: loadHeatmap,
    about: function () {}
  };

  function doLogout() {
    api("POST", "/api/mini/logout", {}).then(function () {
      var m = M(); if (!m) return;
      m.session = null; m.screen = "auth"; m.authMode = "login"; m.authStep = 1;
      m.roster = null; m.captcha = null; m.home = null; m.myProgress = null;
      m.error = ""; m.info = "已退出登录"; RENDER();
    }).catch(function (e) { fail(e.message || "退出失败"); });
  }

  function asgWithdrawDo(id) {
    api("POST", "/api/mini/assignments/" + encodeURIComponent(id) + "/withdraw", {}).then(function () {
      closeModal(); done("作业已撤回"); loadAssignmentDetail(id);
    }).catch(function (e) { closeModal(); fail(e.message || "撤回失败"); });
  }
  function asgJointApprove(id) {
    api("POST", "/api/mini/assignments/" + encodeURIComponent(id) + "/joint-approve", {}).then(function () {
      done("已通过并发布"); loadAssignmentDetail(id);
    }).catch(function (e) { fail(e.message || "操作失败"); });
  }
  function asgJointRejectDo(id, note) {
    api("POST", "/api/mini/assignments/" + encodeURIComponent(id) + "/joint-reject", { note: note || "不符合发布要求" }).then(function () {
      closeModal(); done("已驳回"); loadAssignmentDetail(id);
    }).catch(function (e) { closeModal(); fail(e.message || "操作失败"); });
  }

  function loadReview() {
    var m = M(); if (!m) return;
    m.reviewLoading = true; RENDER();
    Promise.all([api("GET", "/api/mini/submissions"), api("GET", "/api/mini/assignments")]).then(function (rs) {
      var subs = (rs[0] && rs[0].list) || [];
      var asgs = (rs[1] && rs[1].list) || [];
      var map = {}; asgs.forEach(function (a) { map[a.id] = a; });
      m.reviewList = subs.filter(function (s) { return s.type === "video" && s.status === "pending"; })
        .map(function (s) { s.assignment = map[s.assignmentId] || null; return s; });
      m.reviewLoading = false; RENDER();
    }).catch(function (e) { m.reviewLoading = false; fail(e.message || "加载审核列表失败"); });
  }
  function videoPass(id) {
    api("POST", "/api/mini/submissions/" + encodeURIComponent(id) + "/approve", {}).then(function () {
      done("视频已通过"); loadReview(); loadMyProgress();
    }).catch(function (e) { fail(e.message || "操作失败"); });
  }
  function videoRejectDo(id, note) {
    api("POST", "/api/mini/submissions/" + encodeURIComponent(id) + "/reject", { note: note || "视频不合格，请重新录制" }).then(function () {
      closeModal(); done("已驳回"); loadReview();
    }).catch(function (e) { closeModal(); fail(e.message || "操作失败"); });
  }

  function openNotification(id) {
    var m = M(); if (!m) return;
    var n = (m.notifications || []).filter(function (x) { return x.id === id; })[0];
    if (n && !n.read) { n.read = true; RENDER(); }
    api("POST", "/api/mini/notifications/read", { id: id }).then(function () {}).catch(function () {});
    if (n && n.assignmentId) { m.screen = "assignment"; loadAssignmentDetail(n.assignmentId); }
  }
  function markAllRead() {
    api("POST", "/api/mini/notifications/read", {}).then(function () { loadNotifications(); done("已全部标记为已读"); })
      .catch(function (e) { fail(e.message || "操作失败"); });
  }

  function reportsHtml() {
    var m = M(); var s = m.session || {};
    if (!canManage(s)) return emptyHtml("bar-chart", "无统计权限");
    var r = m.report || {};
    var total = Number(r.totalCells) || 0, done = Number(r.totalDone) || 0;
    var pp = pct(done, total);
    var html = '<div class="mi-section-head"><b>统计报表</b><span>' + esc(managedClasses(s).map(function (c) { return CLASS_LABEL[c] || c; }).join("、")) + '</span></div>';
    if (m.repLoading) return html + loadingHtml();
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + (r.totalAccounts || 0) + "</b><span>学生总数</span></div>";
    html += '<div class="mi-stat"><b>' + pp + "%</b><span>框题总完成率</span></div>";
    html += '<div class="mi-stat"><b>' + (r.published || 0) + "/" + (r.assignments || 0) + "</b><span>已发布/累计作业</span></div>";
    html += '<div class="mi-stat"><b>' + (r.videoPending || 0) + "</b><span>待审视频</span></div>";
    html += "</div>";
    html += '<div class="mi-section-head"><b>框题完成总览</b></div>';
    html += '<div class="mi-ring-wrap" style="text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">';
    html += '<div class="mi-ring" style="--p:' + pp + '%"><i><b>' + done + "/" + total + "</b><span>已背框题格</span></i></div>";
    html += '<div class="mi-meta">共 ' + total + " 个框题格 · 已完成 " + done + " · 完成率 " + pp + "%</div></div>";
    html += '<div class="mi-section-head"><b>快捷分析</b></div>';
    html += '<div class="mi-tiles">';
    html += tileHtml("goto:progress", "#059669", window.ic("bar-chart"), "背诵矩阵", "逐人逐框题查看");
    html += tileHtml("mx-export", "#2563eb", window.ic("file-text"), "导出未完成", "生成未完成名单");
    html += tileHtml("goto:review", "#dc2626", window.ic("video"), "视频审核", (r.videoPending ? ("待审 " + r.videoPending) : "暂无待审"));
    html += tileHtml("goto:reports", "#475569", window.ic("refresh-cw"), "刷新统计", "重新拉取数据");
    html += "</div>";
    html += '<div class="mi-hint" style="margin-top:10px;">提示：在「进度」页可按班级/小组筛选，并可直接点击格子标记通过或撤销。</div>';
    return html;
  }

  function action(name, el) {
    var m = M(); if (!m) return;
    var rawId = el ? el.getAttribute("data-id") : null;
    var act = name; var sub = null;
    if (name && name.indexOf(":") >= 0) {
      var parts = name.split(":"); act = parts[0]; sub = parts.slice(1).join(":");
    }
    var id = (rawId != null && rawId !== "") ? rawId : sub;
    if (extraAction(act, el)) return;
    switch (act) {
      case "close-center": closeCenter(); return;
      case "clear-search": m.search = ""; RENDER(); return;
      case "open-app": openApp(id); return;
      case "leave-app": leaveApp(); return;
      case "tab": go(id); return;
      case "goto": go(id); return;

      case "auth-mode":
        m.authMode = id || "login"; m.authStep = 1; m.roster = null;
        m.form = { classId: "", studentNo: "", name: "", displayName: "", password: "", captchaToken: "", captchaX: 0 };
        m.captcha = null; m.error = ""; RENDER(); return;
      case "auth-class":
        m.form.classId = id; m.form.studentNo = ""; m.form.name = ""; m.form.displayName = "";
        m.authStep = 2; m.roster = null; RENDER(); loadRoster(); return;
      case "auth-pick": {
        var r = (m.roster || []).filter(function (x) { return String(x.studentNo) === String(id); })[0];
        if (!r) return;
        m.form.studentNo = r.studentNo; m.form.name = r.name; m.form.displayName = r.displayName || r.name;
        m.authStep = 3; RENDER(); return;
      }
      case "auth-back":
        unmountSlider();
        if (m.authStep > 1) m.authStep -= 1;
        if (m.authStep < 4) { m.captcha = null; m.capX = 0; m.capBusy = false; }
        m.error = ""; RENDER(); return;
      case "auth-next":
        if (m.authStep === 3) {
          if ((m.form.password || "").length < 6) { fail("密码至少 6 位"); return; }
          beginCaptcha();
        }
        return;

      case "asg-filter-type": m.asgFilter = m.asgFilter || {}; m.asgFilter.type = id || ""; loadAssignments(); return;
      case "asg-filter-status": m.asgFilter = m.asgFilter || {}; m.asgFilter.status = id || ""; loadAssignments(); return;
      case "asg-new": m.screen = "assignment-new"; loadEditor(); return;
      case "asg-open": m.screen = "assignment"; loadAssignmentDetail(id); return;
      case "asg-withdraw": openModal({ title: "确认撤回", body: "撤回后该作业将对所有学生不可见，且不可恢复。", okText: "确认撤回", okId: "asg-withdraw:" + id, cancelText: "取消" }); return;
      case "asg-joint-approve": asgJointApprove(id); return;
      case "asg-joint-reject": openModal({ title: "驳回共同发布", body: "请填写驳回原因，发起人将收到通知。", field: "jointRejectNote", fieldLabel: "驳回原因", placeholder: "例如：范围/内容不合适", okText: "确认驳回", okId: "asg-joint-reject:" + id, cancelText: "取消" }); return;

      case "submit-text": doSubmitText(id); return;
      case "submit-video": doSubmitVideo(id); return;
      case "video-clear": clearVideo(); return;
      case "ed-submit": submitEditor(); return;

      case "set-open": m.screen = "set"; loadSetDetail(id); return;

      case "mx-class": m.mxFilter = m.mxFilter || {}; m.mxFilter.classId = id || ""; loadProgressMatrix(); return;
      case "mx-group": m.mxFilter = m.mxFilter || {}; m.mxFilter.groupNo = Number(id) || 0; loadProgressMatrix(); return;
      case "mx-refresh": loadProgressMatrix(); return;
      case "mx-export": mxExport(); return;
      case "mx-copy": mxCopy(); return;
      case "mx-pass": mxPass(el.getAttribute("data-acc"), el.getAttribute("data-code")); return;
      case "mx-unpass": mxUnpass(el.getAttribute("data-acc"), el.getAttribute("data-code")); return;

      case "vid-pass": videoPass(id); return;
      case "vid-reject": videoReject(id); return;

      case "noti-open": openNotification(id); return;
      case "noti-readall": markAllRead(); return;

      case "frame-open": m.frameCode = id || "1.1"; m.screen = "frame"; loadFrameDetail(m.frameCode); return;
      case "my-subs": m.screen = "my-submissions"; loadMySubmissions(); return;
      case "subs-filter": m.subsFilter = id || ""; RENDER(); return;
      case "noti-filter": m.notiFilter = id || ""; RENDER(); return;
      case "sub-approve": doSubApprove(id); return;
      case "sub-reject": openModal({ title: "驳回提交", body: "请填写驳回原因，学生将收到通知。", field: "subRejectNote", fieldLabel: "驳回原因", placeholder: "例如：视频不清晰/背诵有误", okText: "确认驳回", okId: "sub-reject:" + id, cancelText: "取消" }); return;
      case "frame-export": frameExport(m.frameCode); return;
      case "ranking-sort": m.rankingSort = id || "done"; loadRanking(); return;
      case "logout": doLogout(); return;

      case "modal-mask": closeModal(); return;
      case "modal-cancel": closeModal(); return;
      case "modal-ok": {
        var okId = id || "";
        if (okId.indexOf("vid-reject:") === 0) { videoRejectDo(okId.slice("vid-reject:".length), m.modal ? m.modal.input : ""); return; }
        if (okId.indexOf("asg-withdraw:") === 0) { asgWithdrawDo(okId.slice("asg-withdraw:".length)); return; }
        if (okId.indexOf("asg-joint-reject:") === 0) { asgJointRejectDo(okId.slice("asg-joint-reject:".length), m.modal ? m.modal.input : ""); return; }
        if (okId.indexOf("sub-reject:") === 0) { doSubRejectDo(okId.slice("sub-reject:".length), m.modal ? m.modal.input : ""); return; }
        closeModal(); return;
      }
      default: return;
    }
  }

  function onField(name, value) {
    var m = M(); if (!m) return;
    if (name === "miniSearch") { m.search = value; applySearchFilter(value); return; }
    if (m.modal && m.modal.field === name) { m.modal.input = value; return; }
    if (!m.editor) m.editor = {};
    switch (name) {
      case "auth.password": m.form.password = value; return;
      case "submit.text": m.submitText = value; return;
      case "ed.type": m.editor.type = value; return;
      case "ed.title": m.editor.title = value; return;
      case "ed.content": m.editor.content = value; return;
      case "ed.frameCode": m.editor.frameCode = value; return;
      case "ed.deadline": m.editor.deadline = value; return;
      case "ed.jointHours": m.editor.jointAutoHours = value; return;
      case "ed.classIds": {
        var arr = m.editor.classIds || [];
        var idx = arr.indexOf(value);
        if (idx >= 0) arr.splice(idx, 1); else arr.push(value);
        m.editor.classIds = arr; RENDER(); return;
      }
      case "ed.joint": m.editor.joint = !m.editor.joint; RENDER(); return;
      default: return;
    }
  }

  function onFile(name, file) {
    if (name === "assignment-video") uploadVideo(file);
  }

  function frameExport(code) {
    var m = M(); if (!m) return;
    code = code || m.frameCode || "1.1";
    var build = function (rows) {
      var undone = [];
      (rows || []).forEach(function (r) { if (!((r.frames || {})[code])) undone.push(r.account); });
      var lines = ["框题 " + code + " " + frameName(code) + " 未完成名单（" + undone.length + " 人）"];
      undone.forEach(function (acc, i) {
        lines.push((i + 1) + ". " + (acc.displayName || acc.name) + "  " + (CLASS_LABEL[acc.classId] || acc.classId) + " 学号" + acc.studentNo + " " + (acc.groupLabel || ""));
      });
      copyText(lines.join("\n"));
      done("已复制 " + code + " 未完成名单（" + undone.length + " 人）");
    };
    if (m.frameDetail && m.frameDetail.code === code && m.frameDetail.rows) { build(m.frameDetail.rows); return; }
    var f = m.mxFilter || {}; var url = "/api/mini/progress/matrix"; var qs = [];
    if (f.classId) qs.push("classId=" + encodeURIComponent(f.classId)); if (f.groupNo) qs.push("groupNo=" + encodeURIComponent(f.groupNo));
    if (qs.length) url += "?" + qs.join("&");
    api("GET", url).then(function (d) { build((d && d.rows) || []); }).catch(function (e) { fail(e.message || "导出失败"); });
  }

  function loadRanking() {
    var m = M(); if (!m) return;
    m.rankLoading = true; RENDER();
    var f = m.mxFilter || {}; var url = "/api/mini/progress/matrix"; var qs = [];
    if (f.classId) qs.push("classId=" + encodeURIComponent(f.classId)); if (f.groupNo) qs.push("groupNo=" + encodeURIComponent(f.groupNo));
    if (qs.length) url += "?" + qs.join("&");
    api("GET", url).then(function (d) {
      var rows = (d && d.rows) || []; var codes = (d && d.codes) || frameCodes();
      var list = rows.map(function (r) {
        var fr = r.frames || {}; var done = 0; codes.forEach(function (c) { if (fr[c]) done++; });
        return { account: r.account, done: done, total: codes.length, pct: pct(done, codes.length), last: r.lastMarkedAt };
      });
      var sort = m.rankingSort || "done";
      list.sort(function (a, b) {
        if (sort === "asc") return a.done - b.done || (a.account.studentNo || "").localeCompare(b.account.studentNo || "");
        return b.done - a.done || (a.account.studentNo || "").localeCompare(b.account.studentNo || "");
      });
      var groups = {};
      rows.forEach(function (r) {
        var g = (r.account && r.account.groupNo) || 0; if (!groups[g]) groups[g] = { done: 0, total: 0, label: (r.account && r.account.groupLabel) || ("第" + g + "组") };
        var fr = r.frames || {}; codes.forEach(function (c) { if (fr[c]) groups[g].done++; });
        groups[g].total += codes.length;
      });
      var garr = Object.keys(groups).map(function (k) { var g = groups[k]; g.pct = pct(g.done, g.total); g.key = k; return g; })
        .sort(function (a, b) { return b.pct - a.pct; });
      m.ranking = { list: list, groups: garr, codes: codes, scope: d.classId ? (CLASS_LABEL[d.classId] || d.classId) : "全部班级" };
      m.rankLoading = false; RENDER();
    }).catch(function (e) { m.rankLoading = false; fail(e.message || "加载排行失败"); });
  }

  function rankingHtml() {
    var m = M(); var s = m.session || {};
    if (!canReview(s)) return emptyHtml("trophy", "无查看权限");
    var html = '<div class="mi-section-head"><b>完成排行</b><span>' + esc((m.ranking && m.ranking.scope) || "") + '</span></div>';
    var classes = managedClasses(s); var cur = (m.mxFilter && m.mxFilter.classId) || "";
    html += '<div class="mi-chips"><button class="mi-chip' + (!cur ? " active" : "") + '" data-mia="mx-class" data-id="">全部</button>';
    classes.forEach(function (c) { html += '<button class="mi-chip' + (cur === c ? " active" : "") + '" data-mia="mx-class" data-id="' + esc(c) + '">' + esc(CLASS_LABEL[c] || c) + "</button>"; });
    html += "</div>";
    if (m.rankLoading) return html + loadingHtml();
    var rk = m.ranking; if (!rk) return html + emptyHtml("trophy", "暂无数据");
    var sort = m.rankingSort || "done";
    html += '<div class="mi-section-head"><b>个人完成度</b>';
    html += '<span><button class="mi-mini-btn' + (sort === "done" ? " active" : "") + '" data-mia="ranking-sort" data-id="done">从高到低</button>';
    html += '<button class="mi-mini-btn' + (sort === "asc" ? " active" : "") + '" data-mia="ranking-sort" data-id="asc">从低到高</button></span></div>';
    rk.list.forEach(function (r, i) {
      var isMe = s.id && r.account && r.account.id === s.id;
      var medal = i < 3 ? ["🥇", "🥈", "🥉"][i] : (i + 1);
      html += '<div class="mi-row' + (isMe ? " mi-row-me" : "") + '" data-mia="frame-open" data-id="1.1">';
      html += '<div class="mi-row-main"><b>' + medal + " " + esc(r.account.displayName || r.account.name) + (isMe ? "（我）" : "") + "</b>";
      html += "<span>" + esc(CLASS_LABEL[r.account.classId] || r.account.classId) + " · " + esc(r.account.groupLabel || "") + " · 最近标记 " + esc(fmtTime(r.last)) + "</span></div>";
      html += '<div style="text-align:right;"><b>' + r.done + "/" + r.total + "</b><div class=\"mi-status\">" + r.pct + "%</div></div></div>";
      html += '<div class="mi-bar"><i style="width:' + r.pct + '%;background:' + (r.pct >= 80 ? "#059669" : r.pct >= 50 ? "#d97706" : "#dc2626") + '"></i></div>';
    });
    html += '<div class="mi-section-head"><b>小组完成度</b></div>';
    rk.groups.forEach(function (g, i) {
      html += miniBarHtml((i + 1) + ". " + esc(g.label) + "（" + (g.done / Math.max(1, g.total) * (rk.codes.length) | 0) + "）", g.done, g.total, "#db2777");
    });
    html += '<div class="mi-hint" style="margin-top:10px;">数据来源于「进度」矩阵，点击「进度」可逐格标记通过。</div>';
    return html;
  }

  function loadHeatmap() {
    var m = M(); if (!m) return;
    m.hmLoading = true; RENDER();
    var f = m.mxFilter || {}; var url = "/api/mini/progress/matrix"; var qs = [];
    if (f.classId) qs.push("classId=" + encodeURIComponent(f.classId));
    if (qs.length) url += "?" + qs.join("&");
    api("GET", url).then(function (d) {
      var rows = (d && d.rows) || []; var codes = (d && d.codes) || frameCodes();
      var byClass = {};
      rows.forEach(function (r) {
        var cid = (r.account && r.account.classId) || "?"; if (!byClass[cid]) byClass[cid] = [];
        byClass[cid].push(r);
      });
      var blocks = Object.keys(byClass).map(function (cid) {
        var rs = byClass[cid]; var stat = {};
        codes.forEach(function (code) {
          var done = 0; rs.forEach(function (r) { if ((r.frames || {})[code]) done++; });
          stat[code] = { done: done, total: rs.length, pct: rs.length ? Math.round(done * 100 / rs.length) : 0 };
        });
        return { classId: cid, label: CLASS_LABEL[cid] || cid, stat: stat, count: rs.length };
      });
      m.heatmap = { blocks: blocks, codes: codes, scope: d.classId ? (CLASS_LABEL[d.classId] || d.classId) : "全部班级" };
      m.hmLoading = false; RENDER();
    }).catch(function (e) { m.hmLoading = false; fail(e.message || "加载热力图失败"); });
  }

  function heatColor(p) {
    if (p >= 100) return "#059669";
    if (p >= 80) return "#10b981";
    if (p >= 60) return "#84cc16";
    if (p >= 40) return "#eab308";
    if (p >= 20) return "#f97316";
    if (p > 0) return "#ef4444";
    return "#e2e8f0";
  }
  function heatmapHtml() {
    var m = M(); var s = m.session || {};
    if (!canReview(s)) return emptyHtml("grid", "无查看权限");
    var html = '<div class="mi-section-head"><b>框题热力图</b><span>' + esc((m.heatmap && m.heatmap.scope) || "") + '</span></div>';
    var classes = managedClasses(s); var cur = (m.mxFilter && m.mxFilter.classId) || "";
    html += '<div class="mi-chips"><button class="mi-chip' + (!cur ? " active" : "") + '" data-mia="mx-class" data-id="">全部</button>';
    classes.forEach(function (c) { html += '<button class="mi-chip' + (cur === c ? " active" : "") + '" data-mia="mx-class" data-id="' + esc(c) + '">' + esc(CLASS_LABEL[c] || c) + "</button>"; });
    html += "</div>";
    if (m.hmLoading) return html + loadingHtml();
    var hm = m.heatmap; if (!hm) return html + emptyHtml("grid", "暂无数据");
    html += '<div class="mi-meta" style="margin:6px 0;">颜色越深表示完成率越高；点击格子查看框题详情</div>';
    html += '<div style="display:flex;align-items:center;gap:6px;font-size:12px;color:#64748b;margin-bottom:8px;">';
    [0, 20, 40, 60, 80, 100].forEach(function (p) { html += '<span style="display:inline-block;width:16px;height:16px;border-radius:3px;background:' + heatColor(p) + ';"></span><span>' + p + "%</span>"; });
    html += "</div>";
    hm.blocks.forEach(function (b) {
      html += '<div class="mi-section-head"><b>' + esc(b.label) + '</b><span>' + b.count + " 人</span></div>";
      for (var l = 1; l <= 12; l++) {
        html += '<div style="display:flex;align-items:center;gap:4px;margin:2px 0;"><span style="width:42px;font-size:11px;color:#64748b;">' + esc(LESSONS[l - 1].replace("第", "").replace("课", "")) + "</span>";
        for (var bb = 1; bb <= 2; bb++) {
          var code = l + "." + bb; var st = b.stat[code] || { done: 0, total: 0, pct: 0 };
          html += '<div class="mi-frame-card" data-mia="frame-open" data-id="' + code + '" style="background:' + heatColor(st.pct) + ';color:' + (st.pct >= 40 ? "#fff" : "#334155") + ';min-width:54px;" title="' + code + " " + st.done + "/" + st.total + '">';
          html += '<div class="code">' + code + '</div><div class="nm">' + st.done + "/" + st.total + "</div></div>";
        }
        html += "</div>";
      }
    });
    return html;
  }

  function skeletonHtml(rows) {
    var html = ""; for (var i = 0; i < (rows || 3); i++) {
      html += '<div class="mi-row" style="opacity:.6;"><div class="mi-row-main"><div style="height:14px;width:40%;background:#e2e8f0;border-radius:4px;"></div><div style="height:10px;width:70%;background:#e2e8f0;border-radius:4px;margin-top:6px;"></div></div>';
      html += '<div style="width:50px;height:18px;background:#e2e8f0;border-radius:4px;"></div></div>';
    }
    return html;
  }

  window.MiniUI = {
    init: init,
    openCenter: openCenter,
    closeCenter: closeCenter,
    isOpen: isOpen,
    isInApp: isInApp,
    openApp: openApp,
    leaveApp: leaveApp,
    go: go,
    render: RENDER,
    paint: paint
  };
﻿  // ===== 增强：统计报表（并行拉 overview + matrix，按课 / 按班级 / 学生分布分析）=====
  function loadReports() {
    var m = M(); if (!m) return;
    m.repLoading = true; RENDER();
    var f = m.mxFilter || {}; var murl = "/api/mini/progress/matrix"; var qs = [];
    if (f.classId) qs.push("classId=" + encodeURIComponent(f.classId));
    if (qs.length) murl += "?" + qs.join("&");
    Promise.all([api("GET", "/api/mini/reports/overview"), api("GET", murl)]).then(function (rs) {
      m.report = rs[0] || {};
      var mx = rs[1] || {}; var rows = mx.rows || []; var codes = mx.codes || frameCodes();
      var byLesson = {}; var byClass = {}; var buckets = { done: 0, half: 0, none: 0 };
      for (var l = 1; l <= 12; l++) byLesson[l] = { done: 0, total: 0 };
      rows.forEach(function (r) {
        var fr = r.frames || {}; var acc = r.account || {};
        var cid = acc.classId || "?";
        if (!byClass[cid]) byClass[cid] = { done: 0, total: 0, label: CLASS_LABEL[cid] || cid };
        codes.forEach(function (c) {
          var ll = lessonOf(c);
          if (byLesson[ll]) byLesson[ll].total++;
          byClass[cid].total++;
          if (fr[c]) { if (byLesson[ll]) byLesson[ll].done++; byClass[cid].done++; }
        });
        var myDone = codes.filter(function (c) { return fr[c]; }).length;
        if (myDone === codes.length) buckets.done++;
        else if (myDone > 0) buckets.half++;
        else buckets.none++;
      });
      m.reportMatrix = {
        rows: rows, codes: codes, byLesson: byLesson, byClass: byClass, buckets: buckets,
        scope: mx.classId ? (CLASS_LABEL[mx.classId] || mx.classId) : "全部班级"
      };
      m.repLoading = false; RENDER();
    }).catch(function (e) { m.repLoading = false; fail(e.message || "加载统计失败"); });
  }

  function reportsHtml() {
    var m = M(); var s = m.session || {};
    if (!canManage(s)) return emptyHtml("bar-chart", "无统计权限");
    var r = m.report || {};
    var total = Number(r.totalCells) || 0, done = Number(r.totalDone) || 0;
    var pp = pct(done, total);
    var classes = managedClasses(s); var cur = (m.mxFilter && m.mxFilter.classId) || "";
    var html = '<div class="mi-section-head"><b>统计报表</b><button class="mi-mini-btn" data-mia="rep-refresh">刷新</button></div>';
    html += '<div class="mi-chips"><button class="mi-chip' + (!cur ? " active" : "") + '" data-mia="rep-class" data-id="">全部班级</button>';
    classes.forEach(function (c) { html += '<button class="mi-chip' + (cur === c ? " active" : "") + '" data-mia="rep-class" data-id="' + esc(c) + '">' + esc(CLASS_LABEL[c] || c) + "</button>"; });
    html += "</div>";
    if (m.repLoading) return html + loadingHtml();
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + (r.totalAccounts || 0) + "</b><span>学生总数</span></div>";
    html += '<div class="mi-stat"><b>' + pp + "%</b><span>框题总完成率</span></div>";
    html += '<div class="mi-stat"><b>' + (r.published || 0) + "/" + (r.assignments || 0) + "</b><span>已发布/累计作业</span></div>";
    html += '<div class="mi-stat"><b>' + (r.videoPending || 0) + "</b><span>待审视频</span></div>";
    html += "</div>";
    var mx = m.reportMatrix;
    if (mx) {
      html += '<div class="mi-section-head"><b>框题完成总览</b><span>' + esc(mx.scope) + '</span></div>';
      html += '<div class="mi-ring-wrap" style="text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">';
      html += '<div class="mi-ring" style="--p:' + pp + '%"><i><b>' + done + "/" + total + "</b><span>已背框题格</span></i></div>";
      html += '<div class="mi-meta">完成率 ' + pp + "% · 共 " + total + " 格</div></div>";
      html += '<div class="mi-section-head"><b>学生完成分布</b></div>';
      html += '<div class="mi-stats">';
      html += '<div class="mi-stat" style="background:#ecfdf5;"><b style="color:#059669;">' + mx.buckets.done + "</b><span>全部完成</span></div>";
      html += '<div class="mi-stat" style="background:#fffbeb;"><b style="color:#d97706;">' + mx.buckets.half + "</b><span>进行中</span></div>";
      html += '<div class="mi-stat" style="background:#fef2f2;"><b style="color:#dc2626;">' + mx.buckets.none + "</b><span>未开始</span></div>";
      html += "</div>";
      html += '<div class="mi-section-head"><b>各课完成率</b></div>';
      for (var l = 1; l <= 12; l++) {
        var bl = mx.byLesson[l] || { done: 0, total: 0 };
        html += miniBarHtml(LESSONS[l - 1], bl.done, bl.total, "#2563eb");
      }
      html += '<div class="mi-section-head"><b>班级对比</b></div>';
      var cids = Object.keys(mx.byClass);
      if (!cids.length) html += emptyHtml("users", "暂无班级数据");
      cids.forEach(function (cid) {
        var bc = mx.byClass[cid];
        html += miniBarHtml(bc.label, bc.done, bc.total, "#db2777");
      });
    }
    html += '<div class="mi-section-head"><b>快捷分析</b></div>';
    html += '<div class="mi-tiles">';
    html += tileHtml("goto:progress", "#059669", window.ic("bar-chart"), "背诵矩阵", "逐人逐框题查看");
    html += tileHtml("mx-export", "#2563eb", window.ic("file-text"), "导出未完成", "生成未完成名单");
    html += tileHtml("goto:ranking", "#db2777", window.ic("trophy"), "完成排行", "学生/小组排行");
    html += tileHtml("goto:heatmap", "#9333ea", window.ic("grid"), "框题热力图", "完成分布");
    html += tileHtml("goto:review", "#dc2626", window.ic("video"), "视频审核", (r.videoPending ? ("待审 " + r.videoPending) : "暂无待审"));
    html += "</div>";
    html += '<div class="mi-hint" style="margin-top:10px;">数据来源：背诵矩阵与作业提交记录。切换班级可查看对应范围。</div>';
    return html;
  }

  // ===== 增强：框题详情（逐人可标记表格）=====
  function frameDetailHtml() {
    var m = M(); var s = m.session || {};
    var code = m.frameCode;
    var html = '<div class="mi-section-head"><b>' + esc(code + " " + frameName(code)) + '</b><span>' + esc(lessonOf(code)) + '</span></div>';
    html += lessonGroupHtml(code, "frame-open");
    if (m.frameLoading) return html + loadingHtml();
    var fd = m.frameDetail;
    if (!fd) return html + emptyHtml("grid", "暂无数据");
    var my = m.myProgress ? m.myProgress.frames : null;
    var mine = my ? !!my[code] : false;
    html += '<div class="mi-ann"><div class="mi-ann-head">';
    html += '<span class="mi-ann-type" style="background:#7c3aed">' + window.ic("grid") + "</span><b>" + esc(code) + " " + esc(frameName(code)) + "</b></div>";
    html += "<p>" + esc(lessonOf(code)) + " · 八年级道德与法治上册</p>";
    html += '<div class="mi-ann-foot">' + (mine ? '<span class="mi-pill good">我已完成</span>' : '<span class="mi-pill warn">我未完成</span>');
    html += '<span class="mi-pill info">' + esc(fd.scope) + " · 完成 " + fd.done + "/" + fd.total + "</span></div></div>";

    if (canReview(s)) {
      html += '<div class="mi-section-head"><b>班级完成情况</b><span>' + esc(fd.scope) + '</span></div>';
      html += miniBarHtml(code + " 框题完成率", fd.done, fd.total, "#7c3aed");
      if (fd.rows && fd.rows.length) {
        html += '<div class="mi-section-head"><b>逐人完成</b><span>点击操作可标记通过或撤销</span></div>';
        html += '<div class="mi-table-wrap"><table class="mi-table"><thead><tr><th>学生</th><th>状态</th><th>操作</th></tr></thead><tbody>';
        fd.rows.forEach(function (r) {
          var acc = r.account || {}; var fr = r.frames || {}; var on = !!fr[code];
          html += '<tr><td><b>' + esc(acc.displayName || acc.name) + '</b><div class="mi-meta">' + esc(CLASS_LABEL[acc.classId] || acc.classId) + " · " + esc(acc.groupLabel || "") + "</div></td>";
          html += "<td>" + (on ? '<span class="mi-pill good">已完成</span>' : '<span class="mi-pill warn">未完成</span>') + "</td>";
          html += "<td>";
          if (on) html += '<button class="mi-mini-btn" data-mia="frame-unpass" data-acc="' + esc(acc.id) + '" data-code="' + esc(code) + '">撤销</button>';
          else html += '<button class="mi-mini-btn" data-mia="frame-pass" data-acc="' + esc(acc.id) + '" data-code="' + esc(code) + '">标记通过</button>';
          html += "</td></tr>";
        });
        html += "</tbody></table></div>";
      }
      if (fd.undone.length) {
        html += '<div class="mi-section-head"><b>未完成名单</b><button class="mi-mini-btn" data-mia="frame-export" data-id="' + code + '">导出名单</button></div>';
        html += '<div class="mi-check-list">';
        fd.undone.slice(0, 60).forEach(function (acc) {
          html += '<div class="mi-check"><span class="mi-check-box">' + window.ic("user") + "</span><b>" + esc(acc.displayName || acc.name) + "</b><em>" + esc(CLASS_LABEL[acc.classId] || acc.classId) + " · 学号 " + esc(acc.studentNo) + "</em></div>";
        });
        if (fd.undone.length > 60) html += '<div class="mi-meta">…共 ' + fd.undone.length + " 人，仅显示前 60 人</div>";
        html += "</div>";
      } else if (fd.total) {
        html += emptyHtml("check-circle", "该框题全员已完成");
      }
    } else {
      html += '<div class="mi-section-head"><b>我的状态</b></div>';
      html += '<div class="mi-ring-wrap" style="text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;">';
      html += '<div class="mi-ring" style="--p:' + (mine ? 100 : 0) + '%"><i><b>' + (mine ? "✓" : "—") + "</b><span>" + (mine ? "已完成" : "未完成") + "</span></i></div></div>";
    }

    html += '<div class="mi-section-head"><b>该框题作业</b><span>' + fd.assignments.length + " 份</span></div>";
    if (!fd.assignments.length) html += emptyHtml("package", "该框题暂无作业");
    fd.assignments.forEach(function (a) { html += assignmentRowHtml(a, false); });
    html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn ghost" data-mia="goto" data-id="frames">← 返回框题目录</button>';
    html += '<button class="mi-btn ghost" data-mia="set-open" data-id="' + esc(code) + '">查看作业集 →</button></div>';
    return html;
  }

  // ===== 增强：视频审核（班级 / 框题筛选 + 统计卡 + 批量通过）=====
  function loadReview() {
    var m = M(); if (!m) return;
    m.reviewLoading = true; RENDER();
    Promise.all([api("GET", "/api/mini/submissions"), api("GET", "/api/mini/assignments")]).then(function (rs) {
      var subs = (rs[0] && rs[0].list) || [];
      var asgs = (rs[1] && rs[1].list) || [];
      var map = {}; asgs.forEach(function (a) { map[a.id] = a; });
      var all = subs.filter(function (x) { return x.type === "video" && x.status === "pending"; })
        .map(function (x) { x.assignment = map[x.assignmentId] || null; return x; });
      m.reviewAll = all;
      applyReviewFilter();
    }).catch(function (e) { m.reviewLoading = false; fail(e.message || "加载审核列表失败"); });
  }
  function applyReviewFilter() {
    var m = M(); if (!m) return;
    var all = m.reviewAll || []; var f = m.reviewFilter || {};
    m.reviewList = all.filter(function (sb) {
      var acc = sb.account || {}; var asg = sb.assignment || {};
      if (f.classId && acc.classId !== f.classId) return false;
      if (f.frameCode && asg.frameCode !== f.frameCode) return false;
      return true;
    });
    m.reviewLoading = false; RENDER();
  }
  function reviewHtml() {
    var m = M(); var s = m.session || {};
    if (!canReview(s)) return emptyHtml("video", "无审核权限");
    var html = '<div class="mi-section-head"><b>视频审核</b><span>背诵视频合规性</span></div>';
    html += '<div class="mi-hint">审核通过后系统自动标记对应框题「已背」。驳回需填写原因，学生将收到通知。</div>';
    var all = m.reviewAll || []; var list = m.reviewList || [];
    var today = new Date(); today.setHours(0, 0, 0, 0); var todayTs = today.getTime();
    var todayCount = all.filter(function (x) { return (x.createdAt || 0) >= todayTs; }).length;
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + all.length + "</b><span>待审总数</span></div>";
    html += '<div class="mi-stat"><b>' + todayCount + "</b><span>今日新增</span></div>";
    html += '<div class="mi-stat"><b>' + list.length + "</b><span>当前筛选</span></div>";
    html += "</div>";
    var classes = managedClasses(s); var curC = (m.reviewFilter && m.reviewFilter.classId) || "";
    html += '<div class="mi-section-head"><b>按班级筛选</b></div>';
    html += '<div class="mi-chips"><button class="mi-chip' + (!curC ? " active" : "") + '" data-mia="review-class" data-id="">全部</button>';
    classes.forEach(function (c) { html += '<button class="mi-chip' + (curC === c ? " active" : "") + '" data-mia="review-class" data-id="' + esc(c) + '">' + esc(CLASS_LABEL[c] || c) + "</button>"; });
    html += "</div>";
    var framesInReview = {}; all.forEach(function (x) { if (x.assignment && x.assignment.frameCode) framesInReview[x.assignment.frameCode] = true; });
    var fcodes = Object.keys(framesInReview).sort(); var curF = (m.reviewFilter && m.reviewFilter.frameCode) || "";
    if (fcodes.length) {
      html += '<div class="mi-section-head"><b>按框题筛选</b></div>';
      html += '<div class="mi-chips"><button class="mi-chip' + (!curF ? " active" : "") + '" data-mia="review-frame" data-id="">全部</button>';
      fcodes.forEach(function (c) { html += '<button class="mi-chip' + (curF === c ? " active" : "") + '" data-mia="review-frame" data-id="' + esc(c) + '">' + esc(c) + "</button>"; });
      html += "</div>";
    }
    html += '<div class="mi-btn-row" style="margin:8px 0;">';
    html += '<button class="mi-btn primary" data-mia="review-pass-all"' + (list.length ? "" : " disabled") + '>' + window.ic("check-circle") + " 全部通过当前筛选（" + list.length + "）</button>";
    html += "</div>";
    if (m.reviewLoading) return html + loadingHtml();
    if (!list.length) return html + emptyHtml("check-circle", "当前筛选下暂无待审视频");
    list.forEach(function (sb) {
      var acc = sb.account || {}; var asg = sb.assignment || {};
      html += '<div class="mi-video-card">';
      html += '<video controls src="/api/mini/video/' + esc(sb.videoId) + '"></video>';
      html += '<div class="mi-row" style="border:none;padding:6px 0;"><div class="mi-row-main"><b>' + esc(acc.displayName || acc.name) + "</b>";
      html += "<span>" + esc(CLASS_LABEL[acc.classId] || acc.classId) + " · " + esc(acc.groupLabel || "") + " · 提交 " + esc(fmtTime(sb.createdAt)) + "</span></div>";
      html += subStatusPill(sb.status) + "</div>";
      if (asg.id) html += '<div class="mi-meta">作业：' + esc(asg.title) + " · " + typePillHtml(asg.type) + (asg.frameCode ? ' <span class="mi-pill info">' + esc(asg.frameCode) + "</span>" : "") + "</div>";
      html += '<div class="mi-btn-row">';
      html += '<button class="mi-btn primary" data-mia="vid-pass" data-id="' + esc(sb.id) + '">' + window.ic("check-circle") + " 通过</button>";
      html += '<button class="mi-btn ghost" data-mia="vid-reject" data-id="' + esc(sb.id) + '">' + window.ic("x") + " 驳回</button>";
      html += "</div></div>";
    });
    return html;
  }
  function reviewPassAll() {
    var m = M(); var list = m.reviewList || [];
    if (!list.length) { fail("没有可通过的视频"); return; }
    if (!confirm("确认通过当前筛选下的 " + list.length + " 条视频？")) return;
    var ids = list.map(function (x) { return x.id; }); var i = 0;
    function next() {
      if (i >= ids.length) { done("已通过 " + ids.length + " 条视频"); loadReview(); loadMyProgress(); return; }
      api("POST", "/api/mini/submissions/" + encodeURIComponent(ids[i]) + "/approve", {}).then(function () { i++; next(); }).catch(function (e) { fail(e.message || "批量通过失败"); });
    }
    next();
  }

﻿  // ===== 增强：首页（今日背诵动态卡 + 最近通知预览）=====
  function homeHtml() {
    var m = M(); var s = m.session || {};
    var h = m.home || {}; var todo = h.todo || {}; var prog = h.progress || {};
    var done = prog.done != null ? prog.done : 0;
    var total = prog.total != null ? prog.total : 24;
    var pp = pct(done, total);
    var unread = h.unreadNotifications || 0;
    var videoPending = todo.videoToAudit || 0;
    var html = '<div class="mi-hero"><b>你好，' + esc(s.displayName || s.name || "同学") + "</b>";
    html += "<p>" + esc(CLASS_LABEL[s.classId] || "") + " · 学号 " + esc(s.studentNo || "") + " · " + esc(ROLE_LABEL[s.role] || "组员") + "</p></div>";
    html += '<div class="mi-ring-wrap" style="text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:12px;">';
    html += '<div class="mi-ring" style="--p:' + pp + '%"><i><b>' + done + "/" + total + "</b><span>已背框题</span></i></div>";
    html += '<div class="mi-meta">完成度 ' + pp + "% · 距全部完成还差 " + Math.max(0, total - done) + " 框</div>";
    html += '<button class="mi-btn ghost" data-mia="goto" data-id="progress-me" style="margin-top:8px;">查看我的进度 →</button></div>';
    var _mp = m.myProgress || {}; var _mf = _mp.frames || {}; var _mc = _mp.codes && _mp.codes.length ? _mp.codes : frameCodes();
    var _undone = _mc.filter(function (c) { return !_mf[c]; });
    var _today = new Date(); _today.setHours(0, 0, 0, 0); var _tts = _today.getTime();
    var _todayCnt = 0, _lastAt = 0, _daySet = {};
    Object.keys(_mf).forEach(function (c) {
      var it = _mf[c] || {}; var at = Number(it.at) || 0;
      if (at >= _tts) _todayCnt++;
      if (at > _lastAt) _lastAt = at;
      if (at) _daySet[new Date(at).toDateString()] = true;
    });
    html += '<div class="mi-section-head"><b>今日背诵动态</b></div>';
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + _todayCnt + "</b><span>今日已背</span></div>";
    html += '<div class="mi-stat"><b>' + Object.keys(_daySet).length + "</b><span>累计打卡天数</span></div>";
    html += '<div class="mi-stat"><b>' + (_lastAt ? esc(fmtTime(_lastAt)) : "—") + "</b><span>最近标记</span></div>";
    html += '<div class="mi-stat"><b>' + _undone.length + "</b><span>剩余框题</span></div>";
    html += "</div>";
    if (_undone.length) {
      html += '<div class="mi-section-head" style="margin-top:12px;"><b>待背框题</b><span>' + _undone.length + ' 个</span><button class="mi-mini-btn" data-mia="goto" data-id="progress-me">全部 →</button></div>';
      html += '<div class="mi-check-list">';
      _undone.slice(0, 12).forEach(function (c) {
        html += '<div class="mi-check" data-mia="frame-open" data-id="' + esc(c) + '"><span class="mi-check-box">' + window.ic("book") + "</span><b>" + esc(c + " " + frameName(c)) + "</b><em>点击查看该框题下作业</em></div>";
      });
      if (_undone.length > 12) html += '<div class="mi-meta" style="padding:6px 10px;">其余 ' + (_undone.length - 12) + " 个框题请见「我的进度」</div>";
      html += "</div>";
    }
    html += '<div class="mi-section-head"><b>待办提醒</b><span>及时处理</span></div>';
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + (todo.assignmentActive != null ? todo.assignmentActive : 0) + "</b><span>进行中作业</span></div>";
    html += '<div class="mi-stat"><b>' + (todo.recitePending != null ? todo.recitePending : (total - done)) + "</b><span>未背框题</span></div>";
    html += '<div class="mi-stat"><b>' + unread + "</b><span>未读通知</span></div>";
    if (canReview(s)) html += '<div class="mi-stat"><b>' + videoPending + "</b><span>待审视频</span></div>";
    html += "</div>";
    html += '<div class="mi-section-head"><b>常用功能</b></div>';
    html += '<div class="mi-tiles" style="position:relative;">';
    html += tileHtml("goto:assignments", "#2563eb", window.ic("file-text"), "作业", "查看与提交作业");
    html += tileHtml("goto:progress", "#059669", window.ic("bar-chart"), "背诵进度", "班级完成矩阵");
    html += tileHtml("goto:frames", "#7c3aed", window.ic("grid"), "24 框题", "按课查看框题");
    html += tileHtml("goto:sets", "#d97706", window.ic("package"), "作业集", "按框题归档复习");
    if (canReview(s)) html += tileHtml("goto:review", "#dc2626", window.ic("video"), "视频审核", videoPending ? ("待审核 " + videoPending) : "暂无待审", videoPending ? String(videoPending) : "");
    html += tileHtml("goto:notifications", "#0891b2", window.ic("bell"), "通知中心", unread ? (unread + " 条未读") : "全部已读", unread ? String(unread) : "");
    if (canManage(s)) html += tileHtml("goto:reports", "#475569", window.ic("bar-chart"), "统计报表", "班级数据总览");
    if (canManage(s)) html += tileHtml("asg-new", "#ea580c", window.ic("pen"), "布置作业", "发布新作业");
    html += tileHtml("goto:my-submissions", "#0d9488", window.ic("send"), "我的提交", "查看提交记录");
    if (canReview(s)) html += tileHtml("goto:ranking", "#db2777", window.ic("trophy"), "完成排行", "学生/小组排行");
    if (canReview(s)) html += tileHtml("goto:heatmap", "#9333ea", window.ic("grid"), "框题热力图", "24 框题完成分布");
    html += tileHtml("goto:about", "#64748b", window.ic("info"), "关于帮助", "使用说明");
    html += "</div>";
    if (h.recentAssignments && h.recentAssignments.length) {
      html += '<div class="mi-section-head"><b>最新作业</b><button class="mi-mini-btn" data-mia="goto" data-id="assignments">全部 →</button></div>';
      h.recentAssignments.slice(0, 5).forEach(function (a) { html += assignmentRowHtml(a, true); });
    }
    var preNoti = (m.notifications || []).filter(function (n) { return !n.read; }).slice(0, 3);
    if (preNoti.length) {
      html += '<div class="mi-section-head"><b>未读通知</b><button class="mi-mini-btn" data-mia="goto" data-id="notifications">全部 →</button></div>';
      preNoti.forEach(function (n) {
        html += '<div class="mi-noti unread" data-mia="noti-open" data-id="' + esc(n.id) + '"><div class="mi-noti-head">' + notiPillHtml(n.kind) + "<b>" + esc(n.title) + "</b><span class=\"mi-dot\"></span></div><p>" + esc(n.body || "") + "</p></div>";
      });
    }
    if (canManage(s)) {
      html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn primary" data-mia="asg-new">' + window.ic("pen") + " 布置新作业</button></div>";
    }
    return html;
  }

  // ===== 增强：我的进度（按课进度条 + 今日统计）=====
  function progressMeHtml() {
    var m = M();
    var my = m.myProgress; var frames = my ? my.frames : {};
    var codes = (my && my.codes && my.codes.length) ? my.codes : frameCodes();
    var done = codes.filter(function (c) { return !!frames[c]; }).length;
    var pp = pct(done, codes.length);
    var _today = new Date(); _today.setHours(0, 0, 0, 0); var _tts = _today.getTime();
    var todayCnt = 0, lastAt = 0, daySet = {};
    Object.keys(frames).forEach(function (c) {
      var it = frames[c] || {}; var at = Number(it.at) || 0;
      if (at >= _tts) todayCnt++;
      if (at > lastAt) lastAt = at;
      if (at) daySet[new Date(at).toDateString()] = true;
    });
    var html = '<div class="mi-section-head"><b>我的背诵进度</b></div>';
    html += '<div style="text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">';
    html += '<div class="mi-ring" style="--p:' + pp + '%"><i><b>' + done + "/" + codes.length + "</b><span>已完成</span></i></div>";
    html += '<div class="mi-meta">完成度 ' + pp + "%</div></div>";
    html += '<div class="mi-section-head" style="margin-top:12px;"><b>背诵统计</b></div>';
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + todayCnt + "</b><span>今日已背</span></div>";
    html += '<div class="mi-stat"><b>' + Object.keys(daySet).length + "</b><span>打卡天数</span></div>";
    html += '<div class="mi-stat"><b>' + (lastAt ? esc(fmtTime(lastAt)) : "—") + "</b><span>最近标记</span></div>";
    html += '<div class="mi-stat"><b>' + (codes.length - done) + "</b><span>剩余框题</span></div>";
    html += "</div>";
    html += '<div class="mi-section-head"><b>各课进度</b></div>';
    for (var l = 1; l <= 12; l++) {
      var ld = 0; for (var b = 1; b <= 2; b++) { if (frames[l + "." + b]) ld++; }
      html += miniBarHtml(LESSONS[l - 1], ld, 2, "#059669");
    }
    html += '<div class="mi-section-head" style="margin-top:12px;"><b>24 框题完成情况</b></div>';
    for (var l2 = 1; l2 <= 12; l2++) {
      html += '<div class="mi-section-head" style="margin-top:8px;"><b style="font-size:12px;">' + esc(LESSONS[l2 - 1]) + "</b></div>";
      html += '<div class="mi-frame-grid">';
      for (var b2 = 1; b2 <= 2; b2++) {
        var code = l2 + "." + b2; var on = !!frames[code]; var info = frames[code];
        html += '<div class="mi-frame-card' + (on ? " on" : "") + '" data-mia="frame-open" data-id="' + code + '">';
        html += '<div class="code">' + code + (on ? " ✓" : "") + "</div>";
        html += '<div class="nm">' + esc(frameName(code).replace(/^第\d+课 /, "")) + "</div>";
        if (on && info) html += '<div class="mi-meta">' + esc(info.byName || "") + " " + esc(fmtDate(info.at)) + "</div>";
        html += "</div>";
      }
      html += "</div>";
    }
    html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn ghost" data-mia="tab" data-id="progress">查看班级矩阵 →</button></div>';
    return html;
  }

  // ===== 增强：我的提交（状态统计卡 + 状态筛选 + 重新提交入口）=====
  function mySubmissionsHtml() {
    var m = M(); var s = m.session || {};
    var html = '<div class="mi-section-head"><b>提交记录</b><span>' + (s.role === "student" ? "我的提交" : "范围内提交") + '</span></div>';
    var list0 = m.mySubs || [];
    var cnt = { approved: 0, pending: 0, rejected: 0 };
    list0.forEach(function (x) { if (cnt[x.status] != null) cnt[x.status]++; });
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat" style="background:#ecfdf5;"><b style="color:#059669;">' + cnt.approved + "</b><span>已通过</span></div>";
    html += '<div class="mi-stat" style="background:#fffbeb;"><b style="color:#d97706;">' + cnt.pending + "</b><span>审核中</span></div>";
    html += '<div class="mi-stat" style="background:#fef2f2;"><b style="color:#dc2626;">' + cnt.rejected + "</b><span>已驳回</span></div>";
    html += '<div class="mi-stat"><b>' + list0.length + "</b><span>总计</span></div>";
    html += "</div>";
    var types = [{ id: "", label: "全部类型" }].concat(TYPE_IDS.map(function (t) { return { id: t, label: (TYPE_META[t] || {}).short || t }; }));
    html += '<div class="mi-chips">';
    types.forEach(function (t) { html += '<button class="mi-chip' + ((m.subsFilter || "") === t.id ? " active" : "") + '" data-mia="subs-filter" data-id="' + esc(t.id) + '">' + esc(t.label) + "</button>"; });
    html += "</div>";
    var stChips = [{ id: "", label: "全部状态" }, { id: "pending", label: "审核中" }, { id: "approved", label: "已通过" }, { id: "rejected", label: "已驳回" }];
    html += '<div class="mi-chips">';
    stChips.forEach(function (t) { html += '<button class="mi-chip' + ((m.subsStatus || "") === t.id ? " active" : "") + '" data-mia="subs-status" data-id="' + esc(t.id) + '">' + esc(t.label) + "</button>"; });
    html += "</div>";
    if (m.subsLoading) return html + loadingHtml();
    var list = list0; var f = m.subsFilter || ""; var fs = m.subsStatus || "";
    if (f) list = list.filter(function (x) { return x.type === f; });
    if (fs) list = list.filter(function (x) { return x.status === fs; });
    if (!list.length) return html + emptyHtml("file-text", "暂无符合条件的提交记录");
    html += '<div class="mi-meta" style="margin:6px 0;">共 ' + list.length + " 条</div>";
    list.forEach(function (sb) {
      var acc = sb.account || {}; var asg = sb.assignment || {};
      html += '<div class="mi-row" data-mia="asg-open" data-id="' + esc(sb.assignmentId) + '">';
      html += '<div class="mi-row-main"><b>' + esc(asg.title || ("作业 " + sb.assignmentId)) + "</b>";
      var meta = [typePillHtml(sb.type)];
      if (s.role !== "student") meta.push('<span class="mi-meta" style="display:inline;">' + esc(acc.displayName || acc.name) + " · " + esc(CLASS_LABEL[acc.classId] || acc.classId) + '</span>');
      html += "<span>" + meta.join(" ") + " · 提交 " + esc(fmtTime(sb.createdAt)) + "</span>";
      if (sb.note) html += '<div class="mi-meta" style="color:#dc2626;">驳回备注：' + esc(sb.note) + "</div>";
      if (s.role === "student" && sb.status === "rejected") html += '<button class="mi-btn primary" style="margin-top:6px;" data-mia="asg-open" data-id="' + esc(sb.assignmentId) + '">重新提交</button>';
      html += "</div>" + subStatusPill(sb.status) + "</div>";
    });
    return html;
  }

  // ===== 增强：通知中心（未读切换 + 时间分组）=====
  function dayBucket(ts) {
    if (!ts) return "更早";
    var d = new Date(ts); var now = new Date();
    var start = new Date(now); start.setHours(0, 0, 0, 0);
    var yest = new Date(start); yest.setDate(yest.getDate() - 1);
    if (ts >= start.getTime()) return "今天";
    if (ts >= yest.getTime()) return "昨天";
    return "更早";
  }
  function notificationsHtml() {
    var m = M();
    var html = '<div class="mi-section-head"><b>通知中心</b><button class="mi-mini-btn" data-mia="noti-readall">全部已读</button></div>';
    var unreadOnly = !!m.notiUnread;
    html += '<div class="mi-chips"><button class="mi-chip' + (unreadOnly ? " active" : "") + '" data-mia="noti-unread">' + window.ic("bell") + (unreadOnly ? " 仅未读" : " 仅未读") + "</button></div>";
    var kinds = [{ id: "", label: "全部" }, { id: "assignment", label: "作业" }, { id: "video", label: "视频" }, { id: "recite", label: "背诵" }, { id: "joint", label: "共同发布" }, { id: "system", label: "系统" }];
    html += '<div class="mi-chips">';
    kinds.forEach(function (k) { html += '<button class="mi-chip' + ((m.notiFilter || "") === k.id ? " active" : "") + '" data-mia="noti-filter" data-id="' + esc(k.id) + '">' + esc(k.label) + "</button>"; });
    html += "</div>";
    if (m.notiLoading) return html + loadingHtml();
    var list = (m.notifications || []).filter(function (n) {
      if (unreadOnly && n.read) return false;
      return !(m.notiFilter) || n.kind === m.notiFilter;
    });
    if (!list.length) return html + emptyHtml("bell", unreadOnly ? "没有未读通知" : "暂无通知");
    html += '<div class="mi-meta" style="margin:6px 0;">共 ' + list.length + " 条</div>";
    var groups = { "今天": [], "昨天": [], "更早": [] };
    list.forEach(function (n) { groups[dayBucket(n.createdAt)].push(n); });
    ["今天", "昨天", "更早"].forEach(function (g) {
      if (!groups[g].length) return;
      html += '<div class="mi-section-head"><b>' + g + '</b><span>' + groups[g].length + " 条</span></div>";
      groups[g].forEach(function (n) {
        var cls = "mi-noti" + (n.read ? "" : " unread");
        html += '<div class="' + cls + '" data-mia="noti-open" data-id="' + esc(n.id) + '">';
        html += '<div class="mi-noti-head">' + notiPillHtml(n.kind) + "<b>" + esc(n.title) + "</b>";
        if (!n.read) html += '<span class="mi-dot"></span>';
        html += '<span class="mi-time">' + esc(fmtTime(n.createdAt)) + "</span></div>";
        html += "<p>" + esc(n.body || "") + "</p>";
        if (n.assignmentId) html += '<div class="mi-meta">关联作业 →</div>';
        html += "</div>";
      });
    });
    return html;
  }

  // ===== 修复：openNotification 改用后端契约 /notifications/read（body 带 id）=====
  function openNotification(id) {
    var m = M(); if (!m) return;
    var n = (m.notifications || []).filter(function (x) { return x.id === id; })[0];
    if (n && !n.read) { n.read = true; RENDER(); }
    api("POST", "/api/mini/notifications/read", { id: id }).then(function () {}).catch(function () {});
    if (n && n.assignmentId) loadAssignmentDetail(n.assignmentId);
  }

  // ===== 新增动作路由（被 action 的 default 兜底调用）=====
  function extraAction(name, el) {
    var m = M(); if (!m) return false;
    var id = el && el.getAttribute ? (el.getAttribute("data-id") || "") : "";
    var acc = el && el.getAttribute ? el.getAttribute("data-acc") : "";
    var code = el && el.getAttribute ? el.getAttribute("data-code") : "";
    switch (name) {
      case "rep-refresh": loadReports(); return true;
      case "rep-class":
        if (!m.mxFilter) m.mxFilter = {};
        m.mxFilter.classId = id || ""; loadReports(); return true;
      case "frame-pass":
        if (acc && code) mxPass(acc, code); return true;
      case "frame-unpass":
        if (acc && code) mxUnpass(acc, code); return true;
      case "review-class":
        if (!m.reviewFilter) m.reviewFilter = {};
        m.reviewFilter.classId = id || ""; applyReviewFilter(); return true;
      case "review-frame":
        if (!m.reviewFilter) m.reviewFilter = {};
        m.reviewFilter.frameCode = id || ""; applyReviewFilter(); return true;
      case "review-pass-all": reviewPassAll(); return true;
      case "subs-status": m.subsStatus = id || ""; RENDER(); return true;
      case "noti-unread": m.notiUnread = !m.notiUnread; RENDER(); return true;
      default: return false;
    }
  }

﻿  // ===== 增强：搜索过滤同时支持 .mi-card 与带 data-search 的 .mi-row =====
  function applySearchFilter(q) {
    if (!LAYER) return;
    var key = norm(q);
    var cards = LAYER.querySelectorAll(".mi-card, .mi-row[data-search]");
    var shown = 0;
    Array.prototype.forEach.call(cards, function (c) {
      var hit = !key || norm(c.getAttribute("data-search") || "").indexOf(key) >= 0;
      c.hidden = !hit; if (hit) shown++;
    });
    var empty = LAYER.querySelector(".mi-empty");
    if (empty) empty.hidden = shown > 0;
    var clr = LAYER.querySelector(".mi-search-clear");
    if (clr) clr.hidden = !key;
  }

  // ===== 增强：onField 增加作业搜索（不 RENDER，防失焦）=====
  function onField(name, value) {
    var m = M(); if (!m) return;
    if (name === "miniSearch") { m.search = value; applySearchFilter(value); return; }
    if (name === "asgSearch") { m.asgSearch = value; applySearchFilter(value); return; }
    if (m.modal && m.modal.field === name) { m.modal.input = value; return; }
    if (!m.editor) m.editor = {};
    switch (name) {
      case "auth.password": m.form.password = value; return;
      case "submit.text": m.submitText = value; return;
      case "ed.type": m.editor.type = value; return;
      case "ed.title": m.editor.title = value; return;
      case "ed.content": m.editor.content = value; return;
      case "ed.frameCode": m.editor.frameCode = value; return;
      case "ed.deadline": m.editor.deadline = value; return;
      case "ed.jointHours": m.editor.jointAutoHours = value; return;
      case "ed.classIds": {
        var arr = m.editor.classIds || [];
        var idx = arr.indexOf(value);
        if (idx >= 0) arr.splice(idx, 1); else arr.push(value);
        m.editor.classIds = arr; RENDER(); return;
      }
      case "ed.joint": m.editor.joint = !m.editor.joint; RENDER(); return;
      default: return;
    }
  }

  // ===== 增强：作业列表（搜索框 + 框题筛选）=====
  function assignmentsHtml() {
    var m = M(); var s = m.session || {};
    var html = '<div class="mi-section-head"><b>作业</b><span>' + esc(CLASS_LABEL[s.classId] || "") + '</span></div>';
    if (canManage(s)) html += '<button class="mi-btn primary" data-mia="asg-new" style="width:100%;margin-bottom:8px;">' + window.ic("pen") + " 布置新作业</button>";
    html += '<div class="mi-search"><span class="mi-search-ico">' + window.ic("search") + '</span><input class="mi-search-input" type="search" data-mf="asgSearch" placeholder="搜索作业标题 / 框题…" value="' + esc(m.asgSearch || "") + '"><button class="mi-search-clear" data-mia="asg-search-clear" hidden>' + window.ic("x") + '</button></div>';
    var types = [{ id: "", label: "全部类型" }].concat(TYPE_IDS.map(function (t) { return { id: t, label: (TYPE_META[t] || {}).short || t }; }));
    html += '<div class="mi-chips">';
    types.forEach(function (t) { html += '<button class="mi-chip' + ((m.asgFilter && m.asgFilter.type || "") === t.id ? " active" : "") + '" data-mia="asg-filter-type" data-id="' + esc(t.id) + '">' + esc(t.label) + "</button>"; });
    html += "</div>";
    var statuses = [{ id: "", label: "全部状态" }, { id: "active", label: "进行中" }, { id: "ended", label: "已截止" }, { id: "pending", label: "待发布" }, { id: "withdrawn", label: "已撤回" }, { id: "rejected", label: "已驳回" }];
    html += '<div class="mi-chips">';
    statuses.forEach(function (t) { html += '<button class="mi-chip ghost' + ((m.asgFilter && m.asgFilter.status || "") === t.id ? " active" : "") + '" data-mia="asg-filter-status" data-id="' + esc(t.id) + '">' + esc(t.label) + "</button>"; });
    html += "</div>";
    var all = m.assignments || []; var used = {}; all.forEach(function (a) { if (a.frameCode) used[a.frameCode] = true; });
    var fcodes = Object.keys(used).sort();
    html += '<div class="mi-chips"><button class="mi-chip' + ((m.asgFilter && m.asgFilter.frameCode || "") === "" ? " active" : "") + '" data-mia="asg-filter-frame" data-id="">全部框题</button>';
    fcodes.forEach(function (c) { html += '<button class="mi-chip' + ((m.asgFilter && m.asgFilter.frameCode) === c ? " active" : "") + '" data-mia="asg-filter-frame" data-id="' + esc(c) + '">' + esc(c) + "</button>"; });
    html += "</div>";
    if (m.asgLoading) { html += loadingHtml(); return html; }
    var list = all; var f = m.asgFilter || {};
    list = list.filter(function (a) {
      if (f.frameCode && a.frameCode !== f.frameCode) return false;
      if (f.status === "active") return deadlineActive(a);
      if (f.status === "ended") return a.status === "published" && a.deadline && Number(a.deadline) < Date.now();
      if (f.status === "pending") return a.status === "pending";
      if (f.status === "withdrawn") return a.status === "withdrawn";
      if (f.status === "rejected") return a.status === "rejected";
      return true;
    });
    if (!list.length) { html += emptyHtml("file-text", "暂无符合条件的作业"); return html; }
    html += '<div class="mi-meta" style="margin:6px 0;">共 ' + list.length + " 条</div>";
    list.forEach(function (a) {
      var row = assignmentRowHtml(a, false);
      row = row.replace('<div class="mi-row"', '<div class="mi-row" data-search="' + escAttr((a.title || "") + " " + (a.frameCode || "") + " " + (TYPE_META[a.type] || {}).label) + '"');
      html += row;
    });
    return html;
  }

  // ===== 增强：作业集详情（框题信息卡 + 我的状态 + 作业提交统计）=====
  function setDetailHtml() {
    var m = M(); var s = m.session || {};
    var code = m.setCode;
    var label = code === "_none" ? "未关联框题" : (code + " " + frameName(code));
    var html = '<div class="mi-section-head"><b>' + esc(label) + '</b><span>' + esc(lessonOf(code === "_none" ? "" : code)) + '</span></div>';
    if (m.asgLoading) return html + loadingHtml();
    var list = m.setList || [];
    var my = m.myProgress ? (m.myProgress.frames || {}) : {};
    var mine = code !== "_none" && !!my[code];
    if (code !== "_none") {
      html += '<div class="mi-ann"><div class="mi-ann-head"><span class="mi-ann-type" style="background:#d97706">' + window.ic("package") + "</span><b>" + esc(code + " " + frameName(code)) + "</b></div>";
      html += "<p>" + esc(lessonOf(code)) + " · 共 " + list.length + " 份作业归档于此</p>";
      html += '<div class="mi-ann-foot">' + (mine ? '<span class="mi-pill good">我已完成该框题</span>' : '<span class="mi-pill warn">我未完成该框题</span>');
      html += '<button class="mi-mini-btn" data-mia="frame-open" data-id="' + esc(code) + '">查看框题详情 →</button></div></div>';
    }
    if (!list.length) return html + emptyHtml("package", "该框题暂无作业");
    list.forEach(function (a) {
      var subs = a.submissions || []; var tg = a.targets || [];
      var rate = tg.length ? pct(subs.length, tg.length) : (subs.length ? 100 : 0);
      var row = assignmentRowHtml(a, false);
      row = row.replace('</div>\n    </div>', '</div>');
      html += row;
      if (canManage(s) || canReview(s)) {
        html += '<div class="mi-meta" style="padding:0 10px 8px;">提交 ' + subs.length + "/" + (tg.length || subs.length || 0) + " · 提交率 " + rate + "%</div>";
      }
    });
    html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn ghost" data-mia="goto" data-id="sets">← 返回作业集</button></div>';
    return html;
  }

  // ===== 增强：个人页（我的数据卡 + 最近标记记录）=====
  function profileHtml() {
    var m = M(); var s = m.session || {};
    var html = '<div class="mi-profile big"><div class="mi-avatar">' + window.ic("user") + "</div>";
    html += '<div class="mi-profile-main"><b>' + esc(s.displayName || s.name || "") + "</b>";
    html += "<span>" + esc(CLASS_LABEL[s.classId] || "") + " · 学号 " + esc(s.studentNo || "") + "</span>";
    html += '<span class="mi-tag">' + esc(ROLE_LABEL[s.role] || "组员") + " · " + esc(s.groupLabel || "") + "</span></div></div>";
    var my = m.myProgress; var frames = my ? (my.frames || {}) : {}; var codes = (my && my.codes && my.codes.length) ? my.codes : frameCodes();
    var done = codes.filter(function (c) { return !!frames[c]; }).length;
    var _today = new Date(); _today.setHours(0, 0, 0, 0); var _tts = _today.getTime();
    var todayCnt = 0, daySet = {}, marks = [];
    Object.keys(frames).forEach(function (c) {
      var it = frames[c] || {}; var at = Number(it.at) || 0;
      if (at >= _tts) todayCnt++;
      if (at) daySet[new Date(at).toDateString()] = true;
      if (at) marks.push({ code: c, at: at, by: it.byName || "" });
    });
    marks.sort(function (a, b) { return b.at - a.at; });
    html += '<div class="mi-section-head"><b>我的数据</b></div>';
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + done + "/" + codes.length + "</b><span>框题完成</span></div>";
    html += '<div class="mi-stat"><b>' + todayCnt + "</b><span>今日已背</span></div>";
    html += '<div class="mi-stat"><b>' + Object.keys(daySet).length + "</b><span>打卡天数</span></div>";
    html += '<div class="mi-stat"><b>' + (codes.length - done) + "</b><span>剩余框题</span></div>";
    html += "</div>";
    if (marks.length) {
      html += '<div class="mi-section-head"><b>最近标记记录</b><button class="mi-mini-btn" data-mia="goto" data-id="progress-me">全部 →</button></div>';
      marks.slice(0, 6).forEach(function (mk) {
        html += '<div class="mi-row"><div class="mi-row-main"><b>' + esc(mk.code + " " + frameName(mk.code)) + "</b><span>由 " + esc(mk.by || "课代表") + " 标记 · " + esc(fmtTime(mk.at)) + "</span></div><span class=\"mi-pill good\">已通过</span></div>";
      });
    }
    html += '<div class="mi-section-head"><b>账号信息</b></div>';
    html += '<div class="mi-kv"><span>姓名</span><b>' + esc(s.name || "") + "</b></div>";
    html += '<div class="mi-kv"><span>显示名</span><b>' + esc(s.displayName || "") + "</b></div>";
    html += '<div class="mi-kv"><span>班级</span><b>' + esc(CLASS_LABEL[s.classId] || s.classId) + "</b></div>";
    html += '<div class="mi-kv"><span>学号</span><b>' + esc(s.studentNo || "") + "</b></div>";
    html += '<div class="mi-kv"><span>角色</span><b>' + esc(ROLE_LABEL[s.role] || s.role) + "</b></div>";
    html += '<div class="mi-kv"><span>管理范围</span><b>' + esc(ROLE_DESC[s.role] || "仅本人") + "</b></div>";
    html += '<div class="mi-kv"><span>注册时间</span><b>' + esc(fmtTime(s.createdAt)) + "</b></div>";
    html += '<div class="mi-section-head"><b>快捷入口</b></div>';
    html += '<div class="mi-tiles">';
    html += tileHtml("goto:notifications", "#0891b2", window.ic("bell"), "通知中心", "查看所有通知");
    html += tileHtml("goto:progress-me", "#059669", window.ic("check-circle"), "我的背诵", "24 框题完成情况");
    html += tileHtml("goto:my-submissions", "#0d9488", window.ic("send"), "我的提交", "提交记录");
    if (canReview(s)) html += tileHtml("goto:ranking", "#db2777", window.ic("trophy"), "完成排行", "");
    html += tileHtml("goto:about", "#64748b", window.ic("info"), "关于帮助", "使用说明");
    html += "</div>";
    html += '<div class="mi-note" style="margin-top:12px;">' + esc(SCHOOL_FULL) + " · " + esc(SCHOOL_NAME) + "</div>";
    html += '<div class="mi-btn-row" style="margin-top:14px;"><button class="mi-btn danger" data-mia="logout">' + window.ic("log-out") + " 退出登录</button></div>";
    return html;
  }

  // ===== 增强：作业编辑器（发布预览卡）=====
  function assignmentEditorHtml() {
    var m = M(); var s = m.session || {}; var e = m.editor || {};
    var managed = managedClasses(s);
    var html = '<div class="mi-section-head"><b>布置作业</b></div>';
    html += '<div class="mi-editor">';
    html += '<div class="mi-editor-head"><b>作业信息</b></div>';
    html += '<div class="mi-form">';
    html += '<div class="mi-field"><span>作业类型</span><select data-mf="ed.type">';
    TYPE_IDS.forEach(function (t) { var meta = TYPE_META[t] || {}; html += '<option value="' + t + '"' + (e.type === t ? " selected" : "") + ">" + esc(meta.label || t) + "</option>"; });
    html += "</select></div>";
    html += '<div class="mi-field"><span>作业标题</span><input type="text" data-mf="ed.title" placeholder="例如：默写 1.1 框题" value="' + esc(e.title) + '"></div>';
    html += '<div class="mi-field"><span>作业说明（可选）</span><textarea rows="3" data-mf="ed.content" placeholder="补充要求、范围、注意事项…">' + esc(e.content) + "</textarea></div>";
    html += '<div class="mi-field"><span>关联框题（可选）</span><select data-mf="ed.frameCode">';
    html += '<option value="">不关联框题</option>';
    frameCodes().forEach(function (c) { html += '<option value="' + c + '"' + (e.frameCode === c ? " selected" : "") + ">" + c + " " + esc(frameName(c)) + "</option>"; });
    html += "</select></div>";
    html += '<div class="mi-field"><span>截止时间（可选）</span><input type="datetime-local" data-mf="ed.deadline" value="' + esc(e.deadline) + '"></div>';
    html += '<div class="mi-field"><span>发布班级</span>';
    managed.forEach(function (cid) {
      var checked = (e.classIds || []).indexOf(cid) >= 0;
      html += '<label style="display:flex;gap:6px;align-items:center;margin:4px 0;font-size:13px;">';
      html += '<input type="checkbox" data-mf="ed.classIds" value="' + cid + '"' + (checked ? " checked" : "") + "> " + esc(CLASS_LABEL[cid] || cid) + "</label>";
    });
    html += "</div>";
    if (s.role !== "A") {
      html += '<div class="mi-field"><span>共同发布（跨班需 A 级审批）</span>';
      html += '<label style="font-size:13px;"><input type="checkbox" data-mf="ed.joint"' + (e.joint ? " checked" : "") + "> 作为共同发布提交，由 A 级课代表审批后生效</label></div>";
      if (e.joint) {
        html += '<div class="mi-field"><span>自动发布时长（小时）</span><input type="number" min="1" data-mf="ed.jointHours" value="' + esc(e.jointAutoHours) + '"></div>';
        html += '<div class="mi-hint">超过该时长未处理，将按原稿自动发布。</div>';
      }
    }
    html += "</div></div>";
    html += '<div class="mi-section-head" style="margin-top:12px;"><b>发布预览</b></div>';
    html += '<div class="mi-ann"><div class="mi-ann-head"><span class="mi-ann-type">' + window.ic("file-text") + "</span><b>" + esc(e.title || "（未填写标题）") + "</b></div>";
    html += "<p>" + (e.content ? esc(e.content) : '<span style="color:#94a3b8;">暂无作业说明</span>') + "</p>";
    html += '<div class="mi-ann-foot">' + typePillHtml(e.type) + (e.frameCode ? ' <span class="mi-pill info">' + esc(e.frameCode) + " " + esc(frameName(e.frameCode)) + "</span>" : "") + (e.deadline ? ' <span class="mi-pill warn">截止 ' + esc(fmtTime(new Date(e.deadline).getTime())) + "</span>" : "") + "</div>";
    html += '<div class="mi-meta" style="padding:8px 12px 0;">发布至：' + esc(((e.classIds || []).map(function (c) { return CLASS_LABEL[c] || c; }).join("、")) || "（未选择班级）") + (e.joint ? " · 共同发布待审批" : "") + "</div></div>";
    html += '<div class="mi-btn-row" style="margin-top:12px;">';
    html += '<button class="mi-btn ghost" data-mia="goto" data-id="assignments">取消</button>';
    html += '<button class="mi-btn primary" data-mia="ed-submit" ' + (e.sending ? "disabled" : "") + ">" + (e.sending ? "发布中…" : "发布作业") + "</button>";
    html += "</div>";
    return html;
  }

  // ===== 增强：extraAction 汇总（含 _p10 全部动作 + 新增作业框题筛选 / 搜索清除）=====
  function extraAction(name, el) {
    var m = M(); if (!m) return false;
    var id = el && el.getAttribute ? (el.getAttribute("data-id") || "") : "";
    var acc = el && el.getAttribute ? el.getAttribute("data-acc") : "";
    var code = el && el.getAttribute ? el.getAttribute("data-code") : "";
    switch (name) {
      case "rep-refresh": loadReports(); return true;
      case "rep-class": if (!m.mxFilter) m.mxFilter = {}; m.mxFilter.classId = id || ""; loadReports(); return true;
      case "frame-pass": if (acc && code) mxPass(acc, code); return true;
      case "frame-unpass": if (acc && code) mxUnpass(acc, code); return true;
      case "review-class": if (!m.reviewFilter) m.reviewFilter = {}; m.reviewFilter.classId = id || ""; applyReviewFilter(); return true;
      case "review-frame": if (!m.reviewFilter) m.reviewFilter = {}; m.reviewFilter.frameCode = id || ""; applyReviewFilter(); return true;
      case "review-pass-all": reviewPassAll(); return true;
      case "subs-status": m.subsStatus = id || ""; RENDER(); return true;
      case "noti-unread": m.notiUnread = !m.notiUnread; RENDER(); return true;
      case "asg-filter-frame": if (!m.asgFilter) m.asgFilter = {}; m.asgFilter.frameCode = id || ""; RENDER(); return true;
      case "asg-search-clear": m.asgSearch = ""; applySearchFilter(""); RENDER(); return true;
      default: return false;
    }
  }

﻿  // ===== 增强：框题作业数统计（从 m.sets / m.assignments 取，防御式）=====
  function frameAssCount(code) {
    var m = M(); if (!m) return 0;
    if (m.sets && m.sets.length) {
      for (var i = 0; i < m.sets.length; i++) { if (m.sets[i].frameCode === code) return (m.sets[i].assignments || []).length; }
    }
    if (m.assignments && m.assignments.length) {
      var n = 0;
      m.assignments.forEach(function (a) { if (a.frameCode === code) n++; });
      return n;
    }
    return 0;
  }

  // ===== 增强：24 框题目录（总进度条 + 每框作业数）=====
  function framesHtml() {
    var m = M();
    var frames = m.frames;
    var my = (m.myProgress && m.myProgress.frames) || {};
    var codes = frames ? frames.map(function (f) { return f.code; }) : frameCodes();
    var done = codes.filter(function (c) { return !!my[c]; }).length;
    var pp = pct(done, codes.length || 24);
    var html = '<div class="mi-section-head"><b>24 框题</b><span>八年级道德与法治</span></div>';
    html += '<div class="mi-hint">点击框题查看该框题下的作业。绿色表示你已完成该框题背诵。</div>';
    html += '<div class="mi-progress"><span>总进度 ' + done + "/" + (codes.length || 24) + '</span><i><i style="width:' + pp + '%"></i></i><b>' + pp + "%</b></div>";
    if (m.framesLoading && !frames) return html + loadingHtml();
    for (var l = 1; l <= 12; l++) {
      html += '<div class="mi-section-head" style="margin-top:10px;"><b>' + esc(LESSONS[l - 1]) + "</b></div>";
      html += '<div class="mi-frame-grid">';
      for (var b = 1; b <= 2; b++) {
        var code = l + "." + b;
        var on = !!my[code];
        var ac = frameAssCount(code);
        html += '<div class="mi-frame-card' + (on ? " on" : "") + '" data-mia="frame-open" data-id="' + code + '">';
        html += '<div class="code">' + code + " " + (on ? window.ic("check") : "") + "</div>";
        html += '<div class="nm">' + esc(frameName(code).replace(/^第\d+课 /, "")) + "</div>";
        if (ac) html += '<div class="mi-meta" style="font-size:11px;">' + window.ic("file-text") + " " + ac + " 份作业</div>";
        html += "</div>";
      }
      html += "</div>";
    }
    return html;
  }

  // ===== 增强：首页加「按课进度速览」12 课色块 =====
  function homeHtml() {
    var m = M();
    var s = m.session || {};
    var h = m.home || {};
    var todo = h.todo || {};
    var prog = h.progress || {};
    var done = prog.done != null ? prog.done : 0;
    var total = prog.total != null ? prog.total : 24;
    var pp = pct(done, total);
    var unread = h.unreadNotifications || 0;
    var videoPending = todo.videoToAudit || 0;

    var html = '<div class="mi-hero">';
    html += "<b>你好，" + esc(s.displayName || s.name || "同学") + "</b>";
    html += "<p>" + esc(CLASS_LABEL[s.classId] || "") + " · 学号 " + esc(s.studentNo || "") + " · " + esc(ROLE_LABEL[s.role] || "组员") + "</p>";
    html += "</div>";

    html += '<div class="mi-ring-wrap" style="text-align:center;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:12px;">';
    html += '<div class="mi-ring" style="--p:' + pp + '%"><i><b>' + done + "/" + total + "</b><span>已背框题</span></i></div>";
    html += '<div class="mi-meta">完成度 ' + pp + '% · 距全部完成还差 ' + Math.max(0, total - done) + " 框</div>";
    html += '<button class="mi-btn ghost" data-mia="goto" data-id="progress-me" style="margin-top:8px;">查看我的进度 →</button>';
    html += "</div>";

    var _mp = m.myProgress || {}; var _mf = _mp.frames || {};
    html += '<div class="mi-section-head"><b>按课进度速览</b><span>12 课 · 每课 2 框</span></div>';
    html += '<div class="mi-tiles" style="grid-template-columns:repeat(2,1fr);gap:6px;">';
    for (var l = 1; l <= 12; l++) {
      var c1 = l + ".1", c2 = l + ".2";
      var ld = (_mf[c1] ? 1 : 0) + (_mf[c2] ? 1 : 0);
      var col = ld === 2 ? "#059669" : (ld === 1 ? "#d97706" : "#94a3b8");
      html += '<div class="mi-tile" data-mia="frame-open" data-id="' + c1 + '" style="padding:8px 10px;">';
      html += '<div style="display:flex;justify-content:space-between;align-items:center;"><b style="font-size:12px;">第' + l + "课</b><span style=\"font-size:11px;color:" + col + ";\">" + ld + "/2</span></div>";
      html += '<div style="display:flex;gap:3px;margin-top:4px;">';
      html += '<span style="flex:1;height:6px;border-radius:3px;background:' + (_mf[c1] ? col : "#e2e8f0") + ';display:inline-block;"></span>';
      html += '<span style="flex:1;height:6px;border-radius:3px;background:' + (_mf[c2] ? col : "#e2e8f0") + ';display:inline-block;"></span>';
      html += "</div></div>";
    }
    html += "</div>";

    var _mc = _mp.codes && _mp.codes.length ? _mp.codes : frameCodes();
    var _undone = _mc.filter(function (c) { return !_mf[c]; });
    if (_undone.length) {
      html += '<div class="mi-section-head" style="margin-top:12px;"><b>待背框题</b><span>' + _undone.length + " 个</span></div>";
      html += '<div class="mi-check-list">';
      _undone.slice(0, 12).forEach(function (c) {
        html += '<div class="mi-check" data-mia="frame-open" data-id="' + esc(c) + '"><span class="mi-check-box">' + window.ic("book") + "</span><b>" + esc(c + " " + frameName(c)) + "</b><em>点击查看该框题下作业</em></div>";
      });
      if (_undone.length > 12) html += '<div class="mi-meta" style="padding:6px 10px;">其余 ' + (_undone.length - 12) + " 个框题请见「我的进度」</div>";
      html += "</div>";
    }

    html += '<div class="mi-section-head"><b>待办提醒</b><span>及时处理</span></div>';
    html += '<div class="mi-stats">';
    html += '<div class="mi-stat"><b>' + (todo.assignmentActive != null ? todo.assignmentActive : 0) + "</b><span>进行中作业</span></div>";
    html += '<div class="mi-stat"><b>' + (todo.recitePending != null ? todo.recitePending : (total - done)) + "</b><span>未背框题</span></div>";
    html += '<div class="mi-stat"><b>' + unread + "</b><span>未读通知</span></div>";
    if (canReview(s)) html += '<div class="mi-stat"><b>' + videoPending + "</b><span>待审视频</span></div>";
    html += "</div>";

    html += '<div class="mi-section-head"><b>常用功能</b></div>';
    html += '<div class="mi-tiles" style="position:relative;">';
    html += tileHtml("goto:assignments", "#2563eb", window.ic("file-text"), "作业", "查看与提交作业");
    html += tileHtml("goto:progress", "#059669", window.ic("bar-chart"), "背诵进度", "班级完成矩阵");
    html += tileHtml("goto:frames", "#7c3aed", window.ic("grid"), "24 框题", "按课查看框题");
    html += tileHtml("goto:sets", "#d97706", window.ic("package"), "作业集", "按框题归档复习");
    if (canReview(s)) html += tileHtml("goto:review", "#dc2626", window.ic("video"), "视频审核", videoPending ? ("待审核 " + videoPending) : "暂无待审", videoPending ? String(videoPending) : "");
    html += tileHtml("goto:notifications", "#0891b2", window.ic("bell"), "通知中心", unread ? (unread + " 条未读") : "全部已读", unread ? String(unread) : "");
    if (canManage(s)) html += tileHtml("goto:reports", "#475569", window.ic("bar-chart"), "统计报表", "班级数据总览");
    if (canManage(s)) html += tileHtml("asg-new", "#ea580c", window.ic("pen"), "布置作业", "发布新作业");
    html += tileHtml("goto:my-submissions", "#0d9488", window.ic("send"), "我的提交", "查看提交记录");
    if (canReview(s)) html += tileHtml("goto:ranking", "#db2777", window.ic("trophy"), "完成排行", "学生/小组排行");
    if (canReview(s)) html += tileHtml("goto:heatmap", "#9333ea", window.ic("grid"), "框题热力图", "24 框题完成分布");
    html += tileHtml("goto:about", "#64748b", window.ic("info"), "关于帮助", "使用说明");
    html += "</div>";

    if (h.recentAssignments && h.recentAssignments.length) {
      html += '<div class="mi-section-head"><b>最新作业</b><button class="mi-mini-btn" data-mia="goto" data-id="assignments">全部 →</button></div>';
      h.recentAssignments.slice(0, 5).forEach(function (a) { html += assignmentRowHtml(a, true); });
    }

    if (canManage(s)) {
      html += '<div class="mi-btn-row" style="margin-top:12px;"><button class="mi-btn primary" data-mia="asg-new">' + window.ic("pen") + " 布置新作业</button></div>";
    }
    return html;
  }
})();