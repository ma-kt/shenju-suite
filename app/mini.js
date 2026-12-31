"use strict";

const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const SEED_VERSION = "guiyu-v1.0-20261225";
const SESSION_TTL = 12 * 60 * 60 * 1000;
const CAPTCHA_TTL = 5 * 60 * 1000;
const CAPTCHA_TOL = 6;
const BATCH_WITHDRAW_MS = 15 * 60 * 1000;
const VIDEO_LIMIT_BYTES = 100 * 1024 * 1024;
const VIDEO_DIR = path.join(__dirname, "data", "mini-videos");
const SWEEP_INTERVAL = 60 * 1000;

const SCHOOL_NAME = "广东省汕头市潮阳区贵屿中学 2026-2027学年度 八年级（1）（2）班 道德与法治 网";
const SCHOOL_SHORT = "贵屿中学 道德与法治";

const CLASSES = [
  { id: "801", label: "八年级（1）班" },
  { id: "802", label: "八年级（2）班" }
];

const TYPE_META = {
  dictation: { label: "默写·自行准备", upload: false, short: "默写" },
  written: { label: "书面作业", upload: false, short: "书面" },
  video: { label: "背诵视频", upload: true, short: "视频" },
  recite: { label: "背诵任务", upload: false, short: "背诵" }
};

const ROLE_META = {
  A: { label: "A级 课代表", badge: "A", desc: "两班全量" },
  B: { label: "B级 课代表", badge: "B", desc: "仅801班" },
  C: { label: "C级 组长", badge: "C", desc: "仅本组" },
  student: { label: "组员", badge: "", desc: "仅本人" }
};

const GROUPS_801 = [
  { no: 1, leader: [1, "庄家琪"], members: [[8, "陈灿亮"], [11, "陈宇希"], [12, "陈奕彤"], [13, "陈锋阳"], [14, "陈妍怡"], [15, "庄博希"]] },
  { no: 2, leader: [2, "彭妍婷"], members: [[17, "李植涵"], [18, "杨业基"], [19, "苏梓涵"], [20, "陈颖杭"], [21, "陈静欣"], [22, "陈捷仪"]] },
  { no: 3, leader: [3, "杜思敏"], members: [[23, "李桂旭"], [24, "陈婉仪"], [25, "庄宇珣"], [26, "杨梓宏"], [27, "卢佳琪"], [28, "陈林灿"]] },
  { no: 4, leader: [4, "陈津津"], members: [[29, "陈梓康"], [30, "杨皓楠"], [31, "陈燕玲"], [32, "彭东胜"], [33, "陈家昕"], [34, "杨耿海"]] },
  { no: 5, leader: [5, "杨泽锐"], members: [[35, "陈宇琪"], [36, "庄柔琪"], [37, "陈锐峰"], [38, "陈佳铠"], [39, "陈昕佟"]] },
  { no: 6, leader: [6, "杨欣琦"], members: [[40, "马雨乔"], [41, "陈梓豪"], [42, "陈炜桦"], [43, "陈恩彤"], [44, "陈子琪"], [66, "陈幸凯"]] },
  { no: 7, leader: [7, "杨航"], members: [[45, "马悦仪"], [46, "郑灿杰"], [47, "陈嘉凯"], [48, "陈悦熙"], [49, "陈悦欣"], [65, "陈钊钦"]] },
  { no: 8, leader: [9, "卢紫涵"], members: [[50, "庄虹欣"], [51, "赵远翔"], [52, "陈嘉琪"], [53, "陈子钊"], [54, "陈桐熙"]] },
  { no: 9, leader: [10, "沈志豪"], members: [[55, "陈宇楷"], [56, "李博睿"], [57, "陈嘉铃"], [58, "郑锫烨"], [59, "庄少欣"], [60, "陈林烨"]] },
  { no: 10, leader: [16, "魏冰琪"], members: [[61, "陈梓航"], [62, "陈昊扬"], [63, "陈东泽"]] }
];

const GROUPS_802 = [
  { no: 1, leader: [1, "李悦彤"], members: [[8, "陈欣彤"], [10, "陈梓健"], [13, "陈梓涛"], [14, "陈欣如"], [15, "马梓阳"], [16, "庄梓彤"]] },
  { no: 2, leader: [2, "庄圳轩"], members: [[17, "马浩腾"], [18, "陈鑫顺"], [19, "杨佳恩"], [20, "陈炜婷"], [21, "陈凯欣"], [67, "卢梓键"]] },
  { no: 3, leader: [3, "陈童欣"], members: [[22, "彭凯阳"], [23, "庄欣欣"], [24, "陈欣怡"], [25, "陈芷欣"], [26, "陈宝仪"], [66, "陈森健"]] },
  { no: 4, leader: [4, "陈一宁"], members: [[27, "陈元淏"], [28, "陈耿涛"], [29, "马梓鑫"], [30, "陈梓鸿"], [31, "陈芷欣"], [65, "陈文敏"]] },
  { no: 5, leader: [11, "庄梓欣"], members: [[32, "陈祥龙"], [33, "陈梓杰"], [34, "马昕彤"], [35, "陈妍儿"], [36, "陈可儿"], [64, "庄浩宇"]] },
  { no: 6, leader: [5, "代淑慧"], members: [[37, "杨再勇"], [38, "陈梓曈"], [39, "杨佳儿"], [40, "陈桂欣"], [41, "彭栋"], [63, "陈俊森"]] },
  { no: 7, leader: [6, "陈焕辉"], members: [[42, "卢泽楷"], [43, "庄文森"], [45, "刚恩慧"], [46, "彭雅雯"], [57, "陈妍彤"], [62, "陈子涵"]] },
  { no: 8, leader: [7, "陈凌宣"], members: [[47, "卢杰鑫"], [48, "陈昱丞"], [50, "杨若锜"], [51, "陈梓坚"], [61, "苏灿植"]] },
  { no: 9, leader: [9, "马楷桐"], members: [[52, "陈宇欣"], [53, "陈嘉欣"], [54, "杨鑫"], [55, "陈家宇"], [56, "庄金平"]] },
  { no: 10, leader: [12, "卢琳丽"], members: [[44, "卢绵铧"], [49, "陈桐欣"], [58, "陈伊涵"], [59, "陈铭锋"], [60, "陈钦一"]] }
];

