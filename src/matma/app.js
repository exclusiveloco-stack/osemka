// ===== Ósemka z matmy – logika =====
const KEY = "osemka-matma-v1";
const TARGET = 80; // cel ustalony z rodzicem: 70–90%, plan celuje w 80%
const BYID = Object.fromEntries(TASKS.map(x => [x.id, x]));
const TOPBY = Object.fromEntries(TOPICS.map(x => [x.id, x]));
const LET = ["A", "B", "C", "D"];
const REASONS = [["rach", "błąd w rachunkach"], ["tresc", "nie zrozumiałem treści"], ["metoda", "nie znam metody"], ["jedn", "jednostki"], ["nieuw", "nieuwaga"]];
const REASBY = Object.fromEntries(REASONS);

function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function fmt(s) {
  return String(s)
    .replace(/\{([^{}\/]+)\/([^{}]+)\}/g, '<span class="fr"><i>$1</i><i>$2</i></span>')
    .replace(/(∛|√)\{([^{}]+)\}/g, '<span class="sq">$1<span>$2</span></span>');
}
function today() { const d = new Date(); return Math.round(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); }
function dayDate(n) { const u = new Date(n * 864e5); return new Date(u.getUTCFullYear(), u.getUTCMonth(), u.getUTCDate()); }
function fmtDay(n) { const d = dayDate(n); return d.getDate() + "." + String(d.getMonth() + 1).padStart(2, "0"); }
const EXAM = Date.UTC(2027, 4, 11) / 864e5;
function daysToExam() { return Math.max(0, EXAM - today()); }
function phaseNow() { const t = today(); if (t < Date.UTC(2027, 1, 1) / 864e5) return 1; if (t < Date.UTC(2027, 2, 1) / 864e5) return 2; if (t < Date.UTC(2027, 3, 1) / 864e5) return 3; return 4; }
function plDni(n) { return n === 1 ? "dzień" : "dni"; }
function dec(x) { return String(Math.round(x * 10) / 10).replace(".", ","); }
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function rnd(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

// ---------- stan ----------
function blank() { return { v: "matma", name: "", ext: false, att: {}, stat: {}, days: {}, mist: {}, seen: {}, rlog: [], tests: [], papers: {}, diag: null, diagHist: [], flags: [], daily: {}, paperTimer: null }; }
let S = blank();
try { const raw = localStorage.getItem(KEY); if (raw) S = Object.assign(blank(), JSON.parse(raw)); } catch (e) { }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

function topicName(t) { return t === "rach" ? RACH.name : TOPBY[t]?.name || t; }
function mastery(t) {
  const a = S.att[t]; if (!a || !a.length) return null;
  let s = 0, w = 0; a.forEach((x, i) => { s += x.c * (i + 1); w += i + 1; }); return s / w;
}
function recTopic(t, c) { S.att[t] = (S.att[t] || []).concat([{ d: today(), c: Math.max(0, Math.min(1, c)) }]).slice(-10); }
function cls(m) { return m === null ? "" : m < .5 ? "r" : m < .75 ? "w" : "g"; }
function paperTotal(p) { if (!p) return null; if (p.tutor) return p.tutor.c + p.tutor.o; if (p.total != null) return p.total; if (p.c != null && p.o != null) return p.c + p.o; return null; }
function predict() {
  const measured = TOPICS.filter(t => mastery(t.id) !== null);
  const pp = PAPERS.map(p => ({ p, d: S.papers[p.id] })).filter(x => paperTotal(x.d) !== null).sort((a, b) => a.d.d - b.d.d).slice(-2);
  const paperPct = pp.length ? pp.reduce((a, x) => a + paperTotal(x.d), 0) / pp.length / 30 * 100 : null;
  let drill = null;
  if (measured.length >= 8) drill = TOPICS.reduce((a, t) => a + t.w * (mastery(t.id) ?? 0.4), 0) / 30 * 100;
  if (drill === null && paperPct === null) return null;
  const pct = Math.round(drill === null ? paperPct : paperPct === null ? drill : (drill + paperPct) / 2);
  return { pct, rec: pct * 0.35 };
}
function weakTopic(exclude) {
  const ph = phaseNow();
  const cand = TOPICS.filter(t => t.ph <= ph && !exclude.includes(t.id));
  const pool = cand.length ? cand : TOPICS.filter(t => !exclude.includes(t.id));
  return pool.map((t, i) => ({ t: t.id, m: mastery(t.id) ?? 0.45, i })).sort((a, b) => a.m - b.m || a.i - b.i)[0].t;
}
function weakList(n) { return TOPICS.map(t => ({ t: t.id, m: mastery(t.id) })).filter(x => x.m !== null).sort((a, b) => a.m - b.m).slice(0, n); }
function pickTopic(t, n, maxOpen) {
  const items = TASKS.filter(x => x.t === t);
  const order = shuffle(items).sort((a, b) => (S.seen[a.id] || 0) - (S.seen[b.id] || 0));
  const out = []; let open = 0;
  for (const x of order) { if (out.length >= n) break; if (x.k === "o") { if (open >= maxOpen) continue; open++; } out.push(x.id); }
  return out;
}
function dueReview() { const t = today(); return Object.entries(S.mist).filter(([id, m]) => m.due <= t && BYID[id]).sort((a, b) => a[1].due - b[1].due).map(([id]) => id); }

// ---------- rozgrzewka (generowana) ----------
function genWarm(n) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const k = rnd(0, 6); let q, a, s;
    if (k === 0) { const x = rnd(6, 15), y = rnd(3, 9); q = `${x} · ${y}`; a = x * y; s = `${x} · ${y} = ${a}`; }
    else if (k === 1) { const p = [10, 20, 25, 50, 5, 15, 75][rnd(0, 6)], N = 20 * rnd(1, 12); q = `${p}% liczby ${N}`; a = p * N / 100; s = `${p}% z ${N} = ${dec(p / 100)} · ${N} = ${a}`; }
    else if (k === 2) { const b = [3, 4, 5, 6, 7, 8, 9][rnd(0, 6)], x = rnd(1, b - 1), y = rnd(1, b - 1); q = `{${x}/${b}} + {${y}/${b}} <span class="tiny muted">(wynik jako ułamek, np. 5/6)</span>`; a = (x + y) / b; s = `{${x}/${b}} + {${y}/${b}} = {${x + y}/${b}}`; }
    else if (k === 3) { const x = rnd(2, 9), y = rnd(2, 9); q = `0,${x} · 0,${y}`; a = x * y / 100; s = `${x} · ${y} = ${x * y}, dwa miejsca po przecinku: ${dec(a)}`.replace(/,(\d)$/, ",$1"); s = `${x} · ${y} = ${x * y}; razem dwa miejsca po przecinku → ${String(a).replace(".", ",")}`; }
    else if (k === 4) { const x = rnd(2, 12), y = rnd(2, 12); if (Math.random() < .5) { q = `−${x} + ${y}`; a = y - x; } else { q = `−${x} · ${y}`; a = -x * y; } s = `Wynik: ${String(a).replace("-", "−")}`; }
    else if (k === 5) { if (Math.random() < .5) { const x = rnd(11, 15); q = `${x}<sup>2</sup>`; a = x * x; s = `${x} · ${x} = ${a}`; } else { const x = rnd(11, 20); q = `√{${x * x}}`; a = x; s = `${x} · ${x} = ${x * x}, więc √{${x * x}} = ${x}`; } }
    else { const x = rnd(3, 12), y = rnd(4, 12); q = `${x * y} : ${x}`; a = y; s = `${x} · ${y} = ${x * y}, więc ${x * y} : ${x} = ${y}`; }
    out.push({ id: "g" + i + "_" + Date.now(), t: "rach", k: "n", gen: true, q: "Oblicz w pamięci: " + q, a, h: ["Bez kalkulatora – możesz pisać na marginesie.", "Rozbij na prostsze kroki (np. 14 · 7 = 10 · 7 + 4 · 7)."], s });
  }
  return out;
}

