// BREAK THE BALANCE (Government Unit 6, Fynn 12-04).
// Unit 6 is ONE day (Mon 1/4). Fynn chose "Jan 4, replace the test": quick teach, Who Do I Call? as the warm-up, then this
// poster project IS the Unit 6 summative. Kids who need more time finish by Wed 1/6. Runs on shared/exhibit-project.js
// (same engine as the U.S. History Modern America Museum).
// Idea (Fynn picked "Break the Balance"): each student REMOVES one check and uses a real case from class to show what could
// go wrong. Every case and fact is from Fynn's Government decks (Units 3, 4, 5, 6) — "using cases we learned about."
// Standards (exact Iowa wording in index.html): Gov.4 checks and balances / separation of powers / supremacy clause,
// Gov.6 power of the purse, Gov.7 presidential powers, Gov.8 judicial review, Gov.9 federalism, Gov.18 Iowa government.
// q: first option is the right one (choices shuffle). Questions are NEW situations ("what would happen if…"), not look-ups.
(function () {
  const F = n => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(n) + "?width=1280";
  window.EXHIBIT = {
    id: "gov-u6-d1-break-the-balance",
    title: "Day 1 · Break the Balance (Project · Unit 6 Summative)",
    standard: "SS.9-12.Gov.4, SS.9-12.Gov.6, SS.9-12.Gov.7, SS.9-12.Gov.8, SS.9-12.Gov.9, SS.9-12.Gov.18",
    key: "govbalance1",
    games: ["gov-u6-balance-a", "gov-u6-balance-b", "gov-u6-balance-c"],
    // Case bank (Fynn 12-04: "give them the option to pick their own case we learned about that fits").
    // Every case is from Fynn's Government decks. fits = the checks this case really shows. Picking one that doesn't fit = "Not a fit, try again".
    cases: {
      vetoes:    { name: "112 overrides out of about 2,600 vetoes", year: "all of U.S. history", unit: "Unit 4 · Congress", fits: ["override"], sum: "Presidents have vetoed about 2,600 bills. Congress overrode only 112 of them with a two-thirds vote in both houses." },
      shut25:    { name: "The 2025 shutdown", year: "2025", unit: "Unit 4 · Congress", fits: ["purse"], sum: "From Oct. 1 to Nov. 12, 2025, the whole government shut down for 43 days, the longest ever, because Congress and the President couldn't agree on spending." },
      shut26:    { name: "The Homeland Security shutdown", year: "2026", unit: "Unit 4 · Congress", fits: ["purse"], sum: "In 2026, Congress didn't pass Homeland Security's spending, and that department alone shut down for a record 76 days." },
      johnson:   { name: "Andrew Johnson's impeachment", year: "1868", unit: "Unit 6 · Checks", fits: ["impeach"], sum: "The House impeached President Andrew Johnson. In the Senate trial, 35 voted to remove him, one short of the 36 needed, so he stayed." },
      clintrump: { name: "The Clinton and Trump impeachments", year: "1998 · 2019 · 2021", unit: "Unit 5 · President", fits: ["impeach"], sum: "The House impeached Bill Clinton (1998) and Donald Trump (2019 and 2021). The Senate acquitted them each time, because removal needs two-thirds." },
      bork:      { name: "Robert Bork's nomination", year: "1987", unit: "Unit 6 · Checks", fits: ["confirm"], sum: "President Reagan picked Robert Bork for the Supreme Court. The Senate voted 58–42 to reject him. Reagan then picked Anthony Kennedy, confirmed 97–0." },
      nixon:     { name: "United States v. Nixon", year: "1974", unit: "Unit 5 · President", fits: ["nixon"], sum: "Nixon refused to hand over his Watergate tapes. The Supreme Court ruled 8–0 that he must. One tape showed the cover-up, and he resigned 16 days later." },
      steel:     { name: "The Steel Seizure Case", year: "1952", unit: "Unit 5 · President", fits: ["nixon"], sum: "During the Korean War, President Truman took over the steel mills. The Court ruled 6–3 against him: the President carries out laws, he doesn't make them." },
      immunity:  { name: "Trump v. United States", year: "2024", unit: "Unit 5 · President", fits: ["nixon"], sum: "The Court ruled 6–3 that a President has immunity for official acts but none for unofficial acts. Roberts wrote, “The President is not above the law.” Sotomayor dissented." },
      ghostguns: { name: "Bondi v. VanderStok (ghost guns)", year: "2025", unit: "Unit 6 · Checks", fits: ["nixon"], sum: "The ATF, an executive agency, made a rule for ghost-gun kits. Sellers sued. The Court checked whether the rule fit Congress's law and ruled 7–2 that it could stand." },
      marbury:   { name: "Marbury v. Madison", year: "1803", unit: "Unit 3 · Courts", fits: ["review"], sum: "Chief Justice John Marshall ruled that a law of Congress broke the Constitution and struck it down: the first time the Court threw out a law of Congress." },
      lopez:     { name: "United States v. Lopez", year: "1995", unit: "Unit 4 · Congress", fits: ["review"], sum: "Congress made a gun in a school zone a federal crime using its trade power. The Court ruled 5–4 that a gun at school isn't trade and struck the law down." },
      raich:     { name: "Gonzales v. Raich", year: "2005", unit: "Unit 4 · Congress", fits: ["review"], sum: "Two sick women grew marijuana that California allowed. The Court ruled 6–3 that Congress's trade power could still reach homegrown plants, so the federal ban stood." },
      tiktok:    { name: "TikTok v. Garland", year: "2025", unit: "Unit 6 · Checks", fits: ["review"], sum: "Congress passed a sell-or-ban law for TikTok. TikTok said it broke free speech. The Court reviewed the law and upheld it 9–0, to protect Americans' data." },
      brown:     { name: "Brown v. Board of Education", year: "1954", unit: "Unit 3 · Courts", fits: ["review"], sum: "The Court ruled 9–0 that separate schools are “inherently unequal,” striking down segregation in public schools and overturning Plessy v. Ferguson." },
      tinker:    { name: "Tinker v. Des Moines", year: "1969", unit: "Unit 3 · Courts", fits: ["review"], sum: "Des Moines students were suspended for black armbands against the Vietnam War. The Court ruled 7–2 that the school broke their First Amendment rights." },
      varnum:    { name: "Varnum v. Brien and the 2010 retention vote", year: "2009 · 2010", unit: "Unit 3 · Courts", fits: ["retention"], sum: "The Iowa Supreme Court ruled 7–0 in 2009 that a marriage law broke the Iowa Constitution. In 2010, about 54–55% of voters said no, and three justices lost their seats." },
      iowaveto:  { name: "Iowa adds the item veto", year: "1968", unit: "Unit 5 · President", fits: ["itemveto"], sum: "Iowans changed their constitution so the governor can cross out any item of a spending bill and sign the rest. Lawmakers can override with two-thirds." },
      lineitem:  { name: "The line-item veto struck down", year: "1998", unit: "Unit 4 · Congress", fits: ["itemveto", "review"], sum: "Congress gave the President a line-item veto, but in 1998 the Supreme Court struck it down. So the President has none, while Iowa's governor does." },
      iowaimm:   { name: "Iowa's 2024 immigration law", year: "2024", unit: "Unit 6 · Checks", fits: ["supremacy"], sum: "Iowa made it a state crime for some deported people to come back. Federal courts blocked the law, saying immigration is a national power." },
      drink:     { name: "The drinking age of 21", year: "1984", unit: "Unit 6 · Checks", fits: ["supremacy"], sum: "Drinking ages are a state power, but Congress said it would cut highway money for states under 21. Every state, Iowa included, went to 21." }
    },
    // KNOW IT cards (Fynn 12-04: "more what they need to know standards wise for everything"). From the Gov decks + the Iowa standards.
    know: [
 {
  "std": "SS.9-12.Gov.4",
  "title": "The Constitution's big ideas",
  "ican": "explain how the Constitution splits up power and limits it.",
  "points": [
   "Separation of powers: Congress makes laws, the President carries them out, and courts decide what they mean.",
   "Checks and balances: each branch can block the others, like a veto, an override, judicial review, impeachment, or Senate confirmation.",
   "Federalism: power is split between the nation and the states. The Supremacy Clause says valid federal law wins a clash.",
   "Rule of law and limited government: nobody, not even the President, is above the law. The Constitution can also be amended."
  ],
  "q": {
   "t": "Which one is an example of checks and balances?",
   "o": [
    "The Senate rejects the President's pick for the Supreme Court",
    "Iowa sets its own age for a driver's license",
    "Voters in Marion elect a new mayor",
    "A city council passes a new curfew"
   ],
   "why": "One branch (the Senate) blocked another (the President)."
  }
 },
 {
  "std": "SS.9-12.Gov.6",
  "title": "Congress (the legislative branch)",
  "ican": "explain how Congress makes laws and controls the money.",
  "points": [
   "A bill has to pass the House AND the Senate in the same words. Then the President signs it or vetoes it.",
   "Committees study bills first. Most bills die there. In the Senate, 60 votes can be needed to end a filibuster.",
   "Power of the purse: no money can be spent unless Congress passes a law (an appropriation). No deal = a shutdown.",
   "Congress checks the President: override a veto (two-thirds), impeach, confirm or reject picks, or refuse to pay for a plan."
  ],
  "q": {
   "t": "The President wants money for a new program. Who has to approve it?",
   "o": [
    "Congress, by passing a spending law",
    "The Supreme Court, by hearing a case",
    "The Cabinet, by taking a vote",
    "The states, by a two-thirds vote"
   ],
   "why": "That's the power of the purse."
  }
 },
 {
  "std": "SS.9-12.Gov.7",
  "title": "The President (the executive branch)",
  "ican": "explain the President's powers and what limits them.",
  "points": [
   "The President carries out laws, leads the military (commander in chief), and deals with other countries.",
   "Formal powers are in the Constitution: veto, pardon, and picking judges and the Cabinet (the Senate must approve).",
   "An executive order tells federal agencies how to carry out laws. It can't make a new law or break one.",
   "Courts and Congress can stop a President: the steel mill case (1952), the Nixon tapes (1974), impeachment."
  ],
  "q": {
   "t": "Which can a President do ALONE, with no vote from Congress?",
   "o": [
    "Sign an executive order telling agencies what to do",
    "Declare war on another country",
    "Spend money Congress never approved",
    "Approve a treaty with another country"
   ],
   "why": "Executive orders don't need a vote. War, money, and treaties need Congress."
  }
 },
 {
  "std": "SS.9-12.Gov.8",
  "title": "The courts (the judicial branch)",
  "ican": "explain judicial review and how courts check the other branches.",
  "points": [
   "Judicial review: courts can rule that a law or action breaks the Constitution, so it can't be enforced. It started with Marbury v. Madison (1803).",
   "Federal judges are picked by the President, confirmed by the Senate, and can serve for life.",
   "The Supreme Court has the final say on what the U.S. Constitution means. Iowa's Supreme Court does for Iowa's.",
   "Courts only rule when someone brings a case, like the Nixon tapes, Lopez, or Tinker."
  ],
  "q": {
   "t": "A court rules that a law is unconstitutional. What happens to the law?",
   "o": [
    "It can't be enforced anymore",
    "It goes back to the President to sign again",
    "It stays, but people can choose to ignore it",
    "It goes to the voters in the next election"
   ],
   "why": "That's what judicial review does."
  }
 },
 {
  "std": "SS.9-12.Gov.9",
  "title": "Federalism: nation vs. states",
  "ican": "explain how power is split between the national government and Iowa.",
  "points": [
   "Delegated powers belong to the nation: printing money, declaring war, making treaties.",
   "Reserved powers belong to the states: schools, driver's licenses, running elections.",
   "Concurrent powers are shared by both, like collecting taxes.",
   "When laws clash, valid federal law wins (the Supremacy Clause). Federal courts blocked Iowa's 2024 immigration law."
  ],
  "q": {
   "t": "Iowa and the national government BOTH do this. Which power is concurrent?",
   "o": [
    "Collecting taxes",
    "Printing money",
    "Running Iowa's schools",
    "Making treaties"
   ],
   "why": "Concurrent = shared. Both collect taxes."
  }
 },
 {
  "std": "SS.9-12.Gov.18",
  "title": "Iowa's government",
  "ican": "explain how Iowa's three branches work and check each other.",
  "points": [
   "Iowa's General Assembly makes state laws: a 100-member House (2-year terms) and a 50-member Senate (4-year terms).",
   "The governor can sign or veto bills, and has an item veto on spending bills. Lawmakers can override with two-thirds.",
   "Iowa judges are picked by merit selection (a commission sends the governor 3 names) and face yes-or-no retention votes.",
   "Rob Sand (D) becomes governor in January 2027, and Republicans keep the General Assembly: divided government."
  ],
  "q": {
   "t": "How does an Iowa Supreme Court justice keep the job?",
   "o": [
    "Voters vote yes in a retention election",
    "They win a race against another lawyer",
    "The President re-appoints them every 4 years",
    "The General Assembly votes on them each January"
   ],
   "why": "Retention votes are yes or no, with no opponent."
  }
 }
],
    days: [
      { day: 1, name: "Congress checks the President", places: ["override", "purse", "impeach", "confirm"] },
      { day: 2, name: "Courts check the others", places: ["nixon", "review"] },
      { day: 3, name: "Iowa and the states", places: ["retention", "itemveto", "supremacy"] }
    ],
    fields: [
      { k: "brk", head: "If this check were gone…", std: "SS.9-12.Gov.4", min: 12, hits: 1,
        hint: "Which branch gets free power, and what could it do with it? Be specific.",
        starter: "Without ____, the ____ could ____. That is dangerous because ____.",
        ph: "Without the veto override, the President could…",
        need: "name the check you broke and the branch that would get more power (use words from your case file)." },
      { k: "proof", head: "Real-case proof", std: "SS.9-12.Gov.4", min: 14, hits: 2, pickCase: true,
        hint: "Pick a real case from class that shows YOUR check. Then explain what the check did in that case, or what would have happened without it.",
        starter: "In ____, ____. Because this check existed, ____. Without it, ____.",
        ph: "In 1974, the Supreme Court…",
        need: "use facts from the case you picked (a name, a year, or a vote).",
        must: /\d|[A-Z][a-z]+/, mustMsg: "name the real case (a person, a year, or a vote)." },
      { k: "other", head: "The other side says", std: "SS.9-12.Gov.4", min: 12, hits: 1,
        hint: "Why might someone WANT this check gone or weaker? Then answer them in one more sentence.",
        starter: "Some people say this check ____ because ____. But ____.",
        ph: "Some people say this check slows things down because…",
        need: "connect the other side to your check (use a word or fact from your case file)." }
    ],
    text: {
      thing: "poster", things: "posters", Thing: "Poster", room: "Wall",
      samples: ["nixon", "purse", "retention", "impeach"],
      startH2: "Break the Balance. Your job: take ONE check away and show what goes wrong.",
      startP: "All semester you learned how each branch can block the others. Today you break one of those checks on purpose and make a poster that proves why the framers built it. Then you walk the wall and judge everyone else's broken check. <b>This project is your Unit 6 test.</b>",
      three: [["1. Know it", "6 cards: what each standard says you need to know. One quick check each.", "10 min"],
              ["2. Pick + research", "Pick a check. Read its case file. Answer 2 \"what would happen\" questions.", "8 min"],
              ["3. Make the poster", "Photos, layout, and 3 short boxes: what breaks, a real case YOU pick, the other side.", "17 min"],
              ["4. Walk the wall + explain", "8 more posters, 2 questions each. Then one 3–4 sentence answer.", "25 min"]],
      startBtn: "Pick my check", time: "About 60 minutes · finish by Wed 1/6",
      chooseH2: "Pick the check you'll break",
      chooseP: "Each one is a real power one branch has over another. You'll get its case file with a real case from class.",
      studioP: "Your poster has to <b>argue</b>, not just inform: what happens without this check, the real case that proves it, and what the other side would say. Classmates see a number, not your name, and they answer questions from it.",
      titleHint: "Make people stop. 3–10 words, like a headline.",
      titlePh: "Like: No One Can Stop the President",
      hangBtn: "Hang my poster",
      wallOpen: "Now walk the wall. When you finish, check the Class gallery tab to see everyone's turned-in posters. Each poster you didn't make has 2 questions about a new situation. Don't wait for classmates: every check already has a Curator's pick.",
      hallKick: "Break the Balance · The Wall", hallTitle: "What happens when a check breaks?",
      doneIcon: "⚖️", countsAs: "Unit 6 summative (project is the test)"
    },
    explain: [
      { id: "e1", std: "SS.9-12.Gov.4, SS.9-12.Gov.8", q: "Which ONE check would be the most dangerous to lose? Back it up with a real case from the wall, and say which branch would gain too much power.",
        starter: "The most dangerous check to lose is ____ because ____. For example, in ____, ____. Without it, the ____ could ____.",
        four: "Go for a 4: compare it to a second check and explain why yours matters MORE." },
      { id: "e2", std: "SS.9-12.Gov.4, SS.9-12.Gov.6, SS.9-12.Gov.7", q: "Pick two branches. Explain how one checks the other AND how the second one can push back. Use a real example for each.",
        starter: "The ____ can check the ____ by ____, like when ____. The ____ can push back by ____, like ____.",
        four: "Go for a 4: explain why the framers wanted BOTH sides to have a move (use Madison: \"Ambition must be made to counteract ambition\")." },
      { id: "e3", std: "SS.9-12.Gov.9, SS.9-12.Gov.18", q: "Who checks Iowa's government: Iowa voters, Iowa's own branches, or the national government? Pick one and prove it with a fact (the 2010 retention vote, the item veto, or the 2024 immigration law).",
        starter: "Iowa's government is checked by ____. One example is ____, when ____. This matters because ____.",
        four: "Go for a 4: explain one way this check could go too far, too." }
    ],
    curator: {
      override: { l: "split", c: "navy", f: "bold", t: "The President Gets the Last Word", ph: [0, 1], cs: "vetoes", fx: {
        brk: "Without the override, a veto would be final. A President could kill any bill, even one almost all of Congress wanted, and become a one-person lawmaker.",
        proof: "Of about 2,600 vetoes, only 112 were overridden. Overrides are rare, but they let two-thirds of Congress beat one President.",
        other: "Some say overrides are pointless since they almost never happen. But even the threat of one makes Presidents bargain." } },
      purse: { l: "hero", c: "forest", f: "serif", t: "A President With a Blank Check", ph: [0], cs: "shut25", fx: {
        brk: "Without the power of the purse, a President could spend tax money on anything with no vote. Congress would lose its strongest weapon.",
        proof: "In the 43-day shutdown of 2025, Congress and the President fought over money. Only Congress can approve spending, so it had a real say.",
        other: "Some say shutdowns hurt workers, so Congress should lose this power. But a blank check would hurt the country more." } },
      impeach: { l: "split", c: "oxblood", f: "type", t: "No One Can Fire a President", ph: [0, 1], cs: "johnson", fx: {
        brk: "Without impeachment, a President who broke the law could stay in office until the next election, no matter what.",
        proof: "In 1868, Andrew Johnson stayed in office by one Senate vote. The House can charge, but removal needs two-thirds of the Senate.",
        other: "Some say impeachment is just politics since no President was ever removed. But the trial still makes the facts public." } },
      confirm: { l: "split", c: "charcoal", f: "serif", t: "Judges Picked by One Person", ph: [0, 1], cs: "bork", fx: {
        brk: "Without Senate confirmation, a President could put anyone on the Supreme Court for life, with no one able to say no.",
        proof: "In 1987, the Senate voted 58–42 to reject Robert Bork, Reagan's pick. Then the Senate confirmed Anthony Kennedy 97–0.",
        other: "Some say confirmation fights are too political and slow. But judges serve for life, so a check before they start matters." } },
      nixon: { l: "split", c: "navy", f: "type", t: "The Tapes That Stayed Hidden", ph: [0, 1], cs: "nixon", fx: {
        brk: "If courts couldn't give orders to a President, a President could hide evidence of a crime and nobody could make him hand it over.",
        proof: "In 1974, the Supreme Court ruled 8–0 that Nixon had to give up the Watergate tapes. One tape showed the cover-up. He resigned.",
        other: "Some say the President needs secrets to do the job. The Court agreed some privacy is real, but not in a criminal case." } },
      review: { l: "split", c: "paper", f: "serif", t: "Laws Nobody Can Stop", ph: [0, 1], cs: "lopez", fx: {
        brk: "Without judicial review, Congress could pass laws that break the Constitution and no court could throw them out.",
        proof: "In Lopez (1995), the Court ruled 5–4 that a gun at school isn't trade, so Congress's law went too far. Marbury (1803) started this power.",
        other: "Some say unelected judges shouldn't overrule elected lawmakers. But someone has to make sure laws follow the Constitution." } },
      retention: { l: "split", c: "forest", f: "bold", t: "Judges Voters Can't Touch", ph: [0, 1], cs: "varnum", fx: {
        brk: "Without retention votes, Iowa voters would have no direct way to remove an Iowa Supreme Court justice they think went too far.",
        proof: "After Varnum v. Brien (2009), about 54% of Iowa voters said no in 2010, and three justices lost their seats.",
        other: "Some say judges shouldn't lose jobs over one ruling, or they'll rule by what's popular. But voters say judges must answer to someone." } },
      itemveto: { l: "hero", c: "oxblood", f: "bold", t: "All or Nothing at the Statehouse", ph: [0], cs: "iowaveto", fx: {
        brk: "Without the item veto, Iowa's governor would have to sign a whole spending bill or veto all of it, even to stop one bad item.",
        proof: "Iowans added the item veto in 1968. The President doesn't have one: the Supreme Court struck down the line-item veto in 1998.",
        other: "Lawmakers worry the item veto gives the governor too much power over their budget. But they can still override with two-thirds." } },
      supremacy: { l: "split", c: "charcoal", f: "serif", t: "Fifty Countries, Not One", ph: [0, 1], cs: "iowaimm", fx: {
        brk: "Without the Supremacy Clause, when Iowa and federal laws clash, no law would win. Every state could make its own rules on national issues.",
        proof: "In 2024, Iowa made its own immigration crime. Federal courts blocked it because immigration is a national power.",
        other: "Some say states know their own people best. They still run schools, licenses, and elections. But national issues need one rule." } }
    },
    places: {
      override: {
        name: "The Veto Override", day: 1, years: "Article I", icon: "✋",
        pitch: "Congress can beat a President's veto. What if it couldn't?",
        photos: [
          { src: F("United_States_Senate_Floor.jpg"), cap: "The U.S. Senate chamber, where two-thirds must vote yes to override a veto" },
          { src: F("United_States_House_of_Representatives_chamber.jpg"), cap: "The U.S. House chamber. The House must also reach two-thirds." }
        ],
        facts: [
          "When Congress passes a bill, the President can veto it, or reject it, and send it back with the reasons in writing.",
          "Congress can override the veto with a two-thirds vote in BOTH the House and Senate. Then the bill becomes law anyway.",
          "Overrides are hard: of about 2,600 vetoes in U.S. history, only 112 were overridden.",
          "If Congress goes home and the President doesn't sign a bill within 10 days (not counting Sundays), it dies. That's a pocket veto.",
          "Article I, Section 7 of the Constitution: “If he approve he shall sign it, but if not he shall return it, with his Objections…”"
        ],
        wait: ["Two-thirds of the House is 290 of 435 members. Two-thirds of the Senate is 67 of 100."],
        extraWords: "veto override president congress two-thirds bill law",
        help: {"brk": "The check: two-thirds of the House AND the Senate can pass a bill the President vetoed. If it were gone, the President's veto would be final, so one person could block any law.", "proof": "Pick a case from the menu above. Its facts show up here.", "other": "The other side: the President is elected by the whole country, so some say a veto should be hard to beat. Others say overrides are so rare they barely matter."},
        backup: { std: "SS.9-12.Gov.4", kind: "Do the math", t: "A President vetoes a bill. To override, 60 senators and 300 House members vote yes. What happens?", o: ["The veto stands, because the Senate needed 67", "The bill becomes law, because both houses had a majority", "The bill goes back to the President for a second try", "The Supreme Court decides because the vote was split"] },
        q: [
          { std: "SS.9-12.Gov.4", kind: "What if?", t: "Pretend the override is gone. 80 senators and 400 House members pass a bill. The President vetoes it. What happens?", o: ["The bill is dead, even though most of Congress wanted it", "The bill becomes law because most of Congress voted yes", "The Supreme Court decides if the bill becomes law", "The bill goes to the 50 states for a vote"], why: "With no override, one person's veto beats 480 lawmakers." },
          { std: "SS.9-12.Gov.4", kind: "Read the numbers", t: "Only 112 of about 2,600 vetoes were ever overridden. What does that tell you about this check?", o: ["Two-thirds of both houses is very hard to reach", "Most Presidents have never vetoed a single bill", "Congress overrides almost every veto it dislikes", "Courts throw out most vetoes before Congress votes"], why: "The bar is high on purpose: a veto stands unless Congress strongly agrees." }
        ]
      },
      purse: {
        name: "The Power of the Purse", day: 1, years: "Article I", icon: "💵",
        pitch: "Only Congress can spend the money. What if the President could?",
        photos: [
          { src: F("United_States_Capitol_west_front_edit2.jpg"), cap: "The U.S. Capitol, where Congress votes on every dollar the government spends" },
          { src: F("John_Vanderlyn_-_James_Madison_-_Google_Art_Project.jpg"), cap: "James Madison, who called the purse the people's strongest “weapon” (painting by John Vanderlyn)" }
        ],
        facts: [
          "The Constitution says no money leaves the Treasury unless Congress passes a law to spend it. That is the power of the purse.",
          "Spending laws are called appropriations. A President can ask for money, but only Congress can approve it.",
          "If Congress and the President can't agree on spending, parts of the government run out of money and close. That is a shutdown.",
          "From Oct. 1 to Nov. 12, 2025, the whole government shut down for 43 days, the longest ever.",
          "James Madison called the purse “the most complete and effectual weapon” the people's representatives have (Federalist No. 58, 1788)."
        ],
        wait: ["In 2026, the Department of Homeland Security alone shut down for a record 76 days."],
        extraWords: "spend spending money purse appropriation shutdown congress president treasury",
        help: {"brk": "The check: only Congress can approve spending (appropriations). If it were gone, the President could spend tax money on anything with no vote.", "proof": "Pick a case from the menu above. Its facts show up here.", "other": "The other side: shutdowns close offices and leave federal workers unpaid, so some say money fights hurt regular Americans more than politicians."},
        backup: { std: "SS.9-12.Gov.6", kind: "What happens next?", t: "The deadline passes and Congress and the President still haven't agreed on a spending law. What happens?", o: ["Parts of the government run out of money and close", "The President keeps spending money without a vote", "The Supreme Court writes the budget for them", "The 50 states pay the federal government's bills"] },
        q: [
          { std: "SS.9-12.Gov.6", kind: "What if?", t: "A President wants a new military base. Congress refuses to pay for it. Under the Constitution, what can the President do?", o: ["Nothing, until Congress passes a law to spend the money", "Sign an executive order that pays for the base", "Take the money straight out of the Treasury", "Ask the Supreme Court to order the payment"], why: "No money leaves the Treasury without a law from Congress." },
          { std: "SS.9-12.Gov.4", kind: "Why it matters", t: "Why would Madison call control of money a “weapon”?", o: ["Congress can stop a plan just by refusing to fund it", "Congress can use money to arrest officials", "Money lets Congress strike down court rulings", "The President hands out money to win votes"], why: "No funding means the plan can't happen. That's real power." }
        ]
      },
      impeach: {
        name: "Impeachment", day: 1, years: "Article I", icon: "⚖️",
        pitch: "Congress can charge and remove a President. What if it couldn't?",
        photos: [
          { src: F("Andrew_Johnson_impeachment_trial.jpg"), cap: "The Senate trial of President Andrew Johnson, 1868 (Harper's Weekly)" },
          { src: F("United_States_Senate_Floor.jpg"), cap: "The Senate chamber, where impeachment trials are held" }
        ],
        facts: [
          "Impeachment means formally charging an official with serious wrongdoing. The House impeaches by a simple majority.",
          "Then the Senate holds a trial. It takes two-thirds of senators to remove someone from office.",
          "Three Presidents have been impeached: Andrew Johnson (1868), Bill Clinton (1998), and Donald Trump (2019 and 2021).",
          "The Senate acquitted all of them, or found them not guilty. None was removed.",
          "Federal judges can be impeached too. Only 8 have ever been impeached and removed."
        ],
        wait: ["In 1868, 35 senators voted to remove Andrew Johnson. Removal needed 36. He stayed by one vote."],
        extraWords: "impeach impeachment senate trial remove removal house president",
        help: {"brk": "The check: the House can impeach (charge) an official, and the Senate can remove them with two-thirds. If it were gone, a President or judge who broke the law could stay in office.", "proof": "Pick a case from the menu above. Its facts show up here.", "other": "The other side: some say impeachment gets used for politics, since the party that runs the House decides whether to charge. Others say the trial still puts the facts in public."},
        backup: { std: "SS.9-12.Gov.4", kind: "Do the math", t: "After an impeachment, the Senate votes 60–40 to remove the President. What happens?", o: ["The President stays, because removal needs 67 votes", "The President is removed, because most senators said yes", "The House has to vote one more time first", "The Vice President breaks the tie and decides"] },
        q: [
          { std: "SS.9-12.Gov.4", kind: "What happens next?", t: "The House votes 230–200 to impeach a President. What happens next?", o: ["The Senate holds a trial to decide on removal", "The President is removed from office that day", "The Supreme Court holds the trial instead", "Voters decide in a special election"], why: "The House charges. The Senate decides." },
          { std: "SS.9-12.Gov.4", kind: "Read the evidence", t: "Three Presidents were impeached and none was removed. What does that show about this check?", o: ["Removal needs two-thirds of the Senate, which is very hard to get", "Impeachment is only a warning and can't remove anyone", "The House has never actually voted to impeach anyone", "Courts overturned each removal vote afterward"], why: "The check exists, but the bar for removal is set very high." }
        ]
      },
      confirm: {
        name: "Senate Confirmation", day: 1, years: "Article II", icon: "🗳️",
        pitch: "The Senate has to approve judges. What if the President picked alone?",
        photos: [
          { src: F("Reagan_with_Robert_Bork_1987.jpg"), cap: "President Reagan meets Robert Bork, his Supreme Court pick, at the White House, 1987" },
          { src: F("Courtroom_in_U.S._Supreme_Court_from_rear.jpg"), cap: "The U.S. Supreme Court courtroom. Justices can serve for life." }
        ],
        facts: [
          "The President picks federal judges and Cabinet members, but the Senate must confirm, or approve, them by majority vote.",
          "Federal judges serve during “good behavior,” so they can keep the job for life.",
          "The Senate Judiciary Committee holds hearings on judge picks before the whole Senate votes.",
          "In 1987, President Reagan picked Robert Bork for the Supreme Court. The Senate voted 58–42 to reject him.",
          "The Senate also must approve treaties, by a two-thirds vote."
        ],
        wait: ["After Bork lost, Reagan picked Anthony Kennedy. The Senate confirmed him 97–0."],
        extraWords: "senate confirm confirmation judge judges supreme court president pick life",
        help: {"brk": "The check: the Senate must approve the President's picks for judges and the Cabinet. If it were gone, a President could pick anyone, and federal judges serve for life.", "proof": "Pick a case from the menu above. Its facts show up here.", "other": "The other side: some say confirmation fights have gotten too political and slow. Others say a lifetime job deserves a tough check first."},
        backup: { std: "SS.9-12.Gov.7", kind: "What happens next?", t: "The Senate votes 45–55 on a President's Supreme Court pick. What happens?", o: ["The pick is rejected, and the President must choose someone else", "The pick joins the Court, because the President chose them", "The House of Representatives votes next to break it", "The pick serves one year on the Court as a test"] },
        q: [
          { std: "SS.9-12.Gov.7", kind: "What if?", t: "With no Senate confirmation, what could a President do when a Supreme Court seat opens?", o: ["Put anyone there for life, and no one could say no", "Nothing, because voters elect Supreme Court justices", "Only pick someone the House of Representatives approves", "Pick a justice who serves until the next election"], why: "The Senate vote is the only check before a lifetime job starts." },
          { std: "SS.9-12.Gov.4", kind: "Why it matters", t: "Why does a check BEFORE a judge starts matter so much?", o: ["Judges serve for life, so a bad pick is hard to undo", "Judges can be fired any time by the President", "Judges only serve until the next President takes over", "The Senate can overturn a judge's rulings later"], why: "Life terms mean the Senate vote is the main moment to say no." }
        ]
      },
      nixon: {
        name: "Courts Over the President", day: 2, years: "1952 · 1974", icon: "📼",
        pitch: "The Court made Nixon hand over the tapes. What if it couldn't?",
        photos: [
          { src: F("Letter_of_Resignation_of_Richard_M._Nixon,_1974.jpg"), cap: "Nixon's one-line resignation letter, Aug. 9, 1974 (National Archives)" },
          { src: F("Watergate_complex.jpg"), cap: "The Watergate building in Washington, D.C., where the 1972 break-in happened" },
          { src: F("HugoLaFayetteBlack.jpg"), cap: "Justice Hugo Black, who wrote the 1952 steel mill ruling against President Truman" }
        ],
        facts: [
          "Judicial review is a court's power to decide if laws and government actions follow the Constitution.",
          "In 1952, during the Korean War, President Truman took over steel mills to keep them running. The Court ruled 6–3 against him. Justice Hugo Black wrote that the President is not “to be a lawmaker.”",
          "In 1972, men working for Nixon's re-election broke into Democratic offices at the Watergate building.",
          "Nixon had secretly taped his White House talks. He refused to hand over the tapes, claiming executive privilege (the right to keep a President's talks secret).",
          "On July 24, 1974, the Court ruled 8–0 that he must. One tape showed Nixon approved slowing the FBI's investigation. He resigned on August 9."
        ],
        wait: ["The Chief Justice who wrote the ruling against Nixon, Warren Burger, was picked by Nixon himself."],
        extraWords: "court courts supreme nixon tapes watergate truman steel president judicial review ruled",
        help: {"brk": "The check: courts can rule that a President's action breaks the Constitution and order him to follow the law. If it were gone, a President could ignore the law and hide evidence.", "proof": "Pick a case from the menu above. Its facts show up here.", "other": "The other side: Nixon said a President needs private talks to do the job (executive privilege). The Court agreed privilege is real, just not more important than evidence in a criminal trial."},
        backup: { std: "SS.9-12.Gov.8", kind: "Apply it", t: "A President refuses a court order to hand over evidence for a criminal trial. Using U.S. v. Nixon, who wins?", o: ["The court, because evidence in a criminal case beats a general need for secrecy", "The President, because courts can never give a President orders", "The President, because executive privilege always wins", "Neither one, because only Congress can settle it"] },
        q: [
          { std: "SS.9-12.Gov.8", kind: "What if?", t: "Pretend courts could never give orders to a President. What most likely happens in 1974?", o: ["Nixon keeps the tapes, and the cover-up stays hidden", "Congress has to hand over the tapes instead", "The FBI forces Nixon to give up the tapes", "Nothing changes, because Nixon resigns anyway"], why: "The tapes were the proof. Without the Court's order, Nixon could keep them." },
          { std: "SS.9-12.Gov.7", kind: "Apply it", t: "Truman said a war emergency let him take over the steel mills. Why did the Court say no?", o: ["Making rules like that is Congress's job, not the President's", "Presidents are never allowed to act during a war", "Steel mills are owned and run by the states", "The Court ruled that the Korean War was illegal"], why: "The President carries out laws. He doesn't make them, even in a war." }
        ]
      },
      review: {
        name: "Striking Down Laws", day: 2, years: "1803 · 1995", icon: "📜",
        pitch: "Courts can throw out a law of Congress. What if they couldn't?",
        photos: [
          { src: F("John_Marshall_by_Henry_Inman,_1832.jpg"), cap: "Chief Justice John Marshall, who wrote Marbury v. Madison (painting by Henry Inman, 1832)" },
          { src: F("Marbury.jpg"), cap: "William Marbury, whose lawsuit started judicial review (portrait by James Peale)" },
          { src: F("Panorama_of_United_States_Supreme_Court_Building_at_Dusk.jpg"), cap: "The U.S. Supreme Court Building in Washington, D.C." }
        ],
        facts: [
          "In 1803, in Marbury v. Madison, Chief Justice John Marshall ruled that a law of Congress broke the Constitution, so the Court struck it down.",
          "It was the first time the Court threw out a law of Congress. Marshall wrote that it is the courts' job “to say what the law is.”",
          "In 1990, Congress made having a gun in a school zone a federal crime. It used its power to regulate commerce, or trade between states.",
          "In 1995, in United States v. Lopez, the Court ruled 5–4 that a gun at a local school is not trade, and struck down the law.",
          "Texas had its own law against guns at school, so states could still act."
        ],
        wait: ["Lopez was a high school senior in San Antonio, Texas, when he brought a hidden handgun to school in 1992."],
        extraWords: "court courts supreme judicial review strike struck law laws congress constitution marbury lopez",
        help: {"brk": "The check: courts can strike down laws that break the Constitution (judicial review). If it were gone, Congress could pass any law and no court could stop it.", "proof": "Pick a case from the menu above. Its facts show up here.", "other": "The other side: judges aren't elected, so some say they shouldn't overrule elected lawmakers. In Lopez, Justice Breyer said gun violence hurts the economy, so Congress should be able to act."},
        backup: { std: "SS.9-12.Gov.8", kind: "Apply it", t: "Lawmakers pass a law banning newspapers from criticizing the governor. Someone sues. What can a court do?", o: ["Rule it unconstitutional, so it can't be enforced", "Nothing, because only lawmakers can change a law", "Rewrite the law so that it is fair to newspapers", "Arrest the lawmakers who voted for the law"] },
        q: [
          { std: "SS.9-12.Gov.8", kind: "What if?", t: "Congress passes a law the Constitution doesn't allow. Without judicial review, who could stop it?", o: ["No court could; the law stays unless Congress changes it", "The Supreme Court would strike it down anyway", "Each state would vote on whether to keep it", "The Vice President would cancel it in the Senate"], why: "Judicial review is the only way a court can throw out a law." },
          { std: "SS.9-12.Gov.6", kind: "Apply it", t: "In Lopez, why did it matter that the Court said a gun at school is NOT trade?", o: ["Congress can only use the powers the Constitution gives it", "No government is allowed to make any gun laws", "Only the President can make laws about schools", "The President had already vetoed the law"], why: "Congress used its trade power. If it's not trade, Congress had no power to pass it." }
        ]
      },
      retention: {
        name: "Iowa's Retention Vote", day: 3, years: "2009 · 2010", icon: "✅",
        pitch: "Iowa voters can remove state judges. What if they couldn't?",
        photos: [
          { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Iowa_Judicial_Branch_Building_Des_Moines_2019-1925.jpg/1280px-Iowa_Judicial_Branch_Building_Des_Moines_2019-1925.jpg", cap: "The Iowa Judicial Branch Building in Des Moines, home of the Iowa Supreme Court" },
          { src: F("ES&S_M100_precinct-count_ballot_scanner.jpg"), cap: "A ballot scanner like the ones Iowans use on Election Day (photo by Douglas W. Jones)" }
        ],
        facts: [
          "Iowa uses merit selection: a commission of 17 Iowans sends the governor 3 names, and the governor must pick one judge.",
          "After at least a year, the new judge faces a retention election. Voters mark yes or no on keeping the judge. No one runs against them.",
          "In 2009, the Iowa Supreme Court ruled 7–0 in Varnum v. Brien that a law limiting marriage to a man and a woman broke the Iowa Constitution.",
          "In 2010, three of those justices were up for retention. About 54–55% voted no, and all three lost their seats.",
          "Federal judges never face a vote like this. They serve for life."
        ],
        wait: ["Voters almost always vote yes to keep Iowa judges. 2010 was the first time Iowa voters removed Supreme Court justices."],
        extraWords: "iowa voters vote judge judges justices retention supreme court remove varnum",
        help: {"brk": "The check: Iowa voters vote yes or no on keeping each judge. If it were gone, voters would have no direct way to remove an Iowa judge.", "proof": "Pick a case from the menu above. Its facts show up here.", "other": "The other side: the yes side in 2010 said judges shouldn't lose their jobs over one ruling. The no side said judges must be accountable (answerable) to voters."},
        backup: { std: "SS.9-12.Gov.18", kind: "What happens next?", t: "An Iowa Supreme Court justice is on the retention ballot, and 52% of voters mark no. What happens?", o: ["The justice loses the seat, and a new justice is picked by merit selection", "The justice stays, because no one ran against them", "The justice and the top challenger go to a runoff", "Iowa lawmakers vote on whether the justice stays"] },
        q: [
          { std: "SS.9-12.Gov.18", kind: "What if?", t: "If Iowa had no retention votes, how could voters check an Iowa Supreme Court justice?", o: ["They'd have no direct way to remove the justice", "They'd elect a new justice in a two-person race", "They'd ask the President to remove the justice", "They'd vote out the governor who picked the justice"], why: "The retention vote is voters' own direct check on Iowa judges." },
          { std: "SS.9-12.Gov.4", kind: "See both sides", t: "In 2010, the yes side said judges shouldn't lose their jobs over one ruling. What were they worried about?", o: ["Judges might rule by what's popular instead of by the law", "Judges would start getting paid much more money", "Voters would have to pick judges in big campaigns", "The governor would lose the power to pick judges"], why: "That's the tradeoff: judges who answer to voters might fear unpopular rulings." }
        ]
      },
      itemveto: {
        name: "Iowa's Item Veto", day: 3, years: "1968 · 2027", icon: "✂️",
        pitch: "Iowa's governor can cross out one line. What if the governor couldn't?",
        photos: [
          { src: F("Iowa_State_Capitol_2019-1963.jpg"), cap: "The Iowa State Capitol in Des Moines, home of the governor's office and the General Assembly" },
          { src: F("Iowa_Senate.JPG"), cap: "The Iowa Senate chamber, where lawmakers can override a governor's veto with two-thirds" }
        ],
        facts: [
          "Iowa's governor can sign or veto bills. Lawmakers can override a veto with two-thirds of each chamber.",
          "On spending bills, the governor has an item veto: the power to cross out one part and sign the rest.",
          "Iowans added the item veto to the Iowa Constitution in 1968.",
          "The President has no item veto. Congress gave the President a line-item veto, but in 1998 the Supreme Court struck it down.",
          "In January 2027, Rob Sand (D) becomes governor, and Republicans keep the General Assembly. That is divided government."
        ],
        wait: ["The 1968 Iowa Constitution says the governor “may disapprove any item of an appropriation bill.”"],
        extraWords: "iowa governor item veto spending bill lawmakers override two-thirds budget",
        help: {"brk": "The check: Iowa's governor can cross out one item in a spending bill and sign the rest, and lawmakers can override with two-thirds. If it were gone, the governor would have to take the whole bill or veto all of it.", "proof": "Pick a case from the menu above. Its facts show up here.", "other": "The other side: lawmakers worry the item veto lets the governor rewrite their budget one item at a time. Supporters say it stops wasteful spending without killing a whole bill."},
        backup: { std: "SS.9-12.Gov.18", kind: "What happens next?", t: "Iowa's governor item-vetoes a road project. Lawmakers want it back. What can they do?", o: ["Override it with two-thirds of each chamber", "Ask the President to cancel the item veto", "Pass it again with a simple majority the next day", "Nothing, because item vetoes can't be overridden"] },
        q: [
          { std: "SS.9-12.Gov.18", kind: "Apply it", t: "Iowa lawmakers pass a budget with 20 items. The governor likes 19. What can Iowa's governor do that the President can't?", o: ["Cross out the one item and sign the other 19", "Rewrite that item and sign the new version", "Send that one item to the Iowa Supreme Court", "Move that item's money to a different program"], why: "The item veto cuts a part. It can't rewrite or move money." },
          { std: "SS.9-12.Gov.4", kind: "What happens next?", t: "Starting in 2027, a Democratic governor and Republican lawmakers share power. Why will vetoes and overrides matter more?", o: ["Each side can block the other, so they must bargain or reach two-thirds", "The governor can now pass laws without the lawmakers", "Divided government ends the item veto for two years", "Lawmakers no longer need the governor to sign any bill"], why: "Divided government means checks get used, so bargaining matters." }
        ]
      },
      supremacy: {
        name: "Federalism + Supremacy", day: 3, years: "1984 · 2024", icon: "🗺️",
        pitch: "Federal law wins a clash with state law. What if it didn't?",
        photos: [
          { src: F("Interstate_380_Iowa_exit_0A_2007.jpg"), cap: "Interstate 380 near Iowa City, a highway built with federal money" },
          { src: F("United_States_Courthouse_-_Cedar_Rapids,_Iowa_01.jpg"), cap: "The federal courthouse in Cedar Rapids. Federal courts decide when state and national laws clash." }
        ],
        facts: [
          "Federalism splits power between the nation and the states. Reserved powers belong to states, like driver's licenses, schools, and running elections.",
          "If a state law and a national law clash, the Supremacy Clause says valid federal law wins.",
          "Drinking ages are a state power. But in 1984, Congress said it would cut highway money for states under 21. Every state, Iowa included, went to 21.",
          "In 2024, Iowa made it a state crime for some people who had been deported to come back.",
          "Federal courts blocked Iowa's law, saying immigration is a national power."
        ],
        wait: ["No federal law says “the drinking age is 21.” The money did it."],
        extraWords: "federal state states iowa national supremacy clause law clash federalism immigration highway",
        help: {"brk": "The check: the Supremacy Clause says valid federal law wins when state and national laws clash. If it were gone, every state could follow its own rules on national issues.", "proof": "Pick a case from the menu above. Its facts show up here.", "other": "The other side: Iowa leaders said the state was helping enforce the law. Some say states know their own people best and shouldn't be pushed around with federal money."},
        backup: { std: "SS.9-12.Gov.9", kind: "Sort it", t: "Which of these is a reserved power that belongs to Iowa, not the national government?", o: ["Running elections and issuing driver's licenses", "Printing money for the whole country", "Declaring war on another country", "Making treaties with other nations"] },
        q: [
          { std: "SS.9-12.Gov.9", kind: "What if?", t: "Without the Supremacy Clause, what could happen when Iowa and federal immigration laws clash?", o: ["Each state could enforce its own rules, and no one law would win", "Federal law would still win every single time", "The President would pick which law wins each time", "Iowa would have to leave the United States"], why: "The Supremacy Clause is what says which law wins." },
          { std: "SS.9-12.Gov.9", kind: "Apply it", t: "How did Congress get every state to a drinking age of 21 without a law that directly ordered it?", o: ["It threatened to cut their highway money", "The Supreme Court ordered every state to change", "The President signed an executive order", "It added a new amendment to the Constitution"], why: "Money with strings attached is a big federal tool." }
        ]
      }
    },
    links: {}
  };
})();
