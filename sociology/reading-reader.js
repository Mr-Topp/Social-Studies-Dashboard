'use strict';
/* Shared reader for the Sociology Unit 1 reading days.
   Each page keeps its readings in <script id="reading-data">. The data can be a plain
   list of readings, or {standard, standardText, goal, groups:[...]} so the page can show
   its standard and send it with the turn-in. */
const rawData=JSON.parse(document.getElementById('reading-data').textContent);
const groups=Array.isArray(rawData)?rawData:rawData.groups;
const meta=Array.isArray(rawData)?{}:rawData;
const $=id=>document.getElementById(id);
const total=groups.reduce((n,g)=>n+g.questions.length,0);
let misses={},groupIndex=0,questionIndex=0,completed=0,correct=false,ready=false,timer=null,focusImage=null,previousOrder='';

/* ---- Today's goal box + Iowa standards (in the page header) ---- */
(function(){
 if(!meta.standard)return;
 const header=document.querySelector('header');if(!header)return;
 const old=header.querySelector('.standard');if(old)old.remove();
 const box=header.querySelector('.gr-wrap')||header,spot=box.querySelector('.head-links');
 if(meta.goal){const g=document.createElement('p');g.className='goal';const gb=document.createElement('b');gb.textContent="Today's goal:";g.append(gb,document.createTextNode(' '+meta.goal));box.insertBefore(g,spot)}
 const d=document.createElement('details');d.className='std-details';
 const sm=document.createElement('summary');sm.textContent='Iowa standards for today';
 const p=document.createElement('p');const b=document.createElement('b');b.textContent='Standard '+meta.standard;
 p.append(b,document.createTextNode(' — '+(meta.standardText||'')));d.append(sm,p);box.insertBefore(d,spot);
})();

/* ---- Save progress on this device (one save per page) ---- */
const STORE='socReader:v1:'+location.pathname.replace(/index\.html$/,'');
const SIG=groups.map(g=>g.questions.length).join('-');
let savedPos={g:0,q:0},finished=false;
function save(){try{localStorage.setItem(STORE,JSON.stringify({sig:SIG,g:savedPos.g,q:savedPos.q,completed,misses,finished,reflection:($('reflection')||{}).value||'',name:($('turnName')||{}).value||''}))}catch(e){}}
function loadSaved(){try{const s=JSON.parse(localStorage.getItem(STORE));if(s&&s.sig===SIG&&s.completed>=0&&s.completed<=total)return s}catch(e){}return null}
function clearSaved(){try{localStorage.removeItem(STORE)}catch(e){}}