// ---------- odpowiedzi ----------
function parseNum(s) {
  s = String(s).replace(/[−–]/g, "-").replace(/\s/g, "").replace(/,/g, ".").replace(/(zł|cm|m|km|l|min|h|°|%|razy|kg|szt\.?)+$/i, "");
  if (/^-?\d+(\.\d+)?\/-?\d+(\.\d+)?$/.test(s)) { const [p, q] = s.split("/").map(Number); return q ? p / q : NaN; }
  if (/^-?(\d+\.?\d*|\.\d+)$/.test(s)) return parseFloat(s);
  return NaN;
}
function matchAns(a, str) {
  if (typeof a === "string") { const n = String(str).trim().replace(/[.,\s]/g, ":").replace(/^0(\d:)/, "$1"); return n === a; }
  const x = parseNum(str); return !isNaN(x) && Math.abs(x - a) < 1e-6;
}
function showAns(q) {
  if (q.k === "s") return LET[q.a] + ". " + q.o[q.a];
  if (q.k === "pf") return q.st.map(x => x[1] ? "P" : "F").join(", ");
  return typeof q.a === "number" ? String(q.a).replace(".", ",").replace("-", "−") : q.a;
}
function isRight(q, sel) {
  if (q.k === "s") return sel === q.a;
  if (q.k === "pf") return q.st.every((x, i) => sel && sel[i] === x[1]);
  return sel != null && matchAns(q.a, sel);
}
function maxPts(q) { return q.k === "o" ? q.pts : 1; }

// ---------- sesje ----------
let SESS = null;
function item(x) { return typeof x === "string" ? BYID[x] : x; }
function startSession(kind, list, title, opt = {}) {
  SESS = { kind, list, labels: opt.labels || list.map(() => title), i: 0, res: [], title, test: !!opt.test, timerEnd: opt.min ? Date.now() + opt.min * 60000 * (S.ext ? 1.32 : 1) : null, phase: "q", lastT: Date.now(), part: opt.part || 0 };
  resetQ(); V = { tab: V.tab, view: "sess" }; render(); window.scrollTo(0, 0);
}
function resetQ() { const q = item(SESS.list[SESS.i]); SESS.sel = q.k === "pf" ? [] : q.k === "s" ? null : ""; SESS.checked = false; SESS.hints = 0; SESS.sol = false; SESS.ticks = []; SESS.why = null; }
function addTime() { if (!SESS) return; const now = Date.now(); const t = today(); S.days[t] = (S.days[t] || 0) + Math.min(120, Math.round((now - SESS.lastT) / 1000)); SESS.lastT = now; }
function statAdd(ok) { const t = today(); const s = S.stat[t] || { n: 0, ok: 0 }; s.n++; if (ok) s.ok++; S.stat[t] = s; }
function recordResult(q, score, sel) {
  const max = maxPts(q);
  const raw = score / max;
  const credit = SESS.test ? raw : SESS.sol ? 0 : raw * (1 - 0.3 * SESS.hints);
  recTopic(q.t, credit); statAdd(score === max);
  if (!q.gen) {
    S.seen[q.id] = today();
    if (score < max) S.mist[q.id] = { due: today() + 1, step: 0 };
    else if (S.mist[q.id] && SESS.kind !== "diag") { const st = S.mist[q.id].step + 1; if (st >= 3) delete S.mist[q.id]; else S.mist[q.id] = { due: today() + [1, 3, 7][st], step: st }; }
  }
  SESS.res.push({ x: SESS.list[SESS.i], score, max, sel, credit });
  addTime(); save();
}
function doCheck() {
  const q = item(SESS.list[SESS.i]);
  if (SESS.test) {
    const right = isRight(q, SESS.sel);
    if (q.k === "o") SESS.res.push({ x: SESS.list[SESS.i], score: null, max: q.pts, sel: SESS.sel, right });
    else SESS.res.push({ x: SESS.list[SESS.i], score: right ? 1 : 0, max: 1, sel: SESS.sel });
    addTime(); return nextQ();
  }
  SESS.checked = true;
  if (q.k === "o") SESS.ticks = isRight(q, SESS.sel) ? q.steps.map((_, i) => i) : [];
  else recordResult(q, isRight(q, SESS.sel) ? 1 : 0, SESS.sel);
  render();
}
function nextQ() {
  const q = item(SESS.list[SESS.i]);
  if (!SESS.test && q.k === "o" && SESS.checked && SESS.res.length === SESS.i) recordResult(q, SESS.ticks.length, SESS.sel);
  if (SESS.why) { S.rlog.push({ d: today(), r: SESS.why }); S.rlog = S.rlog.slice(-300); save(); }
  SESS.i++;
  if (SESS.i >= SESS.list.length) { if (SESS.test && SESS.res.some(r => r.score === null)) { SESS.phase = "mark"; SESS.res.forEach(r => { if (r.score === null) r.ticks = r.right ? item(r.x).steps.map((_, i) => i) : []; }); render(); window.scrollTo(0, 0); return; } return finishSession(); }
  resetQ(); render(); window.scrollTo(0, 0);
}
function timeUp() {
  toast("Koniec czasu.");
  while (SESS.res.length < SESS.list.length) { const q = item(SESS.list[SESS.res.length]); SESS.res.push({ x: SESS.list[SESS.res.length], score: q.k === "o" ? null : 0, max: maxPts(q), sel: null, right: false }); }
  SESS.i = SESS.list.length; SESS.timerEnd = null;
  if (SESS.res.some(r => r.score === null)) { SESS.phase = "mark"; SESS.res.forEach(r => { if (r.score === null) r.ticks = r.right ? item(r.x).steps.map((_, i) => i) : []; }); render(); return; }
  finishSession();
}
function finishSession() {
  addTime();
  if (SESS.test) {
    SESS.res.forEach(r => { if (r.score === null) r.score = r.ticks.length; const q = item(r.x); recTopic(q.t, r.score / r.max); statAdd(r.score === r.max); S.seen[q.id] = today(); if (r.score < r.max) S.mist[q.id] = { due: today() + 1, step: 0 }; });
  }
  const pts = SESS.res.reduce((a, r) => a + r.score, 0), max = SESS.res.reduce((a, r) => a + r.max, 0);
  SESS.pts = pts; SESS.max = max;
  const pct = max ? Math.round(pts / max * 100) : 0;
  if (SESS.kind === "daily" || SESS.kind === "extra") { S.daily[today()] = (S.daily[today()] || 0) + 1; }
  if (SESS.kind === "mini") S.tests.push({ d: today(), pts, max, pct });
  if (SESS.kind === "diag") {
    const D = S.diag || { start: today() };
    D["r" + SESS.part] = SESS.res.map(r => ({ x: r.x, score: r.score, max: r.max }));
    if (SESS.part === 1) { D.part = 2; S.diag = D; }
    else {
      const all = (D.r1 || []).concat(D.r2 || []);
      const by = {}; all.forEach(r => { const t = BYID[r.x].t; by[t] = by[t] || [0, 0]; by[t][0] += r.score; by[t][1] += r.max; });
      const p = all.reduce((a, r) => a + r.score, 0), m = all.reduce((a, r) => a + r.max, 0);
      S.diagHist.push({ d: today(), pct: Math.round(p / m * 100), pts: p, max: m, by }); S.diag = null; SESS.diagDone = true;
    }
  }
  SESS.phase = "done"; save(); render(); window.scrollTo(0, 0);
}
function pickDiag(part) {
  const closed = TOPICS.map(t => { const c = TASKS.filter(x => x.t === t.id && x.k !== "o" && x.k !== "pf"); return shuffle(c)[0].id; });
  const opens1 = ["pot6", "proc5", "row6"], opens2 = ["troj4", "bryly4"];
  return part === 1 ? closed.slice(0, 10).concat(opens1) : closed.slice(10).concat(opens2);
}
function pickMini() {
  const ph = phaseNow();
  let tops = TOPICS.filter(t => t.ph <= ph).map(t => t.id);
  let closed = TASKS.filter(x => tops.includes(x.t) && x.k !== "o");
  if (closed.length < 9) { tops = TOPICS.map(t => t.id); closed = TASKS.filter(x => x.k !== "o"); }
  const wk = today() - 7;
  const c = shuffle(closed).sort((a, b) => ((S.seen[a.id] || 0) > wk) - ((S.seen[b.id] || 0) > wk)).slice(0, 9).map(x => x.id);
  let opens = TASKS.filter(x => x.k === "o" && tops.includes(x.t));
  if (opens.length < 2) opens = TASKS.filter(x => x.k === "o");
  const o = shuffle(opens).sort((a, b) => b.pts - a.pts).slice(0, 2).map(x => x.id);
  return c.concat(o);
}
function startDaily(extra) {
  const t1 = weakTopic([]);
  if (extra) { const t2 = weakTopic([t1]); const ids = pickTopic(t2, 6, 1); return startSession("extra", ids, "Dodatkowe 10 minut", { labels: ids.map(() => "Temat: " + topicName(t2)) }); }
  const warm = genWarm(10), main = pickTopic(t1, 6, 1), rev = dueReview().filter(id => !main.includes(id)).slice(0, 4);
  const list = warm.concat(main, rev);
  const labels = warm.map(() => "Rozgrzewka").concat(main.map(() => "Słaby temat: " + topicName(t1)), rev.map(() => "Powtórka z zeszytu błędów"));
  startSession("daily", list, "Trening dnia", { labels });
}

