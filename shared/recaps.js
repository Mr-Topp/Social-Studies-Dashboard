// One plain sentence per lesson day: what happened in class that day.
// The student home page shows it under anything a student missed, so kids coming back
// from absences know what the class covered. Add a line when you add a lesson day.
// Format: course -> unit -> day -> sentence.
window.CLASS_RECAPS = {
  "us-history": { 1: {
    1: "The 1920s: cars, radios, and movies changed everyday life, and new music and freedoms for women spread fast.",
    2: "Business boomed, then the 1929 stock market crash started the Great Depression, when millions lost jobs and savings.",
    3: "How President Hoover and President Franklin Roosevelt's New Deal tried to fix the Depression, and how it hit Iowa farm families.",
    4: "Started the movie Cinderella Man, about a boxer whose family struggled to survive the Great Depression.",
    5: "Finished Cinderella Man and connected his family's struggles to real life in the Depression."
  } },
  "world-history": { 1: {
    1: "Why European countries raced to grab almost all of Africa in the late 1800s, drawing borders without asking Africans.",
    2: "French-ruled Vietnam: a plan to pay people for killing rats backfired when people started raising rats for the money.",
    3: "How Japan built up its own empire, and how the U.S. took over Pacific islands like Hawaii and the Philippines.",
    4: "How alliances between countries turned one assassination in 1914 into World War I.",
    5: "How World War I ended, and why the peace treaty that punished Germany made peace hard to keep.",
    6: "After World War I, countries were broke and angry, and some people turned to dictators who promised to make them strong.",
    7: "Through the graphic novel Maus, how Nazi Germany took away Jewish people's rights step by step.",
    8: "The choices leaders made as Germany grabbed land before World War II, and the warning signs people could have acted on.",
    9: "Through Maus II, what happened at Auschwitz and why we remember the Holocaust.",
    10: "The big turning points that helped the Allies win World War II.",
    11: "After World War II: punish the countries that lost, or help them rebuild, and why the world chose to rebuild.",
    12: "Unit Showdown review, Part 1: practiced test Parts 1–4 (why Europe took Africa, how empires ruled, resist or adapt, and the causes of both world wars).",
    13: "Unit Showdown review, Part 2: practiced test Parts 5–8 (dictators and the Holocaust, changes after the wars, technology, and people in total war)."
  } },
  "sociology": { 1: {
    1: "What sociology is: the study of how groups and society shape what people do.",
    2: "The sociological imagination: seeing how a personal problem can be part of a bigger pattern in society.",
    3: "The founders of sociology, and why people follow society's unwritten rules.",
    4: "The three big sociology theories, and how one problem can be explained three different ways.",
    5: "How sociologists use evidence to test a hot take instead of just arguing opinions.",
    6: "How sociologists study people: surveys, interviews, watching people, and experiments.",
    7: "Research ethics: why researchers need permission and can't harm or lie to the people they study.",
    8: "The Truman Show: spotting Unit 1 ideas in the movie.",
    9: "Unit 1 review: Escape from Seahaven."
  } },
  "government": { 1: {
    1: "Why people create governments: to keep order, protect people, and provide things everyone needs.",
    2: "The social contract (giving up some freedom for protection), power coming from the people, and rule of law (nobody is above the law).",
    3: "Different types of government, like democracy, monarchy, and dictatorship, and who holds the power in each.",
    4: "Where American government's ideas came from, like the Magna Carta and Enlightenment thinkers.",
    5: "The Articles of Confederation, the first U.S. government, and why it was too weak to work.",
    6: "The Constitutional Convention: the big compromises the states made and the fight to approve the Constitution.",
    7: "How the Constitution is set up: three branches of government and checks and balances.",
    8: "The Bill of Rights: the first 10 amendments, which protect rights like free speech.",
    9: "Federalism: how power is split between the national government, Iowa, and local governments."
  } }
};