function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function openImage(src,alt){$('large').src=src;$('large').alt=alt;$('zoom').showModal()}
function renderChoices(){const q=groups[groupIndex].questions[questionIndex];const options=shuffle(q.choices.map((text,i)=>({text,correct:i===q.answer})));if(options.map(o=>o.text).join('|')===previousOrder)options.push(options.shift());previousOrder=options.map(o=>o.text).join('|');$('choices').replaceChildren();options.forEach((option,i)=>{const button=document.createElement('button');button.type='button';button.className='choice';button.disabled=!ready;const letter=document.createElement('span');letter.className='letter';letter.textContent=String.fromCharCode(65+i);const text=document.createElement('span');text.textContent=option.text;button.append(letter,text);button.onclick=()=>choose(option.correct);$('choices').append(button)})}
function unlockAfter(seconds,retry){clearInterval(timer);if(window.classIsTestT&&window.classIsTestT()){ready=true;$('lock').hidden=true;$('choices').querySelectorAll('button').forEach(b=>b.disabled=false);return}ready=false;$('choices').querySelectorAll('button').forEach(b=>b.disabled=true);$('lock').hidden=false;let left=seconds;function label(){const prefix=retry?'Look again.':focusImage?'Look closely.':'Read first.';$('lock').textContent=prefix+' Choices open in '+left+' seconds.'}label();timer=setInterval(()=>{if(document.hidden){$('lock').textContent='Reading time pauses while this tab is hidden.';return}if(focusImage&&(!focusImage.complete||!focusImage.naturalWidth)){$('lock').textContent='Waiting for the picture to load.';return}left--;label();if(left<=0){clearInterval(timer);ready=true;$('lock').hidden=true;$('choices').querySelectorAll('button').forEach(b=>b.disabled=false)}},1000)}
function nextPosition(){let g=groupIndex,q=questionIndex+1;if(q>=groups[g].questions.length){g++;q=0}return {g,q}}
function choose(isCorrect){if(!ready||correct)return;const q=groups[groupIndex].questions[questionIndex];if(!isCorrect){const k=groupIndex+'-'+questionIndex;misses[k]=(misses[k]||0)+1}if(isCorrect){correct=true;completed++;if(window.classProgress){classProgress.total(total);classProgress.step(groupIndex+'-'+questionIndex,!misses[groupIndex+'-'+questionIndex])}$('feedback').textContent='That fits. '+q.explain;$('feedback').className='fb ok';$('next').disabled=false;$('bar').value=completed;$('questionProgress').textContent=completed+' of '+total+' questions done';$('choices').querySelectorAll('button').forEach(b=>b.disabled=true);savedPos=nextPosition();save()}else{$('feedback').textContent='Not quite. '+(q.hint||(focusImage?'Look at the marked picture and read its words again.':'Read the text again.'))+' The choices are mixed up now.';$('feedback').className='fb no';if(window.classRush)classRush.answer(false);ready=false;renderChoices();unlockAfter(3,true);save()}}
function evidenceFor(q){return q.comicImage||q.image||(Array.isArray(q.images)&&q.images.length===1?q.images[0]:null)}
function focusEvidence(q){focusImage=null;const buttons=[...$('scans').children];buttons.forEach(b=>b.classList.remove('focus-comic'));const src=evidenceFor(q);$('evidenceHint').hidden=true;if(!src)return;const index=groups[groupIndex].images.findIndex(i=>i.src===src);const button=buttons[index];if(!button)return;focusImage=button.querySelector('img');button.classList.add('focus-comic');const kind=(groups[groupIndex].images[index]||{}).kind;$('evidenceHint').textContent=kind==='comic'?'Use the marked picture.':'Use the marked page.';$('evidenceHint').hidden=false;const box=$('scans');box.scrollTop=button.offsetTop-box.offsetTop;}
function showQuestion(first){clearInterval(timer);correct=false;ready=false;const g=groups[groupIndex],q=g.questions[questionIndex];$('within').textContent='Question '+(questionIndex+1)+' of '+g.questions.length+' for this reading';$('question').textContent=q.question;$('feedback').textContent='';$('feedback').className='fb';$('next').disabled=true;const last=questionIndex===g.questions.length-1;$('next').textContent=last?(groupIndex===groups.length-1?'Finish reading':'Next reading'):'Next question · same reading';$('questionProgress').textContent=completed+' of '+total+' questions done';$('bar').value=completed;focusEvidence(q);renderChoices();unlockAfter(first?8:4,false)}
function showGroup(){const g=groups[groupIndex];$('progressText').textContent='Reading '+(groupIndex+1)+' of '+groups.length;$('readingTitle').textContent=g.title;$('helpText').textContent=g.summary;$('helpText').hidden=false;$('toggleHelp').setAttribute('aria-expanded','true');$('toggleHelp').textContent='Hide reading help';$('scans').replaceChildren();g.images.forEach((image,i)=>{if(image.text){/* short text panel (a case file) instead of a scan */const panel=document.createElement('div');panel.className='text-panel';panel.innerHTML=image.text;$('scans').append(panel);return}const button=document.createElement('button');button.type='button';button.setAttribute('aria-label','Enlarge picture '+(i+1));if(image.kind==='comic')button.classList.add('comic');const img=document.createElement('img');img.src=image.src;img.alt=image.alt;button.append(img);button.onclick=()=>openImage(image.src,image.alt);$('scans').append(button)});$('scans').scrollTop=0;showQuestion(true)}
function showFinish(){clearInterval(timer);$('intro').hidden=true;$('work').hidden=true;$('finish').hidden=false}
function start(){clearInterval(timer);clearSaved();misses={};groupIndex=0;questionIndex=0;completed=0;finished=false;savedPos={g:0,q:0};previousOrder='';$('bar').value=0;if($('reflection'))$('reflection').value='';$('intro').hidden=true;$('finish').hidden=true;$('work').hidden=false;showGroup()}
function resume(s){clearInterval(timer);misses=s.misses||{};completed=s.completed;finished=!!s.finished||completed>=total;savedPos={g:s.g,q:s.q};previousOrder='';$('bar').value=completed;if($('reflection'))$('reflection').value=s.reflection||'';if(finished){showFinish();return}groupIndex=Math.min(s.g,groups.length-1);questionIndex=Math.min(s.q,groups[groupIndex].questions.length-1);$('intro').hidden=true;$('finish').hidden=true;$('work').hidden=false;showGroup()}
$('start').onclick=start;$('restart').onclick=()=>{if(confirm('Start over? This clears your answers on this device.'))start()};
$('next').onclick=()=>{if(!correct)return;questionIndex++;if(questionIndex<groups[groupIndex].questions.length){showQuestion(false);return}groupIndex++;questionIndex=0;if(groupIndex===groups.length){finished=true;save();showFinish();const fx=$('reflection')||$('turnName');if(fx)fx.focus();return}showGroup()};
$('toggleHelp').onclick=()=>{const hide=!$('helpText').hidden;$('helpText').hidden=hide;$('toggleHelp').setAttribute('aria-expanded',String(!hide));$('toggleHelp').textContent=hide?'Reading help':'Hide reading help'};
$('close').onclick=()=>$('zoom').close();$('zoom').addEventListener('click',e=>{if(e.target===$('zoom'))$('zoom').close()});$('print').onclick=()=>window.print();
if($('reflection'))$('reflection').addEventListener('input',save);

