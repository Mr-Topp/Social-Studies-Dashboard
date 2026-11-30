/* "From Ideas to Revolutions" chain poster (Fynn, 11-30).
   The paper "Age of Revolutions: 4-Day Build-a-Revolution Project" made online, and stretched back to the
   Scientific Revolution and the Enlightenment so students see how each one led to the next.
   It is the LAST step of each day's flip reader, before Turn in:
     WH Part 1 · U3 D5 Galileo → U3 D6 Enlightenment → U4 D1 American Rev → U4 D2 French Rev → U4 D3 Which changed more? → U4 D4 Haitian Rev
   Each reader page loads this AFTER shared/flip-reader.js, with its own column in window.CHAIN:
     window.CHAIN = { col: "scirev", boxes: [ ...box ] }
   Box types (tap-to-build, one written box, Fynn chose 11-30):
     {type:"pick",  key, label, q, right, wrong:[..], why, hint, poster?}
     {type:"match", key, label, q, pairs:[[who, what],..], why, hint}
     {type:"order", key, label, q, items:[first..last], years?:[..], why, hint}
     {type:"visual",key, label, q, pages:[n,..]}           (no wrong answer)
     {type:"write", key, label, q, starter, know?, prevFrom?}  (the Connection box)
   The poster is saved on the Chromebook under the student's name, so it keeps growing day to day.
   Nothing here changes flip-reader.js. It wraps the page's own validate/buildAnswers. */
