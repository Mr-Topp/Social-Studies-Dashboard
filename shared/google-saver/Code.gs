/**
 * CLASS TURN-IN SAVER  (Google Apps Script)
 * Saves every student turn-in as one row in this Google Sheet,
 * and lets the teacher dashboard read them back.
 *
 * SETUP (one time, about 5 minutes):
 *  1. Make a new Google Sheet in your school account. Name it "Class Turn-ins".
 *  2. In the sheet: Extensions > Apps Script. Delete what's there, paste this whole file, click Save.
 *  3. Project Settings (gear icon) > Script Properties > Add script property:
 *        Property: TEACHER_CODE     Value: the same code you type into the dashboard
 *     Use 4 random words (like "pickle radio canyon seven"), not a short code.
 *     (The code lives only here, never in the public website.)
 *  4. Deploy > New deployment > type "Web app".
 *        Execute as: Me      Who has access: Anyone
 *     Click Deploy, allow access, and copy the Web app URL (ends in /exec).
 *  5. Paste that URL into GOOGLE_SAVER_URL at the top of shared/turnin.js.
 *
 * If you ever edit this script: Deploy > Manage deployments > pencil > Version: New version > Deploy.
 * (That keeps the same URL.)
 */

var SHEET_NAME = "Turn-ins";
// Columns are found by their header name, never by position, so the sheet's layout can change safely.
// This is the layout Teacher Tools and the AI grader use too (see teacher-submissions/AI-GRADING.md).
var HEADERS = ["Key", "Turned in", "Student", "Class", "Activity ID", "Activity", "Kind", "Page", "Source", "Answers"];
var MAX_ANSWER_CHARS = 45000; // a Google Sheets cell holds 50,000 characters

function doGet() {
  return json({ ok: true, message: "Turn-in saver is running." });
}

function doPost(e) {
  var body;
  try { body = JSON.parse((e && e.postData && e.postData.contents) || "{}"); }
  catch (err) { return json({ ok: false, error: "Your work did not save. Try again." }); }

  try {
    if (body.action === "submit") return json(submit(body));
    if (body.action === "list")   return json(list(body));
    if (body.action === "version") return json({ ok: true, layout: "by-name" }); // columns found by header name
    if (body.action === "import") return json(importRows(body));
    if (body.action === "working")      return json(working(body));
    if (body.action === "working_list") return json(workingList(body));
    if (body.action === "gallery_add")  return json(galleryAdd(body));
    if (body.action === "gallery_list") return json(galleryList(body));
    if (body.action === "arena_post")  return json(arenaPost(body));
    if (body.action === "arena_event") return json(arenaEvent(body));
    return json({ ok: false, error: "Unknown request." });
  } catch (err) {
    return json({ ok: false, error: "The turn-in sheet had a problem. Try again in a minute." });
  }
}

// ---------- Students turning in ----------
function submit(b) {
  var name = clean(b.studentName, 40);
  if (!/^\S+ [A-Z]\.$/.test(name)) return { ok: false, error: "Type your first name and last initial, like Jordan M." };
  var id = String(b.assignmentId || "").trim();
  if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id)) return { ok: false, error: "This activity is missing its name. Tell your teacher." };

  var answers = JSON.stringify(b.answers == null ? {} : b.answers);
  if (answers.length > MAX_ANSWER_CHARS) answers = answers.slice(0, MAX_ANSWER_CHARS) + "…(cut off)";

  var rec = {
    submittedAt: new Date().toISOString(), studentName: name, course: clean(b.course, 30), assignmentId: id,
    assignmentTitle: clean(b.assignmentTitle, 120), kind: clean(b.kind || "turn-in", 20), page: clean(b.page, 200), source: "student"
  };
  withLock(function (sh) { sh.appendRow(toRow(cols(sh), rec, answers)); });
  // Turned in: their "working on it" lines for this activity aren't needed anymore.
  if (rec.kind !== "progress") try { clearWorking(name, id); } catch (err) {}
  return { ok: true, saved: true };
}

