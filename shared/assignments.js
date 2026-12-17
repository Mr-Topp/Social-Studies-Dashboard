// List of every activity that turns work in, and which class it belongs to.
// The teacher dashboard uses this to put each turn-in under the right tab,
// grouped by unit and sorted by day (matching the Schoology day posts).
// To add a new activity: copy one line, change the id, title, course, unit, day, and path (its folder).
// course must be one of: "us-history", "world-history", "sociology", "government", "civics"
window.CLASS_COURSES = {
  "us-history":    "U.S. History",
  "world-history": "World History",
  "sociology":     "Sociology",
  "government":    "Government",
  "civics":        "Civics"
};

// Teacher-only classes (Fynn, 12-10: "just add another tab that says next semester sociology where we build there").
// They show as a tab on the TEACHER dashboard only. Students never see them on the home page (they aren't in CLASS_COURSES).
window.CLASS_COURSES_TEACHER_ONLY = {
  "sociology-next": "Next Semester Sociology"
};

// Unit names for each class (same order and numbers as the Schoology unit pages).
window.CLASS_UNITS = {
  "us-history": {
    1: "Roaring 20s & the Great Depression",
    2: "World War II",
    3: "The Cold War",
    4: "Civil Rights",
    5: "Rise of Conservatism",
    6: "Modern America"
  },
  "world-history": {
    1: "Imperialism & the World Wars (1800–1945)",
    2: "Cold War & Decolonization",
    3: "The World Since 1991"
  },
  "sociology-next": {
    1: "Foundations: Kid Nation & Three Identical Strangers",   // next quarter (plan: "Next Quarter Plan" Google Doc, 12-10)
    2: "Culture & Institutions: The Karate Kid & The Pursuit of Happyness",   // built 12-16 (Fynn: "finish the rest of next semester sociology")
    3: "Socialization, the Self & Groups: The Butter Battle Book & Lord of the Flies",   // built 12-16
    4: "Social Inequality: Life Chances (Titanic, Katrina, The Blind Side, John Lewis)"   // built 12-16
  },
  "sociology": {
    1: "Foundations, Perspectives & Methods",
    2: "Culture, Institutions & Society",
    3: "Socialization, the Self & Groups",
    4: "Stratification & Inequality"
  },
  "government": {
    1: "Foundations of the U.S. Constitution",
    2: "Political Beliefs, Linkage Institutions & Citizenship",
    3: "Judicial Branch",
    4: "Legislative Branch",
    5: "Executive Branch",
    6: "Checks & Balances and Iowa Government"
  },
  "civics": {
    1: "Founders' Files (Civics Test Q1–15)",
    2: "How the Government Works (Q16–62)",
    3: "Rights & Responsibilities (Q63–72)",
    4: "The 1776 Files (Q73–89)",
    5: "Civil War to Modern America (Q90–118)",
    6: "Iowa Civics Exam (Summative)"  // Fynn 12-04: old Friday 6 (Symbols & Holidays) deleted; the exam moved up from Friday 7
  }
};

// Part 1 units (the first half of the course). Kept separate so the current Unit 1–6 numbers stay the same.
window.CLASS_UNITS_PART1 = {
  "us-history": {
    1: "Founding & Citizenship",
    2: "Civil War & Reconstruction",
    3: "Westward & Industrial Expansion",
    4: "Progressive Era",
    5: "Imperialism & World War I"   // added 2026-11-15 (deck built 11-14): 4 lesson days + summative
  },
  "world-history": {
    1: "Exploration & Global Trade",
    2: "Expanding Empires",
    3: "Renaissance, Reformation & New Ideas",
    4: "Revolutions & Industrialization"
  }
};

// Fynn's green sheet: how many days each unit runs and the date of its LAST day.
// The last day of every unit is the SUMMATIVE (test) day, even when the test isn't made yet.
// The dashboard shows that date on the summative row and puts red "not made yet" notes on anything missing.
// Where each class really is, pinned by Fynn. The student home page shows that day as "Today" and
// moves forward evenly (weekdays only) to the unit's test date on the green sheet below.
// To re-pin: change unit/day and set date to the day it's true (e.g. Fynn says "Gov is on Day 7").
// 2026-11-02: everyone is on Unit 1 Day 5. Nov 2-3 are no-school days, so Day 5 is Wed Nov 4.
window.CLASS_TODAY = {
  "us-history":    { unit: 1, day: 5, date: "2026-11-04" },
  "world-history": { unit: 1, day: 5, date: "2026-11-04" },
  "sociology":     { unit: 1, day: 5, date: "2026-11-04" },
  "government":    { unit: 1, day: 5, date: "2026-11-04" }
};

// ONE-DAY "only this today" (Fynn 12-17, sub day: "make sure its the only thing on their dashboard for today").
// On that date the student home page for that class shows ONLY these activities (no other today's work, no missing
// work, no test line, no All-my-work list). The next day the page goes back to normal by itself. The Government 2:15
// lock still applies. Doesn't change the calendar, the teacher dashboard or any grades.
window.CLASS_ONLY_TODAY = {
  "government": { date: "2026-12-17", ids: ["gov-u6-d1-break-the-balance"],
                  plan: "Today you're working on your own on Break the Balance. Go through all 5 steps in order: Know it → Choose + research → Design your poster → the Gallery wall → Explain + turn in. Your work saves on this Chromebook, so if you don't finish today, you can pick up where you left off. Finish by Wed 1/6." }
};

// Work Fynn counts as DONE for every student on the student home page (shows "✓ Done", never "missing").
//   unit + throughDay: everything in that unit up to and including that day (and earlier units) is done.
//   ids: specific activities that are done for everyone.
//   label: what the student sees instead of "✓ Done". With a label, the teacher dashboard also shows it like
//          CLASS_DONE_FOR_ALL below (✓ + label, counts as done, no score; overrides EX). Paper columns are never touched.
// This only changes what students see as missing. It doesn't add grades or turn-ins to the teacher dashboard.
window.CLASS_CLEARED = {
  // Fynn 11-03: these show "Completed in class" on the student page AND the teacher dashboard (✓, counts as done, no score),
  // same as World History's Divide Africa, so the whole page matches. U.S. History Unit 1 was exempt before; now Completed in class.
  "us-history":    { unit: 1, throughDay: 4, label: "Completed in class" },
  "sociology":     { unit: 1, throughDay: 4, label: "Completed in class" },
  // Fynn 11-29: Gov U1 Days 5–9 bell ringers + online Fixing the Flaws show "Completed in class" on the student page too (they were teacher-only in CLASS_DONE_FOR_ALL).
  "government":    { unit: 1, throughDay: 4, label: "Completed in class",
                     ids: ["gov-u1-d5-bell-articles", "gov-u1-d6-bell", "gov-u1-d7-bell-checks", "gov-u1-d8-bell", "gov-u1-d9-bell", "gov-u1-d5-fixing-flaws-online"] },
  "world-history": { ids: ["divide-africa-day1"], label: "Completed in class" },  // Scramble for Africa: everyone did it
  "civics":        { ids: ["civics-test-s1-presentation", "civics-test-s1-founders-defense", "civics-f2-presentation", "civics-f2-government-arcade",
                           "civics-f3-presentation", "civics-f3-pixel-town", "civics-f4-presentation", "civics-f4-1776-files",
                           "civics-f5-presentation", "civics-f5-1800s-express"] }  // everything posted through 11/2
};

// Activities every student in the class gets credit for as "Completed in class" on the TEACHER dashboard
// (shown with a check, no score, so it doesn't count toward mastery). Real turn-ins still show over it.
window.CLASS_DONE_FOR_ALL = {
  "divide-africa-day1": "Completed in class",
  "civics-test-s1-founders-defense": "Completed in class",  // Friday 1 Founders' Defense: everyone did it (Fynn, 11-03)
  // Gov Unit 1 bell ringers were added 11-15 after Unit 1 ended (Fynn chose "put them on Unit 1 days anyway").
  // Days 1–4 are already covered by CLASS_CLEARED above; these are Days 5–9, so nobody shows missing.
  "gov-u1-d5-bell-articles": "Completed in class", "gov-u1-d6-bell": "Completed in class",
  "gov-u1-d7-bell-checks": "Completed in class", "gov-u1-d8-bell": "Completed in class", "gov-u1-d9-bell": "Completed in class",
  // Gov U1 Day 5 online Fixing the Flaws was added 11-19 after the class did it on paper (Day 4 Scavenger Hunt is covered by CLASS_CLEARED).
  "gov-u1-d5-fixing-flaws-online": "Completed in class"
};

// 🔒 LOCKED by Fynn (2026-11-02). Don't change unit day counts or test dates without his yes in your chat (see CLAUDE.md).
// 2026-11-02: Fynn combined days so every unit fits Mon–Thu class days (Dec 2 no school): U.S. History U3 6→5,
// Government U3 4→3, Sociology U3 8→7, World History U2 12→9. Test dates unchanged.
// 2026-11-03: Fynn said every last summative is by Wed Jan 6. U.S. History U6 4→3 and World History U3 8→7:
// the last lesson day is now a short lesson + the test on 1/6 (cut slides are hidden in the decks, not deleted).
// 2026-11-21: Fynn chose combined days for those two units instead of the short lesson on test day (day counts and test dates
// did not change): U.S. History U6 Day 2 = crisis + rights + jobs and trade, Day 3 = review + test. World History U3 Day 1 = both
// globalization lessons, so its readings moved up a day (Rana Plaza Day 1, Rule Makers Day 2, Pushing Back Day 3), Day 7 = test only.
// 2026-12-04 (Fynn: "only teach what needs taught via the standards"; every class done Mon Jan 4):
//   U.S. History U6 = 1 day (quick teach + Modern America Museum project = the summative; kids who need more time finish by Wed 1/6).
//   Government U6 = 1 day: checks & balances cut (Gov.4/Gov.9 are taught in Unit 1; a review slide is in the Unit 5 deck);
//   Iowa government (Gov.18–20) + a short test on 1/4. Sociology U4 and World History U3 = 5 days, nothing cut: two pairs of
//   days each are now one site (Soc 2 = Titanic only since 12-15, 3 = Katrina only since 12-07; WH 2 = Rules + Pushing Back,
//   4 = 9/11 + Safety or Freedom). Test day 1/4.
window.CLASS_CALENDAR = {
  "us-history":    { 1: { days: 6,  summative: "2026-11-05" }, 2: { days: 8,  summative: "2026-11-19" }, 3: { days: 5, summative: "2026-12-03" },
                     4: { days: 4,  summative: "2026-12-10" }, 5: { days: 4,  summative: "2026-12-17" }, 6: { days: 1, summative: "2027-01-04" } },
  "world-history": { 1: { days: 14, summative: "2026-11-19" }, 2: { days: 9, summative: "2026-12-10" }, 3: { days: 5, summative: "2027-01-04" } },
  "sociology":     { 1: { days: 10, summative: "2026-11-12" }, 2: { days: 6,  summative: "2026-11-24" }, 3: { days: 7, summative: "2026-12-10" }, 4: { days: 5, summative: "2027-01-04" } },
  "government":    { 1: { days: 10, summative: "2026-11-12" }, 2: { days: 6,  summative: "2026-11-24" }, 3: { days: 3, summative: "2026-12-03" },
                     4: { days: 4,  summative: "2026-12-10" }, 5: { days: 4,  summative: "2026-12-17" }, 6: { days: 1, summative: "2027-01-04" } }
};

// Days with no school: [first day off, last day off]. Lesson-day estimates on the student home page and the
// teacher dashboard's To-do tab skip these. Winter break per Fynn (11/2/26).
// From the district calendar (Fynn's photo, 2026-11-02). Each pair is first and last day off (inclusive).
window.CLASS_NO_SCHOOL = [
  ["2026-10-23", "2026-10-23"],   // no school (after end of 1st quarter)
  ["2026-11-02", "2026-11-03"],   // no school
  ["2026-11-25", "2026-11-27"],   // Thanksgiving break
  ["2026-12-02", "2026-12-02"],   // mid-quarter day, no school for students
  ["2026-12-21", "2027-01-01"],   // winter break (school is back Mon Jan 4)
  ["2027-01-11", "2027-01-11"],   // no school
  ["2027-01-18", "2027-01-18"]    // no school (MLK Day)
];

// Part 1 units (first half of U.S. History and World History): not on the green sheet, so no dates.
// The summative is the day right after the last lesson day.
window.CLASS_CALENDAR_PART1 = {
  "us-history":    { 1: { days: 6 }, 2: { days: 6 }, 3: { days: 7 }, 4: { days: 8 }, 5: { days: 5 } },
  "world-history": { 1: { days: 6 }, 2: { days: 6 }, 3: { days: 7 }, 4: { days: 9 } }
};