// ---------- widok ----------
let V = { tab: "dzis", view: null, arg: null };
function go(tab, view = null, arg = null) { V = { tab, view, arg }; render(); window.scrollTo(0, 0); }
function toast(m) { const t = document.createElement("div"); t.className = "toast"; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); }
function render() {
  document.querySelectorAll("nav.tabs button").forEach(b => b.setAttribute("aria-current", b.dataset.tab === V.tab ? "page" : "false"));
  document.getElementById("cnt").innerHTML = `do egzaminu<strong>${daysToExam()} ${plDni(daysToExam())}</strong>`;
  document.getElementById("backBtn").hidden = !(V.view || SESS);
  let h = "";
  if (V.view === "sess" && SESS) h = viewSess();
  else if (V.view === "topic") h = viewTopic(V.arg);
  else if (V.view === "paper") h = viewPaper(V.arg);
  else if (V.view === "raport") h = viewReport();
  else if (V.view === "kopia") h = viewBackup();
  else if (V.tab === "dzis") h = viewToday();
  else if (V.tab === "dzialy") h = viewTopics();
  else if (V.tab === "arkusze") h = viewPapers();
  else if (V.tab === "wzory") h = viewWzory();
  else h = viewProgress();
  document.getElementById("main").innerHTML = h;
  afterRender();
}

function weekRow() {
  const t = today(); const dow = (dayDate(t).getDay() + 6) % 7; const mon = t - dow;
  return `<div class="week">${["pn", "wt", "śr", "cz", "pt", "sb", "nd"].map((n, i) => { const d = mon + i; return `<div class="day ${S.daily[d] ? "done" : ""} ${d === t ? "today" : ""}"><span class="dot">${dayDate(d).getDate()}</span>${n}</div>`; }).join("")}</div>`;
}
function streak() { let t = today(), n = 0; if (!S.daily[t]) t--; while (S.daily[t]) { n++; t--; } return n; }
function viewToday() {
  const t = today(); const pr = predict(); const doneToday = S.daily[t];
  const t1 = weakTopic([]); const rev = dueReview().length;
  const lastMini = S.tests.length ? S.tests[S.tests.length - 1].d : -99;
  const isWed = dayDate(t).getDay() === 3;
  const miniDue = t - lastMini >= 7 || (isWed && lastMini !== t);
  const nextPaper = PAPERS.find(p => !p.school && paperTotal(S.papers[p.id]) === null);
  let diagCard = "";
  if (!S.diagHist.length || S.diag) {
    const part = S.diag?.part || 1;
    diagCard = `<div class="card hero stack s"><span class="lab">${S.diag ? "Dokończ diagnozę" : "Zacznij tutaj"}</span><h2>Diagnoza – część ${part} z 2</h2><p class="small muted">${part === 1 ? "13 zadań, ok. 25 minut. Bez kalkulatora i bez podpowiedzi – tak jak na egzaminie. Wynik pokaże, od czego zacząć." : "12 zadań, ok. 25 minut. Po tej części zobaczysz mapę swoich mocnych i słabych tematów."}</p><button class="btn block" data-a="diag">Rozpocznij część ${part}</button></div>`;
  }
  return `<div class="stack">
  <div class="stack s"><h1>${S.name ? "Cześć, " + esc(S.name) + "!" : "Dzisiaj"}</h1><p class="muted small">Cel: ${TARGET}% na egzaminie (${dec(TARGET * 0.35)} pkt rekrutacyjnych). ${pr ? `Prognoza teraz: <b class="mono">${pr.pct}%</b>.` : "Prognoza pojawi się po diagnozie."}</p></div>
  ${diagCard}
  <div class="card ${doneToday ? "done" : S.diagHist.length ? "hero" : ""} stack s">
    <div class="row between"><span class="lab">Trening dnia · ok. 20 min</span>${doneToday ? `<span class="chip good">zrobione ✓</span>` : ""}</div>
    <h2>${doneToday ? "Dobra robota!" : esc(topicName(t1))}</h2>
    <ul class="clean small"><li>Rozgrzewka: 10 rachunków w pamięci (ok. 3 min)</li><li>Słaby temat: 6 zadań – ${esc(topicName(t1))}</li><li>Powtórka z zeszytu błędów: ${Math.min(4, rev)} ${rev ? "zadania" : "(na razie pusto)"}</li></ul>
    ${doneToday ? `<button class="btn quiet block" data-a="extra">Dodatkowe 10 minut</button>` : `<button class="btn block" data-a="daily">Zacznij trening</button>`}
  </div>
  ${miniDue ? `<div class="card stack s"><span class="lab">Test tygodnia${isWed ? " · dziś środa" : ""}</span><h3>Mini-arkusz: 40 minut, 11 zadań</h3><p class="small muted">9 zadań zamkniętych i 2 otwarte, ok. 15 punktów. Zadania otwarte rozwiązuj na kartce.</p><button class="btn ghost block" data-a="mini">Rozpocznij mini-arkusz</button></div>` : ""}
  ${nextPaper ? `<div class="card stack s"><span class="lab">Arkusz CKE miesiąca · ${esc(nextPaper.when)}</span><h3>${esc(nextPaper.name)}</h3><button class="btn quiet block" data-a="go" data-tab="arkusze" data-view="paper" data-arg="${nextPaper.id}">Otwórz</button></div>` : ""}
  <div class="card stack s"><div class="row between"><h3>Ten tydzień</h3><span class="tiny muted">seria: ${streak()} ${plDni(streak())}</span></div>${weekRow()}<p class="tiny muted">Cel: 5 treningów w tygodniu. Raport dla rodzica wyślij w niedzielę (Postępy).</p></div>
  </div>`;
}