function buildRoster() {
  const out = { "801": [], "802": [] };
  const add = function (classId, groups, specA, specB) {
    const nameCount = {};
    groups.forEach(function (g) {
      const all = [g.leader].concat(g.members);
      all.forEach(function (p) { nameCount[p[1]] = (nameCount[p[1]] || 0) + 1; });
    });
    groups.forEach(function (g) {
      const lp = g.leader;
      let role = "C";
      if (specA && lp[0] === specA.no) role = "A";
      if (specB && lp[0] === specB.no) role = "B";
      out[classId].push({ classId: classId, studentNo: String(lp[0]), name: lp[1], groupNo: g.no, role: role, dup: nameCount[lp[1]] > 1 });
      g.members.forEach(function (m) {
        out[classId].push({ classId: classId, studentNo: String(m[0]), name: m[1], groupNo: g.no, role: "student", dup: nameCount[m[1]] > 1 });
      });
    });
  };
  add("801", GROUPS_801, null, { no: 4 });
  add("802", GROUPS_802, { no: 9 }, null);
  return out;
}

const ROSTER = buildRoster();

function displayNameOf(classId, studentNo, name, dup) {
  if (dup) return classId + "-" + studentNo + " " + name;
  return name;
}
function rosterEntry(classId, studentNo) {
  const list = ROSTER[classId] || [];
  return list.find(function (r) { return r.studentNo === String(studentNo); }) || null;
}
function groupMembers(classId, groupNo) {
  return (ROSTER[classId] || []).filter(function (r) { return r.groupNo === groupNo; })
    .sort(function (a, b) { return Number(a.studentNo) - Number(b.studentNo); });
}

function buildFrames() {
  const lessons = [
    "第1课 踏上强国之路", "第2课 创新驱动发展", "第3课 追求民主价值", "第4课 建设法治中国",
    "第5课 守望精神家园", "第6课 建设美丽中国", "第7课 中华一家亲", "第8课 中国人 中国梦",
    "第9课 树立总体国家安全观", "第10课 建设美好祖国", "第11课 踏上新征程", "第12课 走向未来的少年"
  ];
  const frames = [];
  for (let l = 1; l <= 12; l++) {
    for (let b = 1; b <= 2; b++) {
      const code = l + "." + b;
      frames.push({
        code: code, lessonNo: l, boxNo: b, lesson: lessons[l - 1],
        name: "第" + l + "课 第" + (b === 1 ? "一" : "二") + "框题",
        enabled: true, order: (l - 1) * 2 + b
      });
    }
  }
  return frames;
}
const FRAMES = buildFrames();
const FRAME_CODES = FRAMES.map(function (f) { return f.code; });

let ctx = null;
let S = null;
let timersStarted = false;

function init(c) {
  ctx = c;
  S = ensureStore();
  seedIfNeeded();
  startTimers();
}
function ensureStore() {
  const d = ctx.getDb();
  if (!d.mini) d.mini = {};
  return d.mini;
}
function baseStore() {
  return {
    seedVersion: "", accounts: [], sessions: {}, assignments: [], submissions: [], sets: [],
    progress: [], batches: [], frames: [], captchas: {}, videos: {}, notifications: [], logs: [], weeklyReports: []
  };
}
function seedIfNeeded() {
  if (S.seedVersion !== SEED_VERSION) {
    const b = baseStore();
    Object.keys(b).forEach(function (k) { S[k] = b[k]; });
    S.seedVersion = SEED_VERSION;
    S.frames = JSON.parse(JSON.stringify(FRAMES));
    save();
  }
}
function save() { ctx.save(); }
function startTimers() {
  if (timersStarted) return;
  timersStarted = true;
  setInterval(sweep, SWEEP_INTERVAL);
  sweep();
}
function sweep() {
  const now = Date.now();
  let changed = false;
  S.assignments.forEach(function (a) {
    if (a.joint && a.jointStatus === "pending" && a.jointAutoAt && now >= a.jointAutoAt) {
      a.jointStatus = "auto";
      a.status = "published";
      a.jointAutoNote = "超过" + (a.jointAutoHours || 24) + "小时未处理，已按原稿自动发布";
      changed = true;
    }
  });
  if (changed) save();
}
function uid(prefix) { return prefix + crypto.randomBytes(9).toString("hex"); }
function now() { return Date.now(); }
function hashPass(password, salt) { return crypto.pbkdf2Sync(String(password), salt, 1000, 32, "sha256").toString("hex"); }
function makeAccountPassword(password) { const salt = crypto.randomBytes(8).toString("hex"); return { salt: salt, hash: hashPass(password, salt) }; }
function verifyPass(acc, password) { if (!acc || !acc.salt) return false; return hashPass(password, acc.salt) === acc.hash; }

function readBody(req, limit) {
  return new Promise(function (resolve) {
    let raw = "", size = 0;
    req.on("data", function (chunk) { size += chunk.length; if (size > (limit || 512 * 1024)) { req.destroy(); resolve({}); return; } raw += chunk; });
    req.on("end", function () { if (!raw) return resolve({}); try { resolve(JSON.parse(raw)); } catch (e) { resolve({}); } });
    req.on("error", function () { resolve({}); });
  });
}
function parseCookies(req) {
  const out = {};
  (req.headers.cookie || "").split(";").forEach(function (part) {
    const i = part.indexOf("=");
    if (i < 0) return;
    out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  });
  return out;
}
function sessionOf(req) {
  const sid = parseCookies(req).mini_sid;
  if (!sid) return null;
  const s = S.sessions[sid];
  if (!s) return null;
  if (s.expires < now()) { delete S.sessions[sid]; save(); return null; }
  const acc = accountById(s.accountId);
  if (!acc) return null;
  return { sid: sid, account: acc };
}
function createSession(acc) {
  const sid = "ms" + crypto.randomBytes(12).toString("hex");
  S.sessions[sid] = { accountId: acc.id, expires: now() + SESSION_TTL };
  save();
  return sid;
}
function cookieFor(sid, clear) {
  if (clear) return "mini_sid=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0";
  return "mini_sid=" + sid + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=" + Math.floor(SESSION_TTL / 1000);
}
function accountById(id) { return S.accounts.find(function (a) { return a.id === id; }) || null; }
function accountByKey(classId, studentNo) { return S.accounts.find(function (a) { return a.classId === classId && a.studentNo === String(studentNo); }) || null; }
function classLabel(id) { const c = CLASSES.find(function (x) { return x.id === id; }); return c ? c.label : id; }
function publicAccount(a) {
  if (!a) return null;
  const re = rosterEntry(a.classId, a.studentNo);
  return {
    id: a.id, classId: a.classId, classLabel: classLabel(a.classId), studentNo: a.studentNo, name: a.name,
    displayName: displayNameOf(a.classId, a.studentNo, a.name, !!(re && re.dup)),
    role: a.role, roleLabel: (ROLE_META[a.role] || {}).label || a.role,
    roleBadge: (ROLE_META[a.role] || {}).badge || "", groupNo: a.groupNo, groupLabel: "第" + a.groupNo + "组", createdAt: a.createdAt
  };
}