window.CLASS_ASSIGNMENTS = {
  // ---- Bell ringers: U.S. History, World History, Sociology (We the People readings, Fynn 11-15) ----
  // Listed first so each one shows at the top of its day. "Backup" ones are alternates Fynn can swap in (not on students' to-do).
  "ush-p1u1-d1-bell-declaration": { course: "us-history", unit: 1, day: 1, part: 1, title: "Day 1 · Bell Ringer: The Declaration of Independence", path: "us-history/bell-p1u1-d1-declaration/", std: ["SS.9-12.US.2","SS.9-12.US.1"] },
  "ush-p1u1-d1-bell-revolution": { course: "us-history", unit: 1, day: 1, part: 1, title: "Day 1 · Backup Bell Ringer: Road to Revolution", path: "us-history/bell-p1u1-d1-revolution/", alt: true, std: ["SS.9-12.US.2"] },
  "ush-p1u1-d1-bell-england": { course: "us-history", unit: 1, day: 1, part: 1, title: "Day 1 · Backup Bell Ringer: Rules for Kings", path: "us-history/bell-p1u1-d1-england/", alt: true, std: ["SS.9-12.US.2"] },
  "ush-p1u1-d2-bell-articles": { course: "us-history", unit: 1, day: 2, part: 1, title: "Day 2 · Bell Ringer: The Articles of Confederation Flop", path: "us-history/bell-p1u1-d2-articles/", std: ["SS.9-12.US.2"] },
  "ush-p1u1-d3-bell-compromise": { course: "us-history", unit: 1, day: 3, part: 1, title: "Day 3 · Bell Ringer: Big States vs. Small States", path: "us-history/bell-p1u1-d3-compromise/", std: ["SS.9-12.US.3","SS.9-12.US.2"] },
  "ush-p1u1-d3-bell-slavery": { course: "us-history", unit: 1, day: 3, part: 1, title: "Day 3 · Backup Bell Ringer: The Slavery Compromises", path: "us-history/bell-p1u1-d3-slavery/", alt: true, std: ["SS.9-12.US.3","SS.9-12.US.2"] },
  "ush-p1u1-d4-bell-ratify": { course: "us-history", unit: 1, day: 4, part: 1, title: "Day 4 · Bell Ringer: The Fight to Ratify", path: "us-history/bell-p1u1-d4-ratify/", std: ["SS.9-12.US.2"] },
  "ush-p1u1-d4-bell-washington": { course: "us-history", unit: 1, day: 4, part: 1, title: "Day 4 · Backup Bell Ringer: Washington Sets the Example", path: "us-history/bell-p1u1-d4-washington/", alt: true, std: ["SS.9-12.US.2"] },
  "ush-p1u1-d4-bell-parties": { course: "us-history", unit: 1, day: 4, part: 1, title: "Day 4 · Backup Bell Ringer: Where Political Parties Came From", path: "us-history/bell-p1u1-d4-parties/", alt: true, std: ["SS.9-12.US.2"] },
  "ush-p1u1-d5-bell-life1780s": { course: "us-history", unit: 1, day: 5, part: 1, title: "Day 5 · Bell Ringer: Life in the 1780s", path: "us-history/bell-p1u1-d5-life1780s/", std: ["SS.9-12.US.1"] },
  "ush-p1u2-d4-bell-reconstruction": { course: "us-history", unit: 2, day: 4, part: 1, title: "Day 4 · Bell Ringer: The Reconstruction Amendments", path: "us-history/bell-p1u2-d4-reconstruction/", std: ["SS.9-12.US.5","SS.9-12.US.6"] },
  "ush-p1u2-d5-bell-equal": { course: "us-history", unit: 2, day: 5, part: 1, title: "Day 5 · Bell Ringer: Separate Is Not Equal", path: "us-history/bell-p1u2-d5-equal/", std: ["SS.9-12.US.5","SS.9-12.US.7"] },
  "ush-p1u4-d6-bell-suffrage": { course: "us-history", unit: 4, day: 6, part: 1, title: "Day 6 · Bell Ringer: Votes for Women", path: "us-history/bell-p1u4-d6-suffrage/", std: ["SS.9-12.US.15","SS.9-12.US.18"] },
  "ush-u3-d4-bell-tinker": { course: "us-history", unit: 3, day: 4, title: "Day 4 · Bell Ringer: Tinker v. Des Moines", path: "us-history/bell-u3-d4-tinker/", std: ["SS.9-12.US.35","SS.9-12.US.40"] },
  "ush-u4-d1-bell-equal": { course: "us-history", unit: 4, day: 1, title: "Day 1 · Bell Ringer: Separate Is Not Equal", path: "us-history/bell-u4-d1-equal/", std: ["SS.9-12.US.42","SS.9-12.US.43"] },
  "ush-u4-d2-bell-voting": { course: "us-history", unit: 4, day: 2, title: "Day 2 · Bell Ringer: Who Gets to Vote?", path: "us-history/bell-u4-d2-voting/", std: ["SS.9-12.US.42","SS.9-12.US.44"] },
  // Fynn 12-09: removed today's bell ringer; page kept, unlinked.
  // "ush-u4-d3-bell-youthvote": { course: "us-history", unit: 4, day: 3, title: "Day 3 · Bell Ringer: Old Enough to Fight, Old Enough to Vote", path: "us-history/bell-u4-d3-youthvote/", std: ["SS.9-12.US.42","SS.9-12.US.44"] },
  // ---- U.S. History Part 1 day games built from the bell-ringer readings (Fynn, 2026-11-16). Listed right after the bell ringers so each day shows bell ringer first, then the game.
  // ---- U.S. History Part 1 comic readings (Fynn, 2026-11-21: fill the empty Part 1 days; 1953 USIS comic) ----
  "ush-p1u1-d1-i-survived-revolution": { course: "us-history", unit: 1, day: 1, part: 1, title: "Day 1 · I Survived: The American Revolution, 1776 (Reading)", path: "us-history/p1u1-d1-i-survived-revolution/", std: ["SS.9-12.US.2", "SS.9-12.US.1"] },  // Fynn 11-29: MAIN Day 1 reading (1953 comic moved to alternate) from his own scan (pages in his Linn-Mar-only Drive folder)
  "ush-p1u1-d1-promise-comic": { alt: true, course: "us-history", unit: 1, day: 1, part: 1, title: "Day 1 · Alternate: Who Got the Promise? A 1953 Comic (Reading)", path: "us-history/p1u1-d1-promise-comic/", std: ["SS.9-12.US.2", "SS.9-12.US.1"] },
  "ush-p1u1-d2-articles-comic": { course: "us-history", unit: 1, day: 2, part: 1, title: "Day 2 · Falling Apart? A 1953 Comic (Reading)", path: "us-history/p1u1-d2-articles-comic/", std: ["SS.9-12.US.2"] },
  "ush-p1u1-d3-convention-comic": { course: "us-history", unit: 1, day: 3, part: 1, title: "Day 3 · The Deal Makers: A 1953 Comic (Reading)", path: "us-history/p1u1-d3-convention-comic/", std: ["SS.9-12.US.3", "SS.9-12.US.2"] },
  "ush-p1u1-d4-rights-comic": { course: "us-history", unit: 1, day: 4, part: 1, title: "Day 4 · Stop the Power Grab: A 1953 Comic (Reading)", path: "us-history/p1u1-d4-rights-comic/", std: ["SS.9-12.US.2", "SS.9-12.US.3"] },
  "ush-p1u1-d5-citizenship-comic": { course: "us-history", unit: 1, day: 5, part: 1, title: "Day 5 · Opportunity for All? A 1953 Comic (Reading)", path: "us-history/p1u1-d5-citizenship-comic/", std: ["SS.9-12.US.1"] },
  "ush-p1u2-d1-wake-1712": { course: "us-history", unit: 2, day: 1, part: 1, title: "Day 1 · The Revolt They Erased: New York, 1712 (Reading)", path: "us-history/p1u2-d1-wake-1712/", std: ["SS.9-12.US.4", "SS.9-12.US.6"] },  // Fynn 11-29: Wake (his own copy) MAIN Day 1 reading; pages in his Linn-Mar-only Drive folder; 1953 comic moved to alternate
  "ush-p1u2-d1-split-comic": { alt: true, course: "us-history", unit: 2, day: 1, part: 1, title: "Day 1 · Alternate: A House Divided: A 1953 Comic (Reading)", path: "us-history/p1u2-d1-split-comic/", std: ["SS.9-12.US.4", "SS.9-12.US.6"] },
  "ush-p1u2-d2-union-comic": { course: "us-history", unit: 2, day: 2, part: 1, title: "Day 2 · How the Union Won: A 1953 Comic + Book Pages (Reading)", path: "us-history/p1u2-d2-union-comic/", std: ["SS.9-12.US.4", "SS.9-12.US.7"] },
  "ush-p1u2-d3-freedom-comic": { alt: true, course: "us-history", unit: 2, day: 3, part: 1, title: "Day 3 · Who Made Freedom? A 1953 Comic (Reading)", path: "us-history/p1u2-d3-freedom-comic/", std: ["SS.9-12.US.5", "SS.9-12.US.6", "SS.9-12.US.7"] },
  "ush-p1u2-d3-douglass-reading": { course: "us-history", unit: 2, day: 3, part: 1, title: "Day 3 · Reading Is Freedom: Frederick Douglass in His Own Words (Reading)", path: "us-history/p1u2-d3-douglass-reading/", std: ["SS.9-12.US.6", "SS.9-12.US.7"] },  // Fynn 11-28: public-domain Douglass Narrative from his Scan Ins list; main Day 3 reading (the 1953 comic is now the alternative)
  "ush-p1u2-d4-reconstruction-reading": { course: "us-history", unit: 2, day: 4, part: 1, title: "Day 4 · What Did Freedom Mean? Reconstruction in Their Own Words (Reading)", path: "us-history/p1u2-d4-reconstruction-reading/", std: ["SS.9-12.US.5", "SS.9-12.US.6"] },  // Fynn 11-29: free primary-source reading (Anderson letter, Mississippi Black Code, Booker T. Washington, amendments); main Day 4 reading, 1953 comic now the alternative
  "ush-p1u2-d4-rebuild-comic": { alt: true, course: "us-history", unit: 2, day: 4, part: 1, title: "Day 4 · Who Tells Reconstruction? Book Pages + a 1953 Comic (Reading)", path: "us-history/p1u2-d4-rebuild-comic/", std: ["SS.9-12.US.5", "SS.9-12.US.6"] },
  "ush-p1u2-d5-end-reading": { course: "us-history", unit: 2, day: 5, part: 1, title: "Day 5 · How Did Reconstruction End? In Their Own Words (Reading)", path: "us-history/p1u2-d5-end-reading/", std: ["SS.9-12.US.5", "SS.9-12.US.7"] },  // Fynn 11-29: free primary-source reading (Douglass, Harlan, Iowa Clark case); main Day 5 reading, 1953 comic now the alternative
  "ush-p1u2-d5-end-comic": { course: "us-history", unit: 2, day: 5, part: 1, title: "Day 5 · United, Free? Book Pages + a 1953 Comic (Reading)", path: "us-history/p1u2-d5-end-comic/", std: ["SS.9-12.US.5", "SS.9-12.US.7"], alt: true },
  "ush-p1u3-d1-machines-reading": { course: "us-history", unit: 3, day: 1, part: 1, title: "Day 1 · New Machines, New Money: In Their Own Words (Reading)", path: "us-history/p1u3-d1-machines-reading/", std: ["SS.9-12.US.8", "SS.9-12.US.12"] },  // Fynn 11-29: free primary-source reading (Morse, Bell, Edison, Carnegie, a Homestead steelworker, Twain's typewriter, Gospel of Wealth); main Day 1 reading, old comic reading now the alternative
  "ush-p1u3-d1-machines-comic": { course: "us-history", unit: 3, day: 1, part: 1, title: "Day 1 · New Machines, New Money: Book Pages + a 1953 Comic (Reading)", path: "us-history/p1u3-d1-machines-comic/", std: ["SS.9-12.US.8", "SS.9-12.US.12"], alt: true },
  "ush-p1u3-d2-railroads-reading": { course: "us-history", unit: 3, day: 2, part: 1, title: "Day 2 · Who Built the Railroad? In Their Own Words (Reading)", path: "us-history/p1u3-d2-railroads-reading/", std: ["SS.9-12.US.9", "SS.9-12.US.8"] },  // Fynn 11-29: free primary-source reading (Pacific Railway Act, Stanford on Chinese workers, 1867 strike, golden spike, railroad time); main Day 2 reading, old comic reading now the alternative
  "ush-p1u3-d2-railroads-comic": { course: "us-history", unit: 3, day: 2, part: 1, title: "Day 2 · Last Spike: A 1953 Comic (Reading)", path: "us-history/p1u3-d2-railroads-comic/", std: ["SS.9-12.US.9", "SS.9-12.US.8"], alt: true },
  "ush-p1u3-d3-immigration-comic": { course: "us-history", unit: 3, day: 3, part: 1, title: "Day 3 · The Golden Door: A 1953 Comic (Reading)", path: "us-history/p1u3-d3-immigration-comic/", std: ["SS.9-12.US.10", "SS.9-12.US.9", "SS.9-12.US.12"] },
  "ush-p1u3-d4-plains-reading": { course: "us-history", unit: 3, day: 4, part: 1, title: "Day 4 · Gold, Grass, and Cowboys: In Their Own Words (Reading)", path: "us-history/p1u3-d4-plains-reading/", std: ["SS.9-12.US.11", "SS.9-12.US.9"] },  // Fynn 11-29: free primary-source reading (Marshall, McCoy, Nat Love, Homestead Act, Mattie Oblinger, Satanta); main Day 4 reading, old comic reading now the alternative
  "ush-p1u3-d4-plains-comic": { course: "us-history", unit: 3, day: 4, part: 1, title: "Day 4 · Gold, Grass, and Cowboys: A 1953 Comic + Book Pages (Reading)", path: "us-history/p1u3-d4-plains-comic/", std: ["SS.9-12.US.11", "SS.9-12.US.9"], alt: true },
  "ush-p1u3-d5-nations-reading": { course: "us-history", unit: 3, day: 5, part: 1, title: "Day 5 · Collided With Whom? In Their Own Words (Reading)", path: "us-history/p1u3-d5-nations-reading/", std: ["SS.9-12.US.11", "SS.9-12.US.12"] },  // Fynn 11-29: free primary-source reading (Cherokee memorial, Fort Laramie, Chief Joseph, Pratt, Zitkala-Ša, Dawes Act, Meskwaki); main Day 5 reading, old comic reading now the alternative
  "ush-p1u3-d5-nations-comic": { course: "us-history", unit: 3, day: 5, part: 1, title: "Day 5 · Collided With Whom? A 1953 Comic + Book Pages (Reading)", path: "us-history/p1u3-d5-nations-comic/", std: ["SS.9-12.US.11", "SS.9-12.US.12"], alt: true },
  "ush-p1u3-d6-standup-reading": { course: "us-history", unit: 3, day: 6, part: 1, title: "Day 6 · Who Stood Up? In Their Own Words (Reading)", path: "us-history/p1u3-d6-standup-reading/", std: ["SS.9-12.US.13", "SS.9-12.US.9", "SS.9-12.US.12"] },  // Fynn 11-29: free primary-source reading (Standing Bear, Bright Eyes, Kate Shelley, Grange, Weaver); main Day 6 reading, 1953 comic now the alternative
  "ush-p1u3-d6-standup-comic": { course: "us-history", unit: 3, day: 6, part: 1, title: "Day 6 · Who Stood Up? A 1953 Comic (Reading)", path: "us-history/p1u3-d6-standup-comic/", std: ["SS.9-12.US.13", "SS.9-12.US.9", "SS.9-12.US.12"], alt: true },
  "ush-p1u4-d1-gilded-comic": { course: "us-history", unit: 4, day: 1, part: 1, title: "Day 1 · Under the Gold: A 1953 Comic (Reading)", path: "us-history/p1u4-d1-gilded-comic/", std: ["SS.9-12.US.14", "SS.9-12.US.16"] },
  "ush-p1u4-d2-labor-comic": { course: "us-history", unit: 4, day: 2, part: 1, title: "Day 2 · Partners? A 1953 Comic (Reading)", path: "us-history/p1u4-d2-labor-comic/", std: ["SS.9-12.US.14"] },
  "ush-p1u4-d3-muckrakers-reading": { course: "us-history", unit: 4, day: 3, part: 1, title: "Day 3 · Dig Up the Dirt: The Muckrakers in Their Own Words (Reading)", path: "us-history/p1u4-d3-muckrakers-reading/", std: ["SS.9-12.US.16", "SS.9-12.US.17"] },  // Fynn 11-29: free public-domain muckraker reading (Riis, Tarbell, Steffens, Sinclair, Hine); main Day 3 reading, 1953 comic now the alternative
  "ush-p1u4-d3-muckrakers-comic": { alt: true, course: "us-history", unit: 4, day: 3, part: 1, title: "Day 3 · Dig Up the Dirt: A 1953 Comic (Reading)", path: "us-history/p1u4-d3-muckrakers-comic/", std: ["SS.9-12.US.16", "SS.9-12.US.17"] },
  "ush-p1u4-d4-titanic-reading": { course: "us-history", unit: 4, day: 4, part: 1, title: "Day 4 · Locked Below: The Titanic Graphic Novel + Real 1912 Records (Reading)", path: "us-history/p1u4-d4-titanic-reading/", std: ["SS.9-12.US.14", "SS.9-12.US.16"] },  // Fynn 11-28: moved here from Part 1 Unit 3 Day 3 (wrong time period); questions rewritten around workplace safety, the Triangle fire, and the laws after the Titanic. Book pages load from his Linn-Mar-only Drive.
  "ush-p1u4-d4-workplace-comic": { alt: true, course: "us-history", unit: 4, day: 4, part: 1, title: "Day 4 · Who Won Shorter Hours? A 1953 Comic (Reading)", path: "us-history/p1u4-d4-workplace-comic/", std: ["SS.9-12.US.14", "SS.9-12.US.16"] },
  "ush-p1u4-d5-squaredeal-comic": { course: "us-history", unit: 4, day: 5, part: 1, title: "Day 5 · The Square Deal: A 1953 Comic (Reading)", path: "us-history/p1u4-d5-squaredeal-comic/", std: ["SS.9-12.US.16", "SS.9-12.US.14"] },
  "ush-p1u4-d6-suffrage-reading": { course: "us-history", unit: 4, day: 6, part: 1, title: "Day 6 · Votes for Women: 72 Years in Their Own Words (Reading)", path: "us-history/p1u4-d6-suffrage-reading/", std: ["SS.9-12.US.15", "SS.9-12.US.18"] },  // Fynn 11-29: free public-domain suffrage reading (Seneca Falls, The Crisis 1913, Catt, Jailed for Freedom, Wilson, Tennessee); main Day 6 reading, 1953 comic now the alternative
  "ush-p1u4-d6-suffrage-comic": { alt: true, course: "us-history", unit: 4, day: 6, part: 1, title: "Day 6 · One Sentence, 72 Years: A 1953 Comic (Reading)", path: "us-history/p1u4-d6-suffrage-comic/", std: ["SS.9-12.US.15", "SS.9-12.US.18"] },
  "ush-p1u4-d7-leftout-reading": { course: "us-history", unit: 4, day: 7, part: 1, title: "Day 7 · Who Did Reform Leave Out? In Their Own Words (Reading)", path: "us-history/p1u4-d7-leftout-reading/", std: ["SS.9-12.US.15", "SS.9-12.US.17", "SS.9-12.US.18"] },  // Fynn 11-29: free primary-source reading (Harlan, Wells, Washington, Du Bois, Babel Proclamation, Carver); main Day 7 reading, 1953 comic now the alternative
  "ush-p1u4-d7-leftout-comic": { course: "us-history", unit: 4, day: 7, part: 1, title: "Day 7 · Blessings for All? A 1953 Comic (Reading)", path: "us-history/p1u4-d7-leftout-comic/", std: ["SS.9-12.US.15", "SS.9-12.US.17", "SS.9-12.US.18"], alt: true },
  "ush-p1u5-d1-empire-comic": { course: "us-history", unit: 5, day: 1, part: 1, title: "Day 1 · Remember the Maine? A 1953 Comic (Reading)", path: "us-history/p1u5-d1-empire-comic/", std: ["SS.9-12.US.19", "SS.9-12.US.21"] },
  "ush-p1u5-d2-philippines-reading": { course: "us-history", unit: 5, day: 2, part: 1, title: "Day 2 · Can a Democracy Rule a Colony? In Their Own Words (Reading)", path: "us-history/p1u5-d2-philippines-reading/", std: ["SS.9-12.US.19", "SS.9-12.US.21", "SS.9-12.US.22"] },  // Fynn 11-29: free primary-source reading (Aguinaldo, Beveridge, Anti-Imperialist League, Twain, Roosevelt); main Day 2 reading, 1953 comic now the alternative
  "ush-p1u5-d2-philippines-comic": { course: "us-history", unit: 5, day: 2, part: 1, title: "Day 2 · The Skipped War: A 1953 Comic (Reading)", path: "us-history/p1u5-d2-philippines-comic/", std: ["SS.9-12.US.19", "SS.9-12.US.21", "SS.9-12.US.22"], alt: true },
  "ush-p1u5-d3-wwi-comic": { course: "us-history", unit: 5, day: 3, part: 1, title: "Day 3 · None of Our Business? A 1953 Comic + Book Pages (Reading)", path: "us-history/p1u5-d3-wwi-comic/", std: ["SS.9-12.US.19", "SS.9-12.US.22"] },
  "ush-p1u5-d4-homefront-comic": { course: "us-history", unit: 5, day: 4, part: 1, title: "Day 4 · The Mighty Partnership: A 1953 Comic + History Book (Reading)", path: "us-history/p1u5-d4-homefront-comic/", std: ["SS.9-12.US.20", "SS.9-12.US.21", "SS.9-12.US.22"] },
  // ---- World History Part 1 comic readings (Fynn, 2026-11-21: fill the empty Part 1 days with comic readings; pilot = U1 D2) ----
  "wh-p1u1-d1-spice-comic": { course: "world-history", unit: 1, day: 1, part: 1, title: "Day 1 · The Road to the Spice Coast: 1940s Comics + Book Pages (Reading)", path: "world-history/p1u1-d1-spice-comic/", std: ["SS.9-12.WH.1","SS.9-12.WH.3"] },
  "wh-p1u1-d2-1492-comic": { course: "world-history", unit: 1, day: 2, part: 1, title: "Day 2 · Fact-Check 1492: A 1953 Columbus Comic (Reading)", path: "world-history/p1u1-d2-1492-comic/", std: ["SS.9-12.WH.3", "SS.9-12.WH.4"] },
  "wh-p1u1-d4-peru-comic": { course: "world-history", unit: 1, day: 4, part: 1, title: "Day 4 · 183 Men vs. an Empire: A 1943 Comic (Reading)", path: "world-history/p1u1-d4-peru-comic/", std: ["SS.9-12.WH.3", "SS.9-12.WH.1"] },
  "wh-p1u3-d1-michelangelo-comic": { course: "world-history", unit: 3, day: 1, part: 1, title: "Day 1 · Maker of Giants: A 1942 Michelangelo Comic (Reading)", path: "world-history/p1u3-d1-michelangelo-comic/", std: ["SS.9-12.WH.10"] },
  "wh-p1u4-d7-textile-comic": { course: "world-history", unit: 4, day: 7, part: 1, title: "Day 7 · Smuggled Secrets: A 1940s Industry Comic (Reading)", path: "world-history/p1u4-d7-textile-comic/", std: ["SS.9-12.WH.21"] },
  "wh-p1u3-d5-galileo-comic": { course: "world-history", unit: 3, day: 5, part: 1, title: "Day 5 · Galileo on Trial: A 1943 Comic (Reading)", path: "world-history/p1u3-d5-galileo-comic/", std: ["SS.9-12.WH.12"] },
  "wh-p1u2-d4-peter-comic": { course: "world-history", unit: 2, day: 4, part: 1, title: "Day 4 · \"My Beard!\" A 1942 Peter the Great Comic (Reading)", path: "world-history/p1u2-d4-peter-comic/", std: ["SS.9-12.WH.6", "SS.9-12.WH.8", "SS.9-12.WH.5"] },
  "wh-p1u3-d2-printing-comic": { course: "world-history", unit: 3, day: 2, part: 1, title: "Day 2 · The Devil's Copies? A 1940s Printing Press Comic (Reading)", path: "world-history/p1u3-d2-printing-comic/", std: ["SS.9-12.WH.14", "SS.9-12.WH.10"] },
  "wh-p1u3-d4-religion-reading": { course: "world-history", unit: 3, day: 4, part: 1, title: "Day 4 · Who Picks Your Religion? In Their Own Words (Reading)", path: "world-history/p1u3-d4-religion-reading/", std: ["SS.9-12.WH.13", "SS.9-12.WH.11"] },  // Fynn 11-29: free primary-source reading (Act of Supremacy, Calvin, Trent, Elizabeth at Tilbury); main Day 4 reading, 1943 comic now the alternative
  "wh-p1u3-d4-elizabeth-comic": { course: "world-history", unit: 3, day: 4, part: 1, title: "Day 4 · Queen vs. Armada: A 1943 Comic (Reading)", path: "world-history/p1u3-d4-elizabeth-comic/", std: ["SS.9-12.WH.13", "SS.9-12.WH.11"], alt: true },
  "wh-p1u4-d4-toussaint-comic": { course: "world-history", unit: 4, day: 4, part: 1, title: "Day 4 · Opener of the Way: A 1942 Toussaint Louverture Comic (Reading)", path: "world-history/p1u4-d4-toussaint-comic/", std: ["SS.9-12.WH.18", "SS.9-12.WH.19"] },
  "wh-p1u4-d1-paine-comic": { course: "world-history", unit: 4, day: 1, part: 1, title: "Day 1 · The Pen That Started a Revolution: A 1945 Thomas Paine Comic (Reading)", path: "world-history/p1u4-d1-paine-comic/", std: ["SS.9-12.WH.15", "SS.9-12.WH.17"] },
  "wh-p1u2-d2-skanderbeg-comic": { course: "world-history", unit: 2, day: 2, part: 1, title: "Day 2 · Raised by the Sultan: A 1945 Skanderbeg Comic (Reading)", path: "world-history/p1u2-d2-skanderbeg-comic/", std: ["SS.9-12.WH.6", "SS.9-12.WH.5"] },
  "wh-p1u2-d5-clive-comic": { course: "world-history", unit: 2, day: 5, part: 1, title: "Day 5 · A Company Takes India: A 1946 Robert Clive Comic (Reading)", path: "world-history/p1u2-d5-clive-comic/", std: ["SS.9-12.WH.9", "SS.9-12.WH.5"] },
  "wh-p1u3-d3-luther-sources": { course: "world-history", unit: 3, day: 3, part: 1, title: "Day 3 · Here I Stand: Luther in His Own Words (Primary Sources)", path: "world-history/p1u3-d3-luther-sources/", std: ["SS.9-12.WH.13", "SS.9-12.WH.11", "SS.9-12.WH.14"] },
  "wh-p1u1-d5-wake-dahomey": { course: "world-history", unit: 1, day: 5, part: 1, title: "Day 5 · How Did They End Up on the Ships? Dahomey, 1769 (Reading)", path: "world-history/p1u1-d5-wake-dahomey/", std: ["SS.9-12.WH.1", "SS.9-12.WH.3"] },  // Fynn 11-29: Wake (his own copy) MAIN Day 5 reading; pages in his Linn-Mar-only Drive folder
  "wh-p1u1-d3-exchange-sources": { course: "world-history", unit: 1, day: 3, part: 1, title: "Day 3 · What's on Your Plate? The Columbian Exchange (Primary Sources)", path: "world-history/p1u1-d3-exchange-sources/", std: ["SS.9-12.WH.2", "SS.9-12.WH.4"] },
  "wh-p1u2-d1-empires-sources": { course: "world-history", unit: 2, day: 1, part: 1, title: "Day 1 · Army or Navy? Two Ways to Build an Empire (Primary Sources)", path: "world-history/p1u2-d1-empires-sources/", std: ["SS.9-12.WH.5", "SS.9-12.WH.7"] },
  "wh-p1u2-d3-mughal-sources": { course: "world-history", unit: 2, day: 3, part: 1, title: "Day 3 · What Makes a Ruler Fair? The Mughals (Primary Sources)", path: "world-history/p1u2-d3-mughal-sources/", std: ["SS.9-12.WH.6", "SS.9-12.WH.8"] },
  "wh-p1u3-d6-enlightenment-sources": { course: "world-history", unit: 3, day: 6, part: 1, title: "Day 6 · Can We Question Kings? The Enlightenment (Primary Sources)", path: "world-history/p1u3-d6-enlightenment-sources/", std: ["SS.9-12.WH.12"] },
  "wh-p1u4-d2-france-sources": { course: "world-history", unit: 4, day: 2, part: 1, title: "Day 2 · Who Pays the Bill? France, 1789 (Primary Sources)", path: "world-history/p1u4-d2-france-sources/", std: ["SS.9-12.WH.15", "SS.9-12.WH.16", "SS.9-12.WH.18"] },
  "wh-p1u4-d3-radical-sources": { course: "world-history", unit: 4, day: 3, part: 1, title: "Day 3 · How Radical Was It? France vs. America (Primary Sources)", path: "world-history/p1u4-d3-radical-sources/", std: ["SS.9-12.WH.16", "SS.9-12.WH.19", "SS.9-12.WH.18"] },
  "wh-p1u4-d5-industry-sources": { course: "world-history", unit: 4, day: 5, part: 1, title: "Day 5 · Why Britain First? The Industrial Revolution (Primary Sources)", path: "world-history/p1u4-d5-industry-sources/", std: ["SS.9-12.WH.20"] },
  "wh-p1u4-d6-factory-sources": { course: "world-history", unit: 4, day: 6, part: 1, title: "Day 6 · Would You Take This Job? Factory Life (Primary Sources)", path: "world-history/p1u4-d6-factory-sources/", std: ["SS.9-12.WH.22"] },
  "wh-p1u4-d8-owners-sources": { course: "world-history", unit: 4, day: 8, part: 1, title: "Day 8 · Who Should Own the Factory? (Primary Sources)", path: "world-history/p1u4-d8-owners-sources/", std: ["SS.9-12.WH.23"] },
  "wh-p1u3-d6-bell-enlightenment": { course: "world-history", unit: 3, day: 6, part: 1, title: "Day 6 · Bell Ringer: Enlightenment Ideas Change the World", path: "world-history/bell-p1u3-d6-enlightenment/", std: ["SS.9-12.WH.12"] },
  "wh-p1u4-d1-bell-why-gov": { course: "world-history", unit: 4, day: 1, part: 1, title: "Day 1 · Bell Ringer: Why Do We Need Government?", path: "world-history/bell-p1u4-d1-why-gov/", std: ["SS.9-12.WH.15","SS.9-12.WH.17"] },
  "wh-p1u4-d3-bell-england": { course: "world-history", unit: 4, day: 3, part: 1, title: "Day 3 · Bell Ringer: Rules for Kings", path: "world-history/bell-p1u4-d3-england/", std: ["SS.9-12.WH.16","SS.9-12.WH.19"] },
  "soc-u4-d1-bell-stratify": { course: "sociology", unit: 4, day: 1, title: "Day 1 · Bell Ringer: Who Counted in the 1780s?", path: "sociology/bell-u4-d1-stratify/", std: ["SS.9-12.Soc.12"] },
  // Fynn 12-16: "remove the bellringer for this today" — replaced by a printed Crash Course #35 follow-along; page kept, unlinked: "soc-u4-d4-bell-equal": { course: "sociology", unit: 4, day: 3, title: "Day 3 · Bell Ringer: Separate Is Not Equal", path: "sociology/bell-u4-d4-equal/", std: ["SS.9-12.Soc.14"] },
  // Fynn 12-16: "unlink" Day 4 bell ringer, same as Day 3; page kept, unlinked: "soc-u4-d6-bell-movements": { course: "sociology", unit: 4, day: 4, title: "Day 4 · Bell Ringer: How Movements Change the Rules", path: "sociology/bell-u4-d6-movements/", std: ["SS.9-12.Soc.15"] },

  // ---- World History · Unit 1 ----
  "divide-africa-day1":          { course: "world-history", unit: 1, day: 1, title: "Day 1 · Divide Africa", path: "divide-africa/", std: ["SS.9-12.WH.24"] },
  "day-2-hanoi-rat-hunt":        { course: "world-history", unit: 1, day: 2, title: "Day 2 · The Great Hanoi Rat Hunt (Reading)", path: "day-2-hanoi/", std: ["SS.9-12.WH.27", "SS.9-12.WH.24"] },
  "pacific-case-files":          { course: "world-history", unit: 1, day: 3, title: "Day 3 · Pacific Case Files", path: "pacific-case-files/", std: ["SS.9-12.WH.27", "SS.9-12.WH.25"] },
  "wwi-alliance-chain-reaction": { course: "world-history", unit: 1, day: 4, title: "Day 4 · WWI Alliance Chain Reaction", path: "wwi-alliance-chain-reaction/", std: ["SS.9-12.WH.29"] },
  "write-the-peace-treaty":      { course: "world-history", unit: 1, day: 5, title: "Day 5 · Treaty of Versailles: Did They Get to Choose?", path: "write-the-peace-treaty/", std: ["SS.9-12.WH.31", "SS.9-12.WH.29"] },
  "day6-world-in-crisis":        { course: "world-history", unit: 1, day: 6, title: "Day 6 · A World in Crisis (Reading)", path: "day6-world-in-crisis/", std: ["SS.9-12.WH.31", "SS.9-12.WH.30"] },
  "day7-maus-reading-checks":    { course: "world-history", unit: 1, day: 7, title: "Day 7 · Maus I (Reading)", path: "day7-maus/", std: ["SS.9-12.WH.30", "SS.9-12.WH.33"] },
  "day7-warning-signs":          { course: "world-history", unit: 1, day: 7, title: "Day 7 · Spot the Warning Signs (now in Day 8)" },
  "day8-road-to-war":            { course: "world-history", unit: 1, day: 8, title: "Day 8 · When Should Someone Step In? 1930s Comics (Reading)", path: "day8-road-to-war/", std: ["SS.9-12.WH.29", "SS.9-12.WH.30"] },
  "day8-wwii-combined":          { course: "world-history", unit: 1, day: 8, title: "Day 8 · Hold the Line, 1931–1939 (older version)" },
  "day8-wwii-decision-map":      { course: "world-history", unit: 1, day: 8, title: "Day 8 · Decision Map (older version)" },
  "day9-maus2-reading-checks":   { course: "world-history", unit: 1, day: 9, title: "Day 9 · Maus II (Reading)", path: "day9-maus2/", std: ["SS.9-12.WH.30", "SS.9-12.WH.33"] },
  "day10-wwii-comics":           { course: "world-history", unit: 1, day: 10, title: "Day 10 · What Wins a War? 1940s War Comics (Reading)", path: "day10-wwii-comics/", std: ["SS.9-12.WH.32", "SS.9-12.WH.33"] },  // public-domain 1940s comics fact-check (Fynn, 11-03)
  "day11-wwii-peace":            { course: "world-history", unit: 1, day: 11, title: "Day 11 · Never Again? A 1945 Comic's Peace Plan (Reading)", path: "day11-wwii-peace/", std: ["SS.9-12.WH.31", "SS.9-12.WH.29"] },  // public-domain 1945 True Comics #44 fact-check (Fynn, 11-03)
  "wh-u1-d12-showdown":          { course: "world-history", unit: 1, day: 12, title: "Day 12 · Unit Showdown: Halftime (Rounds 1–4)", path: "world-history/u1-showdown/", noVideo: true, std: ["SS.9-12.WH.24", "SS.9-12.WH.25", "SS.9-12.WH.27", "SS.9-12.WH.29"] },  // Fynn 11-14: one review game across both block days (replaces Jojo Rabbit); built from the Unit 1 test. Halftime turn-in = test Parts 1-4
  "wh-u1-d13-showdown":          { course: "world-history", unit: 1, day: 13, title: "Day 13 · Unit Showdown: Final (Rounds 5–8)", path: "world-history/u1-showdown/", noVideo: true, std: ["SS.9-12.WH.30", "SS.9-12.WH.31", "SS.9-12.WH.32", "SS.9-12.WH.33"] },  // same game; Final turn-in = test Parts 5-8
  "wh-u1-d12-blooket":           { course: "world-history", unit: 1, day: 12, turnIn: false, std: [], title: "Day 12 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6afc6c6bf89e4e2b89c7b87b" },  // Fynn 11-17: 25-question review built from the Unit 1 test (Form A) + vocab words; on both review days
  "wh-u1-d13-blooket":           { course: "world-history", unit: 1, day: 13, turnIn: false, std: [], title: "Day 13 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6afc6c6bf89e4e2b89c7b87b" },

  // ---- U.S. History · Unit 1 (Roaring 20s & Great Depression) · outside links, no dashboard turn-in (turnIn: false) ----
  "ush-u1-gd-assignment":     { course: "us-history", unit: 1, day: 1, turnIn: false, std: [], title: "Days 1–3 · Great Depression Project (Word)", path: "https://linnmarcsd-my.sharepoint.com/:w:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQAIG6nonFrZTpOf7Br6vdQGAVsfVh9lwF7Tub5K5XmvHl8?e=5uRa7c" },
  "ush-u1-cinderella-man":    { course: "us-history", unit: 1, day: 4, turnIn: false, std: [], title: "Days 4–5 · Cinderella Man (Movie)", path: "https://www.youtube.com/watch?v=ADPpVYZm-eM&t=1646s" },
  "ush-u1-cinderella-material": { course: "us-history", unit: 1, day: 4, turnIn: false, std: [], title: "Days 4–5 · Cinderella Man Material", path: "https://linnmarcsd-my.sharepoint.com/:b:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQAaaJk3W85dR4h3vaWo2FlTAV6B_M1nBDfCpMYw1j9tULw?e=5KfSha" },
  "ush-u1-summative-review":  { course: "us-history", unit: 1, day: 6, turnIn: false, std: [], title: "Day 6 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6add779bca99907cdd239286" },
  "ush-u1-summative":         { course: "us-history", unit: 1, day: 6, turnIn: false, std: [], title: "Day 6 · Summative", path: "https://drive.google.com/file/d/1vKCQPnDPDUgm4jGxk1YxoskBTI21k-9K/view?usp=sharing" },
  "ush-u1-summative-key":     { course: "us-history", unit: 1, day: 6, turnIn: false, std: [], title: "Day 6 · Summative Teacher Key", path: "https://drive.google.com/file/d/1graudmE3cWwLWBhDBhm1yrE_Gl8sh18D/view?usp=sharing" },

  // ---- U.S. History · Unit 2 (World War II) ----
  "wwii-graphic-reading-day1":   { course: "us-history", unit: 2, day: 1, title: "Day 1 · Maus I (Reading)", path: "wwii-graphic-reading/#day1", std: ["SS.9-12.US.29", "SS.9-12.US.30"] },
  "wwii-graphic-reading-day2":   { course: "us-history", unit: 2, day: 2, title: "Day 2 · Maus II (Reading)", path: "wwii-graphic-reading/#day2", std: ["SS.9-12.US.29", "SS.9-12.US.30"] },
  "wwii-graphic-reading-day3":   { course: "us-history", unit: 2, day: 3, pick: "ush-u2-d3", title: "Day 3 · Pick One: Anne Frank’s Diary (Reading)", path: "wwii-graphic-reading/#day3", std: ["SS.9-12.US.30"] },
  "ush-u2-d3-nazi-invasion":     { course: "us-history", unit: 2, day: 3, pick: "ush-u2-d3", title: "Day 3 · Pick One: I Survived: The Nazi Invasion, 1944 (Reading)", path: "us-history/u2-d3-nazi-invasion/", std: ["SS.9-12.US.30"] },  // Fynn 11-28: students pick this or Anne Frank (pick = only one of the group is needed). Graphic novel, Fynn's own copy.
  "wwii-graphic-reading-day4":   { course: "us-history", unit: 2, day: 4, title: "Day 4 · America Joins the War: Fight on the Home Front (Reading)", path: "wwii-graphic-reading/#day4", std: ["SS.9-12.US.29", "SS.9-12.US.31", "SS.9-12.US.33"] },
  "wwii-graphic-reading-day5":   { course: "us-history", unit: 2, day: 5, title: "Day 5 · Japanese American Incarceration Comics (Reading)", path: "wwii-graphic-reading/#day5", std: ["SS.9-12.US.31", "SS.9-12.US.33"] },

  // ---- Sociology · Unit 1 ----
  // Next Semester Sociology (teacher-only tab while it's being built, Fynn 12-10). One online page per day; Day 9 is in person.
  "socnext-u1-d1-night-one": { course: "sociology-next", unit: 1, day: 1, title: "Day 1 · Bonanza City: Night One (Kid Nation Ep. 1)", path: "sociology/next/u1-d1-night-one/", std: ["SS.9-12.Soc.2"] },
  // Next Semester Sociology Unit 1 Days 2-8 (Fynn, 12-10: "make the rest for this unit"). Shared engine: sociology/next/shared/vs-day.js
  "socnext-u1-d2-pay-day": { course: "sociology-next", unit: 1, day: 2, title: "Day 2 · Pay Day (Kid Nation Ep. 1, Part 2)", path: "sociology/next/u1-d2-pay-day/", std: ["SS.9-12.Soc.2"] },
  "socnext-u1-d3-trash-town": { course: "sociology-next", unit: 1, day: 3, title: "Day 3 · Trash Town (Kid Nation Ep. 6)", path: "sociology/next/u1-d3-trash-town/", std: ["SS.9-12.Soc.4"] },
  "socnext-u1-d4-gold-stars": { course: "sociology-next", unit: 1, day: 4, title: "Day 4 · The Gold District (Kid Nation Ep. 9)", path: "sociology/next/u1-d4-gold-stars/", std: ["SS.9-12.Soc.4"] },
  "socnext-u1-d5-no-rules": { course: "sociology-next", unit: 1, day: 5, title: "Day 5 · No More Rules (Kid Nation Ep. 13)", path: "sociology/next/u1-d5-no-rules/", std: ["SS.9-12.Soc.1"] },
  "socnext-u1-d6-same-genes": { course: "sociology-next", unit: 1, day: 6, title: "Day 6 · The Classic Experiments (Hawthorne, Asch, Bobo Doll, Brown Eyes/Blue Eyes + the triplets)", path: "sociology/next/u1-d6-same-genes/", std: ["SS.9-12.Soc.1"] },
  "socnext-u1-d7-secret-study": { course: "sociology-next", unit: 1, day: 7, title: "Day 7 · How Do We Know? (Literary Digest, Du Bois, Rosenhan, the smoke room + the triplets)", path: "sociology/next/u1-d7-secret-study/", std: ["SS.9-12.Soc.3"] },
  "socnext-u1-d8-ethics-board": { course: "sociology-next", unit: 1, day: 8, title: "Day 8 · The Ethics Board (Tuskegee, Milgram, Stanford Prison, Little Albert, Henrietta Lacks, Facebook + the triplets)", path: "sociology/next/u1-d8-ethics-board/", std: ["SS.9-12.Soc.3"] },
  // Unit 1 ends with a project, not a test (Fynn, 12-11): "Remake a Classic" poster on Days 9-10, graded 1-4 per standard. Test Forms A/B stay in Drive as backups, unlinked.
  "socnext-u1-d9-project": { course: "sociology-next", unit: 1, day: 9, turnIn: false, std: [], title: "Day 9 · Unit Project: Remake a Classic (Build Kit + Classic Cards, print)", path: "https://drive.google.com/file/d/1nT7a19EjcA8CVJ8EUaJ_eX0YJH3TRWT3/view" },
  // Next Semester Sociology Unit 2 (built 12-16, Fynn: "finish the rest of next semester sociology ... it's a draft"). Same engine as Unit 1.
  "socnext-u2-d1-new-kid-beijing": { course: "sociology-next", unit: 2, day: 1, title: "Day 1 · New Kid in Beijing (The Karate Kid, Part 1)", path: "sociology/next/u2-d1-new-kid-beijing/", std: ["SS.9-12.Soc.5"] },  // 12-17: Karate Kid replaced Mean Girls (Fynn)
  "socnext-u2-d2-the-jacket": { course: "sociology-next", unit: 2, day: 2, title: "Day 2 · Jacket On, Jacket Off (The Karate Kid, Part 2)", path: "sociology/next/u2-d2-the-jacket/", std: ["SS.9-12.Soc.5"] },
  "socnext-u2-d3-the-apology": { course: "sociology-next", unit: 2, day: 3, title: "Day 3 · The Apology (The Karate Kid, Part 3)", path: "sociology/next/u2-d3-the-apology/", std: ["SS.9-12.Soc.6", "SS.9-12.Soc.8"] },
  "socnext-u2-d3-alt-mother-tongue": { course: "sociology-next", unit: 2, day: 3, alt: true, title: "Day 3 · Alternate Reading: Mother Tongue", path: "sociology/next/u2-alt-mother-tongue/", std: ["SS.9-12.Soc.5", "SS.9-12.Soc.6"] },  // 12-17 transfer
  "socnext-u2-d4-chris-monday": { course: "sociology-next", unit: 2, day: 4, title: "Day 4 · Chris Gardner's San Francisco (The Pursuit of Happyness, Part 1)", path: "sociology/next/u2-d4-chris-monday/", std: ["SS.9-12.Soc.7"] },
  "socnext-u2-d5-bathroom-night": { course: "sociology-next", unit: 2, day: 5, title: "Day 5 · The Night in the Station (The Pursuit of Happyness, Part 2)", path: "sociology/next/u2-d5-bathroom-night/", std: ["SS.9-12.Soc.7", "SS.9-12.Soc.8"] },
  // Unit 2 ends with a project, not a test (same as Unit 1). Test Forms A/B + key are in Drive as backups, unlinked.
  "socnext-u2-d6-project": { course: "sociology-next", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Unit Trial: The New Kid and the System (Trial Kit, print)", path: "https://drive.google.com/file/d/1doay90ZuZd9_xwFycu3GFocbQW-kaO0I/view" },  // 12-17: Fynn chose live courtroom trials over the booklet projects
  "socnext-u2-review": { course: "sociology-next", unit: 2, day: 6, title: "Day 6 · Unit 2 Review Run (trial warm-up, about 10 min)", path: "sociology/next/u2-review/", std: ["SS.9-12.Soc.5", "SS.9-12.Soc.6", "SS.9-12.Soc.7", "SS.9-12.Soc.8"] },  // 12-17 made: review game on the project day (like this semester's Blookets)
  // Next Semester Sociology Unit 3 (built 12-16, draft). Butter Battle Book Days 1-2, Lord of the Flies Days 3-6, project Day 7.
  "socnext-u3-d1-butter-side-up": { course: "sociology-next", unit: 3, day: 1, title: "Day 1 · Butter Side Up (The Butter Battle Book + Duck and Cover)", path: "sociology/next/u3-d1-butter-side-up/", std: ["SS.9-12.Soc.9"] },
  "socnext-u3-d2-the-wall": { course: "sociology-next", unit: 3, day: 2, title: "Day 2 · The Wall (The Butter Battle Book, Part 2)", path: "sociology/next/u3-d2-the-wall/", std: ["SS.9-12.Soc.11"] },
  "socnext-u3-d3-the-conch": { course: "sociology-next", unit: 3, day: 3, title: "Day 3 · The Conch (Lord of the Flies, Chapters 1-3)", path: "sociology/next/u3-d3-the-conch/", std: ["SS.9-12.Soc.9"] },
  "socnext-u3-d3-alt-lotf": { course: "sociology-next", unit: 3, day: 3, alt: true, title: "Day 3 · Alternate Reading (missed the movie): Lord of the Flies, Retold", path: "sociology/next/u3-alt-lord-of-the-flies/", std: ["SS.9-12.Soc.10", "SS.9-12.Soc.11"] },  // 12-17 transfer from this semester (own id)
  "socnext-u3-d3-alt-persepolis": { course: "sociology-next", unit: 3, day: 3, alt: true, title: "Day 3 · Alternate Reading: Caught in Tehran: Who Decides What's Deviant? (Persepolis)", path: "sociology/next/u3-alt-persepolis/", std: ["SS.9-12.Soc.9", "SS.9-12.Soc.11"] },  // 12-17 transfer (graphic novel)
  "socnext-u3-d4-the-mask": { course: "sociology-next", unit: 3, day: 4, title: "Day 4 · The Mask (Lord of the Flies, Chapters 4-6)", path: "sociology/next/u3-d4-the-mask/", std: ["SS.9-12.Soc.10"] },
  "socnext-u3-d4-alt-ms-marvel": { course: "sociology-next", unit: 3, day: 4, alt: true, title: "Day 4 · Alternate Reading: Ms. Marvel: No Normal, Retold", path: "sociology/next/u3-alt-ms-marvel/", std: ["SS.9-12.Soc.10"] },  // 12-17 transfer (graphic novel)
  "socnext-u3-d5-jacks-tribe": { course: "sociology-next", unit: 3, day: 5, title: "Day 5 · Jack's Tribe (Lord of the Flies, Chapters 7-9)", path: "sociology/next/u3-d5-jacks-tribe/", std: ["SS.9-12.Soc.11"] },
  "socnext-u3-d6-rescue": { course: "sociology-next", unit: 3, day: 6, title: "Day 6 · Rescue (Lord of the Flies, Chapters 10-12)", path: "sociology/next/u3-d6-rescue/", std: ["SS.9-12.Soc.9", "SS.9-12.Soc.11"] },
  "socnext-u3-d7-project": { course: "sociology-next", unit: 3, day: 7, turnIn: false, std: [], title: "Day 7 · Unit Trial: The Island v. Jack Merridew (Trial Kit, print)", path: "https://drive.google.com/file/d/1JqS9X2CwGvsu5XMyEW9uc68xUq9zKQd1/view" },  // 12-17: Fynn chose live courtroom trials over the booklet projects
  "socnext-u3-review": { course: "sociology-next", unit: 3, day: 7, title: "Day 7 · Unit 3 Review Run (trial warm-up, about 10 min)", path: "sociology/next/u3-review/", std: ["SS.9-12.Soc.9", "SS.9-12.Soc.10", "SS.9-12.Soc.11"] },  // 12-17 made
  "socnext-u4-d1-who-gets-a-lifeboat": { course: "sociology-next", unit: 4, day: 1, title: "Day 1 · Who Gets a Lifeboat? (Titanic + the 1,082-to-1 pay gap)", path: "sociology/next/u4-d1-who-gets-a-lifeboat/", std: ["SS.9-12.Soc.12"] },
  "socnext-u4-d1-alt-titanic": { course: "sociology-next", unit: 4, day: 1, alt: true, title: "Day 1 · Alternate Reading (missed the movie): Titanic: A Ship Built in Layers", path: "sociology/next/u4-alt-titanic/", std: ["SS.9-12.Soc.12"] },  // 12-17 transfer from this semester (own id)
  "socnext-u4-d2-the-storm": { course: "sociology-next", unit: 4, day: 2, title: "Day 2 · The Storm (I Survived Hurricane Katrina + the 15-year health gap)", path: "sociology/next/u4-d2-the-storm/", std: ["SS.9-12.Soc.13"] },
  "socnext-u4-d3-the-blind-side": { course: "sociology-next", unit: 4, day: 3, title: "Day 3 · The Blind Side (individual vs. institutional racism, redlining)", path: "sociology/next/u4-d3-the-blind-side/", std: ["SS.9-12.Soc.14"] },
  "socnext-u4-d3-alt-wake": { course: "sociology-next", unit: 4, day: 3, alt: true, title: "Day 3 · Alternate Reading: One Family, Four Generations (Wake)", path: "sociology/next/u4-alt-wake/", std: ["SS.9-12.Soc.12", "SS.9-12.Soc.14"] },  // 12-17 transfer (graphic novel)
  "socnext-u4-d4-the-price-tag": { course: "sociology-next", unit: 4, day: 4, title: "Day 4 · The Price Tag (The Social Network, the pay gap, the pink tax)", path: "sociology/next/u4-d4-the-price-tag/", std: ["SS.9-12.Soc.14"] },
  "socnext-u4-d5-both-at-once": { course: "sociology-next", unit: 4, day: 5, title: "Day 5 · Both at Once (Kimberlé Crenshaw + DeGraffenreid v. GM)", path: "sociology/next/u4-d5-both-at-once/", std: ["SS.9-12.Soc.13"] },
  "socnext-u4-d6-good-trouble": { course: "sociology-next", unit: 4, day: 6, title: "Day 6 · Good Trouble (John Lewis: Run + Good Trouble)", path: "sociology/next/u4-d6-good-trouble/", std: ["SS.9-12.Soc.15"] },
  "socnext-u4-d7-project": { course: "sociology-next", unit: 4, day: 7, turnIn: false, std: [], title: "Day 7 · Unit Trial: Third Class v. the White Star Line (Trial Kit, print)", path: "https://drive.google.com/file/d/1WQdZiArfexGnKDzw7ReTrxtKT2jO-0vU/view" },  // 12-17: Fynn chose live courtroom trials over the booklet projects
  "socnext-u4-review": { course: "sociology-next", unit: 4, day: 7, title: "Day 7 · Unit 4 Review Run (trial warm-up, about 10 min)", path: "sociology/next/u4-review/", std: ["SS.9-12.Soc.12", "SS.9-12.Soc.13", "SS.9-12.Soc.14", "SS.9-12.Soc.15"] },  // 12-17 made
  "sociology-day-1-reading":                  { course: "sociology", unit: 1, day: 1, title: "Day 1 · What Is Sociology? (Reading)", path: "sociology/day-1-reading/", std: ["SS.9-12.Soc.2"] },
  "sociology-day-2-sociological-imagination": { course: "sociology", unit: 1, day: 2, title: "Day 2 · The Sociological Imagination (Reading + Writing Prompt)", path: "sociology/u1-d2-imagination-day/", std: ["SS.9-12.Soc.2"] },  // Fynn 12-01: one site per day (past day, keeps both grade columns): sociology/u1-d2-imagination-day/
  "sociology-day-3-founders":                 { course: "sociology", unit: 1, day: 3, title: "Day 3 · Origins and Founders (Reading)", path: "sociology/day-3-founders/", std: ["SS.9-12.Soc.4"] },
  "sociology-day-4-perspectives":             { course: "sociology", unit: 1, day: 4, title: "Day 4 · Sociological Perspectives (Reading) + Theory Casebook", path: "sociology/u1-d4-perspectives-day/", std: ["SS.9-12.Soc.4"] },  // Fynn 12-01: one site per day (past day, keeps both grade columns): sociology/u1-d4-perspectives-day/
  "sociology-theory-casebook":                { hideLink: true, inBundle: "sociology-day-4-perspectives", course: "sociology", unit: 1, day: 4, title: "Day 4 · Theory Casebook", path: "day-4-theory-casebook/", std: ["SS.9-12.Soc.4"] },  // Fynn 12-01: inside sociology/u1-d4-perspectives-day/ (keeps its own grade column; students see it alone only if marked M)
  "sociology-day-7-research-ethics":          { course: "sociology", unit: 1, day: 7, title: "Day 7 · Ethics in Sociological Research (Reading)", path: "sociology/day-7-research-ethics/", std: ["SS.9-12.Soc.1", "SS.9-12.Soc.3"] },
  "sociology-unit1-review-seahaven":          { course: "sociology", unit: 1, day: 9, title: "Day 9 · Unit 1 Review · Escape from Seahaven", path: "sociology-ethics-review/", std: ["SS.9-12.Soc.2", "SS.9-12.Soc.4", "SS.9-12.Soc.1", "SS.9-12.Soc.3"] },
  "soc-u1-d8-truman-spot-it": { course: "sociology", unit: 1, day: 8, turnIn: false, std: [], title: "Day 8 · Truman Show Spot-It Guide (Printed)", path: "https://mr-topp.github.io/Social-Studies-Dashboard/sociology/printables/truman-show-spot-it-guide.pdf" },  // Fynn 11-10: printed viewing guide for the movie

  // ---- Sociology · Unit 2 ----
  "sociology-unit2-day1-first-shift":         { course: "sociology", unit: 2, day: 1, title: "Day 1 · Why Did That Blow Up?", path: "sociology/u2-d1-why-blow-up/", std: ["SS.9-12.Soc.5", "SS.9-12.Soc.7"] },
  "sociology-unit2-arrival-culture":          { course: "sociology", unit: 2, day: 2, title: "Day 2 · Mother Tongue (Reading)", path: "sociology/u2-d2-mother-tongue/", std: ["SS.9-12.Soc.5", "SS.9-12.Soc.6"] },

  // ---- Government · Unit 1 ----
  "gov-u1-d1-bell-why-gov": { course: "government", unit: 1, day: 1, title: "Day 1 · Bell Ringer: Why Do We Need Government? (Reading)", path: "civics/bell-ringers/?r=why-gov", std: ["SS.9-12.Gov.1"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u1-d2-bell-england": { course: "government", unit: 1, day: 2, title: "Day 2 · Bell Ringer: Rules for Kings (Reading)", path: "civics/bell-ringers/?r=england", std: ["SS.9-12.Gov.4"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u1-d3-bell-republic": { course: "government", unit: 1, day: 3, title: "Day 3 · Bell Ringer: Who Holds the Power? (Reading)", path: "civics/bell-ringers/?r=republic", std: ["SS.9-12.Gov.1"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u1-d4-bell": { course: "government", unit: 1, day: 4, title: "Day 4 · Bell Ringer: Road to Revolution + The Declaration of Independence (Reading)", path: "civics/bell-ringers/?r=revolution,declaration", std: ["SS.9-12.Gov.3"] },  // We the People: 2 readings in ONE turn-in (Fynn 11-15: one assignment, not separate ones)
  "gov-u1-d5-bell-articles": { course: "government", unit: 1, day: 5, title: "Day 5 · Bell Ringer: The Articles of Confederation Flop (Reading)", path: "civics/bell-ringers/?r=articles", std: ["SS.9-12.Gov.3"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u1-d6-bell": { course: "government", unit: 1, day: 6, title: "Day 6 · Bell Ringer: Big States vs. Small States + The Slavery Compromises (Reading)", path: "civics/bell-ringers/?r=compromise,slavery", std: ["SS.9-12.Gov.4"] },  // We the People: 2 readings in ONE turn-in (Fynn 11-15: one assignment, not separate ones)
  "gov-u1-d7-bell-checks": { course: "government", unit: 1, day: 7, title: "Day 7 · Bell Ringer: Checks and Balances (Reading)", path: "civics/bell-ringers/?r=checks", std: ["SS.9-12.Gov.4"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u1-d8-bell": { course: "government", unit: 1, day: 8, title: "Day 8 · Bell Ringer: The Fight to Ratify + The Bill of Rights (Reading)", path: "civics/bell-ringers/?r=ratify,billofrights", std: ["SS.9-12.Gov.3"] },  // We the People: 2 readings in ONE turn-in (Fynn 11-15: one assignment, not separate ones)
  "gov-u1-d9-bell": { course: "government", unit: 1, day: 9, title: "Day 9 · Bell Ringer: Federalism + Iowa's Constitution (Reading)", path: "civics/bell-ringers/?r=federalism,iowa", std: ["SS.9-12.Gov.9", "SS.9-12.Gov.3"] },  // We the People: 2 readings in ONE turn-in (Fynn 11-15: one assignment, not separate ones)
  "gov-stranded-day1":                { course: "government", unit: 1, day: 1, title: "Day 1 · Stranded: Govern or Collapse", path: "civics/stranded-government/", std: ["SS.9-12.Gov.1", "SS.9-12.Gov.5"] },
  "gov-my-country-day3":              { course: "government", unit: 1, day: 3, title: "Day 3 · My Country, My Rules", path: "civics/my-country-my-rules/", std: ["SS.9-12.Gov.1", "SS.9-12.Gov.4"] },
  "gov-articles-day5":                { course: "government", unit: 1, day: 5, title: "Day 5 · 13 States. One Mess. + Fixing the Flaws", path: "civics/gov-u1-d5-articles-day/", std: ["SS.9-12.Gov.3", "SS.9-12.Gov.9"] },  // Fynn 12-01: one site per day (past day, keeps both grade columns): civics/gov-u1-d5-articles-day/
  "gov-missing-constitution-day7":    { course: "government", unit: 1, day: 7, title: "Day 7 · Principle Rush", path: "civics/missing-constitution/", std: ["SS.9-12.Gov.3", "SS.9-12.Gov.4"] },
  // 2026-11-15: Democracy Visualized readings (Days 1, 2, 7, 9) taken off by Fynn; We the People bell ringers replace them. Files kept at civics/democracy-visualized/.
  // ---- Government · Unit 1 · printed/outside resources from the Schoology day posts (links only, no turn-in) ----
  // 2026-11-03 (Fynn): his own printouts (notes, scavenger hunt, posters, "Do Together" sheets) are alternatives (alt: true); iCivics stays main. Later 11-03: the Day 4 Founding-Idea Scavenger Hunt is the main Day 4 activity (not alt).
  // 2026-11-29 (Fynn): ALL printed versions in Government (iCivics packets + his own printouts) are now alternatives (alt: true); the online versions are the main assignments.
  "gov-u1-d2-why-government": { alt: true, course: "government", unit: 1, day: 2, turnIn: false, std: [], title: "Day 2 · Why Government? — iCivics (Printed)", path: "https://ed.icivics.org/sites/default/files/2024-08/Why%20Government_Student%20Docs_0.pdf" },
  "gov-u1-d2-why-government-key": { course: "government", unit: 1, day: 2, turnIn: false, std: [], title: "Day 2 · Why Government? Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/10454/assets/why_government_answer_key.pdf" },
  "gov-u1-d2-why-government-online": { course: "government", unit: 1, day: 2, std: ["SS.9-12.Gov.1"], title: "Day 2 · Why Government?: Activity Pages (Online)", path: "civics/icivics/why-government/" },  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)
  "gov-u1-d2-blooket": { course: "government", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Blooket (Schoology review set)", path: "https://dashboard.blooket.com/set/68cade675c6118507c3aacd4" },
  "gov-u1-d3-my-country-example": { course: "government", unit: 1, day: 3, turnIn: false, std: [], title: "Day 3 · My Country, My Rules Example", path: "https://linnmarcsd-my.sharepoint.com/:b:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQCdMhmH97u4SL9wlKVMH2n5AaYxphYqCYYHfmlLN1e0YKc?e=R3Rinw" },
  "gov-u1-d4-scavenger-hunt": { alt: true, teacherOnly: true, course: "government", unit: 1, day: 4, turnIn: false, std: [], title: "Day 4 · Founding-Idea Scavenger Hunt (Printed)", path: "https://linnmarcsd-my.sharepoint.com/:w:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQADcWjqUzgBQoSnVOb7LNykAVObTUGWWPE1nDh5aqajXe8?e=IA4y6k" },
  "gov-u1-d4-scavenger-hunt-online": { course: "government", unit: 1, day: 4, std: ["SS.9-12.Gov.3"], title: "Day 4 · Founding-Idea Scavenger Hunt (Online)", path: "civics/online-handouts/founding-idea-scavenger-hunt/" },  // printed handout made online, same Evidence Board task + "who was left out" from the source notes (Fynn, 11-19)
  "gov-u1-d5-aofc-together": { hideLink: true, inBundle: "gov-articles-day5", course: "government", unit: 1, day: 5, turnIn: false, std: [], title: "Day 5 · Articles of Confederation — Do Together", path: "https://linnmarcsd-my.sharepoint.com/:b:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQCUY660iFbdRqkeKEGH08rrATBTFIPSfFWgWYozVo_zlrI?e=Ygx6GN" },  // Fynn 12-01: inside civics/gov-u1-d5-articles-day/ (keeps its own grade column; students see it alone only if marked M)
  "gov-u1-d5-aoc": { alt: true, teacherOnly: true, course: "government", unit: 1, day: 5, turnIn: false, std: [], title: "Day 5 · Articles of Confederation (Printed)", path: "https://linnmarcsd-my.sharepoint.com/:b:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQDWzKQ8oz4RTKNS8_jCz9waAY1mQa7tEb58TEevIc7SvPU?e=8ERHfh" },
  "gov-u1-d5-fixing-flaws-online": { hideLink: true, inBundle: "gov-articles-day5", course: "government", unit: 1, day: 5, std: ["SS.9-12.Gov.3"], title: "Day 5 · Fixing the Flaws: Articles of Confederation (Online)", path: "civics/online-handouts/fixing-the-flaws/" },  // printed handout made online, same tasks; comic strip = 5 captions (Fynn, 11-19)  // Fynn 12-01: inside civics/gov-u1-d5-articles-day/ (keeps its own grade column; students see it alone only if marked M)
  "gov-u1-d6-compromises": { alt: true, course: "government", unit: 1, day: 6, turnIn: false, std: [], title: "Day 6 · Constitutional Compromises — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/2624198/assets/major_clash_student_docs.pdf" },
  "gov-u1-d6-compromises-key": { course: "government", unit: 1, day: 6, turnIn: false, std: [], title: "Day 6 · Constitutional Compromises Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/2624198/assets/major_clash_answer_key.pdf" },
  "gov-u1-d6-compromises-online": { course: "government", unit: 1, day: 6, std: ["SS.9-12.Gov.4"], title: "Day 6 · Constitutional Compromises + Federalists vs. Anti-Federalists", path: "civics/gov-u1-d6-compromises-day/" },  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)  // Fynn 12-01: one site per day (past day, keeps both grade columns): civics/gov-u1-d6-compromises-day/
  "gov-u1-d6-fed-antifed": { alt: true, course: "government", unit: 1, day: 6, turnIn: false, std: [], title: "Day 6 · Federalists vs. Anti-Federalists — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/403058/assets/federalists_and_anti-federalists_student_docs.pdf" },
  "gov-u1-d6-fed-antifed-key": { course: "government", unit: 1, day: 6, turnIn: false, std: [], title: "Day 6 · Federalists vs. Anti-Federalists Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/403058/assets/federalists_and_anti-federalists_answer_key.pdf" },
  "gov-u1-d6-fed-antifed-online": { hideLink: true, inBundle: "gov-u1-d6-compromises-online", course: "government", unit: 1, day: 6, std: ["SS.9-12.Gov.3"], title: "Day 6 · Federalists vs. Anti-Federalists: Activity Page (Online)", path: "civics/icivics/federalists-anti-federalists/" },  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)  // Fynn 12-01: inside civics/gov-u1-d6-compromises-day/ (keeps its own grade column; students see it alone only if marked M)
  "gov-u1-d7-notes": { alt: true, course: "government", unit: 1, day: 7, turnIn: false, std: [], title: "Day 7 · Constitution Notes (Printed)", path: "https://linnmarcsd-my.sharepoint.com/:w:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQAwfWzZ2W9DTKAoWz9NNRRZAQfnJhpOBpCul4BVRPJmELU?e=dveBI4" },
  "gov-u1-d8-notes": { alt: true, course: "government", unit: 1, day: 8, turnIn: false, std: [], title: "Day 8 · Bill of Rights Notes (Printed)", path: "https://linnmarcsd-my.sharepoint.com/:w:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQCqn_k7nmtPSaVOcFMTyTGVAaV1F9ctGn30rNW751H_Sn8?e=LWjXHe" },
  "gov-u1-d8-matching": { alt: true, course: "government", unit: 1, day: 8, turnIn: false, std: [], title: "Day 8 · Matching the Bill of Rights (Printed)", path: "https://linnmarcsd-my.sharepoint.com/:p:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQDkLW0Q7EiKRo61374-4jmZAboewXYpSzSZjYvdtkPRmYo?e=S6EmYZ" },
  "gov-u1-d8-do-i-have-a-right": { course: "government", unit: 1, day: 8, turnIn: false, std: [], title: "Day 8 · Do I Have a Right? — iCivics Game", path: "https://ed.icivics.org/resources/game/42/do-i-have-a-right" },
  "gov-u1-d9-fed-state-local": { hideLink: true, inBundle: "gov-u1-d9-federal-in-federalism-online", course: "government", unit: 1, day: 9, turnIn: false, std: [], title: "Day 9 · Federal, State, Local or Shared? — Do Together", path: "https://linnmarcsd-my.sharepoint.com/:w:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQAeTpymm_epSYB6uzJUoRCDAejc7s4Awhkr0Kqt5LPrTCA?e=B8W7yf" },  // Fynn 12-01: inside civics/gov-u1-d9-federalism-day/ (keeps its own grade column; students see it alone only if marked M)
  "gov-u1-d9-federal-in-federalism": { alt: true, course: "government", unit: 1, day: 9, turnIn: false, std: [], title: "Day 9 · The Federal in Federalism — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/562135/assets/the_federal_in_federalism_student_docs.pdf" },
  "gov-u1-d9-federal-in-federalism-key": { course: "government", unit: 1, day: 9, turnIn: false, std: [], title: "Day 9 · The Federal in Federalism Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/562135/assets/the_federal_in_federalism_answer_key.pdf" },
  "gov-u1-d9-federal-in-federalism-online": { course: "government", unit: 1, day: 9, std: ["SS.9-12.Gov.9"], title: "Day 9 · Federal, State, Local or Shared? + The Federal in Federalism", path: "civics/gov-u1-d9-federalism-day/" },  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)  // Fynn 12-01: one site per day (past day, keeps both grade columns): civics/gov-u1-d9-federalism-day/
  "gov-u1-d10-review": { course: "government", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6a998e452d347390093ca079" },
  "gov-u1-d10-summative": { course: "government", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative (Form A)", path: "https://docs.google.com/document/d/1bPK0sJephh52TJ1rgAYxJZsMLDww9mJv70ehzwZ9Lwg/edit" },
  "gov-u1-d10-summative-key": { course: "government", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1vLWWdJ2LGh9r6m43fp2tjtsrogpXLBeNqNzMYsZRkzA/edit" },
  "gov-u1-d10-summative-b": { course: "government", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/15R3ZLrOHgREA6ocrjb3Ea32TgMvbUq9KOoTaa_ECmEg/edit" },
  "gov-u1-d10-summative-b-key": { course: "government", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1Bjco8mofPkBbCiGhgXDJ6aQVZX3KkTpcfU0GSZGIEtM/edit" },

  // ---- Government · Unit 2 ----
  "gov-u2-d2-bell-parties": { course: "government", unit: 2, day: 2, title: "Day 2 · Bell Ringer: Where Political Parties Came From (Reading)", path: "civics/bell-ringers/?r=parties", std: ["SS.9-12.Gov.12"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u2-d5-bell": { course: "government", unit: 2, day: 5, title: "Day 5 · Bell Ringer: Who Gets to Vote? + How Citizens Take Part + Rights Come With Responsibilities (Reading)", path: "civics/bell-ringers/?r=voting,participate,responsibility", std: ["SS.9-12.Gov.14", "SS.9-12.Gov.17", "SS.9-12.Gov.16"] },  // We the People: 3 readings in ONE turn-in (Fynn 11-15: one assignment; 11-19: Rights/Responsibilities moved here from Day 4, no Day 4 bell ringer)
  "gov-unit2-day1-the-feed":          { course: "government", unit: 2, day: 1, title: "Day 1 · Decision Desk: Ideology vs. Party", path: "civics/unit2-day1-the-feed/", std: ["SS.9-12.Gov.12"] },
  "gov-unit2-day2-fair-game":        { course: "government", unit: 2, day: 2, title: "Day 2 · Fair Game: Comparing the Parties", path: "civics/unit2-day2-fair-game/", std: ["SS.9-12.Gov.12"] },
  // 2026-11-06: Lobby Day (civics/unit2-day2-lobby-day/) taken off Gov U2 Day 4 by Fynn. Game files kept on the site.
  // ---- Government · Unit 2 · activities from the Schoology day posts (links only, no turn-in) ----
  // 2026-11-19 (Fynn): Political Party Poster (Printed) taken off both dashboards entirely.
  "gov-u2-d2-pew-quiz": { course: "government", unit: 2, day: 1, turnIn: false, std: [], title: "Day 1 · Pew Political Typology Quiz (Optional, results stay private)", path: "https://www.pewresearch.org/politics/quiz/political-typology/" },
  "gov-u2-d3-signal-break": { course: "government", unit: 2, day: 3, std: ["SS.9-12.Gov.12"], title: "Day 3 · Signal Break: Check It, Call It, Clap Back", path: "civics/unit2-day3-signal-break/" },  // rebuilt one-player on GitHub 11-06 (was a ChatGPT site)
  "gov-u2-d4-interest-groups": { alt: true, course: "government", unit: 2, day: 4, turnIn: false, std: [], title: "Day 4 · Interest Groups — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/166930/assets/interest_groups_student_docs.pdf" },
  "gov-u2-d4-interest-groups-key": { course: "government", unit: 2, day: 4, turnIn: false, std: [], title: "Day 4 · Interest Groups Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/166930/assets/interest_groups_answer_key.pdf" },
  "gov-u2-d4-interest-groups-online": { course: "government", unit: 2, day: 4, std: ["SS.9-12.Gov.12"], title: "Day 4 · Interest Groups: Pages 5–6 (Online)", path: "civics/unit2-day4-interest-groups/" },  // iCivics pp. 5–6 made online, same 4 tasks (Fynn, 11-19)
  "gov-u2-d5-election-sim": { course: "government", unit: 2, day: 5, turnIn: false, std: [], title: "Day 5 · Presidential Election Simulation + Win the White House (Games)", path: "civics/gov-u2-d5-election-day/" },  // Fynn 12-01: one site per day (past day, keeps both grade columns): civics/gov-u2-d5-election-day/
  "gov-u2-d5-win-white-house": { hideLink: true, inBundle: "gov-u2-d5-election-sim", course: "government", unit: 2, day: 5, turnIn: false, std: [], title: "Day 5 · Win the White House — iCivics Game", path: "https://ed.icivics.org/resources/game/67038/win-the-white-house" },  // Fynn 12-01: inside civics/gov-u2-d5-election-day/ (keeps its own grade column; students see it alone only if marked M)
  "gov-u2-d7-review": { course: "government", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6aa09dfe760efeaa1135c5b7" },
  "gov-u2-d7-summative": { course: "government", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative (Form A)", path: "https://docs.google.com/document/d/1NmA1UFbPv7QwTpiHTMQpCrG0rt2Izql-IlULiUNJP4E/edit" },
  "gov-u2-d7-summative-key": { course: "government", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1DWdlvVGbelbw67HFCcnoqWVC-HfvNo9qAzjZnekLw8M/edit" },
  "gov-u2-d7-summative-b": { course: "government", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1SyZAzGGwCH0uyDBtytaV6ui6-8K3xadyr0pJLjg1g84/edit" },
  "gov-u2-d7-summative-b-key": { course: "government", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1kyO8LAGOmw9sOe_4VcLTIKJQTRkLPF0rHrzzlA71Od8/edit" },

  // ---- Government · Unit 3 (Judicial) · activities from the Schoology day posts (links only, no turn-in) ----
  "gov-u3-d1-bell": { course: "government", unit: 3, day: 1, title: "Day 1 · Bell Ringer: How Courts Work: The Court System and Equal Protection (Reading)", path: "civics/bell-ringers/?r=courts,equal", std: ["SS.9-12.Gov.8"] },  // We the People readings in ONE turn-in (Fynn 11-15). Fynn 11-30: the Gault reading is dropped; it gave away the ruling students vote on in The Appeal (Case 2) right after it. Two readings now: courts + equal.
  "gov-u3-d1-interpreting": { alt: true, course: "government", unit: 3, day: 2, turnIn: false, std: [], title: "Day 2 · Interpreting the Constitution — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/587/assets/interpreting_the_constitution_student_docs.pdf" },
  "gov-u3-d1-interpreting-key": { course: "government", unit: 3, day: 2, turnIn: false, std: [], title: "Day 2 · Interpreting the Constitution Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/587/assets/interpreting_the_constitution_answer_key.pdf" },
  // Fynn 12-01: combined into gov-u3-d2-the-appeal (one site, one turn-in: civics/gov-u3-d2-judicial-review/, Part 2); page kept, unlinked: "gov-u3-d2-interpreting-online": { course: "government", unit: 3, day: 2, std: ["SS.9-12.Gov.8"], title: "Day 2 · Interpreting the Constitution: Activity Pages (Online)", path: "civics/icivics/interpreting-the-constitution/" },  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)
  "gov-u3-d1-the-appeal": { course: "government", unit: 3, day: 1, title: "Day 1 · The Appeal + The Supreme in Supreme Court", path: "civics/gov-u3-d1-courts-day/", std: ["SS.9-12.Gov.8"] },  // judge game: Miranda, Gault, T.L.O., Morse v. Frederick (Fynn, 11-14)  // Fynn 12-01: one site per day (past day, keeps both grade columns): civics/gov-u3-d1-courts-day/
  "gov-u3-d2-bell-bond": { course: "government", unit: 3, day: 2, title: "Day 2 · Bell Ringer: Judicial Review: Marbury + Julian Bond (Comic Reading)", path: "civics/gov-u3-d2-bond-reading/", std: ["SS.9-12.Gov.8"] },  // Run: Book One pages, Bond v. Floyd (Fynn 11-16: Rights Check, Day 2 bell ringer, scans online). Fynn 11-16: merged with the We the People Day 2 bell ringer into ONE (Marbury is reader page 1; How Judges Decide + Tinker dropped, Tinker is in The Appeal L2). Old link civics/bell-ringers/?r=marbury,interpret,tinker still works, just not listed.
  "gov-u3-d2-the-appeal": { course: "government", unit: 3, day: 2, title: "Day 2 · Judicial Review: The Appeal (Level 2) + Interpreting the Constitution", path: "civics/gov-u3-d2-judicial-review/", std: ["SS.9-12.Gov.8"] },  // Fynn 12-01: one site, one turn-in (Part 1 The Appeal L2, Part 2 iCivics Interpreting the Constitution pages)  // judicial review: Tinker, Ewing, Vernonia v. Acton, Roper v. Simmons (Fynn, 11-14)
  "gov-u3-d1-supreme": { alt: true, course: "government", unit: 3, day: 1, turnIn: false, std: [], title: "Day 1 · Supreme in Supreme Court — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/616/assets/supreme_in_supreme_court_student_docs.pdf" },
  "gov-u3-d1-supreme-key": { course: "government", unit: 3, day: 1, turnIn: false, std: [], title: "Day 1 · Supreme in Supreme Court Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/616/assets/supreme_in_supreme_court_answer_key.pdf" },
  "gov-u3-d1-supreme-online": { hideLink: true, inBundle: "gov-u3-d1-the-appeal", course: "government", unit: 3, day: 1, std: ["SS.9-12.Gov.8"], title: "Day 1 · The Supreme in Supreme Court: Activity Pages (Online)", path: "civics/icivics/supreme-in-supreme-court/" },  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)  // Fynn 12-01: inside civics/gov-u3-d1-courts-day/ (keeps its own grade column; students see it alone only if marked M)
  "gov-u3-d1-courts-book": { alt: true, course: "government", unit: 3, day: 1, title: "Day 1 · Alternate: How the Courts Work: From Trial to the Supreme Court (Book Reading)", path: "civics/gov-u3-d1-courts-book/", std: ["SS.9-12.Gov.8"] },  // Fynn 11-30: his judicial-branch book pp. 6-7, 14-23 (locked Linn-Mar Drive pages), "add these wherever they fit"
  "gov-u3-d2-checks-book": { alt: true, course: "government", unit: 3, day: 2, title: "Day 2 · Alternate: Who Checks the Courts? Judicial Review and Checks and Balances (Book Reading)", path: "civics/gov-u3-d2-checks-book/", std: ["SS.9-12.Gov.8"] },  // Fynn 11-30: same book, pp. 10-11
  "gov-u3-d3-review": { course: "government", unit: 3, day: 3, turnIn: false, std: [], title: "Day 3 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6abe6bb22cd0b625b10babad" },
  "gov-u3-d3-summative": { course: "government", unit: 3, day: 3, turnIn: false, std: [], title: "Day 3 · Summative (Form A)", path: "https://docs.google.com/document/d/1BUi3bKaezpBSho1mBfYRdvJpifLrjXTcnNTNiNS0kO4/edit" },
  // ---- Government · Unit 4 (Legislative) ----
  "gov-u4-d1-bell-congress-powers": { course: "government", unit: 4, day: 1, title: "Day 1 · Bell Ringer: What Can Congress Do? (Reading)", path: "civics/bell-ringers/?r=congress-powers", std: ["SS.9-12.Gov.6"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u4-d3-bell-rep-choice": { course: "government", unit: 4, day: 3, title: "Day 3 · Bell Ringer: The Representative's Choice (Reading)", path: "civics/bell-ringers/?r=rep-choice", std: ["SS.9-12.Gov.6"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u4-d1-branches-of-power": { alt: true, course: "government", unit: 4, day: 1, turnIn: false, std: [], title: "Day 1 · Branches of Power — iCivics Game", path: "https://ed.icivics.org/resources/game/74/branches-of-power" },  // Fynn 12-08: taken out of the Day 1 site (Part 1 only), now an alternative
  "gov-u4-d1-first-branch": { alt: true, course: "government", unit: 4, day: 1, turnIn: false, std: [], title: "Day 1 · First Branch — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/3018136/assets/first_branch_legislative_student_docs.pdf" },
  "gov-u4-d1-first-branch-key": { course: "government", unit: 4, day: 1, turnIn: false, std: [], title: "Day 1 · First Branch Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/3018136/assets/first_branch_legislative_answer_key.pdf" },
  "gov-u4-d1-first-branch-online": { course: "government", unit: 4, day: 1, std: ["SS.9-12.Gov.6"], title: "Day 1 · First Branch: Legislative (iCivics)", path: "civics/gov-u4-d1-legislative/" },  // Fynn 12-08: Part 1 only  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)  // Fynn 12-01: one site, one turn-in (Part 1 First Branch pages, Part 2 Branches of Power + 2 check questions)
  "gov-u4-congress-drop": { alt: true, course: "government", unit: 4, day: 3, turnIn: false, std: [], title: "Day 3 · Congress Drop (Live Class Game)", path: "https://congress-drop-live.floot.app/" },  // Fynn 12-08: taken out of the Day 3 site (Part 1 only), now an alternative
  "gov-u4-d3-capitol-crisis": { alt: true, course: "government", unit: 4, day: 3, turnIn: false, std: [], title: "Day 3 · Congress Scenario Game (Live Class Game)", path: "https://capitol-crisis-live.floot.app/" },  // Fynn 12-08: taken out of the Day 3 site (Part 1 only), now an alternative
  "gov-u4-lawcraft": { alt: true, course: "government", unit: 4, day: 2, turnIn: false, std: [], title: "Day 2 · LawCraft — iCivics Game", path: "https://ed.icivics.org/resources/game/593/lawcraft" },  // Fynn 12-08: taken out of the Day 2 site (Part 1 only), now an alternative
  "gov-u4-d2-poster": { alt: true, teacherOnly: true, course: "government", unit: 4, day: 2, turnIn: false, std: [], title: "Day 2 · Bill to Law Poster (Printed)", path: "https://linnmarcsd-my.sharepoint.com/:b:/g/personal/fynnley_toppert_linnmar_k12_ia_us/IQDZKivJQTMCToTLxsbAvRx-AeG08DTtcj8cNcXV4pUvvK0?e=4TfkoA" },
  "gov-u4-d2-bills-journey-online": { course: "government", unit: 4, day: 2, std: ["SS.9-12.Gov.6"], title: "Day 2 · Build the Bill’s Journey", path: "civics/gov-u4-d2-bill-to-law/" },  // Fynn 12-08: Part 1 only  // Bill to Law Poster made online: order the 6 cards + where bills get stuck (Fynn, 11-19)  // Fynn 12-01: one site, one turn-in (Part 1 Bill's Journey, Part 2 LawCraft + 2 check questions)
  "gov-u4-d3-scenario-game": { course: "government", unit: 4, day: 3, std: ["SS.9-12.Gov.6"], title: "Day 3 · Powers of Congress", path: "civics/gov-u4-d3-live-games/" },  // Fynn 12-08: Part 1 only  // Fynn 12-01: one site with both live games as join steps  // Fynn 12-07: Part 1 Powers of Congress (from the Day 3 slides, exit ticket inside) is graded, one turn-in; live games stay skippable
  "gov-u4-d4-review": { course: "government", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6ac2eab3b78211c196153a34" },
  "gov-u4-d4-summative": { course: "government", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative (Form A)", path: "https://docs.google.com/document/d/1MiIKkU530EnGMifHeJOS7g4BUqXKAWj-8_UcA42A3dY/edit" },
  "gov-u4-d4-summative-key": { course: "government", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1dY_RLu9-DbZrWmD1KjISIBIXqlzWZsRrhJKb05mxgcE/edit" },
  "gov-u4-d4-summative-b": { course: "government", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1joh-VkR8GS0GPpA9WOfOQ6U3XHFUs4wODQSMmXlMb6k/edit" },
  "gov-u4-d4-summative-b-key": { course: "government", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1bIhJM-U7OktniFaC5DKFY5XaLjGwbWoyhjfNOia-VWo/edit" },
  // ---- Government · Unit 5 (Executive) ----
  "gov-u5-d1-bell-washington": { course: "government", unit: 5, day: 1, title: "Day 1 · Bell Ringer: Washington Sets the Example (Reading)", path: "civics/bell-ringers/?r=washington", std: ["SS.9-12.Gov.7"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u5-d2-bell-president-powers": { course: "government", unit: 5, day: 2, title: "Day 2 · Bell Ringer: The President's Powers (Reading)", path: "civics/bell-ringers/?r=president-powers", std: ["SS.9-12.Gov.7"] },  // We the People bell ringer (Fynn, 11-15)
  "gov-u5-d1-for-the-president": { alt: true, course: "government", unit: 5, day: 1, turnIn: false, std: [], title: "Day 1 · For the President: All in a Day's Work — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/613/assets/for_the_president_all_in_a_days_work_student_docs.pdf" },
  "gov-u5-d1-for-the-president-key": { course: "government", unit: 5, day: 1, turnIn: false, std: [], title: "Day 1 · For the President Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/613/assets/for_the_president_all_in_a_days_work_answer_key.pdf" },
  // Fynn 12-01: now Part 2 of gov-u5-d1-run-the-country (civics/gov-u5-d1-president/); page kept, unlinked: "gov-u5-d1-for-the-president-online": { course: "government", unit: 5, day: 1, std: ["SS.9-12.Gov.7"], title: "Day 1 · For the President: All in a Day’s Work: Activity Pages (Online)", path: "civics/icivics/for-the-president/" },  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)
  "gov-u5-d2-second-branch": { alt: true, course: "government", unit: 5, day: 2, turnIn: false, std: [], title: "Day 2 · Second Branch: The Executive — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/3184562/assets/second_branch_the_executive_hs_student_docs.pdf" },
  "gov-u5-d2-second-branch-key": { course: "government", unit: 5, day: 2, turnIn: false, std: [], title: "Day 2 · Second Branch Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/3184562/assets/second_branch_the_executive_hs_answer_key.pdf" },
  // Fynn 12-01: now Part 2 of gov-u5-d2-run-the-country (civics/gov-u5-d2-president-powers/); page kept, unlinked: "gov-u5-d2-second-branch-online": { course: "government", unit: 5, day: 2, std: ["SS.9-12.Gov.7"], title: "Day 2 · Second Branch: The Executive: Activity Pages (Online)", path: "civics/icivics/second-branch/" },  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)
  "gov-u5-d3-very-big-branch": { alt: true, course: "government", unit: 5, day: 3, turnIn: false, std: [], title: "Day 3 · A Very Big Branch — iCivics (Printed)", path: "https://ed.icivics.org/resource-assets/lesson_plan/317985/assets/a_very_big_branch_student_docs.pdf" },
  "gov-u5-d3-very-big-branch-key": { course: "government", unit: 5, day: 3, turnIn: false, std: [], title: "Day 3 · A Very Big Branch Answer Key", path: "https://ed.icivics.org/resource-assets/lesson_plan/317985/assets/a_very_big_branch_answer_key.pdf" },
  // Fynn 12-01: now Part 2 of gov-u5-d3-run-the-country (civics/gov-u5-d3-big-branch/); page kept, unlinked: "gov-u5-d3-very-big-branch-online": { course: "government", unit: 5, day: 3, std: ["SS.9-12.Gov.7"], title: "Day 3 · A Very Big Branch: Activity Pages (Online)", path: "civics/icivics/very-big-branch/" },  // iCivics activity pages made online, same tasks; readings stay printed (Fynn, 11-19)
  "gov-u5-d1-exec-book": { alt: true, course: "government", unit: 5, day: 1, title: "Day 1 · Alternate: Meet the President: The Job and the Rules (Book Reading)", path: "civics/gov-u5-d1-exec-book/", std: ["SS.9-12.Gov.7"] },  // Fynn 12-1: his executive-branch book (locked Linn-Mar Drive pages), "add these where they fit"; checks only, no typing, pp. 6-7
  "gov-u5-d2-powers-book": { alt: true, course: "government", unit: 5, day: 2, title: "Day 2 · Alternate: What Can the President Really Do? Powers and Checks (Book Reading)", path: "civics/gov-u5-d2-powers-book/", std: ["SS.9-12.Gov.7"] },  // Fynn 12-1: same book, pp. 8-11
  "gov-u5-d3-elect-book": { alt: true, course: "government", unit: 5, day: 3, title: "Day 3 · Alternate: Who Picks the President? Caucuses, Conventions, and the Electoral College (Book Reading)", path: "civics/gov-u5-d3-elect-book/", std: ["SS.9-12.Gov.7"] },  // Fynn 12-1: same book, Electing a President page, pp. 17, 23
  "gov-u5-d4-review": { course: "government", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6ac83efba124fe7811777ef9" },
  "gov-u5-d4-summative": { course: "government", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Backup Test (Form A) · not given: Fynn skipped it 12-17, Break the Balance counts", path: "https://docs.google.com/document/d/1bTewtv1mo3XVDmLlmCS7zSZB-VR46EdjzjQILEc6sZU/edit" },
  "gov-u5-d4-summative-key": { course: "government", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1hr3ctUT0OXteaDTraKqq65El4OW_v9PGfypgM4gyXLQ/edit" },
  "gov-u5-d4-summative-b": { course: "government", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Backup Test (Form B · retake)", path: "https://docs.google.com/document/d/1RujuNZhDqN9DkbH-LXEj4fNodEIt7PNKOR03gHmw5Q4/edit" },
  "gov-u5-d4-summative-b-key": { course: "government", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1O0iBXW6RMsXg1szUnjFvJqUIj4d6yLKcbx5KG_XOeOI/edit" },

  // ---- Civics (Iowa civics test prep) · Friday 1 ----
  // 2026-11-17 (Fynn): Guided Notes (Printed) taken off all six Fridays; the Pear Deck questions in the new Slides decks replace them.
  "civics-test-s1-presentation":     { course: "civics", hideLink: true, unit: 1, title: "Founders' Files (Slides)", path: "civics/civics-test-s1-presentation/", std: ["SS.9-12.Gov.3", "SS.9-12.Gov.4"] },
  "civics-test-s1-founders-defense":  { course: "civics", unit: 1, title: "Founders' Defense", path: "civics/civics-test-s1-founders-defense/", std: ["SS.9-12.Gov.3", "SS.9-12.Gov.4"] },

  // ---- Civics (Iowa civics test prep) · Fridays 2–6 (exit tickets on each Friday's presentation); Friday 7 = exam ----
  // 2026-11-03 (Fynn): match Schoology. F5 = Civil War to Modern America (one condensed deck), F6 = Symbols & Holidays + Smithsonian Symbols & Holidays activity, F7 = Iowa Civics Exam.
  "civics-f2-presentation": { course: "civics", hideLink: true, unit: 2, title: "How the Government Works (Slides)", path: "civics/friday2-government-presentation/", std: ["SS.9-12.Gov.6", "SS.9-12.Gov.7", "SS.9-12.Gov.8"] },
  "civics-f2-government-arcade": { course: "civics", unit: 2, title: "Government Arcade", path: "civics/day2-government-arcade/", std: ["SS.9-12.Gov.6", "SS.9-12.Gov.7", "SS.9-12.Gov.8", "SS.9-12.Gov.9", "SS.9-12.Gov.18"] },
  "civics-f3-presentation": { course: "civics", hideLink: true, unit: 3, title: "Rights & Responsibilities (Slides)", path: "civics/friday3-rights-presentation/", std: ["SS.9-12.Gov.14", "SS.9-12.Gov.17"] },
  "civics-f3-pixel-town": { course: "civics", unit: 3, title: "Pixel Town: Civic Quest", path: "civics/pixel-town-day3-game/", std: ["SS.9-12.Gov.13", "SS.9-12.Gov.14", "SS.9-12.Gov.17"] },
  "civics-f4-presentation": { course: "civics", hideLink: true, unit: 4, title: "The 1776 Files (Slides)", path: "civics/friday4-1776-presentation/", std: ["SS.9-12.Gov.3", "SS.9-12.Gov.15"] },
  "civics-f4-1776-files": { course: "civics", unit: 4, title: "The 1776 Files", path: "civics/friday4-1776-files-game/", std: ["SS.9-12.Gov.3", "SS.9-12.Gov.15"] },
  "civics-f5-presentation": { course: "civics", hideLink: true, unit: 5, title: "Civil War to Modern America (Slides)", path: "civics/friday5-1800s-civics-presentation/", std: ["SS.9-12.Gov.14", "SS.9-12.Gov.15", "SS.9-12.Gov.11", "SS.9-12.Gov.3"] },
  "civics-f5-1800s-express": { course: "civics", unit: 5, title: "Civil War to Modern America Museum (Project)", path: "civics/friday5-civics-museum/", std: ["SS.9-12.Gov.14", "SS.9-12.Gov.15", "SS.9-12.Gov.11", "SS.9-12.Gov.3"] },  // Fynn 12-04: replaces The 1800s Express (only covered Q90–99). 20-minute museum project like WH U2 D5, covers all 29 test questions Q90–Q118. Old game page kept, unlinked.
  // Fynn 12-04: Friday 6 (Symbols & Holidays) deleted from the dashboard; Friday 7's exam is now Friday 6. Pages kept, unlinked.
  // "civics-f6-presentation": { course: "civics", hideLink: true, unit: 6, title: "Symbols & Holidays (Slides)", path: "civics/friday6-geography-symbols-presentation/", std: ["SS.9-12.Gov.16"] },
  // "civics-f6-smithsonian-symbols": { course: "civics", unit: 6, turnIn: false, std: [], title: "Smithsonian: Preparing for the Oath · Symbols & Holidays", path: "https://americanhistory.si.edu/education/resources/preparing-oath-symbols-holidays" },
  // Fynn 12-11: studentShow = this test link shows on the students' Civics page (every other test stays hidden from students).
  "civics-f7-exam": { course: "civics", unit: 6, turnIn: false, studentShow: true, std: [], title: "Iowa Civics Exam (Summative)", path: "https://docs.google.com/forms/d/1joEmHjcHzjwr7SpNKqNYyS8fifEKlgE61OfEEUMRV8g/viewform" },
  // Added 2026-11-01: past Drive assignments rated Strong by Fynn's student panel + teacher review, linked on their lesson days
  "gov-u1-d1-drive1": { course: "government", unit: 1, day: 1, title: "Day 1 · Foundations of Government Packet, Why Government? section (Page 1)", path: "https://drive.google.com/open?id=1PcQjjqcDXeLLRwC-ly-qZzidjIfQhanFafBKWr9r4TA", turnIn: false, alt: true, std: ["SS.9-12.Gov.1", "SS.9-12.Gov.5"] },
  "gov-u1-d2-drive1": { course: "government", unit: 1, day: 2, title: "Day 2 · The Social Contract: Why We Give Up Power (Reading)", path: "https://drive.google.com/open?id=1oohpyMr1OzbXdJOKfxJ2cCwjCsiBXNASs0uYD3dhNTQ", turnIn: false, alt: true, std: ["SS.9-12.Gov.2", "SS.9-12.Gov.4"] },
  "gov-u1-d2-drive2": { course: "government", unit: 1, day: 2, title: "Day 2 · Foundations of Government Packet, Social Contract section (Page 2)", path: "https://drive.google.com/open?id=1PcQjjqcDXeLLRwC-ly-qZzidjIfQhanFafBKWr9r4TA", turnIn: false, alt: true, std: ["SS.9-12.Gov.2", "SS.9-12.Gov.4"] },
  "gov-u1-d3-drive1": { course: "government", unit: 1, day: 3, title: "Day 3 · Foundations of Government Packet, Types of Government and Federal/Unitary/Confederate section (Pages 3-4)", path: "https://drive.google.com/open?id=1PcQjjqcDXeLLRwC-ly-qZzidjIfQhanFafBKWr9r4TA", turnIn: false, alt: true, std: ["SS.9-12.Gov.1"] },
  "gov-u1-d5-drive1": { course: "government", unit: 1, day: 5, title: "Day 5 · Strengths and Challenges Under the Articles of Confederation (Reading)", path: "https://drive.google.com/open?id=16Hv3VVG3pftBn7NaQVkHPNavs1a2EnkDVq-kbd42G6c", turnIn: false, alt: true, std: ["SS.9-12.Gov.3"] },
  "gov-u1-d6-drive1": { course: "government", unit: 1, day: 6, title: "Day 6 · The Key Compromises and Ratification (Reading)", path: "https://drive.google.com/open?id=1LsgHYfz5y2ThigFhtacFq8ppKEho32PYzSyxh5fvmbk", turnIn: false, alt: true, std: ["SS.9-12.Gov.2", "SS.9-12.Gov.3", "SS.9-12.Gov.4"] },
  "gov-u1-d7-drive1": { course: "government", unit: 1, day: 7, title: "Day 7 · The Structure of the Constitution: The Blueprint of America (Reading)", path: "https://drive.google.com/open?id=1KkObvxI5vaed1N1bihXVR5kyj4pJpAd5UtHaDeyHIGE", turnIn: false, alt: true, std: ["SS.9-12.Gov.1", "SS.9-12.Gov.3", "SS.9-12.Gov.4", "SS.9-12.Gov.5"] },
  "gov-u2-d5-drive1": { course: "government", unit: 2, day: 5, title: "Day 5 · Unit 2 Notes Packet, Day 6 section (Iowa Elections, Districting and Electoral College)", path: "https://drive.google.com/open?id=1kdCfpKq3o-Qmht9k84wkRVb_6kETd1mSz2nYdBp0Cyw", turnIn: false, alt: true, std: ["SS.9-12.Gov.13", "SS.9-12.Gov.14"] },
  "gov-u3-d1-drive1": { course: "government", unit: 3, day: 1, title: "Day 1 · What Is the Judicial Branch? (Reading and Notes)", path: "https://drive.google.com/open?id=1Ky8bgHdNQZQSTVWjvbxdB3uGSpzATI1uof041w4tgik", turnIn: false, alt: true, std: ["SS.9-12.Gov.8"] },
  "gov-u3-d2-drive1": { course: "government", unit: 3, day: 2, title: "Day 2 · Judicial Review: The Power of the Courts (Reading and Notes)", path: "https://drive.google.com/open?id=1YIREDoTRymqLnCKvlCtyupL7wYPD98awoU4Mda7igX4", turnIn: false, alt: true, std: ["SS.9-12.Gov.8"] },
  "gov-u3-d2-drive2": { course: "government", unit: 3, day: 2, title: "Day 2 · Most Influential Supreme Court Cases: Still Law or Overturned? (Reading)", path: "https://drive.google.com/open?id=1SHaUP5v750697VBAu5bxP50k-IxWTRtxjLARaYUmQPI", turnIn: false, alt: true, std: ["SS.9-12.Gov.8"] },
  "gov-u3-d3-summative-key": { course: "government", unit: 3, day: 3, turnIn: false, std: [], title: "Day 3 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1j5SyOwI_xHNaSCb5SWgUof72mUOgugzq6cwhcFQB_08/edit" },
  "gov-u3-d3-summative-b": { course: "government", unit: 3, day: 3, turnIn: false, std: [], title: "Day 3 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1s4o_zbPanvUOwjXJPLwppV49u07MTdRjHPHOC-LLLng/edit" },
  "gov-u3-d3-summative-b-key": { course: "government", unit: 3, day: 3, turnIn: false, std: [], title: "Day 3 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1mTfqIUJrbq1bIMmLp3nnof9-jFFAl1ZU5qcUL26dLo0/edit" },
  "gov-u4-d1-drive1": { course: "government", unit: 4, day: 1, title: "Day 1 · Representation and Responsibilities of Congress (Reading and Notes)", path: "https://drive.google.com/open?id=1zqXOUwZr0_qrju6aHKM1Ip-xCpr0RIDKf51Z4eo98ro", turnIn: false, alt: true, std: ["SS.9-12.Gov.6"] },
  "gov-u4-d2-drive1": { course: "government", unit: 4, day: 2, title: "Day 2 · Legislative Branch Packet, Bill to Law and Write Your Own Bill section (Pages 2-3)", path: "https://drive.google.com/open?id=1eO4J00iy1rQuubR-0OadW8YuIZRL7JXgs5zNMf400iw", turnIn: false, alt: true, std: ["SS.9-12.Gov.6"] },
  "gov-u4-d3-drive1": { course: "government", unit: 4, day: 3, title: "Day 3 · The Powers of Congress (Reading)", path: "https://drive.google.com/open?id=1lURtcrZc9DqkaIvGHUDVIs28uFPzwoHj6uXqQ_mIuWk", turnIn: false, alt: true, std: ["SS.9-12.Gov.6"] },
  "soc-u1-d2-drive1": { hideLink: true, inBundle: "sociology-day-2-sociological-imagination", course: "sociology", unit: 1, day: 2, title: "Day 2 · Is It Just Me or a Bigger Pattern? Writing Prompt", path: "https://drive.google.com/open?id=1QtcPoD-6uhTiTG3F9fZJIyr-Xd-CGOZxG7xS5eFPc3U", turnIn: false, std: ["SS.9-12.Soc.2"] },  // Fynn 12-01: inside sociology/u1-d2-imagination-day/ (keeps its own grade column; students see it alone only if marked M)
  "soc-u1-d4-drive1": { course: "sociology", unit: 1, day: 4, title: "Day 4 · Founders and the Three Perspectives Worksheet", path: "https://drive.google.com/open?id=16qZYOtlzYwsw1vbr8-6WPzFCBV2LLYUyZYy2OqmvzQI", turnIn: false, alt: true, std: ["SS.9-12.Soc.4"] },
  "soc-u1-d7-drive1": { course: "sociology", unit: 1, day: 7, title: "Day 7 · Spot the Ethics Problem: Five Research Stories", path: "https://drive.google.com/open?id=1k6DV6CpvuCKoSJVKBjGhDvkbkYk0x8ddM14qGXSeh2o", turnIn: false, alt: true, std: ["SS.9-12.Soc.1", "SS.9-12.Soc.3"] },
  "soc-u2-d4-drive1": { course: "sociology", unit: 2, day: 4, title: "Day 4 · Social Movements (Reading)", path: "https://drive.google.com/open?id=1LZIUX1gabFDQLvIhtzJUhKshmoZffvX4DXY6Gq5547g", turnIn: false, alt: true, std: ["SS.9-12.Soc.7", "SS.9-12.Soc.8"] },
  "soc-u2-d4-drive2": { course: "sociology", unit: 2, day: 4, title: "Day 4 · Collective Behavior and Movements Questions", path: "https://drive.google.com/open?id=1M8EwVKHGDaYIDpLp59xDN9hhsw1kGZ7-iKVbZ-6kpsc", turnIn: false, alt: true, std: ["SS.9-12.Soc.7", "SS.9-12.Soc.8"] },
  "soc-u2-d5-drive1": { course: "sociology", unit: 2, day: 5, title: "Day 5 · How Social Institutions Shape People, Day 1 section (Reading)", path: "https://drive.google.com/open?id=1CoXxodwlk_-mZ6Yc9Zqxgy15yDGViHtteGdPGqUctKY", turnIn: false, alt: true, std: ["SS.9-12.Soc.5", "SS.9-12.Soc.6", "SS.9-12.Soc.7", "SS.9-12.Soc.8"] },
  "soc-u3-d5-drive1": { course: "sociology", unit: 3, day: 5, title: "Day 5 · How Cults Connect to Sociology (Reading)", path: "https://drive.google.com/open?id=1euCEmykOCZdTwezBNsualRmjw2vuv4nYW0M65oLeTj4", turnIn: false, alt: true, std: ["SS.9-12.Soc.11"] },
  "soc-u4-d2-drive1": { course: "sociology", unit: 4, day: 2, title: "Day 2 · Power and Social Stratification (Reading)", path: "https://drive.google.com/open?id=1n9760ZCbQwEkyehSUWKpsLDU2tMmuSW2xsG3VSKC7ME", turnIn: false, alt: true, std: ["SS.9-12.Soc.12", "SS.9-12.Soc.13"] },
  "soc-u4-d6-drive1": { course: "sociology", unit: 4, day: 4, title: "Day 4 · Social Movements and Inequality (Reading)", path: "https://drive.google.com/open?id=1_1sWnA6DzuEZlgG_HKDASxd4KDD4S9vhvxR2yUc1ytY", turnIn: false, alt: true, std: ["SS.9-12.Soc.15"] },
  "ush-p1u1-d1-drive1": { course: "us-history", unit: 1, day: 1, part: 1, title: "Day 1 · Unit 1 Student Packet, Day 1 section", path: "https://drive.google.com/open?id=1-O0FuUrpaHeRNvMSvtS_bwbD0_tz1EZh5eebEFfjbjk", turnIn: false, alt: true, std: ["SS.9-12.US.2", "SS.9-12.US.1"] },
  "ush-p1u1-d2-drive1": { course: "us-history", unit: 1, day: 2, part: 1, title: "Day 2 · Unit 1 Student Packet, Day 2 section", path: "https://drive.google.com/open?id=1-O0FuUrpaHeRNvMSvtS_bwbD0_tz1EZh5eebEFfjbjk", turnIn: false, alt: true, std: ["SS.9-12.US.2"] },
  "ush-p1u1-d3-drive1": { course: "us-history", unit: 1, day: 3, part: 1, title: "Day 3 · Unit 1 Student Packet, Day 3 section", path: "https://drive.google.com/open?id=1-O0FuUrpaHeRNvMSvtS_bwbD0_tz1EZh5eebEFfjbjk", turnIn: false, alt: true, std: ["SS.9-12.US.3", "SS.9-12.US.2"] },
  "ush-p1u1-d3-drive2": { course: "us-history", unit: 1, day: 3, part: 1, title: "Day 3 · Federalists vs. Anti-Federalists (Reading)", path: "https://drive.google.com/open?id=1A5hmrLDCYXa4IKU8kd3R3j5i7t-RWqdd7VNMewvjqa0", turnIn: false, alt: true, std: ["SS.9-12.US.3", "SS.9-12.US.2"] },
  "ush-p1u1-d4-drive1": { course: "us-history", unit: 1, day: 4, part: 1, title: "Day 4 · Unit 1 Student Packet, Day 4 section", path: "https://drive.google.com/open?id=1-O0FuUrpaHeRNvMSvtS_bwbD0_tz1EZh5eebEFfjbjk", turnIn: false, alt: true, std: ["SS.9-12.US.2"] },
  "ush-p1u1-d4-drive2": { course: "us-history", unit: 1, day: 4, part: 1, title: "Day 4 · Seven Principles: How the Constitution Works (Reading)", path: "https://drive.google.com/open?id=1AHhdJuc2ZG1zFpiVs9Sxf5hkIrhZtVQ25pZ5eZRzmSo", turnIn: false, alt: true, std: ["SS.9-12.US.2"] },
  "ush-p1u1-d5-drive1": { course: "us-history", unit: 1, day: 5, part: 1, title: "Day 5 · Unit 1 Student Packet, Day 5 section", path: "https://drive.google.com/open?id=1-O0FuUrpaHeRNvMSvtS_bwbD0_tz1EZh5eebEFfjbjk", turnIn: false, alt: true, std: ["SS.9-12.US.1"] },
  // 11-22 (Fynn: make sure the summatives are on the dashboard): Part 1 Unit 1 test, the pilot for the Part 1 tests. Day 6 = test day. Both docs are private.
  "ush-p1u1-summative-review": { course: "us-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038df7b65d4b17398f8a40" },  // Fynn 11-22: 22-question review built from the Form A test, with a few questions from earlier units
  "ush-p1u1-summative": { course: "us-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative (Form A)", path: "https://docs.google.com/document/d/1hSePq_DPVdbIvwx0KtpL9pT8rjbvWYoWja7oJ9Sxqgc/edit" },
  "ush-p1u1-summative-key": { course: "us-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1zhSreDKYIZf7cj3u3G802HAfQY5EcHDJGrFkpRViTF8/edit" },
  "ush-p1u1-summative-b": { course: "us-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1fJejHV3EGC6Y6K1HLxz0PC2kAAu-aWb5MxG74MiVCSM/edit" },  // retake form written 11-22 (Fynn: build Form B + key); same standards and layout as Form A, all new questions
  "ush-p1u1-summative-b-key": { course: "us-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1mLr9d3IraNGcGx4qJxDUmo3x7JVW8Mx-dDhI9ucgjBk/edit" },  // private doc
  "ush-p1u2-summative-review": { course: "us-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038e0e7f0f6326a0e213fa" },  // Fynn 11-22: 24-question review built from the Form A test, with a few questions from earlier units
  "ush-p1u2-summative": { course: "us-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative (Form A)", path: "https://docs.google.com/document/d/1nL8CV6dszriOrsYtb-KUhFx5WGfZ-IMOolIqHbK91Lo/edit" },
  "ush-p1u2-summative-key": { course: "us-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1q7W5cNgngnf1NvX-jMG9nnIzXZoIiE0eKWpTDKMLs7E/edit" },
  "ush-p1u2-summative-b": { course: "us-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1KXE_abGrvDsn0uIcCMVBDw2ppaEM68BgESQCYYfpGAU/edit" },
  "ush-p1u2-summative-b-key": { course: "us-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1Z7jQqBpNzLGnqSMqwWPfwz1kkJfDNYN7fDSgb5Y_ETU/edit" },
  "ush-p1u3-summative-review": { course: "us-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038e268cd87557f845a63c" },  // Fynn 11-22: 24-question review built from the Form A test, with a few questions from earlier units
  "ush-p1u3-summative": { course: "us-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative (Form A)", path: "https://docs.google.com/document/d/1JkgVfGO3pSRcJ0mYBWJ4FXPN5fD0BuZk1hnsO7C3CvY/edit" },
  "ush-p1u3-summative-key": { course: "us-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1yBybriGBMm9AgsMCyM4-4IiyjPwffbjklDyE3R6fV8E/edit" },
  "ush-p1u3-summative-b": { course: "us-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1XqmPfL1OSL5KSfrsBHk-F2kXQJUU-HWhCQafrvjTRLo/edit" },
  "ush-p1u3-summative-b-key": { course: "us-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1yBq5t2e0skKS38Y3LkzSVI5KDNdKGiUKQ2K3VbQgWvg/edit" },
  "ush-p1u4-summative-review": { course: "us-history", unit: 4, day: 8, part: 1, turnIn: false, std: [], title: "Day 8 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038e3dc0b4d32530921f25" },  // Fynn 11-22: 26-question review built from the Form A test, with a few questions from earlier units
  "ush-p1u4-summative": { course: "us-history", unit: 4, day: 8, part: 1, turnIn: false, std: [], title: "Day 8 · Summative (Form A)", path: "https://docs.google.com/document/d/1s0NTp4zIk1FyMHfomE35tbF3_Ma0cdsTEkazmcj3bs8/edit" },
  "ush-p1u4-summative-key": { course: "us-history", unit: 4, day: 8, part: 1, turnIn: false, std: [], title: "Day 8 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1YZLoBnRm-cGiKHDyojN-_ekSi3uhYu3r64TtAPh82TM/edit" },
  "ush-p1u4-summative-b": { course: "us-history", unit: 4, day: 8, part: 1, turnIn: false, std: [], title: "Day 8 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1_H6vA8RoLpSXlo4sXwfJ1FM-GL79HUSaHdjViFlKs6M/edit" },
  "ush-p1u4-summative-b-key": { course: "us-history", unit: 4, day: 8, part: 1, turnIn: false, std: [], title: "Day 8 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1YBPUw_AhtlApTBDtfWpPjXY01DXkpQBO_Z5IK6Z4Ppo/edit" },
  "ush-p1u5-summative-review": { course: "us-history", unit: 5, day: 5, part: 1, turnIn: false, std: [], title: "Day 5 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038e54c119d9737797362e" },  // Fynn 11-22: 24-question review built from the Form A test, with a few questions from earlier units
  "ush-p1u5-summative": { course: "us-history", unit: 5, day: 5, part: 1, turnIn: false, std: [], title: "Day 5 · Summative (Form A)", path: "https://docs.google.com/document/d/1NukYdGnBc6r9uzHZZAYmH3DK1DF9Gjsm9burE38Ityk/edit" },
  "ush-p1u5-summative-key": { course: "us-history", unit: 5, day: 5, part: 1, turnIn: false, std: [], title: "Day 5 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1ZtHJwIAlX_oZger4J2epfd4sHs710vfG5aLs9fP4pUU/edit" },
  "ush-p1u5-summative-b": { course: "us-history", unit: 5, day: 5, part: 1, turnIn: false, std: [], title: "Day 5 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1_oxAIghDWebc-U2beew1NvpdTlm4vxVngcCMxm85Ung/edit" },
  "ush-p1u5-summative-b-key": { course: "us-history", unit: 5, day: 5, part: 1, turnIn: false, std: [], title: "Day 5 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1Km_4lMONXPoRMx8qP8XkMP9uld2GdZxtRPkjqo-euRc/edit" },
  "wh-p1u1-summative-review": { course: "world-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038e6d4085da2eb43f5d94" },  // Fynn 11-22: 20-question review built from the Form A test, with a few questions from earlier units
  "wh-p1u1-summative": { course: "world-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative (Form A)", path: "https://docs.google.com/document/d/15aOoZMV67SKafynjdg9rmy3bwqeXADLMo-8DIay7zyE/edit" },
  "wh-p1u1-summative-key": { course: "world-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1vjRP148Qz_86S3AAPKijd-VK7SqkUyNELViHOmlUl_8/edit" },
  "wh-p1u1-summative-b": { course: "world-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1DV_zdo7H5ulBXVCqe6Fl9z7WHORs8TQGqsQIfaGQ_tE/edit" },
  "wh-p1u1-summative-b-key": { course: "world-history", unit: 1, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1B6KzLhSB5sX-U5Mpr4VaIL7lgt3Gi8vURR75Zk1Qghs/edit" },
  "wh-p1u2-summative-review": { course: "world-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038ef34085da2eb43f5da0" },  // Fynn 11-22: 21-question review built from the Form A test, with a few questions from earlier units
  "wh-p1u2-summative": { course: "world-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative (Form A)", path: "https://docs.google.com/document/d/1EX4sdGglRCJGTsYhHAUINJgA932ErsGGeZaCj1LSM-I/edit" },
  "wh-p1u2-summative-key": { course: "world-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1YeK164Ln-tr8eKehiaNM32bdCoDlVa4HT8YuH1ihLPg/edit" },
  "wh-p1u2-summative-b": { course: "world-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1iVNiOUdhQs0_O7mPcbNd9UudSd6N7z0_yIUjqAMrzeg/edit" },
  "wh-p1u2-summative-b-key": { course: "world-history", unit: 2, day: 6, part: 1, turnIn: false, std: [], title: "Day 6 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1HkYWoNUjJHQYZXzG4j-kfq8LUmVaL8hCX7UeB0zT760/edit" },
  "wh-p1u3-summative-review": { course: "world-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038f11b65d4b17398f8a4c" },  // Fynn 11-22: 25-question review built from the Form A test, with a few questions from earlier units
  "wh-p1u3-summative": { course: "world-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative (Form A)", path: "https://docs.google.com/document/d/1VcxL_xH402CToromL8YfTEG1eHwVsZ7LJg51QbAOTlw/edit" },
  "wh-p1u3-summative-key": { course: "world-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1GvHBS4VsoE8UdO1L2GPYjyig5ylEg_gyKkIPLP-qKq0/edit" },
  "wh-p1u3-summative-b": { course: "world-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1Py7_vKSMVP87-PbNnVwEZjS9MmBFNqOXQToyADCRnBY/edit" },
  "wh-p1u3-summative-b-key": { course: "world-history", unit: 3, day: 7, part: 1, turnIn: false, std: [], title: "Day 7 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1j0HNNW12nHAnCxSZhssIOu43QnHCA7fWraMcLl1qjPY/edit" },
  "wh-p1u4-summative-review": { course: "world-history", unit: 4, day: 9, part: 1, turnIn: false, std: [], title: "Day 9 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038f28c119d97377973646" },  // Fynn 11-22: 27-question review built from the Form A test, with a few questions from earlier units
  "wh-p1u4-summative": { course: "world-history", unit: 4, day: 9, part: 1, turnIn: false, std: [], title: "Day 9 · Summative (Form A)", path: "https://docs.google.com/document/d/103HIppfo2C2POpnwz-Bj5gC88K0a6UQfiA5FGZuS0o0/edit" },
  "wh-p1u4-summative-key": { course: "world-history", unit: 4, day: 9, part: 1, turnIn: false, std: [], title: "Day 9 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1yd3HAoRamBUVIxhqUpxVw8QAzd3UDx3TtL75pJv4dRw/edit" },
  "wh-p1u4-summative-b": { course: "world-history", unit: 4, day: 9, part: 1, turnIn: false, std: [], title: "Day 9 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1WMADR4H_i77UXd9odFJZfTioQ8qWx5SfOWqUlj82Uts/edit" },
  "wh-p1u4-summative-b-key": { course: "world-history", unit: 4, day: 9, part: 1, turnIn: false, std: [], title: "Day 9 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1NOsSjGSxhIYoJQsF5XmZjy7oA1gAeo-bfQto7OAt6l8/edit" },
  "ush-p1u4-d6-drive1": { course: "us-history", unit: 4, day: 6, part: 1, title: "Day 6 · Background on Woman Suffrage (Slides activity)", path: "https://drive.google.com/open?id=1GjfpbLhFJIp0SH66GcJ0kLrn2k498RhM-ZKkK3tmCNc", turnIn: false, alt: true, std: ["SS.9-12.US.15", "SS.9-12.US.18"] },
  "ush-u1-d1-drive1": { course: "us-history", unit: 1, day: 1, title: "Day 1 · The Roaring 20s: A Decade of Change (Reading)", path: "https://drive.google.com/open?id=1K1LFExboUX07qG-vQ0sHYh5Y81wa6CbEsnNgHPdPxSA", turnIn: false, alt: true, std: ["SS.9-12.US.23", "SS.9-12.US.24", "SS.9-12.US.26", "SS.9-12.US.27"] },
  "ush-u1-d2-drive1": { course: "us-history", unit: 1, day: 2, title: "Day 2 · The Great Depression: Causes and Effects (Reading)", path: "https://drive.google.com/open?id=1zQ4MZKiLMs7iD_KQecKr6wDibbZ3nhEo9zNn-k40h_Y", turnIn: false, alt: true, std: ["SS.9-12.US.25", "SS.9-12.US.26"] },
  "ush-u2-d1-drive1": { course: "us-history", unit: 2, day: 1, title: "Day 1 · America Entering World War II (Reading)", path: "https://drive.google.com/open?id=16RfY5OMPOT7RUSlrgPQYiboVHWLZlVg50xwttc3-JPA", turnIn: false, alt: true, std: ["SS.9-12.US.29", "SS.9-12.US.33"] },
  "ush-u2-d2-drive1": { course: "us-history", unit: 2, day: 2, title: "Day 2 · Pearl Harbor: The Attack That Changed Everything (Reading)", path: "https://drive.google.com/open?id=1fqnMxYc6ab7BfNJ5g7JdBJeG_KowDs8r_6jQm-5zN_E", turnIn: false, alt: true, std: ["SS.9-12.US.29", "SS.9-12.US.32", "SS.9-12.US.33"] },
  "ush-u2-d3-drive1": { course: "us-history", unit: 2, day: 3, title: "Day 3 · America and the Holocaust: Help and Failure (Reading)", path: "https://drive.google.com/open?id=1tbFf2Ig7T_oCmUEj1Q1xl2OoaAjpQ-vZD5H3gnKKiwY", turnIn: false, alt: true, std: ["SS.9-12.US.29", "SS.9-12.US.30", "SS.9-12.US.33"] },
  "ush-u2-d3-drive2": { course: "us-history", unit: 2, day: 3, title: "Day 3 · The Holocaust: Understanding History's Darkest Time (Reading)", path: "https://drive.google.com/open?id=14SLMIa6sCIN-5K2bcR3pyz9lcR_mlI_s5-R51TQI3jc", turnIn: false, alt: true, std: ["SS.9-12.US.30", "SS.9-12.US.33"] },
  "ush-u2-d4-drive1": { course: "us-history", unit: 2, day: 4, title: "Day 4 · WWII Home Front Reading and Ration Budget Simulation", path: "https://drive.google.com/open?id=1na5i33GjiNZ3gfpGQxB9Ckx8EyUqEqlHgGHuWjgckt4", turnIn: false, alt: true, std: ["SS.9-12.US.29", "SS.9-12.US.31"] },
  // 2026-11-14: Fynn chose "Run the Country" (one presidency, one part per Unit 5 lesson day) and had it replace Executive Order Court on Day 2.
  // Executive Order Court's folder is still on the site (civics/gov-u5-d2-executive-order-court/) - just not linked.
  "gov-u5-d1-run-the-country": { course: "government", unit: 5, day: 1, title: "Day 1 · Run the Country: Year 1 + For the President: All in a Day’s Work", path: "civics/gov-u5-d1-president/", std: ["SS.9-12.Gov.7"] },  // president sim, Part 1 of 3: roles and powers (Fynn, 11-14)  // Fynn 12-01: one site, one turn-in (Part 1 Run the Country: Year 1, Part 2 For the President: All in a Day’s Work pages)
  "gov-u5-d2-run-the-country": { course: "government", unit: 5, day: 2, title: "Day 2 · Second Branch: The Executive", path: "civics/gov-u5-d2-president-powers/", std: ["SS.9-12.Gov.7"] },  // Part 2: written vs. unwritten powers, executive orders/agreements, emergencies, midterms  // Fynn 12-01: one site, one turn-in. Fynn 12-15 ("remove part one"): Run the Country: Year 2 taken off; only Second Branch left (same id so the grade column stays)
  "gov-u5-d3-run-the-country": { course: "government", unit: 5, day: 3, title: "Day 3 · Run the Country: Years 3–4 + A Very Big Branch", path: "civics/gov-u5-d3-big-branch/", std: ["SS.9-12.Gov.7"] },  // Part 3: Cabinet, departments, agencies, election night  // Fynn 12-01: one site, one turn-in (Part 1 Run the Country: Years 3–4, Part 2 A Very Big Branch pages)
  "ush-u3-d1-drive1": { course: "us-history", unit: 3, day: 1, title: "Day 1 · The Truman Doctrine and Marshall Plan (Reading)", path: "https://drive.google.com/open?id=11BS7ufS9cp8tpELqEBStfMjMkzv3C_ag1ZNkLt3nqFE", turnIn: false, alt: true, std: ["SS.9-12.US.37", "SS.9-12.US.39"] },
  "ush-u3-d3-drive1": { course: "us-history", unit: 3, day: 2, title: "Day 2 · The Korean War (Reading)", path: "https://drive.google.com/open?id=1hLtciIl1rjuDHikiBMYyXWuXMLXm71YUfISknkxVzZ4", turnIn: false, alt: true, std: ["SS.9-12.US.35", "SS.9-12.US.37", "SS.9-12.US.40"] },
  "ush-u3-d5-drive1": { course: "us-history", unit: 3, day: 3, title: "Day 3 · Bay of Pigs and Cuban Missile Crisis (Reading)", path: "https://drive.google.com/open?id=1jnCeFsvXB9JYH-Ey-3AsKZPfMBbQj8tL4vHs6zGqmXQ", turnIn: false, alt: true, std: ["SS.9-12.US.35", "SS.9-12.US.37", "SS.9-12.US.40"] },
  "ush-u3-d6-drive1": { course: "us-history", unit: 3, day: 4, title: "Day 4 · Opposition to the Vietnam War (Reading)", path: "https://drive.google.com/open?id=1kqzbONo56vuZ1-XLaLc8dicHWc-CaVnJJVxc1yF0yKk", turnIn: false, alt: true, std: ["SS.9-12.US.35", "SS.9-12.US.40"] },
  "ush-u4-d1-drive1": { course: "us-history", unit: 4, day: 1, title: "Day 1 · Brown v. Board of Education (Reading)", path: "https://drive.google.com/open?id=1pxiIVxsTUsj_hUfu4soi6QbPW42EQnl9lK_JhnBaNGw", turnIn: false, alt: true, std: ["SS.9-12.US.42", "SS.9-12.US.43", "SS.9-12.US.44"] },
  "ush-u4-d2-drive1": { course: "us-history", unit: 4, day: 2, title: "Day 2 · Protest, Resistance, and Change (Reading)", path: "https://drive.google.com/open?id=1XqSnYEfwlvEDxfpGRGNyGxwE_gyE3AjjpFnFYFW_4B0", turnIn: false, alt: true, std: ["SS.9-12.US.42", "SS.9-12.US.43", "SS.9-12.US.44"] },
  "ush-u4-d3-drive1": { course: "us-history", unit: 4, day: 3, title: "Day 3 · Movements: Who Else Fought (Reading)", path: "https://drive.google.com/open?id=1FNDhLY72kcVwEFqzjrPeX0YXaWGa3qnmU4089DgfUS4", turnIn: false, alt: true, std: ["SS.9-12.US.42", "SS.9-12.US.44"] },
  "ush-u5-d1-drive1": { course: "us-history", unit: 5, day: 1, title: "Day 1 · Reagan and the Conservative Resurgence (Reading)", path: "https://drive.google.com/open?id=1a6bbloVBoDFMVpRsal0NmjfspPM3QXN8UPW72RzKS9A", turnIn: false, alt: true, std: ["SS.9-12.US.46", "SS.9-12.US.47", "SS.9-12.US.49"] },
  "ush-u5-d1-prices-comic": { course: "us-history", unit: 5, day: 1, title: "Day 1 · Prices Gone Wild: Why Did Voters Change? A Fed Comic (Reading)", path: "us-history/u5-d1-prices-comic/", std: ["SS.9-12.US.46", "SS.9-12.US.47", "SS.9-12.US.49"] },  // (Fynn, 11-21)
  "ush-u5-d4-drive1": { course: "us-history", unit: 5, day: 3, title: "Day 3 · End of the Cold War (Reading)", path: "https://drive.google.com/open?id=1DHUmfABax-NAMi2QIk-JDiJIcWKmyRJKRWzS5SRz3Gs", turnIn: false, alt: true, std: ["SS.9-12.US.48", "SS.9-12.US.49", "SS.9-12.US.50"] },
  "ush-u5-d4-drive2": { course: "us-history", unit: 5, day: 3, title: "Day 3 · A World Transformed, with Timeline (Reading)", path: "https://drive.google.com/open?id=144YSHJ1k5ZuEILjM2BinPkr8M2tb1W5xPE4sKdlG-Gg", turnIn: false, alt: true, std: ["SS.9-12.US.48", "SS.9-12.US.50"] },
  "ush-u5-d2-better-off": { course: "us-history", unit: 5, day: 2, title: "Day 2 · Better Off or Worse Off? (Reaganomics Game)", path: "us-history/u5-d2-better-off/", std: ["SS.9-12.US.47", "SS.9-12.US.49"] },  // four Iowans race through the 1981 tax cut, PATCO, the 1982 recession, the 1984 boom (Fynn, 11-21)
  "ush-u5-d3-reagans-world": { course: "us-history", unit: 5, day: 3, title: "Day 3 · Reagan's World: Star Wars, Iran-Contra, and the Fall of the Wall (Reading)", path: "us-history/u5-d3-reagans-world/", std: ["SS.9-12.US.48", "SS.9-12.US.49"] },  // Fynn 12-16: Day 3 is now a 20-minute reading of the Reagan's World slides, no writing
  // Fynn 12-16: replaced by ush-u5-d3-reagans-world (reading); page kept, unlinked: "ush-u5-d3-iowa-hangs-on": { course: "us-history", unit: 5, day: 3, title: "Day 3 · Iowa Hangs On (Farm Crisis, Rust Belt, NAFTA + Cold War Game)", path: "us-history/u5-d3-iowa-hangs-on/", std: ["SS.9-12.US.47", "SS.9-12.US.48"] },  // (Fynn, 11-21)
  "ush-u6-d1-drive1": { course: "us-history", unit: 6, day: 1, title: "Day 1 · 9/11 Two-Part Reading (Reading)", path: "https://drive.google.com/open?id=1YvtAUDBxO3B11PREwBZyvhiD_ll8XXxmQ_MTa8NFJTE", turnIn: false, alt: true, std: ["SS.9-12.US.52", "SS.9-12.US.53", "SS.9-12.US.55"] },
  "ush-u6-d2-drive1": { course: "us-history", unit: 6, day: 1, title: "Day 1 · What Was the Great Recession? (Reading)", path: "https://drive.google.com/open?id=1kUwEOzdYwcGyATzIfbCpZ498Mrp_g7xUXbrZekEVxnk", turnIn: false, alt: true, std: ["SS.9-12.US.53"] },
  "ush-u6-d4-drive1": { course: "us-history", unit: 6, day: 1, title: "Day 1 · Disability Rights Movement (Reading)", path: "https://drive.google.com/open?id=1p0738lXhj-rBV8fjOGyWGFtrV2cdwxeome7AjGoW-gI", turnIn: false, alt: true, std: ["SS.9-12.US.51", "SS.9-12.US.56"] },
  "wh-p1u1-d4-drive1": { course: "world-history", unit: 1, day: 4, part: 1, title: "Day 4 · Chapter 17: Conquest of the Aztec and Inca (Reading)", path: "https://drive.google.com/open?id=1foIyU8uSEJ61f73SYIQUPL7nEFOyebShUnsr6RixOFc", turnIn: false, alt: true, std: ["SS.9-12.WH.3", "SS.9-12.WH.1"] },
  "wh-u1-d3-drive1": { course: "world-history", unit: 1, day: 3, title: "Day 3 · Meiji Restoration Activity Packet", path: "https://drive.google.com/open?id=1FnB5lDcISN20C0a-_pfahNnIYSCYgCsn1iRKLEQkzhY", turnIn: false, alt: true, std: ["SS.9-12.WH.27", "SS.9-12.WH.25", "SS.9-12.WH.26"] },
  "wh-u1-d5-drive1": { course: "world-history", unit: 1, day: 5, title: "Day 5 · Treaty of Versailles: What Was at Stake? (Reading)", path: "https://drive.google.com/open?id=1ZvP5rShM5FSjB4Gi7TsxxGmaw2wogq6ej8y6rLGFJAw", turnIn: false, alt: true, std: ["SS.9-12.WH.31", "SS.9-12.WH.33"] },
  "wh-u1-d6-drive1": { course: "world-history", unit: 1, day: 6, title: "Day 6 · The Rise of Totalitarian Leaders (Reading)", path: "https://drive.google.com/open?id=13_33ACZIYW2kariAHlED_bg7TQ2wzj130l5RQm7zwiU", turnIn: false, alt: true, std: ["SS.9-12.WH.31", "SS.9-12.WH.30"] },
  "wh-u1-d8-drive1": { course: "world-history", unit: 1, day: 8, title: "Day 8 · America and the Holocaust: Help and Failure (Reading)", path: "https://drive.google.com/open?id=1tbFf2Ig7T_oCmUEj1Q1xl2OoaAjpQ-vZD5H3gnKKiwY", turnIn: false, alt: true, std: ["SS.9-12.WH.29", "SS.9-12.WH.30"] },
  "wh-u1-summative": { course: "world-history", unit: 1, day: 14, turnIn: false, std: [], title: "Day 14 · Summative (Form A)", path: "https://docs.google.com/document/d/1N_nSVYkfx_SaNllrzwxUJ-l-PS16s9vzgAovSESogyU/edit" },
  "wh-u1-summative-key": { course: "world-history", unit: 1, day: 14, turnIn: false, std: [], title: "Day 14 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1HHTavdEXzkiZdBCyzrwgaHmasybKVkE4rGbCL67C4t8/edit" },
  "wh-u1-summative-b": { course: "world-history", unit: 1, day: 14, turnIn: false, std: [], title: "Day 14 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1cdglPZyne8Ky7scLnS68CLJ8gJEYwXgttk1M729US7I/edit" },
  "wh-u1-summative-b-key": { course: "world-history", unit: 1, day: 14, turnIn: false, std: [], title: "Day 14 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1NAO_hMNBFUVRue_XGNIvNVGfpesr-TpXtIylMknF48E/edit" },
  "wh-u2-d4-drive1": { course: "world-history", unit: 2, day: 2, title: "Day 2 · Mao Zedong's China (Reading)", path: "https://drive.google.com/open?id=1JzDh5PPnzoNuHVz6w_Lo7KGIlE-5DlAM3Y_Hx_Fd3VU", turnIn: false, alt: true, std: ["SS.9-12.WH.34", "SS.9-12.WH.35", "SS.9-12.WH.38"] },
  "wh-u2-d6-drive1": { course: "world-history", unit: 2, day: 4, title: "Day 4 · The Indian Subcontinent Achieves Freedom (Reading)", path: "https://drive.google.com/open?id=11oyS3ZKwI03fpZHa6FI7Cpo331yY4-QaLikv7dYoYn0", turnIn: false, alt: true, std: ["SS.9-12.WH.36", "SS.9-12.WH.34"] },
  "wh-u2-d7-drive1": { course: "world-history", unit: 2, day: 5, title: "Day 5 · New Nations in Africa (Reading)", path: "https://drive.google.com/open?id=1rYuR06gcXLtHd_3MQigCF4LF62ILM9jgYSYyxDsFeIQ", turnIn: false, alt: true, std: ["SS.9-12.WH.36", "SS.9-12.WH.34", "SS.9-12.WH.37"] },
  "wh-u2-d8-drive1": { course: "world-history", unit: 2, day: 6, title: "Day 6 · The Beginnings of the Vietnam War (Reading)", path: "https://drive.google.com/open?id=1hFdZJ1w5oA_aq0hUCEKO8p5CPBmdbVulESFdo6BAwpA", turnIn: false, alt: true, std: ["SS.9-12.WH.36", "SS.9-12.WH.37", "SS.9-12.WH.34"] },
  "wh-u2-d11-drive1": { course: "world-history", unit: 2, day: 8, title: "Day 8 · The Fall of the Berlin Wall (Reading)", path: "https://drive.google.com/open?id=19TEWDbCnxiEwOPMHpAux8BVNsinyG5qKcCREzR0ZuBQ", turnIn: false, alt: true, std: ["SS.9-12.WH.34", "SS.9-12.WH.37", "SS.9-12.WH.35"] },
  "wh-u2-d11-drive2": { course: "world-history", unit: 2, day: 8, title: "Day 8 · The U.S. and the Berlin Wall (Reading and Fill-in)", path: "https://drive.google.com/open?id=1ZjLAqi334enEqQxycbnhAFdA34ZY9teaCvsF1IS_9n0", turnIn: false, alt: true, std: ["SS.9-12.WH.34", "SS.9-12.WH.37"] },
  // Fynn 12-04: checks & balances cut (Gov.4/Gov.9 taught in Unit 1; review slide in the Unit 5 deck); page kept, unlinked: "gov-u6-d1-checks-balances-doc": { course: "government", unit: 6, day: 1, title: "Day 1 · Checks and Balances (Reading)", path: "https://drive.google.com/open?id=1etuyfGaggPmCvaJt6AMEcYTcKuaRMEqqQhkU44AIBe4", turnIn: false, alt: true, std: ["SS.9-12.Gov.4", "SS.9-12.Gov.9"] },
  // Fynn 12-04: checks & balances cut (Gov.4/Gov.9 taught in Unit 1; review slide in the Unit 5 deck); page kept, unlinked: "gov-u6-d1-federalist-51": { course: "government", unit: 6, day: 1, title: "Day 1 · Exploring Federalist No. 51 (Reading)", path: "https://drive.google.com/open?id=1Bt4Wp6hZnBURK5aCZLh017AeWEhOfmdFm5Sie2jFhfo", turnIn: false, alt: true, std: ["SS.9-12.Gov.4", "SS.9-12.Gov.9"] },
  "gov-u6-d2-iowa-diagrams": { course: "government", unit: 6, day: 1, title: "Day 1 · Iowa Government Structure Diagrams", path: "https://drive.google.com/open?id=1sbQm3POEgR3-JLyWDH7Y2LZYedUANq7yvIMVmi2KoU8", turnIn: false, alt: true, std: ["SS.9-12.Gov.18", "SS.9-12.Gov.20"] },
  "gov-u6-d2-marion-local": { course: "government", unit: 6, day: 1, title: "Day 1 · Local Governments: Marion (Reading)", path: "https://drive.google.com/open?id=1Mrcx2EpKQyCXqDadGEarMcEnl9P3mfjl9Dsp5DaN-kM", turnIn: false, alt: true, std: ["SS.9-12.Gov.20"] },

  // ---- Added 2026-11-02: activities that were already built but not listed here yet ----
  "soc-u1-d5-prove-hot-take": { course: "sociology", unit: 1, day: 5, title: "Day 5 · Prove It Lab, Part 1: Test the Hot Take", path: "sociology/u1-prove-it-lab/?part=1", std: ["SS.9-12.Soc.1"] },  // Day 5 + Day 6 joined as one game, Part 2 locked until Part 1 is proved (Fynn, 11-15)
  "soc-u1-d6-study-people": { course: "sociology", unit: 1, day: 6, title: "Day 6 · Prove It Lab, Part 2: Research Rivals", path: "sociology/u1-prove-it-lab/?part=2", std: ["SS.9-12.Soc.1", "SS.9-12.Soc.3"] },
  "soc-u1-summative-review": { course: "sociology", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038ddfb65d4b17398f8a3e" },  // Fynn 11-22: 20-question review built from the Form A test, with a few questions from earlier units
  "soc-u1-summative": { course: "sociology", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative (Form A)", path: "https://docs.google.com/document/d/1vtpzOgTPs-as253ValnJ7th-q8BZ1pSQ1I-0U2LO9ow/edit" },  // Fynn 11-29: old link was a trashed copy
  "soc-u1-summative-key": { course: "sociology", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1A2yW1-otWk4xMh09Vrcb9UxPlEu2rKJ-crQz6jlTWWM/edit" },
  "soc-u1-summative-b": { course: "sociology", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/16ITBZ-XNZra9i9jgJrI43AzzRk7d7gIKhh7Ch6KIJ_c/edit" },
  "soc-u1-summative-b-key": { course: "sociology", unit: 1, day: 10, turnIn: false, std: [], title: "Day 10 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1-jJSzbY-enltifTQaKYnnQgUwUllFeR8HOEhJPo2uwE/edit" },  // 11-22: old key link was dead in Drive; now the real Form B key (private doc)
  "soc-u2-d3-mean-girls": { course: "sociology", unit: 2, day: 3, title: "Day 3 · Mean Girls: New Girl, New Rules (Reading)", path: "sociology/u2-d3-mean-girls/", std: ["SS.9-12.Soc.5", "SS.9-12.Soc.6"] },  // 11-15: replaces the Itchy Feet reading; built like U3 D4 Ms. Marvel (Fynn)
  "soc-u2-d4-montgomery-story": { course: "sociology", unit: 2, day: 4, title: "Day 4 · Walk to Freedom (Reading)", path: "sociology/u2-d4-montgomery-story/", std: ["SS.9-12.Soc.7", "SS.9-12.Soc.8"] },
  "soc-u2-d5-everyday-life": { course: "sociology", unit: 2, day: 5, title: "Day 5 · My Week, My Rules", path: "sociology/u2-d5-everyday-life/", std: ["SS.9-12.Soc.5", "SS.9-12.Soc.6", "SS.9-12.Soc.7", "SS.9-12.Soc.8"] },
  "soc-u2-summative-review": { course: "sociology", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038cfa8cd87557f845a629" },  // Fynn 11-22: 25-question review built from the Form A test, with a few questions from earlier units
  "soc-u2-summative": { course: "sociology", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative (Form A)", path: "https://docs.google.com/document/d/1MBgzFdwL0hnImyphlkEx13LDLpvp14h56pKPuqUa8vI/edit" },
  "soc-u2-summative-key": { course: "sociology", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1l5i089Mh52lApSEsr9pIwR2B7dhgsblqcSbh3ivJSzk/edit" },
  "soc-u2-summative-b": { course: "sociology", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1tuEH_xHnJqa1wikRnpdwBJNIh6Lcm8mxz87XZt18tKI/edit" },
  "soc-u2-summative-b-key": { course: "sociology", unit: 2, day: 6, turnIn: false, std: [], title: "Day 6 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/12_tgsY6lXIV8au1wR4MoJh4FyRo7blkUXNdS7k3aBtQ/edit" },
  "soc-u3-d1-who-taught-you": { course: "sociology", unit: 3, day: 1, title: "Day 1 · Born This Way or Socialization?", path: "sociology/u3-d1-who-taught-you/", std: ["SS.9-12.Soc.9"] },
  // 2026-11-14: Fynn picked the new Unit 3 Day 2-5 activities (Origin Story, Rule Breaker Court, and two book-in-hand graphic-novel readings).
  "soc-u3-d2-origin-story": { course: "sociology", unit: 3, day: 2, title: "Day 2 · Origin Story", path: "sociology/u3-d2-origin-story/", std: ["SS.9-12.Soc.9"] },
  "soc-u3-d3-rule-breaker-court": { course: "sociology", unit: 3, day: 3, title: "Day 3 · Rule Breaker Court", path: "sociology/u3-d3-rule-breaker-court/", std: ["SS.9-12.Soc.4", "SS.9-12.Soc.9"] },
  "soc-u3-d3-persepolis": { course: "sociology", unit: 3, day: 3, alt: true, title: "Day 3 · Alternate Reading: Caught in Tehran: Who Decides What's Deviant? (Persepolis)", path: "sociology/u3-d3-persepolis/", std: ["SS.9-12.Soc.4", "SS.9-12.Soc.9"] },  // Fynn 11-28: alternate for Day 3. Persepolis "Kim Wilde" chapter (Fynn's own copy); pages load from his school Drive, Linn-Mar accounts only
  "soc-u3-d4-ms-marvel": { course: "sociology", unit: 3, day: 4, title: "Day 4 · Ms. Marvel: No Normal, Retold (Reading)", path: "sociology/u3-d4-ms-marvel/", std: ["SS.9-12.Soc.10"] },
  "soc-u3-d5-lord-of-the-flies": { course: "sociology", unit: 3, day: 5, title: "Day 5 · Lord of the Flies, Retold (Reading)", path: "sociology/u3-d5-lord-of-the-flies/", std: ["SS.9-12.Soc.10", "SS.9-12.Soc.11"] },
  "soc-u3-d6-case-file": { course: "sociology", unit: 3, day: 6, title: "Day 6 · Sociology Case File (Review Project)", path: "sociology/u3-d6-case-file/", noVideo: true, std: ["SS.9-12.Soc.4", "SS.9-12.Soc.9", "SS.9-12.Soc.10", "SS.9-12.Soc.11"] },  // Fynn 11-14: review project for the U3 test (step-by-step case file on a real person, ends in an infographic); no video needed
  // 11-21 (Fynn): story readings that match the Unit 4 story slides, built like the Mean Girls reading (real photos, prove-it taps).
  "soc-u4-d1-wake-family": { course: "sociology", unit: 4, day: 1, title: "Day 1 · One Family, Four Generations (Reading)", path: "sociology/u4-d1-wake-family/", std: ["SS.9-12.Soc.12"] },  // Fynn 11-29: Wake Ch. 6 (his own copy) MAIN Day 1 reading; Titanic moved to Day 2 main, Charlie to Day 2 alternate
  "soc-u4-d1-titanic": { course: "sociology", unit: 4, day: 2, title: "Day 2 · Titanic: A Ship Built in Layers (Reading)", path: "sociology/u4-d2-layers/", std: ["SS.9-12.Soc.12"] },  // Fynn 12-04: one site with the Hunger Games (old Day 3). Fynn 12-15: Hunger Games taken out; Titanic got "Your Ticket" (real passenger, your night) with the HG topics, 35 min, no writing
  "soc-u4-d2-charlie": { alt: true, course: "sociology", unit: 4, day: 2, title: "Day 2 · Alternate: Charlie and the Chocolate Factory: No Cushion (Reading)", path: "sociology/u4-d2-charlie/", std: ["SS.9-12.Soc.12", "SS.9-12.Soc.13"] },
  // Fynn 12-04: combined into soc-u4-d1-titanic (sociology/u4-d2-layers/); page kept, unlinked: "soc-u4-d3-hunger-games": { course: "sociology", unit: 4, day: 3, title: "Day 3 · The Hunger Games: The Capitol and the Districts (Reading)", path: "sociology/u4-d3-hunger-games/", std: ["SS.9-12.Soc.12"] },
  "soc-u4-d4-i-survived-katrina": { course: "sociology", unit: 4, day: 3, title: "Day 3 · I Survived: Hurricane Katrina, 2005 (Reading)", path: "sociology/u4-d4-i-survived-katrina/", std: ["SS.9-12.Soc.14"] },  // Fynn 12-07: "just katrina" — Day 3 is Katrina only again; the Katrina + Four Stories page (sociology/u4-d3-institutions-conflict/) is kept, unlinked  // Fynn 11-28/11-29: MAIN Day 4 reading from his own scan (pages in his Linn-Mar-only Drive folder); Remember the Titans moved to alternate
  "soc-u4-d4-titans": { alt: true, course: "sociology", unit: 4, day: 3, title: "Day 3 · Alternate: Remember the Titans: One School, One Team (Reading)", path: "sociology/u4-d4-titans/", std: ["SS.9-12.Soc.14"] },
  // Fynn 12-04: combined into soc-u4-d4-i-survived-katrina (sociology/u4-d3-institutions-conflict/); page kept, unlinked: "soc-u4-d5-four-stories": { course: "sociology", unit: 4, day: 5, title: "Day 5 · Four Stories, Four Conflicts (Reading)", path: "sociology/u4-d5-four-stories/", std: ["SS.9-12.Soc.13"] },
  "soc-u4-d6-run-reading": { course: "sociology", unit: 4, day: 4, title: "Day 4 · Run: After the Law Passed (Comic Reading)", path: "sociology/u4-d6-run-reading/", std: ["SS.9-12.Soc.15"] },  // Run: Book One pages (Fynn 11-16: tie to Unit 4 sociology words, scans online). Fynn 11-16: put back after the Soc U4 online-activity cut.
  // 2026-11-02 overnight: Sociology "not made yet" days filled in (Fynn said yes to linking finished drafts that pass every check).
  // 2026-11-14: Fynn had the Unit 3 Day 2-6 games taken off (Push Wars, Teen Court: Rule Breakers, Mirror Week, The Group Pressure Lab, Born Reckless?) so he can replace them.
  // Their folders are still on the site (sociology/u3-d2-who-shapes-you/, u3-d3-break-a-rule/, u3-d4-who-decides-you/, u3-d5-groups-change-us/, u3-d6-unit3-review/) - just not linked.
  "soc-u3-summative-review": { course: "sociology", unit: 3, day: 7, turnIn: false, std: [], title: "Day 7 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038d3e5b0cb430d157fd72" },  // Fynn 11-22: 26-question review built from the Form A test, with a few questions from earlier units
  "soc-u3-summative": { course: "sociology", unit: 3, day: 7, turnIn: false, std: [], title: "Day 7 · Summative (Form A)", path: "https://docs.google.com/document/d/1nTiupsHhzojGAUp0iuQtEXDabJORbcE3qo29D6dU12Q/edit" },
  "soc-u3-summative-key": { course: "sociology", unit: 3, day: 7, turnIn: false, std: [], title: "Day 7 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/17yMHf9nedBYD1oJ6F5b7j5FA7gEzVa00SLb1p9AGJW4/edit" },
  "soc-u3-summative-b": { course: "sociology", unit: 3, day: 7, turnIn: false, std: [], title: "Day 7 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1IgNhvxwXzIVDVGzTVZZPBwp-MfkrV3Eq1KU1lWJ4HxA/edit" },
  "soc-u3-summative-b-key": { course: "sociology", unit: 3, day: 7, turnIn: false, std: [], title: "Day 7 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1c92ON9Zm7YzepWGXf5yV3VK11_nYLgcTxr65ceo3AQY/edit" },
  "soc-u4-d5-gap-report": { course: "sociology", unit: 4, day: 5, title: "Day 5 · Gap Report (Project · Unit 4 Summative · finish by Wed 1/6)", path: "sociology/u4-d5-gap-report/", noVideo: true, std: ["SS.9-12.Soc.12", "SS.9-12.Soc.13", "SS.9-12.Soc.14", "SS.9-12.Soc.15"] },  // Fynn 12-07: "Replace the test". Research-poster project + wall walk on shared/exhibit-project.js; the project IS the Unit 4 summative. Finish through Wed 1/6.
  // Fynn 12-07: the Gap Report project is the Unit 4 summative, so no test review; set kept: "soc-u4-summative-review": { course: "sociology", unit: 4, day: 5, turnIn: false, std: [], title: "Day 5 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038db1c0b4d32530921f1e" },  // Fynn 11-22: 26-question review built from the Form A test, with a few questions from earlier units
  "soc-u4-summative": { course: "sociology", unit: 4, day: 5, turnIn: false, std: [], title: "Day 5 · Backup Test (Form A) · only for a student who can't do the Gap Report", path: "https://docs.google.com/document/d/1Au_XiycHP27XJ2nYf8txrwNvpSbA0JlFHjrzn1gMzAk/edit" },
  "soc-u4-summative-key": { course: "sociology", unit: 4, day: 5, turnIn: false, std: [], title: "Day 5 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1OjEj5dxcmw5hJy6-xESN8YtbkRLsbfp5mXFxe8XsNJI/edit" },
  "soc-u4-summative-b": { course: "sociology", unit: 4, day: 5, turnIn: false, std: [], title: "Day 5 · Backup Test (Form B · retake)", path: "https://docs.google.com/document/d/1xCnIjtykl2BY7kdR6eG3lbgAU1I8gtbWti3q9WN_X0A/edit" },
  "soc-u4-summative-b-key": { course: "sociology", unit: 4, day: 5, turnIn: false, std: [], title: "Day 5 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1DhgWqtILQv972k97uJBiDgaYTAqh6IOmwEaqEmrrZ1o/edit" },
  // Fynn 12-04: checks & balances cut (Gov.4/Gov.9 taught in Unit 1; review slide in the Unit 5 deck); page kept, unlinked: "gov-u6-d1-checks-balances": { course: "government", unit: 6, day: 1, title: "Day 1 · Branch Wars", path: "civics/gov-u6-d1-checks-balances/", std: ["SS.9-12.Gov.4", "SS.9-12.Gov.9"] },
  "gov-u6-d2-iowa-government": { course: "government", unit: 6, day: 1, title: "Day 1 · Who Do I Call? (warm-up)", path: "civics/gov-u6-d2-iowa-government/", std: ["SS.9-12.Gov.18", "SS.9-12.Gov.19", "SS.9-12.Gov.20"] },
  "gov-u6-d1-break-the-balance": { course: "government", unit: 6, day: 1, title: "Day 1 · Break the Balance (Project · Unit 6 Summative · finish by Wed 1/6)", path: "civics/gov-u6-d1-break-the-balance/", noVideo: true, std: ["SS.9-12.Gov.4", "SS.9-12.Gov.6", "SS.9-12.Gov.7", "SS.9-12.Gov.8", "SS.9-12.Gov.9", "SS.9-12.Gov.18"] },  // Fynn 12-04: "Jan 4, replace the test". Quick teach + Who Do I Call? warm-up + this poster project and gallery walk; the project IS the summative (works like USH's museum). Finish through Wed 1/6.
  // Fynn 12-04: the Break the Balance project is the Unit 6 summative, so no test review; set kept: "gov-u6-summative-review": { course: "government", unit: 6, day: 1, turnIn: false, std: [], title: "Day 1 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038dc8f47ddbe5ed228925" },  // Fynn 11-22: 29-question review built from the Form A test, with a few questions from earlier units
  "gov-u6-summative": { course: "government", unit: 6, day: 1, turnIn: false, std: [], title: "Day 1 · Backup Test (Form A) · only for a student who can't do the poster project", path: "https://docs.google.com/document/d/1mgeuXFsoF4RqhfZRCk395Q0cm-IzRfjxZSRgsi4uJfc/edit" },
  "gov-u6-summative-key": { course: "government", unit: 6, day: 1, turnIn: false, std: [], title: "Day 1 · Backup Test Form A Teacher Key", path: "https://docs.google.com/document/d/1a7omvA2CBrDCVmiGO3iQIevTLtrlG3qhP3oLBllDblg/edit" },
  "gov-u6-summative-b": { course: "government", unit: 6, day: 1, turnIn: false, std: [], title: "Day 1 · Backup Test (Form B · retake)", path: "https://docs.google.com/document/d/153bu1ze13krsVUkC-9pKfehMf8hFmJ_19NF-Np5KNdU/edit" },
  "gov-u6-summative-b-key": { course: "government", unit: 6, day: 1, turnIn: false, std: [], title: "Day 1 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1gRIPVaVL00R6R4xnIrM_3cCaYTsrve1AkpHeevgccQ0/edit" },
  "wh-u2-d2-control-comic": { course: "world-history", unit: 2, day: 2, title: "Day 2 · The Knock at the Door (1961 Comic) + Persepolis: Being Watched in 1980s Iran (Reading)", path: "world-history/u2-d2-control-comic/", std: ["SS.9-12.WH.35", "SS.9-12.WH.34", "SS.9-12.WH.38"] },  // 11-14: replaced Paper Harvest (Fynn wants comics). Treasure Chest 1961 "This Godless Communism" + Mao fact files  // Fynn 11-29: Persepolis combined into this page (Reading 2, parts 6–9), one turn-in; 11-29 short answers removed (checks only), WH.37 dropped with them
  // Fynn 11-29: combined into wh-u2-d2-control-comic (one assignment); page kept, unlinked: "wh-u2-d2-persepolis": { course: "world-history", unit: 2, day: 2, title: "Day 2 · Neither East nor West: Being Watched in 1980s Iran (Persepolis Reading)", path: "world-history/u2-d2-persepolis/", std: ["SS.9-12.WH.35", "SS.9-12.WH.37"] },  // Fynn 11-28: Day 2 reading alongside The Knock at the Door. Persepolis "Kim Wilde" chapter (Fynn's own copy); pages load through Reader Pages (Linn-Mar only)
  "wh-u2-d1-cold-war-comic": { course: "world-history", unit: 2, day: 1, title: "Day 1 · Allies to Enemies: Cold War Comics (Reading)", path: "world-history/u2-d1-cold-war-comic/", std: ["SS.9-12.WH.34", "SS.9-12.WH.35", "SS.9-12.WH.37"] },  // 11-14: replaced Both Sides of the Line (Fynn wants comics). This Godless Communism Part 7 + The Red Iceberg (1960)
  "wh-u2-d3-hot-spots": { course: "world-history", unit: 2, day: 3, title: "Day 3 · Hot Spots: Korea & Cuba (World Reporter)", path: "world-history/u2-d3-hot-spots/", std: ["SS.9-12.WH.34", "SS.9-12.WH.37"] },  // 11-14: swapped to the War Reporter engine from U.S. History U3 D2, rewritten for the world view + Hot Spot Radar (Fynn); 11-30: Part 2 Cuban Missile Crisis chain added (Fynn)
  "wh-u2-d4-india-comic": { course: "world-history", unit: 2, day: 4, title: "Day 4 · Gandhi's Road to Freedom (Comic Reading)", path: "world-history/u2-d4-india-comic/", std: ["SS.9-12.WH.36", "SS.9-12.WH.34", "SS.9-12.WH.37"] },  // 11-14: replaced Break the Grip (Fynn wants comics). True Comics #20 (1943) p.40 + Montgomery Story (1958) Gandhi pages
  "wh-u2-d5-congo-comic": { course: "world-history", unit: 2, day: 5, title: "Day 5 · Africa + The Cold War Museum (Project)", path: "world-history/u2-d5-museum/", std: ["SS.9-12.WH.36", "SS.9-12.WH.34", "SS.9-12.WH.37", "SS.9-12.WH.35"] },  // Fynn 12-03: Day 5 = project day: Africa test check, then design a museum exhibit from Days 1–5 and walk the live gallery wall. Congo comic (world-history/u2-d5-congo-comic/) and the two-part page (u2-d5-museum-day/) kept, unlinked.
  "wh-u2-d6-vietnam-comic": { course: "world-history", unit: 2, day: 6, title: "Day 6 · Vietnam: A 1967 Protest Comic + Book Pages (Reading)", path: "world-history/u2-d6-vietnam-comic/", std: ["SS.9-12.WH.36", "SS.9-12.WH.34", "SS.9-12.WH.37"] },  // 11-14: replaced Vietnam: Who Should Decide (Fynn wants comics). Julian Bond & T.G. Lewis, Vietnam (1967), comic pp. 7-12
  "wh-u2-d8-wall-comic": { course: "world-history", unit: 2, day: 8, title: "Day 8 · How Does a Wall Come Down? Cold War Comics (Reading)", path: "world-history/u2-d8-wall-comic/", std: ["SS.9-12.WH.34", "SS.9-12.WH.37", "SS.9-12.WH.35"] },  // 11-14: replaced 1989: How Does a Wall Come Down? (Fynn wants comics). This Godless Communism Parts 8-9 + The Red Iceberg
  "wh-u2-summative-review": { course: "world-history", unit: 2, day: 9, turnIn: false, std: [], title: "Day 9 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038d28c0b4d32530921f14" },  // Fynn 11-22: 31-question review built from the Form A test, with a few questions from earlier units
  "wh-u2-summative": { course: "world-history", unit: 2, day: 9, turnIn: false, std: [], title: "Day 9 · Summative (Form A)", path: "https://docs.google.com/document/d/1YFj_px08poenmQpqm3WYT56F2gXNchms8Dg9kygPHOs/edit" },
  "wh-u2-summative-key": { course: "world-history", unit: 2, day: 9, turnIn: false, std: [], title: "Day 9 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1AwE18HLTKavsGQ8oTAF9eqQYkvkQdNwLJyCc29b5-sw/edit" },  // 11-14: new Form A key
  "wh-u2-summative-b": { course: "world-history", unit: 2, day: 9, turnIn: false, std: [], title: "Day 9 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1EQov3YSzUS9bPeZoLe5PqiWOPBPy1lPFW0LlBkAkHwc/edit" },
  "wh-u2-summative-b-key": { course: "world-history", unit: 2, day: 9, turnIn: false, std: [], title: "Day 9 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/11NnFBp3WQ82zq6EKnhmAcWLhxs5VvGknP1PkpnBhrYQ/edit" },  // 11-14: new Form B key
  "wh-u3-d5-world-expo": { course: "world-history", unit: 3, day: 5, title: "Day 5 · Connected World Expo (Project · Unit 3 Summative · finish by Wed 1/6)", path: "world-history/u3-d5-world-expo/", noVideo: true, std: ["SS.9-12.WH.39", "SS.9-12.WH.41", "SS.9-12.WH.42", "SS.9-12.WH.43"] },  // Fynn 12-07: "Replace the test". Exhibit project + Expo walk on shared/exhibit-project.js; the project IS the Unit 3 summative. Finish through Wed 1/6.
  // Fynn 12-07: the Expo project is the Unit 3 summative, so no test review; set kept: "wh-u3-summative-review": { course: "world-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038d9b4085da2eb43f5d89" },  // Fynn 11-22: 29-question review built from the Form A test, with a few questions from earlier units
  "wh-u3-summative": { course: "world-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Backup Test (Form A) · only for a student who can't do the Expo project", path: "https://docs.google.com/document/d/1dYA9oqOHGXjjFQfsTps3lUb2Cx5lCA8D548LFonLYJk/edit" },
  // 11-21 replaced on the dashboard by the Rana Plaza comic reading (Fynn); game files kept: "wh-u3-d2-globalization": { course: "world-history", unit: 3, day: 1, title: "Day 1 · Follow the Cobalt", path: "world-history/u3-d2-globalization/", std: ["SS.9-12.WH.39", "SS.9-12.WH.42"] },  // reworked from Sociology's Cobalt Deal (Fynn, 11-03)
  // Fynn 11-29: combined into wh-u3-d1-trade-comic (one assignment); page kept, unlinked: "wh-u3-d2-rana-plaza-comic": { course: "world-history", unit: 3, day: 1, title: "Day 1 · Made in Rana Plaza: Who Pays for Cheap Clothes? A 2023 Comic (Reading)", path: "world-history/u3-d2-rana-plaza-comic/", std: ["SS.9-12.WH.39", "SS.9-12.WH.42"] },
  "wh-u3-summative-key": { course: "world-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1s5TN0evTM4zhONg5s9n1ne-nYU5iFNQPno9PqEhndhs/edit" },  // key updated 11-22: day numbers after Days 1 + 2 were combined; no answers changed (private doc)
  "wh-u3-summative-b": { course: "world-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Backup Test (Form B · retake)", path: "https://docs.google.com/document/d/1X2h-4hPOAECy1gAfBqPWGjq_VWzk7mN9RqELlCMaNXE/edit" },
  "wh-u3-summative-b-key": { course: "world-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1knnnLOki3YwF24ZMB8IRDn8BTUac-4B64_guOLrCQL4/edit" },  // key updated 11-22: day numbers after Days 1 + 2 were combined; no answers changed (private doc)
  // 2026-11-03: graphic-novel readings for the To-do days (Fynn chose free-to-share comics; Pop Culture and Terrorism left for later).
  "wh-u2-d7-secret-comic": { course: "world-history", unit: 2, day: 7, title: "Day 7 · Who Paid for This Hero? Apartheid's Secret Comic (Reading)", path: "world-history/u2-d7-secret-comic/", std: ["SS.9-12.WH.35", "SS.9-12.WH.37"] },
  "wh-u3-d1-trade-comic": { course: "world-history", unit: 3, day: 1, title: "Day 1 · Made Everywhere? (2008 Trade Comic) + Made in Rana Plaza (2023 Comic) (Reading)", path: "world-history/u3-d1-trade-comic/", std: ["SS.9-12.WH.39", "SS.9-12.WH.42"] },  // Fynn 11-29: Rana Plaza combined into this page (Reading 2, parts 5–8), one turn-in; 11-29 short answers removed (checks only)
  "wh-u3-d3-rule-makers": { course: "world-history", unit: 3, day: 2, title: "Day 2 · Who Makes the World's Rules? UN, WTO & EU Comics + Walls, Taxes, or Coffee? (Reading)", path: "world-history/u3-d2-rules-pushback/", std: ["SS.9-12.WH.41", "SS.9-12.WH.42"] },
  // Fynn 12-04: combined into wh-u3-d3-rule-makers (world-history/u3-d2-rules-pushback/); page kept, unlinked: "wh-u3-d4-pushback-comics": { course: "world-history", unit: 3, day: 3, title: "Day 3 · Walls, Taxes, or Coffee? Two Comics on Pushing Back (Reading)", path: "world-history/u3-d4-pushback-comics/", std: ["SS.9-12.WH.42"] },
  // Fynn 12-15: "take out pop culture" (Day 3 is now 9/11); page kept, unlinked: "wh-u3-d4-playlist-passport": { course: "world-history", unit: 3, day: 3, title: "Day 3 · Playlist Passport", path: "world-history/u3-d4-playlist-passport/", std: ["SS.9-12.WH.40"] },  // Fynn 11-29: Pop Culture day music game (picked "Playlist Passport" over "Remix It"); reading cut down 11-29
  "wh-u3-d5-i-survived-911": { course: "world-history", unit: 3, day: 3, title: "Day 3 · I Survived: September 11, 2001 (Reading)", path: "world-history/u3-d5-i-survived-911/", std: ["SS.9-12.WH.43"] },  // Fynn 11-29: Terrorism day reading from his own scan (same Linn-Mar-only pages as USH U6 D1, picked for WH.43). Fynn 12-15: split back out of the Day 4 bundle; Day 3 = 9/11 on its own
  // Fynn 12-15: Day 4 = the effects after 9/11 (its own day again; the 12-04 bundle world-history/u3-d4-terror-freedom/ is kept, unlinked)
  "wh-u3-d6-reluctant-reading": { course: "world-history", unit: 3, day: 4, title: "Day 4 · Safety or Freedom? The Reluctant Fundamentalist (Reading)", path: "world-history/u3-d6-reluctant-reading/", std: ["SS.9-12.WH.43"] },  // Fynn 11-29: from his Scan Ins list (Linn-Mar library copy); fills the empty Fighting Terror day
  "ush-u1-d3-responses-iowans": { course: "us-history", unit: 1, day: 3, title: "Day 3 · Hoover vs. the New Deal", path: "us-history/u1-d3-responses-iowans/", std: ["SS.9-12.US.25", "SS.9-12.US.27", "SS.9-12.US.28"] },
  "ush-u2-d6-d-day": { course: "us-history", unit: 2, day: 6, title: "Day 6 · I Survived: The Battle of D-Day, 1944 (Reading)", path: "us-history/u2-d6-d-day/", std: ["SS.9-12.US.29", "SS.9-12.US.34", "SS.9-12.US.33"] },  // Fynn 11-28/11-29: new main Day 6 reading from his own scan (pages in his Linn-Mar-only Drive folder); Arsenal Race moved to alternate
  "ush-u2-d6-arsenal-race": { course: "us-history", unit: 2, day: 6, alt: true, title: "Day 6 · Alternate: Arsenal Race: What Wins a War?", path: "world-history/u1-d10-arsenal-race/", std: ["SS.9-12.US.29", "SS.9-12.US.33"] },  // moved from WH U1 D10 to USH U2 D6 "How Did the Allies Beat Germany?" (Fynn, 11-03)
  "ush-u2-d7-i-saw-it": { course: "us-history", unit: 2, day: 7, title: "Day 7 · I Saw It: A Survivor Draws Hiroshima (Reading)", path: "us-history/u2-d7-i-saw-it/", std: ["SS.9-12.US.29", "SS.9-12.US.32"] },  // Fynn 11-28: main Day 7 reading. Keiji Nakazawa, I Saw It (Fynn's own copy); pages load from his school Drive, Linn-Mar accounts only
  "ush-u2-d7-war-with-japan": { course: "us-history", unit: 2, day: 7, alt: true, title: "Day 7 · Alternate Reading: How Did the War with Japan End? 1945 War Comics", path: "us-history/u2-d7-war-with-japan/", std: ["SS.9-12.US.29", "SS.9-12.US.32", "SS.9-12.US.33", "SS.9-12.US.34"] },  // public-domain True Comics #46 + Science Comics #1 fact-check, code talkers photo, slurs covered (Fynn, 11-03)
  "ush-u2-summative-review": { course: "us-history", unit: 2, day: 8, turnIn: false, std: [], title: "Day 8 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6afdc75358357a9872a58c7b" },  // Fynn 11-18: 33-question review built from the Unit 2 Form A test
  "ush-u2-summative": { course: "us-history", unit: 2, day: 8, turnIn: false, std: [], title: "Day 8 · Summative (Form A)", path: "https://docs.google.com/document/d/1HOtp5NyVQgp270DWdXv6rkrvKOR4FZSZD78UtFjUXqc/edit" },
  "ush-u2-summative-key": { course: "us-history", unit: 2, day: 8, turnIn: false, std: [], title: "Day 8 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1t0_epwRfMktvykGRK53lplNJ10TacCy2kU_1AIklNsA/edit" },
  "ush-u2-summative-b": { course: "us-history", unit: 2, day: 8, turnIn: false, std: [], title: "Day 8 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1Q0YDsULxSbDji_fZVJFuJeLZUO8o8kbIFjgrN1few9M/edit" },  // fixed copy 11-21: Go for a 4 lines removed
  "ush-u2-summative-b-key": { course: "us-history", unit: 2, day: 8, turnIn: false, std: [], title: "Day 8 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1pZU2nx6jur-I0FilCZQL7x3za0bGg10z7ganApgdUkY/edit" },  // key updated 11-21 to match (private doc)
  "ush-u3-d1-fear-at-home": { course: "us-history", unit: 3, day: 1, title: "Day 1 · Is This Tomorrow? A 1947 Red Scare Comic (Reading)", path: "us-history/u3-d1-fear-at-home/", std: ["SS.9-12.US.36", "SS.9-12.US.40", "SS.9-12.US.41"] },  // real public-domain 1947 comic + Red Scare fact files; reading comes before the game (Fynn, 11-13)
  "ush-u3-d3-korea": { course: "us-history", unit: 3, day: 2, title: "Day 2 · The Line That Moved: Korea", path: "us-history/u3-d3-korea/", std: ["SS.9-12.US.35", "SS.9-12.US.37", "SS.9-12.US.40"] },
  "ush-u3-d3-duck-and-cover": { course: "us-history", unit: 3, day: 3, title: "Day 3 · Bert the Turtle Says Duck and Cover: A 1951 Government Comic (Reading)", path: "us-history/u3-d3-duck-and-cover/", std: ["SS.9-12.US.38", "SS.9-12.US.40"] },  // real public-domain 1951 FCDA comic; matches Day 3 slides on the arms race and civil defense (Fynn, 11-13)
  "ush-u3-d6-vietnam": { course: "us-history", unit: 3, day: 4, title: "Day 4 · The Jungle War Promise: A 1962 Vietnam Comic + Book Pages (Reading)", path: "us-history/u3-d6-vietnam/", std: ["SS.9-12.US.35", "SS.9-12.US.37", "SS.9-12.US.40"] },  // 1962 Jungle War Stories #1 reading; replaced Home Front Iowa (Fynn, 11-14)
  "ush-u3-summative-review": { course: "us-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038d1160e3b057069292e6" },  // Fynn 11-22: 29-question review built from the Form A test, with a few questions from earlier units
  "ush-u3-summative": { course: "us-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Summative (Form A)", path: "https://docs.google.com/document/d/14X4oYNxTI_dz7iyeBgjea7gIZouf0nXnJ7xM8vpKuaA/edit" },
  "ush-u3-summative-key": { course: "us-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/175ni3ANwZ6JdCSf1A0sdnrBKxNqNxSrL9gU8z445Eto/edit" },
  "ush-u3-summative-b": { course: "us-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1u0m8wkzWUzuSis0Vncbzy6rS-G3TCL9ARXh_G2Bb_fY/edit" },  // fixed copy 11-21: Go for a 4 lines removed
  "ush-u3-summative-b-key": { course: "us-history", unit: 3, day: 5, turnIn: false, std: [], title: "Day 5 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1-RA5eX22Bq66ALc7_pe7hjis_pAty0AZDDRYD93JdVM/edit" },  // key updated 11-21 to match (private doc)
  // Catch-up for ONE student (Fynn, 12-10: "bare minimum for these standards so we can pass him"). catchup: true = never on anyone's
  // student page unless Fynn turns on "Review ONLY" for that student (CLASS_UNIT_REVIEW below), and never counted in the 2/3 rule.
  "ush-u3-catchup": { catchup: true, course: "us-history", unit: 3, day: 5, title: "Day 5 · Cold War Catch-Up", path: "us-history/catchup-cold-war/", std: ["SS.9-12.US.35", "SS.9-12.US.36", "SS.9-12.US.37", "SS.9-12.US.38", "SS.9-12.US.39", "SS.9-12.US.40", "SS.9-12.US.41"] },
  "ush-u4-d1-montgomery-story": { course: "us-history", unit: 4, day: 1, title: "Day 1 · Walk to Freedom: The Montgomery Bus Boycott (Reading)", path: "us-history/u4-d1-montgomery-story/", std: ["SS.9-12.US.42", "SS.9-12.US.43", "SS.9-12.US.44"] },
  // Unlinked 11-16: Fynn chose the March comic reading to replace this game on Day 2 (files kept): "ush-u4-d2-nonviolence": { course: "us-history", unit: 4, day: 2, title: "Day 2 · The Nonviolence Strategy File", path: "us-history/u4-d2-nonviolence/", std: ["SS.9-12.US.42", "SS.9-12.US.43", "SS.9-12.US.44"] },
  "ush-u4-d2-march-comic": { course: "us-history", unit: 4, day: 2, title: "Day 2 · March: Predict, Then See (Comic Reading)", path: "us-history/u4-d2-march-comic/", std: ["SS.9-12.US.42", "SS.9-12.US.43", "SS.9-12.US.44"] },  // March: Book Two pages from Fynn's copy (Fynn, 11-16)
  // Unlinked 11-29: Fynn chose Borrowed Playbook to replace this game on Day 3 (files kept): "ush-u4-d3-who-else": { course: "us-history", unit: 4, day: 3, title: "Day 3 · Build the Exhibit: Who Else Fought?", path: "us-history/u4-d3-who-else/", std: ["SS.9-12.US.42", "SS.9-12.US.44"] },
  "ush-u4-d3-playbook": { course: "us-history", unit: 4, day: 3, title: "Day 3 · Borrowed Playbook: Who Else Fought?", path: "us-history/u4-d3-playbook/", std: ["SS.9-12.US.42", "SS.9-12.US.43", "SS.9-12.US.44", "SS.9-12.US.45"] },  // Fynn 12-08: rebuilt to cover all of Unit 4 (Days 1–3) + Black Power, second-wave feminism, disability rights
  "ush-u4-catchup": { catchup: true, course: "us-history", unit: 4, day: 4, title: "Day 4 · Civil Rights Catch-Up", path: "us-history/catchup-civil-rights/", std: ["SS.9-12.US.42", "SS.9-12.US.43", "SS.9-12.US.44", "SS.9-12.US.45"] },  // see ush-u3-catchup
  "ush-u4-summative-review": { course: "us-history", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038d557f0f6326a0e213eb" },  // Fynn 11-22: 29-question review built from the Form A test, with a few questions from earlier units
  "ush-u4-summative": { course: "us-history", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative (Form A)", path: "https://docs.google.com/document/d/1OGjPPA72G9ovCJY9hPwSodtee0regznYRwxZ0a7v0LA/edit" },
  "ush-u4-summative-key": { course: "us-history", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1O9f1PWpjABFdAH14SHE1l6uun4Yl7XKYscpEWyWEHmg/edit" },  // new key 11-17 (private doc)
  "ush-u4-summative-b": { course: "us-history", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1n5sJ2XX5Jb5ML_W23tmGXN9j_ih4UPX0YkMy2nNXpJ8/edit" },
  "ush-u4-summative-b-key": { course: "us-history", unit: 4, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/12tgJMgjsM7R84d_RjDHi4RFGQL_CyEapV0e8gD9qS2I/edit" },  // new key 11-17 (private doc)
  "ush-u5-summative-review": { course: "us-history", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038d6bb65d4b17398f8a32" },  // Fynn 11-22: 29-question review built from the Form A test, with a few questions from earlier units
  "ush-u5-summative": { course: "us-history", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Summative (Form A)", path: "https://docs.google.com/document/d/1hq9JwO2YAhIn6V-q38ItFbCU1QDjP9jbGxumVfoISqw/edit" },  // fixed copy 11-21: same words, no question split across pages
  "ush-u5-summative-key": { course: "us-history", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Form A Teacher Key", path: "https://docs.google.com/document/d/1EgASWiP4TImfvt_mErGWtraQFzvzTBI7COcV0Up9mi4/edit" },  // new key 11-21 (private doc)
  "ush-u5-summative-b": { course: "us-history", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Summative (Form B · retake)", path: "https://docs.google.com/document/d/1y29UxK41lgj8tjdaNgWBSFH0keqAOoGUSC3ftXCJgD8/edit" },  // fixed copy 11-21: Part 5 people are all taught, question 7 has one answer
  "ush-u5-summative-b-key": { course: "us-history", unit: 5, day: 4, turnIn: false, std: [], title: "Day 4 · Summative Form B Teacher Key", path: "https://docs.google.com/document/d/1m5eroAHWEc9NpY6I5bIHdpVlnibbXIIZovrKkwqOCaA/edit" },  // key updated 11-21 to match (private doc)
  "ush-u6-d1-i-survived-911": { alt: true, course: "us-history", unit: 6, day: 1, title: "Day 1 · Alternate: I Survived: September 11, 2001 (Graphic Novel Reading)", path: "us-history/u6-d1-i-survived-911/", std: ["SS.9-12.US.52", "SS.9-12.US.56"] },  // Fynn 11-29: rebuilt in the usual reading layout with page images from his own scan (Linn-Mar-only Drive folder); same checks and answers
  "ush-u6-d1-museum": { course: "us-history", unit: 6, day: 1, title: "Day 1 · Modern America Museum (Project · Unit 6 Summative · finish by Wed 1/6)", path: "us-history/u6-d1-museum/", noVideo: true, std: ["SS.9-12.US.51", "SS.9-12.US.52", "SS.9-12.US.53", "SS.9-12.US.54", "SS.9-12.US.55", "SS.9-12.US.56"] },  // Fynn 12-04: Unit 6 is one day. Quick teach + this exhibit project and gallery walk; the project IS the summative ("project is the test"). Kids who need more time can finish through Wed 1/6.
  // Fynn 12-04: Unit 6 is one day now (museum project); page kept, unlinked: "ush-u6-d2-crisis": { course: "us-history", unit: 6, day: 2, title: "Day 2 · Surviving 2008", path: "us-history/u6-d2-crisis/", std: ["SS.9-12.US.53", "SS.9-12.US.54", "SS.9-12.US.55"] },  // Fynn 11-29: added back as Day 2 main activity
  // Fynn 12-04: the museum project is the Unit 6 summative, so no test review; set kept: "ush-u6-summative-review": { course: "us-history", unit: 6, day: 3, turnIn: false, std: [], title: "Day 3 · Summative Review (Blooket)", path: "https://dashboard.blooket.com/set/6b038d8460e3b057069292ee" },  // Fynn 11-22: 29-question review built from the Form A test, with a few questions from earlier units
  "ush-u6-summative": { course: "us-history", unit: 6, day: 1, turnIn: false, std: [], title: "Day 1 · Backup Test (Form A) · only for a student who can't do the museum", path: "https://docs.google.com/document/d/1VdiWV-OkLsVu6pSP39MTDIgAADHKZFo3VHx4D8RshF8/edit" },  // rewritten 11-22: rests only on the slides + the three readings (Fynn, 11-21); second pass 11-22 fixes the reviewer's notes on the other questions; Go for a 4 lines stay off
  "ush-u6-summative-key": { course: "us-history", unit: 6, day: 1, turnIn: false, std: [], title: "Day 1 · Backup Test Form A Teacher Key", path: "https://docs.google.com/document/d/1T2uSkWLDHhw9dMV1xwP0Z3w-9SORnAmAQUlHd0tFLAA/edit" },  // key rewritten 11-22 to match, second pass included (private doc)
  "ush-u6-summative-b": { course: "us-history", unit: 6, day: 1, turnIn: false, std: [], title: "Day 1 · Backup Test (Form B · retake)", path: "https://docs.google.com/document/d/1FdIXWGCIo46v10PfzxdZVk6TH3UIEH41rDRL68YDIi4/edit" },  // rewritten 11-22: rests only on the slides + the three readings (Fynn, 11-21); second pass 11-22 fixes the reviewer's notes on the other questions; Go for a 4 lines stay off
  "ush-u6-summative-b-key": { course: "us-history", unit: 6, day: 1, turnIn: false, std: [], title: "Day 1 · Backup Test Form B Teacher Key", path: "https://docs.google.com/document/d/1PTbbdqa6ryCBp6LBi8W4LYo0AmrUpDu1LJlIDrrJDtA/edit" },  // key rewritten 11-22 to match, second pass included (private doc)
};

// Iowa standard wording (Iowa Academic Standards for Social Studies) for every standard an in-use activity covers.
// Every standard each class must show evidence on this term (credit needs at least a Level 1 on each one).
// The mastery grid shows all of these, even before any activity is tagged with one.
window.CLASS_COURSE_STANDARDS = {
  "sociology": [
    "SS.9-12.Soc.1",
    "SS.9-12.Soc.2",
    "SS.9-12.Soc.3",
    "SS.9-12.Soc.4",
    "SS.9-12.Soc.5",
    "SS.9-12.Soc.6",
    "SS.9-12.Soc.7",
    "SS.9-12.Soc.8",
    "SS.9-12.Soc.9",
    "SS.9-12.Soc.10",
    "SS.9-12.Soc.11",
    "SS.9-12.Soc.12",
    "SS.9-12.Soc.13",
    "SS.9-12.Soc.14",
    "SS.9-12.Soc.15"
  ],
  "government": [
    "SS.9-12.Gov.1",
    "SS.9-12.Gov.2",
    "SS.9-12.Gov.3",
    "SS.9-12.Gov.4",
    "SS.9-12.Gov.5",
    "SS.9-12.Gov.6",
    "SS.9-12.Gov.7",
    "SS.9-12.Gov.8",
    "SS.9-12.Gov.9",
    "SS.9-12.Gov.10",
    "SS.9-12.Gov.11",
    "SS.9-12.Gov.12",
    "SS.9-12.Gov.13",
    "SS.9-12.Gov.14",
    "SS.9-12.Gov.15",
    "SS.9-12.Gov.16",
    "SS.9-12.Gov.17",
    "SS.9-12.Gov.18",
    "SS.9-12.Gov.19",
    "SS.9-12.Gov.20"
  ],
  "us-history": [
    "SS.9-12.US.23",
    "SS.9-12.US.24",
    "SS.9-12.US.25",
    "SS.9-12.US.26",
    "SS.9-12.US.27",
    "SS.9-12.US.28",
    "SS.9-12.US.29",
    "SS.9-12.US.30",
    "SS.9-12.US.31",
    "SS.9-12.US.32",
    "SS.9-12.US.33",
    "SS.9-12.US.34",
    "SS.9-12.US.35",
    "SS.9-12.US.36",
    "SS.9-12.US.37",
    "SS.9-12.US.38",
    "SS.9-12.US.39",
    "SS.9-12.US.40",
    "SS.9-12.US.41",
    "SS.9-12.US.42",
    "SS.9-12.US.43",
    "SS.9-12.US.44",
    "SS.9-12.US.45",
    "SS.9-12.US.46",
    "SS.9-12.US.47",
    "SS.9-12.US.48",
    "SS.9-12.US.49",
    "SS.9-12.US.50",
    "SS.9-12.US.51",
    "SS.9-12.US.52",
    "SS.9-12.US.53",
    "SS.9-12.US.54",
    "SS.9-12.US.55",
    "SS.9-12.US.56"
  ],
  "world-history": [
    "SS.9-12.WH.24",
    "SS.9-12.WH.25",
    "SS.9-12.WH.26",
    "SS.9-12.WH.27",
    "SS.9-12.WH.28",
    "SS.9-12.WH.29",
    "SS.9-12.WH.30",
    "SS.9-12.WH.31",
    "SS.9-12.WH.32",
    "SS.9-12.WH.33",
    "SS.9-12.WH.34",
    "SS.9-12.WH.35",
    "SS.9-12.WH.36",
    "SS.9-12.WH.37",
    "SS.9-12.WH.38",
    "SS.9-12.WH.39",
    "SS.9-12.WH.40",
    "SS.9-12.WH.41",
    "SS.9-12.WH.42",
    "SS.9-12.WH.43"
  ]
};

window.CLASS_STANDARDS = {
  // Part 1 standards (first half of U.S. and World History): exact state wording, Jan 2026 set (via Common Planner).
  "SS.9-12.US.4": "Evaluate the multiple causes and effects of the Civil War.",
  "SS.9-12.US.5": "Analyze the consequences of the Civil War and Reconstruction.",
  "SS.9-12.US.6": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions during the Civil War and Reconstruction.",
  "SS.9-12.US.7": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues in the Civil War and Reconstruction.",
  "SS.9-12.US.8": "Evaluate the impact of inventions and technological innovations on American society and culture.",
  // Wording added 2026-11-22 from the Iowa Academic Standards for Social Studies (January 2026), word for word (Fynn: fix all).
  "SS.9-12.US.9": "Analyze how labor and government actions during westward expansion influenced American economic systems, urbanization, and cultural development.",
  "SS.9-12.US.10": "Explain the patterns of immigration and migration during the westward expansion and the influence on American economic, social, and political systems.",
  "SS.9-12.US.11": "Evaluate the causes and effects of Native American displacement and changing settlement patterns in the West during the period of westward expansion (1870–1900).",
  "SS.9-12.US.12": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions during western and industrial expansion.",
  "SS.9-12.US.13": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues during the expansion westward and the building of an industrial America.",
  "SS.9-12.US.17": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions during the Progressive Era.",
  "SS.9-12.WH.6": "Compare how empires used social hierarchies to establish and maintain stability and order in different empires from 1450 to 1750.",
  "SS.9-12.WH.11": "Compare how the interactions of different groups and their belief systems changed or reinforced religious traditions from 1450 to 1750.",
  "SS.9-12.US.19": "Evaluate the multiple causes and effects of the Spanish-American War, the Philippine–American War, and World War I.",
  "SS.9-12.US.20": "Analyze how labor and government actions during imperialism and World War I influenced American economic systems, urbanization, and cultural development.",
  "SS.9-12.US.21": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions.",
  "SS.9-12.US.22": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues during the expansion of the United States’ global role.",
  "SS.9-12.WH.2": "Evaluate the impacts of the Columbian Exchange on global populations and environments.",
  "SS.9-12.WH.5": "Explain how and why land-based and maritime empires expanded from 1450 - 1750.",
  "SS.9-12.WH.7": "Map the development and expansion of land-based and maritime empires from 1450 to 1750.",
  "SS.9-12.WH.8": "Assess how the artistic accomplishments of an empire reflected and reinforced their values and beliefs from 1450 to 1750.",
  "SS.9-12.WH.9": "Evaluate the long-term impacts of expanding empires from 1450 to 1750 in world history.",
  "SS.9-12.WH.10": "Explain how the Renaissance changed European societies from 1450 to 1750.",
  "SS.9-12.WH.12": "Analyze how the Scientific Revolution and the Enlightenment created new ways of thinking and challenged traditional authority.",
  "SS.9-12.WH.13": "Describe the ways in which various groups supported and/or resisted the Reformation.",
  "SS.9-12.WH.14": "Analyze the role of printing and the printing press in the development of new intellectual and belief systems.",
  "SS.9-12.WH.15": "Explain the causes of political revolutions in the period of 1750 to 1826.",
  "SS.9-12.WH.16": "Compare and contrast two or more revolutions, including the course of events and their periodizations in the period from 1750-1826.",
  "SS.9-12.WH.17": "Explain the intellectual context that shaped and spread revolutions in the Atlantic world from 1750 to 1826.",
  "SS.9-12.WH.18": "Analyze how revolutions from 1750 to 1826 impacted various groups of people.",
  "SS.9-12.WH.19": "Assess to what extent the revolutions changed political, economic, and/or social systems from 1750-1826.",
  "SS.9-12.WH.20": "Explain the factors that led to the start of the Industrial Revolution in Britain in 1750.",
  "SS.9-12.WH.21": "Compare and contrast the industrialization of two or more countries in the 19th century.",
  "SS.9-12.WH.22": "Analyze how the Industrial Revolution changed societies from 1750 to 1900.",
  "SS.9-12.WH.23": "Compare ideological responses to industrialization and the Industrial Revolution.",
  "SS.9-12.WH.24": "Describe the economic, political and cultural factors that contributed to a new wave of European imperialism in the 19th century.",
  "SS.9-12.WH.25": "Compare and contrast the different imperialist systems created by European and other imperialist nations.",
  "SS.9-12.WH.27": "Compare the responses of resistance and adaptation to Western imperialism in the 19th century.",
  "SS.9-12.WH.29": "Analyze the causes that led to the outbreak of World War I and World War II.",
  "SS.9-12.WH.30": "Compare and contrast the rise of dictators including their methods of repression and persecution, specifically addressing the causes and impact of the Holocaust.",
  "SS.9-12.WH.31": "Assess the political and economic consequences and cultural developments after World War I and World War II.",
  "SS.9-12.WH.33": "Compare the experiences and perspectives of individuals affected by total war during World War I and World War II.",
  "SS.9-12.US.29": "Evaluate the multiple causes and effects of World War II.",
  "SS.9-12.US.30": "Evaluate the American response to the Holocaust.",
  "SS.9-12.US.31": "Analyze how labor and government actions during World War II influenced American economic systems, urbanization, and cultural development.",
  "SS.9-12.US.33": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions during World War II.",
  "SS.9-12.Soc.1": "Analyze the components of a sociological investigation.",
  "SS.9-12.Soc.2": "Compare and contrast the sociological perspective and how it differs from other social sciences.",
  "SS.9-12.Soc.4": "Explain the sociological theories that are the basis of sociology.",
  "SS.9-12.Soc.5": "Describe the components of culture.",
  "SS.9-12.Soc.6": "Analyze how culture influences individuals, including themselves.",
  "SS.9-12.Soc.7": "Evaluate important social institutions and how they respond to social needs.",
  "SS.9-12.Gov.1": "Analyze the origins of government with attention to the purpose(s) of government, and alternative models from other nations and groups.",
  "SS.9-12.Gov.3": "Analyze important founding and historical documents to the United States and the State of Iowa.",
  "SS.9-12.Gov.4": "Analyze the underlying principles established by the United States Constitution.",
  "SS.9-12.Gov.5": "Analyze the role of the government in maintaining order.",
  "SS.9-12.Gov.9": "Assess how the United States federal system divides powers between national and state governments.",
  "SS.9-12.Gov.12": "Critique the influence of intermediary institutions on government and policy.",
  "SS.9-12.Gov.6": "Analyze the function, duties, and authority of the legislative branch, including the process of lawmaking and the power of the purse.",
  "SS.9-12.Gov.7": "Analyze the function, duties, and authority of the executive branch, including the scope of presidential powers, executive orders, executive agreements, and the president's role in foreign and domestic policy.",
  "SS.9-12.Gov.8": "Analyze the function, duties, and authority of the judicial branch, including the power of judicial review and interpretation of laws.",
  "SS.9-12.Gov.11": "Analyze the historical, contemporary, and emerging patterns of political action and activism.",
  "SS.9-12.Gov.15": "Assess the contributions of exemplary Iowans and Americans who have played a role in promoting civic virtues and democratic principles.",
  "SS.9-12.Gov.16": "Analyze the concept of civic virtue and its importance to a well-functioning democracy.",
  "SS.9-12.Gov.17": "Analyze the rights, liberties, duties, and responsibilities of citizens of the United States and the state of Iowa.",
  "SS.9-12.Gov.13": "Analyze the electoral process and election systems in the United States, specifically Iowa election law including registration requirements, paper ballots, and absentee voting.",
  "SS.9-12.Gov.18": "Identify the function, duties, and authority of the government of the state of Iowa.",
  "SS.9-12.Gov.14": "Analyze the role of citizens in the U.S. political system, with attention to the definition of who is a citizen, the expansion of that definition over time.",
  "SS.9-12.Soc.11": "Explain the social construction of groups and their impact on the life chances of individuals.",
  "SS.9-12.Soc.12": "Explain the concept of social stratification and its influence on societal structures and individual opportunities.",
  "SS.9-12.Soc.13": "Analyze the effects of social inequality on groups and individuals.",
  "SS.9-12.Soc.15": "Evaluate how people and groups have responded to social inequality.",
  "SS.9-12.WH.34": "Map how communism and decolonization changed the global order from 1945 to 1991.",
  "SS.9-12.WH.35": "Compare and contrast the methods of control used by various forms of government during the Cold War.",
  "SS.9-12.WH.36": "Analyze the causes of decolonization within the context of the Cold War.",
  "SS.9-12.WH.37": "Explain how various groups promoted their interests and goals within the context of the Cold War.",
  "SS.9-12.Gov.19": "Identify the function, duties, and authority of the sovereign Meskwaki Nation tribal government.",
  "SS.9-12.Gov.20": "Identify the functions and organizational structures of Iowa's local governments.",
  // Added 2026-11-02 from the official Iowa standards PDF (January 2026), word for word:
  "SS.9-12.Gov.2": "Analyze the Enlightenment principles that informed the structure and principles of the United States government and its institutions.",
  "SS.9-12.Gov.10": "Analyze the basic requirements and responsibilities to serve in public office.",
  "SS.9-12.Soc.3": "Evaluate the strengths and weaknesses of the major methods of sociological research",
  "SS.9-12.Soc.8": "Assess how social institutions and cultures change and evolve.",
  "SS.9-12.Soc.9": "Describe the process of socialization across the life course.",
  "SS.9-12.Soc.10": "Explain the process of the social construction of the self.",
  "SS.9-12.Soc.14": "Explain the relationship between social institutions and inequality.",
  "SS.9-12.US.1": "Analyze change, continuity, and context of American citizenship from 1776 to 1870.",
  "SS.9-12.US.2": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions.",
  "SS.9-12.US.3": "Assess the impact of exemplary Americans who displayed civic virtues in the creation of the United States of America.",
  "SS.9-12.US.14": "Analyze how labor and government actions during the Progressive Era influenced American economic systems, urbanization, and cultural development.",
  "SS.9-12.US.15": "Assess the impact of social movements, including reactionary movements, in creating reform in the United States.",
  "SS.9-12.US.16": "Assess the goals of the Progressive Era through the changes and continuities of the period to determine the influence of reformers.",
  "SS.9-12.US.18": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues in the Progressive Era.",
  "SS.9-12.US.23": "Evaluate the impact of social changes on the development of modern American culture.",
  "SS.9-12.US.24": "Evaluate the impact of inventions and technological innovations on American society and culture.",
  "SS.9-12.US.25": "Analyze how labor and government actions during the 1920s and the Great Depression influenced American economic systems, urbanization, and cultural development.",
  "SS.9-12.US.26": "Explain the patterns of immigration and migration during the 1920s and the Great Depression and the influence on American economic, social, and political systems.",
  "SS.9-12.US.27": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions in the 1920s and the Great Depression.",
  "SS.9-12.US.28": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues in the 1920s and the Great Depression.",
  "SS.9-12.US.32": "Evaluate the impact of inventions and technological innovations on American society and culture.",
  "SS.9-12.US.34": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues in World War II.",
  "SS.9-12.US.35": "Compare and corroborate interpretations of the multiple causes and effects of the Korean War to the Vietnam War.",
  "SS.9-12.US.36": "Analyze the roots of domestic communism and anti-communism during the Cold War.",
  "SS.9-12.US.37": "Analyze the American policy of containment as a response to the threat of Communism during the Cold War.",
  "SS.9-12.US.38": "Evaluate the impact of inventions and technological innovations on American society and culture.",
  "SS.9-12.US.39": "Analyze how labor and government actions during the Cold War influenced American economic systems, urbanization, and cultural development.",
  "SS.9-12.US.40": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions during the Cold War Era.",
  "SS.9-12.US.41": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues during the Cold War.",
  "SS.9-12.US.42": "Assess the impact of social movements, including reactionary movements, in creating reform in the United States.",
  "SS.9-12.US.43": "Analyze how government actions impact American opinion of the U.S. political system.",
  "SS.9-12.US.44": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions during the Civil Right Era.",
  "SS.9-12.US.45": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues.",
  "SS.9-12.US.46": "Assess the impact of social movements, including reactionary movements, in creating reform in the United States.",
  "SS.9-12.US.47": "Explain how American policies towards globalization impacted various economic growth, labor markets, the environment, and income distribution.",
  "SS.9-12.US.48": "Evaluate the Rise of Conservatism's influence on American foreign policy, including its role in ending the Cold War, promoting military intervention, and shaping international relations.",
  "SS.9-12.US.49": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions from the late 60s through 1990.",
  "SS.9-12.US.50": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues.",
  "SS.9-12.US.51": "Assess the impact of social movements, including reactionary movements, in creating reform in the United States.",
  "SS.9-12.US.52": "Evaluate American foreign policy after the Cold War.",
  "SS.9-12.US.53": "Assess government responses to domestic challenges.",
  "SS.9-12.US.54": "Explain how American policies towards globalization impacted various economic growth, labor markets, the environment, and income distribution.",
  "SS.9-12.US.55": "Analyze diverse ideologies through primary and secondary sources, noting the impact on social, economic, and political institutions from 1990 to the present.",
  "SS.9-12.US.56": "Assess the impact of exemplary Americans and Iowans who displayed civic virtues.",
  "SS.9-12.WH.1": "Compare and contrast the causes and effects of two or more Early Modern trade systems from 1450 to 1750.",
  "SS.9-12.WH.3": "Analyze the interactions between Europeans and peoples of other regions around the world, considering multiple perspectives from 1450 - 1750.",
  "SS.9-12.WH.4": "Interpret growing global connections from 1450- 1750 through analysis of primary sources.",
  "SS.9-12.WH.26": "Analyze how industrialization and imperialism influenced the movement of people around the world between 1800 and 1914.",
  "SS.9-12.WH.28": "Explain how 19th-century political, social, and economic changes influenced the conceptual development of modernity.",
  "SS.9-12.WH.32": "Analyze how new technology contributed to the major turning points in World War I and World War II.",
  "SS.9-12.WH.38": "Analyze the impact of mass atrocities committed during the Cold War.",
  "SS.9-12.WH.39": "Evaluate the effects of globalization since the 1990s.",
  "SS.9-12.WH.40": "Compare and contrast how different regions have adapted and adopted popular culture since the 1990s.",
  "SS.9-12.WH.41": "Explain how global institutions have influenced political and economic relationships since the 1900s.",
  "SS.9-12.WH.42": "Explain various responses to increasing globalization since the 1990s",
  "SS.9-12.WH.43": "Analyze the development of terrorist organizations and the efforts to combat them."
};

// Works out the class for any id, even one not listed above.
window.classCourseFor = function (id) {
  id = String(id || "");
  const known = window.CLASS_ASSIGNMENTS[id];
  if (known) return known.course;
  if (id.startsWith("sociology-") || id.startsWith("soc-")) return "sociology";
  if (id.startsWith("civics-")) return "civics";
  if (id.startsWith("gov-")) return "government";
  if (id.startsWith("ush-") || id.startsWith("us-history-") || id.startsWith("wwii-graphic-reading")) return "us-history";
  return "world-history";
};

// ---- 2/3 rule for old missing work (Fynn, 2026-11-29) ----
// Students need 2/3 of a unit's work done to take its test. Once the class has moved past a unit (the day after its
// green-sheet test date), a student who finished at least 2/3 of that unit's ONLINE work gets their M's in that unit
// forgiven: gone from their page, and a gray "Forgiven" box on the teacher dashboard (the M itself is kept, not deleted).
// Counts: online work that turns in, not tests, slides, paper, alternates, or work the student is exempt from.
// A "pick one" group counts once. Done = turned in, hand-graded, completed in class, or picked the other reading.
// Only units with a green-sheet date (not Part 1, not Civics). Both dashboards call this, so they always agree.
window.CLASS_FORGIVE_SHARE = 2 / 3;
// Fynn 12-01: "un-forgive" ONE student for one unit. Saved privately in Teacher Tools as an M mark on the pretend activity
// "keepm-u<unit>" (no names in this public file). With it, that student's M's in that unit stay missing on both dashboards.
window.classKeepMId = function (unit) { return "keepm-u" + (+unit); };
// ---- Review focus (Fynn, 2026-12-02) ----
// For ONE student: their page shows only a past unit's review + their missing work in the class's current unit
// (no other old missing work, no next-class work). Once every review activity below is turned in (or hand-graded),
// their page goes back to normal and their other M's in that review's unit are forgiven (gray box, M kept).
// Saved privately in Teacher Tools as an M mark on the pretend activity "focus-u<unit>" (no names in this public file).
window.CLASS_UNIT_REVIEW = {
  "world-history": { 1: ["wh-u1-d12-showdown", "wh-u1-d13-showdown"] },   // Unit Showdown, both halves
  "us-history": { 3: ["ush-u3-catchup", "ush-u4-catchup"] }   // Fynn 12-10: Cold War + Civil Rights catch-ups for one student (use "Review ONLY")
};
// Custom "Your plan" line for Review ONLY (otherwise it says "Finish the Unit N review").
window.CLASS_UNIT_REVIEW_PLAN = {
  "us-history": { 3: "Finish your Cold War catch-up, then your Civil Rights catch-up. That's all you need to do right now." }
};
window.classFocusId = function (unit) { return "focus-u" + (+unit); };
// Fynn 12-03: "Review ONLY" version — the page shows just the review (no current-unit missing work, no test lines).
// Saved the same way, as an M mark on the pretend activity "focusonly-u<unit>".
window.classFocusOnlyId = function (unit) { return "focusonly-u" + (+unit); };
// hasMark(id): the student has an M on that pretend id. isDone(id): turned in / hand-graded.
// Returns null, or { unit, review: [ids], on: still working on the review, done: review finished, only: review-only mode }.
window.classFocus = function (course, hasMark, isDone) {
  const R = (window.CLASS_UNIT_REVIEW || {})[course] || {};
  for (const u of Object.keys(R)) {
    const only = hasMark(window.classFocusOnlyId(u));
    if (!only && !hasMark(window.classFocusId(u))) continue;
    const done = R[u].every(isDone);
    return { unit: +u, review: R[u].slice(), on: !done, done, only };
  }
  return null;
};
window.classUnitPast = function (course, unit, today) {
  const c = ((window.CLASS_CALENDAR || {})[course] || {})[unit];
  return !!(c && c.summative && today > c.summative);
};
window.classUnitCounted = function (course, unit) {
  const out = [], picks = {};
  Object.entries(window.CLASS_ASSIGNMENTS).forEach(([id, a]) => {
    if (a.course !== course || a.part === 1 || +a.unit !== +unit || !a.path || a.turnIn === false || /^https?:/.test(a.path)) return;
    if (a.alt || a.paper || a.teacherOnly || a.catchup || a.video || /-presentation$|-key$/.test(id) || /\(Slides\)/.test(a.title || "")) return;
    if (/summative/i.test(a.title || "") && !/review/i.test(a.title || "")) return;
    if (a.pick) { if (!picks[a.pick]) out.push(picks[a.pick] = [id]); else picks[a.pick].push(id); }
    else out.push([id]);
  });
  return out;   // each entry = ids that count as one piece of work
};
// isDone(id) / isExempt(id) come from the page asking. Returns { done, total, ok }.
window.classUnitForgive = function (course, unit, today, isDone, isExempt) {
  if (!window.classUnitPast(course, unit, today)) return { done: 0, total: 0, ok: false };
  const work = window.classUnitCounted(course, unit).filter(g => !g.every(id => isExempt(id) && !isDone(id)));
  const done = work.filter(g => g.some(id => isDone(id))).length;
  return { done, total: work.length, ok: work.length > 0 && done >= work.length * window.CLASS_FORGIVE_SHARE - 1e-9 };
};

// ---- Which lesson was the class's LAST class day? (Fynn, 11-05) ----
// The feedback card only shows feedback on work from the class day before today, and only work the student
// turned in. Same day-counting rules as the student home page (index.html: unitPlan / dayOnDate):
// core classes meet Mon–Thu, skipping CLASS_NO_SCHOOL; Civics meets Fridays (no green-sheet dates).
(function () {
  const iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const off = d => (window.CLASS_NO_SCHOOL || []).some(([a, z]) => { const i = iso(d); return i >= a && i <= z; });
  const isClass = (course, d) => !off(d) && (course === "civics" ? d.getDay() === 5 : d.getDay() >= 1 && d.getDay() <= 4);
  const between = (a, b) => { let n = 0; const d = new Date(a + "T12:00:00"), end = new Date(b + "T12:00:00"); while (d < end) { d.setDate(d.getDate() + 1); if (isClass("", d)) n++; } return n; };
  const step = (s, n) => { const d = new Date(s + "T12:00:00"), dir = n < 0 ? -1 : 1; for (let k = Math.abs(n); k > 0;) { d.setDate(d.getDate() + dir); if (isClass("", d)) k--; } return iso(d); };
  function plan(course, u) {
    const cal = (window.CLASS_CALENDAR || {})[course], c = cal && cal[u];
    if (!c || !c.summative) return null;
    const pin = (window.CLASS_TODAY || {})[course];
    if (pin && pin.unit === u) return { from: pin.date, fromDay: pin.day, days: c.days, test: c.summative };
    const prev = cal[u - 1];
    return prev && prev.summative ? { from: step(prev.summative, 1), fromDay: 1, days: c.days, test: c.summative } : null;
  }
  // The class day before today (a date), e.g. Thursday when it's Monday.
  window.classLastClassDay = function (course, today) {
    const d = new Date((today || iso(new Date())) + "T12:00:00");
    for (let i = 0; i < 60; i++) { d.setDate(d.getDate() - 1); if (isClass(course, d)) return iso(d); }
    return "";
  };
  // { unit, day } of the lesson a class had on that date (Part 2 units on the green sheet), or null.
  window.classLessonOn = function (course, date) {
    const cal = (window.CLASS_CALENDAR || {})[course];
    if (!cal || !date) return null;
    for (const u of Object.keys(cal).map(Number).sort((a, b) => a - b)) {
      const p = plan(course, u);
      if (!p || date > p.test) continue;
      const first = p.fromDay > 1 ? step(p.from, -(p.fromDay - 1)) : p.from;
      if (date < first) return null;
      const day = date >= p.test ? p.days : date <= p.from ? Math.max(1, p.fromDay - between(date, p.from)) : Math.min(p.days - 1, p.fromDay + between(p.from, date));
      return { unit: u, day };
    }
    return null;
  };
  // True when this activity was part of the class's lesson on its last class day.
  // Civics has no dated calendar, so there it's work turned in on the last Friday (atMs = when it was turned in).
  window.classFromLastClassDay = function (id, atMs, today) {
    const a = (window.CLASS_ASSIGNMENTS || {})[id];
    if (!a) return false;
    const last = window.classLastClassDay(a.course, today);
    if (!last) return false;
    if (a.course === "civics") return !!atMs && iso(new Date(atMs)) === last;
    if (a.part === 1 || !a.day) return false;
    const l = window.classLessonOn(a.course, last);
    if (!l || l.unit !== a.unit) return false;
    const m = String(a.title || "").match(/^Days (\d+)[–-](\d+)/);   // "Days 1–3 · ..." covers each of those days
    return m ? +m[1] <= l.day && l.day <= +m[2] : a.day === l.day;
  };
})();
