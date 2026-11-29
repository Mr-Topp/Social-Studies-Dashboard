/* Locked book pages (Fynn, 11-28).
   The comic pages live in Mr. Toppert's Linn-Mar-only Drive folder. Chrome won't let this github page pull
   locked Drive pictures in by itself (even when the student is signed in), so every Drive page picture on this
   page is fetched through his "Reader Pages" Google web app instead.
   First visit on a device: one "Unlock pages" tap → Google checks for a Linn-Mar sign-in → straight back here.
   Load this BEFORE the reader's other scripts. Pages keep their normal drive.google.com/thumbnail?id=… links. */
(function(){
"use strict";
var PAGES_URL="https://script.google.com/macros/s/AKfycbzSAbXKr3d3duKPUrB7ZE1wX3j1XMFlYwgpJoCubRSrqjOvC1IUBIzzw-cwyzq2hfPN/exec";   // Reader Pages · Who has access: Anyone (sends pages only with a valid pass)
var UNLOCK_URL="https://script.google.com/a/macros/linnmar.k12.ia.us/s/AKfycbxYbc5GyPJa3QwuV1PNny52VhHsCxBUqNcRWlYsBcMtX6-L0N4wPWymO30RuyuJDuE1/exec"; // Reader Pages · Who has access: Anyone within Linn-Mar
var KEY="readerPass";
var DRIVE=/drive\.google\.com\/thumbnail\?id=([A-Za-z0-9_-]+)/;
var BLANK="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
var desc=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,"src");

// 1) A fresh pass coming back from Google sits in the address bar after "#rp=". Save it, then tidy the address.
var m=/[#&]rp=([^&]+)/.exec(location.hash||"");
if(m){try{localStorage.setItem(KEY,decodeURIComponent(m[1]))}catch(e){}
  try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}}
function pass(){try{return localStorage.getItem(KEY)||""}catch(e){return ""}}

// 2) Fetch pages (each one once per visit; repeat requests share the same trip).
var cache={},trips={};
function get(id){
  if(cache[id])return Promise.resolve(cache[id]);
  if(trips[id])return trips[id];
  trips[id]=fetch(PAGES_URL,{method:"POST",body:JSON.stringify({a:"page",id:id,t:pass()})})
    .then(function(r){return r.json()})
    .then(function(d){delete trips[id];if(d&&d.ok){cache[id]=d.src;return d.src}var er=new Error("page");er.why=(d&&d.why)||"bad";throw er},
          function(e){delete trips[id];throw e});
  return trips[id];
}

// 3) The help box (each reader already has #loginHelp). Built here so the words always match what's going on.
var unlockShown=false;
function box(){return document.getElementById("loginHelp")}
function backUrl(){return location.href.split("#")[0]}
function showUnlock(){
  var b=box();if(!b||unlockShown)return;unlockShown=true;
  b.innerHTML='🔒 <b>One quick step:</b> tap <b>Unlock pages</b>. Google checks that you\'re signed in with your Linn-Mar school account, then brings you right back here. Your work stays saved. '+
    '<a class="rp-btn" href="'+UNLOCK_URL+'?back='+encodeURIComponent(backUrl())+'">Unlock pages</a>';
  b.hidden=false;
}
function showTrouble(id){
  var b=box();if(!b||unlockShown)return;
  b.innerHTML='This page didn\'t load. Check your internet, then <a href="#" class="rp-retry">try again</a>. Still stuck? '+
    '<a href="https://drive.google.com/file/d/'+id+'/view" target="_blank" rel="noopener">Open this page in Google Drive</a>.';
  b.querySelector(".rp-retry").addEventListener("click",function(e){e.preventDefault();b.hidden=true;
    document.querySelectorAll("img[data-rp-id]").forEach(function(im){if(im.isConnected&&im.getAttribute("data-rp-done")!=="1")route(im,im.getAttribute("data-rp-id"))})});
  b.hidden=false;
}
function hideHelp(){var b=box();if(b&&!unlockShown)b.hidden=true}

// 4) Swap a Drive page picture for the copy from Reader Pages.
function route(img,id){
  img.setAttribute("data-rp-id",id);img.removeAttribute("data-rp-done");
  desc.set.call(img,BLANK);img.classList.add("rp-loading");
  if(!pass()){showUnlock();return}
  get(id).then(function(src){
    if(img.getAttribute("data-rp-id")!==id)return;           // reader already moved to another page
    desc.set.call(img,src);img.classList.remove("rp-loading");img.setAttribute("data-rp-done","1");hideHelp();
  },function(e){
    if(img.getAttribute("data-rp-id")!==id)return;
    if(e&&e.why==="pass"){try{localStorage.removeItem(KEY)}catch(_){}showUnlock()}else showTrouble(id);
  });
}

// img.src = "...drive..." (how the readers flip pages, make pages bigger, and preload the next page)
Object.defineProperty(HTMLImageElement.prototype,"src",{configurable:true,enumerable:true,
  get:function(){return desc.get.call(this)},
  set:function(v){var mm=DRIVE.exec(String(v));if(mm){route(this,mm[1]);return}
    this.removeAttribute("data-rp-id");desc.set.call(this,v)}});

// <img src="...drive..."> written straight into the page or added later as HTML
function scan(root){
  if(root.tagName==="IMG")check(root);
  if(root.querySelectorAll)root.querySelectorAll("img[src*='drive.google.com/thumbnail']").forEach(check);
}
function check(img){var mm=DRIVE.exec(img.getAttribute("src")||"");if(mm)route(img,mm[1])}
new MutationObserver(function(list){list.forEach(function(r){
  if(r.type==="attributes")check(r.target);else r.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n)})})})
  .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]});
document.addEventListener("DOMContentLoaded",function(){scan(document)});

// Loading look + button style
var st=document.createElement("style");
st.textContent="img.rp-loading{min-height:320px;background:linear-gradient(90deg,#ece8df,#f6f3ec,#ece8df);background-size:200% 100%;animation:rpPulse 1.2s linear infinite}"+
  "@keyframes rpPulse{to{background-position:-200% 0}}"+
  ".rp-btn{display:inline-block;margin:8px 0 2px;background:#1d4ed8;color:#fff!important;font-weight:800;padding:10px 18px;border-radius:10px;text-decoration:none}";
document.head.appendChild(st);
})();