function manageClasses(acc) {
  if (!acc) return [];
  if (acc.role === "A") return ["801", "802"];
  if (acc.role === "B") return ["801"];
  return [acc.classId];
}
function canManageClass(acc, classId) { return manageClasses(acc).indexOf(classId) >= 0; }
function canViewGroupProgress(acc, classId, groupNo) {
  if (!acc) return false;
  if (acc.role === "A") return true;
  if (acc.role === "B") return classId === "801";
  if (acc.role === "C") return acc.classId === classId && acc.groupNo === groupNo;
  return false;
}
function canPassRecite(acc, target) {
  if (!acc || !target) return false;
  if (acc.role === "A") return true;
  if (acc.role === "B") return target.classId === "801";
  if (acc.role === "C") return target.classId === acc.classId && target.groupNo === acc.groupNo;
  return false;
}

function newCaptcha() {
  const token = "cap_" + crypto.randomBytes(10).toString("hex");
  const W = 320, H = 160, PW = 46;
  const gapX = 60 + Math.floor(Math.random() * (W - 120));
  const top = 30 + Math.floor(Math.random() * (H - 90));
  S.captchas[token] = { token: token, W: W, H: H, PW: PW, gapX: gapX, top: top, expires: now() + CAPTCHA_TTL, used: false };
  save();
  return { token: token, W: W, H: H, PW: PW, top: top, gapX: gapX };
}
function verifyCaptcha(token, x) {
  const cap = S.captchas[token];
  if (!cap || cap.used) return { ok: false, msg: "认证已失效，请重新滑动" };
  if (cap.expires < now()) { delete S.captchas[token]; save(); return { ok: false, msg: "认证已过期，请重新滑动" }; }
  const xx = Number(x);
  cap.used = true;
  save();
  if (isNaN(xx)) return { ok: false, msg: "滑动数据无效" };
  if (Math.abs(xx - cap.gapX) <= CAPTCHA_TOL) return { ok: true };
  return { ok: false, msg: "滑块未对齐，请重试" };
}

async function handle(req, res, pathname) {
  const method = (req.method || "GET").toUpperCase();
  const q = new URL(req.url, "http://localhost").searchParams;
  const sess = sessionOf(req);
  try {
    if (routeAuth(req, res, pathname, method, q, sess)) return true;
    if (routeBootstrap(req, res, pathname, method, q, sess)) return true;
    if (routeFrames(req, res, pathname, method, q, sess)) return true;
    if (routeProgress(req, res, pathname, method, q, sess)) return true;
    if (routeAssignments(req, res, pathname, method, q, sess)) return true;
    if (routeSubmissions(req, res, pathname, method, q, sess)) return true;
    if (routeSets(req, res, pathname, method, q, sess)) return true;
    if (routeVideo(req, res, pathname, method, q, sess)) return true;
    if (routeReports(req, res, pathname, method, q, sess)) return true;
  } catch (e) {
    if (!res.headersSent) ctx.fail(res, "服务器内部错误：" + (e && e.message ? e.message : String(e)), 500);
    return true;
  }
  return null;
}

