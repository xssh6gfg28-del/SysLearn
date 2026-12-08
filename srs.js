/* Wiederholungsplan: "Heute fällig" (Abstände 1, 3, 7, 14, 30, 60 Tage) */
(function(){
const INT=[1,3,7,14,30,60], K="srs_v1";
const dstr=d=>d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
const today=()=>dstr(new Date());
const plus=n=>{ const d=new Date(); d.setDate(d.getDate()+n); return dstr(d); };
function upd(f,id,ok){
  const S=load(K,{}), k=f+"|"+id, o=S[k]||{b:0};
  if(ok){ o.b=Math.min((o.b||0)+1,INT.length); o.d=plus(INT[o.b-1]); } else { o.b=0; o.d=today(); }
  S[k]=o; save(K,S);
}
const _c=window.choose;
window.choose=function(i){
  const it=test&&test.items&&test.items[test.idx], was=it?it.answer:null, ex=test&&test.mode==="exam";
  _c.apply(this,arguments);
  if(it&&!ex&&was===null&&it.answer!==null) upd(it.p.f||fach,it.p.id,isRight(it));
};
const _f=window.finish;
window.finish=function(){
  try{ if(test&&test.mode==="exam") test.items.forEach(it=>{ if(it.answer!==null) upd(it.p.f||fach,it.p.id,isRight(it)); }); }catch(e){}
  return _f.apply(this,arguments);
};
function due(){
  const S=load(K,{}), t=today(), out=[];
  FACH_IDS.forEach(f=>{
    const sq=(load(f+"_stats_v3",{q:{}}).q)||{};
    qsOf(f).forEach(p=>{
      const o=S[f+"|"+p.id]; let d=null;
      if(o) d=o.d; else { const s=sq[p.id]; if(s&&s.l===0) d=t; }
      if(d&&d<=t) out.push({p,d});
    });
  });
  out.sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);
  return out;
}
function start(n){
  const list=due().slice(0,n||20); if(!list.length) return;
  const merged={}; FACH_IDS.forEach(f=>{ const d=FACH_DATA[f]; Object.keys(d.tags).forEach(t=>{ merged[t]=d.name+" · "+d.tags[t].replace(/^(WG)?\d+\s*·\s*/,""); }); });
  if(typeof zufall!=="undefined"&&zufall){ zufall=false; save("quiz_zufall",false); }
  TAGS=merged; mixStats={}; test=null;
  startTest(shuffle(list.map(x=>x.p)),"learn",0,true);
}
window.SRS={due,start,upd};
})();
