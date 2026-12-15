{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const day = n => { const u = new Date(n * 864e5); return u.getUTCDate() + "." + String(u.getUTCMonth() + 1).padStart(2, "0"); };
const toast = m => { const t = document.createElement("div"); t.className = "toast"; t.textContent = m; document.body.appendChild(t); setTimeout(() => t.remove(), 2600); };
const copy = (el) => { try { navigator.clipboard.writeText(el.value).then(() => toast("Skopiowano."), () => { el.select(); toast("Zaznaczone – skopiuj ręcznie."); }); } catch (e) { el.select(); toast("Zaznaczone – skopiuj ręcznie."); } };
const PAPERS = { pr2026: "Próbny CKE – grudzień 2026", p2025: "Egzamin 2025 – termin główny", pr2025: "Próbny CKE – grudzień 2025", p2026: "Egzamin 2026 – termin główny", d2026: "Egzamin 2026 – termin dodatkowy", d2025: "Egzamin 2025 – termin dodatkowy", pr2024: "Próbny CKE – grudzień 2024" };

// ---- zakładki ----
let tab = "raport";
function setTab(t) { tab = t; document.querySelectorAll("nav.seg button").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === t)); document.querySelectorAll("section[data-t]").forEach(s => s.hidden = s.dataset.t !== t); }

// ---- raporty ----
function decodeCodes(txt) {
  const out = [];
  const re = /Kod raportu:\s*([A-Za-z0-9+/=]+)/g; let m;
  const cands = []; while ((m = re.exec(txt))) cands.push(m[1]);
  if (!cands.length) cands.push(...(txt.match(/[A-Za-z0-9+/=]{40,}/g) || []));
  for (const c of cands) { try { out.push(JSON.parse(decodeURIComponent(escape(atob(c))))); } catch (e) { } }
  return out;
}
const pc = (a, b) => b ? Math.round(a / b * 100) + "%" : "–";
const bar = v => v == null ? "" : `<span class="bar ${v < 50 ? "r" : v < 75 ? "w" : "g"}"><i style="width:${v}%"></i></span>`;
function reportCard(r) {
  if (r.v === 1) return `<div class="card stack s"><span class="lab">Język polski · ${day(r.f)}–${day(r.t)}</span>
   <div class="kv"><span>Dni nauki</span><b>${r.da}/7</b><span>Czas</span><b>${r.m} min</b><span>Zadania</span><b>${r.n} · ${pc(r.ok, r.n)} dobrze</b><span>Test tygodnia</span><b>${r.te ?? "nie zrobiony"}${r.te != null ? "%" : ""}</b><span>Wypracowania</span><b>${r.e}${r.le != null ? ` · ostatnie ${r.le}/20` : ""}</b><span>Prognoza</span><b>${r.p != null ? r.p + "% ≈ " + (r.p * 0.35).toFixed(1).replace(".", ",") + "/35 pkt" : "za mało danych"}</b></div>
   ${r.w?.length ? `<p class="lab">Najsłabsze tematy</p>${r.w.map(([n, v]) => `<div class="tr"><span>${esc(n)}</span>${bar(v)}<b>${v}%</b></div>`).join("")}` : ""}</div>`;
  if (r.v === "m1") return `<div class="card stack s"><span class="lab">Matematyka · ${day(r.f)}–${day(r.t)}</span>
   <div class="kv"><span>Treningi</span><b>${r.tr}/5</b><span>Czas</span><b>${r.m} min</b><span>Zadania</span><b>${r.n} · ${pc(r.ok, r.n)} bez błędu</b><span>Mini-arkusz</span><b>${r.mi != null ? r.mi + "%" : "nie zrobiony"}</b><span>Ostatni arkusz CKE</span><b>${r.pa ? esc(PAPERS[r.pa[0]] || r.pa[0]) + " – " + r.pa[1] + "/30" : "brak"}</b><span>Prognoza</span><b>${r.p != null ? r.p + "% ≈ " + (r.p * 0.35).toFixed(1).replace(".", ",") + "/35 pkt" : "za mało danych"}</b></div>
   ${r.w?.length ? `<p class="lab">Najsłabsze tematy</p>${r.w.map(([n, v]) => `<div class="tr"><span>${esc(n)}</span>${bar(v)}<b>${v}%</b></div>`).join("")}` : ""}</div>`;
  return "";
}
function showReports() {
  const rs = decodeCodes($("repin").value).filter(r => r.v === 1 || r.v === "m1");
  if (!rs.length) { $("repout").innerHTML = ""; return toast("Nie znalazłem kodu raportu. Wklej cały raport (z linijką „Kod raportu”)."); }
  const pl = rs.filter(r => r.v === 1).pop(), ma = rs.filter(r => r.v === "m1").pop();
  let sum = "";
  if (pl?.p != null || ma?.p != null) sum = `<div class="card"><span class="lab">Szacunek z egzaminu (polski + matematyka, maks. 70 pkt)</span><div class="big">${(((pl?.p ?? 0) + (ma?.p ?? 0)) * 0.35).toFixed(1).replace(".", ",")}</div><p class="tiny muted">${pl?.p == null || ma?.p == null ? "Brakuje prognozy z jednego przedmiotu – wklej oba raporty. " : ""}Do tego dochodzi angielski (maks. 30 pkt) i świadectwo (maks. 100 pkt).</p></div>`;
  $("repout").innerHTML = sum + [pl, ma].filter(Boolean).map(reportCard).join("");
}