/* ---------- 公共辅助 ---------- */
function requireLogin(res, sess) {
  if (!sess || !sess.account) { ctx.fail(res, "登录已失效，请重新登录", 401); return null; }
  return sess.account;
}
function qsInt(q, k, d) { const v = q.get(k); if (v === null || v === "") return d; const n = Number(v); return isNaN(n) ? d : n; }
function accountList(classId) {
  return S.accounts.filter(function (a) { return !classId || a.classId === classId; })
    .sort(function (a, b) { return Number(a.studentNo) - Number(b.studentNo); });
}
function registeredNos(classId) {
  const set = {};
  S.accounts.forEach(function (a) { if (!classId || a.classId === classId) set[a.studentNo] = true; });
  return set;
}
function rosterCards(classId, onlyUnregistered) {
  const list = ROSTER[classId] || [];
  const reg = registeredNos(classId);
  return list.filter(function (r) { return onlyUnregistered ? !reg[r.studentNo] : true; })
    .map(function (r) {
      return {
        classId: r.classId, studentNo: r.studentNo, name: r.name,
        displayName: displayNameOf(r.classId, r.studentNo, r.name, r.dup),
        groupNo: r.groupNo, groupLabel: "第" + r.groupNo + "组",
        role: r.role, roleLabel: (ROLE_META[r.role] || {}).label || r.role,
        registered: !!reg[r.studentNo]
      };
    });
}
function notify(accountIds, type, title, content) {
  (accountIds || []).forEach(function (id) {
    if (!id) return;
    S.notifications.push({ id: uid("ntf_"), accountId: id, type: type || "info", title: title || "", content: content || "", read: false, createdAt: now() });
  });
  if (accountIds && accountIds.length) save();
}
function notifyClass(classId, type, title, content) { notify(accountList(classId).map(function (a) { return a.id; }), type, title, content); }
function progressOf(accountId) {
  let p = S.progress.find(function (x) { return x.accountId === accountId; });
  if (!p) { p = { accountId: accountId, frames: {} }; S.progress.push(p); save(); }
  if (!p.frames) p.frames = {};
  return p;
}
function frameEnabled(code) { return FRAME_CODES.indexOf(code) >= 0; }
function assignmentSummary(a, viewer) {
  const meta = TYPE_META[a.type] || {};
  return {
    id: a.id, type: a.type, typeLabel: meta.label, typeShort: meta.short,
    title: a.title, content: a.content, frameCode: a.frameCode || "",
    classIds: a.classIds, deadline: a.deadline || 0, status: a.status,
    joint: !!a.joint, jointStatus: a.jointStatus || "", createdAt: a.createdAt,
    createdBy: a.createdBy, canManage: !!(viewer && a.classIds.some(function (c) { return canManageClass(viewer, c); }))
  };
}
/* ---------- 认证路由 ---------- */
function routeAuth(req, res, pathname, method, q, sess) {
  if (pathname === "/api/mini/captcha" && method === "GET") {
    ctx.sendJson(res, 200, newCaptcha());
    return true;
  }
  if (pathname === "/api/mini/captcha/verify" && method === "POST") {
    return readBody(req).then(function (b) {
      const r = verifyCaptcha(b.token, b.x);
      if (r.ok) ctx.sendJson(res, 200, { ok: true }); else ctx.fail(res, r.msg, 400);
      return true;
    });
  }
  if (pathname === "/api/mini/roster/classes" && method === "GET") {
    ctx.sendJson(res, 200, { list: CLASSES.map(function (c) { return { id: c.id, label: c.label }; }) });
    return true;
  }
  if (pathname === "/api/mini/roster/students" && method === "GET") {
    const classId = q.get("classId") || "";
    if (!ROSTER[classId]) { ctx.fail(res, "班级不存在", 400); return true; }
    ctx.sendJson(res, 200, { list: rosterCards(classId, true) });
    return true;
  }
  if (pathname === "/api/mini/roster/registered" && method === "GET") {
    const classId = q.get("classId") || "";
    if (!ROSTER[classId]) { ctx.fail(res, "班级不存在", 400); return true; }
    ctx.sendJson(res, 200, { list: rosterCards(classId, false).filter(function (r) { return r.registered; }) });
    return true;
  }
  if (pathname === "/api/mini/session" && method === "GET") {
    const acc = sess ? sess.account : null;
    ctx.sendJson(res, 200, { login: !!acc, account: acc ? publicAccount(acc) : null });
    return true;
  }
  if (pathname === "/api/mini/logout" && method === "POST") {
    if (sess && sess.sid) { delete S.sessions[sess.sid]; save(); }
    res.setHeader("Set-Cookie", cookieFor("", true));
    ctx.sendJson(res, 200, { ok: true });
    return true;
  }
  if (pathname === "/api/mini/register" && method === "POST") {
    return readBody(req).then(function (b) {
      const classId = String(b.classId || "");
      const studentNo = String(b.studentNo || "").trim();
      const name = String(b.name || "").trim();
      const password = String(b.password || "");
      const cap = verifyCaptcha(b.captchaToken, b.captchaX);
      if (!cap.ok) { ctx.fail(res, cap.msg, 400); return true; }
      if (!ROSTER[classId]) { ctx.fail(res, "班级不存在", 400); return true; }
      const re = rosterEntry(classId, studentNo);
      if (!re) { ctx.fail(res, "学号不在名单内，请核对", 400); return true; }
      if (re.name !== name) { ctx.fail(res, "学号与姓名不匹配，请核对名单", 400); return true; }
      if (accountByKey(classId, studentNo)) { ctx.fail(res, "该学号已注册，请直接登录", 400); return true; }
      if (password.length < 6) { ctx.fail(res, "密码至少 6 位", 400); return true; }
      const pw = makeAccountPassword(password);
      const acc = {
        id: uid("acc_"), classId: classId, studentNo: re.studentNo, name: re.name,
        role: re.role, groupNo: re.groupNo, salt: pw.salt, hash: pw.hash, createdAt: now()
      };
      S.accounts.push(acc);
      progressOf(acc.id);
      save();
      const sid = createSession(acc);
      res.setHeader("Set-Cookie", cookieFor(sid, false));
      ctx.sendJson(res, 200, { ok: true, account: publicAccount(acc) });
      return true;
    });
  }
  if (pathname === "/api/mini/login" && method === "POST") {
    return readBody(req).then(function (b) {
      const classId = String(b.classId || "");
      const studentNo = String(b.studentNo || "").trim();
      const password = String(b.password || "");
      const cap = verifyCaptcha(b.captchaToken, b.captchaX);
      if (!cap.ok) { ctx.fail(res, cap.msg, 400); return true; }
      const acc = accountByKey(classId, studentNo);
      if (!acc) { ctx.fail(res, "该学号尚未注册，请先注册", 400); return true; }
      if (!verifyPass(acc, password)) { ctx.fail(res, "密码错误", 400); return true; }
      const sid = createSession(acc);
      res.setHeader("Set-Cookie", cookieFor(sid, false));
      ctx.sendJson(res, 200, { ok: true, account: publicAccount(acc) });
      return true;
    });
  }
  return false;
}
/* ---------- 启动 / 首页 ---------- */
function routeBootstrap(req, res, pathname, method, q, sess) {
  if (pathname !== "/api/mini/bootstrap") return false;
  const acc = requireLogin(res, sess);
  if (!acc) return true;
  const classes = manageClasses(acc);
  const todo = { recitePending: 0, videoToAudit: 0, assignmentActive: 0 };
  const myProgress = progressOf(acc.id);
  const doneCount = FRAME_CODES.filter(function (c) { return !!myProgress.frames[c]; }).length;
  const activeAssignments = S.assignments.filter(function (a) {
    return a.status === "published" && a.classIds.indexOf(acc.classId) >= 0;
  });
  todo.assignmentActive = activeAssignments.length;
  todo.recitePending = FRAME_CODES.length - doneCount;
  if (acc.role === "A" || acc.role === "B" || acc.role === "C") {
    todo.videoToAudit = S.submissions.filter(function (s) {
      if (s.type !== "video" || s.status !== "pending") return false;
      const t = accountById(s.accountId);
      return canPassRecite(acc, t);
    }).length;
  }
  const recent = S.assignments.filter(function (a) { return a.classIds.indexOf(acc.classId) >= 0; })
    .sort(function (a, b) { return b.createdAt - a.createdAt; }).slice(0, 5)
    .map(function (a) { return assignmentSummary(a, acc); });
  const notifs = S.notifications.filter(function (n) { return n.accountId === acc.id && !n.read; }).length;
  ctx.sendJson(res, 200, {
    account: publicAccount(acc),
    school: { name: SCHOOL_NAME, short: SCHOOL_SHORT },
    classes: classes.map(function (id) { return { id: id, label: classLabel(id) }; }),
    frameCount: FRAME_CODES.length,
    progress: { done: doneCount, total: FRAME_CODES.length },
    todo: todo,
    recentAssignments: recent,
    unreadNotifications: notifs
  });
  return true;
}