// ---------- Work in progress (Fynn, 2026-12-01) ----------
// While a student works, their activity sends a short update: how many questions they've answered,
// how many were right on the first try, and any writing so far. ONE line per student + activity + part
// on the "Working" tab, updated in place (never piles up). Turning the activity in clears its lines.
// The dashboard shows these as yellow "4 of 9" boxes, and the next day as a partial grade.
var WORK_SHEET = "Working";
var WORK_HEADERS = ["Key", "Updated", "Student", "Class", "Activity ID", "Part", "Answered", "First-try right", "Total", "Writing", "Answers"];
var WORK_KEEP_DAYS = 120;
function workSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(WORK_SHEET) || ss.insertSheet(WORK_SHEET);
  if (sh.getLastRow() === 0) { sh.appendRow(WORK_HEADERS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, WORK_HEADERS.length).setFontWeight("bold"); }
  return sh;
}
function num(v, max) { v = Math.floor(Number(v)); return isFinite(v) && v >= 0 ? Math.min(v, max) : 0; }
function working(b) {
  var name = clean(b.studentName, 40);
  if (!/^\S+ [A-Z]\.$/.test(name)) return { ok: false, error: "name" };
  var id = String(b.assignmentId || "").trim();
  if (!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id)) return { ok: false, error: "id" };
  var part = clean(b.part, 120) || "main";
  var answers = JSON.stringify(b.answers && typeof b.answers === "object" ? b.answers : {});
  if (answers.length > 12000) answers = "{}";
  var key = name.toLowerCase() + "|" + id + "|" + part;
  var row = [key, new Date().toISOString(), name, clean(b.course, 30), id, part,
             num(b.answered, 999), num(b.right, 999), b.total == null || b.total === "" ? "" : num(b.total, 999), num(b.writing, 99), answers].map(safeCell);
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    var sh = workSheet(), found = sh.getRange("A:A").createTextFinder(key).matchEntireCell(true).findNext();
    if (found && found.getRow() > 1) sh.getRange(found.getRow(), 1, 1, row.length).setValues([row]);
    else sh.appendRow(row);
  } finally { lock.releaseLock(); }
  return { ok: true };
}
function clearWorking(name, id) {
  var start = name.toLowerCase() + "|" + id + "|";
  var lock = LockService.getScriptLock(); lock.waitLock(15000);
  try {
    var sh = workSheet(), n = sh.getLastRow();
    if (n < 2) return;
    var keys = sh.getRange(2, 1, n - 1, 1).getValues();
    for (var i = keys.length - 1; i >= 0; i--) if (String(keys[i][0]).indexOf(start) === 0) sh.deleteRow(i + 2);
  } finally { lock.releaseLock(); }
}
function workingList(b) {
  if (!codeOk(b.code)) return { ok: false, error: "That teacher code is not right. (After 10 wrong tries it locks for 15 minutes.)" };
  var sh = workSheet(), n = sh.getLastRow();
  if (n < 2) return { ok: true, working: [] };
  var v = sh.getRange(2, 1, n - 1, WORK_HEADERS.length).getValues(), cutoff = Date.now() - WORK_KEEP_DAYS * 864e5, out = [], old = [];
  v.forEach(function (r, i) {
    var at = toIso(r[1]);
    if (new Date(at).getTime() < cutoff) { old.push(i + 2); return; }
    var ans; try { ans = JSON.parse(r[10] || "{}"); } catch (e) { ans = {}; }
    out.push({ updatedAt: at, studentName: unCell(r[2]), course: unCell(r[3]), assignmentId: unCell(r[4]), part: unCell(r[5]),
               answered: Number(r[6]) || 0, right: Number(r[7]) || 0, total: r[8] === "" ? null : Number(r[8]), writing: Number(r[9]) || 0, answers: ans });
  });
  // Old lines (from finished units) are tidied away so the tab stays small.
  if (old.length) { var lock = LockService.getScriptLock(); if (lock.tryLock(5000)) try { for (var j = old.length - 1; j >= 0; j--) sh.deleteRow(old[j]); } finally { lock.releaseLock(); } }
  return { ok: true, working: out };
}

// ---------- Teacher dashboard ----------
function list(b) {
  if (!codeOk(b.code)) return { ok: false, error: "That teacher code is not right. (After 10 wrong tries it locks for 15 minutes.)" };
  var sh = sheet(), n = sh.getLastRow();
  if (n < 2) return { ok: true, submissions: [] };
  var c = cols(sh), values = sh.getRange(2, 1, n - 1, sh.getLastColumn()).getValues();
  return { ok: true, submissions: values.map(function (v) { return toRecord(v, c); }) };
}