function viewTopics() {
  const due = dueReview().length; const all = Object.keys(S.mist).length;
  return `<div class="stack"><div class="stack s"><h1>Działy</h1><p class="muted small">Wszystkie tematy z egzaminu. Kolor paska: czerwony – do pracy, żółty – prawie, zielony – opanowane.</p></div>
  <div class="grid2"><button class="btn quiet" data-a="warm">Rozgrzewka rachunkowa</button><button class="btn quiet" data-a="review" ${all ? "" : "disabled"}>Zeszyt błędów (${due}/${all})</button></div>
  ${AREAS.map(ar => `<h3>${esc(ar.name)}</h3><div class="list">${TOPICS.filter(t => t.a === ar.id).map(t => { const m = mastery(t.id); return `<button data-a="go" data-tab="dzialy" data-view="topic" data-arg="${t.id}"><div class="lm"><div class="t">${fmt(t.name)}</div><div class="s">${TASKS.filter(x => x.t === t.id).length} zadań</div></div><div class="ls"><div class="bar ${cls(m)}"><i style="width:${(m ?? 0) * 100}%"></i></div><div class="tiny muted" style="text-align:right">${m === null ? "–" : Math.round(m * 100) + "%"}</div></div></button>`; }).join("")}</div>`).join("")}
  </div>`;
}
function viewTopic(id) {
  const t = TOPBY[id]; const m = mastery(id); const n = TASKS.filter(x => x.t === id).length;
  return `<div class="stack"><div class="stack s"><span class="lab">${esc(AREAS.find(a => a.id === t.a).name)}</span><h1>${fmt(t.name)}</h1></div>
  <div class="card stack s"><h3>Pamiętaj</h3><ul class="clean">${t.tip.map(x => `<li>${fmt(x)}</li>`).join("")}</ul></div>
  <div class="card row between"><span>Opanowanie</span><span class="mono">${m === null ? "brak danych" : Math.round(m * 100) + "%"}</span></div>
  <button class="btn block" data-a="topic" data-t="${id}">Ćwicz · ${Math.min(8, n)} zadań</button></div>`;
}

// ---------- ekran zadania ----------
function viewSess() {
  if (SESS.phase === "mark") return viewMark();
  if (SESS.phase === "done") return viewDone();
  const q = item(SESS.list[SESS.i]); const n = SESS.list.length;
  const ch = SESS.checked; const sel = SESS.sel; const right = ch && isRight(q, sel);
  let ans = "";
  if (q.k === "s") ans = `<div class="opts">${q.o.map((o, i) => { let c = ""; if (ch) { if (i === q.a) c = "right"; else if (i === sel) c = "wrong"; } return `<button class="opt ${c}" aria-pressed="${sel === i}" data-a="pick" data-i="${i}" ${ch ? "disabled" : ""}><span class="box">${LET[i]}</span><span>${fmt(o)}</span></button>`; }).join("")}</div>`;
  else if (q.k === "pf") ans = `<div class="stack s">${q.st.map((st, i) => { let c = ""; if (ch) c = sel[i] === st[1] ? "right" : "wrong"; return `<div class="tf ${c}"><span>${fmt(st[0])}</span><span class="pf"><button aria-pressed="${sel[i] === true}" data-a="tf" data-i="${i}" data-v="1" ${ch ? "disabled" : ""}>P</button><button aria-pressed="${sel[i] === false}" data-a="tf" data-i="${i}" data-v="0" ${ch ? "disabled" : ""}>F</button></span></div>`; }).join("")}<p class="tiny muted">P – prawda, F – fałsz. Punkt tylko za obie poprawne odpowiedzi.</p></div>`;
  else ans = `<div class="stack s">${q.k === "o" ? `<div class="fb info"><span class="h">Zadanie otwarte · ${q.pts} pkt</span><span class="small">Rozwiąż na kartce, zapisując wszystkie obliczenia. Tutaj wpisz tylko wynik końcowy.</span></div>` : ""}<label class="lab" for="ans">${esc(q.ah || "Twoja odpowiedź")}</label><input type="text" id="ans" class="ans" autocomplete="off" value="${esc(sel || "")}" ${ch ? "disabled" : ""}></div>`;
  const canCheck = q.k === "s" ? sel !== null : q.k === "pf" ? q.st.every((_, i) => sel[i] !== undefined) : String(sel || "").trim() !== "";
  let hints = "";
  if (!SESS.test) {
    const shown = [];
    if (SESS.hints >= 1) shown.push(`<div class="fb mid"><span class="h">Wskazówka</span><span>${fmt(q.h[0])}</span></div>`);
    if (SESS.hints >= 2) shown.push(`<div class="fb mid"><span class="h">Pierwszy krok</span><span>${fmt(q.h[1])}</span></div>`);
    if (SESS.sol && !ch) shown.push(`<div class="model"><b>Rozwiązanie:</b> ${fmt(q.s)}</div>`);
    const nextLbl = SESS.hints === 0 ? "Wskazówka" : SESS.hints === 1 ? "Pierwszy krok" : "Pokaż rozwiązanie";
    hints = shown.join("") + (!ch && !SESS.sol ? `<button class="btn quiet sm" data-a="hint">${nextLbl}</button>` : "");
  }
  let fb = "";
  if (ch) {
    if (q.k === "o") {
      fb = `<div class="fb ${right ? "ok" : "no"}"><span class="h">${right ? "Wynik poprawny" : "Wynik niepoprawny"}</span><span>Poprawny wynik: <b class="mono">${esc(showAns(q))}</b></span></div>
      <div class="model"><b>Rozwiązanie:</b> ${fmt(q.s)}</div>
      <div class="stack s"><h3>Oceń się jak egzaminator CKE</h3><p class="small muted">Zaznacz kroki, które naprawdę masz zapisane na kartce. Każdy krok to 1 punkt.</p><div class="steps">${q.steps.map((st, i) => `<button class="step" aria-pressed="${SESS.ticks.includes(i)}" data-a="tick" data-i="${i}"><span class="ck">${SESS.ticks.includes(i) ? "✓" : ""}</span><span>${fmt(st)}</span></button>`).join("")}</div><p class="mono">${SESS.ticks.length}/${q.pts} pkt</p></div>`;
    } else {
      const w = q.w && q.k === "s" && !right ? q.w[sel] : null;
      fb = `<div class="fb ${right ? "ok" : "no"}"><span class="h">${right ? "Dobrze!" : "Niestety źle"}</span>${right ? "" : `<span>Poprawna odpowiedź: <b>${fmt(showAns(q))}</b></span>`}${w ? `<span class="small">${fmt(w)}</span>` : ""}</div><div class="model"><b>Rozwiązanie:</b> ${fmt(q.s)}</div>`;
    }
    const lost = q.k === "o" ? SESS.ticks.length < q.pts : !right;
    if (lost) fb += `<div class="stack s"><span class="lab">Co poszło nie tak? (jedno dotknięcie)</span><div class="row">${REASONS.map(([k, l]) => `<button class="chip ${SESS.why === k ? "on" : ""}" data-a="why" data-k="${k}">${l}</button>`).join("")}</div></div>`;
  }
  const timer = SESS.timerEnd ? `<span class="timer" id="timer"></span>` : "";
  return `<div class="stack">
  <div class="row between"><span class="lab">${esc(SESS.labels[SESS.i])} · ${SESS.i + 1}/${n}</span>${timer}</div>
  <div class="progress"><i style="width:${SESS.i / n * 100}%"></i></div>
  <div class="qcard"><div class="qmeta"><span class="qnum">Zadanie ${SESS.i + 1} · ${maxPts(q)} pkt</span><span class="chip">${esc(q.t === "rach" ? "rachunek" : TOPBY[q.t].name.split(",")[0])}</span></div><div class="qtext">${fmt(q.q)}</div></div>
  ${ans}${hints}${fb}
  <div class="sticky-act">${SESS.test ? `<button class="btn block" data-a="check" ${canCheck ? "" : "disabled"}>${SESS.i + 1 < n ? "Dalej" : "Zakończ"}</button>${canCheck ? "" : `<button class="btn ghost block" style="margin-top:8px" data-a="skip">Pomiń (0 pkt)</button>`}` : ch ? `<button class="btn block" data-a="next">${SESS.i + 1 < n ? "Dalej" : "Zakończ"}</button>` : `<button class="btn block" data-a="check" ${canCheck ? "" : "disabled"}>Sprawdź</button>`}</div>
  ${!q.gen ? `<button class="btn ghost sm" data-a="flag" style="align-self:flex-start">Zgłoś błąd w zadaniu</button>` : ""}
  </div>`;
}
function viewMark() {
  const open = SESS.res.map((r, j) => ({ r, j })).filter(x => item(x.r.x).k === "o");
  return `<div class="stack"><div class="stack s"><h1>Sprawdź zadania otwarte</h1><p class="muted small">Porównaj swoje rozwiązanie na kartce z kryteriami CKE. Zaznacz tylko kroki, które masz zapisane.</p></div>
  ${open.map(({ r, j }) => { const q = item(r.x); return `<div class="card stack s"><span class="qnum">Zadanie ${j + 1} · ${q.pts} pkt</span><p>${fmt(q.q)}</p><p class="small">Twój wynik: <b class="mono">${esc(r.sel || "brak")}</b> · poprawny: <b class="mono">${esc(showAns(q))}</b> ${r.right ? `<span class="chip good">zgadza się</span>` : `<span class="chip bad">nie zgadza się</span>`}</p><details><summary>Rozwiązanie</summary><div class="model" style="margin-top:8px">${fmt(q.s)}</div></details><div class="steps">${q.steps.map((st, i) => `<button class="step" aria-pressed="${r.ticks.includes(i)}" data-a="mtick" data-j="${j}" data-i="${i}"><span class="ck">${r.ticks.includes(i) ? "✓" : ""}</span><span>${fmt(st)}</span></button>`).join("")}</div><p class="mono">${r.ticks.length}/${q.pts} pkt</p></div>`; }).join("")}
  <button class="btn block" data-a="markdone">Zatwierdź punkty</button></div>`;
}
function viewDone() {
  const pct = SESS.max ? Math.round(SESS.pts / SESS.max * 100) : 0;
  let extra = "";
  if (SESS.kind === "diag" && !SESS.diagDone) extra = `<div class="fb info"><span class="h">Część 1 zapisana</span><span>Część 2 możesz zrobić dziś albo jutro – znajdziesz ją na ekranie „Dziś”.</span></div>`;
  if (SESS.diagDone) { const w = weakList(5); extra = `<div class="card stack s"><h3>Twoje tematy na start</h3><p class="small muted">Od tych tematów zacznie trening dnia:</p><ul class="clean">${w.map(x => `<li>${fmt(topicName(x.t))} – ${Math.round(x.m * 100)}%</li>`).join("")}</ul></div>`; }
  const why = SESS.res.filter(r => r.score < r.max).length;
  return `<div class="stack"><div class="stack s"><span class="lab">${esc(SESS.title)}</span><h1>${pct >= 80 ? "Świetnie!" : pct >= 50 ? "Nieźle, jest postęp" : "Każdy błąd to lekcja"}</h1></div>
  <div class="card row between"><div><div class="big">${SESS.pts}/${SESS.max}</div><span class="small muted">punktów</span></div><div class="big" style="color:${pct >= 75 ? "var(--ok)" : pct >= 50 ? "var(--warn)" : "var(--red)"}">${pct}%</div></div>
  ${extra}
  ${why ? `<p class="small muted">Zadania z błędami trafiły do zeszytu błędów – wrócą za 1, 3 i 7 dni.</p>` : ""}
  <div class="list">${SESS.res.map((r, j) => { const q = item(r.x); return `<div><span class="mono" style="color:${r.score === r.max ? "var(--ok)" : "var(--red)"}">${r.score === r.max ? "✓" : "✗"}</span><div class="lm"><div class="small">${j + 1}. ${fmt(String(q.q).replace(/<svg[\s\S]*?<\/svg>/, "[diagram] ").slice(0, 400))}</div>${SESS.test && r.score < r.max ? `<details><summary class="small">Rozwiązanie</summary><div class="model small" style="margin-top:6px">Odpowiedź: <b>${fmt(showAns(q))}</b><br>${fmt(q.s)}</div></details>` : ""}</div><span class="pts">${r.score}/${r.max}</span></div>`; }).join("")}</div>
  <button class="btn block" data-a="endsess">Gotowe</button></div>`;
}