/* ---- Welcome back: pick up where the student stopped ---- */
(function(){
 const s=loadSaved();if(!s||!(s.completed>0||s.finished))return;
 const intro=$('intro'),startBtn=$('start');
 const note=document.createElement('p');note.className='resume-note';note.setAttribute('role','status');
 note.textContent=(s.finished||s.completed>=total)?'Welcome back — you finished all '+total+' questions. '+($('reflection')?'Write your final thought and turn it in.':'Type your name and turn it in.'):'Welcome back — you’re on question '+(s.completed+1)+' of '+total+'.';
 intro.insertBefore(note,startBtn);
 startBtn.textContent='Keep going';startBtn.onclick=()=>resume(s);
 const over=document.createElement('button');over.type='button';over.className='secondary';over.textContent='Start over';over.style.marginLeft='8px';
 over.onclick=()=>{if(confirm('Start over? This clears your answers on this device.'))start()};
 startBtn.after(over);
})();

/* ---- Turn in to the teacher dashboard (one turn-in per reading day) ---- */
(function(){
 const fin=$('finish');if(!fin)return;
 const folder=(location.pathname.replace(/\/index\.html$/,'/').split('/').filter(Boolean).slice(-1)[0]||'reading').replace(/\.html$/,'');
 const id='sociology-'+folder;
 const t=document.title.replace(/\s*\|\s*/,' · ').replace(/^Day (\d+) Sociology/,'Day $1');
 const wrap=document.createElement('div');wrap.className='turnin-box';
 wrap.innerHTML='<h3>Turn in your work</h3><label for="turnName">Your name: first name + last initial (like Jordan M.)</label><input id="turnName" type="text" autocomplete="off"><div class="actions"><button id="turnBtn" class="primary" type="button">Turn in to my teacher</button></div><p id="turnMsg" aria-live="polite"></p>';
 const printBtn=$('print');fin.insertBefore(wrap,printBtn);
 const s=loadSaved();if(s&&s.name)$('turnName').value=s.name;
 $('turnName').addEventListener('input',save);
 $('turnBtn').onclick=async()=>{
  const msg=$('turnMsg'),btn=$('turnBtn');
  const raw=$('turnName').value.trim(),name=window.classShortName?window.classShortName(raw):raw;
  if(!/^\S+ [A-Z]\.$/.test(name)){msg.style.color='#b42318';msg.textContent='Type your first name and last initial, like Jordan M.';$('turnName').focus();return}
  const ref=($('reflection')&&$('reflection').value||'').trim();
  if($('reflection')&&ref.split(/\s+/).filter(Boolean).length<5){msg.style.color='#b42318';msg.textContent='Write your final thought (at least one full sentence) before turning in.';$('reflection').focus();return}
  const junk=($('reflection')&&window.classJunkStop)?window.classJunkStop($('reflection')):'';if(junk){msg.style.color='#19364b';msg.textContent=junk;return}
  const answers={'Standard':meta.standard||'','First-try correct':'','Reading':t};let n=0,ft=0;
  groups.forEach((g,gi)=>g.questions.forEach((q,qi)=>{const m=misses[gi+'-'+qi]||0;n++;if(!m)ft++;answers['Q'+n+': '+q.question]=m?('Correct after '+m+' wrong '+(m===1?'try':'tries')):'Correct on first try'}));
  answers['First-try correct']=ft+' of '+n;if($('reflection'))answers['Final thought']=ref;
  btn.disabled=true;msg.style.color='#475467';msg.textContent='Turning in...';
  try{
   if(!window.classTurnIn)throw new Error('The turn-in system did not load. Refresh the page and try again.');
   const r=await window.classTurnIn('https://fynn-class-assignment-submissions-20261024.neotboy.chatgpt.site/api/submit',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({studentName:name,assignmentId:id,assignmentTitle:t,answers})});
   const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||'Your work did not save. Try again.');
   msg.style.color='#067647';msg.textContent='Turned in! Your teacher can see your work. You can print a copy below.';btn.textContent='Turned in';
  }catch(e){btn.disabled=false;msg.style.color='#b42318';msg.textContent=(e&&e.message)||'Could not turn in. Try again.'}
 };
})();