/* ---------- 24 框题 ---------- */
function routeFrames(req, res, pathname, method, q, sess) {
  if (pathname !== "/api/mini/frames") return false;
  const acc = requireLogin(res, sess);
  if (!acc) return true;
  ctx.sendJson(res, 200, { list: FRAMES.map(function (f) { return { code: f.code, lessonNo: f.lessonNo, boxNo: f.boxNo, lesson: f.lesson, name: f.name, order: f.order }; }) });
  return true;
}

/* ---------- 背诵进度 ---------- */
function progressTargets(acc, classId, groupNo) {
  if (acc.role === "A") {
    if (groupNo) return groupMembers(classId, groupNo);
    if (classId) return (ROSTER[classId] || []);
    return [].concat(ROSTER["801"] || [], ROSTER["802"] || []);
  }
  if (acc.role === "B") {
    const cid = classId === "802" ? "801" : (classId || "801");
    if (groupNo) return groupMembers(cid, groupNo);
    return ROSTER["801"] || [];
  }
  if (acc.role === "C") {
    return groupMembers(acc.classId, acc.groupNo);
  }
  return [rosterEntry(acc.classId, acc.studentNo)];
}
function routeProgress(req, res, pathname, method, q, sess) {
  if (pathname === "/api/mini/progress/me" && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    const p = progressOf(acc.id);
    ctx.sendJson(res, 200, { account: publicAccount(acc), frames: p.frames, codes: FRAME_CODES });
    return true;
  }
  if (pathname === "/api/mini/progress/pass" && method === "POST") {
    return readBody(req).then(function (b) {
      const acc = requireLogin(res, sess);
      if (!acc) return true;
      const target = accountById(b.targetAccountId);
      if (!target) { ctx.fail(res, "目标学生不存在", 400); return true; }
      if (!canPassRecite(acc, target)) { ctx.fail(res, "没有权限标记该学生", 403); return true; }
      if (!frameEnabled(b.frameCode)) { ctx.fail(res, "框题不存在", 400); return true; }
      const p = progressOf(target.id);
      p.frames[b.frameCode] = { by: acc.id, byName: publicAccount(acc).displayName, at: now() };
      save();
      notify([target.id], "recite", "背诵通过", b.frameCode + " 框题已被标记通过");
      ctx.sendJson(res, 200, { ok: true, frames: p.frames });
      return true;
    });
  }
  if (pathname === "/api/mini/progress/unpass" && method === "POST") {
    return readBody(req).then(function (b) {
      const acc = requireLogin(res, sess);
      if (!acc) return true;
      const target = accountById(b.targetAccountId);
      if (!target) { ctx.fail(res, "目标学生不存在", 400); return true; }
      if (!canPassRecite(acc, target)) { ctx.fail(res, "没有权限撤销该学生", 403); return true; }
      const p = progressOf(target.id);
      delete p.frames[b.frameCode];
      save();
      ctx.sendJson(res, 200, { ok: true, frames: p.frames });
      return true;
    });
  }
  if (pathname === "/api/mini/progress/matrix" && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    let classId = q.get("classId") || "";
    let groupNo = qsInt(q, "groupNo", 0);
    if (acc.role === "B") { classId = "801"; }
    if (acc.role === "C") { classId = acc.classId; groupNo = acc.groupNo; }
    if (acc.role === "student") {
      const p = progressOf(acc.id);
      ctx.sendJson(res, 200, { classId: acc.classId, groupNo: acc.groupNo, codes: FRAME_CODES, rows: [{ account: publicAccount(acc), frames: p.frames }] });
      return true;
    }
    const targets = progressTargets(acc, classId, groupNo);
    const rows = targets.map(function (r) {
      const a = accountByKey(r.classId, r.studentNo);
      const p = a ? progressOf(a.id) : { frames: {} };
      return { account: a ? publicAccount(a) : { classId: r.classId, studentNo: r.studentNo, name: r.name, displayName: displayNameOf(r.classId, r.studentNo, r.name, r.dup), registered: false }, frames: p.frames, groupNo: r.groupNo };
    }).sort(function (x, y) { return (x.groupNo - y.groupNo) || (Number(x.account.studentNo) - Number(y.account.studentNo)); });
    ctx.sendJson(res, 200, { classId: classId, groupNo: groupNo, codes: FRAME_CODES, rows: rows });
    return true;
  }
  if (pathname === "/api/mini/progress/export" && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    let classId = q.get("classId") || "";
    let groupNo = qsInt(q, "groupNo", 0);
    if (acc.role === "B") classId = "801";
    if (acc.role === "C") { classId = acc.classId; groupNo = acc.groupNo; }
    const code = q.get("frameCode") || "";
    const targets = acc.role === "student" ? [rosterEntry(acc.classId, acc.studentNo)] : progressTargets(acc, classId, groupNo);
    const lines = [];
    lines.push((classLabel(classId) || "") + " 背诵未完成名单");
    if (code) lines.push("框题：" + code);
    const codes = code ? [code] : FRAME_CODES;
    codes.forEach(function (c) {
      const undone = [];
      targets.forEach(function (r) {
        const a = accountByKey(r.classId, r.studentNo);
        const p = a ? progressOf(a.id) : { frames: {} };
        if (!p.frames[c]) undone.push(displayNameOf(r.classId, r.studentNo, r.name, r.dup));
      });
      if (undone.length) lines.push(c + "（" + undone.length + "）：" + undone.join(" "));
    });
    ctx.sendJson(res, 200, { text: lines.join("\n") });
    return true;
  }
  return false;
}
/* ---------- 作业布置 ---------- */
function canCreateAssignment(acc, classIds) {
  if (acc.role === "student") return false;
  return (classIds || []).every(function (c) { return canManageClass(acc, c); });
}
function assignmentDetail(a, viewer) {
  const subs = S.submissions.filter(function (s) { return s.assignmentId === a.id; });
  const meta = TYPE_META[a.type] || {};
  const targetAccounts = [];
  (a.classIds || []).forEach(function (cid) {
    (ROSTER[cid] || []).forEach(function (r) {
      const acc = accountByKey(cid, r.studentNo);
      if (acc) targetAccounts.push(publicAccount(acc));
    });
  });
  return {
    id: a.id, type: a.type, typeLabel: meta.label, typeShort: meta.short, upload: !!meta.upload,
    title: a.title, content: a.content, frameCode: a.frameCode || "", deadline: a.deadline || 0,
    classIds: a.classIds, status: a.status, joint: !!a.joint, jointStatus: a.jointStatus || "",
    jointAutoAt: a.jointAutoAt || 0, jointAutoNote: a.jointAutoNote || "", createdAt: a.createdAt,
    createdBy: a.createdBy, createdByName: a.createdByName,
    targets: targetAccounts,
    submissions: subs.map(function (s) { return submissionSummary(s, viewer); }),
    canManage: !!(viewer && a.classIds.some(function (c) { return canManageClass(viewer, c); }))
  };
}
function submissionSummary(s, viewer) {
  const acc = accountById(s.accountId);
  return {
    id: s.id, assignmentId: s.assignmentId, accountId: s.accountId,
    account: acc ? publicAccount(acc) : null,
    type: s.type, status: s.status, text: s.text || "", videoId: s.videoId || "",
    videoStatus: s.videoStatus || "", frameCode: s.frameCode || "",
    createdAt: s.createdAt, auditedAt: s.auditedAt || 0, auditBy: s.auditBy || "", note: s.note || ""
  };
}
function routeAssignments(req, res, pathname, method, q, sess) {
  if (pathname === "/api/mini/assignments" && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    const type = q.get("type") || "";
    const status = q.get("status") || "";
    let list = S.assignments.filter(function (a) {
      if (type && a.type !== type) return false;
      if (status && a.status !== status) return false;
      if (acc.role === "student") return a.status === "published" && a.classIds.indexOf(acc.classId) >= 0;
      if (acc.role === "C") return a.classIds.indexOf(acc.classId) >= 0;
      if (acc.role === "B") return a.classIds.some(function (c) { return c === "801"; });
      return true;
    });
    list = list.sort(function (a, b) { return b.createdAt - a.createdAt; });
    ctx.sendJson(res, 200, { list: list.map(function (a) { return assignmentSummary(a, acc); }) });
    return true;
  }
  if (pathname === "/api/mini/assignments" && method === "POST") {
    return readBody(req).then(function (b) {
      const acc = requireLogin(res, sess);
      if (!acc) return true;
      if (acc.role === "student") { ctx.fail(res, "没有布置作业的权限", 403); return true; }
      const type = String(b.type || "");
      if (!TYPE_META[type]) { ctx.fail(res, "作业类型无效", 400); return true; }
      const title = String(b.title || "").trim();
      if (!title) { ctx.fail(res, "请填写作业标题", 400); return true; }
      let classIds = Array.isArray(b.classIds) ? b.classIds.map(String) : [];
      if (!classIds.length) classIds = [acc.classId];
      classIds = classIds.filter(function (c) { return !!ROSTER[c]; });
      if (!classIds.length) { ctx.fail(res, "请选择发布班级", 400); return true; }
      const allManaged = classIds.every(function (c) { return canManageClass(acc, c); });
      const joint = !!b.joint || !allManaged;
      if (joint && !allManaged && acc.role !== "A") {
        const a = {
          id: uid("asg_"), type: type, title: title, content: String(b.content || ""),
          frameCode: frameEnabled(b.frameCode) ? b.frameCode : "",
          deadline: Number(b.deadline) || 0, classIds: classIds,
          status: "pending", joint: true, jointStatus: "pending",
          jointAutoHours: Number(b.jointAutoHours) || 24,
          jointAutoAt: now() + (Number(b.jointAutoHours) || 24) * 3600 * 1000,
          createdAt: now(), createdBy: acc.id, createdByName: publicAccount(acc).displayName
        };
        S.assignments.push(a);
        save();
        S.accounts.filter(function (x) { return x.role === "A"; }).forEach(function (x) {
          notify([x.id], "joint", "共同发布待审批", "「" + title + "」待您审批后发布");
        });
        ctx.sendJson(res, 200, { ok: true, assignment: assignmentDetail(a, acc), joint: true });
        return true;
      }
      const a = {
        id: uid("asg_"), type: type, title: title, content: String(b.content || ""),
        frameCode: frameEnabled(b.frameCode) ? b.frameCode : "",
        deadline: Number(b.deadline) || 0, classIds: classIds,
        status: "published", joint: false, jointStatus: "",
        createdAt: now(), createdBy: acc.id, createdByName: publicAccount(acc).displayName,
        withdrawableUntil: now() + BATCH_WITHDRAW_MS
      };
      S.assignments.push(a);
      save();
      classIds.forEach(function (cid) { notifyClass(cid, "assignment", "新作业发布", title); });
      ctx.sendJson(res, 200, { ok: true, assignment: assignmentDetail(a, acc) });
      return true;
    });
  }
  const m = pathname.match(/^\/api\/mini\/assignments\/([^\/]+)$/);
  if (m) {
    const id = m[1];
    const a = S.assignments.find(function (x) { return x.id === id; });
    if (!a) { ctx.fail(res, "作业不存在", 404); return true; }
    if (method === "GET") {
      const acc = requireLogin(res, sess);
      if (!acc) return true;
      ctx.sendJson(res, 200, { assignment: assignmentDetail(a, acc) });
      return true;
    }
    if (pathname === "/api/mini/assignments/" + id + "/withdraw" && method === "POST") {
      const acc = requireLogin(res, sess);
      if (!acc) return true;
      if (!a.classIds.some(function (c) { return canManageClass(acc, c); })) { ctx.fail(res, "没有权限撤回", 403); return true; }
      if (a.status !== "published") { ctx.fail(res, "仅已发布作业可撤回", 400); return true; }
      if (now() > (a.withdrawableUntil || 0)) { ctx.fail(res, "已超过 15 分钟撤回时限", 400); return true; }
      a.status = "withdrawn";
      save();
      a.classIds.forEach(function (cid) { notifyClass(cid, "assignment", "作业已撤回", a.title + " 已被撤回"); });
      ctx.sendJson(res, 200, { ok: true });
      return true;
    }
    if (pathname === "/api/mini/assignments/" + id + "/joint-approve" && method === "POST") {
      const acc = requireLogin(res, sess);
      if (!acc) return true;
      if (acc.role !== "A") { ctx.fail(res, "仅 A 级可审批共同发布", 403); return true; }
      if (a.jointStatus !== "pending") { ctx.fail(res, "该作业不在待审批状态", 400); return true; }
      a.jointStatus = "approved";
      a.status = "published";
      a.withdrawableUntil = now() + BATCH_WITHDRAW_MS;
      save();
      a.classIds.forEach(function (cid) { notifyClass(cid, "assignment", "新作业发布", a.title); });
      if (a.createdBy) notify([a.createdBy], "joint", "共同发布已通过", "「" + a.title + "」已发布");
      ctx.sendJson(res, 200, { ok: true });
      return true;
    }
    if (pathname === "/api/mini/assignments/" + id + "/joint-reject" && method === "POST") {
      return readBody(req).then(function (b) {
        const acc = requireLogin(res, sess);
        if (!acc) return true;
        if (acc.role !== "A") { ctx.fail(res, "仅 A 级可驳回共同发布", 403); return true; }
        if (a.jointStatus !== "pending") { ctx.fail(res, "该作业不在待审批状态", 400); return true; }
        a.jointStatus = "rejected";
        a.status = "rejected";
        a.rejectNote = String(b.note || "");
        save();
        if (a.createdBy) notify([a.createdBy], "joint", "共同发布被驳回", "「" + a.title + "」" + (a.rejectNote ? "：" + a.rejectNote : ""));
        ctx.sendJson(res, 200, { ok: true });
        return true;
      });
    }
  }
  return false;
}

