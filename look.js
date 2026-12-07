/* Ruhigeres, einheitliches Layout für Üben + einklappbare Fächer-Gruppen (v41) */
(function(){
const css = `
/* Fächer-Gruppen */
.hero .fgrp{margin:0 0 4px}
.hero .fach button.fgh{display:flex;align-items:center;gap:8px;width:100%;background:none;border:none;box-shadow:none;border-radius:12px;padding:8px 6px;font-size:.78rem;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--text);opacity:.85;text-align:left}
.hero .fach button.fgh .car{display:inline-block;transition:transform .2s;font-size:.9rem}
.hero .fgrp:not(.open) .car{transform:rotate(-90deg)}
.hero .fach button.fgh small{margin-left:auto;font-weight:700;text-transform:none;letter-spacing:0;font-size:.8rem;opacity:.9}
.hero .fitems{display:flex;flex-wrap:wrap;gap:6px;padding:2px 0 8px}
.hero .fach{gap:4px}
@media (min-width:900px){.hero .fitems{flex-direction:column;gap:8px}}

/* Üben: eine ruhige Spalte, nur "Heute dran" im Kasten */
section#practice{display:block;max-width:720px}
#practice>.card{background:none;box-shadow:none;border-radius:0;padding:0;margin:0 0 22px}
#practice .mrow,#practice .nutrow,#practice #standBox>h2,#practice #standBox>p.hint,#practice #newTestH{display:none}
#practice #coachArea{background:var(--card);box-shadow:var(--shadow);border-radius:var(--radius);padding:18px;margin-bottom:10px}
#practice .goal{margin:0 0 6px}
#practice .coach{background:none;padding:0;margin:12px 0 0;border-radius:0}
#practice .coach b{font-size:1rem}
#practice #standBox{margin:0 4px 6px}
#practice #standBox .stat{margin:0;gap:18px}
#practice #standBox .stat div{background:none;padding:0;min-width:0;display:flex;gap:6px;align-items:baseline;border-radius:0}
#practice #standBox .stat b{display:inline;font-size:1rem;font-weight:800}
#practice #standBox .stat span{font-size:.85rem}
#practice h3#themenH{font-size:1.15rem;font-weight:800;color:var(--text);margin:8px 0 4px;padding-bottom:8px;border-bottom:1px solid var(--line)}
#practice .tiles{grid-template-columns:1fr;gap:0;margin:0}
#practice .tile{display:grid;grid-template-columns:30px minmax(0,1fr) 22px;grid-template-areas:"i t c" "i n c";column-gap:12px;row-gap:2px;align-items:center;min-height:0;background:none!important;border:none;border-bottom:1px solid var(--line);border-radius:0;padding:12px 4px;box-shadow:none!important;opacity:1;filter:none}
#practice .tile .ti{grid-area:i;font-size:1.3rem;filter:none;width:30px;text-align:center}
#practice .tile .tt{grid-area:t;font-size:.95rem;overflow-wrap:normal;word-break:normal;hyphens:manual}
#practice .tile .tn{grid-area:n;font-size:.8rem;text-align:left}
#practice .tile[aria-pressed="false"]{opacity:.5}
#practice .tile[aria-pressed="true"]:after,#practice .tile[aria-pressed="false"]:after{content:"";position:static;grid-area:c;width:22px;height:22px;border-radius:50%;border:2px solid var(--line);background:none;display:block}
#practice .tile[aria-pressed="true"]:after{content:"✓";background:var(--accent);border-color:var(--accent);color:var(--on-accent);font-weight:800;font-size:.8rem;display:grid;place-items:center}
#practice .gh{margin:16px 0 0;font-size:.8rem;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}
#practice details#setBox{border-bottom:1px solid var(--line);margin:0 0 18px}
#practice #setBox>summary{list-style:none;cursor:pointer;padding:14px 4px;font-weight:700;display:flex;gap:8px;align-items:center}
#practice #setBox>summary::-webkit-details-marker{display:none}
#practice #setBox>summary::after{content:"▾";margin-left:auto;color:var(--muted);transition:transform .2s}
#practice #setBox:not([open])>summary::after{transform:rotate(-90deg)}
#practice #setBox>summary small{font-weight:500;color:var(--muted)}
#practice #setBox .setin{padding:0 4px 14px}
#practice #goRow{margin-top:6px!important}
#practice #go{width:100%;max-width:420px}
`;
const st=document.createElement("style"); st.textContent=css; document.head.appendChild(st);

function build(){
  const gr=$("goRow"); if(!gr||$("setBox")) return; const card2=gr.parentNode;
  const det=document.createElement("details"); det.id="setBox";
  det.innerHTML='<summary>Test-Einstellungen <small id="setSum"></small></summary><div class="setin"></div>';
  const box=det.querySelector(".setin");
  ["modeSeg","inlineRow","lvlRow","lvlHint"].forEach(id=>{ const e=$(id); if(e) box.appendChild(e); });
  const rs=$("resetSeen"); if(rs){ const p=document.createElement("p"); p.className="hint"; p.appendChild(rs); box.appendChild(p); }
  card2.insertBefore(det,$("goRow"));
}
function sum(){
  const s=$("setSum"); if(!s) return;
  const m=document.querySelector('input[name=mode]:checked'), sz=$("size");
  s.textContent="· "+(m&&m.value==="exam"?"Prüfung":"Lernen")+", "+(sz?sz.value:"")+" Fragen";
}
const _rp=renderPractice;
renderPractice=function(){ _rp.apply(this,arguments); build(); sum(); };
document.addEventListener("change",e=>{ if(e.target&&(e.target.name==="mode"||e.target.id==="size")) sum(); });
build(); if(typeof renderPractice==="function") renderPractice();
})();
