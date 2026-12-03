// READING SUPPORT (Fynn, 12-03): some students get an easier-to-read version of every assignment.
// The easy version is a separate page in the same folder (easy.html). Same activity id, same questions, same
// standard, same turn-in, so the teacher dashboard shows it in the usual column. Just shorter sentences and
// everyday words (about a 2nd–3rd grade reading level) with teen topics, never babyish.
//
// PRIVACY: no student name is ever written into this site (it's public). Fynn turns reading support on for a
// student ON THAT STUDENT'S CHROMEBOOK with teacher-submissions/reading-support.html (teacher code needed).
// The name is saved only in that Chromebook's browser, under "site-reading-support". A classmate who types the
// same name on a different Chromebook gets the normal page.
//
// HOW A PAGE USES IT: in the <head> of the normal page (index.html), after shared/turnin.js:
//   <script src="../../shared/reading-support.js" data-easy="easy.html"></script>
// If the signed-in student has reading support on this Chromebook, the page swaps to easy.html right away
// (keeping ?redo=1 and the rest of the link). Fynn can preview any easy version with ?easy=1 on the normal link.
(function () {
  "use strict";
  var KEY = "site-reading-support";
  function shortName(raw) {
    if (typeof window.classShortName === "function") return window.classShortName(raw);
    var w = String(raw || "").trim().split(/\s+/).filter(Boolean);
    if (!w.length) return "";
    var first = w[0].charAt(0).toUpperCase() + w[0].slice(1).replace(/\.+$/, "");
    return w.length === 1 ? first : first + " " + w[w.length - 1].charAt(0).toUpperCase() + ".";
  }
  var norm = function (n) { return shortName(n).toLowerCase(); };
  function names() { try { var v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function save(list) { try { if (list.length) localStorage.setItem(KEY, JSON.stringify(list)); else localStorage.removeItem(KEY); } catch (e) {} }
  function isOn(name) { var n = norm(name); return !!n && names().some(function (x) { return norm(x) === n; }); }
  function signedIn() { try { return localStorage.getItem("site-student-name") || ""; } catch (e) { return ""; } }

  window.classReadingSupport = {
    names: names,
    isOn: isOn,
    signedIn: signedIn,
    turnOn: function (name) { var s = shortName(name); if (s && !isOn(s)) { var l = names(); l.push(s); save(l); } return s; },
    turnOff: function (name) { var n = norm(name); save(names().filter(function (x) { return norm(x) !== n; })); }
  };

  var me = document.currentScript, easy = me && me.getAttribute("data-easy");
  if (!easy) return;
  var q = new URLSearchParams(location.search);
  if (q.get("easy") === "0") return;
  var test = typeof window.classIsTestT === "function" && window.classIsTestT();
  if (q.get("easy") === "1" || (!test && isOn(signedIn()))) {
    q.delete("easy");
    var rest = q.toString();
    location.replace(easy + (rest ? "?" + rest : "") + location.hash);
  }
})();
