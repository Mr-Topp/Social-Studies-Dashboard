// =====================================================================
//  BORROWED PLAYBOOK: WHO ELSE FOUGHT?  (U.S. History Unit 4 · Day 3)
//  Replaces "Build the Exhibit" (../u4-d3-who-else/, files kept). Fynn chose this concept 11-17.
//  12-08 rebuild (Fynn: "make it of all the civil rights stuff we've learned and add second wave
//  feminism and the disability rights movement"; chose "All of Unit 4 so far", update live):
//   Part 1 · Write the Playbook (Days 1–2): Edna Griffin, Brown, Little Rock, Montgomery, Greensboro,
//            Freedom Rides, Birmingham → Civil Rights Act, Selma → Voting Rights Act. Each case stamps a play.
//   Part 2 · A Different Path (Day 3): Malcolm X + Black Power/Panthers. New play: Self-defense.
//   Part 3 · Who Borrowed It? (Day 3): farmworkers (East L.A. walkouts folded in), Red Power,
//            second-wave feminism vs. STOP ERA (reactionary, US.42), disability rights (504 sit-in → ADA).
//  19 checks + scorecard + 1 written answer. ~40–45 min. Saves progress. No scores shown to students;
//  first-try data goes to the teacher dashboard only. Facts match the Unit 4 Days 1–3 slides.
// =====================================================================
(function () {
  "use strict";
  const KEY = "ush-u4-d3-playbook-v2";
  const ASSIGNMENT_ID = "ush-u4-d3-playbook";
  const TITLE = "U.S. History · Unit 4 · Day 3 · Borrowed Playbook: Who Else Fought?";
  const STANDARD = "SS.9-12.US.42, SS.9-12.US.43, SS.9-12.US.44, SS.9-12.US.45";
  const OLD_API = "https://fynn-class-assignment-submissions-20261024.neotboy.chatgpt.site/api/submit";
  const LOCKS = [5, 8, 12];   // seconds locked after the 1st, 2nd, 3rd+ wrong answer on one step

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const isTest = () => { try { return !!(window.classIsTestT && window.classIsTestT()); } catch (e) { return false; } };

  // ---------------- The playbook ----------------
  // The first five get written in Part 1 (Days 1–2). The two "isNew" cards unlock when a movement invents them.
  const PLAYS = [
    { id: "court", icon: "⚖️", name: "Lawsuit", def: "Take it to court" },
    { id: "boycott", icon: "🛒", name: "Boycott", def: "Refuse to buy or ride" },
    { id: "sitin", icon: "🪑", name: "Sit-in", def: "Refuse to leave a place" },
    { id: "march", icon: "🚶🏾", name: "March", def: "Crowd the streets together" },
    { id: "law", icon: "🏛️", name: "Push lawmakers", def: "Pressure them to pass a law" },
    { id: "self", icon: "🛡️", name: "Self-defense", def: "Protect yourself if attacked", isNew: true, opens: "b1" },
    { id: "occupy", icon: "🏝️", name: "Occupation", def: "Take land and claim it", isNew: true, showAt: "p1" }
  ];
  const P = id => PLAYS.find(p => p.id === id);
  const BASE = ["court", "boycott", "sitin", "march", "law"];

  // ---------------- Movements ----------------
  const MOVES = [
    { id: "civil", icon: "✊🏾", name: "Civil rights movement" },
    { id: "bp", icon: "🛡️", name: "Black Power" },
    { id: "farm", icon: "🍇", name: "Farmworkers" },
    { id: "red", icon: "🪶", name: "Red Power" },
    { id: "women", icon: "♀️", name: "Second-wave feminism" },
    { id: "dis", icon: "♿", name: "Disability rights" }
  ];
  const PARTS = ["Part 1 · Write the playbook", "Part 2 · A different path", "Part 3 · Who borrowed it?"];

  // ---------------- Photos (real, archival) ----------------
  // Every photo lives in img/ on our own site (school filters often block Wikimedia).
  // If one ever fails, a text description shows so the question still works.
  const PH = {
    griffin: { src: "img/flynn-griffin-building.jpg", alt: "A tall red-brick building on a downtown Des Moines street corner. It is the Flynn-Griffin Building, where Katz Drug Store used to be.",
      credit: "The Flynn-Griffin Building, Des Moines, where Katz Drug Store was. It's named in part for Edna Griffin. Photo: Alexa McDowell, 2016 (CC BY-SA 4.0), Wikimedia Commons" },
    brown: { src: "img/brown-judgment-1955.jpg", alt: "A typed Supreme Court paper: Oliver Brown and others versus the Board of Education of Topeka. It orders the lower court to admit students to public schools on a racially nondiscriminatory basis with all deliberate speed. Signed for Chief Justice Warren, May 31, 1955.",
      credit: "The Supreme Court's order in Brown v. Board of Education, May 31, 1955. National Archives (public domain)" },
    littlerock: { src: "img/littlerock-escort-1957.jpg", alt: "A Black teenage girl in a dress walks down a street past an Army jeep. Soldiers in helmets walk beside her and ride in the jeep.",
      credit: "Soldiers of the 101st Airborne escort one of the Little Rock Nine, 1957. U.S. Army (public domain)" },
    parks: { src: "img/parks-fingerprint-1956.jpg", alt: "A deputy sheriff in uniform presses Rosa Parks's finger onto an ink card to take her fingerprints.",
      credit: "Rosa Parks is fingerprinted after an arrest during the bus boycott, Montgomery, February 22, 1956. Photo: Gene Herrick, Associated Press (public domain)" },
    greensboro: { src: "img/greensboro-four-1960.jpg", alt: "Four young Black men in coats walk out of a store together, side by side.",
      credit: "The Greensboro Four, the college students who started the sit-ins, February 1960. Photo: Jack Moebes, Greensboro Daily News (public domain)" },
    mow: { src: "img/march-washington-1963.jpg", alt: "A huge crowd fills both sides of the long Reflecting Pool in Washington, D.C., all the way to the Washington Monument.",
      credit: "The March on Washington, August 28, 1963. National Archives (public domain)" },
    selma: { src: "img/selma-march-1965.jpg", alt: "Black and white marchers walk down a street carrying American flags, past small houses and a store sign.",
      credit: "Marchers on the Selma to Montgomery march, March 1965. Photo: Peter Pettus, Library of Congress (public domain)" },
    vra: { src: "img/vra-signing-1965.jpg", alt: "President Lyndon Johnson sits at a desk signing a bill. Dr. Martin Luther King Jr. and other leaders stand behind him.",
      credit: "President Johnson signs the Voting Rights Act as Dr. King looks on, August 6, 1965. Photo: Yoichi Okamoto, LBJ Library (public domain)" },
    malcolm: { src: "img/king-malcolm-1964.jpg", alt: "Dr. Martin Luther King Jr. (left) and Malcolm X (right, in glasses) shake hands and look toward the camera.",
      credit: "Dr. King (left) and Malcolm X meet in Washington, D.C., March 26, 1964. United Press International photo (public domain)" },
    panthers: { src: "img/panthers-1970.jpg", alt: "A young Black man in a cap and striped shirt, with a strap across his chest, holds a pole inside the Lincoln Memorial. The giant Lincoln statue is behind him.",
      credit: "At a Black Panther convention, Lincoln Memorial, June 19, 1970. Photo: Thomas J. O'Halloran and Warren K. Leffler, U.S. News & World Report, Library of Congress (public domain)" },
    pickets: { src: "img/grape-pickets-1965.jpg", alt: "Picketers outside a grocery store holding signs that say DON'T BUY DELANO GRAPES and SUPPORT STRIKING FARM WORKERS. A man in a suit points in front.",
      credit: "Encino, California, December 1965. Los Angeles Times Photographic Archive, UCLA Library (CC BY 4.0)" },
    contract: { src: "img/grape-contract-1970.jpg", alt: "César Chávez, seated at a table of microphones, shakes hands with a grower. Priests and workers stand behind them under a LA HUELGA poster.",
      credit: "Delano, California, July 1970. Photo: John Malmin. Los Angeles Times Photographic Archive, UCLA Library (CC BY 4.0)" },
    alcatraz: { src: "img/alcatraz-sign.jpg", alt: "The old UNITED STATES PENITENTIARY sign at the Alcatraz Island dock. Around it, activists painted INDIANS WELCOME and INDIAN LAND in red.",
      credit: "Alcatraz dock sign, photographed in 2006. The red paint is from the 1969–71 occupation. Photo: Tewy (CC BY 2.5), Wikimedia Commons" },
    march: { src: "img/womens-march-1970.jpg", alt: "A crowd of women marches down a street in Washington, D.C., carrying banners that say WOMEN DEMAND EQUALITY and GWU WOMEN'S LIBERATION.",
      credit: "Women's Strike for Equality, Washington, D.C., August 26, 1970. Photo: Warren K. Leffler, Library of Congress (public domain)" },
    stopera: { src: "img/stop-era-1977.jpg", alt: "Phyllis Schlafly, wearing a STOP ERA badge, stands with other women protesting the Equal Rights Amendment in front of the White House.",
      credit: "Phyllis Schlafly (center) at a STOP ERA protest, White House, February 4, 1977. Photo: Warren K. Leffler, Library of Congress (public domain)" },
    heumann: { src: "img/heumann-2014.jpg", alt: "Judith Heumann, smiling, in a red jacket, photographed in 2014.",
      credit: "Judith Heumann, a leader of the 1977 protest, in 2014. U.S. Department of State photo (public domain)" },
    ada: { src: "img/ada-signing-1990.jpg", alt: "President George H. W. Bush signs the Americans with Disabilities Act at a table on the White House lawn. Two disability rights leaders in wheelchairs, Evan Kemp and Justin Dart, sit beside him.",
      credit: "The Americans with Disabilities Act is signed, White House, July 26, 1990. White House Photograph Office, National Archives (public domain)" }
  };

  // ---------------- Steps ----------------
  // play:   the playbook cards are the answer. ans = right card. miss[cardId] = feedback.
  // result: 4 choices, options[0] is right; miss[i] explains options[i+1].
  // push:   who pushed back.  stamp: [cardId, label] put on playbook cards once the step is solved.
  // part:   0 / 1 / 2 (PARTS).
  const STEPS = [
    // ================= PART 1 · WRITE THE PLAYBOOK (Days 1–2) =================
    { id: "a0", part: 0, type: "result", m: 0, std: "US.45", photo: "griffin", short: "Edna Griffin (Iowa, 1948): civic virtue",
      tag: "Day 1 · Des Moines, Iowa · 1948",
      lines: ["<b>July 7, 1948:</b> <b>Edna Griffin</b>, her baby daughter, and two friends order ice cream at <b>Katz Drug Store</b>. The store refuses to serve them because they are Black.",
              "Iowa already has a law against that. Griffin reports it, and the manager is found <b>guilty</b> and fined. She also protests outside the store with signs."],
      ask: "Civic virtue means helping everyone, not just yourself. How did Edna Griffin show it?",
      options: ["She stood up so Iowa's law would protect everyone.",
                "She wanted a job working at the drug store.",
                "She asked lawmakers to write Iowa's first rights law.",
                "She moved her family to a state with fairer laws."],
      miss: ["Nothing here is about a job. Who did her fight help?",
             "Reread line 2: Iowa ALREADY had that law.",
             "She stayed in Des Moines and fought. Reread line 2."],
      reveal: "Iowa's story goes back even further. In <b>1868</b>, Alexander Clark of Muscatine won a case that kept Iowa schools from separating students by race, 86 years before the U.S. Supreme Court did.",
      words: [["Civic virtue", "helping everyone, not just yourself"], ["Discrimination", "treating people unfairly because of who they are"]] },

    { id: "a1", part: 0, type: "play", m: 0, std: "US.43", ans: "court", photo: "brown", short: "Brown v. Board: the lawsuit play",
      tag: "Day 1 · Topeka, Kansas · 1954",
      lines: ["<b>Linda Brown</b>, a Black third grader, has to travel far to a Black school, even though a white school sits close to her home.",
              "The <b>NAACP</b> and its lawyer, <b>Thurgood Marshall</b>, take her family's case all the way to the <b>Supreme Court</b>. The photo is the Court's 1955 order that carried out its ruling."],
      ask: "Which play is the NAACP running?",
      miss: { boycott: "Nobody is refusing to buy or ride. Where did the NAACP take the case?",
              sitin: "Nobody is sitting anywhere. Where did the NAACP take the case?",
              march: "No crowd in the streets. Where did the NAACP take the case?",
              law: "Close, but this went to judges, not lawmakers. Who is the Supreme Court?" },
      reveal: "<b>Lawsuit</b>. May 17, 1954: the Court ruled <b>9–0</b> that separate schools are \"inherently unequal\" (unequal by their very nature). \"Separate but equal\" was over in public schools. Play #1 is in your playbook.",
      stamp: [["court", "Brown v. Board, 1954"]],
      words: [["NAACP", "a group that fought for Black Americans' rights"], ["Separate but equal", "the 1896 rule that let states keep races apart"]] },

    { id: "a2", part: 0, type: "result", m: 0, std: "US.43", photo: "littlerock", short: "Little Rock (1957): Army sent to make the school follow the court",
      tag: "Day 1 · Little Rock, Arkansas · 1957",
      push: "Angry white crowds yelled threats. Many Southern leaders fought Brown: 101 members of Congress signed the Southern Manifesto, a promise to fight the ruling.",
      lines: ["A federal court orders Central High School to let in nine Black students: the <b>Little Rock Nine</b>.",
              "Governor Orval Faubus sends <b>state soldiers</b> (the National Guard) to block them. Then <b>President Eisenhower</b> steps in."],
      ask: "Why are soldiers walking with this student?",
      options: ["The President sent the Army to make the school follow the court.",
                "The governor sent soldiers to keep the Black students out.",
                "The school board asked the Army to keep order in the halls.",
                "Congress passed a law putting soldiers in every school."],
      miss: ["Close: the governor's soldiers BLOCKED them. These soldiers walk WITH the student. Reread line 2.",
             "Nothing here is about the school board. Who stepped in, in line 2?",
             "No new law here. The court already ruled. Who stepped in, in line 2?"],
      reveal: "Eisenhower sent 1,000+ U.S. Army soldiers of the <b>101st Airborne</b>. People who fight to stop a change, like the Southern Manifesto signers, are a <b>reactionary movement</b>.",
      words: [["Federal", "the U.S. government, not a state"], ["Reactionary movement", "a movement that fights to stop a change"]] },

    { id: "a3", part: 0, type: "play", m: 0, std: "US.44", ans: "boycott", photo: "parks", short: "Montgomery (1955–56): the boycott play",
      tag: "Day 1 · Montgomery, Alabama · 1955",
      push: "The city arrested dozens of boycott leaders in 1956, including Parks and Dr. King. The photo shows Parks being fingerprinted.",
      lines: ["<b>Dec. 1, 1955:</b> <b>Rosa Parks</b> won't give her bus seat to a white man. Police arrest her.",
              "Leaders pick <b>Dr. Martin Luther King Jr.</b>, age 26. For <b>381 days</b>, Black riders walk miles and share rides instead of taking the bus. They were most of the bus company's customers."],
      ask: "What play do the Black riders run for 381 days?",
      miss: { sitin: "Parks kept one seat, but then thousands stayed OFF the buses. Reread line 2.",
              march: "They walked to get to work, not as a crowd protest. What did they stop doing?",
              court: "The courts come at the end. What did riders do for 381 days?",
              law: "No lawmakers here. What did riders do for 381 days?" },
      reveal: "<b>Boycott</b>. The bus company lost most of its riders. It ended in Dec. 1956, after the Supreme Court agreed segregated buses broke the Constitution. A boycott and a lawsuit, working together.",
      stamp: [["boycott", "Montgomery, 1955"]],
      words: [["Boycott", "refusing to use or buy something as a protest"], ["Segregation", "keeping people apart by race"]] },

    { id: "a4", part: 0, type: "play", m: 0, std: "US.44", ans: "sitin", photo: "greensboro", short: "Greensboro (1960): the sit-in play",
      tag: "Day 2 · Greensboro, North Carolina · 1960",
      lines: ["<b>Feb. 1, 1960:</b> these four Black college students take seats at Woolworth's <b>whites-only lunch counter</b>. They're refused service. They stay put until the store closes.",
              "The next day they come back with more students. By the end of March, the same protest has spread to <b>55 cities</b>."],
      ask: "Which play are they running?",
      miss: { boycott: "They aren't staying away from the store. They're inside it.",
              march: "They aren't crowding the streets. Where did they stay until closing?",
              court: "No judge here. Where did they stay until closing?",
              law: "No lawmakers here. Where did they stay until closing?" },
      reveal: "<b>Sit-in</b>: <b>civil disobedience</b>, openly and peacefully breaking an unfair rule, ready to be arrested. Students like <b>John Lewis</b> trained so they wouldn't hit back. In 1961, Black and white <b>Freedom Riders</b> rode buses into the South to test a ban on segregated bus travel. Mobs firebombed a bus, but more riders kept coming.",
      stamp: [["sitin", "Greensboro, 1960"]],
      words: [["Civil disobedience", "openly and peacefully breaking an unfair rule"], ["Nonviolence", "not fighting back, even when attacked"]] },

    { id: "a6", part: 0, type: "result", m: 0, std: "US.43", photo: "mow", short: "Birmingham + March on Washington → Civil Rights Act (TV changed opinion)",
      tag: "Day 2 · Birmingham to Washington · 1963–1964",
      push: "Southern senators tried to kill the bill with a filibuster that lasted more than two months.",
      lines: ["<b>May 1963, Birmingham:</b> police turn <b>fire hoses and dogs</b> on marching students, some just kids. <b>TV</b> shows it to the whole country.",
              "<b>Aug. 28, 1963:</b> about <b>250,000</b> people march on Washington (photo). Dr. King gives his \"I Have a Dream\" speech.",
              "<b>July 2, 1964:</b> President Johnson signs the <b>Civil Rights Act</b>. It bans segregation in restaurants, hotels, and theaters, and unfair treatment at work."],
      ask: "Why did more Americans start to support a civil rights law?",
      options: ["TV showed peaceful protesters being attacked.",
                "The Supreme Court ordered Congress to pass one.",
                "Southern senators asked for a stronger law.",
                "The marchers used force to scare Congress."],
      miss: ["Courts don't order Congress to pass laws. What did TV show the country?",
             "Reread the Pushback line. Southern senators tried to BLOCK it.",
             "The marchers were peaceful. What did TV show the country?"],
      reveal: "<b>Public opinion</b> (what most people think) shifted. Two more plays go in your playbook: the <b>march</b> and <b>pushing lawmakers</b>.",
      stamp: [["march", "March on Washington, 1963"], ["law", "Civil Rights Act, 1964"]],
      words: [["Public opinion", "what most people think"], ["Filibuster", "talking on and on to block a vote"]] },

    { id: "a7", part: 0, type: "result", m: 0, std: "US.42", photo: "selma", photoAfter: "vra", short: "Selma → Voting Rights Act: literacy tests stopped",
      tag: "Day 2 · Selma, Alabama · 1965",
      push: "March 7, 1965 (Bloody Sunday): state police beat marchers with clubs and tear gas on the Edmund Pettus Bridge. TV showed it that night.",
      lines: ["Southern officials use <b>literacy tests</b>, unfair reading quizzes, to stop Black citizens from voting. In Mississippi, <b>Fannie Lou Hamer</b> lost her farm job just for trying to sign up.",
              "Thousands finish the march (photo). <b>Aug. 1965:</b> the <b>Voting Rights Act</b> stops literacy tests in Southern states and sends U.S. government workers to sign up voters.",
              "<span class=\"sport\">Black voters signed up in Mississippi: about <b>7%</b> (1964) → about <b>60%</b> (1967)</span>"],
      ask: "Why did Black voter sign-ups in Mississippi jump?",
      options: ["The law ended reading quizzes and sent sign-up workers.",
                "Many Black families moved to Mississippi from the North.",
                "A new amendment let 18-year-olds vote in every election.",
                "Fannie Lou Hamer won a court case for every voter."],
      miss: ["Nothing here is about moving. Reread line 2: what did the law change?",
             "That's the 26th Amendment (1971), from a bell ringer. Reread line 2.",
             "No court case here. Reread line 2: what did the law do?"],
      reveal: "A <b>march</b> plus <b>pushing lawmakers</b> worked again. Your playbook now has <b>five plays</b>. Next: a leader who said no to one of its rules.",
      stamp: [["march", "Selma, 1965"], ["law", "Voting Rights Act, 1965"]],
      words: [["Literacy test", "an unfair reading quiz used to block voters"], ["Register", "sign up so you're allowed to vote"]] },

    // ================= PART 2 · A DIFFERENT PATH (Day 3) =================
    { id: "b1", part: 1, type: "result", m: 1, std: "US.44", photo: "malcolm", short: "Malcolm X said no to nonviolence (self-defense)",
      tag: "Day 3 · A different path · 1964",
      push: "Critics, including many civil rights leaders, said his words could lead to violence. Supporters said he spoke hard truths and built Black pride.",
      lines: ["<b>Malcolm X</b> (right) and Dr. King met only once, in March 1964. <b>Both wanted equality.</b>",
              "He first became famous speaking for the Nation of Islam, a Black Muslim group. He said Black Americans had the right to <b>defend themselves</b> if attacked, and to win freedom \"by any means necessary\" (whatever it takes)."],
      ask: "Which Days 1–2 rule did Malcolm X say NO to?",
      options: ["Nonviolence: never hitting back, even when attacked.",
                "Voting: he told Black Americans not to register.",
                "Pride: he said Black communities should blend in.",
                "Equality: he said Black Americans didn't need it."],
      miss: ["Nothing here is about voting. What did he say people could do when attacked?",
             "Nothing here says blend in. What did he say about attacks?",
             "Reread line 1: both men wanted equality."],
      reveal: "Same goal, different path. New play unlocked: <b>Self-defense</b>. In February 1965, Malcolm X was shot and killed in New York.",
      words: [["Nation of Islam", "a Black Muslim group"], ["Self-defense", "protecting yourself if someone attacks you"]] },

    { id: "b2", part: 1, type: "play", m: 1, std: "US.44", ans: "self", photo: "panthers", short: "Black Panthers: the self-defense play",
      tag: "Day 3 · Black Panthers · 1966",
      push: "Some Panthers got into deadly shootouts with police. The FBI called them a threat and worked to break them up.",
      lines: ["<b>Oakland, California, 1966:</b> Huey Newton and Bobby Seale start the <b>Black Panther Party</b>.",
              "Panther members carry legal guns and follow police cars around Black neighborhoods, watching for police abuse (cruel or unfair treatment)."],
      ask: "Which play are the Panthers running?",
      miss: { boycott: "Nobody is refusing to buy anything. What are they doing when they follow police?",
              sitin: "They aren't staying put in one place. Why do they carry guns?",
              march: "They're following police cars, not crowding the streets. Why do they carry guns?",
              court: "No judge here. Why do they carry guns?",
              law: "No lawmakers here. Why do they carry guns?" },
      reveal: "<b>Self-defense</b>: Malcolm X's idea, put into action. Supporters saw the Panthers as heroes protecting their neighborhoods. Critics saw armed groups that made violence more likely.",
      stamp: [["self", "Black Panthers, 1966"]],
      words: [["Abuse", "cruel or unfair treatment"], ["FBI", "the U.S. government's national police"]] },

    { id: "b3", part: 1, type: "result", m: 1, std: "US.44", photo: "panthers", short: "Black Power: pride + running your own communities",
      tag: "Day 3 · Black Power · 1966–1970",
      lines: ["<b>1966:</b> activist <b>Stokely Carmichael</b> calls for \"<b>Black Power</b>.\" He means Black pride, plus Black people in charge of Black communities, from businesses to elections.",
              "Starting in 1969, the Panthers also serve <b>free breakfasts</b> to kids in their neighborhoods."],
      ask: "What did \"Black Power\" mean?",
      options: ["Being proud and running your own neighborhoods.",
                "Moving to a new country of their own.",
                "Black and white groups joining one big organization.",
                "All Black voters joining one political party."],
      miss: ["Reread line 1. They wanted to be in charge HERE, in their own communities.",
             "Reread line 1. Who did they want in charge of Black communities?",
             "Reread line 1. Nothing about a party. What did they want to be in charge of?"],
      reveal: "Black Power kept the goal but changed the plays: <b>self-defense</b> and <b>building your own community</b>, not waiting for others to change. The Panthers show up again in Part 3.",
      words: [["Activist", "someone who works hard for a cause"]] },

    // ================= PART 3 · WHO BORROWED IT? (Day 3) =================
    { id: "p1", part: 2, type: "play", m: 2, std: "US.44", ans: "boycott", photo: "pickets", short: "Grape strike: borrowed the boycott",
      tag: "Day 3 · Farmworkers · 1965",
      lines: ["<b>Delano, California.</b> Farmworkers pick grapes for low pay, often with no clean water or bathrooms. Filipino grape pickers led by <b>Larry Itliong</b> go on <b>strike</b>. <b>César Chávez</b> and <b>Dolores Huerta</b> bring in Mexican American workers. Together they form the union that becomes the <b>United Farm Workers</b>.",
              "These picketers are at a grocery store in Los Angeles, far from the fields. Zoom in on their signs."],
      ask: "Which play did they borrow?",
      miss: { sitin: "They're outside the store, not sitting inside it. Zoom in on the signs.",
              march: "They're standing at one store, not crowding the streets. Zoom in on the signs.",
              court: "No court here. Who are the signs talking to?",
              law: "No lawmakers here. Who are the signs talking to?",
              self: "Nobody is fighting anyone. Who are the signs talking to?",
              occupy: "Nobody is claiming land. Zoom in on the signs." },
      reveal: "<b>Boycott</b>, just like Montgomery. This time it's shoppers, not bus riders.",
      stamp: [["boycott", "Farmworkers, 1965"]],
      words: [["Strike", "workers refuse to work until things change"], ["Picket", "standing outside a place with protest signs"]] },

    { id: "r1", part: 2, type: "result", m: 2, std: "US.42", photo: "contract", short: "Growers signed (1970): lost sales from the boycott",
      tag: "Day 3 · Farmworkers · Did it work?",
      push: "Growers said the boycott could ruin their farms. They hired other workers to pick the grapes.",
      lines: ["The boycott spread. <b>Millions</b> of Americans stopped buying grapes.",
              "<b>July 1970:</b> Chávez (seated) shakes hands with a grower. That day, <b>26 growers</b> sign <b>union contracts</b> that raise pay."],
      ask: "The play worked. Why did the growers finally sign?",
      options: ["Their grapes weren't selling, so they lost money.",
                "A court ordered them to sign or close down.",
                "Congress passed a law that forced them to.",
                "The strikers gave up and went back for the old pay."],
      miss: ["No court in this story. What did millions of shoppers do?",
             "No new law in this story. What did millions of shoppers do?",
             "Reread line 2: the contracts RAISED pay."],
      reveal: "It took <b>five years</b>. Chávez had studied Dr. King's nonviolence. The fight inspired young Mexican Americans too: in <b>1968</b>, thousands of East L.A. students <b>walked out</b> of their high schools to demand better schools.",
      words: [["Union", "a group of workers who bargain together"], ["Union contract", "a written deal on pay and working conditions"]] },

    { id: "p2", part: 2, type: "play", m: 3, std: "US.44", ans: "occupy", photo: "alcatraz", short: "Alcatraz: the new occupation play",
      tag: "Day 3 · Red Power · 1969",
      lines: ["In the 1950s, the U.S. stopped treating some tribes as their own nations and pushed Native people to move to big cities.",
              "<b>Nov. 1969:</b> Native students and activists, calling themselves <b>Indians of All Tribes</b>, land on <b>Alcatraz</b>, an empty prison island. They move in and live there, and they say the island is <b>Native land</b>. Their message: the U.S. broke its <b>treaties</b>. Tribes are <b>nations</b>."],
      ask: "Which play is this?",
      miss: { boycott: "A boycott means not buying. They moved onto the island.",
              sitin: "Close. A sit-in means staying until you're served or arrested. They moved in to live there and said the land was theirs.",
              march: "A march moves through a place. They landed and stayed.",
              court: "No court. They went to the island themselves.",
              law: "They weren't meeting lawmakers. They went to the island.",
              self: "Nobody is fighting off an attack. What did they say about the island?" },
      reveal: "<b>Occupation</b>, a brand-new play. It started like a sit-in, but they stayed <b>19 months</b> and claimed the island as Native land.",
      stamp: [["occupy", "Alcatraz, 1969"]],
      words: [["Treaty", "an official agreement between nations"], ["Occupation", "taking over a place and claiming it"]] },

    { id: "r2", part: 2, type: "result", m: 3, std: "US.42", photo: "alcatraz", short: "Alcatraz: lost the island, won more tribal control (1975 law)",
      tag: "Day 3 · Red Power · Did it work?",
      push: "June 1971: U.S. marshals (federal police) removed the last 15 people.",
      lines: ["The island stays in U.S. hands. The <b>American Indian Movement</b> (AIM) leads more protests.",
              "<b>1970:</b> President Nixon calls to end <b>termination</b>, the plan to stop treating tribes as nations.",
              "<b>1975:</b> Congress lets tribes run their own schools and programs. Many historians say Alcatraz helped push these changes."],
      ask: "Which sentence is most true about Alcatraz?",
      options: ["They lost the island, but tribes won more control.",
                "They won the island, and it became tribal land.",
                "They lost the island, and nothing changed for tribes.",
                "They won the island, but tribes lost their treaties."],
      miss: ["Reread the Pushback line. Who left the island?",
             "Reread 1970 and 1975. Did anything change?",
             "Reread the Pushback line. Did they keep the island?"],
      reveal: "Red Power fought for <b>sovereignty</b>, a nation's right to govern itself. They lost the island but still moved the country.",
      words: [["Termination", "U.S. plan to stop treating tribes as nations"], ["Sovereignty", "a nation's right to govern itself"]] },

    { id: "f1", part: 2, type: "play", m: 4, std: "US.44", ans: "march", photo: "march", short: "Second-wave feminism: the Women's Strike march",
      tag: "Day 3 · Second-wave feminism · 1963–1970",
      lines: ["Many jobs are closed to women, and women are often paid less for the same work. <b>1963:</b> <b>Betty Friedan</b>'s book <i>The Feminine Mystique</i> says many women feel trapped at home. <b>1966:</b> she helps start <b>NOW</b>, the National Organization for Women.",
              "<b>Aug. 26, 1970:</b> NOW calls a <b>Women's Strike for Equality</b>. Tens of thousands of women walk through New York and other cities. Read the banners."],
      ask: "Which play is in this photo?",
      miss: { boycott: "Nobody is refusing to buy here. What are they doing in the photo?",
              sitin: "They're moving down the street, not sitting in one place.",
              court: "No judge here. What are they doing in the photo?",
              law: "Not in this photo. What are they doing in the street?",
              self: "Nobody is fighting off an attack. What are they doing in the photo?",
              occupy: "They aren't claiming land. What are they doing in the photo?" },
      reveal: "<b>March</b>, like Washington and Selma. This 1960s–70s women's movement is called <b>second-wave feminism</b>. (The first wave won women the vote in 1920.)",
      stamp: [["march", "Women's Strike, 1970"]],
      words: [["Feminism", "the belief that women and men should have equal rights"], ["Second wave", "the women's movement of the 1960s–70s"]] },

    { id: "t9", part: 2, type: "result", m: 4, std: "US.42", photo: "march", short: "Title IX: schools could lose federal money",
      tag: "Day 3 · Second-wave feminism · 1972",
      lines: ["After the marches, women's groups press Congress.",
              "<b>1972: Title IX.</b> This law says schools that get <b>federal money</b> can't treat students unfairly because of sex. A school that breaks it can lose that money.",
              "<span class=\"sport\">Girls in high school sports: <b>295,000</b> (1972) → <b>3 million+</b> (today)</span>"],
      ask: "Why did schools add girls' teams?",
      options: ["They could lose money from the U.S. government.",
                "A new amendment made girls' teams the law.",
                "A court told every school to add teams.",
                "Students walked out until they got teams."],
      miss: ["No amendment here. Reread the Title IX line.",
             "No court case here. Reread the Title IX line.",
             "No walkout here. Reread the Title IX line."],
      reveal: "A second play: <b>push lawmakers</b>. Title IX worked.",
      stamp: [["law", "Title IX, 1972"]],
      words: [["Title IX", "a 1972 law against sex discrimination in schools that get federal money"], ["Federal money", "money from the U.S. government"]] },

    { id: "era", part: 2, type: "result", m: 4, std: "US.42", photo: "stopera", short: "ERA fell short: STOP ERA turned states (reactionary movement)",
      tag: "Day 3 · The ERA fight · 1972–1982",
      lines: ["<b>1972:</b> Congress passes the <b>ERA</b> (Equal Rights Amendment): rights can't be denied because of sex. Now <b>38 states</b> must <b>ratify</b> it. Iowa says yes within days.",
              "Phyllis Schlafly (in the photo) starts <b>STOP ERA</b>. Her side warns women could be drafted and homemakers could lose legal protections. Many women agree. They press state lawmakers to vote no.",
              "<b>1982 deadline:</b> <span class=\"tally\"><span class=\"tbar\"><span style=\"width:92%\"></span></span><b>35 of 38</b> states</span>"],
      ask: "Why did the ERA fall short?",
      options: ["People against it worked together and got states to vote no.",
                "Congress voted it down before the states could vote.",
                "The Supreme Court ruled it broke the Constitution.",
                "Women's groups stopped pushing for it after 1972."],
      miss: ["Reread 1972. Congress passed it. Who had to say yes next?",
             "No court case here. Look at the state count.",
             "Women's groups kept pushing. Who pushed back? Look at the photo."],
      reveal: "STOP ERA was a <b>reactionary movement</b>: it fought to stop a change, using the <b>push lawmakers</b> play. Critics said it kept women from equal rights.",
      stamp: [["law", "STOP ERA (pushback)", "🛑"]],
      words: [["Amendment", "a change to the Constitution"], ["Ratify", "approve; 38 of 50 states had to say yes"], ["Draft", "the government making people join the military"], ["Homemaker", "someone who works at home, not at a paid job"]] },

    { id: "p5", part: 2, type: "play", m: 5, std: "US.44", ans: "sitin", photo: "heumann", short: "1977 disability protest: borrowed the sit-in",
      tag: "Day 3 · Disability rights · 1977",
      push: "Officials cut the building's phone lines.",
      lines: ["Many buildings, buses, and schools shut out people with disabilities. A 1973 law, <b>Section 504</b>, banned that for groups that get federal money. But the government never put it into action.",
              "<b>April 1977:</b> <b>Judith Heumann</b> (photo) and 100+ people with disabilities go into a federal building in San Francisco. At closing time, they don't go home. They sleep on the floor for <b>almost a month</b>."],
      ask: "Which Days 1–2 play did they borrow?",
      miss: { boycott: "Nobody is refusing to buy anything. Where did they sleep?",
              march: "They didn't move through the streets. Where did they sleep?",
              court: "No court here. Where did they sleep?",
              law: "Close, but they didn't go to Congress. Where did they sleep?",
              self: "Nobody fought anyone. Where did they sleep?",
              occupy: "Close, and some people call it the \"504 occupation.\" But they never claimed the building as theirs, and Occupation isn't a Days 1–2 play." },
      reveal: "<b>Sit-in</b>, like Greensboro, but almost a month long. The <b>Black Panthers</b> from Part 2 brought the protesters hot meals.",
      stamp: [["sitin", "Disability rights, 1977"]],
      words: [["Disability", "a condition that affects how a person moves, sees, hears, learns, or thinks"], ["Section 504", "1973 law: groups that get federal money can't shut out people with disabilities"]] },

    { id: "d2", part: 2, type: "result", m: 5, std: "US.42", photo: "heumann", photoAfter: "ada", short: "1977 sit-in won the 504 rules; ADA came in 1990",
      tag: "Day 3 · Disability rights · Did it work?",
      lines: ["<b>April 28, 1977:</b> the government finally signs the rules for <b>Section 504</b>. Schools, hospitals, and other groups that get federal money must let people with disabilities in.",
              "<b>1990:</b> Congress passes the <b>Americans with Disabilities Act</b>, the ADA. It bans disability discrimination across the whole country."],
      ask: "What did the 1977 sit-in win?",
      options: ["The government finally put the 1973 law into action.",
                "The Americans with Disabilities Act passed that year.",
                "A court ordered every building to add ramps by 1978.",
                "The protesters got to keep the office as their own."],
      miss: ["Check the dates. The ADA came 13 years later, in 1990.",
             "No court in this story. What did the government finally sign?",
             "They held the office for a month, but didn't keep it. What got signed?"],
      reveal: "It worked, and it led toward the <b>ADA</b> (new photo). Heumann risked arrest so other people could get into schools, jobs, and buses: <b>civic virtue</b>.",
      words: [["ADA", "Americans with Disabilities Act, 1990"], ["Discrimination", "treating people unfairly because of who they are"]] },

    { id: "write", type: "write", part: 2, m: 5, short: "Scorecard + write + turn in", tag: "Last step · Your answer" }
  ];
  const TOTAL = STEPS.length;
  const CHECKS = STEPS.filter(s => s.type === "play" || s.type === "result");

  // Final scorecard rows (one per movement). Shown on the last step.
  // The student gives each movement a verdict (worked / partly / fell short). Not graded: it's their
  // judgment call, sent to the teacher with the writing.
  const SCORE = [
    { id: "civil", icon: "✊🏾", name: "Civil rights movement", play: "⚖️ 🛒 🪑 🚶🏾 🏛️ All five", push: "Southern Manifesto, mobs, filibuster", res: "Brown; 1964 and 1965 laws" },
    { id: "bp", icon: "🛡️", name: "Black Power", play: "🛡️ Self-defense (new) + community programs", push: "FBI saw a threat", res: "More Black pride and control; no big new law" },
    { id: "farm", icon: "🍇", name: "Farmworkers", play: "🛒 Boycott", push: "Growers hired other pickers", res: "Union contracts, 1970" },
    { id: "red", icon: "🪶", name: "Red Power", play: "🏝️ Occupation (new)", push: "Marshals removed them", res: "Lost the island; 1975 law" },
    { id: "women", icon: "♀️", name: "Second-wave feminism", play: "🚶🏾 March + 🏛️ Push lawmakers", push: "STOP ERA", res: "Title IX won; ERA fell short" },
    { id: "dis", icon: "♿", name: "Disability rights", play: "🪑 Sit-in", push: "Phone lines cut", res: "504 rules signed; ADA, 1990" }
  ];
  const VERDICTS = [{ id: "won", icon: "✅", t: "Yes" }, { id: "part", icon: "🟡", t: "Partly" }, { id: "lost", icon: "❌", t: "No" }];

  const PROMPT = { id: "borrow", short: "Play used + did it work",
    label: "Pick one group from this unit. What play did they use? Did it work? Give one fact.",
    stem: "The ___ used the ___ play. I say it (worked / partly worked / fell short) because ___.",
    min: 60, newWords: 4,
    mustAll: [
      ["boycott", "sit-in", "sit in", "sitin", "march", "occup", "walkout", "walk out", "walked out", "lawsuit", "court", " sued", "lawmaker", "congress", " push", "self-defense", "self defense", "defend", "strike", "freedom ride", "nonviol", " law "],
      ["because", "since", "so ", "after", "which"],
      [" 19", "contract", "title ix", " 504 ", " ada ", "disabilities act", "alcatraz", "island", "voting rights", "civil rights act", " vote", "voting", "grape", "grower", " fbi ", "breakfast", "supreme court", "segregat", "literacy", " draft", "ratif", " 35 ", " 38 ", "eisenhower", " army", "soldier", "troops", " tv ", "television", "termination", "tribal", "381", "lunch counter", " union", "ruling", " ruled", "girls"],
      ["civil rights", "naacp", " brown", " parks", " king", "montgomery", "greensboro", "freedom rid", "selma", " lewis", " hamer", "griffin", "malcolm", "black power", "panther", "farm", "grape", "chavez", "huerta", "itliong", " ufw ", " union", "alcatraz", "red power", "native", "tribe", " indian", "women", "woman", "femin", "title ix", " era ", " now ", "friedan", "schlafly", "disab", " 504 ", "heumann", " ada "]
    ],
    mustMsg: ["Name the play they used (like lawsuit, boycott, sit-in, march, or self-defense).", "Add “because” and a fact about whether it worked.", "Add one real fact from the game: a year, a law, or what changed (like union contracts, Title IX, Alcatraz, or the ADA).", "Name the group you picked (like the farmworkers or Black Power)."] };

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
    STEPS.forEach(step => {
      if (!st.done[step.id] || !step.stamp) return;
      step.stamp.forEach(([id, label, icon]) => { (s[id] = s[id] || []).push({ icon: icon || MOVES[step.m].icon, label }); });
    });
    return s;
  }
  const isOpen = p => !p.isNew || (p.opens && !!st.done[p.opens]) || (p.showAt && st.step >= STEPS.findIndex(x => x.id === p.showAt));

  // ---------------- Top bar + playbook ----------------
  function top() {
    const on = st.step >= 0;
    $("top").hidden = !on; $("book").hidden = !on;
    if (!on) return;
    const i = Math.min(st.step, TOTAL - 1), step = STEPS[i];
    const M = MOVES[step.m];
    $("mvName").textContent = step.type === "write" ? "📋 Scorecard" : "Part " + (step.part + 1) + " · " + M.icon + " " + M.name;
    $("dots").innerHTML = STEPS.map((s, j) => `<span class="${j < st.step || (s.type !== "write" && st.done[s.id]) ? "ok" : j === st.step ? "now" : ""}" title="${esc(s.type === "write" ? "Scorecard" : MOVES[s.m].name)}"></span>`).join("");
    $("stepN").textContent = "Step " + (i + 1) + " of " + TOTAL;
  }
  function book(step, playable) {
    const s = stamps();
    const ids = playable && st.order[step.id] ? st.order[step.id] : PLAYS.map(p => p.id);
    $("book").classList.toggle("live", !!playable);
    $("bookH").innerHTML = playable ? `👆 <b>Tap the play ${step.part === 0 ? "they're running" : "they borrowed"}</b>` : `📘 The Playbook <small>${step.part === 0 ? "write it as you go · a stamp shows who used each play" : "written by the civil rights movement, Days 1–2 · stamps show who used each play"}</small>`;
    $("cards").innerHTML = ids.map(id => {
      const p = P(id);
      if (!isOpen(p)) return `<div class="card locked" aria-hidden="true"><span class="ci">❔</span><b>New play?</b><small>Not yet</small></div>`;
      const all = s[id] || [], shown = all.slice(-3);
      const marks = shown.map(m => `<span class="stamp" title="${esc(m.label)}">${m.icon}</span>`).join("") + (all.length > 3 ? `<span class="stamp more" title="${esc(all.slice(0, -3).map(m => m.label).join(", "))}">+${all.length - 3}</span>` : "");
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
    if (!quiet) { const n = $("nextBtn"); if (n) { n.focus({ preventScroll: true }); setTimeout(() => n.scrollIntoView({ block: "nearest", behavior: "smooth" }), 50); } }
  }

  // ---------------- Wrong-answer lock ----------------
  let locked = false, lockTimer = null;
  function lockLeft() { return isTest() ? 0 : Math.min(LOCKS[LOCKS.length - 1], Math.ceil(((st.lockUntil || 0) - Date.now()) / 1000)); }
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
    const secs = LOCKS[Math.min(st.wrong[step.id], LOCKS.length) - 1];
    st.lockUntil = Date.now() + secs * 1000; st.lockMsg = why;
    save();
    try { window.classFirstTry && window.classFirstTry.wrong(); } catch (e) {}
    redraw(true);   // reshuffled and disabled; no red left behind
    runLock(why, () => redraw(false), secs);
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
    shell(step, photoHtml(st.done[step.id] && step.photoAfter ? step.photoAfter : step.photo), `${(step.lines || []).map(l => `<p class="line">${l}</p>`).join("")}${pushHtml(step)}${wordsHtml(step)}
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
    if (!quiet && step.photoAfter) { const l = document.querySelector("#app .left"); if (l) { l.innerHTML = photoHtml(step.photoAfter); wireImages(); } }
    if (!quiet) {
      const newCard = PLAYS.find(p => p.isNew && p.opens === step.id);
      document.querySelectorAll("#cards .card").forEach(x => {
        const names = (step.stamp || []).map(a => P(a[0]).name);
        if ((newCard && x.textContent.includes(newCard.name)) || names.some(n => x.textContent.includes(n))) x.classList.add("pop");
      });
    }
    addAfter(step, quiet);
  }

  // ---------------- Last step: scorecard + write + turn in ----------------
  function writeStep(step) {
    book(step, false);
    const sent = st.turnedIn;
    const vbtns = r => `<span class="vrow" role="group" aria-label="Your verdict for ${esc(r.name)}">${VERDICTS.map(v => `<button type="button" class="vb${st.verdict[r.id] === v.id ? " on" : ""}" data-r="${r.id}" data-v="${v.id}" aria-pressed="${st.verdict[r.id] === v.id}"${sent ? " disabled" : ""}>${v.icon} ${v.t}</button>`).join("")}</span>`;
    const board = `<div class="board"><p class="gh">📋 Scorecard: did it work? <small>· tap Yes, Partly, or No on every row</small></p>
      <div class="brow bhead"><span>Movement</span><span>Plays used</span><span>🛑 Pushback</span><span>What happened · did it work?</span></div>
      ${SCORE.map(r => `<div class="brow" data-row="${r.id}"><span><b>${r.icon} ${esc(r.name)}</b></span><span>${esc(r.play)}</span><span>${esc(r.push)}</span><span class="vcell"><span>${esc(r.res)}</span>${vbtns(r)}</span></div>`).join("")}</div>`;
    shell(step, board, `<h2 class="wh">Your answer</h2>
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
      const row = document.querySelector(`.brow[data-row="${b.dataset.r}"]`); if (row) row.classList.remove("need");
    });
    $("sendBtn").onclick = send;
  }
  const plain = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  async function send() {
    const msg = $("sendMsg"), box = $("wbox"), v = (box.value || "").trim();
    const bad = t => { msg.textContent = t; msg.className = "msg bad"; box.focus(); };
    if (!isTest()) {
      const missing = SCORE.filter(r => !st.verdict[r.id]);
      document.querySelectorAll(".brow.need").forEach(x => x.classList.remove("need"));
      if (missing.length) {
        missing.forEach(r => { const row = document.querySelector(`.brow[data-row="${r.id}"]`); if (row) row.classList.add("need"); });
        msg.textContent = "Tap Yes, Partly, or No on every row first. Missing: " + missing.map(r => r.name).join(", ") + "."; msg.className = "msg bad"; return;
      }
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
    answers["Did it work? (student's scorecard)"] = SCORE.map(r => { const vv = VERDICTS.find(x => x.id === st.verdict[r.id]); return r.name + ": " + (vv ? vv.t : "—"); }).join(" · ");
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
        <div class="tb-cards">${PLAYS.filter(p => !p.isNew).map(p => `<div class="tcard"><span>${p.icon}</span><b>${esc(p.name)}</b><small>${esc(p.def)}</small></div>`).join("")}</div>
        <p class="tb-by">Part 1: the civil rights movement writes it. Part 2: one path rejects part of it. Part 3: who copied it?</p>
      </div>
      <div class="tcopy">
        <p class="tk">U.S. History · Unit 4 · Day 3</p>
        <h1>Borrowed Playbook</h1>
        <p class="hook">You're the scout. Watch the civil rights movement write its playbook, then track who changed it and who copied it. Call each play from a real photo, then decide: did it work?</p>
        <ol class="how"><li><span>📷</span>Look at a real photo.</li><li><span>👆</span>Call the play they used.</li><li><span>⚖️</span>Decide if it worked.</li></ol>
        <p class="tchips"><span>⏱️ 40–50 min</span><span>✊🏾 🛡️ 🍇 🪶 ♀️ ♿ 6 movements</span><span>✅ ${CHECKS.length} quick checks</span><span>✏️ 1 short answer</span><span>💾 Saves as you go</span></p>
        <label for="nameBox">Your name (first name + last initial)</label>
        <div class="namerow"><input id="nameBox" maxlength="60" autocomplete="off" placeholder="Like Jordan M." value="${esc(pre || "")}"><button type="button" class="go big" id="startBtn">Open the playbook ▶</button></div>
        <p id="introMsg" class="msg bad" role="status"></p>
        <p class="src">Every photo and event is real. Standards: SS.9-12.US.42, US.43, US.44, US.45.</p>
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
  try { window.classProgress && window.classProgress.total(CHECKS.length); } catch (e) {}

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
