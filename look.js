/* Ruhigeres, einheitliches Layout für Üben + einklappbare Fächer-Gruppen (v41) */
(function(){
const css = `
/* Fächer-Gruppen */
.hero .fgrp{margin:0 0 4px;flex:0 0 100%}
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
#practice .nutrow,#practice #standBox>h2,#practice #standBox>p.hint,#practice #newTestH{display:none}
#practice #coachArea{background:var(--card);box-shadow:var(--shadow);border-radius:var(--radius);padding:18px;margin-bottom:10px}
#practice .goal{margin:0 0 6px}
#practice .mrow{margin:0 0 10px}#practice .mascot{width:84px}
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
  const ik=document.createElement("label"); ik.className="hint"; ik.style.cssText="display:flex;gap:8px;align-items:center;margin:8px 0";
  ik.innerHTML='<input type="checkbox" id="ihkOnly"> Nur Fragen aus IHK-Prüfungen';
  box.appendChild(ik); const cb=ik.querySelector("input"); cb.checked=!!load("ihk_only",false);
  cb.onchange=()=>{ save("ihk_only",cb.checked); sum(); if(window.updateInfo) try{updateInfo()}catch(e){} };
  const rs=$("resetSeen"); if(rs){ const p=document.createElement("p"); p.className="hint"; p.appendChild(rs); box.appendChild(p); }
  card2.insertBefore(det,$("goRow"));
}
function sum(){
  const s=$("setSum"); if(!s) return;
  const m=document.querySelector('input[name=mode]:checked'), sz=$("size");
  s.textContent="· "+(m&&m.value==="exam"?"Prüfung":"Lernen")+", "+(sz?sz.value:"")+" Fragen"+(load("ihk_only",false)?", nur IHK":"");
}
const _rp=renderPractice;
renderPractice=function(){ _rp.apply(this,arguments); build(); sum(); };
document.addEventListener("change",e=>{ if(e.target&&(e.target.name==="mode"||e.target.id==="size")) sum(); });


/* ---------- Tagesprotokoll ---------- */
const dfmt=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const _card=Coach.card;
Coach.card=function(add){
  const hit=_card.apply(this,arguments);
  const log=load("daily_log_v1",{}), k=dfmt(new Date()), o=log[k]||(log[k]={n:0,r:0});
  o.n++; if(add) o.r++;
  Object.keys(log).sort().slice(0,-60).forEach(x=>delete log[x]);
  save("daily_log_v1",log); return hit;
};

/* ---------- Startseite ---------- */
const hcss=`
#home h2{font-size:1.15rem;margin:26px 0 8px;padding-bottom:8px;border-bottom:1px solid var(--line)}
#home .hbox{background:var(--card);box-shadow:var(--shadow);border-radius:var(--radius);padding:18px}
#home .hrow{display:flex;align-items:center;gap:12px;padding:10px 4px;border-bottom:1px solid var(--line);cursor:pointer;background:none;border-left:0;border-right:0;border-top:0;width:100%;font:inherit;color:var(--text);text-align:left}
#home .hrow .hn{flex:0 0 130px;width:130px;min-width:0;overflow-wrap:anywhere;font-weight:700;font-size:.95rem}
#home .hrow .hb{flex:1;min-width:0}
#home .hrow .hb .bar{margin:0 0 3px}
#home .hrow small{display:block;color:var(--muted);font-size:.78rem}
#home .hrow .hp{flex:0 0 auto;font-weight:800;font-size:.9rem;min-width:44px;text-align:right}
#home .week{display:flex;gap:8px;align-items:flex-end;height:120px;margin:6px 0 4px}
#home .week div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;font-size:.75rem;color:var(--muted)}
#home .week i{display:block;width:100%;max-width:38px;background:var(--accent);border-radius:8px 8px 3px 3px;min-height:3px}
#home .week div.zero i{background:var(--line)}
#home .week b{font-size:.78rem;color:var(--text);margin-bottom:2px}
#home .wsum{color:var(--muted);font-size:.85rem;margin:6px 0 0}
#home .gname{margin:0 0 4px;font-size:1.3rem;font-weight:800}
@media (max-width:480px){#home .hrow .hn{flex-basis:116px;width:116px;font-size:.8rem;overflow-wrap:normal;hyphens:auto}}
#home .nutrow{display:none}
#home .kp{display:flex;gap:12px;align-items:baseline;padding:9px 4px;border-bottom:1px solid var(--line);font-size:.92rem}
#home .kp .kd{flex:0 0 112px;color:var(--muted);font-size:.82rem}
#home .kp b{font-weight:700}
#home .kp.now{background:var(--accent-weak);border-radius:12px;border-bottom-color:transparent}
.hero .fach button.now::after{content:" ●";color:var(--accent);font-size:.7em}
.hero .fach button[aria-pressed="true"].now::after{color:inherit}
.prof{margin-top:12px;font-size:.85rem}
.prof>button{font:inherit;font-weight:700;background:rgba(255,255,255,.45);border:none;border-radius:999px;padding:7px 14px;color:var(--text);cursor:pointer;width:100%;text-align:left}
html[data-theme=dark] .prof>button{background:rgba(0,0,0,.2)}
.prof .pl{display:flex;flex-direction:column;gap:6px;margin-top:8px}
.prof .pl button{font:inherit;font-weight:600;border:2px solid transparent;background:var(--card);color:var(--text);padding:7px 12px;border-radius:12px;cursor:pointer;text-align:left}
.prof .pl button[aria-pressed="true"]{border-color:var(--accent)}
.prof .pn{display:flex;gap:6px;margin-top:6px}.prof .pn input{flex:1;min-width:0;padding:7px 10px;font-size:.9rem}
.prof .pn button{font:inherit;font-weight:700;border:none;background:var(--accent);color:var(--on-accent);border-radius:12px;padding:7px 12px;cursor:pointer}
.prof .pd{margin-top:8px;font:inherit;font-size:.8rem;background:none;border:none;color:var(--bad);cursor:pointer;text-decoration:underline;padding:0}
`;
const hs=document.createElement("style"); hs.textContent=hcss; document.head.appendChild(hs);

const wrapEl=document.querySelector(".wrap"), nav=$("tabs");
const home=document.createElement("section"); home.id="home"; home.className="hidden";
const prac=$("practice"); wrapEl.insertBefore(home,prac);
const hb=document.createElement("button"); hb.setAttribute("role","tab"); hb.dataset.tab="home"; hb.setAttribute("aria-selected","false"); hb.textContent="Start";
hb.onclick=()=>setTab("home"); nav.insertBefore(hb,nav.firstChild);

const clean=t=>String(t).replace(/^(WG)?\d+\s*·\s*/,"");
function fachStand(f){
  const d=FACH_DATA[f], sq=(load(f+"_stats_v3",{q:{}}).q)||{}, byTag={};
  let seen=0,r=0,w=0;
  d.raw.forEach(x=>{ const s=sq[hid(x[1])]; if(s&&s.r+s.w>0){ seen++; r+=s.r; w+=s.w; const o=byTag[x[0]]||(byTag[x[0]]={r:0,w:0}); o.r+=s.r; o.w+=s.w; } });
  return {f,name:d.name,total:d.raw.length,seen,r,w,pc:(r+w)?Math.round(r/(r+w)*100):null,byTag};
}
function startTopic(f,tags,n){
  if(typeof zufall!=="undefined"&&zufall){ zufall=false; save("quiz_zufall",false); }
  test=null; setFach(f); TAGS=Object.assign({},FACH_DATA[f].tags);
  const qs=pickQuestions(new Set(tags),n); if(qs.length) startTest(qs,"learn",0); else setTab("practice");
}
const dnum=x=>Math.round((new Date(x+"T12:00:00")-new Date(dfmt(new Date())+"T12:00:00"))/86400000);
const dshort=x=>x.slice(8)+"."+x.slice(5,7)+".";
function kursNow(){ const t=dfmt(new Date()), K=window.KURS||[]; const cur=K.find(k=>k[0]<=t&&t<=k[1])||null; const nxt=K.filter(k=>k[0]>t&&k!==cur); return {cur,nxt}; }
window.KURS_NOW=()=>{ const c=kursNow().cur; return c&&c[4]&&FACH_IDS.includes(c[4])?c[4]:""; };
function kursHtml(kn){
  const row=(k,now)=>'<div class="kp'+(now?' now':'')+'"><span class="kd">'+dshort(k[0])+(k[1]!==k[0]?' – '+dshort(k[1]):'')+'</span><span><b>'+esc(k[2])+'</b>'+(k[3]?'<br><small class="hint">Modulprüfung '+dshort(k[3])+' · '+(dnum(k[3])>0?'in '+dnum(k[3])+(dnum(k[3])===1?' Tag':' Tagen'):'heute')+'</small>':'')+'</span></div>';
  let h="";
  if(kn.cur) h+='<p class="hint" style="margin:0 0 4px">Jetzt</p>'+row(kn.cur,true);
  else h+='<p class="hint" style="margin:0 0 4px">Gerade ist unterrichtsfrei oder Praktikum.</p>';
  if(kn.nxt.length) h+='<p class="hint" style="margin:14px 0 4px">Als Nächstes</p>'+kn.nxt.slice(0,4).map(k=>row(k,false)).join("");
  return h||'<p class="hint">Kein Termin mehr im Plan.</p>';
}
function renderHome(){
  const st=FACH_IDS.map(fachStand);
  const weak=[];
  st.forEach(x=>Object.keys(x.byTag).forEach(t=>{ const o=x.byTag[t], n=o.r+o.w; if(n>=4&&o.r/n<0.75) weak.push({f:x.f,t,pc:Math.round(o.r/n*100),n,fname:x.name}); }));
  weak.sort((a,b)=>a.pc-b.pc);
  const open=st.filter(x=>x.seen<x.total).sort((a,b)=>(a.seen/a.total)-(b.seen/b.total));
  const pname=((load("profiles_v1",null)||[]).find(p=>p.id===PROFILE)||{}).name||"";
  const kn=kursNow(), cf=kn.cur&&kn.cur[4]&&FACH_IDS.includes(kn.cur[4])?kn.cur[4]:"";
  const first=(cf&&weak.find(w=>w.f===cf))||weak[0]; let act=null;
  const cfx=cf&&st.find(x=>x.f===cf);
  if(cf&&!weak.some(w=>w.f===cf)&&cfx&&cfx.seen<cfx.total) act={label:"Passend zum Unterricht: "+cfx.name,sub:cfx.seen+" von "+cfx.total+" Fragen gesehen",go:()=>startTopic(cf,Object.keys(FACH_DATA[cf].tags),10)};
  else if(first) act={label:"Schwäche üben: "+clean(FACH_DATA[first.f].tags[first.t]),sub:first.fname+" · erst "+first.pc+" % richtig",go:()=>startTopic(first.f,[first.t],10)};
  else if(open[0]) act={label:"10 neue Fragen: "+open[0].name,sub:open[0].seen+" von "+open[0].total+" Fragen gesehen",go:()=>startTopic(open[0].f,Object.keys(FACH_DATA[open[0].f].tags),10)};
  const dueN=window.SRS?SRS.due().length:0;
  const ed=load("exam_date",""); let plan="";
  if(ed){ const days=Math.ceil((new Date(ed+"T08:00:00")-new Date())/86400000); plan=days>0?'<p class="hint" style="margin:10px 0 0">Noch <b>'+days+' Tage</b> bis zur Prüfung.</p>':""; }
  // Woche
  const log=load("daily_log_v1",{}), days=[]; for(let i=6;i>=0;i--){ const d=new Date(); d.setDate(d.getDate()-i); const o=log[dfmt(d)]||{n:0,r:0}; days.push({lab:["So","Mo","Di","Mi","Do","Fr","Sa"][d.getDay()],n:o.n,r:o.r}); }
  const mx=Math.max(10,...days.map(d=>d.n)), tn=days.reduce((a,d)=>a+d.n,0), tr=days.reduce((a,d)=>a+d.r,0), act7=days.filter(d=>d.n).length;
  home.innerHTML=
    '<div class="mrow"></div>'+
    '<p class="gname">'+(pname?"Hallo "+esc(pname)+"!":"Hallo!")+'</p>'+
    '<div class="hbox"><div id="hGoal"></div>'+
      (dueN?'<div style="margin-top:14px"><b>Heute fällig: '+dueN+(dueN===1?' Frage':' Fragen')+'</b><div class="hint" style="margin:2px 0 10px">Hier schlägt die Wiederholung zu, bevor du es vergisst.</div><button class="btn" id="hDue" type="button">'+Math.min(dueN,20)+' Fragen wiederholen</button></div>':'')+
      (act?'<div style="margin-top:14px"><b>'+esc(act.label)+'</b><div class="hint" style="margin:2px 0 10px">'+esc(act.sub)+'</div><button class="btn" id="hGo" type="button">Jetzt starten</button></div>':'<p class="hint" style="margin:12px 0 0">Alle Fragen gesehen und keine Schwäche in Sicht. Mach eine Probeprüfung unter „Üben“.</p>')+plan+'</div>'+
    '<h2>Im Unterricht</h2>'+kursHtml(kn)+
    '<h2>Letzte 7 Tage</h2>'+
    '<div class="week">'+days.map(d=>'<div class="'+(d.n?"":"zero")+'">'+(d.n?'<b>'+d.n+'</b>':'')+'<i style="height:'+Math.round(d.n/mx*90)+'%"></i>'+d.lab+'</div>').join("")+'</div>'+
    '<p class="wsum">'+(tn?tn+' Karten an '+act7+' von 7 Tagen · '+Math.round(tr/tn*100)+' % richtig':'Noch nichts gelernt. Ab jetzt wird jeder Tag hier gezählt.')+'</p>'+
    '<h2>Das ist noch offen</h2>'+
    (weak.length?'<p class="hint" style="margin:0 0 4px">Schwächen (unter 75 % richtig)</p>'+weak.slice(0,3).map((w,i)=>'<button class="hrow" data-w="'+i+'" type="button"><span class="hn">'+esc(clean(FACH_DATA[w.f].tags[w.t]))+'</span><span class="hb"><small>'+esc(w.fname)+' · '+w.n+' Antworten</small></span><span class="hp">'+w.pc+' %</span></button>').join(""):'')+
    '<p class="hint" style="margin:14px 0 4px">Fächer nach Fortschritt (gesehene Fragen)</p>'+
    st.slice().sort((a,b)=>(a.seen/a.total)-(b.seen/b.total)).map(x=>{ const p=Math.round(x.seen/x.total*100); return '<button class="hrow" data-f="'+x.f+'" type="button"><span class="hn">'+esc(x.name)+'</span><span class="hb"><div class="bar"><i style="width:'+p+'%"></i></div><small>'+x.seen+' von '+x.total+' gesehen'+(x.pc!==null?' · '+x.pc+' % richtig':'')+'</small></span><span class="hp">'+p+' %</span></button>'; }).join("");
  initMascot();
  Coach.mountGoal($("hGoal"),renderHome);
  const dg=$("hDue"); if(dg) dg.onclick=()=>SRS.start(20);
  const g=$("hGo"); if(g) g.onclick=act.go;
  home.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{ const w=weak[+b.dataset.w]; startTopic(w.f,[w.t],10); });
  home.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{ if(typeof zufall!=="undefined"&&zufall){ zufall=false; save("quiz_zufall",false); renderFachBar(); } save("fach_open",[grpOf(b.dataset.f)]); setFach(b.dataset.f); renderFachBar(); setTab("practice"); });
  mascot("idle", Coach.goalDone()?"Tagesziel geschafft! Alles darüber ist Bonus. 🌰":"Noch "+Coach.left()+" Karten bis zum Tagesziel.");
}
window.TabHooks=Object.assign(window.TabHooks||{},{home:renderHome});

/* ---------- Profile ---------- */
const profs=()=>{ let p=null; try{ p=JSON.parse(localStorage.getItem("profiles_v1")); }catch(e){} if(!Array.isArray(p)||!p.length) p=[{id:"",name:"Tobias"}]; return p; };
const putProfs=p=>{ try{ localStorage.setItem("profiles_v1",JSON.stringify(p)); }catch(e){} };
const switchTo=id=>{ try{ localStorage.setItem("profile_active",id); }catch(e){} location.reload(); };
const pbox=document.createElement("div"); pbox.className="prof"; $("themeBar").after(pbox);
let pOpen=false;
function renderProf(){
  const list=profs(), cur=list.find(p=>p.id===PROFILE)||list[0];
  pbox.innerHTML='<button type="button" id="pTog">👤 '+esc(cur.name)+(list.length>1?' · wechseln':' · Profil hinzufügen')+'</button>'+
    (pOpen?'<div class="pl">'+list.map(p=>'<button type="button" data-p="'+esc(p.id)+'" aria-pressed="'+(p.id===cur.id)+'">'+esc(p.name)+'</button>').join("")+'</div>'+
      '<div class="pn"><input type="text" id="pName" placeholder="Neuer Name" maxlength="20" aria-label="Name des neuen Profils"><button type="button" id="pAdd">Anlegen</button></div>'+
      (cur.id?'<button class="pd" type="button" id="pDel">Dieses Profil löschen</button>':''):'');
  $("pTog").onclick=()=>{ pOpen=!pOpen; renderProf(); };
  pbox.querySelectorAll("[data-p]").forEach(b=>b.onclick=()=>{ if(b.dataset.p!==cur.id) switchTo(b.dataset.p); });
  const add=$("pAdd"); if(add) add.onclick=()=>{ const n=$("pName").value.trim(); if(!n) return; const id="u"+Date.now().toString(36); list.push({id,name:n}); putProfs(list); switchTo(id); };
  const del=$("pDel"); if(del) arm(del,"Sicher? Alle Daten dieses Profils gehen verloren",()=>{
    const pre="p_"+cur.id+"__"; try{ Object.keys(localStorage).filter(k=>k.indexOf(pre)===0).forEach(k=>localStorage.removeItem(k)); }catch(e){}
    putProfs(list.filter(p=>p.id!==cur.id)); switchTo(""); });
}
renderProf();

/* Themen standardmäßig offen (einmalig je Profil), Start auf der Startseite */
if(!load("v41_open",false)){ save("v41_open",true); const c=load("ui_collapsed",[]).filter(x=>x!=="_all"); save("ui_collapsed",c); }
build(); if(typeof renderPractice==="function") renderPractice();
setTab("home");
})();