// ---------- arkusze ----------
function viewPapers() {
  return `<div class="stack"><div class="stack s"><h1>Arkusze</h1><p class="muted small">Prawdziwe arkusze CKE rozwiązujesz na wydruku, w 125 minut, bez kalkulatora. Wynik wpisujesz tutaj. Raz w miesiącu korepetytor sprawdza zadania otwarte.</p></div>
  <div class="card stack s"><h3>Mini-arkusz tygodnia</h3><p class="small muted">40 minut, 9 zadań zamkniętych i 2 otwarte. Najlepiej w środę.</p><button class="btn block" data-a="mini">Rozpocznij</button>${S.tests.length ? `<p class="tiny muted">Ostatni: ${fmtDay(S.tests[S.tests.length - 1].d)} – ${S.tests[S.tests.length - 1].pct}%</p>` : ""}</div>
  <h3>Arkusze CKE (125 minut)</h3>
  <div class="list">${PAPERS.map(p => { const tot = paperTotal(S.papers[p.id]); return `<button data-a="go" data-tab="arkusze" data-view="paper" data-arg="${p.id}"><div class="lm"><div class="t">${esc(p.name)}</div><div class="s">${esc(p.when)}${S.papers[p.id]?.tutor ? " · sprawdzone przez korepetytora" : ""}</div></div><span class="pts">${tot === null ? "›" : tot + "/30"}</span></button>`; }).join("")}</div>
  <p class="tiny muted">Arkusze i zasady oceniania pobierzesz ze strony CKE: <a href="${CKE_URL}">cke.gov.pl → Egzamin ósmoklasisty → Arkusze</a>.</p></div>`;
}
function viewPaper(id) {
  const p = PAPERS.find(x => x.id === id); const d = S.papers[id] || {};
  const tot = paperTotal(d);
  if (p.school) return `<div class="stack"><div class="stack s"><span class="lab">${esc(p.when)}</span><h1>${esc(p.name)}</h1><p class="muted small">Ten arkusz pisałeś w szkole. Wpisz wynik, kiedy nauczyciel go poda – to Twój punkt startowy.</p></div>
  <div class="card stack s"><label class="lab" for="ptot">Wynik (0–30 pkt)</label><input type="number" inputmode="numeric" min="0" max="30" id="ptot" value="${d.total ?? ""}"><button class="btn block" data-a="psave-school" data-id="${id}">Zapisz wynik</button>${tot !== null ? `<p class="small">Zapisano: <b class="mono">${tot}/30 (${Math.round(tot / 30 * 100)}%)</b></p>` : ""}</div></div>`;
  const tActive = S.paperTimer && S.paperTimer.id === id && S.paperTimer.end > Date.now();
  return `<div class="stack"><div class="stack s"><span class="lab">Arkusz miesiąca · ${esc(p.when)}</span><h1>${esc(p.name)}</h1></div>
  <div class="card stack s"><h3>1. Przygotuj arkusz</h3><p class="small">Na stronie CKE otwórz ten arkusz i wydrukuj go (albo otwórz na komputerze i pisz na kartkach). Zasady oceniania otwórz dopiero po zakończeniu.</p><a class="btn ghost block" href="${CKE_URL}">Otwórz arkusze na cke.gov.pl</a></div>
  <div class="card stack s"><h3>2. Rozwiąż w ${S.ext ? 165 : 125} minut</h3><p class="small muted">Tylko długopis i linijka. Telefon odłóż – stoper zadzwoni tutaj.</p>${tActive ? `<div class="row between"><span>Pozostało</span><span class="timer big" id="ptimer"></span></div><button class="btn ghost block" data-a="ptimer" data-id="${id}">Zatrzymaj stoper</button>` : `<button class="btn block" data-a="ptimer" data-id="${id}">Start stopera</button>`}</div>
  <div class="card stack s"><h3>3. Sprawdź i wpisz punkty</h3><p class="small muted">Zadania zamknięte sprawdź z kluczem, otwarte – według zasad oceniania CKE.</p><div class="grid2"><div><label class="lab" for="pc">Zamknięte (0–15)</label><input type="number" inputmode="numeric" min="0" max="15" id="pc" value="${d.c ?? ""}"></div><div><label class="lab" for="po">Otwarte (0–15)</label><input type="number" inputmode="numeric" min="0" max="15" id="po" value="${d.o ?? ""}"></div></div><button class="btn block" data-a="psave" data-id="${id}">Zapisz wynik</button>${tot !== null ? `<p class="small">Wynik: <b class="mono">${tot}/30 (${Math.round(tot / 30 * 100)}%)</b>${d.tutor ? " – ocena korepetytora" : " – samoocena"}</p>` : ""}</div>
  ${d.c != null ? `<div class="card stack s"><h3>4. Wyślij do korepetytora</h3><p class="small muted">Skopiuj tekst i wyślij razem ze zdjęciami kartek z zadaniami otwartymi.</p><textarea id="pkg" readonly style="min-height:150px;font-size:13px">${esc(paperPkg(p, d))}</textarea><button class="btn block" data-a="copy" data-src="pkg">Kopiuj</button>
  <label class="lab" for="mcode">Kod od korepetytora (zaczyna się od MATMA|)</label><input type="text" id="mcode" placeholder="MATMA|${id}|12|9|komentarz"><button class="btn ghost block" data-a="pcode">Zapisz ocenę korepetytora</button>${d.tnote ? `<div class="model"><b>Komentarz:</b> ${esc(d.tnote)}</div>` : ""}</div>` : ""}
  </div>`;
}
function paperPkg(p, d) {
  return `ARKUSZ DO SPRAWDZENIA – Ósemka z matmy${S.name ? " – " + S.name : ""}
Arkusz: ${p.name} (CKE)
ID: ${p.id}
Samoocena: zamknięte ${d.c}/15, otwarte ${d.o}/15, razem ${d.c + d.o}/30
W załączeniu zdjęcia rozwiązań zadań otwartych.

Prośba do sprawdzającego: proszę ocenić zadania otwarte według zasad oceniania CKE do tego arkusza i odesłać jedną linijkę:
MATMA|${p.id}|<punkty za zamknięte>|<punkty za otwarte>|<2–3 wskazówki, co poprawić>
np. MATMA|${p.id}|${d.c}|8|Zapisuj jednostki. Sprawdzaj wynik z treścią.`;
}
function applyPaperCode(str) {
  const m = String(str).trim().match(/MATMA\|([a-z0-9]+)\|(\d{1,2})\|(\d{1,2})\|?(.*)$/i);
  if (!m) return toast("Nie widzę kodu. Wklej całą linijkę zaczynającą się od MATMA|");
  const id = m[1], c = +m[2], o = +m[3];
  if (!PAPERS.find(p => p.id === id)) return toast("Nieznany arkusz w kodzie.");
  if (c > 15 || o > 15) return toast("Za dużo punktów w kodzie (maks. 15 + 15).");
  const d = S.papers[id] || { d: today() }; d.tutor = { c, o }; d.tnote = (m[4] || "").trim(); S.papers[id] = d; save();
  toast(`Zapisano: ${c + o}/30`); render();
}