// ---- wypracowanie ----
let E = null;
function parsePackage(str) {
  const id = (str.match(/ID pracy:\s*(\S+)/) || [])[1]; if (!id) return null;
  const get = re => ((str.match(re) || [])[1] || "").trim();
  const text = (str.split("=== WYPRACOWANIE ===")[1] || "").split("=== SAMOOCENA")[0];
  const body = text.split(/Liczba wyrazów:.*\n/)[1] || "";
  return { id, name: get(/Uczeń:\s*(.*)/), form: get(/Forma:\s*(.*)/), topic: get(/Temat:\s*(.*)/), words: get(/Liczba wyrazów:\s*(\d+)/), text: body.trim(), self: (str.split("=== SAMOOCENA")[1] || "").trim() };
}
function essayView() {
  if (!E) return;
  const m = E.marks, done = KRYTERIA.every(k => m[k.id] !== undefined);
  const sum = KRYTERIA.reduce((a, k) => a + (+m[k.id] || 0), 0);
  const code = done ? `OCENA|${E.p.id}|${KRYTERIA.map(k => m[k.id]).join("|")}|${(E.note || "").replace(/\|/g, "/").replace(/\n/g, " ").trim()}` : "";
  $("esout").innerHTML = `<div class="card stack s"><span class="lab">${esc(E.p.name || "uczeń")} · ${esc(E.p.form)} · ${esc(E.p.words)} wyrazów</span><h3>${esc(E.p.topic)}</h3>${+E.p.words <= 180 ? `<p class="warn">Praca ma 180 wyrazów lub mniej – ocenia się tylko trzy pierwsze kryteria.</p>` : ""}<details open><summary>Tekst pracy</summary><div class="passage">${esc(E.p.text)}</div></details>${E.p.self ? `<details><summary>Samoocena ucznia</summary><pre class="passage">${esc(E.p.self)}</pre></details>` : ""}</div>
  ${KRYTERIA.map(k => `<div class="card stack s"><div class="row between"><b>${esc(k.name)}</b><span class="mono">${m[k.id] ?? "–"}/${k.max}</span></div><div class="lv">${[...Array(k.max + 1).keys()].reverse().map(v => `<button aria-pressed="${m[k.id] === v}" data-k="${k.id}" data-v="${v}">${v}</button>`).join("")}</div><p class="tiny muted">${esc(k.levels[m[k.id] ?? k.max] || "")}</p></div>`).join("")}
  <div class="card stack s"><label class="lab" for="esnote">Komentarz dla ucznia (2–3 konkretne wskazówki)</label><textarea id="esnote">${esc(E.note || "")}</textarea></div>
  <div class="card stack s"><div class="row between"><h3>Suma</h3><span class="big">${sum}/20</span></div>${done ? `<textarea id="escode" readonly class="code">${esc(code)}</textarea><button class="btn" id="escopy">Kopiuj kod dla ucznia</button><p class="tiny muted">Uczeń wkleja kod w aplikacji: Pisanie → praca → krok 6.</p>` : `<p class="small muted">Zaznacz punkty we wszystkich kryteriach – pojawi się kod.</p>`}</div>`;
}