/* ---------- 原始 body 读取（视频上传） ---------- */
function readRaw(req, limit) {
  return new Promise(function (resolve) {
    const chunks = [];
    let size = 0;
    req.on("data", function (c) { size += c.length; if (size > (limit || VIDEO_LIMIT_BYTES)) { req.destroy(); resolve(null); return; } chunks.push(c); });
    req.on("end", function () { resolve(Buffer.concat(chunks)); });
    req.on("error", function () { resolve(null); });
  });
}
function ensureVideoDir() { try { if (!fs.existsSync(VIDEO_DIR)) fs.mkdirSync(VIDEO_DIR, { recursive: true }); } catch (e) {} }

/* ---------- 作业提交 / 视频审核 ---------- */
function routeSubmissions(req, res, pathname, method, q, sess) {
  if (pathname === "/api/mini/submissions" && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    const assignmentId = q.get("assignmentId") || "";
    let subs = S.submissions.filter(function (s) { return !assignmentId || s.assignmentId === assignmentId; });
    if (acc.role === "student") {
      subs = subs.filter(function (s) { return s.accountId === acc.id; });
    } else if (acc.role === "C") {
      subs = subs.filter(function (s) { const t = accountById(s.accountId); return t && t.classId === acc.classId && t.groupNo === acc.groupNo; });
    } else if (acc.role === "B") {
      subs = subs.filter(function (s) { const t = accountById(s.accountId); return t && t.classId === "801"; });
    }
    subs = subs.sort(function (a, b) { return b.createdAt - a.createdAt; });
    ctx.sendJson(res, 200, { list: subs.map(function (s) { return submissionSummary(s, acc); }) });
    return true;
  }
  if (pathname === "/api/mini/submissions" && method === "POST") {
    return readBody(req).then(function (b) {
      const acc = requireLogin(res, sess);
      if (!acc) return true;
      const a = S.assignments.find(function (x) { return x.id === b.assignmentId; });
      if (!a) { ctx.fail(res, "作业不存在", 400); return true; }
      if (a.status !== "published") { ctx.fail(res, "作业未发布，无法提交", 400); return true; }
      if (a.classIds.indexOf(acc.classId) < 0) { ctx.fail(res, "该作业不面向你的班级", 400); return true; }
      const exist = S.submissions.find(function (s) { return s.assignmentId === a.id && s.accountId === acc.id; });
      if (exist) { ctx.fail(res, "已提交过该作业，请勿重复提交", 400); return true; }
      const sub = {
        id: uid("sub_"), assignmentId: a.id, accountId: acc.id, type: a.type,
        status: (a.type === "video") ? "pending" : "approved",
        text: String(b.text || ""), videoId: String(b.videoId || ""), frameCode: a.frameCode || "",
        createdAt: now(), auditedAt: 0, auditBy: "", note: ""
      };
      if (a.type === "video" && !sub.videoId) { ctx.fail(res, "请先上传背诵视频", 400); return true; }
      S.submissions.push(sub);
      save();
      if (a.type === "recite" || a.type === "dictation" || a.type === "written") {
        const p = progressOf(acc.id);
        if (a.frameCode) p.frames[a.frameCode] = { by: "self", byName: "自行提交", at: now() };
        save();
      }
      if (a.type === "video") {
        S.accounts.filter(function (x) {
          if (x.role === "A") return true;
          if (x.role === "B") return acc.classId === "801";
          if (x.role === "C") return x.classId === acc.classId && x.groupNo === acc.groupNo;
          return false;
        }).forEach(function (x) { notify([x.id], "video", "视频待审核", publicAccount(acc).displayName + " 提交了背诵视频"); });
      }
      ctx.sendJson(res, 200, { ok: true, submission: submissionSummary(sub, acc) });
      return true;
    });
  }
  const m = pathname.match(/^\/api\/mini\/submissions\/([^\/]+)\/(approve|reject)$/);
  if (m && method === "POST") {
    return readBody(req).then(function (b) {
      const acc = requireLogin(res, sess);
      if (!acc) return true;
      const s = S.submissions.find(function (x) { return x.id === m[1]; });
      if (!s) { ctx.fail(res, "提交记录不存在", 404); return true; }
      const target = accountById(s.accountId);
      if (!canPassRecite(acc, target)) { ctx.fail(res, "没有审核权限", 403); return true; }
      if (m[2] === "approve") {
        s.status = "approved";
        s.auditedAt = now();
        s.auditBy = acc.id;
        if (s.frameCode) {
          const p = progressOf(s.accountId);
          p.frames[s.frameCode] = { by: acc.id, byName: publicAccount(acc).displayName, at: now() };
        }
        save();
        notify([s.accountId], "video", "视频审核通过", "背诵视频已通过审核");
      } else {
        s.status = "rejected";
        s.note = String(b.note || "");
        s.auditedAt = now();
        s.auditBy = acc.id;
        save();
        notify([s.accountId], "video", "视频被驳回", s.note ? "：" + s.note : "请重新录制");
      }
      ctx.sendJson(res, 200, { ok: true, submission: submissionSummary(s, acc) });
      return true;
    });
  }
  return false;
}
/* ---------- 视频 ---------- */
function routeVideo(req, res, pathname, method, q, sess) {
  if (pathname === "/api/mini/video/upload" && method === "POST") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    ensureVideoDir();
    return readRaw(req, VIDEO_LIMIT_BYTES).then(function (buf) {
      if (!buf || buf.length === 0) { ctx.fail(res, "视频为空或超过 100MB 限制", 400); return true; }
      const id = uid("vid_");
      const file = path.join(VIDEO_DIR, id + ".mp4");
      try { fs.writeFileSync(file, buf); } catch (e) { ctx.fail(res, "视频保存失败", 500); return true; }
      S.videos[id] = { id: id, accountId: acc.id, size: buf.length, createdAt: now(), status: "uploaded" };
      save();
      ctx.sendJson(res, 200, { videoId: id, size: buf.length });
      return true;
    });
  }
  const m = pathname.match(/^\/api\/mini\/video\/([^\/]+)$/);
  if (m && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    const v = S.videos[m[1]];
    if (!v) { ctx.fail(res, "视频不存在", 404); return true; }
    const owner = accountById(v.accountId);
    if (acc.id !== v.accountId && !canPassRecite(acc, owner)) { ctx.fail(res, "没有权限查看该视频", 403); return true; }
    const file = path.join(VIDEO_DIR, v.id + ".mp4");
    if (!fs.existsSync(file)) { ctx.fail(res, "视频文件缺失", 404); return true; }
    const stat = fs.statSync(file);
    res.writeHead(200, { "Content-Type": "video/mp4", "Content-Length": stat.size, "Accept-Ranges": "bytes" });
    fs.createReadStream(file).pipe(res);
    return true;
  }
  if (m && method === "DELETE") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    const v = S.videos[m[1]];
    if (!v) { ctx.fail(res, "视频不存在", 404); return true; }
    if (acc.id !== v.accountId) { ctx.fail(res, "只能删除自己的视频", 403); return true; }
    const file = path.join(VIDEO_DIR, v.id + ".mp4");
    try { if (fs.existsSync(file)) fs.unlinkSync(file); } catch (e) {}
    delete S.videos[m[1]];
    save();
    ctx.sendJson(res, 200, { ok: true });
    return true;
  }
  return false;
}

