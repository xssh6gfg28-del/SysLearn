/* Vokabeln: Tipp-Training (Begriff sehen, Bedeutung tippen, und umgekehrt) */
(function(){
// [Gruppe, Begriff, [weitere gültige Schreibweisen des Begriffs], [gültige Bedeutungen, die erste wird angezeigt], Beschreibung für die Richtung Bedeutung -> Begriff]
const V = [
["Java Datentypen","String",["string"],["Text", "Zeichenkette"],"Datentyp für Text, z. B. \"Hallo\" (in Java mit großem S, eigentlich eine Klasse)"],
["Java Datentypen","int",["integer"],["ganze Zahl", "Ganzzahl"],"Datentyp für ganze Zahlen"],
["Java Datentypen","long",[],["große ganze Zahl", "ganze Zahl", "Ganzzahl"],"Datentyp für sehr große ganze Zahlen"],
["Java Datentypen","double",[],["Kommazahl", "Dezimalzahl", "Gleitkommazahl"],"Datentyp für Kommazahlen mit hoher Genauigkeit"],
["Java Datentypen","float",[],["Kommazahl", "Dezimalzahl", "Gleitkommazahl"],"Datentyp für Kommazahlen mit geringerer Genauigkeit"],
["Java Datentypen","boolean",["bool"],["Wahrheitswert", "wahr oder falsch", "true oder false"],"Datentyp, der nur wahr oder falsch kennt"],
["Java Datentypen","char",["character"],["einzelnes Zeichen", "Zeichen", "ein Buchstabe"],"Datentyp für genau ein Zeichen, z. B. 'a'"],
["Java Datentypen","void",[],["kein Rückgabewert", "nichts", "keine Rückgabe"],"Rückgabetyp einer Methode, die nichts zurückgibt"],
["Java Datentypen","int[]",["Array", "array", "feld"],["Liste fester Größe", "Feld", "Reihung"],"Feste Reihe gleichartiger Werte, auf die man über einen Index zugreift"],
["Java Datentypen","ArrayList",["Liste"],["Liste mit wechselnder Größe", "veränderbare Liste", "dynamische Liste"],"Liste, die wachsen und schrumpfen kann (anders als ein Array)"],
["Java Aufbau","class",[],["Klasse anlegen", "Klasse definieren", "Bauplan"],"Schlüsselwort, mit dem eine neue Klasse beginnt"],
["Java Aufbau","static",["statisch"],["gehört zur Klasse", "gehört nicht zu einem Objekt", "ohne Objekt nutzbar"],"Gehört zur Klasse selbst und nicht zu einem einzelnen Objekt"],
["Java Aufbau","final",[],["unveränderbar", "Konstante", "nicht änderbar"],"Schlüsselwort: Wert oder Variable darf nach dem Festlegen nicht mehr geändert werden"],
["Java Aufbau","new",[],["erzeugt ein Objekt", "Objekt erzeugen", "Objekt anlegen"],"Schlüsselwort, das ein neues Objekt erzeugt (ruft den Konstruktor auf)"],
["Java Aufbau","this",[],["das aktuelle Objekt", "dieses Objekt", "das eigene Objekt"],"Verweist auf das Objekt, in dem man gerade ist"],
["Java Aufbau","null",[],["kein Objekt", "nichts", "kein Wert"],"Verweis, der auf kein Objekt zeigt"],
["Java Aufbau","main",["main-Methode", "Startmethode"],["Startpunkt des Programms", "Einstiegspunkt", "hier startet das Programm"],"Die Methode, mit der jedes Java-Programm startet"],
["Java Aufbau","System.out.println",["println", "System.out.print"],["gibt Text aus", "Ausgabe", "auf der Konsole ausgeben"],"Gibt etwas auf der Konsole aus und springt in die nächste Zeile"],
["Java Aufbau","Scanner",[],["liest Eingaben", "Eingabe lesen", "Tastatureingabe"],"Klasse zum Einlesen von Eingaben, z. B. von der Tastatur"],
["Java Aufbau","import",[],["Klasse einbinden", "einbinden", "fremde Klasse nutzen"],"Holt eine Klasse aus einem Paket in den eigenen Code"],
["Java Aufbau","package",["Paket"],["Paket", "Ordner für Klassen", "Klassen gruppieren"],"Fasst zusammengehörige Klassen in einem Paket (Ordner) zusammen"],
["Java Aufbau","extends",[],["erbt von", "Vererbung", "beerbt"],"Eine Klasse übernimmt alles von einer anderen Klasse"],
["Java Aufbau","implements",[],["setzt Schnittstelle um", "implementiert", "Schnittstelle umsetzen"],"Eine Klasse setzt eine Schnittstelle (interface) um"],
["Java Aufbau","return",[],["gibt Wert zurück", "zurückgeben", "Wert liefern"],"Beendet die Methode und gibt einen Wert an den Aufrufer zurück"],
["Java Aufbau","equals",[".equals", "equals()"],["Texte vergleichen", "Inhalt vergleichen", "vergleicht Inhalt"],"Methode, die den Inhalt zweier Objekte (z. B. Texte) vergleicht, statt =="],
["Java Ablauf","if",["wenn"],["wenn Bedingung zutrifft", "Bedingung prüfen", "Verzweigung"],"Führt den Block nur aus, wenn die Bedingung wahr ist"],
["Java Ablauf","else",["sonst"],["sonst", "andernfalls", "sonst-Zweig"],"Läuft, wenn die Bedingung vom if nicht zutrifft"],
["Java Ablauf","else if",[],["weitere Bedingung", "sonst wenn", "zweite Bedingung"],"Prüft eine weitere Bedingung, falls die erste nicht zutraf"],
["Java Ablauf","switch",[],["Mehrfachauswahl", "viele Fälle", "Fallunterscheidung"],"Wählt je nach Wert einen von mehreren Fällen"],
["Java Ablauf","case",[],["ein Fall im switch", "Fall", "einzelner Fall"],"Ein einzelner Fall innerhalb eines switch"],
["Java Ablauf","break",[],["Schleife oder switch verlassen", "abbrechen", "beenden"],"Verlässt sofort die Schleife oder den switch"],
["Java Ablauf","continue",[],["nächster Durchlauf", "überspringen", "Rest überspringen"],"Springt zum nächsten Durchlauf der Schleife"],
["Java Ablauf","for",[],["Zählschleife", "Schleife mit Zähler", "feste Anzahl wiederholen"],"Schleife, die man meist eine bestimmte Anzahl oft wiederholt"],
["Java Ablauf","while",[],["Schleife mit Bedingung", "solange", "Schleife solange wahr"],"Schleife, die läuft, solange die Bedingung wahr ist"],
["Java Ablauf","do while",["do-while"],["läuft mindestens einmal", "mindestens einmal", "Schleife mit Prüfung am Ende"],"Schleife, die zuerst läuft und danach die Bedingung prüft"],
["Java Ablauf","try",[],["Fehler abfangen", "ausprobieren", "Code der einen Fehler auslösen kann"],"Block mit Code, der einen Fehler auslösen könnte"],
["Java Ablauf","catch",[],["fängt den Fehler", "Fehler behandeln", "Fehlerbehandlung"],"Block, der läuft, wenn im try ein Fehler auftritt"],
["Java Zeichen","( )",["runde Klammern", "runde Klammer", "Klammern", "Klammer"],["Parameter und Bedingung", "runde Klammern", "Methodenaufruf"],"Stehen hinter Methodennamen (z. B. println(...)) und um die Bedingung bei if und while"],
["Java Zeichen","{ }",["geschweifte Klammern", "geschweifte Klammer"],["Block", "Anweisungsblock", "Code-Block"],"Fassen Anweisungen zu einem Block zusammen: Klasse, Methode, if, Schleife"],
["Java Zeichen","[ ]",["eckige Klammern", "eckige Klammer"],["Array / Index", "Feld", "Position im Array"],"Stehen bei Arrays: int[] zahlen und zahlen[0] für die Position"],
["Java Zeichen","< >",["spitze Klammern", "spitze Klammer", "Generics"],["Typ in einer Liste", "Generics", "Typangabe"],"Nennen den Typ der Elemente, z. B. ArrayList<String>"],
["Java Zeichen",";",["Semikolon", "Strichpunkt"],["Ende einer Anweisung", "Anweisung beenden", "Zeilenende"],"Steht am Ende fast jeder Anweisung"],
["Java Zeichen","=",["Zuweisung"],["Wert zuweisen", "Zuweisung", "speichert Wert"],"Speichert den Wert von rechts in der Variablen links"],
["Java Zeichen","==",["ist gleich", "gleich"],["vergleicht auf gleich", "Vergleich", "ist gleich"],"Vergleicht zwei Werte auf Gleichheit (bei Texten stattdessen equals)"],
["Java Zeichen","\" \"",["Anführungszeichen", "Anführungsstriche"],["Text", "String", "Zeichenkette"],"Stehen um Text, z. B. \"Hallo\""],
["Java Zeichen","' '",["einfache Anführungszeichen", "Apostroph"],["einzelnes Zeichen", "char", "ein Zeichen"],"Stehen um genau ein Zeichen, z. B. 'a'"],
["Java Zeichen","//",["Kommentar", "zwei Schrägstriche"],["Kommentar", "wird ignoriert", "Zeile ist Kommentar"],"Alles dahinter in der Zeile ignoriert Java"],
["Java Zeichen","++",["inkrementieren"],["um 1 erhöhen", "plus eins", "hochzählen"],"Erhöht eine Variable um 1, z. B. i++"],
["Java Zeichen","&&",["und", "UND"],["logisches UND", "beide wahr", "und"],"Nur wahr, wenn beide Seiten wahr sind"],
["Java Zeichen","||",["oder", "ODER"],["logisches ODER", "mindestens eine wahr", "oder"],"Wahr, wenn mindestens eine Seite wahr ist"],
["Java Zeichen","!",["nicht", "Negation"],["nicht", "Verneinung", "kehrt um"],"Kehrt wahr und falsch um"],
["Java Zeichen","%",["Modulo", "Rest"],["Rest der Division", "Modulo", "Divisionsrest"],"Liefert den Rest einer Division, z. B. 7 % 2 = 1"],
["Objektorientierung","Klasse",["class"],["Bauplan","Vorlage"],"Bauplan, nach dem Objekte entstehen"],
["Objektorientierung","Objekt",["Instanz"],["Exemplar einer Klasse","Instanz","konkretes Exemplar"],"Konkretes Exemplar, das nach dem Bauplan einer Klasse entsteht"],
["Objektorientierung","Attribut",["Eigenschaft","Feld"],["Eigenschaft","Daten","Merkmal"],"Eigenschaft oder Datenfeld einer Klasse"],
["Objektorientierung","Methode",["Funktion"],["Verhalten","Fähigkeit","Funktion"],"Das, was ein Objekt tun kann"],
["Objektorientierung","Konstruktor",[],["erzeugt ein Objekt","Objekt erzeugen","Objekt anlegen"],"Spezielle Methode, die beim Anlegen eines Objekts läuft"],
["Objektorientierung","Vererbung",["extends"],["Übernahme von Eigenschaften","Eigenschaften übernehmen","erbt"],"Eine Klasse übernimmt Attribute und Methoden einer anderen"],
["Objektorientierung","public",["öffentlich"],["öffentlich","von überall sichtbar"],"Sichtbarkeit: von überall zugreifbar"],
["Objektorientierung","private",["privat"],["privat","nur in der Klasse sichtbar","nur innerhalb der Klasse"],"Sichtbarkeit: nur innerhalb der eigenen Klasse zugreifbar"],
["Objektorientierung","Schnittstelle",["interface"],["Vertrag","Methoden ohne Umsetzung"],"Legt fest, welche Methoden eine Klasse haben muss, ohne sie umzusetzen"],
["Klassendiagramm","Assoziation",[],["Beziehung","Verbindung","Linie zwischen Klassen"],"Einfache Beziehung zwischen zwei Klassen"],
["Klassendiagramm","Aggregation",[],["Teil-Ganzes-Beziehung","hat Teile","Raute"],"Beziehung, bei der ein Ganzes aus Teilen besteht (leere Raute)"],
["Klassendiagramm","Multiplizität",["Kardinalität"],["Anzahl","wie viele","Anzahlangabe"],"Zahl an der Linie, die angibt, wie viele Objekte beteiligt sind"],
["Klassendiagramm","Enumeration",["enum"],["feste Werteliste","Aufzählung","Auswahlliste"],"Typ mit festen, vorgegebenen Werten"],
["Klassendiagramm","Generalisierung",["Vererbung"],["Vererbung","Verallgemeinerung","erbt von"],"Pfeil mit leerem Dreieck zur Oberklasse"],
["SQL","SELECT",[],["Daten abfragen","abfragen","auslesen"],"SQL-Befehl, der Daten abfragt"],
["SQL","FROM",[],["Tabelle angeben","Tabelle","aus welcher Tabelle"],"Schlüsselwort, das die Tabelle nennt"],
["SQL","WHERE",[],["Zeilen filtern","filtern","Bedingung"],"Schlüsselwort, das einzelne Zeilen filtert"],
["SQL","ORDER BY",[],["sortieren","Sortierung"],"Schlüsselwort zum Sortieren des Ergebnisses"],
["SQL","GROUP BY",[],["gruppieren","Gruppierung","Gruppen bilden"],"Schlüsselwort, das Zeilen zu Gruppen zusammenfasst"],
["SQL","HAVING",[],["Gruppen filtern","Gruppen"],"Schlüsselwort, das Gruppen nach dem Gruppieren filtert"],
["SQL","JOIN",[],["Tabellen verknüpfen","verknüpfen","verbinden"],"Verknüpft zwei Tabellen über Schlüssel"],
["SQL","INSERT",["INSERT INTO"],["Datensatz einfügen","einfügen","hinzufügen"],"SQL-Befehl, der neue Datensätze einfügt"],
["SQL","UPDATE",[],["Datensätze ändern","ändern","aktualisieren"],"SQL-Befehl, der vorhandene Datensätze ändert"],
["SQL","DELETE",["DELETE FROM"],["Datensätze löschen","löschen"],"SQL-Befehl, der Datensätze löscht"],
["SQL","CREATE TABLE",[],["Tabelle anlegen","Tabelle erstellen","Tabelle erzeugen"],"SQL-Befehl, der eine neue Tabelle anlegt"],
["SQL","DROP TABLE",["DROP"],["Tabelle löschen","Tabelle entfernen"],"SQL-Befehl, der eine ganze Tabelle samt Struktur entfernt"],
["SQL","COUNT",[],["zählen","Anzahl"],"Aggregatfunktion, die Zeilen zählt"],
["SQL","SUM",[],["summieren","Summe","addieren"],"Aggregatfunktion, die Werte addiert"],
["SQL","AVG",[],["Durchschnitt","Mittelwert"],"Aggregatfunktion für den Durchschnitt"],
["SQL","DISTINCT",[],["Doppelte entfernen","ohne Doppelte","eindeutig"],"Schlüsselwort, das doppelte Zeilen im Ergebnis entfernt"],
["SQL","NULL",[],["kein Wert","unbekannt","nicht vorhanden"],"Steht für einen fehlenden oder unbekannten Wert"],
["SQL","Primärschlüssel",["PRIMARY KEY","Primaerschluessel"],["eindeutige Kennung","identifiziert eindeutig","eindeutig"],"Spalte, die jeden Datensatz einer Tabelle eindeutig kennzeichnet"],
["SQL","Fremdschlüssel",["FOREIGN KEY","Fremdschluessel"],["Verweis auf andere Tabelle","Verweis","Verbindung zu anderer Tabelle"],"Spalte, die auf den Primärschlüssel einer anderen Tabelle verweist"],
["Programmieren","Variable",[],["benannter Speicherplatz","Speicherplatz","Platzhalter für Werte"],"Benannter Speicherplatz für einen Wert"],
["Programmieren","Konstante",["const","final"],["unveränderbarer Wert","fester Wert","nicht änderbar"],"Wert, der sich nach der Festlegung nicht mehr ändert"],
["Programmieren","Schleife",["loop"],["Wiederholung","wiederholt Anweisungen","wiederholen"],"Wiederholt einen Programmteil mehrfach"],
["Programmieren","Bedingung",["if","Verzweigung","if-Anweisung"],["Verzweigung","wenn dann","Entscheidung"],"Führt Code nur aus, wenn etwas zutrifft"],
["Programmieren","Parameter",["Argument"],["Eingabewert","übergebener Wert","Wert für Methode"],"Wert, der einer Methode beim Aufruf übergeben wird"],
["Programmieren","Rückgabewert",["return","Rückgabe"],["Ergebnis einer Methode","Ergebnis","zurückgegebener Wert"],"Wert, den eine Methode an den Aufrufer zurückgibt"],
["Programmieren","Compiler",[],["übersetzt vorab","übersetzt den ganzen Code","Übersetzer"],"Übersetzt das ganze Programm vor der Ausführung in Maschinencode"],
["Programmieren","Interpreter",[],["führt Zeile für Zeile aus","führt zur Laufzeit aus","Zeile für Zeile"],"Führt das Programm zur Laufzeit Zeile für Zeile aus"],
["Programmieren","Syntaxfehler",[],["Schreibfehler im Code","Code nicht ausführbar","Regel verletzt"],"Fehler, bei dem der Code gegen die Sprachregeln verstößt und nicht startet"],
["Programmieren","Semantikfehler",["logischer Fehler","Logikfehler"],["falsches Ergebnis","läuft aber falsch","logischer Fehler"],"Fehler, bei dem das Programm läuft, aber ein falsches Ergebnis liefert"]
];
const GR = [...new Set(V.map(v => v[0]))];
const norm = s => String(s).toLowerCase().replace(/ä/g,"ae").replace(/ö/g,"oe").replace(/ü/g,"ue").replace(/ß/g,"ss").replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
function lev(a, b){ const m = a.length, n = b.length; if(!m) return n; if(!n) return m; let p = Array.from({length: n + 1}, (_, j) => j); for(let i = 1; i <= m; i++){ const c = [i]; for(let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j-1] + 1, p[j-1] + (a[i-1] === b[j-1] ? 0 : 1)); p = c; } return p[n]; }
function ok(ans, list, strict){
  const a = norm(ans);
  if(!a){ const r = x => String(x).replace(/\s+/g,""); const ra = r(ans); return !!ra && list.some(x => r(x) === ra); }
  return list.some(x => { const t = norm(x); if(a === t) return true; if(strict) return false; if(t.length >= 5 && lev(a, t) <= (t.length >= 9 ? 2 : 1)) return true; return t.length >= 5 && a.includes(t); });
}
const css = `
.vtmode{display:flex;gap:8px;margin-bottom:12px}
.vtq{font-size:1.25rem;font-weight:700;line-height:1.35;margin:6px 0 12px}
.vtin{width:100%;box-sizing:border-box;font:inherit;font-size:1.05rem;padding:12px;border:2px solid var(--line);border-radius:12px;background:var(--card);color:var(--text)}
.vtin:focus{outline:none;border-color:var(--accent)}
.vtfb{border-radius:12px;padding:10px 12px;margin:10px 0;line-height:1.5}
.vtfb.ok{background:var(--ok-bg)}.vtfb.bad{background:var(--accent-weak)}
`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
const S = $("vok");
let vt = load("vt_v1", {b: {}, sel: GR.slice(), dir: "bd"}), cur = null, res = null;
if(!vt.known) vt.known = ["Datentypen","Objektorientierung","Klassendiagramm","SQL","Programmieren"];
GR.forEach(g => { if(!vt.known.includes(g)){ vt.known.push(g); if(vt.sel && vt.sel.length && !vt.sel.includes(g)) vt.sel.push(g); } });
if(vt.sel) vt.sel = vt.sel.filter(g => GR.includes(g));
if(!vt.b) vt.b = {}; if(!vt.sel || !vt.sel.length) vt.sel = GR.slice(); if(!vt.dir) vt.dir = "bd";
let mode = load("vt_mode", "tippen");
const sv = () => save("vt_v1", vt);
const cards = () => V.filter(v => vt.sel.includes(v[0]));
function next(){
  const all = cards(); if(!all.length){ cur = null; return; }
  const W = [10, 5, 2, 1];
  const pool = all.filter(v => !cur || v[1] !== cur[1] || all.length === 1);
  const tot = pool.reduce((a, v) => a + W[Math.min(3, vt.b[v[1]] || 0)], 0);
  let x = Math.random() * tot;
  for(const v of pool){ x -= W[Math.min(3, vt.b[v[1]] || 0)]; if(x <= 0){ cur = v; res = null; return; } }
  cur = pool[0]; res = null;
}
function bar(){ return `<div class="vtmode"><button type="button" class="lchip" data-m="tippen" aria-pressed="${mode === "tippen"}">Tippen</button><button type="button" class="lchip" data-m="karten" aria-pressed="${mode === "karten"}">Karteikarten</button></div>`; }
function render(){
  if(mode !== "tippen"){ origRender(); S.insertAdjacentHTML("afterbegin", bar()); bindBar(); return; }
  const all = cards();
  if(!cur || !all.includes(cur)) next();
  const known = all.filter(v => (vt.b[v[1]] || 0) >= 2).length;
  const bd = vt.dir === "bd";
  S.innerHTML = bar() + `<div class="card"><h2>Vokabeln tippen</h2>
    <p class="hint">Du siehst ${bd ? "den Begriff und tippst die Bedeutung" : "die Beschreibung und tippst den Begriff"}. Kleine Tippfehler sind okay.</p>
    <div class="lrow">${GR.map(g => `<button type="button" class="lchip" data-g="${esc(g)}" aria-pressed="${vt.sel.includes(g)}">${esc(g)}</button>`).join("")}</div>
    <div class="lrow"><button type="button" class="lchip" data-d="bd" aria-pressed="${bd}">Begriff → Bedeutung</button><button type="button" class="lchip" data-d="db" aria-pressed="${!bd}">Beschreibung → Begriff</button></div>
    <div class="vtrk"><i style="width:${all.length ? Math.round(known / all.length * 100) : 0}%"></i></div>
    <small class="hint">${known} von ${all.length} sicher (zweimal hintereinander gewusst)</small></div>
    <div class="card">${cur ? `<span class="badge">${esc(cur[0])}</span>
      <div class="vtq">${esc(bd ? cur[1] : cur[4])}</div>
      ${res ? `<div class="vtfb ${res.ok ? "ok" : "bad"}"><b>${res.ok ? "Richtig." : "Nicht ganz."}</b> ${bd ? "Gemeint ist: " + esc(cur[3][0]) + (cur[3][1] ? " (auch: " + esc(cur[3].slice(1, 3).join(", ")) + ")" : "") : "Gesucht war: " + esc(cur[1])}</div>
        <div class="lrow"><button class="btn" id="vtNext" type="button">Weiter</button>${res.ok ? "" : `<button class="btn secondary" id="vtOk" type="button">Zählt als richtig</button>`}</div>`
      : `<input id="vtIn" class="vtin" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="${bd ? "Bedeutung tippen" : "Begriff tippen"}">
        <div class="lrow"><button class="btn" id="vtGo" type="button">Prüfen</button><button class="btn secondary" id="vtSkip" type="button">Ich weiß es nicht</button></div>`}` : `<p class="hint">Wähle oben mindestens eine Gruppe aus.</p>`}</div>
    <div class="card"><button class="link" id="vtReset" type="button">Fortschritt im Tippen zurücksetzen</button></div>`;
  bindBar();
  S.querySelectorAll("[data-g]").forEach(b => b.onclick = () => { const g = b.dataset.g, a = vt.sel.includes(g) ? vt.sel.filter(x => x !== g) : vt.sel.concat(g); if(!a.length) return; vt.sel = a; sv(); cur = null; render(); });
  S.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { vt.dir = b.dataset.d; sv(); res = null; render(); });
  const on = (id, fn) => { const e = $(id); if(e) e.onclick = fn; };
  const check = skip => {
    const inp = $("vtIn"), val = inp ? inp.value : "";
    if(!skip && !val.trim()){ inp.focus(); return; }
    const good = !skip && (bd ? ok(val, cur[3]) : ok(val, [cur[1]].concat(cur[2]), false));
    res = {ok: good}; vt.b[cur[1]] = good ? Math.min(3, (vt.b[cur[1]] || 0) + 1) : 0; sv(); render();
  };
  on("vtGo", () => check(false)); on("vtSkip", () => check(true));
  const inp = $("vtIn"); if(inp){ inp.onkeydown = e => { if(e.key === "Enter") check(false); }; setTimeout(() => inp.focus(), 0); }
  on("vtNext", () => { next(); render(); });
  on("vtOk", () => { vt.b[cur[1]] = Math.min(3, (vt.b[cur[1]] || 0) + 1); sv(); next(); render(); });
  arm($("vtReset"), "Wirklich zurücksetzen?", () => { vt.b = {}; sv(); cur = null; render(); });
}
function bindBar(){ S.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { mode = b.dataset.m; save("vt_mode", mode); render(); }); }
const hooks = window.TabHooks || {};
const origRender = hooks.vok || (() => {});
window.TabHooks = Object.assign(hooks, {vok: render});
window.VTIPP = {count: V.length, ok};
})();