// ---------- wzory ----------
function viewWzory() {
  return `<div class="stack"><div class="stack s"><h1>Wzory</h1><p class="muted small">Na egzaminie nie ma karty wzorów – te trzeba znać na pamięć.</p></div>
  ${WZORY.map(g => `<div class="card stack s"><h3>${esc(g.h)}</h3><div class="ftable">${g.r.map(([a, b]) => `<div><b>${fmt(a)}</b><span>${fmt(b)}</span></div>`).join("")}</div></div>`).join("")}
  <div class="card stack s"><h3>Słowa w treści zadań</h3><div class="ftable">${SLOWA.map(([a, b]) => `<div><b>${fmt(a)}</b><span class="small">${fmt(b)}</span></div>`).join("")}</div></div>
  <div class="card stack s"><h3>Jak pisać zadania otwarte</h3><ul class="clean">${RADY.map(r => `<li>${esc(r)}</li>`).join("")}</ul></div></div>`;
}

// ---------- postępy ----------
function viewProgress() {
  const t = today(); const last14 = [...Array(14).keys()].map(i => t - 13 + i);
  const mins = last14.map(d => Math.round((S.days[d] || 0) / 60));
  const st = Object.values(S.stat); const n = st.reduce((a, x) => a + x.n, 0), ok = st.reduce((a, x) => a + x.ok, 0);
  const tops = TOPICS.map(x => ({ t: x.id, m: mastery(x.id) })).filter(x => x.m !== null).sort((a, b) => a.m - b.m);
  const rc = {}; S.rlog.forEach(r => rc[r.r] = (rc[r.r] || 0) + 1);
  const pr = predict(); const rm = mastery("rach");
  return `<div class="stack"><h1>Postępy</h1>
  <div class="card stack s"><span class="lab">Prognoza wyniku</span>${pr ? `<div class="row between"><div class="big">${pr.pct}%</div><div style="text-align:right"><div class="mono">${dec(pr.rec)} / 35</div><div class="tiny muted">pkt rekrutacyjnych</div></div></div><div class="bar ${pr.pct >= TARGET ? "g" : pr.pct >= 60 ? "w" : "r"}"><i style="width:${pr.pct}%"></i></div><p class="tiny muted">Cel: ${TARGET}%. Prognoza łączy opanowanie tematów i wyniki arkuszy CKE.</p>` : `<p class="small muted">Za mało danych – zrób diagnozę.</p>`}</div>
  <div class="stats"><div class="stat"><div class="v">${n}</div><div class="l">zadań</div></div><div class="stat"><div class="v">${n ? Math.round(ok / n * 100) : 0}%</div><div class="l">bez błędu</div></div><div class="stat"><div class="v">${Math.round(Object.values(S.days).reduce((a, b) => a + b, 0) / 60)}</div><div class="l">minut nauki</div></div></div>
  <div class="card stack s"><h3>Minuty nauki – 14 dni</h3>${barChart(mins, last14)}</div>
  <div class="card stack s"><h3>Mini-arkusze</h3>${S.tests.length ? lineChart(S.tests.slice(-10)) : `<p class="small muted">Pierwszy mini-arkusz w środę.</p>`}</div>
  <div class="card stack s"><h3>Tematy</h3>${rm !== null ? `<div class="row between small" style="flex-wrap:nowrap"><span style="flex:1">Rachunek pamięciowy</span><span style="width:90px" class="bar ${cls(rm)}"><i style="width:${rm * 100}%"></i></span><span class="pts" style="width:42px;text-align:right">${Math.round(rm * 100)}%</span></div>` : ""}${tops.length ? tops.map(x => `<button class="row between" style="border:0;background:none;padding:3px 0;width:100%;flex-wrap:nowrap;text-align:left" data-a="go" data-tab="dzialy" data-view="topic" data-arg="${x.t}"><span class="small" style="flex:1">${fmt(topicName(x.t))}</span><span style="width:90px" class="bar ${cls(x.m)}"><i style="width:${x.m * 100}%"></i></span><span class="pts" style="width:42px;text-align:right">${Math.round(x.m * 100)}%</span></button>`).join("") : `<p class="small muted">Brak danych – zrób diagnozę.</p>`}</div>
  ${S.rlog.length ? `<div class="card stack s"><h3>Najczęstsze przyczyny błędów</h3>${Object.entries(rc).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="row between small"><span>${esc(REASBY[k] || k)}</span><span class="pts">${v}</span></div>`).join("")}</div>` : ""}
  <div class="grid2"><button class="btn" data-a="go" data-tab="postepy" data-view="raport">Raport dla rodzica</button><button class="btn quiet" data-a="go" data-tab="postepy" data-view="kopia">Kopia zapasowa</button></div>
  <div class="card stack s"><h3>Ustawienia</h3><label class="lab" for="nm">Imię (pojawi się w raporcie)</label><input type="text" id="nm" data-a="name" value="${esc(S.name)}" placeholder="np. Marek">
  <label class="row" style="flex-wrap:nowrap;align-items:flex-start"><input type="checkbox" data-a="ext" ${S.ext ? "checked" : ""} style="width:22px;height:22px;flex:none;margin-top:2px"><span class="small">Mam wydłużony czas na egzaminie (165 minut zamiast 125). Stopery będą dłuższe.</span></label></div>
  </div>`;
}
function barChart(vals, days) {
  const W = 340, H = 120, pad = 22, bw = (W - pad) / vals.length; const max = Math.max(30, ...vals); const yg = H - 18 - (H - 30) * (20 / max);
  const bars = vals.map((v, i) => { const h = (v / max) * (H - 30); return `<rect x="${pad + i * bw + 3}" y="${H - 18 - h}" width="${bw - 6}" height="${Math.max(h, v ? 2 : 0)}" rx="3" fill="var(--pen)"/>`; }).join("");
  const lbl = days.map((d, i) => i % 2 === 1 || i === days.length - 1 ? `<text x="${pad + i * bw + bw / 2}" y="${H - 4}" font-size="9" text-anchor="middle" fill="var(--muted)">${dayDate(d).getDate()}</text>` : "").join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Minuty nauki"><line x1="${pad}" x2="${W}" y1="${H - 18}" y2="${H - 18}" stroke="var(--line)"/><text x="0" y="${yg + 3}" font-size="9" fill="var(--muted)">20′</text><line x1="${pad}" x2="${W}" y1="${yg}" y2="${yg}" stroke="var(--line)" stroke-dasharray="3 3"/>${bars}${lbl}</svg><p class="tiny muted">Linia przerywana: 20 minut dziennie.</p>`;
}
function lineChart(tests) {
  const W = 340, H = 130, l = 30, r = 12, top = 10, b = 22;
  const x = i => tests.length === 1 ? (l + W - r) / 2 : l + i * (W - l - r) / (tests.length - 1);
  const y = v => top + (100 - v) * (H - top - b) / 100;
  const pts = tests.map((t, i) => `${x(i)},${y(t.pct)}`).join(" ");
  const grid = [0, 50, 100].map(v => `<line x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${l - 6}" y="${y(v) + 3}" font-size="9" text-anchor="end" fill="var(--muted)">${v}%</text>`).join("");
  const tgt = `<line x1="${l}" x2="${W - r}" y1="${y(TARGET)}" y2="${y(TARGET)}" stroke="var(--ok)" stroke-dasharray="4 3"/>`;
  const dots = tests.map((t, i) => `<circle cx="${x(i)}" cy="${y(t.pct)}" r="${i === tests.length - 1 ? 5 : 3.5}" fill="var(--pen)"/><text x="${x(i)}" y="${H - 6}" font-size="9" text-anchor="middle" fill="var(--muted)">${fmtDay(t.d)}</text>`).join("");
  const last = tests[tests.length - 1];
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Wyniki mini-arkuszy">${grid}${tgt}<polyline points="${pts}" fill="none" stroke="var(--pen)" stroke-width="2.5"/>${dots}<text x="${Math.min(x(tests.length - 1), W - r - 4)}" y="${y(last.pct) - 9}" font-size="11" font-weight="700" text-anchor="end" fill="var(--ink)">${last.pct}%</text></svg><p class="tiny muted">Zielona linia: cel ${TARGET}%.</p>`;
}
function reportData() {
  const t = today(), from = t - 6; const rng = [...Array(7).keys()].map(i => from + i);
  const n = rng.reduce((a, d) => a + (S.stat[d]?.n || 0), 0), ok = rng.reduce((a, d) => a + (S.stat[d]?.ok || 0), 0);
  const min = Math.round(rng.reduce((a, d) => a + (S.days[d] || 0), 0) / 60);
  const trainings = rng.filter(d => S.daily[d]).length;
  const weak = weakList(3).map(w => [topicName(w.t), Math.round(w.m * 100)]);
  const strong = TOPICS.map(x => ({ t: x.id, m: mastery(x.id) })).filter(x => x.m !== null).sort((a, b) => b.m - a.m).slice(0, 2).map(w => [topicName(w.t), Math.round(w.m * 100)]);
  const mini = S.tests.filter(x => x.d >= from).slice(-1)[0];
  const rc = {}; S.rlog.filter(r => r.d >= from).forEach(r => rc[r.r] = (rc[r.r] || 0) + 1); const topR = Object.entries(rc).sort((a, b) => b[1] - a[1])[0];
  const pp = PAPERS.filter(p => paperTotal(S.papers[p.id]) !== null).map(p => ({ p, d: S.papers[p.id] })).sort((a, b) => b.d.d - a.d.d || (a.p.school ? 1 : 0) - (b.p.school ? 1 : 0))[0];
  const waiting = PAPERS.filter(p => !p.school && S.papers[p.id]?.c != null && !S.papers[p.id]?.tutor).length;
  return { from, to: t, n, ok, min, trainings, weak, strong, mini, topR, pp, waiting, pr: predict(), diag: S.diagHist[S.diagHist.length - 1], mist: Object.keys(S.mist).length, flags: S.flags.filter(f => f.d >= from) };
}
function reportText() {
  const r = reportData();
  const code = btoa(unescape(encodeURIComponent(JSON.stringify({ v: "m1", f: r.from, t: r.to, tr: r.trainings, m: r.min, n: r.n, ok: r.ok, w: r.weak, mi: r.mini ? r.mini.pct : null, pa: r.pp ? [r.pp.p.id, paperTotal(r.pp.d)] : null, p: r.pr ? r.pr.pct : null }))));
  return `RAPORT – Ósemka z matmy${S.name ? " – " + S.name : ""}
Tydzień: ${fmtDay(r.from)}–${fmtDay(r.to)} · do egzaminu ${daysToExam()} dni

Treningi: ${r.trainings}/5 (seria: ${streak()} ${plDni(streak())})
Czas: ${r.min} min
Zadania: ${r.n}, bez błędu ${r.n ? Math.round(r.ok / r.n * 100) : 0}%
Mini-arkusz: ${r.mini ? r.mini.pts + "/" + r.mini.max + " (" + r.mini.pct + "%)" : "nie zrobiony"}
Ostatni arkusz CKE: ${r.pp ? r.pp.p.name + " – " + paperTotal(r.pp.d) + "/30" + (r.pp.d.tutor ? " (korepetytor)" : r.pp.p.school ? " (wynik ze szkoły)" : " (samoocena)") : "jeszcze brak"}${r.waiting ? `\nCzeka na korepetytora: ${r.waiting} arkusz(e)` : ""}
Diagnoza: ${r.diag ? r.diag.pct + "% (" + fmtDay(r.diag.d) + ")" : "nie zrobiona"}
Najsłabsze tematy: ${r.weak.length ? r.weak.map(w => `${w[0]} (${w[1]}%)`).join(", ") : "brak danych"}
Najmocniejsze: ${r.strong.length ? r.strong.map(w => `${w[0]} (${w[1]}%)`).join(", ") : "brak danych"}
Najczęstsza przyczyna błędów: ${r.topR ? REASBY[r.topR[0]] + " (" + r.topR[1] + "×)" : "brak danych"}
Zeszyt błędów: ${r.mist} zadań
Prognoza: ${r.pr ? r.pr.pct + "% ≈ " + dec(r.pr.rec) + "/35 pkt rekrutacyjnych (cel " + TARGET + "%)" : "za mało danych"}
${r.flags.length ? `Zgłoszone błędy w zadaniach: ${r.flags.map(f => f.id).join(", ")}\n` : ""}
Kod raportu: ${code}`;
}
function viewReport() {
  return `<div class="stack"><div class="stack s"><h1>Raport dla rodzica</h1><p class="muted small">Skopiuj i wyślij tacie w niedzielę. Raport obejmuje ostatnie 7 dni.</p></div>
  <textarea id="rep" readonly style="min-height:360px;font-family:var(--f-mono);font-size:13px">${esc(reportText())}</textarea>
  <button class="btn block" data-a="copy" data-src="rep">Kopiuj raport</button></div>`;
}
function viewBackup() {
  let code = ""; try { code = btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) { }
  return `<div class="stack"><div class="stack s"><h1>Kopia zapasowa</h1><p class="muted small">Postępy są zapisane tylko w tej przeglądarce. Raz w tygodniu skopiuj kod i zachowaj go (np. wyślij sobie w wiadomości). Po zmianie telefonu wklej go poniżej.</p></div>
  <div class="card stack s"><h3>Zapisz kopię</h3><textarea id="bk" readonly style="min-height:110px;font-family:var(--f-mono);font-size:12px">${esc(code)}</textarea><button class="btn block" data-a="copy" data-src="bk">Kopiuj kod</button></div>
  <div class="card stack s"><h3>Przywróć z kopii</h3><textarea id="rs" placeholder="Wklej kod kopii zapasowej" style="min-height:90px;font-family:var(--f-mono);font-size:12px"></textarea><button class="btn ghost block" data-a="restore">Przywróć</button><p class="tiny muted">Przywrócenie zastąpi obecne postępy.</p></div></div>`;
}

