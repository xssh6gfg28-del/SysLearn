/* Lab: Reiter "Vokabeln" (Karteikarten) und "Modellieren" (Bausteine anordnen) */
(function(){
const css = `
.tabs{position:relative;overflow-x:auto;scrollbar-width:none}
.tabs button[data-tab="calc"],.tabs button[data-tab="vok"],.tabs button[data-tab="mod"],.tabs button[data-tab="aufg"]{display:none}
.subnav{display:flex;gap:8px;margin:0 0 14px;overflow-x:auto;scrollbar-width:none}.subnav::-webkit-scrollbar{display:none}
.subnav.hidden,#tabs.hidden+.subnav{display:none}
.subnav button{flex:0 0 auto}.tabs::-webkit-scrollbar{display:none}
.tabs button{flex:1 0 auto;padding-left:12px;padding-right:12px;white-space:nowrap}
#vok .card,#mod .card{margin-bottom:14px}
.lrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}
.lchip{font:inherit;font-weight:600;font-size:.88rem;border:2px solid var(--line);background:var(--card);color:var(--text);border-radius:999px;padding:7px 13px;cursor:pointer}
.lchip[aria-pressed="true"]{border-color:var(--accent);background:var(--accent-weak);color:var(--accent)}
.vcard{border:2px solid var(--line);border-radius:18px;padding:22px 16px;min-height:150px;display:flex;flex-direction:column;justify-content:center;gap:10px;line-height:1.5}
.vcard .vf{font-size:1.15rem;font-weight:700}
.vcard .vb{background:var(--ok-bg);border-radius:12px;padding:10px 12px}
.vcard .vw{color:var(--muted);font-size:.92rem}
.vtrk{height:8px;background:var(--line);border-radius:99px;overflow:hidden;margin:8px 0 2px}.vtrk i{display:block;height:100%;background:var(--ok)}
.mchip{display:inline-block;margin:4px 4px 4px 0;padding:8px 11px;border:2px solid var(--line);border-radius:10px;background:var(--card);color:var(--text);font-family:ui-monospace,Menlo,Consolas,monospace;font-size:.88rem;cursor:pointer;text-align:left}
.mchip.sel{border-color:var(--accent);background:var(--accent-weak)}
.mchip.ok{border-color:var(--ok);background:var(--ok-bg)}
.mchip.bad{border-color:var(--bad)}
.mbox{border:2px solid var(--line);border-radius:12px;margin:10px 0;overflow:hidden;background:var(--card)}
.mbox.armed{border-color:var(--accent)}
.mbox h3{margin:0;padding:8px 12px;background:var(--accent-weak);font-size:1rem}
.mbox .mbody{padding:6px 10px;min-height:46px}
.mbox .mbody small{color:var(--muted)}
.mtext{background:var(--accent-weak);border-radius:12px;padding:10px 12px;line-height:1.55;margin:8px 0}
.mrel{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0}
.mrel select{font:inherit;padding:7px 8px;border-radius:9px;border:2px solid var(--line);background:var(--card);color:var(--text);max-width:100%}
.mrel.ok select{border-color:var(--ok)}.mrel.bad select{border-color:var(--bad)}
.mfb{border-radius:12px;padding:10px 12px;margin:8px 0;line-height:1.5}
.mfb.ok{background:var(--ok-bg)}.mfb.bad{background:var(--accent-weak)}
.msvg{width:100%;height:auto;color:var(--text);margin-top:8px}
`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

const wrap = document.querySelector(".wrap");
const mk = id => { const s = document.createElement("section"); s.id = id; s.className = "hidden"; wrap.appendChild(s); return s; };
const vokS = mk("vok"), modS = mk("mod"), aufS = mk("aufg");
const nav = $("tabs");
const moreBtn = nav.querySelector('[data-tab="more"]');
[["vok", "Vokabeln"], ["mod", "Modellieren"], ["aufg", "Aufgaben"]].forEach(([t, n]) => {
  const b = document.createElement("button"); b.setAttribute("role", "tab"); b.dataset.tab = t; b.setAttribute("aria-selected", "false"); b.textContent = n;
  b.onclick = () => setTab(t); nav.insertBefore(b, moreBtn);
});

nav.addEventListener("click", e => { const b = e.target.closest("button"); if(!b) return; setTimeout(() => nav.scrollTo({left: b.offsetLeft - (nav.clientWidth - b.offsetWidth) / 2, behavior: "smooth"}), 0); });

/* ================= VOKABELN ================= */
const VGRP = [
  {n: "Allgemein", f: "prog", t: ["PG9", "PG10"]},
  {n: "Python", f: "python", t: ["PY9"]},
  {n: "Java", f: "java", t: ["J8"]},
  {n: "Python gegen Java", f: "prog", t: ["PG11"]}
];
let vk = load("vok_v1", {b: {}, sel: [0, 1, 2, 3]}), vcur = null, vflip = false;
if(!vk.b) vk.b = {}; if(!vk.sel || !vk.sel.length) vk.sel = [0, 1, 2, 3];
function vCards(){
  const out = [];
  VGRP.forEach((g, gi) => {
    if(!vk.sel.includes(gi)) return;
    const d = (window.FACH_DATA || {})[g.f]; if(!d) return;
    d.raw.forEach(r => { if(g.t.includes(r[0])) out.push({id: hid(r[1]), front: r[1], back: r[2], why: r[6] || "", g: g.n}); });
  });
  return out;
}
function vNext(cards){
  if(!cards.length){ vcur = null; return; }
  const W = [10, 5, 2, 1];
  const pool = cards.filter(c => !vcur || c.id !== vcur.id || cards.length === 1);
  const tot = pool.reduce((a, c) => a + W[Math.min(3, vk.b[c.id] || 0)], 0);
  let x = Math.random() * tot;
  for(const c of pool){ x -= W[Math.min(3, vk.b[c.id] || 0)]; if(x <= 0){ vcur = c; vflip = false; return; } }
  vcur = pool[0]; vflip = false;
}
function renderVok(){
  const cards = vCards();
  if(!vcur || !cards.some(c => c.id === vcur.id)) vNext(cards);
  const known = cards.filter(c => (vk.b[c.id] || 0) >= 2).length;
  const chip = (i, n) => `<button type="button" class="lchip" data-g="${i}" aria-pressed="${vk.sel.includes(i)}">${esc(n)}</button>`;
  vokS.innerHTML = `<div class="card"><h2>Vokabeln</h2>
    <p class="hint">Karteikarten zu Programmierbegriffen. Ohne Noten, ohne Druck. Karten, die du noch nicht kannst, kommen öfter dran.</p>
    <div class="lrow">${VGRP.map((g, i) => chip(i, g.n)).join("")}</div>
    <div class="vtrk"><i style="width:${cards.length ? Math.round(known / cards.length * 100) : 0}%"></i></div>
    <small class="hint">${known} von ${cards.length} Karten sicher (zweimal hintereinander gewusst)</small></div>
    <div class="card">${vcur ? `<div class="top"><span class="badge">${esc(vcur.g)}</span></div>
      <div class="vcard"><div class="vf">${esc(vcur.front)}</div>
      ${vflip ? `<div class="vb">${esc(vcur.back)}</div>${vcur.why ? `<div class="vw">${esc(vcur.why)}</div>` : ""}` : ""}</div>
      <div class="lrow">${vflip ? `<button class="btn" id="vYes" type="button">Wusste ich</button><button class="btn secondary" id="vNo" type="button">Nochmal</button>` : `<button class="btn" id="vFlip" type="button">Umdrehen</button><button class="btn secondary" id="vSkip" type="button">Überspringen</button>`}</div>`
      : `<p class="hint">Wähle oben mindestens eine Gruppe aus.</p>`}</div>
    <div class="card"><button class="link" id="vReset" type="button">Fortschritt in den Karten zurücksetzen</button></div>`;
  vokS.querySelectorAll("[data-g]").forEach(b => b.onclick = () => {
    const i = +b.dataset.g, a = vk.sel.includes(i) ? vk.sel.filter(x => x !== i) : vk.sel.concat(i);
    if(!a.length) return; vk.sel = a; save("vok_v1", vk); vcur = null; renderVok();
  });
  const on = (id, fn) => { const e = $(id); if(e) e.onclick = fn; };
  on("vFlip", () => { vflip = true; renderVok(); });
  on("vSkip", () => { vNext(cards); renderVok(); });
  on("vYes", () => { vk.b[vcur.id] = Math.min(3, (vk.b[vcur.id] || 0) + 1); save("vok_v1", vk); vNext(cards); renderVok(); });
  on("vNo", () => { vk.b[vcur.id] = 0; save("vok_v1", vk); vNext(cards); renderVok(); });
  arm($("vReset"), "Wirklich alles zurücksetzen?", () => { vk.b = {}; save("vok_v1", vk); vcur = null; renderVok(); });
}

/* ================= MODELLIEREN ================= */
const TASKS = [
  {id: "kueche", t: "Küche", lv: "Anfänger",
   text: "Eine Küche hat einen Ofen und eine Schüssel. Der Ofen hat eine Temperatur, ist ein- oder ausgeschaltet und kann heizen. In der Schüssel ist ein Inhalt.",
   cls: [["kueche", "Küche", 0, 0.5], ["ofen", "Ofen", 1, 0], ["schuessel", "Schüssel", 1, 1]],
   items: [["temperatur : int", "ofen"], ["istEingeschaltet : boolean", "ofen"], ["heizen()", "ofen"], ["inhalt : String", "schuessel"]],
   decoys: [["grad : String", "„Grad“ ist nur die Einheit der Temperatur, keine eigene Eigenschaft."], ["kochen()", "Von „kochen“ steht nichts im Text."]],
   rel: [["kueche", "ofen", "a", "1", "1"], ["kueche", "schuessel", "a", "1", "1"]]},
  {id: "kunde", t: "Kunde und Bestellung", lv: "Anfänger",
   text: "Ein Kunde hat einen Namen und eine E-Mail-Adresse und kann bestellen. Ein Kunde hat genau eine Adresse mit Straße und Ort. Ein Kunde gibt viele Bestellungen auf. Jede Bestellung hat ein Datum und eine Summe.",
   cls: [["adresse", "Adresse", 0, 0], ["kunde", "Kunde", 1, 0], ["bestellung", "Bestellung", 2, 0]],
   items: [["name : String", "kunde"], ["email : String", "kunde"], ["bestellen()", "kunde"], ["strasse : String", "adresse"], ["ort : String", "adresse"], ["datum : String", "bestellung"], ["summe : double", "bestellung"]],
   decoys: [["kundenAdresse : String", "Die Adresse hat selbst mehrere Eigenschaften (Straße, Ort), deshalb ist sie eine eigene Klasse."], ["bezahlen()", "Von „bezahlen“ steht nichts im Text."]],
   rel: [["kunde", "adresse", "a", "1", "1"], ["kunde", "bestellung", "a", "1", "*"]]},
  {id: "tier", t: "Tiere (Vererbung)", lv: "Anfänger",
   text: "Hunde und Katzen sind Tiere. Jedes Tier hat einen Namen und kann fressen. Ein Hund hat eine Rasse und kann bellen. Eine Katze hat eine Fellfarbe und kann miauen.",
   cls: [["tier", "Tier", 1, 0], ["hund", "Hund", 0, 1], ["katze", "Katze", 2, 1]],
   items: [["name : String", "tier"], ["fressen()", "tier"], ["rasse : String", "hund"], ["bellen()", "hund"], ["fellfarbe : String", "katze"], ["miauen()", "katze"]],
   decoys: [["tierart : String", "Dass ein Hund ein Tier ist, zeigt schon die Vererbung. Dafür braucht es kein Attribut."]],
   rel: [["hund", "tier", "e"], ["katze", "tier", "e"]]},
  {id: "server", t: "Server und Dienste", lv: "Anfänger",
   text: "Ein Server hat einen Hostnamen und eine IP-Adresse und kann gestartet und gestoppt werden. Auf einem Server laufen viele Dienste. Ein Dienst hat einen Namen und einen Port und kann aktiviert werden.",
   cls: [["server", "Server", 0, 0], ["dienst", "Dienst", 1, 0]],
   items: [["hostname : String", "server"], ["ipAdresse : String", "server"], ["starten()", "server"], ["stoppen()", "server"], ["name : String", "dienst"], ["port : int", "dienst"], ["aktivieren()", "dienst"]],
   decoys: [["betriebssystem : String", "Vom Betriebssystem steht nichts im Text."]],
   rel: [["server", "dienst", "a", "1", "*"]]},
  {id: "schule", t: "Lehrer, Kurse, Teilnehmer", lv: "Fortgeschritten",
   text: "Ein Lehrer hat einen Namen und ein Fach und kann unterrichten. Ein Lehrer unterrichtet viele Kurse, jeder Kurs hat genau einen Lehrer. Ein Kurs hat einen Titel. Ein Teilnehmer hat einen Namen und kann sich anmelden. Ein Teilnehmer besucht viele Kurse, und ein Kurs hat viele Teilnehmer.",
   cls: [["lehrer", "Lehrer", 0, 0], ["kurs", "Kurs", 1, 0], ["teilnehmer", "Teilnehmer", 2, 0]],
   items: [["name : String", "lehrer"], ["fach : String", "lehrer"], ["unterrichten()", "lehrer"], ["titel : String", "kurs"], ["name : String", "teilnehmer"], ["anmelden()", "teilnehmer"]],
   decoys: [["note : int", "Von Noten steht nichts im Text."]],
   rel: [["lehrer", "kurs", "a", "1", "*"], ["teilnehmer", "kurs", "a", "*", "*"]]},
  {id: "medien", t: "Medien und Mitglieder", lv: "Fortgeschritten",
   text: "Jedes Medium hat einen Titel und kann ausgeliehen werden. Ein Buch ist ein Medium und hat einen Autor. Eine DVD ist ein Medium und hat eine Laufzeit. Ein Mitglied hat einen Namen und leiht viele Medien aus.",
   cls: [["medium", "Medium", 1, 0], ["mitglied", "Mitglied", 2, 0], ["buch", "Buch", 0, 1], ["dvd", "DVD", 1, 1]],
   items: [["titel : String", "medium"], ["ausleihen()", "medium"], ["autor : String", "buch"], ["laufzeit : int", "dvd"], ["name : String", "mitglied"]],
   decoys: [["buchTitel : String", "Den Titel haben Buch und DVD von Medium geerbt. Er steht nur in der Oberklasse."], ["isbn : String", "Von einer ISBN steht nichts im Text."]],
   rel: [["buch", "medium", "e"], ["dvd", "medium", "e"], ["mitglied", "medium", "a", "1", "*"]]}
];
const mdone = () => load("mod_v1", {best: {}});
let M = null;
const cname = (T, id) => (T.cls.find(c => c[0] === id) || [0, id])[1];
function mStart(i){
  const T = TASKS[i];
  const chips = T.items.map((x, k) => ({id: "i" + k, t: x[0], home: x[1]})).concat(T.decoys.map((x, k) => ({id: "d" + k, t: x[0], home: null, why: x[1]})));
  M = {i, chips, order: shuffle(chips.map(c => c.id)), place: {}, sel: null, rels: [], res: null};
  renderMod();
}
function relOk(T, u){
  const L = T.rel;
  for(let k = 0; k < L.length; k++){
    const e = L[k];
    if(e[2] === "e" && u.k === "e" && u.a === e[0] && u.b === e[1]) return k;
    if(e[2] === "a" && u.k === "a"){
      if(u.a === e[0] && u.b === e[1] && u.ma === e[3] && u.mb === e[4]) return k;
      if(u.a === e[1] && u.b === e[0] && u.ma === e[4] && u.mb === e[3]) return k;
    }
  }
  return -1;
}
function mCheck(){
  const T = TASKS[M.i], r = {chips: {}, rels: [], missing: [], pts: 0, tot: 0};
  const exp = {}; T.items.forEach(x => { const k = x[0] + "|" + x[1]; exp[k] = (exp[k] || 0) + 1; });
  M.chips.forEach(c => { r.tot++; if(c.home || !M.place[c.id]) return; r.chips[c.id] = "bad"; });
  M.chips.forEach(c => {
    const p = M.place[c.id] || null;
    if(!c.home){ if(!p){ r.chips[c.id] = "ok"; r.pts++; } return; }
    const k = c.t + "|" + p;
    if(p && exp[k] > 0){ exp[k]--; r.chips[c.id] = "ok"; r.pts++; } else r.chips[c.id] = "bad";
  });
  const used = new Set(); let wrong = 0;
  M.rels.forEach(u => { const k = u.a && u.b && u.a !== u.b ? relOk(T, u) : -1; if(k >= 0 && !used.has(k)){ used.add(k); r.rels.push("ok"); } else { r.rels.push("bad"); wrong++; } });
  r.tot += T.rel.length; r.pts += used.size;
  T.rel.forEach((e, k) => { if(!used.has(k)) r.missing.push(e); });
  r.pct = Math.max(0, Math.round((r.pts - wrong) / r.tot * 100));
  M.res = r;
  const d = mdone(); d.best[T.id] = Math.max(d.best[T.id] || 0, r.pct); save("mod_v1", d);
  renderMod();
}
function relText(T, e){
  if(e[2] === "e") return `${cname(T, e[0])} erbt von ${cname(T, e[1])}`;
  return `${cname(T, e[0])} (${e[3]}) — (${e[4]}) ${cname(T, e[1])}`;
}
function diagram(T){
  const sign = (c, home) => T.items.filter(x => x[1] === home).map(x => /\(\)/.test(x[0]) ? ["m", "+ " + x[0]] : ["a", "- " + x[0]]);
  const B = {};
  T.cls.forEach(c => {
    const rows = sign(c, c[0]), at = rows.filter(r => r[0] === "a").map(r => r[1]), me = rows.filter(r => r[0] === "m").map(r => r[1]);
    const w = Math.max(120, c[1].length * 9 + 24, ...at.concat(me).map(s => s.length * 7.4 + 20));
    const h = 28 + Math.max(1, at.length) * 20 + 8 + (me.length ? me.length * 20 + 8 : 14);
    B[c[0]] = {n: c[1], at, me, w, h, col: c[2], row: c[3]};
  });
  const maxW = Math.max(...Object.values(B).map(b => b.w)), maxH = Math.max(...Object.values(B).map(b => b.h));
  const gx = maxW + 70, gy = maxH + 56;
  let W = 0, H = 0;
  Object.values(B).forEach(b => { b.x = 16 + b.col * gx + (maxW - b.w) / 2; b.y = 16 + b.row * gy + (maxH - b.h) / 2; W = Math.max(W, b.x + b.w + 16); H = Math.max(H, b.y + b.h + 16); });
  const ctr = b => [b.x + b.w / 2, b.y + b.h / 2];
  const edge = (b, tx, ty) => { const [cx, cy] = ctr(b), dx = tx - cx, dy = ty - cy; const s = Math.min(dx ? b.w / 2 / Math.abs(dx) : 1e9, dy ? b.h / 2 / Math.abs(dy) : 1e9); return [cx + dx * s, cy + dy * s]; };
  let s = `<svg class="msvg" viewBox="0 0 ${Math.round(W)} ${Math.round(H)}" role="img" aria-label="Musterlösung als Klassendiagramm" font-family="inherit" font-size="13">`;
  T.rel.forEach(e => {
    const A = B[e[0]], Z = B[e[1]], [ax, ay] = ctr(A), [zx, zy] = ctr(Z);
    const p = edge(A, zx, zy), q = edge(Z, ax, ay), dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
    if(e[2] === "e"){
      const bx = q[0] - ux * 16, by = q[1] - uy * 16;
      s += `<line x1="${p[0]}" y1="${p[1]}" x2="${bx}" y2="${by}" stroke="currentColor" stroke-width="1.5"/><polygon points="${q[0]},${q[1]} ${bx + nx * 9},${by + ny * 9} ${bx - nx * 9},${by - ny * 9}" fill="var(--card)" stroke="currentColor" stroke-width="1.5"/>`;
    } else {
      s += `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="currentColor" stroke-width="1.5"/>`;
      const lab = (pt, sg, m) => `<text x="${pt[0] + sg * ux * 16 + nx * 11}" y="${pt[1] + sg * uy * 16 + ny * 11 + 4}" text-anchor="middle" fill="currentColor">${esc(m)}</text>`;
      s += lab(p, 1, e[3]) + lab(q, -1, e[4]);
    }
  });
  Object.values(B).forEach(b => {
    s += `<rect x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="var(--card)" stroke="currentColor" stroke-width="1.5"/><text x="${b.x + b.w / 2}" y="${b.y + 15}" text-anchor="middle" font-weight="700" dominant-baseline="central" fill="currentColor">${esc(b.n)}</text>`;
    let y = b.y + 28; s += `<line x1="${b.x}" y1="${y}" x2="${b.x + b.w}" y2="${y}" stroke="currentColor" stroke-width="1.5"/>`;
    b.at.forEach((a, k) => s += `<text x="${b.x + 8}" y="${y + 14 + k * 20}" dominant-baseline="central" fill="currentColor">${esc(a)}</text>`);
    y += Math.max(1, b.at.length) * 20 + 8; s += `<line x1="${b.x}" y1="${y}" x2="${b.x + b.w}" y2="${y}" stroke="currentColor" stroke-width="1.5"/>`;
    b.me.forEach((a, k) => s += `<text x="${b.x + 8}" y="${y + 14 + k * 20}" dominant-baseline="central" fill="currentColor">${esc(a)}</text>`);
  });
  return s + "</svg>";
}
function renderMod(){
  if(!M){
    const d = mdone();
    modS.innerHTML = `<div class="card"><h2>Modellieren</h2>
      <p class="hint">Du bekommst einen Text und lauter Bausteine. Du ordnest die Attribute und Methoden den richtigen Klassen zu und legst fest, wie die Klassen zusammenhängen. Am Ende siehst du die Musterlösung als Diagramm.</p></div>` +
      TASKS.map((T, i) => `<div class="card"><div class="top"><b>${esc(T.t)}</b><span class="badge">${T.lv}</span></div>
        <p class="hint" style="margin:6px 0">${d.best[T.id] !== undefined ? "Bestes Ergebnis: " + d.best[T.id] + " %" : "Noch nicht gemacht"}</p>
        <button class="btn small" data-i="${i}" type="button">${d.best[T.id] !== undefined ? "Nochmal" : "Starten"}</button></div>`).join("");
    modS.querySelectorAll("[data-i]").forEach(b => b.onclick = () => mStart(+b.dataset.i));
    return;
  }
  const T = TASKS[M.i], R = M.res, locked = !!R;
  const chip = c => `<button type="button" class="mchip${M.sel === c.id ? " sel" : ""}${R ? " " + R.chips[c.id] : ""}" data-c="${c.id}">${esc(c.t)}</button>`;
  const pool = M.order.map(id => M.chips.find(c => c.id === id)).filter(c => !M.place[c.id]);
  const opt = (v, sel) => T.cls.map(c => `<option value="${c[0]}"${c[0] === sel ? " selected" : ""}>${esc(c[1])}</option>`).join("");
  const mul = sel => ["1", "*"].map(x => `<option value="${x}"${x === sel ? " selected" : ""}>${x}</option>`).join("");
  modS.innerHTML = `<div class="card"><div class="top"><b>${esc(T.t)}</b><button class="link" id="mBack" type="button">Alle Aufgaben</button></div>
      <div class="mtext">${esc(T.text)}</div></div>
    <div class="card"><h2>1. Bausteine zuordnen</h2>
      <p class="hint">Tippe einen Baustein an und dann die Klasse, in die er gehört. Tippst du einen eingeordneten Baustein an, geht er zurück. Nicht alles passt zu einer Klasse.</p>
      ${T.cls.map(c => `<div class="mbox${M.sel && !locked ? " armed" : ""}" data-b="${c[0]}"><h3>${esc(c[1])}</h3><div class="mbody">${M.chips.filter(x => M.place[x.id] === c[0]).map(chip).join("") || "<small>leer</small>"}</div></div>`).join("")}
      <h3 style="margin:14px 0 4px">Bausteine</h3><div>${pool.map(chip).join("") || "<small class=\"hint\">Alle Bausteine sind eingeordnet.</small>"}</div></div>
    <div class="card"><h2>2. Beziehungen</h2>
      <p class="hint">Welche Klassen hängen wie zusammen? Bei „Linie“ gibst du an, wie viele es sind (1 oder *). Bei „erbt von“ erbt die linke Klasse von der rechten.</p>
      ${M.rels.map((u, k) => `<div class="mrel ${R ? R.rels[k] : ""}" data-r="${k}">
        <select data-f="a">${opt(0, u.a)}</select>
        <select data-f="k"><option value="a"${u.k === "a" ? " selected" : ""}>Linie</option><option value="e"${u.k === "e" ? " selected" : ""}>erbt von</option></select>
        <select data-f="b">${opt(0, u.b)}</select>
        ${u.k === "a" ? `<span>Anzahl links</span><select data-f="ma">${mul(u.ma)}</select><span>rechts</span><select data-f="mb">${mul(u.mb)}</select>` : ""}
        ${locked ? "" : `<button class="link" data-x="${k}" type="button" aria-label="Beziehung entfernen">entfernen</button>`}</div>`).join("") || "<p class=\"hint\">Noch keine Beziehung eingetragen.</p>"}
      ${locked ? "" : `<div class="lrow"><button class="btn secondary small" id="mAdd" type="button">+ Beziehung hinzufügen</button></div>`}</div>
    ${locked ? `<div class="card"><h2>Ergebnis: ${R.pct} %</h2>
      ${M.chips.filter(c => R.chips[c.id] === "bad").map(c => `<div class="mfb bad"><b>${esc(c.t)}</b>: ${c.home ? "gehört in die Klasse " + esc(cname(T, c.home)) + (M.place[c.id] ? ", nicht in " + esc(cname(T, M.place[c.id])) + "." : ", liegt aber noch bei den Bausteinen.") : esc(c.why)}</div>`).join("")}
      ${R.rels.some(x => x === "bad") ? `<div class="mfb bad">Falsche Beziehung: ${M.rels.map((u, k) => R.rels[k] === "bad" ? `${esc(cname(T, u.a))} ${u.k === "e" ? "erbt von" : "(" + u.ma + ") — (" + u.mb + ")"} ${esc(cname(T, u.b))}` : "").filter(Boolean).join("; ")}</div>` : ""}
      ${R.missing.length ? `<div class="mfb bad">Das fehlt noch: ${R.missing.map(e => esc(relText(T, e))).join("; ")}.</div>` : ""}
      ${R.pct === 100 ? `<div class="mfb ok"><b>Alles richtig!</b></div>` : ""}
      <h3 style="margin:12px 0 0">Musterlösung</h3>${diagram(T)}
      <div class="lrow"><button class="btn" id="mAgain" type="button">Nochmal versuchen</button><button class="btn secondary" id="mAll" type="button">Nächste Aufgabe wählen</button></div></div>`
      : `<div class="card"><div class="lrow" style="margin-top:0"><button class="btn" id="mCheck" type="button">Prüfen</button></div></div>`}`;
  const on = (id, fn) => { const e = $(id); if(e) e.onclick = fn; };
  on("mBack", () => { M = null; renderMod(); }); on("mAll", () => { M = null; renderMod(); });
  on("mAgain", () => mStart(M.i)); on("mCheck", mCheck);
  on("mAdd", () => { const c = T.cls; M.rels.push({a: c[0][0], b: c[Math.min(1, c.length - 1)][0], k: "a", ma: "1", mb: "1"}); renderMod(); });
  if(locked) return;
  modS.querySelectorAll("[data-c]").forEach(b => b.onclick = e => { e.stopPropagation(); const id = b.dataset.c; if(M.sel && M.sel !== id && M.place[id]){ M.place[M.sel] = M.place[id]; M.sel = null; } else if(M.place[id]){ delete M.place[id]; M.sel = null; } else M.sel = M.sel === id ? null : id; renderMod(); });
  modS.querySelectorAll("[data-b]").forEach(b => b.onclick = () => { if(!M.sel) return; M.place[M.sel] = b.dataset.b; M.sel = null; renderMod(); });
  modS.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { M.rels.splice(+b.dataset.x, 1); renderMod(); });
  modS.querySelectorAll(".mrel select").forEach(s => s.onchange = () => { M.rels[+s.closest(".mrel").dataset.r][s.dataset.f] = s.value; renderMod(); });
}


/* Üben fasst Fragen, Rechnen, Vokabeln und Modellieren zusammen */
const SUB = [["practice", "Fragen"], ["calc", "Rechnen"], ["vok", "Vokabeln"], ["mod", "Modellieren"], ["aufg", "Aufgaben"]];
const subnav = document.createElement("div"); subnav.className = "subnav hidden"; subnav.id = "subnav";
subnav.innerHTML = SUB.map(([k, n]) => `<button type="button" class="lchip" data-s="${k}" aria-pressed="false">${n}</button>`).join("");
nav.after(subnav);
subnav.querySelectorAll("[data-s]").forEach(b => b.onclick = () => setTab(b.dataset.s));
subnav.classList.remove("hidden"); subnav.querySelector('[data-s="practice"]').setAttribute("aria-pressed", "true");
const _setTab = window.setTab;
window.setTab = function(t){
  _setTab(t);
  const sub = SUB.some(x => x[0] === t);
  subnav.classList.toggle("hidden", !sub);
  subnav.querySelectorAll("[data-s]").forEach(b => b.setAttribute("aria-pressed", b.dataset.s === t));
  if(sub) nav.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b.dataset.tab === "practice"));
};
window.__lab = {TASKS, M: () => M};
window.TabHooks = Object.assign(window.TabHooks || {}, {vok: renderVok, mod: renderMod});
})();