(function(){
"use strict";
const C=window.FLIP, K=window.CHAIN; if(!C||!K)return;
const $=id=>document.getElementById(id);
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const TT=()=>!!(window.classIsTestT&&window.classIsTestT());

/* every column of the poster, in order */
const COLS=[
 {id:"scirev", day:"Unit 3 · Day 5", name:"Scientific Revolution", years:"1543–1687"},
 {id:"enlight",day:"Unit 3 · Day 6", name:"The Enlightenment",     years:"1650s–1790s"},
 {id:"amrev",  day:"Unit 4 · Day 1", name:"American Revolution",   years:"1775–1783"},
 {id:"frrev",  day:"Unit 4 · Day 2", name:"French Revolution",     years:"1789–1799"},
 {id:"compare",day:"Unit 4 · Day 3", name:"Which Changed More?",   years:"America vs. France"},
 {id:"haiti",  day:"Unit 4 · Day 4", name:"Haitian Revolution",    years:"1791–1804"}
];
const lab=b=>(/^[A-Z]$/.test(b.key)?b.key+". ":b.key+" ")+b.label;
const ME=COLS.find(c=>c.id===K.col); if(!ME)return;
const BOX=K.boxes;
const CHECKED=BOX.filter(b=>b.type==="pick"||b.type==="match"||b.type==="order");

/* ---------- saving: one poster per student name, on this Chromebook ---------- */
const nameNow=()=>{const n=$("studentName");return n?n.value.trim():""};
const keyFor=n=>"ideas-chain-v1|"+String(n).toLowerCase().replace(/\s+/g," ").replace(/\.$/,"");
function load(n){try{return JSON.parse(localStorage.getItem(keyFor(n)))||{cols:{}}}catch(e){return {cols:{}}}}
function store(n,d){try{localStorage.setItem(keyFor(n),JSON.stringify(d))}catch(e){}}
let who="",data={cols:{}};
function mine(){if(!data.cols[ME.id])data.cols[ME.id]={b:{}};return data.cols[ME.id]}
const rec=k=>mine().b[k]||(mine().b[k]={done:false,tries:0,val:null});
const shape=b=>({key:b.key,label:b.label,type:b.type,right:b.right,poster:b.poster,pairs:b.pairs,items:b.items,years:b.years});
// later days draw the earlier columns, so each column keeps its box labels and its reading's folder with the saved work
const save=()=>{if(!who)return;const m=mine();m.boxes=BOX.map(shape);m.base=location.pathname.replace(/[^/]*$/,"");store(who,data)};
const boxDone=b=>!!(mine().b[b.key]&&mine().b[b.key].done);
const colDone=()=>BOX.every(boxDone);
const at={get:()=>{try{return Number(localStorage.getItem(C.prefix+"chain-at")||0)}catch(e){return 0}},set:v=>{try{localStorage.setItem(C.prefix+"chain-at",String(v))}catch(e){}}};
const turnedIn=()=>{try{return localStorage.getItem(C.prefix+"turnedIn")==="1"&&!TT()}catch(e){return false}};

/* ---------- page wiring ---------- */
const layout=document.querySelector(".flip-layout"), finish=$("finish");
const sec=document.createElement("section");sec.className="card chain-step";sec.id="chainStep";
layout.after(sec); if(finish){finish.classList.add("gr-chain-finish");sec.after(finish);const so=$("clearBtn");if(so&&so.closest("p"))finish.after(so.closest("p"))}
const route=$("flipRoute"),rFin=$("rFinish");
if(route&&rFin){const li=document.createElement("li");li.id="rChain";li.innerHTML='<a href="#chainStep"><span class="dot"><span>🧱</span></span><span>Poster<small>Your column</small></span></a>';route.insertBefore(li,rFin)}
const readingDone=()=>TT()||[...route.querySelectorAll("li")].filter(li=>/^r\d+$/.test(li.id)).every(li=>li.classList.contains("done"));

/* "Go to Turn in" becomes "Go to your poster" until the column is done */
const n2=$("flipNext2");
if(n2){new MutationObserver(()=>{if(/Turn in/.test(n2.textContent)&&!colDone())n2.textContent="Go to your poster ↓"}).observe(n2,{childList:true,characterData:true,subtree:true});
 document.addEventListener("click",e=>{const b=e.target.closest("#flipNext2");if(!b||!/poster/.test(b.textContent))return;e.stopImmediatePropagation();e.preventDefault();sec.scrollIntoView({behavior:"smooth",block:"start"})},true)}
/* Turn in waits for the poster column */
document.addEventListener("click",e=>{if(!e.target.closest("#submitBtn")||colDone()||TT()||turnedIn()||!readingDone())return;e.stopImmediatePropagation();e.preventDefault();
 const st=$("submitStatus");if(st){st.className="status error";st.textContent="Finish your poster column first. It's the step right above this box."}sec.scrollIntoView({behavior:"smooth",block:"start"})},true);
const ov=C.validate;C.validate=function(s){const e=ov.call(this,s);if(e)return e;if(!colDone())return{text:"Finish your poster column first. It's the step right above this box."};return null};
const ob=C.buildAnswers;C.buildAnswers=function(s){const a=ob.call(this,s);
 const firstOK=CHECKED.filter(b=>(rec(b.key).tries||1)===1).length;
 const m=String(a["First-try correct"]||"").match(/(\d+)\s*of\s*(\d+)/);
 if(m)a["First-try correct"]=(+m[1]+firstOK)+" of "+(+m[2]+CHECKED.length);
 a["Poster first-try"]=firstOK+" of "+CHECKED.length;
 BOX.forEach(b=>{const r=rec(b.key);
  if(b.type==="write")a[b.q]=String(r.val||"").trim();
  else a["Poster "+b.key+" · "+b.label]=posterText(b,r)+(CHECKED.includes(b)?((r.tries||1)===1?" (first try)":" (fixed after a miss)"):"")});
 return a};
C.successText="Turned in! Your teacher got your reading and your poster column. You are done.";
C.clearExtra=(C.clearExtra||[]).concat(["chain-at"]);

function posterText(b,r){const v=r&&r.val;if(!r||!r.done)return "";
 if(b.type==="pick")return b.poster||b.right;
 if(b.type==="match")return b.pairs.map(p=>p[0]+": "+p[1]).join(" · ");
 if(b.type==="order")return b.items.map((t,i)=>(i+1)+". "+t+(b.years?" ("+b.years[i]+")":"")).join(" ");
 if(b.type==="visual")return "Reader page "+v;
 return String(v||"")}

/* ---------- drawing ---------- */
function strip(){return '<div class="chain-strip" aria-label="The whole poster">'+COLS.map((c,i)=>{
  const d=data.cols[c.id]&&data.cols[c.id].done, cls=c.id===ME.id?"now":d?"done":"later";
  return (i?'<span class="chain-arrow" aria-hidden="true">→</span>':'')+'<div class="chain-link '+cls+'"><small>'+esc(c.day)+'</small><b>'+esc(c.name)+'</b>'+esc(c.years)+'</div>'}).join("")+'</div>'}
function colHTML(c,boxes,saved,cur){
 return '<div class="poster-col'+(saved?"":" later")+'"><div class="pc-head"><b>'+esc(c.name)+'</b><span>'+esc(c.years)+'</span></div>'+
  (boxes?boxes.map((b,i)=>{const r=saved&&saved.b&&saved.b[b.key];const done=r&&r.done;let body;
   if(!done)body='<span class="pc-text">'+(b.type==="write"&&r&&r.val?esc(r.val):"Not filled in yet")+'</span>';
   else if(b.type==="order")body='<ol>'+b.items.map((t,j)=>'<li>'+esc(t)+(b.years?' <b>('+esc(b.years[j])+')</b>':'')+'</li>').join("")+'</ol>';
   else if(b.type==="match")body='<span class="pc-text">'+b.pairs.map(p=>'<b>'+esc(p[0])+'</b>: '+esc(p[1])).join("<br>")+'</span>';
   else if(b.type==="visual")body='<img src="'+esc(saved.base||"")+'pages/p-'+String(r.val).padStart(2,"0")+'.jpg" alt="Page '+r.val+' of the reading">';
   else body='<span class="pc-text">'+esc(posterText(b,r))+'</span>';
   return '<div class="pc-box'+(done?"":" empty")+(cur===i?" current":"")+'"><span class="pc-label">'+esc(lab(b))+'</span><br>'+body+'</div>'}).join(""):
   '<div class="pc-box empty"><span class="pc-text">Fills in on '+esc(c.day)+'.</span></div>')+'</div>'}

let idx=0, sel=null, picked=[], lockT=null, locked=false;
function render(){
 const n=nameNow();if(n!==who){who=n;data=n?load(n):{cols:{}}}
 let html='<h2>Build your poster: From Ideas to Revolutions</h2><p class="chain-sub">Last step before you turn in. Each day you add one column. Today: <b>'+esc(ME.name)+'</b>. Tap to fill each box. The last box is one short write.</p>'+strip();
 if(!readingDone()){sec.innerHTML=html+'<p class="chain-lock">🔒 Finish every part of the reading first. Then your poster column opens here.</p>';mark();return}
 if(!who){sec.innerHTML=html+'<p class="chain-lock">🔒 Type your first name + last initial at the top of the questions. Your poster saves under your name.</p>';mark();return}
 idx=Math.min(Math.max(0,idx),BOX.length-1);
 const m=mine();
 html+='<div class="chain-work"><div>'+colHTML(ME,BOX,m,colDone()?-1:idx)+'</div><div id="chainTask"></div></div>'+
  '<div class="chain-tools">'+(colDone()?'<p class="chain-done-msg">✓ Your column is done. Turn in below.</p>':'')+'<button type="button" id="chainWhole">See my whole poster</button>'+
  (TT()?'<button type="button" id="chainFill">🧪 Fill this column (Test T.)</button>':'')+'</div>';
 sec.innerHTML=html;
 $("chainWhole").onclick=openWhole; if($("chainFill"))$("chainFill").onclick=()=>{BOX.forEach(solveBox);finishCol()};
 task();mark()}
function mark(){const li=$("rChain");if(li)li.classList.toggle("done",colDone());
 if(n2&&/Turn in|poster/.test(n2.textContent))n2.textContent=colDone()?"Go to Turn in ↓":"Go to your poster ↓"}
function finishCol(){mine().done=colDone();if(colDone())mine().at=Date.now();save();render()}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function mixNew(a,prev){let s=shuffle(a);for(let i=0;i<8&&a.length>1&&s.join("|")===prev;i++)s=shuffle(a);return s}
function miss(b,fb,redraw){const r=rec(b.key);r.tries=(r.tries||0)+1;save();fb.className="fb no";
 if(TT()){fb.textContent="Not quite. "+b.hint;redraw();return}
 let left=5;locked=true;const tick=()=>{fb.textContent="Not quite. "+b.hint+(left>0?" Try again in "+left+"…":" The choices were mixed up. Try again.")};tick();redraw();
 clearInterval(lockT);lockT=setInterval(()=>{left--;tick();if(left<=0){clearInterval(lockT);locked=false;redraw()}},1000)}
function right(b,val){const r=rec(b.key);r.tries=(r.tries||0)+1;r.done=true;r.val=val;save();finishCol()}

function task(){
 const b=BOX[idx],r=rec(b.key),box=$("chainTask"),ro=turnedIn();
 box.innerHTML='<div class="task"><p class="t-tag">Box '+(idx+1)+' of '+BOX.length+' · '+esc(lab(b))+'</p><p class="t-q">'+b.q+'</p>'+(b.help?'<p class="t-help">'+b.help+'</p>':'')+(b.know&&b.type!=="write"?'<p class="know">'+b.know+'</p>':'')+'<div id="tBody"></div><p class="fb" id="tFb" aria-live="polite"></p>'+
  '<div class="t-nav"><button type="button" class="t-back" id="tBack"'+(idx?'':' hidden')+'>← Back a box</button><button type="button" class="t-next" id="tNext">'+(idx===BOX.length-1?"Done with my column ✓":"Next box →")+'</button></div></div>';
 const body=$("tBody"),fb=$("tFb");
 $("tBack").onclick=()=>{idx--;at.set(idx);render()};
 $("tNext").disabled=!r.done&&b.type!=="write";
 $("tNext").onclick=()=>{
  if(b.type==="write"&&!r.done){const t=$("tWrite");const v=t.value.trim();
   if(!v){fb.className="fb no";fb.textContent="Write your connection first. Use the starter if you want.";t.focus();return}
   const j=!TT()&&window.classJunkStop?window.classJunkStop(t):"";if(j){fb.className="fb no";fb.textContent=j;return}
   if(!TT()&&/_{2,}/.test(v)){fb.className="fb no";fb.textContent="Fill in every ___ blank with your own words.";t.focus();return}
   if(!TT()&&v.split(/\s+/).length<8){fb.className="fb no";fb.textContent="Add a little more: finish the whole sentence starter.";t.focus();return}
   r.val=v;r.done=true;save();finishCol();if(colDone())setTimeout(()=>finish&&finish.scrollIntoView({behavior:"smooth",block:"start"}),150);return}
  if(idx<BOX.length-1){idx++;at.set(idx);render()}else{finishCol();if(finish)finish.scrollIntoView({behavior:"smooth",block:"start"})}};

 if(b.type==="pick"){
  if(r.done){body.innerHTML='<div class="choices"><button class="choice right" disabled>'+esc(b.right)+'</button></div>';fb.className="fb ok";fb.textContent=b.why;return}
  const draw=()=>{const prev=[...body.querySelectorAll(".choice")].map(x=>x.textContent).join("|");body.innerHTML='<div class="choices"></div>';
   mixNew([b.right,...b.wrong],prev).forEach(t=>{const x=document.createElement("button");x.type="button";x.className="choice";x.textContent=t;x.disabled=locked||ro;
    x.onclick=()=>{if(t===b.right)right(b,t);else miss(b,fb,draw)};body.firstChild.appendChild(x)})};draw();return}

 if(b.type==="match"){
  const left=b.pairs.map(p=>p[0]);
  if(!r.done&&!Array.isArray(r.val))r.val=[];
  const paired=r.done?left.slice():r.val;
  const draw=()=>{const prevR=[...body.querySelectorAll(".rcol .choice")].map(x=>x.dataset.v).join("|");
   const rights=r.done?b.pairs.map(p=>p[1]):mixNew(b.pairs.map(p=>p[1]),prevR);
   body.innerHTML='<p class="t-help" style="margin:0 0 8px">Tap a person, then tap what they did.</p><div class="match"><div class="col lcol"></div><div class="col rcol"></div></div>';
   left.forEach((w,i)=>{const x=document.createElement("button");x.type="button";const done=paired.includes(w);x.className="choice"+(done?" paired":"")+(sel===w?" sel":"");x.innerHTML=(done?'<span class="tagnum">'+(i+1)+'</span>':'')+esc(w);x.disabled=done||locked||ro;x.onclick=()=>{sel=w;draw()};body.querySelector(".lcol").appendChild(x)});
   rights.forEach(t=>{const owner=b.pairs.find(p=>p[1]===t)[0],done=paired.includes(owner);const x=document.createElement("button");x.type="button";x.className="choice"+(done?" paired":"");x.dataset.v=t;
    x.innerHTML=(done?'<span class="tagnum">'+(left.indexOf(owner)+1)+'</span>':'')+esc(t);x.disabled=done||locked||ro;
    x.onclick=()=>{if(!sel){fb.className="fb no";fb.textContent="Tap a person on the left first.";return}
     if(owner===sel){paired.push(sel);sel=null;fb.textContent="";save();if(paired.length===left.length)right(b,paired.slice());else draw()}
     else{sel=null;miss(b,fb,draw)}};body.querySelector(".rcol").appendChild(x)})};
  draw();if(r.done){fb.className="fb ok";fb.textContent=b.why}return}

 if(b.type==="order"){
  if(r.done){body.innerHTML='<ol class="order-picked">'+b.items.map((t,j)=>'<li>'+esc(t)+(b.years?' ('+esc(b.years[j])+')':'')+'</li>').join("")+'</ol>';fb.className="fb ok";fb.textContent=b.why;return}
  const draw=()=>{const prev=[...body.querySelectorAll(".choice")].map(x=>x.textContent).join("|");
   body.innerHTML='<p class="t-help" style="margin:0 0 8px">Tap the events in order, first to last.</p><ol class="order-picked">'+picked.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ol><div class="choices"></div>';
   mixNew(b.items.filter(t=>!picked.includes(t)),prev).forEach(t=>{const x=document.createElement("button");x.type="button";x.className="choice";x.textContent=t;x.disabled=locked||ro;
    x.onclick=()=>{if(t===b.items[picked.length]){picked.push(t);fb.textContent="";if(picked.length===b.items.length){picked=[];right(b,b.items.slice())}else draw()}
     else{picked=[];miss(b,fb,draw)}};body.querySelector(".choices").appendChild(x)})};
  draw();return}

 if(b.type==="visual"){
  body.innerHTML='<div class="visuals">'+b.pages.map(p=>'<button type="button" data-p="'+p+'" class="'+(r.val===p?"on":"")+'"'+(ro?" disabled":"")+'><img src="pages/p-'+String(p).padStart(2,"0")+'.jpg" alt="Reader page '+p+'"><span>Page '+p+'</span></button>').join("")+'</div>';
  body.querySelectorAll("button").forEach(x=>x.onclick=()=>{right(b,Number(x.dataset.p))});
  if(r.done){fb.className="fb ok";fb.textContent="✓ On your poster. You can tap a different page to swap it."}return}

 if(b.type==="write"){
  let prevTxt="";if(b.prevFrom){const pc=data.cols[b.prevFrom],pb=pc&&pc.b&&Object.values(pc.b).find(x=>x&&x.write);prevTxt=pb?pb.val:""}
  body.innerHTML=(b.prevFrom?'<p class="prev"><b>'+esc(b.prevLabel||"Your last column said:")+'</b> '+(prevTxt?esc(prevTxt):'<i>(Not saved on this Chromebook. That\'s OK. Keep going.)</i>')+'</p>':'')+
   (b.know?'<p class="know"><b>Know this:</b> '+b.know+'</p>':'')+
   '<button type="button" class="quiet" id="tStarter" style="margin-bottom:6px">Use the sentence starter</button><textarea id="tWrite" placeholder="'+esc(b.starter)+'"></textarea><p class="t-help" style="margin:6px 0 0">Starter: <i>'+esc(b.starter)+'</i></p>';
  const t=$("tWrite");t.value=r.val||"";t.readOnly=ro;t.dataset.starter=b.starter;
  t.oninput=()=>{r.val=t.value;r.write=true;if(r.done&&!t.value.trim()){r.done=false}save();const pc=sec.querySelector(".pc-box:last-child .pc-text");if(pc)pc.textContent=t.value||"Not filled in yet"};
  r.write=true;
  $("tStarter").onclick=()=>{if(ro)return;if(!t.value.trim())t.value=b.starter;t.focus();const k=t.value.indexOf("___");if(k>=0)t.setSelectionRange(k,k+3);t.oninput()};
  if(r.done){fb.className="fb ok";fb.textContent="✓ Saved on your poster.";$("tNext").textContent="Go to Turn in ↓";$("tNext").onclick=()=>{const v=t.value.trim();if(!v){r.done=false;save();render();return}finish&&finish.scrollIntoView({behavior:"smooth",block:"start"})}}
  return}
}
function solveBox(b){const r=rec(b.key);r.done=true;r.tries=r.tries||1;r.write=b.type==="write"||undefined;
 r.val=b.type==="pick"?b.right:b.type==="match"?b.pairs.map(p=>p[0]):b.type==="order"?b.items.slice():b.type==="visual"?b.pages[0]:(r.val||"Test T. sample: "+b.starter.replace(/___/g,"this idea"));save()}

/* ---------- whole poster + print ---------- */
function wholeHTML(){
 return '<div class="whole"><h3>From Ideas to Revolutions</h3><p class="w-sub">'+esc(who||"")+' · World History · How new ideas about the world turned into new governments</p><div class="w-row">'+
  COLS.map((c,i)=>{const s=data.cols[c.id];const boxes=c.id===ME.id?BOX:(s&&s.boxes)||null;
   return (i?'<span class="chain-arrow">→</span>':'')+colHTML(c,boxes,s&&(s.done||c.id===ME.id)?s:null,-1)}).join("")+'</div></div>'}
function openWhole(){save();let d=$("chainDialog");
 if(!d){d=document.createElement("dialog");d.id="chainDialog";d.className="chain-dialog";document.body.appendChild(d)}
 d.innerHTML='<div class="cd-bar"><b>Your whole poster so far</b><span><button type="button" id="cdPrint">Print / Save as PDF</button> <button type="button" id="cdClose">Close</button></span></div>'+wholeHTML();
 $("cdClose").onclick=()=>d.close();
 $("cdPrint").onclick=()=>{let p=$("chainPrint");if(!p){p=document.createElement("div");p.id="chainPrint";document.body.appendChild(p)}p.innerHTML=wholeHTML();d.close();
  document.body.classList.add("chain-printing");addEventListener("afterprint",()=>document.body.classList.remove("chain-printing"),{once:true});print()};
 d.showModal()}

/* ---------- start ---------- */
idx=at.get();
const nm=$("studentName");if(nm)nm.addEventListener("input",()=>{sel=null;picked=[];render()});
new MutationObserver(()=>{const was=sec.dataset.open==="1",now=readingDone();if(was!==now){sec.dataset.open=now?"1":"0";render()}else mark()}).observe(route,{subtree:true,attributes:true,attributeFilter:["class"]});
sec.dataset.open=readingDone()?"1":"0";
render();

/* ---------- Test T. skip bar: the poster is one more screen after the reading ---------- */
try{const hs=window.classTestHooks||[],h=hs[hs.length-1];if(h){let onPoster=false;
 hs.push({count:()=>h.count()+1,index:()=>onPoster?h.count():h.index(),
  label:i=>i===h.count()?"Poster column":(h.label?h.label(i):String(i+1)),
  go:i=>{if(i===h.count()){onPoster=true;render();sec.scrollIntoView({behavior:"smooth",block:"start"})}else{onPoster=false;h.go(i)}},
  solve:()=>{if(onPoster){const b=BOX[idx];if(b){solveBox(b);finishCol()}}else if(h.solve)h.solve()}});
 if(window.classTestSkip)window.classTestSkip.refresh()}}catch(e){}
})();