// ---------- zdarzenia ----------
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-a]"); if (!b || b.disabled) return;
  const a = b.dataset.a;
  if (a === "name" || a === "ext") return;
  if (a === "go") { SESS = null; go(b.dataset.tab, b.dataset.view || null, b.dataset.arg || null); }
  else if (a === "daily") startDaily(false);
  else if (a === "extra") startDaily(true);
  else if (a === "diag") { const part = S.diag?.part || 1; if (!S.diag) { S.diag = { part: 1, start: today() }; save(); } startSession("diag", pickDiag(part), "Diagnoza – część " + part, { test: true, min: 25, part }); }
  else if (a === "mini") startSession("mini", pickMini(), "Mini-arkusz tygodnia", { test: true, min: 40 });
  else if (a === "warm") startSession("warm", genWarm(10), "Rozgrzewka rachunkowa");
  else if (a === "review") { const ids = dueReview(); const list = ids.length ? ids.slice(0, 10) : Object.keys(S.mist).filter(id => BYID[id]).slice(0, 10); if (list.length) startSession("review", list, "Zeszyt błędów"); }
  else if (a === "topic") { const t = b.dataset.t; startSession("topic", pickTopic(t, 8, 2), topicName(t)); }
  else if (a === "pick") { SESS.sel = +b.dataset.i; render(); }
  else if (a === "tf") { SESS.sel[+b.dataset.i] = b.dataset.v === "1"; render(); }
  else if (a === "hint") { if (SESS.hints < 2) SESS.hints++; else SESS.sol = true; render(); }
  else if (a === "check") doCheck();
  else if (a === "skip") { SESS.sel = item(SESS.list[SESS.i]).k === "pf" ? [] : null; doCheck(); }
  else if (a === "next") nextQ();
  else if (a === "tick") { const i = +b.dataset.i; SESS.ticks = SESS.ticks.includes(i) ? SESS.ticks.filter(x => x !== i) : SESS.ticks.concat(i); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (a === "mtick") { const r = SESS.res[+b.dataset.j], i = +b.dataset.i; r.ticks = r.ticks.includes(i) ? r.ticks.filter(x => x !== i) : r.ticks.concat(i); const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (a === "markdone") finishSession();
  else if (a === "why") { SESS.why = SESS.why === b.dataset.k ? null : b.dataset.k; const y = window.scrollY; render(); window.scrollTo(0, y); }
  else if (a === "flag") { const q = item(SESS.list[SESS.i]); S.flags.push({ id: q.id, d: today() }); save(); toast("Dziękuję – zgłoszenie trafi do raportu."); }
  else if (a === "endsess") { const k = SESS.kind; SESS = null; go(k === "mini" ? "arkusze" : k === "topic" || k === "review" || k === "warm" ? "dzialy" : "dzis"); }
  else if (a === "psave-school") { const v = parseInt(document.getElementById("ptot").value, 10); if (isNaN(v) || v < 0 || v > 30) return toast("Wpisz liczbę od 0 do 30."); S.papers[b.dataset.id] = Object.assign(S.papers[b.dataset.id] || {}, { d: today(), total: v }); save(); toast("Zapisano."); render(); }
  else if (a === "psave") { const c = parseInt(document.getElementById("pc").value, 10), o = parseInt(document.getElementById("po").value, 10); if ([c, o].some(v => isNaN(v) || v < 0 || v > 15)) return toast("Wpisz liczby od 0 do 15."); S.papers[b.dataset.id] = Object.assign(S.papers[b.dataset.id] || {}, { d: today(), c, o }); save(); toast("Zapisano."); render(); }
  else if (a === "ptimer") { const id = b.dataset.id; if (S.paperTimer && S.paperTimer.id === id && S.paperTimer.end > Date.now()) S.paperTimer = null; else S.paperTimer = { id, end: Date.now() + (S.ext ? 165 : 125) * 60000 }; save(); render(); }
  else if (a === "pcode") applyPaperCode(document.getElementById("mcode").value);
  else if (a === "copy") { const el = document.getElementById(b.dataset.src); copyText(el.value, el); }
  else if (a === "restore") {
    const v = document.getElementById("rs").value.trim();
    try { const data = JSON.parse(decodeURIComponent(escape(atob(v)))); if (data.v !== "matma") throw 0; S = Object.assign(blank(), data); save(); toast("Przywrócono postępy."); go("postepy"); }
    catch (e) { toast("Ten kod jest niepoprawny. Skopiuj go jeszcze raz w całości."); }
  }
});
document.addEventListener("input", ev => {
  const el = ev.target;
  if (el.id === "ans" && SESS) { SESS.sel = el.value; const btn = document.querySelector('[data-a="check"]'); if (btn) btn.disabled = !el.value.trim(); const sk = document.querySelector('[data-a="skip"]'); if (sk) sk.hidden = !!el.value.trim(); return; }
  if (el.dataset?.a === "name") { S.name = el.value.slice(0, 30); save(); }
});
document.addEventListener("keydown", ev => { if (ev.key === "Enter" && ev.target.id === "ans") { const btn = document.querySelector('[data-a="check"]'); if (btn && !btn.disabled) { ev.preventDefault(); doCheck(); } } });
document.addEventListener("change", ev => { if (ev.target.dataset?.a === "ext") { S.ext = ev.target.checked; save(); } });
function copyText(txt, el) {
  const fallback = () => { el.removeAttribute("readonly"); el.focus(); el.select(); el.setAttribute("readonly", ""); toast("Tekst zaznaczony – skopiuj go ręcznie."); };
  try { navigator.clipboard.writeText(txt).then(() => toast("Skopiowano."), fallback); } catch (e) { fallback(); }
}
document.getElementById("backBtn").addEventListener("click", () => {
  if (SESS && SESS.phase === "q" && SESS.test && SESS.res.length) { if (!SESS.confirmExit) { SESS.confirmExit = true; return toast("Test w toku – dotknij „Wróć” jeszcze raz, by przerwać (wynik nie zostanie zapisany)."); } }
  if (SESS && SESS.phase === "q" && !SESS.test && SESS.res.length) { finishSession(); return; }
  if (SESS) { SESS = null; go(V.tab); return; }
  if (V.view === "paper") return go("arkusze");
  go(V.tab);
});
document.querySelectorAll("nav.tabs button").forEach(b => b.addEventListener("click", () => {
  if (SESS && SESS.phase === "q" && !SESS.test && SESS.res.length) { finishSession(); }
  SESS = null; go(b.dataset.tab);
}));
let clockIv = null;
function fmtMs(ms) { const s = Math.ceil(ms / 1000); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s % 60).padStart(2, "0"); }
function afterRender() {
  clearInterval(clockIv);
  const tick = () => {
    if (SESS && SESS.timerEnd && SESS.phase === "q") {
      const left = Math.max(0, SESS.timerEnd - Date.now()); const el = document.getElementById("timer");
      if (el) { el.textContent = fmtMs(left); el.classList.toggle("low", left < 5 * 60000); }
      if (left <= 0) { clearInterval(clockIv); timeUp(); return; }
    }
    const pt = document.getElementById("ptimer");
    if (pt && S.paperTimer) { const left = Math.max(0, S.paperTimer.end - Date.now()); pt.textContent = fmtMs(left); pt.classList.toggle("low", left < 10 * 60000); if (left <= 0) { S.paperTimer = null; save(); toast("Koniec czasu – odłóż długopis."); render(); } }
  };
  tick(); clockIv = setInterval(tick, 1000);
}
render();