// ---- arkusz z matematyki ----
let P = null;
function parsePaper(str) {
  const id = (str.match(/^ID:\s*(\S+)/m) || [])[1]; if (!id) return null;
  const s = str.match(/zamknięte\s*(\d+)\/15,\s*otwarte\s*(\d+)\/15/);
  return { id, name: (str.match(/Arkusz:\s*(.*)/) || [])[1] || PAPERS[id] || id, c: s ? +s[1] : null, o: s ? +s[2] : null, who: ((str.match(/Ósemka z matmy – (.*)/) || [])[1] || "").trim() };
}
function paperTotals() {
  const ok = [P.c, P.o].every(v => Number.isInteger(v) && v >= 0 && v <= 15);
  const code = ok ? `MATMA|${P.id}|${P.c}|${P.o}|${(P.note || "").replace(/\|/g, "/").replace(/\n/g, " ").trim()}` : "";
  $("patot").innerHTML = `<div class="row between"><h3>Razem</h3><span class="big">${ok ? P.c + P.o : "–"}/30</span></div>${ok ? `<textarea id="pacode" readonly class="code">${esc(code)}</textarea><button class="btn" id="pacopy">Kopiuj kod dla ucznia</button><p class="tiny muted">Uczeń wkleja kod w aplikacji: Arkusze → ten arkusz → krok 4.</p>` : `<p class="small muted">Wpisz punkty od 0 do 15.</p>`}`;
}
function paperView() {
  if (!P) return;
  $("paout").innerHTML = `<div class="card stack s"><span class="lab">${esc(P.who || "uczeń")}</span><h3>${esc(P.name)}</h3><p class="small">Samoocena ucznia: zamknięte ${P.sc ?? "–"}/15, otwarte ${P.so ?? "–"}/15. Sprawdź zdjęcia zadań otwartych z zasadami oceniania CKE do tego arkusza (<a href="https://cke.gov.pl/egzamin-osmoklasisty/arkusze/">cke.gov.pl</a>).</p></div>
  <div class="card stack s"><div class="grid2"><div><label class="lab" for="pac">Zamknięte (0–15)</label><input id="pac" type="number" inputmode="numeric" min="0" max="15" value="${P.c ?? ""}"></div><div><label class="lab" for="pao">Otwarte (0–15)</label><input id="pao" type="number" inputmode="numeric" min="0" max="15" value="${P.o ?? ""}"></div></div>
  <label class="lab" for="panote">Komentarz dla ucznia (2–3 wskazówki)</label><textarea id="panote">${esc(P.note || "")}</textarea></div>
  <div class="card stack s" id="patot"></div>`;
  paperTotals();
}

document.addEventListener("click", ev => {
  const b = ev.target.closest("button"); if (!b) return;
  if (b.dataset.t && b.closest("nav.seg")) return setTab(b.dataset.t);
  if (b.id === "repgo") return showReports();
  if (b.id === "esgo") { const p = parsePackage($("esin").value); if (!p) return toast("To nie wygląda na pakiet wypracowania – brakuje linii „ID pracy”."); E = { p, marks: {}, note: "" }; essayView(); return; }
  if (b.id === "pago") { const p = parsePaper($("pain").value); if (!p) return toast("To nie wygląda na pakiet arkusza – brakuje linii „ID:”."); P = Object.assign(p, { sc: p.c, so: p.o, note: "" }); paperView(); return; }
  if (b.dataset.k && E) { const y = scrollY; E.marks[b.dataset.k] = +b.dataset.v; essayView(); scrollTo(0, y); return; }
  if (b.id === "escopy") return copy($("escode"));
  if (b.id === "pacopy") return copy($("pacode"));
});
document.addEventListener("input", ev => {
  const el = ev.target;
  if (el.id === "esnote" && E) { E.note = el.value; const c = $("escode"); if (c) c.value = c.value.split("|").slice(0, 10).join("|") + "|" + el.value.replace(/\|/g, "/").replace(/\n/g, " ").trim(); }
  if ((el.id === "pac" || el.id === "pao") && P) { P[el.id === "pac" ? "c" : "o"] = el.value === "" ? null : +el.value; paperTotals(); }
  if (el.id === "panote" && P) { P.note = el.value; paperTotals(); }
});
setTab("raport");
}