/* ---------- 作业集（按框题归档） ---------- */
function routeSets(req, res, pathname, method, q, sess) {
  if (pathname === "/api/mini/sets" && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    const groups = {};
    S.assignments.forEach(function (a) {
      if (acc.role === "student" && (a.status !== "published" || a.classIds.indexOf(acc.classId) < 0)) return;
      if (acc.role === "C" && a.classIds.indexOf(acc.classId) < 0) return;
      if (acc.role === "B" && !a.classIds.some(function (c) { return c === "801"; })) return;
      const key = a.frameCode || "_none";
      if (!groups[key]) groups[key] = { frameCode: a.frameCode || "", assignments: [] };
      groups[key].assignments.push(assignmentSummary(a, acc));
    });
    const list = FRAME_CODES.map(function (c) {
      return groups[c] || { frameCode: c, assignments: [] };
    }).filter(function (g) { return g.assignments.length > 0; });
    if (groups["_none"] && groups["_none"].assignments.length) list.push(groups["_none"]);
    ctx.sendJson(res, 200, { list: list });
    return true;
  }
  const m = pathname.match(/^\/api\/mini\/sets\/([^\/]+)$/);
  if (m && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    const list = S.assignments.filter(function (a) { return a.frameCode === m[1]; })
      .map(function (a) { return assignmentDetail(a, acc); });
    ctx.sendJson(res, 200, { frameCode: m[1], list: list });
    return true;
  }
  return false;
}