// Copies turn-ins from the old site into this sheet, skipping ones already here.
function importRows(b) {
  if (!codeOk(b.code)) return { ok: false, error: "That teacher code is not right." };
  var rows = Array.isArray(b.rows) ? b.rows.slice(0, 500) : [];
  var added = 0, skipped = 0;
  withLock(function (sh) {
    var have = {}, n = sh.getLastRow(), c = cols(sh);
    if (n >= 2) sh.getRange(2, 1, n - 1, sh.getLastColumn()).getValues().forEach(function (v) { have[keyOf(toRecord(v, c))] = true; });
    var out = [];
    rows.forEach(function (r) {
      var rec = {
        submittedAt: toIso(r.submittedAt), studentName: clean(r.studentName, 40), course: clean(r.course, 30),
        assignmentId: clean(r.assignmentId, 80), assignmentTitle: clean(r.assignmentTitle, 120), kind: "turn-in", page: "",
        source: "old site", answers: r.answers == null ? {} : r.answers
      };
      var k = keyOf(rec);
      if (!rec.studentName || !rec.assignmentId || have[k]) { skipped++; return; }
      have[k] = true; added++;
      var a = JSON.stringify(rec.answers); if (a.length > MAX_ANSWER_CHARS) a = a.slice(0, MAX_ANSWER_CHARS) + "…(cut off)";
      out.push(toRow(c, rec, a));
    });
    if (out.length) sh.getRange(sh.getLastRow() + 1, 1, out.length, out[0].length).setValues(out);
  });
  return { ok: true, added: added, skipped: skipped };
}

// ---------- Class arena (live leaderboard + head-to-head moves) ----------
// Kept in fast temporary memory (CacheService, up to 6 hours), not in the sheet.
// Final scores still arrive through normal turn-ins.
var ARENA_TTL = 21600; // 6 hours
function arenaKey(b) {
  var g = String(b.game || "").replace(/[^a-z0-9-]/g, "").slice(0, 80);
  var r = String(b.room || "").replace(/[^a-z0-9-]/gi, "").slice(0, 40);
  if (!g || !r) return "";
  return "arena:" + g + ":" + r;
}
function arenaLoad(key) {
  var raw = CacheService.getScriptCache().get(key);
  try { return raw ? JSON.parse(raw) : { players: {}, events: [] }; } catch (e) { return { players: {}, events: [] }; }
}
function arenaSave(key, st) {
  var raw = JSON.stringify(st);
  while (raw.length > 95000 && st.events.length) { st.events.shift(); raw = JSON.stringify(st); }
  CacheService.getScriptCache().put(key, raw, ARENA_TTL);
}
function arenaPost(b) {
  var key = arenaKey(b), name = clean(b.name, 40);
  if (!key) return { ok: false, error: "Arena needs a game and room." };
  if (!/^\S+ [A-Z]\.$/.test(name)) return { ok: false, error: "Type your first name and last initial, like Jordan M." };
  var now = Date.now(), since = Number(b.since) || 0, out = {};
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var st = arenaLoad(key);
    var extra = JSON.stringify(b.extra || {}); if (extra.length > 600) extra = "{}";
    st.players[name] = { score: Math.max(-1e9, Math.min(1e9, Number(b.score) || 0)), stage: clean(b.stage, 60), extra: JSON.parse(extra), t: now };
    var names = Object.keys(st.players);
    if (names.length > 60) { names.sort(function (x, y) { return st.players[x].t - st.players[y].t; }); delete st.players[names[0]]; }
    arenaSave(key, st);
    out.players = Object.keys(st.players).map(function (n) { var p = st.players[n]; return { name: n, score: p.score, stage: p.stage, extra: p.extra, active: now - p.t < 120000 }; });
    out.events = st.events.filter(function (e) { return e.t > since && (e.to === name || e.to === "*") && e.from !== name; });
  } finally { lock.releaseLock(); }
  return { ok: true, now: now, players: out.players, events: out.events };
}
function arenaEvent(b) {
  var key = arenaKey(b), from = clean(b.from, 40), to = clean(b.to, 40) || "*";
  if (!key || !/^\S+ [A-Z]\.$/.test(from)) return { ok: false, error: "Arena move not allowed." };
  var data = JSON.stringify(b.data || {}); if (data.length > 600) data = "{}";
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var st = arenaLoad(key);
    st.events.push({ t: Date.now(), from: from, to: to, kind: clean(b.kind, 30), data: JSON.parse(data) });
    if (st.events.length > 300) st.events = st.events.slice(-300);
    arenaSave(key, st);
  } finally { lock.releaseLock(); }
  return { ok: true };
}