/* ---- Progress route + "Done" stamp (display only: reads the state above, changes nothing) ---- */
(function(){
 const nav=$('route');if(!nav)return;
 const ol=nav.querySelector('ol')||nav.appendChild(document.createElement('ol'));
 const ends=[];let sum=0;groups.forEach(g=>{sum+=g.questions.length;ends.push(sum)});
 function step(num,label,small){const li=document.createElement('li');const s=document.createElement('span');s.className='step';
  const dot=document.createElement('span');dot.className='dot';const n=document.createElement('span');n.textContent=num;dot.append(n);
  const t=document.createElement('span');const l=document.createElement('span');l.className='label';l.textContent=label;t.append(l);
  if(small){const sm=document.createElement('small');sm.textContent=small;t.append(sm)}
  s.title=label;s.append(dot,t);li.append(s);ol.append(li);return li}
 const steps=groups.map((g,i)=>step(String(i+1),g.title,g.questions.length+(g.questions.length===1?' question':' questions')));
 const hasRef=!!$('reflection'),thought=hasRef?step('✎','Final thought','Last sentence'):null,turn=step('★','Turn in','Last step'),extra=hasRef?2:1;
 const many=steps.length+extra>6;
 function fit(){nav.classList.toggle('compact',many||(window.innerWidth<=700&&steps.length+extra>5))}
 fit();window.addEventListener('resize',fit);
 const hand=document.querySelector('.question-card');
 function update(){
  const onWork=!$('work').hidden,onFinish=!$('finish').hidden;
  const saved=(!onWork&&!onFinish&&loadSaved())||null,count=Math.max(completed,saved?saved.completed||0:0);
  steps.forEach((li,i)=>{const here=onWork&&i===groupIndex;li.classList.toggle('done',count>=ends[i]);li.classList.toggle('current',here);if(here)li.firstChild.setAttribute('aria-current','step');else li.firstChild.removeAttribute('aria-current')});
  const ref=$('reflection'),wrote=!ref||!!ref.value.trim(),sent=!!($('turnBtn')&&$('turnBtn').textContent==='Turned in');
  if(thought){thought.classList.toggle('done',onFinish&&wrote);thought.classList.toggle('current',onFinish&&!wrote)}turn.classList.toggle('done',sent);
  turn.classList.toggle('current',onFinish&&wrote&&!sent);
  if(hand)hand.classList.toggle('is-done',onWork&&correct);
 }
 /* Mark the right answer green after a correct pick. */
 $('choices').addEventListener('click',e=>{const b=e.target.closest('.choice');setTimeout(()=>{if(b&&correct&&b.isConnected)b.classList.add('right');update()},0)});
 ['click','input','change'].forEach(t=>document.addEventListener(t,()=>setTimeout(update,60)));
 /* When the reading or the finish card opens, scroll it up under the progress strip. */
 const toTop=el=>{const y=el.getBoundingClientRect().top+window.scrollY-nav.offsetHeight-10;if(window.scrollY>y+2||el.getBoundingClientRect().top>window.innerHeight*0.45)window.scrollTo({top:Math.max(0,y),behavior:'instant'})};
 new MutationObserver(()=>{['work','finish'].forEach(id=>{const el=$(id);if(el&&!el.hidden&&el.dataset.shown!=='1'){el.dataset.shown='1';toTop(el)}else if(el&&el.hidden)el.dataset.shown=''})}).observe(document.body,{attributes:true,subtree:true,attributeFilter:['hidden']});
 const mo=new MutationObserver(update);
 ['intro','work','finish'].forEach(id=>$(id)&&mo.observe($(id),{attributes:true,attributeFilter:['hidden']}));
 ['questionProgress','turnMsg','progressText'].forEach(id=>$(id)&&mo.observe($(id),{childList:true,characterData:true,subtree:true}));
 update();
})();

/* ---- Test T. skip bar (shared/turnin.js): jump to any question or the finish ---- */
(function(){
 const flat=[];groups.forEach((g,gi)=>g.questions.forEach((q,qi)=>flat.push({gi,qi,label:g.title+' · Q'+(qi+1)})));
 const onFinish=()=>!$('finish').hidden;
 try{(window.classTestHooks=window.classTestHooks||[]).push({
  count:()=>flat.length+1,
  index:()=>onFinish()?flat.length:$('work').hidden?0:Math.max(0,flat.findIndex(f=>f.gi===groupIndex&&f.qi===questionIndex)),
  label:i=>i<flat.length?flat[i].label:'Finish + turn in',
  go:i=>{if(i>=flat.length){finished=true;save();showFinish();return}
   const f=flat[i],newGroup=f.gi!==groupIndex||$('work').hidden;groupIndex=f.gi;questionIndex=f.qi;
   $('intro').hidden=true;$('finish').hidden=true;$('work').hidden=false;if(newGroup)showGroup();else showQuestion(false)},
  solve:()=>{if($('work').hidden||correct)return;ready=true;choose(true)}
 });if(window.classTestSkip)window.classTestSkip.refresh()}catch(e){}
})();