// Fynn 11-06: on a day with a reading and a game, the reading always comes first (teacher dashboard + student page).
// Both pages list same-day work in this list's order, so readings move to the front of it here.
(function () {
  const R = window.CLASS_ASSIGNMENTS; if (!R) return;
  const all = Object.keys(R).map(id => [id, R[id], /\(Reading/i.test((R[id] && R[id].title) || "")]);
  all.forEach(([id]) => { delete R[id]; });
  all.filter(x => x[2]).concat(all.filter(x => !x[2])).forEach(([id, a]) => { R[id] = a; });
})();

// Fynn 11-06: Civics (Fridays) had no "where the class is" pin, so the student page fell back to Friday 1 and hid
// Fridays 2–7. Fri Nov 6 = Friday 2. Moves up one Friday each school Friday after that (skips no-school Fridays).
// To re-pin: change CIVICS_PIN. Only the student home page loads this file.
(function () {
  const CIVICS_PIN = { unit: 2, date: "2026-11-06" };
  const off = window.CLASS_NO_SCHOOL || [], iso = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const noSchool = d => { const i = iso(d); return off.some(([a, z]) => i >= a && i <= z); };
  // The coming school Friday (today if it's Friday), so Mon–Thu already show the next Friday's work.
  const t = new Date(), now = new Date(t.getFullYear(), t.getMonth(), t.getDate(), 12);
  while (now.getDay() !== 5 || noSchool(now)) now.setDate(now.getDate() + 1);
  const d = new Date(CIVICS_PIN.date + "T12:00:00"); let u = CIVICS_PIN.unit;
  for (d.setDate(d.getDate() + 7); d <= now; d.setDate(d.getDate() + 7)) { if (!noSchool(d)) u++; }
  window.CLASS_TODAY = window.CLASS_TODAY || {};
  // Fynn 12-18: never move past the last Friday (the Iowa Civics Exam, Friday 6). It used to cap at 7, but Friday 7 was
  // deleted 12-04, so on Fri 12/18 the page fell back to Friday 5 and the exam link disappeared. Now it stays on the exam.
  const lastU = Math.max(...Object.keys((window.CLASS_UNITS || {}).civics || { 6: 1 }).map(Number));
  window.CLASS_TODAY.civics = { unit: Math.min(u, lastU), date: CIVICS_PIN.date };
  // Fynn 11-06: Fridays 2–6 are real to-do work again (they were marked done for everyone in CLASS_CLEARED).
  const clr = (window.CLASS_CLEARED || {}).civics;
  if (clr && clr.ids) clr.ids = clr.ids.filter(id => /^civics-test-s1-/.test(id));
})();

// Civics learning goals for the student home page, one set per Friday (Fynn 11-06). From his "SF 369 High School
// Civics Test Scale" doc, matched to his real Fridays by topic. g3 = that scale's Level 3 (Proficient) line.
// Friday 5 targets were drafted in his scale's style (the doc has no later-history Friday) for Fynn to review.
window.CIVICS_TARGETS = {
  "1": { t: ["I can explain the purpose of government and the Constitution.",
             "I can identify important founding documents and democratic principles.",
             "I can analyze how the Constitution limits government power."],
         g3: "I can analyze important concepts about American government, citizenship, and history." },
  "2": { t: ["I can explain the structure and powers of Congress.",
             "I can explain the powers of the president and executive branch.",
             "I can identify the role of the Supreme Court and federal courts.",
             "I can analyze how checks and balances limit government power."],
         g3: "I can analyze how constitutional principles and government systems affect citizens and society." },
  "3": { t: ["I can explain rights protected by the Constitution and Bill of Rights.",
             "I can identify the responsibilities of United States citizens.",
             "I can analyze why civic participation is important in a democracy."],
         g3: "I can analyze how constitutional principles and government systems affect citizens and society." },
  "4": { t: ["I can explain important events from early American history.",
             "I can identify major historical figures and their contributions.",
             "I can analyze how historical events shaped the United States government."],
         g3: "I can analyze important concepts about American government, citizenship, and history." },
  "5": { t: ["I can explain important events from the Civil War to today, like the end of slavery, the World Wars, and September 11.",
             "I can identify major historical figures, like Abraham Lincoln, Susan B. Anthony, and Martin Luther King Jr., and their contributions.",
             "I can analyze how wars and movements like civil rights changed the United States."],
         g3: "I can analyze important concepts about American government, citizenship, and history." },
  // Fynn 12-04 moved the exam up to Friday 6 (old Friday 6, Symbols & Holidays, was deleted), so Friday 6 gets the exam goals (12-11).
  "6": { test: 1, t: [],   // no "I can" list: on a test day it would show as "First, a short lesson"
         g3: "I can analyze civics questions and identify correct answers using evidence and reasoning." },
  "7": { test: 1, t: ["I can apply civics knowledge independently during the assessment.",
             "I can demonstrate understanding of government, history, and citizenship concepts."],
         g3: "I can analyze civics questions and identify correct answers using evidence and reasoning." }
};
