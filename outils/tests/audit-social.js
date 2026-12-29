const fs=require("fs"),vm=require("vm"),R=require("path").resolve(__dirname,"../..")+"/";
const html=fs.readFileSync(R+"index.html","utf8"),w={};w.window=w;w.console=console;vm.createContext(w);
const L=[...html.matchAll(/<script src="(js\/(?:data|parcours|social)[^"]*)"/g)].map(m=>m[1]);
for(const f of L) vm.runInContext(fs.readFileSync(R+f,"utf8"),w,{filename:f});
const P=w.PARCOURS,D=w.DATA,E=[],W=[];
const ids=(n,a)=>{const s=new Set;a.forEach(x=>s.has(x.id)?E.push(n+" en double "+x.id):s.add(x.id))};ids("seq",P.sequences);ids("test",P.tests);ids("chap",P.chapitres);ids("act",D.activites);
const sw=fs.readFileSync(R+"sw.js","utf8");
for(const m of [...sw.matchAll(/"\.\/([^"]+)"/g)].map(m=>m[1])) if(m&&!fs.existsSync(R+m)) E.push("sw absent "+m);
for(const f of L) if(!sw.includes(f)) E.push("pas dans sw "+f);
const FR=x=>typeof x==="string"?x:x.fr, len=(x,l)=>(typeof x==="string"?x:x[l]).replace(/\s*\|.*/,"").length;
function lang(o,ou){ if(!o||typeof o!=="object")return; if("fr"in o&&"uk"in o){for(const l of["fr","uk","pl","es"]){if(!o[l])E.push(ou+" vide "+l)} if(o.rn!==null)E.push(ou+" rn");
  const u=o.uk.replace(/https?:\S+|\S+@\S+/g,""); const mm=u.match(/[а-яіїєґА-ЯІЇЄҐ][a-zA-Z]|[a-zA-Z][а-яіїєґА-ЯІЇЄҐ]/g); if(mm)E.push(ou+" uk mélange "+mm+" : "+o.uk.slice(0,90)); if(/[ыэъё]/i.test(o.uk))E.push(ou+" lettre russe : "+o.uk.slice(0,80));
  if(/[а-я]/i.test(o.fr+o.pl+o.es))E.push(ou+" cyrillique hors uk : "+(o.fr+o.pl+o.es).slice(0,80));
  // nombres identiques
  const N=t=>(t.replace(/(\d)[ \u00a0.](?=\d{3}\b)/g,"$1").replace(/,/g,".").match(/\d+(\.\d+)?/g)||[]).sort().join(" "); const n=N(o.fr);for(const l of["uk","pl","es"])if(N(o[l])!==n)W.push(ou+" nombres "+l+" ["+n+"] / ["+N(o[l])+"] "+o.fr.slice(0,70));
  return;} for(const k in o)lang(o[k],ou)}
let tot=0,longue=0,nq=0,pos=[0,0,0];const parM={};
for(const c of P.chapitres.filter(c=>c.discipline===(process.argv[2]||"social"))){
  lang(c,c.id); const crits=new Set,vus=new Set,bv=new Set; let q0=0,l0=0,c0=0;
  const teste=(t,b)=>{t.questions.forEach((q,i)=>{const ou=t.id+" q"+(i+1);nq++;q0++;lang(q,ou);const ok=q.options.filter(o=>o.correct);if(ok.length!==1)E.push(ou+" bonnes="+ok.length);if(!crits.has(q.critere))E.push(ou+" critère "+q.critere);(b?bv:vus).add(q.critere);
    if(new Set(q.options.map(o=>FR(o.label))).size!==q.options.length)E.push(ou+" options doubles");
    pos[q.options.findIndex(o=>o.correct)]++;const g=len(ok[0].label,"fr"),a=q.options.filter(o=>!o.correct).map(o=>len(o.label,"fr"));if(g>Math.max(...a)){longue++;l0++; if(g>1.35*Math.max(...a)&&g>14)W.push(ou+" bonne réponse trop longue "+g+"/"+a+" : "+FR(ok[0].label))} if(g<0.6*Math.min(...a)&&g>3)W.push(ou+" bonne trop courte "+g+"/"+a+" : "+FR(ok[0].label));
    if(q.doc&&q.doc.src&&!fs.existsSync(R+q.doc.src))E.push(ou+" image "+q.doc.src)})};
  for(const sid of c.sequences){const s=P.sequences.find(x=>x.id===sid);if(!s){E.push("seq manquante "+sid);continue}s.criteres.forEach(k=>crits.add(k.id))}
  for(const sid of c.sequences){const s=P.sequences.find(x=>x.id===sid);lang(s,sid);const T=s.etapes.map(e=>e.type+(e.plus?"+":"")).join(",");parM[sid]=T;
    for(const e of s.etapes){if(e.type==="minitest")teste(P.tests.find(t=>t.id===e.test));if(e.type==="activite"){const a=D.activites.find(x=>x.id===e.activite);if(!a){E.push("act "+e.activite);continue}lang(a,a.id);a.etapes.forEach((x,i)=>{const ou=a.id+" é"+(i+1);if(x.type==="choix"){if(x.options.filter(o=>o.correct).length!==1)E.push(ou+" choix");const g=len(x.options.find(o=>o.correct).label,"fr"),b=Math.max(...x.options.filter(o=>!o.correct).map(o=>len(o.label,"fr")));if(g>1.5*b&&g>14)W.push(ou+" choix bonne longue "+g+"/"+b)}if(x.type==="classer")for(const b of x.bacs)if(!x.elements.some(y=>y.bac===b.id))E.push(ou+" bac vide");for(const im of[x.image,x.doc&&x.doc.src])if(im&&!fs.existsSync(R+im))E.push(ou+" img "+im)})}
      for(const d of(e.contenu&&e.contenu.docs)||[])if(d.src&&!fs.existsSync(R+d.src))E.push(sid+" img "+d.src)}}
  teste(P.tests.find(t=>t.id===c.bilan),true);
  for(const k of crits){if(!vus.has(k))E.push(c.id+" critère sans mini-test "+k);if(!bv.has(k))W.push(c.id+" critère absent du bilan "+k)}
  console.log(c.id,"questions",q0,"bonne = la plus longue",l0);
}
console.log("questions",nq,"plus longue",longue,"positions",pos,"sequences",Object.keys(parM).length);console.log("ERREURS",E.length);E.forEach(x=>console.log("  E",x));console.log("ALERTES",W.length);W.forEach(x=>console.log("  W",x));
const urls=new Set;JSON.stringify([P,D],(k,v)=>{if(typeof v==="string"&&/^https?:/.test(v))urls.add(v);return v});fs.writeFileSync(require("os").tmpdir()+"/urls-social.txt",[...urls].join("\n"));process.exit(0);
