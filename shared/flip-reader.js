/* Flip-through graphic-novel reader (one page at a time, like the WWII and Sociology readers).
   Each page supplies window.FLIP = { ...config } before loading this file.
   Questions, answer keys and turn-in data live in the page's own config. */
(function(){
const C=window.FLIP, $=id=>document.getElementById(id), P=C.prefix, N=C.pages;
const pad=n=>String(n).padStart(2,"0");
const img=n=>(C.pageUrls&&C.pageUrls[n-1])||((C.pageDir||"pages")+"/p-"+pad(n)+".jpg");  // C.pageDir opt-in (Fynn, 11-16: re-scanned page folder); C.pageUrls opt-in = full image links, e.g. Library of Congress cartoons (11-21)
const ls={get:k=>{try{return localStorage.getItem(P+k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(P+k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(P+k)}catch(e){}}};
if(C.migrate)C.migrate(ls);
/* Short path (Fynn, 12-02): opt-in with ?short=1 (remembered on this Chromebook for this page; ?short=0 turns it off).
   For kids who need an easier way through: writing boxes become check-only, 3 answer choices, shorter read timers and
   lockouts. Same activity id and turn-in, so the teacher's M clears; the turn-in says "Short path" on the dashboard.
   Without ?short=1 nothing changes. */
const SPM="(short path · no writing)";
const SP=(()=>{try{const q=new URLSearchParams(location.search).get("short");if(q==="1")localStorage.setItem(P+"short","1");if(q==="0")localStorage.removeItem(P+"short");return localStorage.getItem(P+"short")==="1"}catch(e){return false}})();
if(SP){
  C.parts.forEach(p=>{if(!p.check2&&!p.noWrite){p.noWrite=true;p._sp=true}
    [p.check,p.check2].forEach(c=>{if(c&&c.wrong&&c.wrong.length>2)c.wrong=c.wrong.slice(0,2)})});
  C.readSeconds=Math.max(4,Math.round((C.readSeconds||8)/2));
  if(C.pageSeconds){const ps={};Object.keys(C.pageSeconds).forEach(k=>ps[k]=Math.max(4,Math.round(C.pageSeconds[k]/2)));C.pageSeconds=ps}
  if(C.lockSeconds)C.lockSeconds=Math.min(C.lockSeconds,4);C.lockSteps=null;
  if(C.qReadWps){C.qReadWps*=2;C.qMin=4}
  C.validate=s=>{if(!s.name)return{text:"Type your first name + last initial (like Jordan M.) at the top of the questions.",focus:"studentName"};
    const mc=s.parts.find(p=>!s.checkDone(p.n));if(mc)return{text:"Get the check right for part "+mc.n+" first.",part:mc.n};
    const m2=s.parts.find(p=>p.check2&&!s.check2Done(p.n));if(m2)return{text:"Get the second check right for part "+m2.n+" first.",part:m2.n};return null};
  const build=C.buildAnswers;
  C.buildAnswers=function(s){const a=build.call(this,s)||{};Object.keys(a).forEach(k=>{if(String(a[k]).includes(SPM))delete a[k]});
    a["Short path"]="Yes — easier version (3 choices, no writing)";return a};
  const addBanner=()=>{const m=document.querySelector("main");if(!m||document.getElementById("spBanner"))return;const b=document.createElement("p");b.id="spBanner";b.className="welcome";b.style.display="block";
    b.textContent="⚡ Short version: 3 choices, no writing.";m.prepend(b)};
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",addBanner);else addBanner();
}
let read=new Set();try{read=new Set((JSON.parse(ls.get("read")||"[]")||[]).map(Number))}catch(e){}
const parts=C.parts.map((p,i)=>Object.assign({n:i+1},p));
const partOf=pg=>parts.find(p=>pg>=p.from&&pg<=p.to);
const checkDone=i=>ls.get("check"+i)==="1";
const tries=i=>Number(ls.get("tries"+i)||0);
// Multiple-choice-only pages (Fynn, 11-06): a part with "check2" swaps its writing box for a second check.
const has2=i=>!!(parts[i-1]&&parts[i-1].check2);
const check2Done=i=>ls.get("check2_"+i)==="1";
const tries2=i=>Number(ls.get("tries2_"+i)||0);
// Check-only parts (Fynn, 11-29): a part with "noWrite" has just its reading check, no writing box.
const noW=i=>!!(parts[i-1]&&parts[i-1].noWrite);
const answer=i=>noW(i)?(checkDone(i)?(parts[i-1]._sp?SPM:"✓"):""):has2(i)?(check2Done(i)?"✓":""):($("answer"+i)?$("answer"+i).value:(ls.get("answer"+i)||""));
const partDone=i=>checkDone(i)&&answer(i).trim()!=="";
// Predict, Then See (Fynn, 11-16): a part with "predict" asks for a prediction (no wrong answer) on predict.page before the reveal pages open.
const predOf=i=>ls.get("pred"+i);const predDone=i=>!(parts[i-1]&&parts[i-1].predict)||predOf(i)!==null;
// Junk writing ("idk", blanks left as ___) is caught before "Next part", not only at Turn in (Fynn, 11-03).
const junk=i=>{const a=$("answer"+i);return a&&window.classJunkStop&&a.value.trim()?window.classJunkStop(a,{quiet:true}):""};
let cur=1,timer=null,lockTimer=null,locked=false;
// Test T. (the teacher checking the page) can flip anywhere, no read timer, no locks (Fynn, 11-03).
const TT=()=>!!(window.classIsTestT&&window.classIsTestT());
/* Opt-in (Fynn, 11-15): C.qReadWps = choices wait until the question has had time to be read;
   C.lockSteps = longer lockout on each miss; part.must = the written answer has to use a fact from the page.
   C.qDuringRead (Fynn, 11-15) = the first question's wait runs during the page timer, not after it. */
const qKey=(n,k)=>(k===2?"qr2_":"qr")+n;
const qWords=c=>(String(c.q).replace(/<[^>]+>/g," ")+" "+[c.right,...c.wrong].join(" ")).split(/\s+/).filter(Boolean).length;
const qLeft={},qTimer={};
const qWaiting=(p,k)=>{if(!C.qReadWps||TT())return false;const key=qKey(p.n,k);return ls.get(key)!=="1"};
function startQ(p,k){const key=qKey(p.n,k),el=$((k===2?"qw2_":"qw1_")+p.n);if(!el)return;
  if(!qWaiting(p,k)){el.textContent="";return}if(qTimer[key])return;
  const c=k===2?p.check2:p.check;qLeft[key]=Math.max(C.qMin||8,Math.round(qWords(c)/C.qReadWps));
  const tick=()=>{el.textContent="⏳ Read the question and all the choices · "+qLeft[key]+" sec"};tick();
  qTimer[key]=setInterval(()=>{qLeft[key]--;if(qLeft[key]<=0){clearInterval(qTimer[key]);ls.set(key,"1");el.textContent="";renderChoices(p);refresh()}else tick()},1000);
  renderChoices(p)}
function stopQ(){Object.keys(qTimer).forEach(k=>{if(ls.get(k)!=="1"){clearInterval(qTimer[k]);delete qTimer[k]}})}
const mustProblem=i=>{const p=parts[i-1];if(!p||!p.must||TT())return "";const a=$("answer"+i);if(!a)return "";
  const v=" "+a.value.toLowerCase().replace(/[’']/g,"'")+" ";
  return p.must.groups.every(g=>g.some(w=>v.includes(w.toLowerCase())))?"":p.must.msg};

/* ---------- build the right-hand cards ---------- */
const qcol=$("flipCards");
parts.forEach(p=>{
  const s=document.createElement("section");s.className="card qcard question flip-part";s.id="q"+p.n;s.hidden=true;
  s.innerHTML='<span class="stamp">Done</span><p class="case-tag"><span class="num">Part '+p.n+'</span> '+p.ref+'</p><h3>'+p.title+'</h3>'
   +(p.predict?'<div class="check predict" id="pred'+p.n+'" hidden><p class="tag">'+(p.predict.tag||"Predict · no wrong answer")+'</p><p class="q">'+p.predict.q+'</p><div class="choices" id="pchoices'+p.n+'"></div><p class="fb" id="pfb'+p.n+'" aria-live="polite"></p></div>':'')
   +'<p class="flip-wait" id="wait'+p.n+'"></p>'
   +'<div class="check" id="check'+p.n+'" hidden><p class="tag">'+p.check.tag+'</p><p class="q">'+p.check.q+'</p><p class="qwait" id="qw1_'+p.n+'" aria-live="polite"></p><div class="choices" id="choices'+p.n+'"></div><p class="fb" id="fb'+p.n+'" aria-live="polite"></p></div>'
   +(p.check2?'<div class="flip-write" id="write'+p.n+'"><div class="check check2"><p class="tag">'+p.check2.tag+'</p><p class="q">'+p.check2.q+'</p><p class="qwait" id="qw2_'+p.n+'" aria-live="polite"></p><div class="choices" id="choices2_'+p.n+'"></div><p class="fb" id="fb2_'+p.n+'" aria-live="polite"></p></div><p class="lockmsg" id="unlock'+p.n+'"></p></div>':
   p.noWrite?'<div class="flip-write" id="write'+p.n+'" hidden><p class="lockmsg" id="unlock'+p.n+'"></p></div>':
   '<div class="flip-write" id="write'+p.n+'"><label class="prompt" for="answer'+p.n+'">'+p.prompt+'</label><p class="stem">'+p.stem+'</p>'
   +(p.stemText?'<button class="stemBtn quiet" type="button" data-for="'+p.n+'">Use the sentence starter</button>':'')+'<textarea id="answer'+p.n+'" placeholder="'+p.placeholder.replace(/"/g,"&quot;")+'"></textarea><p class="lockmsg" id="unlock'+p.n+'"></p></div>');
  // Short path: the writing box is gone, but its fact file still shows (read-only) once the check is right.
  if(p._sp&&p.stem){const t=document.createElement("div");t.innerHTML=p.stem;const keep=[...t.children].filter(x=>/declass|fact|file/.test(x.className||""));
    if(keep.length){const k=document.createElement("div");k.className="flip-write sp-know";k.id="spk"+p.n;k.hidden=true;k.innerHTML='<p class="stem"></p>';keep.forEach(x=>k.firstChild.appendChild(x));s.appendChild(k)}}
  qcol.appendChild(s);
  // 11-30: when the stem area holds more than the starter (a "Know this" box, or only directions), tell the shared junk
  // note what the real starter is. Before, "Try this starter:" showed the whole Know-this box and "Use it" pasted it in.
  const ta=s.querySelector("#answer"+p.n),stemEl=s.querySelector(".flip-write .stem"),flat=x=>String(x||"").replace(/\s+/g," ").trim();
  if(ta&&stemEl&&p.stemText&&!flat(stemEl.textContent).includes(flat(p.stemText)))ta.dataset.starter=p.stemText;
});
qcol.addEventListener("click",e=>{const b=e.target.closest(".stemBtn");if(!b)return;const p=parts[Number(b.dataset.for)-1],t=$("answer"+p.n);if(t.disabled)return;if(!t.value.trim())t.value=p.stemText;else if(!t.value.includes(p.stemText))t.value=p.stemText+" "+t.value;t.focus();const k=t.value.indexOf("___");if(k>=0)t.setSelectionRange(k,k+3);ls.set("answer"+p.n,t.value);refresh()});
/* route strip */
const route=$("flipRoute");
parts.forEach(p=>{const li=document.createElement("li");li.id="r"+p.n;li.innerHTML='<a href="#" data-part="'+p.n+'"><span class="dot"><span>'+p.n+'</span></span><span>'+p.short+'<small>Page'+(p.to>p.from?'s ':' ')+p.from+(p.to>p.from?"–"+p.to:"")+'</small></span></a>';route.appendChild(li)});
{const li=document.createElement("li");li.id="rFinish";li.innerHTML='<a href="#finish"><span class="dot"><span>★</span></span><span>Turn in<small>Last step</small></span></a>';route.appendChild(li)}

/* ---------- saved text ---------- */
["studentName",...parts.map(p=>"answer"+p.n)].forEach(id=>{const el=$(id);if(!el)return;el.value=ls.get(id)||"";el.addEventListener("input",()=>{ls.set(id,el.value);refresh()})});

/* ---------- checks ---------- */
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
// 11-30: after a miss the choices always come back in a new order (a random mix could land on the same order again).
function mixNew(a,box){const prev=[...box.querySelectorAll(".choice")].map(b=>b.textContent).join("\u0001");let s=shuffle(a);for(let i=0;i<8&&a.length>1&&s.join("\u0001")===prev;i++)s=shuffle(a);return s}
function renderPredict(p){if(!p.predict)return;const box=$("pchoices"+p.n),f=$("pfb"+p.n),mine=predOf(p.n);box.innerHTML="";
  p.predict.options.forEach(t=>{const b=document.createElement("button");b.type="button";b.className="choice";b.textContent=t;
    if(mine!==null){b.disabled=true;if(t===mine)b.classList.add("picked")}else b.addEventListener("click",()=>{ls.set("pred"+p.n,t);renderPredict(p);refresh()});box.appendChild(b)});
  f.className=mine!==null?"fb ok":"fb";f.textContent=mine===null?"":checkDone(p.n)?(p.predict.after||"Compare: was your prediction right?"):(p.predict.locked||"Locked in. Keep reading to see what really happened.")}
function renderChoices(p){renderPredict(p);const c=p.check,box=$("choices"+p.n);
  const opts=checkDone(p.n)?[c.right]:mixNew([c.right,...c.wrong],box);box.innerHTML="";
  opts.forEach(t=>{const b=document.createElement("button");b.type="button";b.className="choice";b.textContent=t;
    if(checkDone(p.n)){b.classList.add("right");b.disabled=true}else{b.disabled=locked||qWaiting(p,1);b.addEventListener("click",()=>pick(p,t))}box.appendChild(b)});
  const f=$("fb"+p.n);if(checkDone(p.n)){f.className="fb ok";f.textContent=c.why}
  if(p.check2)renderChoices2(p)}
function renderChoices2(p){const c=p.check2,box=$("choices2_"+p.n),d=check2Done(p.n),open=checkDone(p.n)||TT();const opts2=d?[c.right]:mixNew([c.right,...c.wrong],box);box.innerHTML="";
  opts2.forEach(t=>{const b=document.createElement("button");b.type="button";b.className="choice";b.textContent=t;
    if(d){b.classList.add("right");b.disabled=true}else{b.disabled=locked||!open||qWaiting(p,2);b.addEventListener("click",()=>pick(p,t,2))}box.appendChild(b)});
  const f=$("fb2_"+p.n);if(d){f.className="fb ok";f.textContent=c.why}}
function pick(p,t,k){const two=k===2,c=two?p.check2:p.check,f=$(two?"fb2_"+p.n:"fb"+p.n);
  if(two)ls.set("tries2_"+p.n,String(tries2(p.n)+1));else ls.set("tries"+p.n,String(tries(p.n)+1));
  if(t===c.right){ls.set(two?"check2_"+p.n:"check"+p.n,"1");if(window.classProgress){classProgress.total(parts.reduce((n,x)=>n+(x.check?1:0)+(x.check2?1:0),0));classProgress.step((two?"c2-":"c1-")+p.n,(two?tries2(p.n):tries(p.n))===1)}renderChoices(p);refresh();const a=$("answer"+p.n);if(a&&!C.noAutoFocus)a.focus({preventScroll:true});return}
  f.className="fb no";if(window.classRush)classRush.answer(false);
  if(C.lockSeconds){locked=true;renderChoices(p);const miss=two?tries2(p.n):tries(p.n);let left=C.lockSteps?C.lockSteps[Math.min(miss,C.lockSteps.length)-1]:C.lockSeconds;const tick=()=>{f.textContent=C.wrongText(c,left)};tick();clearInterval(lockTimer);
    lockTimer=setInterval(()=>{left--;if(left<=0){clearInterval(lockTimer);locked=false;renderChoices(p);f.textContent=C.wrongText(c,0)}else tick()},1000)}
  else{renderChoices(p);f.textContent=C.wrongText(c,0)}
  refresh()}

/* ---------- page flow ---------- */
function blocker(pg){ // why you can't leave page pg yet ("" = free to go on)
  if(TT())return "";
  const p=partOf(pg);
  if(!read.has(pg))return "read";
  if(p.predict&&p.predict.page===pg&&!predDone(p.n))return "predict";
  if(p.check.page===pg&&!checkDone(p.n))return "check";
  if(pg===p.to&&!partDone(p.n))return checkDone(p.n)?"write":"check";
  if(pg===p.to&&junk(p.n))return "junk";
  if(pg===p.to&&mustProblem(p.n))return "fact";
  return "";}
function maxOpen(){for(let pg=1;pg<=N;pg++)if(blocker(pg))return pg;return N}
function show(pg,scroll){
  cur=Math.max(1,Math.min(N,pg));ls.set("at",String(cur));
  const p=partOf(cur),im=$("flipImg");
  // Opt-in text pages (Fynn, 11-16): C.htmlPages = {pageNumber: "<html>"} shows a written page in place of a scan.
  const hp=C.htmlPages&&C.htmlPages[cur];
  if(C.htmlPages){let hb=$("flipHtml");if(!hb){hb=document.createElement("div");hb.id="flipHtml";hb.className="flip-html";im.parentNode.appendChild(hb)}
    hb.hidden=!hp;hb.innerHTML=hp||"";im.hidden=!!hp;im.style.display=hp?"none":"";const z=$("flipZoom");if(z)z.hidden=!!hp;const cp=document.querySelector(".flip-cap");if(cp)cp.hidden=!!hp}
  if(!hp){im.src=img(cur);im.alt=(C.alts&&C.alts[cur-1]?C.alts[cur-1]+" ":"")+"("+C.title+", reader page "+cur+" of "+N+")"}
  if(cur<N&&!(C.htmlPages&&C.htmlPages[cur+1])){const pre=new Image();pre.src=img(cur+1)}
  parts.forEach(x=>{$("q"+x.n).hidden=x.n!==p.n});
  clearInterval(timer);stopQ();
  if(!read.has(cur)&&TT()){read.add(cur);ls.set("read",JSON.stringify([...read]))}
  if(!read.has(cur)){let left=(C.pageSeconds&&C.pageSeconds[cur])||C.readSeconds;
    const tick=()=>{$("flipTimer").textContent="Read this page · "+left+" sec"};tick();
    timer=setInterval(()=>{left--;if(left<=0){clearInterval(timer);read.add(cur);ls.set("read",JSON.stringify([...read]));$("flipTimer").textContent="";refresh()}else tick()},1000)}
  else $("flipTimer").textContent="";
  renderChoices(p);
  refresh();
  if(scroll){const top=$("flipReader").getBoundingClientRect().top+scrollY-70;if(Math.abs(scrollY-top)>40)scrollTo({top,behavior:"smooth"})}
}
function refresh(){
  const p=partOf(cur),b=blocker(cur),c=p.check;
  $("flipPos").textContent="Reader page "+cur+" of "+N;
  $("flipPart").textContent="Part "+p.n+" · "+p.short;
  // check visibility: on its page, or any time after it's done / passed
  const showCheck=cur>=c.page||checkDone(p.n)||TT();
  if(C.qReadWps){if(showCheck&&(read.has(c.page)||C.qDuringRead)&&!checkDone(p.n))startQ(p,1);if(p.check2&&checkDone(p.n)&&!check2Done(p.n))startQ(p,2)}
  $("check"+p.n).hidden=!showCheck;
  if(p.predict)$("pred"+p.n).hidden=!(cur>=p.predict.page||predOf(p.n)!==null||TT());
  $("wait"+p.n).textContent=showCheck?"":"Read the pages in order. This part's reading check is on reader page "+c.page+".";
  $("wait"+p.n).hidden=showCheck;
  const a=$("answer"+p.n),done=checkDone(p.n);
  if(a)a.disabled=!done&&!TT();const sb=$("q"+p.n).querySelector(".stemBtn");if(sb)sb.disabled=!done;$("unlock"+p.n).textContent=done||TT()?"":C.lockedText;
  {const k=$("spk"+p.n);if(k)k.hidden=!(done||TT())}
  $("write"+p.n).hidden=noW(p.n)||!(done||(cur===p.to&&(!C.oneAtATime||checkDone(p.n)))||TT());  // C.oneAtATime opt-in (Fynn, 11-16): next question shows after the first is right
  // nav
  // "Next page" only shows while this part still has more pages to read.
  // On a part's last (or only) page, the way forward is "Next part" under the question.
  const last=cur===N,partEnd=cur===p.to;
  const n1=$("flipNext");n1.hidden=partEnd;n1.disabled=!!b;n1.textContent="Next page →";
  const n2=$("flipNext2");n2.disabled=!!b&&b!=="junk"&&b!=="fact";n2.textContent=last?"Go to Turn in ↓":partEnd?"Next part →":"Next page →";
  ["flipBack","flipBack2"].forEach(id=>{$(id).disabled=cur===1});
  const why={read:"Read this page first. Next opens in a few seconds.",predict:"Make your prediction to go on. There's no wrong answer.",check:"Get the reading check right to go on.",write:p.check2?"Get the second check right to go on.":"Write your answer for this part to go on.",junk:"Fix your answer for this part to go on (see the note under the box).",fact:"","":last?"All pages done. Turn in your work below.":""}[b];
  $("flipWhy").textContent=why;$("flipWhy").hidden=!why;
  // progress marks
  const mo=maxOpen();
  parts.forEach(x=>{const d=partDone(x.n);$("r"+x.n).classList.toggle("done",d);$("r"+x.n).classList.toggle("current",x.n===p.n);
    const a2=$("r"+x.n).querySelector("a");a2.setAttribute("aria-disabled",x.from>mo?"true":"false");$("q"+x.n).classList.toggle("is-done",d)});
  $("rFinish").classList.toggle("done",/Turned in/.test($("submitBtn").textContent));
}
function next(){const bk=blocker(cur);if(bk==="junk"&&window.classJunkStop){window.classJunkStop($("answer"+partOf(cur).n));return}if(bk==="fact"){$("flipWhy").textContent=mustProblem(partOf(cur).n);$("flipWhy").hidden=false;$("answer"+partOf(cur).n).focus();return}if(bk)return;if(cur===N){$("finish").scrollIntoView({behavior:"smooth",block:"start"});return}show(cur+1,true)}
function back(){if(cur>1)show(cur-1,true)}
["flipNext","flipNext2"].forEach(id=>$(id).addEventListener("click",next));
["flipBack","flipBack2"].forEach(id=>$(id).addEventListener("click",back));
route.addEventListener("click",e=>{const a=e.target.closest("a[data-part]");if(!a)return;e.preventDefault();const p=parts[Number(a.dataset.part)-1];if(p.from<=maxOpen())show(p.from,true)});
document.addEventListener("keydown",e=>{if(e.target.matches("input,textarea"))return;if(e.key==="ArrowRight")next();if(e.key==="ArrowLeft")back();if(e.key==="Escape")closeBig()});

/* ---------- make page bigger ---------- */
function openBig(){$("flipBigImg").src=img(cur);$("flipBigImg").alt=$("flipImg").alt;$("flipBig").hidden=false;$("flipBigClose").focus()}
function closeBig(){$("flipBig").hidden=true}
$("flipZoom").addEventListener("click",openBig);$("flipImg").addEventListener("click",openBig);
$("flipBigClose").addEventListener("click",closeBig);$("flipBig").addEventListener("click",e=>{if(e.target.id==="flipBig")closeBig()});

/* ---------- start over / turn in ---------- */
// Stays locked after turn-in (Fynn, 11-22): a reload or "Start over" never reopens Turn in or the writing boxes. Test T. is never locked.
const turnedIn=()=>ls.get("turnedIn")==="1"&&!TT();
function lockTurnedIn(){const btn=$("submitBtn");btn.disabled=true;btn.textContent="Turned in ✓";
  ["studentName",...parts.map(p=>"answer"+p.n)].forEach(id=>{const el=$(id);if(el)el.readOnly=true});
  document.querySelectorAll(".stemBtn").forEach(x=>x.disabled=true)}
$("clearBtn").addEventListener("click",()=>{if(turnedIn()){const st=$("submitStatus");st.className="status success";st.textContent="You already turned this in. ✓ Nothing more to do here.";return}if(!confirm(C.clearConfirm))return;if(TT())ls.del("turnedIn");
  ["studentName","read","at",...parts.flatMap(p=>["answer"+p.n,"check"+p.n,"tries"+p.n,"check2_"+p.n,"tries2_"+p.n,"qr"+p.n,"qr2_"+p.n,"pred"+p.n])].forEach(k=>ls.del(k));(C.clearExtra||[]).forEach(k=>ls.del(k));location.reload()});
$("submitBtn").addEventListener("click",async()=>{const status=$("submitStatus"),btn=$("submitBtn");status.className="status";if(turnedIn()){lockTurnedIn();return}
  const st={name:$("studentName").value.trim(),parts,checkDone,tries,check2Done,tries2,answer:i=>answer(i).trim(),mustProblem,predict:i=>predOf(i)||""};
  if(TT()&&!st.name)st.name="Test T.";
  const err=TT()?null:C.validate(st);if(err){status.textContent=err.text;status.classList.add("error");if(err.focus)$(err.focus).focus();if(err.part){const p=parts[err.part-1];if(p.from<=maxOpen())show(Math.min(Math.max(p.check.page,p.from),maxOpen()),true)}return}
  btn.disabled=true;status.textContent="Sending your work…";
  try{const r=await classTurnIn(C.api,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({studentName:st.name,assignmentId:C.assignmentId,answers:C.buildAnswers(st)})});
    const res=await r.json();if(!r.ok)throw new Error(res.error||"Could not send your work.");
    status.textContent=C.successText;status.classList.add("success");btn.textContent="Turned in ✓";if(!TT()){ls.set("turnedIn","1");lockTurnedIn()}refresh()}
  catch(err){status.textContent=err instanceof Error?err.message:"Could not turn in your work. Try again.";status.classList.add("error");btn.disabled=false}});

/* ---------- start (re-entry) ---------- */
const saved=Number(ls.get("at")||0),startAt=Math.min(saved||1,maxOpen());
const any=read.size||parts.some(p=>checkDone(p.n)||answer(p.n).trim());
if(any){let w=$("welcome");if(!w){w=document.createElement("p");w.className="welcome";w.id="welcome";w.setAttribute("role","status");document.querySelector("main").prepend(w)}w.style.display="block";
  w.textContent=turnedIn()?"Welcome back — you already turned this in. ✓":parts.every(p=>partDone(p.n))?"Welcome back — every part is done. Check your name and press Turn in.":"Welcome back — your work was saved. You're on reader page "+startAt+" of "+N+"."}
show(startAt,false);
if(turnedIn()){lockTurnedIn();const st=$("submitStatus");if(st){st.className="status success";st.textContent=C.successText}refresh()}
/* ---------- Test T. skip bar (shared/turnin.js) ---------- */
try{(window.classTestHooks=window.classTestHooks||[]).push({
  count:()=>N,index:()=>cur-1,
  label:i=>{const p=partOf(i+1);return "Part "+p.n+" · "+p.short},
  go:i=>show(i+1,true),
  solve:()=>{const p=partOf(cur);if(p.predict&&predOf(p.n)===null)ls.set("pred"+p.n,p.predict.options[0]);ls.set(qKey(p.n,1),"1");ls.set(qKey(p.n,2),"1");if(p.check2&&checkDone(p.n))ls.set("check2_"+p.n,"1");ls.set("check"+p.n,"1");locked=false;clearInterval(lockTimer);renderChoices(p);refresh()}
});if(window.classTestSkip)window.classTestSkip.refresh()}catch(e){}
})();