/* ---------- 报表 / 统计 ---------- */
function routeReports(req, res, pathname, method, q, sess) {
  if (pathname === "/api/mini/reports/overview" && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    let classes = manageClasses(acc);
    if (acc.role === "student") classes = [acc.classId];
    const stats = { totalAccounts: 0, totalDone: 0, totalCells: 0, assignments: 0, published: 0, videoPending: 0 };
    classes.forEach(function (cid) {
      const accs = accountList(cid);
      stats.totalAccounts += accs.length;
      accs.forEach(function (a) {
        const p = progressOf(a.id);
        FRAME_CODES.forEach(function (c) { stats.totalCells++; if (p.frames[c]) stats.totalDone++; });
      });
    });
    S.assignments.forEach(function (a) {
      if (a.classIds.some(function (c) { return classes.indexOf(c) >= 0; })) {
        stats.assignments++;
        if (a.status === "published") stats.published++;
      }
    });
    S.submissions.forEach(function (s) {
      if (s.type === "video" && s.status === "pending") {
        const t = accountById(s.accountId);
        if (t && classes.indexOf(t.classId) >= 0) stats.videoPending++;
      }
    });
    ctx.sendJson(res, 200, stats);
    return true;
  }
  if (pathname === "/api/mini/notifications" && method === "GET") {
    const acc = requireLogin(res, sess);
    if (!acc) return true;
    const list = S.notifications.filter(function (n) { return n.accountId === acc.id; })
      .sort(function (a, b) { return b.createdAt - a.createdAt; }).slice(0, 50);
    ctx.sendJson(res, 200, { list: list });
    return true;
  }
  if (pathname === "/api/mini/notifications/read" && method === "POST") {
    return readBody(req).then(function (b) {
      const acc = requireLogin(res, sess);
      if (!acc) return true;
      S.notifications.forEach(function (n) { if (n.accountId === acc.id && (!b.id || n.id === b.id)) n.read = true; });
      save();
      ctx.sendJson(res, 200, { ok: true });
      return true;
    });
  }
  return false;
}

module.exports = {
  init: init,
  handle: handle,
  CLASSES: CLASSES,
  FRAMES: FRAMES,
  FRAME_CODES: FRAME_CODES,
  TYPE_META: TYPE_META,
  ROLE_META: ROLE_META,
  SCHOOL_NAME: SCHOOL_NAME
};

