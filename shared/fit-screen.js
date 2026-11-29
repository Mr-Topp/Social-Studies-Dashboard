/* Fit to the screen (Fynn, 11-29-26: online games should never make students scroll).
   On short screens (a Chromebook with its browser bars shows about 1366 x 650), this shrinks the whole
   game a little so every button on the current screen fits without scrolling. Nothing moves or changes
   on bigger screens. Never shrinks below 72%, so text stays readable. The "Start over" link at the very
   bottom and the floating Read-to-me / Test T. buttons don't count. It re-checks whenever the screen changes.
   Add to a game with:  <script src="../shared/fit-screen.js" defer></script>  (fix the ../ for the folder). */
(function () {
  "use strict";
  var MIN = 0.72, RESERVE = 10, zoom = 1, timer = 0;
  var SEL = "button,a.btn,input,textarea,select,[role=button]";
  function skip(e) {
    if (e.closest("#testt-bar,.start-over-zone,#siteNotYou")) return true;
    if (e.id === "readAloudBtn" || e.id === "restartBtn") return true;
    var cs = getComputedStyle(e);
    if (cs.visibility === "hidden" || cs.position === "fixed" || !e.getClientRects().length) return true;
    // Buttons inside a box that scrolls on its own (a log, a long list) don't stretch the page.
    var eb = e.getBoundingClientRect().bottom;
    for (var a = e.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) {
      var o = getComputedStyle(a).overflowY;
      if ((o === "auto" || o === "scroll" || o === "hidden") && eb > a.getBoundingClientRect().bottom + 2) return true;
    }
    return false;
  }
  function lowest() {
    var low = 0, els = document.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (skip(e)) continue;
      var r = e.getBoundingClientRect(); if (!r.height) continue;
      var b = r.bottom + window.scrollY; if (b > low) low = b;
    }
    return low;
  }
  function setZoom(z) { document.documentElement.style.zoom = z >= 1 ? "" : String(z); }
  // Also not "fitting" if a button ends up hidden under the floating Read-to-me button.
  function underReadAloud() {
    var ra = document.getElementById("readAloudBtn"); if (!ra || !ra.getClientRects().length) return false;
    var R = ra.getBoundingClientRect(), els = document.querySelectorAll(SEL);
    for (var i = 0; i < els.length; i++) {
      var e = els[i]; if (e === ra || skip(e)) continue;
      var r = e.getBoundingClientRect();
      if (r.right > R.left + 4 && r.left < R.right - 4 && r.bottom > R.top + 4 && r.top < R.bottom - 4) return true;
    }
    return false;
  }
  function fits() { return lowest() <= window.innerHeight - RESERVE && !underReadAloud(); }
  // Finds the biggest size (72%-100%) where every button is on screen, by trying sizes (works with
  // pages whose parts are sized to the window, too).
  function fit() {
    timer = 0;
    if (!lowest()) return;
    setZoom(1);
    if (fits()) { zoom = 1; return; }
    var lo = MIN, hi = 1;
    setZoom(lo);
    if (!fits()) { zoom = lo; return; }               // even 72% isn't enough: stay at 72%
    for (var k = 0; k < 6; k++) { var mid = (lo + hi) / 2; setZoom(mid); if (fits()) lo = mid; else hi = mid; }
    zoom = Math.floor(lo * 100) / 100;
    setZoom(zoom);
  }
  function soon() { if (!timer) timer = setTimeout(fit, 60); }
  window.addEventListener("resize", soon);
  window.addEventListener("load", soon);
  document.addEventListener("DOMContentLoaded", function () {
    soon();
    try { new MutationObserver(soon).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "style"] }); } catch (e) {}
  });
  window.classFitScreen = { refit: function () { zoom = zoom || 1; fit(); }, zoom: function () { return zoom; } };
})();
