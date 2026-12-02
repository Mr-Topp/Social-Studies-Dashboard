/* Short path for the WWII graphic readings (Fynn, 12-02).
   Opt-in only: open the page with ?short=1 (remembered on this Chromebook; ?short=0 turns it off).
   - Days 2–3 (30 pages): 2 key pages per part instead of 5 (12 page questions instead of 30).
   - Days 4–5 stay at their 6 pages.
   - The written "U.S. connection" becomes a 3-choice question built from the same U.S. fact card.
   - 10-second page timer instead of 15.
   Same activity ids and turn-in, so the teacher's M clears; the turn-in says "Short path" on the dashboard.
   Without ?short=1 this file does nothing. Loads after the main reader script and swaps in a few of its functions. */
(function () {
  var on = false;
  try {
    var q = new URLSearchParams(location.search).get("short");
    if (q === "1") localStorage.setItem("wwii-short", "1");
    if (q === "0") localStorage.removeItem("wwii-short");
    on = localStorage.getItem("wwii-short") === "1";
  } catch (e) {}
  if (!on || typeof DAYS === "undefined") return;

  var SHORT_READ = 10;
  // Offsets from each day's first page. Picked so each part keeps the pages that carry the big idea + its U.S. question.
  var KEEP = {
    1: [[0, 1], [5, 7], [11, 14], [16, 18], [21, 24], [25, 28]],   // Maus II
    2: [[3, 4], [5, 6], [10, 12], [15, 17], [21, 24], [25, 29]]    // Anne Frank's Diary
  };
  // The U.S. connection as a check: [question, right, wrong, wrong]. Each one comes from that part's U.S. fact card.
  var US = {
    1: [
      ["By December 1942, what did the U.S. and the other Allies say in public?", "Germany was killing Jewish people on purpose.", "The camps were only work camps for soldiers.", "No one knew what was happening in the camps."],
      ["Why did the kapo think English would soon be worth something?", "U.S. and British planes were bombing Germany, and the Allies were winning.", "The U.S. had already freed every camp in Poland.", "Germany had made English its official language."],
      ["What did President Roosevelt create in January 1944?", "The War Refugee Board, to rescue people the Nazis wanted to kill.", "The draft, to send more soldiers to fight Japan.", "A law letting every refugee move to the U.S."],
      ["Why did the U.S. soldiers who freed camps like Dachau in 1945 matter?", "They saw the camps and could tell Americans the truth.", "They were the ones who first found Hitler.", "They kept the camps secret until after the war."],
      ["In 1944, what did U.S. official John McCloy decide about bombing the rail lines to Auschwitz?", "No. He said the planes were needed for military targets.", "Yes. The bombing stopped the trains for good.", "No. He said the camps had already been closed."],
      ["About how many Jews were sent from Hungary in summer 1944, mostly to Auschwitz?", "About 440,000.", "About 4,400.", "About 44,000."]
    ],
    2: [
      ["How did U.S. rules affect Jewish people trying to escape the Nazis?", "The rules limited how many people could come in.", "The U.S. let in everyone who asked for safety.", "The U.S. sent ships to bring every family over."],
      ["What did the U.S. do with the St. Louis in 1939?", "Turned away the ship full of Jewish people escaping the Nazis.", "Used the ship to bring U.S. soldiers to Europe.", "Let everyone on the ship stay in Florida."],
      ["The U.S. joined the war in 1941. Was Anne safe after that?", "No. The Nazi danger in Europe kept going.", "Yes. The Nazis stopped arresting Jewish people.", "Yes. U.S. soldiers reached Amsterdam that year."],
      ["People in the U.S. had food limits. How was Anne's life harder?", "Her family also had to hide to stay alive.", "Her family had no food limits at all.", "Her family could shop anywhere they wanted."],
      ["Why was Anne still hiding in 1943, even with the U.S. at war?", "The Nazis still ruled her country and took Jewish people away.", "The U.S. Army told her family to stay inside.", "The war was over, but no one had told them."],
      ["Even as the U.S. fought Germany, what did Anne's family fear most?", "Being found and taken away by the Nazis.", "Being drafted into the U.S. Army.", "Running out of books to read."]
    ],
    3: [
      ["What happened on December 7, 1941?", "Japan attacked the U.S. naval base at Pearl Harbor.", "Germany attacked Poland and started the war.", "The U.S. dropped the atomic bomb on Japan."],
      ["What did Congress do on December 8, 1941?", "Declared war on Japan after Roosevelt's speech.", "Voted to stay out of the war for good.", "Declared war on Germany but not on Japan."],
      ["When did the Nazi attacks on Jewish people begin?", "Years before the U.S. entered the war.", "Only after the U.S. entered the war.", "After the war was already over."],
      ["Which of these is one of Roosevelt's Four Freedoms?", "Freedom from want.", "Freedom to own land.", "Freedom from taxes."],
      ["How did the U.S. build up its military in World War II?", "With volunteers and the draft.", "Only with volunteers, never a draft.", "Only by hiring soldiers from Europe."],
      ["How did kids and other people at home help the war?", "They saved resources and collected supplies.", "They built warships at their schools.", "They stopped buying anything from stores."]
    ],
    4: [
      ["What did Norman Mineta later help pass?", "The Civil Liberties Act of 1988, which apologized and paid reparations.", "Executive Order 9066, which started the camps.", "A law that kept the camps open after the war."],
      ["What happened to Fred Korematsu's conviction in 1983?", "A federal court overturned it.", "The Supreme Court made it stronger.", "He was sent back to a camp."],
      ["What did Yuri Kochiyama become after her family was locked up?", "A civil rights activist.", "A camp guard.", "A U.S. senator."],
      ["What did Executive Order 9066 lead to?", "About 120,000 Japanese Americans forced from home and locked up.", "Japanese Americans being freed from the camps.", "Japanese Americans being sent to fight in Japan."],
      ["Why did sports and routines matter to kids in the camps?", "They helped kids feel normal behind barbed wire.", "The U.S. Army made them play every day.", "They let kids earn money to leave the camps."],
      ["Who were most of the Japanese Americans forced from their homes?", "U.S. citizens or people who had lived here for years.", "Soldiers from Japan's army.", "Spies caught working for Japan."]
    ]
  };

  var keep = function (dI, i) {
    var d = DAYS[dI];
    if (KEEP[dI]) return KEEP[dI][i].map(function (o) { return d.start + o; });
    var s = d.start + i * groupSize(d), out = [];
    for (var p = s; p < s + groupSize(d); p++) out.push(p);
    return out;
  };
  var allKeep = function (dI) { var out = []; for (var i = 0; i < DAYS[dI].checks.length; i++) out = out.concat(keep(dI, i)); return out; };
  var right = function (dI, p) { return PAGE_QUESTIONS[dI][p - DAYS[dI].start][1]; };
  var usKey = function (dI, i) { return "wwii-short-us-" + DAYS[dI].id + "-" + i; };
  var usTries = function (dI, i) { return Number(localStorage.getItem(usKey(dI, i) + "-tries") || 0); };
  var usDone = function (dI, i) { return localStorage.getItem(usKey(dI, i) + "-ok") === "1"; };

  // ---- swap in short versions of the reader's helpers ----
  window.sectionIsRead = sectionIsRead = function (dI, i) {
    try { var s = JSON.parse(localStorage.getItem(pageReadKey(dI, i)) || "[]"); return keep(dI, i).every(function (p) { return s.indexOf(p) >= 0; }); } catch (e) { return false; }
  };
  window.sectionHasAllCorrect = sectionHasAllCorrect = function (dI, i) {
    return keep(dI, i).every(function (p) { return getPageAnswer(dI, p) === right(dI, p); });
  };
  window.countPageCorrect = countPageCorrect = function (dI) {
    return allKeep(dI).filter(function (p) { return getPageAnswer(dI, p) === right(dI, p); }).length;
  };
  window.pageTotal = pageTotal = function (d) { return allKeep(DAYS.indexOf(d)).length; };

  window.updateReadState = updateReadState = function (secondsLeft) {
    secondsLeft = secondsLeft || 0;
    var d = DAYS[dayIndex], list = keep(dayIndex, checkIndex), k = list.indexOf(pageNow);
    var read = sectionRead.has(pageNow), allCorrect = sectionHasAllCorrect(dayIndex, checkIndex), correct = isCurrentCorrect();
    var done = list.filter(function (p) { return getPageAnswer(dayIndex, p) === right(dayIndex, p); }).length;
    $("currentPage").textContent = pageLabel(d, pageNow) + " · " + (k + 1) + " of " + list.length + " · " + done + " of " + list.length + " done" + (!read ? " · " + secondsLeft + " sec" : "");
    $("prevPage").disabled = k <= 0;
    $("nextPage").disabled = k >= list.length - 1 || !correct; $("nextPage").hidden = k >= list.length - 1;
    $("answerHelp").textContent = allCorrect ? "Reading answer correct. Now answer the U.S. question." : "Answer each reading question to unlock the U.S. question.";
    if (!read && !correct) $("pageFeedback").textContent = "Read the page. The choices open after " + SHORT_READ + " seconds.";
    paintChoices();
    paintUS();
  };

  window.setPage = setPage = function (n) {
    if (pageTimer) { clearInterval(pageTimer); pageTimer = null; }
    var list = keep(dayIndex, checkIndex);
    n = Number(n) || list[0];
    if (list.indexOf(n) < 0) {
      if (n <= list[0]) n = list[0];
      else if (n >= list[list.length - 1]) n = list[list.length - 1];
      else if (n > pageNow) n = list.filter(function (p) { return p > pageNow; })[0];
      else n = list.filter(function (p) { return p < pageNow; }).pop();
      if (n == null) n = list[0];
    }
    pageNow = n;
    var d = DAYS[dayIndex];
    $("pageImage").classList.toggle("day5-comic", !!d.pdfPreview);
    $("pageImage").src = d.preview ? "https://images.macmillan.com/folio-assets/interiors-images/9781250793348.IN" + String(pageNow).padStart(2, "0") + ".jpg" : d.pdfPreview ? "pages/day5-" + String(pageNow).padStart(3, "0") + ".jpg" : "pages/day" + (dayIndex + 1) + "-" + String(pageNow).padStart(3, "0") + ".jpg";
    $("pageImage").alt = (d.preview ? "Official publisher preview " : d.pdfPreview ? "Upright Smithsonian comic " : "Scanned ") + d.book + " " + pageLabel(d, pageNow);
    showPageQuestion();
    if (!sectionRead.has(pageNow) && testTOn()) { sectionRead.add(pageNow); localStorage.setItem(pageReadKey(dayIndex, checkIndex), JSON.stringify(Array.from(sectionRead))); }
    if (sectionRead.has(pageNow)) { updateReadState(0); return; }
    var at = pageNow, unlockAt = Date.now() + SHORT_READ * 1000;
    function tick() {
      if (pageNow !== at) return;
      var left = Math.max(0, Math.ceil((unlockAt - Date.now()) / 1000));
      if (left === 0) { sectionRead.add(at); localStorage.setItem(pageReadKey(dayIndex, checkIndex), JSON.stringify(Array.from(sectionRead))); clearInterval(pageTimer); pageTimer = null; updateReadState(0); }
      else updateReadState(left);
    }
    tick(); pageTimer = setInterval(tick, 1000);
  };

  var baseShowCheck = showCheck;
  window.showCheck = showCheck = function () {
    baseShowCheck();
    var d = DAYS[dayIndex], list = keep(dayIndex, checkIndex);
    sectionStart = list[0]; sectionEnd = list[list.length - 1];
    if (KEEP[dayIndex]) {
      var names = list.map(function (p) { return printedPage(d, p); });
      $("checkTitle").textContent = "Read pages " + names.join(" and ");
      $("pageRange").textContent = "Short version: only book pages " + names.join(" and ") + " for this part.";
    }
    paintUS(true);
    updateProgress();
  };
  // No writing to junk-check in the short version.
  var baseJunk = usJunk;
  window.usJunk = usJunk = function () { return US[dayIndex] ? "" : baseJunk(); };

  // ---- the U.S. question as 3 choices ----
  var card = $("grUsCard"), ta = $("usAnswer"), lab = card.querySelector('label[for="usAnswer"]');
  ta.hidden = true; if (lab) lab.hidden = true;
  var box = document.createElement("div"); box.className = "check";
  box.innerHTML = '<div class="choice-list" id="spUsChoices" role="group" aria-label="U.S. question choices"></div><p class="page-feedback" id="spUsFb" aria-live="polite"></p>';
  card.insertBefore(box, $("answerHelp"));
  var usOrder = [], usShuffle = function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  function paintUS(fresh) {
    var Q = US[dayIndex] && US[dayIndex][checkIndex];
    ta.hidden = !!Q; if (lab) lab.hidden = !!Q; box.hidden = !Q;
    if (!Q) return;
    $("usQuestionText").textContent = Q[0];
    var ok = usDone(dayIndex, checkIndex), open = sectionHasAllCorrect(dayIndex, checkIndex) || testTOn();
    if (fresh || !usOrder.length || usOrder.indexOf(Q[1]) < 0) usOrder = ok ? [Q[1]] : usShuffle([Q[1], Q[2], Q[3]]);
    if (ok) usOrder = [Q[1]];
    var list = $("spUsChoices"); list.innerHTML = "";
    usOrder.forEach(function (t) {
      var b = document.createElement("button"); b.type = "button"; b.className = "choice-option"; b.textContent = t;
      if (ok) { b.classList.add("correct"); b.disabled = true; } else { b.disabled = !open; b.addEventListener("click", function () { pickUS(t); }); }
      list.appendChild(b);
    });
    var fb = $("spUsFb");
    if (ok) { fb.className = "page-feedback success"; fb.textContent = "That is right."; }
    else if (!open) { fb.className = "page-feedback"; fb.textContent = ""; }
  }
  function pickUS(t) {
    var Q = US[dayIndex][checkIndex], k = usKey(dayIndex, checkIndex), fb = $("spUsFb");
    localStorage.setItem(k + "-tries", String(usTries(dayIndex, checkIndex) + 1));
    if (t === Q[1]) {
      localStorage.setItem(k + "-ok", "1");
      ta.value = Q[1]; saveCurrent();
      if (window.classProgress) try { classProgress.step("us-" + dayIndex + "-" + checkIndex, usTries(dayIndex, checkIndex) === 1); } catch (e) {}
      paintUS(); updateProgress(); document.dispatchEvent(new Event("change"));
    } else {
      fb.className = "page-feedback error"; fb.textContent = "Not yet. Read the U.S. fact card again. The choices were mixed up.";
      var before = usOrder.join("|"); usOrder = usShuffle([Q[1], Q[2], Q[3]]); if (usOrder.join("|") === before) usOrder.push(usOrder.shift());
      var keepFb = fb.textContent; paintUS(); fb.className = "page-feedback error"; fb.textContent = keepFb;
    }
  }
  // An old typed answer saved on this Chromebook doesn't count in the short version: the U.S. check has to be answered.
  var baseGet = getAnswer;
  window.getAnswer = getAnswer = function (i, part) {
    if (part === "us" && US[dayIndex] && localStorage.getItem(usKey(dayIndex, i) + "-ok") !== "1" && !testTOn()) return "";
    return baseGet(i, part);
  };

  // ---- short turn-in (runs instead of the long one) ----
  $("submitBtn").addEventListener("click", async function (e) {
    if (!US[dayIndex]) return;   // Day 1 has no short version: the normal turn-in runs
    e.stopImmediatePropagation(); e.preventDefault();
    var name = $("studentName").value.trim(), d = DAYS[dayIndex], status = $("status"), btn = $("submitBtn"), T = testTOn();
    status.className = "status";
    if (!name && T) name = "Test T.";
    if (!name) { status.textContent = "Type your name first."; status.classList.add("error"); $("studentName").focus(); return; }
    if (!T) {
      var miss = d.checks.findIndex(function (_, i) { return !sectionIsRead(dayIndex, i) || !sectionHasAllCorrect(dayIndex, i); });
      if (miss >= 0) { status.textContent = "Read and answer all " + pageTotal(d) + " reading questions first (part " + (miss + 1) + ")."; status.classList.add("error"); return; }
      var um = d.checks.findIndex(function (_, i) { return localStorage.getItem(usKey(dayIndex, i) + "-ok") !== "1"; });
      if (um >= 0) { status.textContent = "Answer the U.S. question for part " + (um + 1) + " first."; status.classList.add("error"); return; }
    }
    var usFirst = d.checks.filter(function (_, i) { return usTries(dayIndex, i) === 1; }).length;
    var ft = ftLoad(dayIndex), vals = allKeep(dayIndex).map(function (p) { return ft.done[p]; }).filter(function (v) { return v !== undefined; });
    var right1 = vals.filter(Boolean).length + usFirst, total = vals.length + d.checks.length;
    var answers = { Standard: STD[d.id] || "", "First-try correct": right1 + " of " + total, "Short path": "Yes — easier version (" + allKeep(dayIndex).length + " page questions + 6 U.S. checks, 3 choices, no writing)", "Questions on the page": [], "Writing check": "No writing (short path)" };
    d.checks.forEach(function (_, i) {
      var book = keep(dayIndex, i).map(function (p) { return pageLabel(d, p) + ": " + getPageAnswer(dayIndex, p); }).join("\n");
      var Q = US[dayIndex][i];
      answers["check" + (i + 1)] = "Book questions:\n" + book + "\nU.S. check: " + Q[0] + "\nPicked: " + (localStorage.getItem(usKey(dayIndex, i) + "-ok") === "1" ? Q[1] : "(not answered)") + " · tries: " + (usTries(dayIndex, i) || 0);
    });
    btn.disabled = true; status.textContent = "Sending…";
    try {
      var res = await classTurnIn(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: name, assignmentId: d.id, answers: answers }) });
      var result = await res.json(); if (!res.ok) throw new Error(result.error || "Could not turn this in. Try again.");
      status.textContent = "Turned in! Your teacher has your work."; status.classList.add("success");
    } catch (err) { status.textContent = err instanceof Error ? err.message : "Could not turn this in. Try again."; status.classList.add("error"); }
    finally { btn.disabled = false; }
  }, true);

  // Banner + redraw the current day in the short version.
  var intro = document.querySelector(".card.intro");
  if (intro) { var b = document.createElement("p"); b.className = "welcome"; b.style.display = "block"; b.textContent = "⚡ Short version: fewer pages, 3 choices, no writing."; intro.prepend(b); }
  showCheck();
})();