// ---------- Helpers ----------
function sheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);
  if (sh.getLastRow() === 0) { sh.appendRow(HEADERS); sh.setFrozenRows(1); sh.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold"); }
  return sh;
}
function withLock(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { fn(sheet()); } finally { lock.releaseLock(); }
}
// After 10 wrong teacher codes in 15 minutes, every code is refused for 15 minutes, so nobody can sit and guess.
function codeOk(code) {
  var cache = CacheService.getScriptCache(), fails = Number(cache.get("codefail") || 0);
  if (fails >= 10) return false;
  var real = PropertiesService.getScriptProperties().getProperty("TEACHER_CODE");
  var ok = !!real && String(code || "").trim() === String(real).trim();
  if (!ok) cache.put("codefail", String(fails + 1), 900);
  return ok;
}
// Header name -> column number. "Type" is the old name for "Kind".
function cols(sh) {
  var c = {}, head = sh.getRange(1, 1, 1, Math.max(1, sh.getLastColumn())).getValues()[0];
  head.forEach(function (h, i) { h = String(h).trim(); if (h && !(h in c)) c[h] = i; });
  if (!("Kind" in c) && ("Type" in c)) c.Kind = c.Type;
  return c;
}
function toRecord(v, c) {
  var get = function (h) { return h in c ? v[c[h]] : ""; }, raw = get("Answers"), answers;
  try { answers = JSON.parse(raw || "{}"); } catch (e) { answers = { text: String(raw) }; }
  return { submittedAt: toIso(get("Turned in")), studentName: unCell(get("Student")), course: unCell(get("Class")),
           assignmentId: unCell(get("Activity ID")), assignmentTitle: unCell(get("Activity")),
           kind: unCell(get("Kind")) || "turn-in", page: unCell(get("Page")), answers: answers };
}
// One sheet row, each value in its named column. Columns the sheet doesn't have are skipped.
function toRow(c, rec, answersText) {
  var width = 0; Object.keys(c).forEach(function (h) { width = Math.max(width, c[h] + 1); });
  var row = new Array(width).fill(""), set = function (h, val) { if (h in c) row[c[h]] = safeCell(val); };
  set("Key", keyOf(rec)); set("Turned in", rec.submittedAt); set("Student", rec.studentName); set("Class", rec.course);
  set("Activity ID", rec.assignmentId); set("Activity", rec.assignmentTitle); set("Kind", rec.kind);
  set("Page", rec.page || ""); set("Source", rec.source || ""); set("Answers", answersText);
  return row;
}
function keyOf(r) { return String(r.submittedAt).slice(0, 16) + "|" + String(r.studentName).toLowerCase() + "|" + r.assignmentId; }
function toIso(v) { var d = v instanceof Date ? v : new Date(v); return isNaN(d) ? String(v || "") : d.toISOString(); }
function clean(v, max) { return String(v == null ? "" : v).replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max); }
// Stop typed text like "=IMPORTXML(...)" from running as a formula.
function safeCell(v) { v = String(v); return /^[=+\-@]/.test(v) ? "'" + v : v; }
function unCell(v) { return String(v == null ? "" : v); }
function json(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }


// ---------------- CLASS GALLERY (Fynn 12-04) ----------------
// The Unit 6 project pages (shared/exhibit-project.js) save each turned-in poster/exhibit here so every class can see
// them all week on the "Class gallery" tab. NO names: "Key" is a scrambled number made on the student's Chromebook.
// One row per student per project (a redo replaces it). Rows older than 30 days are tidied away.
var GALLERY_SHEET = "Gallery";
function gallerySheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(GALLERY_SHEET);
  if (!sh) { sh = ss.insertSheet(GALLERY_SHEET); sh.appendRow(["Key", "Project", "Updated", "Poster"]); sh.setFrozenRows(1); }
  return sh;
}
function galleryAdd(b) {
  var project = String(b.project || ""), k = String(b.k || ""), poster = String(b.poster || "");
  if (!/^[a-z0-9-]{3,60}$/.test(project) || !/^x[a-z0-9]{1,12}$/.test(k)) return { ok: false, error: "Gallery needs a project and key." };
  if (poster.length > 4000) return { ok: false, error: "Too big." };
  try { JSON.parse(poster); } catch (e) { return { ok: false, error: "Bad poster." }; }
  var lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    var sh = gallerySheet(), rows = sh.getDataRange().getValues(), now = new Date(), old = now.getTime() - 30 * 864e5;
    for (var r = rows.length - 1; r >= 1; r--) {
      if ((rows[r][0] === k && rows[r][1] === project) || (rows[r][2] instanceof Date && rows[r][2].getTime() < old)) sh.deleteRow(r + 1);
    }
    sh.appendRow([k, project, now, poster]);
  } finally { lock.releaseLock(); }
  return { ok: true };
}
function galleryList(b) {
  var project = String(b.project || "");
  if (!/^[a-z0-9-]{3,60}$/.test(project)) return { ok: false, error: "Gallery needs a project." };
  var rows = gallerySheet().getDataRange().getValues(), items = [];
  for (var r = rows.length - 1; r >= 1 && items.length < 300; r--) {
    if (rows[r][1] === project) items.push({ k: rows[r][0], t: rows[r][2] instanceof Date ? rows[r][2].getTime() : 0, poster: rows[r][3] });
  }
  return { ok: true, items: items };
}
