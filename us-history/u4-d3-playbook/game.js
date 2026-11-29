// =====================================================================
//  BORROWED PLAYBOOK: WHO ELSE FOUGHT?  (U.S. History Unit 4 · Day 3)
//  Replaces "Build the Exhibit" (../u4-d3-who-else/, files kept). Fynn chose this concept 11-17.
//  Days 1–2 = the Black civil rights movement's playbook (boycott, sit-in, march, lawsuit,
//  push lawmakers). Today five movements borrowed it. For each one: a real photo → call the
//  play (the playbook cards ARE the answer buttons) → judge whether it worked.
//  Two NEW plays get added as students go: Walkout (Chicano students, 1968) and Occupation
//  (Alcatraz, 1969). STOP ERA stamps "Push lawmakers" too: the other side used the playbook
//  (reactionary movement, US.42). Every case shows who pushed back.
//  8 checks + 1 written answer. ~25 minutes. No scores shown to students; first-try data goes
//  to the teacher dashboard only. Matches the Day 3 slides and both Unit 4 test forms
//  (Form A #3, #4, #13 · Form B #2, #4, #13 · matching: Chávez, Huerta).
// =====================================================================
(function () {
  "use strict";
  const KEY = "ush-u4-d3-playbook-v1";
  const ASSIGNMENT_ID = "ush-u4-d3-playbook";
  const TITLE = "U.S. History · Unit 4 · Day 3 · Borrowed Playbook: Who Else Fought?";
  const STANDARD = "SS.9-12.US.42, SS.9-12.US.44";
  const OLD_API = "https://fynn-class-assignment-submissions-20261024.neotboy.chatgpt.site/api/submit";
  const LOCK = 5;   // seconds locked after a wrong answer

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const isTest = () => { try { return !!(window.classIsTestT && window.classIsTestT()); } catch (e) { return false; } };

  // ---------------- The playbook ----------------
  // The first five are from Days 1–2. The two "isNew" cards unlock when a movement invents them.
  const PLAYS = [
    { id: "boycott", icon: "🛒", name: "Boycott", def: "Refuse to buy or ride", from: "Montgomery, 1955" },
    { id: "sitin", icon: "🪑", name: "Sit-in", def: "Refuse to leave a place", from: "Greensboro, 1960" },
    { id: "march", icon: "🚶🏾", name: "March", def: "Crowd the streets together", from: "Selma, 1965" },
    { id: "court", icon: "⚖️", name: "Lawsuit", def: "Take it to court", from: "Brown v. Board, 1954" },
    { id: "law", icon: "🏛️", name: "Push lawmakers", def: "Pressure them to pass a law", from: "Civil Rights Act, 1964" },
    { id: "walkout", icon: "🎒", name: "Walkout", def: "Leave class together", from: "East L.A., 1968", isNew: true, opens: "w1" },
    { id: "occupy", icon: "🏝️", name: "Occupation", def: "Take land and claim it", from: "Alcatraz, 1969", isNew: true, opens: "p2" }
  ];
  const P = id => PLAYS.find(p => p.id === id);

  // ---------------- Movements ----------------
  const MOVES = [
    { id: "farm", icon: "🍇", name: "Farmworkers" },
    { id: "chicano", icon: "🎒", name: "Chicano students" },
    { id: "red", icon: "🪶", name: "Red Power" },
    { id: "women", icon: "♀️", name: "Women's movement" },
    { id: "dis", icon: "♿", name: "Disability rights" }
  ];

  // ---------------- Photos (real, archival) ----------------
  // Every photo lives in img/ on our own site (school filters often block Wikimedia).
  // If one ever fails, a text description shows so the question still works.
  const PH = {
    pickets: { src: "img/grape-pickets-1965.jpg", alt: "Picketers outside a grocery store holding signs that say DON'T BUY DELANO GRAPES and SUPPORT STRIKING FARM WORKERS. A man in a suit points in front.",
      credit: "Encino, California, December 1965. Los Angeles Times Photographic Archive, UCLA Library (CC BY 4.0)" },
    contract: { src: "img/grape-contract-1970.jpg", alt: "César Chávez, seated at a table of microphones, shakes hands with a grower. Priests and workers stand behind them under a LA HUELGA poster.",
      credit: "Delano, California, July 1970. Photo: John Malmin. Los Angeles Times Photographic Archive, UCLA Library (CC BY 4.0)" },
    walkout: { src: "img/walkout-belmont-1968.jpg", alt: "Two police officers stand behind two women at the Belmont High School walkout. Both women have their hands behind their backs. Police cars are parked nearby.",
      credit: "Police officers stand behind two women at the Belmont High School walkout, Los Angeles, 1968. Right: Ruth Robinson, co-editor of the newspaper La Raza. Los Angeles Herald Examiner Collection, Los Angeles Public Library (public domain)" },
    alcatraz: { src: "img/alcatraz-sign.jpg", alt: "The old UNITED STATES PENITENTIARY sign at the Alcatraz Island dock. Around it, activists painted INDIANS WELCOME and INDIAN LAND in red.",
      credit: "Alcatraz dock sign, photographed in 2006. The red paint is from the 1969–71 occupation. Photo: Tewy (CC BY 2.5), Wikimedia Commons" },
    march: { src: "img/womens-march-1970.jpg", alt: "A crowd of women marches down a street in Washington, D.C., carrying banners that say WOMEN DEMAND EQUALITY and GWU WOMEN'S LIBERATION.",
      credit: "Women's Strike for Equality, Washington, D.C., August 26, 1970. Photo: Warren K. Leffler, Library of Congress (public domain)" },
    stopera: { src: "img/stop-era-1977.jpg", alt: "Phyllis Schlafly, wearing a STOP ERA badge, stands with other women protesting the Equal Rights Amendment in front of the White House.",
      credit: "Phyllis Schlafly (center) at a STOP ERA protest, White House, February 4, 1977. Photo: Warren K. Leffler, Library of Congress (public domain)" },
    heumann: { src: "img/heumann-2014.jpg", alt: "Judith Heumann, smiling, in a red jacket, photographed in 2014.",
      credit: "Judith Heumann, a leader of the 1977 protest, in 2014. U.S. Department of State photo (public domain)" },
    ada: { src: "img/ada-signing-1990.jpg", alt: "President George H. W. Bush signs the Americans with Disabilities Act at a table on the White House lawn. Two disability rights leaders in wheelchairs, Evan Kemp and Justin Dart, sit beside him.",
      credit: "What came next: the Americans with Disabilities Act is signed, White House, July 26, 1990. White House Photograph Office, National Archives (public domain)" }
  };

  // ---------------- Steps ----------------
  // play:   the playbook cards are the answer. ans = right card. miss[cardId] = feedback.
  // result: 4 choices, options[0] is right; miss[i] explains options[i+1].
  // push:   who pushed back (shown on the step and on the final scorecard).
  const STEPS = [
    // ===== 🍇 Farmworkers =====
    { id: "p1", type: "play", m: 0, std: "US.44", ans: "boycott", photo: "pickets", short: "Grape strike: borrowed the boycott",
      tag: "Case 1 · Farmworkers · 1965",
      lines: ["<b>Delano, California.</b> Filipino grape pickers led by <b>Larry Itliong</b> go on <b>strike</b>. <b>César Chávez</b> and <b>Dolores Huerta</b> bring in Mexican American workers. Together they build the <b>United Farm Workers</b>.",
              "These picketers are at a grocery store in Los Angeles, far from the fields. Read their signs."],
      ask: "Which play are they running?",
      miss: { sitin: "They're outside the store, not sitting inside it. Read the signs.",
              march: "They're standing at one store, not crowding the streets. Read the signs.",
              court: "No court here. The signs talk to shoppers.",
              law: "No lawmakers here. The signs talk to shoppers.",
              walkout: "Nobody is leaving a class. The signs talk to shoppers.",
              occupy: "They aren't claiming any land. Read the signs." },
      reveal: "<b>Boycott</b>, just like Montgomery: hit them in the wallet.",
      words: [["Strike", "workers refuse to work until things change"], ["Picket", "standing outside a place with protest signs"]] },

    { id: "r1", type: "result", m: 0, std: "US.42", photo: "contract", short: "Growers signed (1970): lost sales from the boycott",
      tag: "Case 1 · Did it work?",
      push: "Growers hired other workers to pick the grapes.",
      lines: ["The boycott spread. <b>Millions</b> of Americans stopped buying grapes.",
              "<b>July 1970:</b> Chávez (seated) shakes hands with a grower. That day, <b>26 growers</b> sign <b>union contracts</b> that raise pay."],
      ask: "The play worked. Why did the growers finally sign?",
      options: ["Their grapes weren't selling, so they lost money.",
                "A court ordered them to sign or close down.",
                "Congress passed a law that forced them to.",
                "Their machines broke, so they needed pickers."],
      miss: ["No court in this story. What did millions of shoppers do?",
             "No new law in this story. What did millions of shoppers do?",
             "Nothing here about machines. What did millions of shoppers do?"],
      reveal: "It took <b>five years</b>, but the boycott won. Chávez had studied Dr. King's nonviolence.",
      words: [["Union", "a group of workers who bargain together"], ["Union contract", "a written deal on pay and working conditions"]] },

    // ===== 🎒 Chicano students =====
    { id: "w1", type: "result", m: 1, std: "US.44", photo: "walkout", short: "1968 walkouts: protested schools punishing their language and culture",
      tag: "Case 2 · Chicano students · 1968",
      push: "Police arrested 13 organizers. (The charges were later dropped.)",
      lines: ["<b>March 1968, East Los Angeles.</b> Thousands of Mexican American students walk out of class at five high schools.",
              "<span class=\"list\">🤐 Students got punished for speaking Spanish.<br>👩‍🏫 Very few teachers were Mexican American.<br>🧹 Counselors pushed them toward low-pay jobs, not college.</span>"],
      ask: "What were the students protesting?",
      options: ["Schools punishing their language and culture.",
                "Schools teaching too many classes in Spanish.",
                "Schools cutting their sports teams and clubs.",
                "Schools adding a hard test to graduate."],
      miss: ["Reread the list. They were punished FOR speaking Spanish.",
             "Nothing on the list is about sports. Reread it.",
             "Nothing on the list is about a test. Reread it."],
      reveal: "A brand-new play: the <b>Walkout</b>. It's in your playbook now. School changes came slowly, but it launched the <b>Chicano Movement</b> in schools: civil rights included language and culture.",
      words: [["Chicano", "a name Mexican American activists used with pride"], ["Walkout", "leaving class or work together to protest"]] },

    // ===== 🪶 Red Power =====
    { id: "p2", type: "play", m: 2, std: "US.44", ans: "sitin", photo: "alcatraz", short: "Alcatraz: a sit-in that became an occupation",
      tag: "Case 3 · Red Power · 1969",
      lines: ["<b>Nov. 1969:</b> Dozens of Native students and activists, calling themselves <b>Indians of All Tribes</b>, land on <b>Alcatraz</b>, an empty prison island. They set up camp and live there.",
              "Their message: the U.S. broke its <b>treaties</b>. Tribes are <b>nations</b>."],
      ask: "Which Days 1–2 play is this closest to?",
      miss: { boycott: "A boycott means not buying. They moved onto the island.",
              march: "A march moves through a place. They landed and stayed put.",
              court: "No court. They went to the island themselves.",
              law: "They weren't meeting lawmakers. They went to the island.",
              walkout: "A walkout means leaving. They did the opposite.",
              occupy: "That card is still locked. Which Days 1–2 play is closest?" },
      reveal: "A <b>sit-in</b>, supersized: they stayed <b>19 months</b> and claimed the island as Native land. New play unlocked: <b>Occupation</b>.",
      words: [["Treaty", "an official agreement between nations"], ["Occupation", "taking over a place and claiming it"]] },

    { id: "r2", type: "result", m: 2, std: "US.42", photo: "alcatraz", short: "Alcatraz: lost the island, won more tribal control (1975 law)",
      tag: "Case 3 · Did it work?",
      push: "June 1971: U.S. marshals removed the last 15 people.",
      lines: ["The island stays in U.S. hands.",
              "<b>1970:</b> President Nixon calls to end <b>termination</b>, the plan to stop treating tribes as nations.",
              "<b>1975:</b> Congress lets tribes run their own schools and programs. Many historians say Alcatraz helped push these changes."],
      ask: "What's the fairest scorecard for Alcatraz?",
      options: ["Lost the island, but won more tribal control.",
                "Won the island, and it became tribal land.",
                "Lost the island, and nothing changed for tribes.",
                "Won the island, but tribes lost their treaties."],
      miss: ["Reread the Pushback line. Who left the island?",
             "Reread 1970 and 1975. Did anything change?",
             "Reread the Pushback line. Did they keep the island?"],
      reveal: "Red Power's goal was different: tribes are <b>nations</b>, so they fought for <b>sovereignty</b>, a nation's right to govern itself. A play can lose the battle and still move the country.",
      words: [["Termination", "U.S. plan to stop treating tribes as nations"], ["Sovereignty", "a nation's right to govern itself"]] },

    // ===== ♀️ Women's movement =====
    { id: "t9", type: "result", m: 3, std: "US.42", photo: "march", short: "Title IX: schools could lose federal money",
      tag: "Case 4 · Women's movement · 1970–1972",
      lines: ["<b>Aug. 26, 1970:</b> <b>NOW</b> (Betty Friedan's group) calls a <b>Women's Strike for Equality</b>. Crowds fill streets across the U.S. Then women's groups press Congress.",
              "<b>1972: Title IX.</b> Schools that get <b>federal money</b> can't treat students unfairly because of sex.",
              "<span class=\"sport\">Girls in high school sports: <b>295,000</b> (1972) → <b>3 million+</b> (today)</span>"],
      ask: "Why did schools add girls' teams?",
      options: ["They could lose their government funding.",
                "The ERA made girls' teams the law.",
                "A court told every school to add teams.",
                "Students walked out until they got teams."],
      miss: ["The ERA never became part of the Constitution. Reread the Title IX line.",
             "No court case here. Reread the Title IX line.",
             "No walkout here. Reread the Title IX line."],
      reveal: "Two plays at once: a <b>march</b>, then <b>push lawmakers</b>. Both get stamped. Title IX worked.",
      words: [["NOW", "National Organization for Women, started 1966"], ["Federal money", "money from the U.S. government"], ["Discrimination", "treating people unfairly because of who they are"]] },

    { id: "era", type: "result", m: 3, std: "US.42", photo: "stopera", short: "ERA fell short: STOP ERA turned states (reactionary movement)",
      tag: "Case 4 · The ERA fight · 1972–1982",
      lines: ["<b>1972:</b> Congress passes the <b>ERA</b> (Equal Rights Amendment). Now <b>38 states</b> must <b>ratify</b> it. Iowa says yes within days.",
              "Phyllis Schlafly (in the photo) starts <b>STOP ERA</b>. Her side warns women could be drafted and homemakers could lose legal protections. Many women agree. They press state lawmakers to vote no.",
              "<b>1982 deadline:</b> <span class=\"tally\"><span class=\"tbar\"><span style=\"width:92%\"></span></span><b>35 of 38</b> states</span>"],
      ask: "Why did the ERA fall short?",
      options: ["Opponents organized and turned states against it.",
                "Congress voted it down before states could vote.",
                "The Supreme Court ruled it broke the Constitution.",
                "Women's groups stopped pushing for it after 1972."],
      miss: ["Reread 1972. Congress passed it. Who had to say yes next?",
             "No court case here. Look at the state count.",
             "Women's groups kept pushing. Who pushed back? Look at the photo."],
      reveal: "<b>Reactionary movement</b>: a movement that fights a change. STOP ERA ran the <b>push lawmakers</b> play too, aimed the other way. 🛑 Stamped.",
      words: [["Amendment", "a change to the Constitution"], ["Ratify", "approve; 38 of 50 states had to say yes"], ["Draft", "the government making people join the military"], ["Homemaker", "a wife or mom who works at home, not at a paid job"]] },

    // ===== ♿ Disability rights =====
    { id: "p5", type: "play", m: 4, std: "US.44", ans: "sitin", photo: "heumann", photoAfter: "ada", short: "1977 disability protest: borrowed the sit-in",
      tag: "Case 5 · Disability rights · 1977",
      lines: ["A 1973 law, <b>Section 504</b>, protected people with disabilities. But the government never made anyone follow it.",
              "<b>April 1977:</b> <b>Judith Heumann</b> and 100+ people with disabilities go into a federal office in San Francisco. At closing time, they don't go home. They sleep on the floor for <b>almost a month</b>. The <b>Black Panthers</b> bring hot meals."],
      ask: "Which Days 1–2 play did they borrow?",
      miss: { boycott: "Nobody is refusing to buy anything. Where did they sleep?",
              march: "They didn't move through the streets. Where did they sleep?",
              court: "No court here. Where did they sleep?",
              law: "Close, but they didn't go to Congress. Where did they sleep?",
              walkout: "A walkout means leaving. They did the opposite.",
              occupy: "Alcatraz claimed the island as Native land. They didn't claim the building. Which Days 1–2 play fits?" },
      reveal: "<b>Sit-in</b>, like Greensboro. It worked: the 504 rules got signed. New photo: the <b>Americans with Disabilities Act</b> (1990) later banned disability discrimination nationwide.",
      push: "Officials cut the building's phone lines.",
      words: [["Discrimination", "treating people unfairly because of who they are"], ["Section 504", "1973 law: groups that get federal money can't shut out people with disabilities"]] },

    { id: "write", type: "write", m: 4, short: "Scorecard + write + turn in", tag: "Last step · Your verdict" }
  ];
  const TOTAL = STEPS.length;
  const CHECKS = STEPS.filter(s => s.type === "play" || s.type === "result");

  // Final scorecard rows (one per movement). Shown on the last step.
  // The student gives each movement a verdict (worked / partly / fell short). Not graded: it's their
  // judgment call, sent to the teacher with the writing.
  const SCORE = [
    { id: "farm", icon: "🍇", name: "Farmworkers", play: "🛒 Boycott", push: "Growers hired other pickers", res: "Union contracts, 1970" },
    { id: "chicano", icon: "🎒", name: "Chicano students", play: "🎒 Walkout (new)", push: "13 organizers arrested", res: "Slow school change; a movement began" },
    { id: "red", icon: "🪶", name: "Red Power", play: "🪑 Sit-in → 🏝️ Occupation", push: "Marshals removed them", res: "Lost the island; 1975 law" },
    { id: "women", icon: "♀️", name: "Women's movement", play: "🚶🏾 March + 🏛️ Push lawmakers", push: "STOP ERA", res: "Title IX won; ERA fell short" },
    { id: "dis", icon: "♿", name: "Disability rights", play: "🪑 Sit-in", push: "Phone lines cut", res: "504 rules signed; ADA, 1990" }
  ];
  const VERDICTS = [{ id: "won", icon: "✅", t: "Yes" }, { id: "part", icon: "🟡", t: "Partly" }, { id: "lost", icon: "❌", t: "No" }];

  const PROMPT = { id: "borrow", short: "Borrowed play + did it work",
    label: "Pick ONE movement and defend your verdict. Which play did it borrow? Did it work? Use a fact from today.",
    stem: "The ___ borrowed the ___ play. I say it (worked / partly worked / fell short) because ___.",
    min: 70, newWords: 6,
    mustAll: [
      ["boycott", "sit-in", "sit in", "sitin", "march", "occup", "walkout", "walk out", "walked out", "lawsuit", "court", "lawmaker", "congress", "push"],
      ["because", "since", "so ", "after", "which"],
      ["farm", "grape", "chavez", "huerta", "itliong", "ufw", "union", "chicano", "student", "school", "alcatraz", "red power", "native", "tribe", "indian", "women", "woman", "title ix", "era", "now ", "friedan", "schlafly", "disab", "504", "heumann", "ada"]
    ],
    mustMsg: ["Name the play they borrowed (like boycott, sit-in, march, walkout).", "Add “because” and a fact about whether it worked.", "Name the movement you picked (like the farmworkers or Red Power)."] };

  // ---------------- State ----------------
  const fresh = () => ({ name: "", step: -1, done: {}, wrong: {}, writing: "", turnedIn: false, order: {}, verdict: {} });
  let st;
  try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!st || typeof st !== "object" || !st.done) st = fresh();
  if (!st.order) st.order = {};
  if (!st.verdict) st.verdict = {};
  try {   // shared Chromebooks: a different student signed in on this device starts clean
    const raw = localStorage.getItem("site-student-name") || "";
    const now = (window.classShortName ? window.classShortName(raw) : raw).trim().toLowerCase();
    const mine = (window.classShortName ? window.classShortName(st.name) : st.name).trim().toLowerCase();
    if (st.name && now && now !== mine) { st = fresh(); localStorage.removeItem(KEY); }
  } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  const firstTry = () => CHECKS.filter(c => st.done[c.id] && !st.wrong[c.id]).length;   // teacher dashboard only

  // Which movement stamps are on which card (built from solved steps)
  function stamps() {
    const s = {};
    const add = (id, icon, label) => { (s[id] = s[id] || []).push({ icon, label }); };
    if (st.done.p1) add("boycott", "🍇", "Farmworkers");
    if (st.done.w1) add("walkout", "🎒", "Chicano students");
    if (st.done.p2) { add("sitin", "🪶", "Red Power"); add("occupy", "🪶", "Red Power"); }
    if (st.done.t9) { add("march", "♀️", "Women's movement"); add("law", "♀️", "Women's movement"); }
    if (st.done.era) add("law", "🛑", "STOP ERA (pushback)");
    if (st.done.p5) add("sitin", "♿", "Disability rights");
    return s;
  }
  const isOpen = p => !p.isNew || !!st.done[p.opens];

  // ---------------- Top bar + playbook ----------------
  function top() {
    const on = st.step >= 0;
    $("top").hidden = !on; $("book").hidden = !on;
    if (!on) return;
    const i = Math.min(st.step, TOTAL - 1), step = STEPS[i];
    const M = MOVES[step.m];
    $("mvName").textContent = step.type === "write" ? "📋 Scorecard" : M.icon + " " + M.name;
    $("dots").innerHTML = STEPS.map((s, j) => `<span class="${j < st.step || (s.type !== "write" && st.done[s.id]) ? "ok" : j === st.step ? "now" : ""}" title="${esc(s.type === "write" ? "Scorecard" : MOVES[s.m].name)}"></span>`).join("");
    $("stepN").textContent = "Step " + (i + 1) + " of " + TOTAL;
  }
  function book(step, playable) {
    const s = stamps();
    const ids = playable && st.order[step.id] ? st.order[step.id] : PLAYS.map(p => p.id);
    $("book").classList.toggle("live", !!playable);
    $("bookH").innerHTML = playable ? `👆 <b>Tap the play they borrowed</b>` : `📘 The Playbook <small>written by the Black civil rights movement, Days 1–2 · stamps show who borrowed each play</small>`;
    $("cards").innerHTML = ids.map(id => {
      const p = P(id);
      if (!isOpen(p)) return `<div class="card locked" aria-hidden="true"><span class="ci">❔</span><b>New play?</b><small>Not yet</small></div>`;
      const marks = (s[id] || []).map(m => `<span class="stamp" title="${esc(m.label)}">${m.icon}</span>`).join("");
      const tagNew = p.isNew ? `<span class="newtag">NEW</span>` : "";
      const inner = `<span class="ci" aria-hidden="true">${p.icon}</span><b>${esc(p.name)}</b><small>${esc(p.def)}</small>${tagNew}<span class="marks">${marks}</span>`;
      return playable ? `<button type="button" class="card" data-id="${id}">${inner}</button>` : `<div class="card">${inner}</div>`;
    }).join("");
  }

  // ---------------- Pieces ----------------
  function photoHtml(key) {
    const p = PH[key];
    return `<figure class="photo"><img src="${p.src}" alt="${esc(p.alt)}" data-zoom="1"><figcaption>${esc(p.credit)} <span class="zh">· Click to zoom</span></figcaption></figure>`;
  }
  function wireImages() {
    document.querySelectorAll("#app img[data-zoom]").forEach(img => {
      img.onerror = () => {
        const box = document.createElement("div"); box.className = "nophoto";
        box.innerHTML = `<b>📷 The photo didn't load.</b><span>What it shows: ${esc(img.alt)}</span><small>You can still answer from this description.</small>`;
        img.replaceWith(box);
      };
    });
  }
  function wordsHtml(step) {
    if (!step.words) return "";
    return `<details class="words"><summary>📒 Word help</summary>${step.words.map(w => `<p><b>${esc(w[0])}</b>: ${esc(w[1])}</p>`).join("")}</details>`;
  }
  const pushHtml = step => step.push ? `<p class="push"><b>🛑 Pushback:</b> ${esc(step.push)}</p>` : "";
  const revealHtml = h => `<div class="reveal"><span aria-hidden="true">💡</span><p>${h}</p></div>`;

  const app = $("app");
  function shell(step, leftHtml, rightHtml) {
    app.innerHTML = `<div class="stage${leftHtml ? "" : " solo"}">${leftHtml ? `<div class="left">${leftHtml}</div>` : ""}<div class="right"><p class="tag">${esc(step.tag)}</p>${rightHtml}</div></div>`;
    wireImages();
  }
  function nextBtn(step) {
    const i = STEPS.indexOf(step), nx = STEPS[i + 1];
    let t = "Next ▶";
    if (nx && nx.type === "write") t = "Last step: the scorecard ▶";
    else if (nx && nx.m !== step.m) t = "Next: " + MOVES[nx.m].icon + " " + MOVES[nx.m].name + " ▶";
    return `<button type="button" class="go" id="nextBtn">${t}</button>`;
  }
  function addAfter(step, quiet) {
    const a = $("after"); if (!a) return;
    a.innerHTML = revealHtml(step.reveal) + nextBtn(step);
    $("nextBtn").onclick = () => { st.step++; save(); render(); };
    if (!quiet) { const n = $("nextBtn"); if (n) n.focus({ preventScroll: true }); }
  }

  // ---------------- Wrong-answer lock ----------------
  let locked = false, lockTimer = null;
  function lockLeft() { return isTest() ? 0 : Math.min(LOCK, Math.ceil(((st.lockUntil || 0) - Date.now()) / 1000)); }
  function runLock(text, onDone, secs) {
    const msg = $("qmsg"); locked = true;
    if (isTest()) secs = 0;
    let left = secs;
    clearTimeout(lockTimer);
    const tick = () => {
      if (!msg || !document.body.contains(msg)) { locked = false; return; }
      if (left <= 0) { locked = false; msg.innerHTML = `💭 ${esc(text)} Try again.`; msg.className = "msg bad"; onDone(); return; }
      msg.innerHTML = `💭 Not quite. ${esc(text)} <span class="cd">${left}</span>`; msg.className = "msg bad";
      left--; lockTimer = setTimeout(tick, 1000);
    };
    tick();
  }
  function wrong(step, why, redraw) {
    st.wrong[step.id] = (st.wrong[step.id] || 0) + 1;
    st.lockUntil = Date.now() + LOCK * 1000; st.lockMsg = why;
    save();
    try { window.classFirstTry && window.classFirstTry.wrong(); } catch (e) {}
    redraw(true);   // reshuffled and disabled; no red left behind
    runLock(why, () => redraw(false), LOCK);
  }
  function right(step) {
    st.done[step.id] = true; st.lockUntil = 0; save();
    try { window.classFirstTry && window.classFirstTry.right(step.id); } catch (e) {}
  }

  // ---------------- Play step: the playbook cards are the buttons ----------------
  function play(step) {
    shell(step, photoHtml(st.done[step.id] && step.photoAfter ? step.photoAfter : step.photo), `${step.lines.map(l => `<p class="line">${l}</p>`).join("")}${pushHtml(step)}${wordsHtml(step)}
      <p class="ask">${esc(step.ask)} <span class="up">👆 Tap a card in the playbook at the top.</span></p>
      <p class="msg" id="qmsg" role="status" aria-live="polite"></p><div id="after"></div>`);
    if (st.done[step.id]) { book(step, false); return playSolved(step, true); }
    drawCards(step, false, !st.order[step.id]);
    if (lockLeft() > 0) { drawCards(step, true); runLock(st.lockMsg || "", () => drawCards(step, false), lockLeft()); }
  }
  function drawCards(step, disabled, reshuffle) {
    if (reshuffle) {
      const ids = PLAYS.map(p => p.id);
      const prev = (st.order[step.id] || []).join("|");
      let o = shuffle(ids); for (let k = 0; k < 8 && o.join("|") === prev; k++) o = shuffle(ids);
      st.order[step.id] = o; save();
    }
    book(step, true);
    $("cards").querySelectorAll("button.card").forEach(b => {
      b.disabled = disabled;
      b.onclick = () => {
        if (locked || st.done[step.id]) return;
        const id = b.dataset.id;
        if (id === step.ans) {
          right(step); b.classList.add("right");
          setTimeout(() => { book(step, false); playSolved(step, false); top(); }, 400);
          return;
        }
        wrong(step, step.miss[id] || "Look at the photo and reread the case.", dis => drawCards(step, dis, dis));
      };
    });
  }
  function playSolved(step, quiet) {
    const p = P(step.ans);
    const up = document.querySelector("#app .ask .up"); if (up) up.remove();
    const q = $("qmsg"); if (q) q.outerHTML = `<div class="sent"><span>${p.icon} ${esc(p.name)}</span><small>✓ ${quiet ? "Called it" : "Called it! Stamped in your playbook."}</small></div>`;
    if (!quiet) document.querySelectorAll("#cards .card").forEach(x => { if (x.textContent.includes(p.name)) x.classList.add("pop"); });
    if (!quiet && step.photoAfter) { const l = document.querySelector("#app .left"); if (l) { l.innerHTML = photoHtml(step.photoAfter); wireImages(); } }
    addAfter(step, quiet);
  }

  // ---------------- Result step: 4 choices ----------------
  function result(step) {
    book(step, false);
    shell(step, photoHtml(step.photo), `${(step.lines || []).map(l => `<p class="line">${l}</p>`).join("")}${pushHtml(step)}${wordsHtml(step)}
      <p class="ask">${esc(step.ask)}</p><div class="replies" id="replies"></div>
      <p class="msg" id="qmsg" role="status" aria-live="polite"></p><div id="after"></div>`);
    if (st.done[step.id]) return resultSolved(step, true);
    drawReplies(step, false);
    if (lockLeft() > 0) { drawReplies(step, true); runLock(st.lockMsg || "", () => drawReplies(step, false), lockLeft()); }
  }
  function drawReplies(step, disabled) {
    const area = $("replies"); if (!area) return;
    const before = [...area.querySelectorAll(".reply")].map(x => x.textContent).join("|");
    let order = shuffle(step.options.map((t, n) => ({ t, n })));
    for (let k = 0; k < 8 && before && order.map(o => o.t).join("|") === before; k++) order = shuffle(order);
    area.replaceChildren();
    order.forEach(o => {
      const b = document.createElement("button"); b.type = "button"; b.className = "reply"; b.textContent = o.t; b.disabled = disabled;
      b.onclick = () => {
        if (locked || st.done[step.id]) return;
        if (o.n === 0) { right(step); b.classList.add("right"); setTimeout(() => { resultSolved(step, false); top(); }, 400); return; }
        wrong(step, step.miss[o.n - 1] || "Reread the case.", dis => drawReplies(step, dis));
      };
      area.appendChild(b);
    });
  }
  function resultSolved(step, quiet) {
    const r = $("replies"); if (r) r.outerHTML = `<div class="sent"><span>${esc(step.options[0])}</span><small>✓ Right</small></div>`;
    const q = $("qmsg"); if (q) q.textContent = "";
    book(step, false);   // new stamps / new cards show up
    if (!quiet) {
      const newCard = PLAYS.find(p => p.isNew && p.opens === step.id);
      document.querySelectorAll("#cards .card").forEach(x => {
        if ((newCard && x.textContent.includes(newCard.name)) || (step.id === "t9" && /March|Push lawmakers/.test(x.textContent)) || (step.id === "era" && /Push lawmakers/.test(x.textContent))) x.classList.add("pop");
      });
    }
    addAfter(step, quiet);
  }

  // ---------------- Last step: scorecard + write + turn in ----------------
  function writeStep(step) {
    book(step, false);
    const sent = st.turnedIn;
    const vbtns = r => `<span class="vrow" role="group" aria-label="Your verdict for ${esc(r.name)}">${VERDICTS.map(v => `<button type="button" class="vb${st.verdict[r.id] === v.id ? " on" : ""}" data-r="${r.id}" data-v="${v.id}" aria-pressed="${st.verdict[r.id] === v.id}"${sent ? " disabled" : ""}>${v.icon} ${v.t}</button>`).join("")}</span>`;
    const board = `<div class="board"><p class="gh">📋 Today's scorecard <small>· tap your verdict for each</small></p>
      <div class="brow bhead"><span>Movement</span><span>Play borrowed</span><span>🛑 Pushback</span><span>What happened · did it work?</span></div>
      ${SCORE.map(r => `<div class="brow"><span><b>${r.icon} ${esc(r.name)}</b></span><span>${esc(r.play)}</span><span>${esc(r.push)}</span><span class="vcell"><span>${esc(r.res)}</span>${vbtns(r)}</span></div>`).join("")}</div>`;
    shell(step, board, `<h2 class="wh">Your verdict</h2>
      <label for="wbox" class="wl">✏️ ${esc(PROMPT.label)}</label>
      <p class="stem">Starter: ${esc(PROMPT.stem)} <button type="button" class="mini" id="stemBtn">Use the starter</button></p>
      <textarea id="wbox" rows="4" placeholder="2 full sentences…">${esc(st.writing || "")}</textarea>
      <div class="sendrow"><button type="button" class="go" id="sendBtn"${sent ? " disabled" : ""}>${sent ? "✓ Turned in" : "Turn in ▶"}</button>
      <p id="sendMsg" class="msg${sent ? " good" : ""}" role="status" aria-live="polite">${sent ? "✓ Turned in. Your teacher can see your work." : ""}</p></div>`);
    const box = $("wbox");
    box.addEventListener("input", () => { st.writing = box.value; save(); });
    $("stemBtn").onclick = () => {
      if (!box.value.trim()) { box.value = PROMPT.stem; st.writing = box.value; save(); }
      box.focus(); const i = box.value.indexOf("___"); if (i >= 0) box.setSelectionRange(i, i + 3);
    };
    document.querySelectorAll(".vb").forEach(b => b.onclick = () => {
      if (st.turnedIn) return;
      st.verdict[b.dataset.r] = b.dataset.v; save();
      document.querySelectorAll(`.vb[data-r="${b.dataset.r}"]`).forEach(x => { const on = x === b; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    });
    $("sendBtn").onclick = send;
  }
  const plain = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  async function send() {
    const msg = $("sendMsg"), box = $("wbox"), v = (box.value || "").trim();
    const bad = t => { msg.textContent = t; msg.className = "msg bad"; box.focus(); };
    if (!isTest()) {
      const missing = SCORE.filter(r => !st.verdict[r.id]);
      if (missing.length) { msg.textContent = "Tap a verdict for every movement on the scorecard first (" + missing.map(r => r.icon).join(" ") + ")."; msg.className = "msg bad"; return; }
      if (window.classJunkStop) { const junk = window.classJunkStop(box, { starter: PROMPT.stem, source: "from today's photos" }); if (junk) { msg.textContent = junk; msg.className = "msg"; return; } }
      if (/_{2,}/.test(v)) return bad("Fill in the blanks (___) with your own words.");
      if (/worked\s*\/\s*partly|partly worked\s*\/|\/\s*fell short/i.test(v)) return bad("Pick just one: worked, partly worked, or fell short.");
      if (v.length < PROMPT.min) return bad("Write a little more (2 full sentences).");
      const stemWords = new Set(plain(PROMPT.stem).match(/[a-z']+/g) || []);
      const freshWords = new Set((plain(v).match(/[a-z']{3,}/g) || []).filter(w => !stemWords.has(w)));
      if (freshWords.size < PROMPT.newWords) return bad("Add more of your own words. Use a fact from today.");
      const pv = " " + plain(v).replace(/[^a-z0-9' -]/g, " ") + " ";
      for (let g = 0; g < PROMPT.mustAll.length; g++) {
        if (!PROMPT.mustAll[g].some(w => pv.includes(plain(w)))) return bad(PROMPT.mustMsg[g]);
      }
    }
    if (typeof window.classTurnIn !== "function") { msg.textContent = "Turn-in isn't working right now. Keep this page open and tell your teacher."; msg.className = "msg bad"; return; }
    const answers = { "Standard": STANDARD };
    answers["First-try correct"] = firstTry() + " of " + CHECKS.length;
    const byStd = {};
    CHECKS.forEach(c => { byStd[c.std] = byStd[c.std] || [0, 0]; byStd[c.std][1]++; if (st.done[c.id] && !st.wrong[c.id]) byStd[c.std][0]++; });
    answers["First-try by standard"] = Object.keys(byStd).sort().map(k => k + ": " + byStd[k][0] + " of " + byStd[k][1]).join(" · ");
    answers["Writing: " + PROMPT.short] = v;
    answers["Did it work? (student's verdicts)"] = SCORE.map(r => { const vv = VERDICTS.find(x => x.id === st.verdict[r.id]); return r.name + ": " + (vv ? vv.t : "—"); }).join(" · ");
    CHECKS.forEach(c => {
      const w = st.wrong[c.id], a = c.type === "play" ? P(c.ans).name : c.options[0];
      answers[c.std + " · " + c.short] = (st.done[c.id] ? a : "(skipped)") + (w ? " (after " + w + " wrong " + (w === 1 ? "try" : "tries") + ")" : st.done[c.id] ? " (first try)" : "");
    });
    $("sendBtn").disabled = true; msg.textContent = "Sending your work…"; msg.className = "msg";
    try {
      const res = await window.classTurnIn(OLD_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: st.name, assignmentId: ASSIGNMENT_ID, assignmentTitle: TITLE, answers }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your work did not save. Try again.");
      st.turnedIn = true; save();
      msg.textContent = "✓ Turned in. Your teacher can see your work."; msg.className = "msg good";
      $("sendBtn").textContent = "✓ Turned in";
    } catch (err) { msg.textContent = err.message || "Could not turn in. Try again."; msg.className = "msg bad"; $("sendBtn").disabled = false; }
  }

  // ---------------- Title ----------------
  function title() {
    let pre = st.name;
    if (!pre) { try { const raw = localStorage.getItem("site-student-name") || ""; pre = window.classShortName ? window.classShortName(raw) : raw; } catch (e) {} }
    app.innerHTML = `<section class="title">
      <div class="tbook" aria-hidden="true">
        <p class="tb-h">📘 THE PLAYBOOK</p>
        <div class="tb-cards">${PLAYS.filter(p => !p.isNew).map(p => `<div class="tcard"><span>${p.icon}</span><b>${esc(p.name)}</b><small>${esc(p.from)}</small></div>`).join("")}</div>
        <p class="tb-by">Written by the Black civil rights movement, 1954–1965. Who copied it?</p>
      </div>
      <div class="tcopy">
        <p class="tk">U.S. History · Unit 4 · Day 3</p>
        <h1>Borrowed Playbook</h1>
        <p class="hook">Five movements copied the civil rights playbook. You call the play, then decide: did it work?</p>
        <ol class="how"><li><span>📷</span>Look at a real photo.</li><li><span>👆</span>Tap the play they borrowed.</li><li><span>⚖️</span>Decide if it worked.</li></ol>
        <p class="tchips"><span>⏱️ 25 min</span><span>🍇 🎒 🪶 ♀️ ♿ 5 movements</span><span>✅ 8 quick checks</span><span>✏️ 1 short answer</span></p>
        <label for="nameBox">Your name (first name + last initial)</label>
        <div class="namerow"><input id="nameBox" maxlength="60" autocomplete="off" placeholder="Like Jordan M." value="${esc(pre || "")}"><button type="button" class="go big" id="startBtn">Open the playbook ▶</button></div>
        <p id="introMsg" class="msg bad" role="status"></p>
        <p class="src">Every photo and event is real. Standards: SS.9-12.US.42, US.44.</p>
      </div></section>`;
    $("startBtn").onclick = () => {
      const fixed = window.classShortName ? window.classShortName($("nameBox").value) : $("nameBox").value.trim();
      if (!/^\S+ [A-Z]\.$/.test(fixed)) { $("introMsg").textContent = "Type your first name and last initial, like Jordan M."; $("nameBox").focus(); return; }
      try { if (window.classClaimDevice) window.classClaimDevice(fixed); } catch (e) {}
      st = fresh(); st.name = fixed; st.step = 0;
      try { window.classFirstTry && window.classFirstTry.reset(); } catch (e) {}
      save(); render();
    };
    $("nameBox").addEventListener("keydown", e => { if (e.key === "Enter") $("startBtn").click(); });
  }

  // ---------------- Router ----------------
  let firstRender = true;
  function render() {
    if (!firstRender && $("welcome")) $("welcome").hidden = true;
    firstRender = false; locked = false; clearTimeout(lockTimer);
    document.body.classList.toggle("on-title", st.step < 0);
    top();
    if (st.step < 0) return title();
    const step = STEPS[Math.min(st.step, TOTAL - 1)];
    document.body.dataset.step = step.id;
    window.scrollTo(0, 0);
    if (step.type === "play") return play(step);
    if (step.type === "result") return result(step);
    return writeStep(step);
  }

  // Zoom any photo
  document.addEventListener("click", e => {
    const z = e.target.closest(".zoom"); if (z) { z.remove(); return; }
    const img = e.target.closest("img[data-zoom]");
    if (img) { const d = document.createElement("div"); d.className = "zoom"; d.innerHTML = `<img src="${img.currentSrc || img.src}" alt="${esc(img.alt)}"><p>Click anywhere to close</p>`; document.body.appendChild(d); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") { const z = document.querySelector(".zoom"); if (z) z.remove(); } });

  $("restartBtn").onclick = () => {
    if (!confirm("Start over? This clears your work on this device.")) return;
    const name = st.name, wasIn = st.turnedIn; st = fresh(); st.name = name; st.turnedIn = wasIn;   // Start over never re-opens turning in
    try { window.classFirstTry && window.classFirstTry.reset(); } catch (e) {}
    save(); render();
  };
  if (st.step >= 0 && st.name) {
    const w = $("welcome");
    w.innerHTML = `<span>👋 Welcome back, ${esc(st.name)}! You're on step ${Math.min(st.step + 1, TOTAL)} of ${TOTAL}.</span>`;
    const notMe = document.createElement("button");
    notMe.type = "button"; notMe.className = "notme"; notMe.textContent = "Not " + st.name + "? Start fresh";
    notMe.onclick = () => {
      try { localStorage.removeItem(KEY); localStorage.removeItem("site-student-name"); } catch (e) {}
      try { window.classFirstTry && window.classFirstTry.reset(); } catch (e) {}
      st = fresh(); save(); location.reload();
    };
    w.appendChild(notMe); w.hidden = false;
  }
  render();

  // ---------------- Test T. skip bar (shared/turnin.js) ----------------
  // Back / Skip / Jump: any screen. Answer it: solves the current check. No locks for Test T.
  try {
    (window.classTestHooks = window.classTestHooks || []).push({
      count: () => TOTAL + 1,
      index: () => st.step < 0 ? 0 : Math.min(st.step, TOTAL - 1) + 1,
      label: i => i === 0 ? "Title screen" : STEPS[i - 1].short,
      go: i => {
        if (i === 0) { st.step = -1; save(); render(); return; }
        if (!st.name) st.name = "Test T.";
        st.lockUntil = 0;
        STEPS.forEach((s, j) => { if (j < i - 1 && s.type !== "write") st.done[s.id] = true; });
        st.step = i - 1; save(); render();
      },
      solve: () => {
        if (st.step < 0) return;
        const s = STEPS[Math.min(st.step, TOTAL - 1)];
        if (s && s.type !== "write" && !st.done[s.id]) { st.done[s.id] = true; st.lockUntil = 0; save(); render(); }
      }
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}
})();
