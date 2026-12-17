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
    // Pick Your Format (Fynn 12-16: "fix the others" after the Gap Report pilot). Same boxes, checks, and grading.
    formats: true,
    formatEdition: "Unit 6 special issue",
    formatRelease: "in theaters January 4",
    formatTag: "#Government",
    formatBoxes: "what breaks, your real case, the other side",
    formatNames: {
      mag: ["CHECKS", "THE BALANCE", "POWER WATCH", "CAPITOL"],
      news: ["The Daily Balance", "The Capitol Ledger", "The Branch Report", "The Checks Times"],
      insta: ["@check.the.power", "@balance.watch", "@three.branches", "@power.check"],
      movie: ["Three Branch Pictures", "Gavel & Dome Pictures", "Balance Studios", "Gavel Pictures"]
    },
    formatLabels: {
      mag: ["Cover story", "The real case", "The debate"], protest: ["If this check were gone", "Real-case proof", "They say / we say"],
      insta: ["🧵 What breaks", "📊 Receipts", "💬 The other side"], movie: ["The plot", "Based on a true case", "The twist"],
      news: ["The story", "The case", "Opinion"]
    },
    formatHints: {
      mag: ["Cover line: what goes wrong if this check disappears?", "Inside story: the real case that proves it.", "The debate page: what the other side says, and your answer."],
      protest: ["Warn the crowd: who gets too much power, and what could they do?", "Give the crowd your proof: the real case from class.", "Some people want this check gone. Answer them like you're on the mic."],
      insta: ["Explain it like you're telling a friend: what breaks?", "Drop the receipts: the case from class and what happened.", "Answer the comment that says the check should go."],
      movie: ["The plot: one branch gets power nobody can stop. What happens?", "Based on a true case: which one, and what happened?", "The twist: someone wants the check gone. Answer them."],
      news: ["Breaking news: what happens the day this check disappears?", "Report the real case like a reporter.", "Opinion column: answer the other side."]
    },
    formatTitlePh: { mag: "Like: No One Can Stop the President", protest: "Like: Keep the Override!", insta: "Like: Imagine a president nobody can stop", movie: "Like: The Last Word", news: "Like: Override Fails; Veto Stands" },
    formatTags: { override: "#VetoOverride #Congress", purse: "#PowerOfThePurse #Shutdown", impeach: "#Impeachment #Congress", confirm: "#Senate #SupremeCourt",
      nixon: "#Watergate #USvNixon", review: "#JudicialReview #Courts", retention: "#IowaCourts #RetentionVote", itemveto: "#ItemVeto #IowaGov", supremacy: "#Federalism #SupremacyClause" },
    // Case bank (Fynn 12-04: "give them the option to pick their own case we learned about that fits").
    // Every case is from Fynn's Government decks. fits = the checks this case really shows. Picking one that doesn't fit = "Not a fit, try again".
    cases: {
      vetoes:    { name: "112 overrides out of about 2,600 vetoes", year: "all of U.S. history", unit: "Unit 4 · Congress", fits: ["override"], notes: ["About 2,600 vetoes in U.S. history", "Only 112 were overridden by two-thirds of both houses", "So about 1 out of every 23 vetoes gets beaten", "Article I, Section 7: the President must send back his objections in writing"], ask: ["What do those numbers say about how strong a veto is?", "What does it take for Congress to win anyway?"], sum: "Presidents have vetoed about 2,600 bills. Congress overrode only 112 of them with a two-thirds vote in both houses." },
      shut25:    { name: "The 2025 shutdown", year: "2025", unit: "Unit 4 · Congress", fits: ["purse"], notes: ["Oct. 1 – Nov. 12, 2025: 43 days, the longest full shutdown ever", "Cause: Congress and the President couldn't agree on a spending law", "Democrats wanted to extend help paying for health insurance; Republicans wanted to reopen the government first", "Offices and parks closed; many federal workers went unpaid"], ask: ["Who had the power here, and how did they use it?", "What does this case prove about who controls the money?"], sum: "From Oct. 1 to Nov. 12, 2025, the whole government shut down for 43 days, the longest ever, because Congress and the President couldn't agree on spending." },
      shut26:    { name: "The Homeland Security shutdown", year: "2026", unit: "Unit 4 · Congress", fits: ["purse"], notes: ["2026: Congress didn't pass Homeland Security's spending", "That one department shut down for a record 76 days", "Shows Congress can fund some parts of government and not others", "Only Congress can turn the money back on"], ask: ["Why would Congress hold back one department's money?", "What does this show about the power of the purse?"], sum: "In 2026, Congress didn't pass Homeland Security's spending, and that department alone shut down for a record 76 days." },
      johnson:   { name: "Andrew Johnson's impeachment", year: "1868", unit: "Unit 6 · Checks", fits: ["impeach"], notes: ["1868: the House impeached President Andrew Johnson", "Senate trial: 35 voted to remove him; 36 were needed", "He stayed in office by ONE vote", "Shows the House charges, but the Senate decides"], ask: ["Why does removal need two-thirds, not just a majority?", "What would have happened with a simple-majority rule?"], sum: "The House impeached President Andrew Johnson. In the Senate trial, 35 voted to remove him, one short of the 36 needed, so he stayed." },
      clintrump: { name: "The Clinton and Trump impeachments", year: "1998 · 2019 · 2021", unit: "Unit 5 · President", fits: ["impeach"], notes: ["House impeached Bill Clinton (1998) and Donald Trump (2019 and 2021)", "Each time, the Senate acquitted (found not guilty)", "Removal needs two-thirds of the Senate", "The trials made the evidence public either way"], ask: ["If no one was removed, did the check still do anything?", "Why is two-thirds so hard to reach in today's Senate?"], sum: "The House impeached Bill Clinton (1998) and Donald Trump (2019 and 2021). The Senate acquitted them each time, because removal needs two-thirds." },
      bork:      { name: "Robert Bork's nomination", year: "1987", unit: "Unit 6 · Checks", fits: ["confirm"], notes: ["1987: President Reagan nominated Robert Bork to the Supreme Court", "Senate Judiciary hearings, then a full Senate vote", "The Senate rejected him, 58–42", "Reagan then nominated Anthony Kennedy, confirmed 97–0"], ask: ["What does the 58–42 vote show the Senate can do?", "Why might the second pick have passed so easily?"], sum: "President Reagan picked Robert Bork for the Supreme Court. The Senate voted 58–42 to reject him. Reagan then picked Anthony Kennedy, confirmed 97–0." },
      nixon:     { name: "United States v. Nixon", year: "1974", unit: "Unit 5 · President", fits: ["nixon"], notes: ["1972: men working for Nixon's re-election broke into Democratic offices at the Watergate", "Nixon had secret White House tapes and refused to hand them over (executive privilege)", "July 24, 1974: Supreme Court ruled 8–0 that he must; the Chief Justice was a Nixon pick", "A tape showed the cover-up; Nixon resigned Aug. 9, 1974"], ask: ["Which branch checked which branch here?", "What would have stayed hidden without the Court's order?"], sum: "Nixon refused to hand over his Watergate tapes. The Supreme Court ruled 8–0 that he must. One tape showed the cover-up, and he resigned 16 days later." },
      steel:     { name: "The Steel Seizure Case", year: "1952", unit: "Unit 5 · President", fits: ["nixon"], notes: ["1952, during the Korean War: President Truman took over the steel mills to keep them running", "The Court ruled 6–3 against him (the Steel Seizure Case)", "Justice Hugo Black: the President carries out laws; he is not “to be a lawmaker”", "Even a war emergency didn't give the President that power"], ask: ["Why didn't a war emergency change the answer?", "Whose job would it have been to allow a takeover like that?"], sum: "During the Korean War, President Truman took over the steel mills. The Court ruled 6–3 against him: the President carries out laws, he doesn't make them." },
      immunity:  { name: "Trump v. United States", year: "2024", unit: "Unit 5 · President", fits: ["nixon"], notes: ["2023: former President Trump was charged with trying to overturn the 2020 election; he pleaded not guilty", "July 1, 2024: the Court ruled 6–3", "Full immunity for core powers, strong protection for official acts, NONE for unofficial acts", "Roberts: “The President is not above the law.” Sotomayor (dissent): the President is now “a king above the law”"], ask: ["Does this ruling make courts a stronger or weaker check on Presidents? Explain.", "Why did the justices disagree so strongly?"], sum: "The Court ruled 6–3 that a President has immunity for official acts but none for unofficial acts. Roberts wrote, “The President is not above the law.” Sotomayor dissented." },
      ghostguns: { name: "Bondi v. VanderStok (ghost guns)", year: "2025", unit: "Unit 6 · Checks", fits: ["nixon"], notes: ["The ATF is an agency in the executive branch", "2022: ATF rule said ghost-gun kit sellers need serial numbers and background checks", "Sellers sued: the agency stretched Congress's 1968 law too far", "2025: Court ruled 7–2 the rule fit the law and could stand"], ask: ["Which branch checked the agency here, and how?", "Does a check still count when the court says the action was OK?"], sum: "The ATF, an executive agency, made a rule for ghost-gun kits. Sellers sued. The Court checked whether the rule fit Congress's law and ruled 7–2 that it could stand." },
      marbury:   { name: "Marbury v. Madison", year: "1803", unit: "Unit 3 · Courts", fits: ["review"], notes: ["1801: Adams appointed William Marbury a judge; Madison refused to deliver his papers", "Marbury sued at the Supreme Court", "1803: Chief Justice Marshall said the law letting him sue there broke the Constitution, and struck it down", "First time the Court threw out a law of Congress = judicial review begins"], ask: ["Why is this case the start of the courts' power to check Congress?", "What would courts look like today without it?"], sum: "Chief Justice John Marshall ruled that a law of Congress broke the Constitution and struck it down: the first time the Court threw out a law of Congress." },
      lopez:     { name: "United States v. Lopez", year: "1995", unit: "Unit 4 · Congress", fits: ["review"], notes: ["1990: Congress made having a gun in a school zone a federal crime", "Congress used its power to regulate trade between states", "1995: Court ruled 5–4 a gun at a local school isn't trade; law struck down", "Texas still had its own law against guns at school"], ask: ["How did the Court decide Congress went past its powers?", "Why does it matter that the state could still act?"], sum: "Congress made a gun in a school zone a federal crime using its trade power. The Court ruled 5–4 that a gun at school isn't trade and struck the law down." },
      raich:     { name: "Gonzales v. Raich", year: "2005", unit: "Unit 4 · Congress", fits: ["review"], notes: ["California allowed medical marijuana; the federal Controlled Substances Act banned it", "2002: federal agents destroyed a sick woman's six homegrown plants", "2005: Court ruled 6–3 Congress's trade power reaches homegrown plants", "The federal ban stood, even in states that allow it"], ask: ["Here the Court let Congress's law stand. Is that still a check? Explain.", "How is this different from Lopez?"], sum: "Two sick women grew marijuana that California allowed. The Court ruled 6–3 that Congress's trade power could still reach homegrown plants, so the federal ban stood." },
      tiktok:    { name: "TikTok v. Garland", year: "2025", unit: "Unit 6 · Checks", fits: ["review"], notes: ["April 2024: Congress passed and Biden signed a sell-or-ban law for TikTok", "TikTok and creators sued: it broke the First Amendment", "Jan. 17, 2025: Court upheld the law 9–0 to protect Americans' data", "Then the President delayed enforcing it several times"], ask: ["The Court reviewed the law and kept it. What does that show about judicial review?", "How did the President use his own power after the ruling?"], sum: "Congress passed a sell-or-ban law for TikTok. TikTok said it broke free speech. The Court reviewed the law and upheld it 9–0, to protect Americans' data." },
      brown:     { name: "Brown v. Board of Education", year: "1954", unit: "Unit 3 · Courts", fits: ["review"], notes: ["Plessy v. Ferguson (1896) allowed segregation if “separate but equal”", "1954: Court ruled 9–0 that separate schools are “inherently unequal”", "Brown overturned Plessy for public schools", "Courts struck down state segregation laws"], ask: ["Which government's laws did the Court check here?", "Why could only a court make this change so fast?"], sum: "The Court ruled 9–0 that separate schools are “inherently unequal,” striking down segregation in public schools and overturning Plessy v. Ferguson." },
      tinker:    { name: "Tinker v. Des Moines", year: "1969", unit: "Unit 3 · Courts", fits: ["review"], notes: ["Dec. 1965: Des Moines students wore black armbands against the Vietnam War", "The district had just banned armbands; they were suspended", "1969: Court ruled 7–2 for the students", "Schools can limit speech only if it would substantially disrupt learning"], ask: ["How did a court check a government (a school district) here?", "How does this case show up in YOUR school life?"], sum: "Des Moines students were suspended for black armbands against the Vietnam War. The Court ruled 7–2 that the school broke their First Amendment rights." },
      varnum:    { name: "Varnum v. Brien and the 2010 retention vote", year: "2009 · 2010", unit: "Unit 3 · Courts", fits: ["retention"], notes: ["2009: Iowa Supreme Court ruled 7–0 in Varnum v. Brien that a marriage law broke the Iowa Constitution", "2010: three of those justices were on the retention ballot", "About 54–55% of voters said no; all three lost their seats", "First time Iowa voters removed Supreme Court justices"], ask: ["Who checked whom here: the court checking the law, or voters checking the court? Both?", "What message did the 2010 vote send to judges?"], sum: "The Iowa Supreme Court ruled 7–0 in 2009 that a marriage law broke the Iowa Constitution. In 2010, about 54–55% of voters said no, and three justices lost their seats." },
      iowaveto:  { name: "Iowa adds the item veto", year: "1968", unit: "Unit 5 · President", fits: ["itemveto"], notes: ["1968: Iowans amended their constitution", "The governor “may disapprove any item of an appropriation bill”", "Cross out an item, sign the rest", "Lawmakers can override with two-thirds of each chamber"], ask: ["Why might Iowans want the governor to have this power?", "How does the override keep it from going too far?"], sum: "Iowans changed their constitution so the governor can cross out any item of a spending bill and sign the rest. Lawmakers can override with two-thirds." },
      lineitem:  { name: "The line-item veto struck down", year: "1998", unit: "Unit 4 · Congress", fits: ["itemveto", "review"], notes: ["Congress gave the President a line-item veto", "1998: the Supreme Court struck it down", "So the President must sign or veto a whole bill", "Iowa's governor still has an item veto under the Iowa Constitution"], ask: ["Why might the Court say Congress can't give this power away?", "Is it fair that a governor has a power the President can't have?"], sum: "Congress gave the President a line-item veto, but in 1998 the Supreme Court struck it down. So the President has none, while Iowa's governor does." },
      iowaimm:   { name: "Iowa's 2024 immigration law", year: "2024", unit: "Unit 6 · Checks", fits: ["supremacy"], notes: ["2024: Iowa made it a state crime for some people who had been deported to come back", "Iowa said it was helping enforce the law", "Federal courts blocked it: immigration is a national power", "As of Nov. 2026, the Supreme Court hadn't decided whether to take the case"], ask: ["Which rule decided who wins when Iowa and the nation clash?", "Why would immigration be a national power instead of a state one?"], sum: "Iowa made it a state crime for some deported people to come back. Federal courts blocked the law, saying immigration is a national power." },
      drink:     { name: "The drinking age of 21", year: "1984", unit: "Unit 6 · Checks", fits: ["supremacy"], notes: ["Drinking age = a state power", "1984: Congress said it would cut highway money for states under 21", "Every state, Iowa included, went to 21", "No federal law directly orders a drinking age of 21"], ask: ["Was that a fair use of federal power, or a way around state power?", "What does this show about money as a tool?"], sum: "Drinking ages are a state power, but Congress said it would cut highway money for states under 21. Every state, Iowa included, went to 21." }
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
    "The Senate rejects the President's Supreme Court pick",
    "Iowa sets its own age for getting a driver's license",
    "Voters in Marion elect a new mayor for their city",
    "A city council passes a new nighttime curfew for teens"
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
    "The Cabinet, by taking a group vote",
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
    "Sign an executive order to direct agencies",
    "Declare war on a country that attacked an ally",
    "Spend tax money that Congress never approved",
    "Approve a trade treaty with another country"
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
    "It can't be enforced by the government anymore",
    "It goes back to the President to sign again",
    "It stays, but people can choose to ignore it",
    "It goes to the voters to decide in the next election"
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
    "Printing U.S. money",
    "Running Iowa schools",
    "Signing treaties"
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
    "They win an election against another lawyer",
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
              ["3. Make the poster", "Pick what you make (poster, magazine, sign, post, movie poster, or front page). Then 3 short boxes: what breaks, a real case YOU pick, the other side.", "17 min"],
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
      override: { fm: "movie", mh: 0, l: "split", c: "navy", f: "bold", t: "The President Gets the Last Word", ph: [0, 1], cs: "vetoes", fx: {
        brk: "Without the override, a veto would be final. A President could kill any bill, even one almost all of Congress wanted, and become a one-person lawmaker.",
        proof: "Of about 2,600 vetoes, only 112 were overridden. Overrides are rare, but they let two-thirds of Congress beat one President.",
        other: "Some say overrides are pointless since they almost never happen. But even the threat of one makes Presidents bargain." } },
      purse: { fm: "protest", mh: 0, l: "hero", c: "forest", f: "serif", t: "A President With a Blank Check", ph: [0], cs: "shut25", fx: {
        brk: "Without the power of the purse, a President could spend tax money on anything with no vote. Congress would lose its strongest weapon.",
        proof: "In the 43-day shutdown of 2025, Congress and the President fought over money. Only Congress can approve spending, so it had a real say.",
        other: "Some say shutdowns hurt workers, so Congress should lose this power. But a blank check would hurt the country more." } },
      impeach: { fm: "news", mh: 0, l: "split", c: "oxblood", f: "type", t: "No One Can Fire a President", ph: [0, 1], cs: "johnson", fx: {
        brk: "Without impeachment, a President who broke the law could stay in office until the next election, no matter what.",
        proof: "In 1868, Andrew Johnson stayed in office by one Senate vote. The House can charge, but removal needs two-thirds of the Senate.",
        other: "Some say impeachment is just politics since no President was ever removed. But the trial still makes the facts public." } },
      confirm: { fm: "mag", mh: 0, l: "split", c: "charcoal", f: "serif", t: "Judges Picked by One Person", ph: [0, 1], cs: "bork", fx: {
        brk: "Without Senate confirmation, a President could put anyone on the Supreme Court for life, with no one able to say no.",
        proof: "In 1987, the Senate voted 58–42 to reject Robert Bork, Reagan's pick. Then the Senate confirmed Anthony Kennedy 97–0.",
        other: "Some say confirmation fights are too political and slow. But judges serve for life, so a check before they start matters." } },
      nixon: { fm: "news", mh: 1, l: "split", c: "navy", f: "type", t: "The Tapes That Stayed Hidden", ph: [0, 1], cs: "nixon", fx: {
        brk: "If courts couldn't give orders to a President, a President could hide evidence of a crime and nobody could make him hand it over.",
        proof: "In 1974, the Supreme Court ruled 8–0 that Nixon had to give up the Watergate tapes. One tape showed the cover-up. He resigned.",
        other: "Some say the President needs secrets to do the job. The Court agreed some privacy is real, but not in a criminal case." } },
      review: { fm: "insta", mh: 0, l: "split", c: "paper", f: "serif", t: "Laws Nobody Can Stop", ph: [0, 1], cs: "lopez", fx: {
        brk: "Without judicial review, Congress could pass laws that break the Constitution and no court could throw them out.",
        proof: "In Lopez (1995), the Court ruled 5–4 that a gun at school isn't trade, so Congress's law went too far. Marbury (1803) started this power.",
        other: "Some say unelected judges shouldn't overrule elected lawmakers. But someone has to make sure laws follow the Constitution." } },
      retention: { fm: "mag", mh: 1, l: "split", c: "forest", f: "bold", t: "Judges Voters Can't Touch", ph: [0, 1], cs: "varnum", fx: {
        brk: "Without retention votes, Iowa voters would have no direct way to remove an Iowa Supreme Court justice they think went too far.",
        proof: "After Varnum v. Brien (2009), about 54% of Iowa voters said no in 2010, and three justices lost their seats.",
        other: "Some say judges shouldn't lose jobs over one ruling, or they'll rule by what's popular. But voters say judges must answer to someone." } },
      itemveto: { fm: "protest", mh: 1, l: "hero", c: "oxblood", f: "bold", t: "All or Nothing at the Statehouse", ph: [0], cs: "iowaveto", fx: {
        brk: "Without the item veto, Iowa's governor would have to sign a whole spending bill or veto all of it, even to stop one bad item.",
        proof: "Iowans added the item veto in 1968. The President doesn't have one: the Supreme Court struck down the line-item veto in 1998.",
        other: "Lawmakers worry the item veto gives the governor too much power over their budget. But they can still override with two-thirds." } },
      supremacy: { fm: "classic", mh: 0, l: "split", c: "charcoal", f: "serif", t: "Fifty Countries, Not One", ph: [0, 1], cs: "iowaimm", fx: {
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
          { src: F("United_States_House_of_Representatives_chamber.jpg"), cap: "The U.S. House chamber. The House must also reach two-thirds." },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Senate_in_session.jpg?width=1280", cap: "The U.S. Senate in session, where 67 votes can override a veto" }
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
        help: {"brk": {"know": ["Veto = the President rejects a bill and sends it back with written objections (Article I, Section 7)", "Override = two-thirds of the House (290 of 435) AND two-thirds of the Senate (67 of 100) vote yes again → it becomes law anyway", "Pocket veto = Congress goes home, President doesn't sign within 10 days → the bill dies, and there's no chance to override", "Who's checking whom: Congress (legislative) checks the President (executive)"], "ask": ["With no override, who gets the final word on every law: 535 elected lawmakers or 1 person?", "What kind of law might a President block for good if nobody could beat a veto?"]}, "proof": "Pick a case above. Its notes will show up here.", "other": {"know": ["The President is the only official elected by the whole country, so some say his no should be hard to beat", "Overrides are rare: about 112 out of about 2,600 vetoes", "Two-thirds is a very high bar, on purpose: it takes members of both parties", "Even when it isn't used, the THREAT of an override pushes Presidents to bargain"], "ask": ["If overrides almost never happen, does the check still matter? Why or why not?", "What would you say back to someone who thinks the President should always get the last word?"]}},
        backup: { std: "SS.9-12.Gov.4", kind: "Do the math", t: "A President vetoes a bill. To override, 60 senators and 300 House members vote yes. What happens?", o: ["The veto stands, because the Senate needed 67 votes", "The bill becomes law, because both houses had a majority", "The bill goes back to the President for a second try", "The Supreme Court decides because the vote was split"] },
        q: [
          { std: "SS.9-12.Gov.4", kind: "What if?", t: "Pretend the override is gone. 80 senators and 400 House members pass a bill. The President vetoes it. What happens?", o: ["The bill dies, even though most of Congress wanted it", "The Vice President can sign the bill into law instead", "The Supreme Court votes on whether the bill becomes law", "The bill goes to the 50 states for a final yes-or-no vote"], why: "With no override, one person's veto beats 480 lawmakers." },
          { std: "SS.9-12.Gov.4", kind: "Read the numbers", t: "Only 112 of about 2,600 vetoes were ever overridden. What does that tell you about this check?", o: ["Two-thirds of both houses is very hard to reach", "Most Presidents have never vetoed a single bill", "Congress overrides almost every veto it dislikes", "Courts throw out most vetoes before Congress votes"], why: "The bar is high on purpose: a veto stands unless Congress strongly agrees." }
        ]
      },
      purse: {
        name: "The Power of the Purse", day: 1, years: "Article I", icon: "💵",
        pitch: "Only Congress can spend the money. What if the President could?",
        photos: [
          { src: F("United_States_Capitol_west_front_edit2.jpg"), cap: "The U.S. Capitol, where Congress votes on every dollar the government spends" },
          { src: F("John_Vanderlyn_-_James_Madison_-_Google_Art_Project.jpg"), cap: "James Madison, who called the purse the people's strongest “weapon” (painting by John Vanderlyn)" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/United_States_Treasury_Building.JPG?width=1280", cap: "The U.S. Treasury Building. No money leaves it unless Congress passes a law." },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/U.S._Treasury_Department_Building%2C_Washington%2C_D.C_LCCN2011635063.jpg?width=1280", cap: "The Treasury Department building in an old Library of Congress photo" }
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
        help: {"brk": {"know": ["Power of the purse = no money leaves the Treasury unless Congress passes a spending law (an appropriation)", "The President can ASK for money (a budget), but only Congress can approve it", "No deal on spending → parts of government run out of money → shutdown", "Madison, Federalist No. 58: the purse is the people's “most complete and effectual weapon”"], "ask": ["If the President could spend tax money with no vote, what could he pay for that Congress said no to?", "Why would Madison call money a weapon? Whose weapon is it, and who is it aimed at?"]}, "proof": "Pick a case above. Its notes will show up here.", "other": {"know": ["Shutdowns close offices and parks; many federal workers go without pay until it ends", "2025: 43 days, the longest full shutdown ever", "Some say money fights hurt regular Americans more than the politicians fighting", "Others say saying no to money is how Congress stops plans it thinks are wrong"], "ask": ["Who gets hurt most in a shutdown: politicians or regular people? Does that make the check bad?", "What's a better way to settle money fights than a shutdown, if there is one?"]}},
        backup: { std: "SS.9-12.Gov.6", kind: "What happens next?", t: "The deadline passes and Congress and the President still haven't agreed on a spending law. What happens?", o: ["Parts of the government run out of money and close", "The President keeps spending money without a vote", "The Supreme Court writes a budget for the government", "The 50 states pay the federal government's bills"] },
        q: [
          { std: "SS.9-12.Gov.6", kind: "What if?", t: "A President wants a new military base. Congress refuses to pay for it. Under the Constitution, what can the President do?", o: ["Nothing until Congress passes a spending law", "Sign an executive order that pays for the base", "Take the money straight out of the U.S. Treasury", "Ask the Supreme Court to order Congress to pay"], why: "No money leaves the Treasury without a law from Congress." },
          { std: "SS.9-12.Gov.4", kind: "Why it matters", t: "Why would Madison call control of money a “weapon”?", o: ["Congress can stop a plan by refusing to fund it", "Congress can use money to overturn court rulings", "The President can use money to punish Congress", "Congress can use money to remove a President"], why: "No funding means the plan can't happen. That's real power." }
        ]
      },
      impeach: {
        name: "Impeachment", day: 1, years: "Article I", icon: "⚖️",
        pitch: "Congress can charge and remove a President. What if it couldn't?",
        photos: [
          { src: F("Andrew_Johnson_impeachment_trial.jpg"), cap: "The Senate trial of President Andrew Johnson, 1868 (Harper's Weekly)" },
          { src: F("United_States_Senate_Floor.jpg"), cap: "The Senate chamber, where impeachment trials are held" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Tickets_for_Bill_Clinton%E2%80%99s_impeachment_trial.jpg?width=1280", cap: "Tickets to watch Bill Clinton's Senate impeachment trial, 1999" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Senate_in_session.jpg?width=1280", cap: "The U.S. Senate in session. Removal takes 67 of 100 votes." }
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
        help: {"brk": {"know": ["Impeach = the House formally CHARGES an official with serious wrongdoing (simple majority)", "Then the Senate holds a trial; removal takes two-thirds (67 of 100)", "Works on Presidents AND federal judges (8 judges have been removed)", "Who's checking whom: Congress checks the President and the courts"], "ask": ["If no one could remove a President until the next election, what could a President get away with for up to 4 years?", "Why split it: the House charges, but the Senate decides?"]}, "proof": "Pick a case above. Its notes will show up here.", "other": {"know": ["Three Presidents impeached: Johnson 1868, Clinton 1998, Trump 2019 + 2021; none removed", "The party that controls the House decides whether to charge", "Critics: it can turn into a political weapon against a President the other party dislikes", "Supporters: even without removal, the trial puts the evidence in front of the public"], "ask": ["If no President was ever removed, does impeachment still check anything?", "How could you tell a fair impeachment from a political one?"]}},
        backup: { std: "SS.9-12.Gov.4", kind: "Do the math", t: "After an impeachment, the Senate votes 60–40 to remove the President. What happens?", o: ["The President stays, because removal needs 67 votes", "The President is removed, because most senators said yes", "The House has to vote one more time before removal", "The Vice President breaks the tie and makes the call"] },
        q: [
          { std: "SS.9-12.Gov.4", kind: "What happens next?", t: "The House votes 230–200 to impeach a President. What happens next?", o: ["The Senate holds a trial to decide on removal", "The President is removed from office that same day", "The Supreme Court holds the trial to decide", "Voters decide in a special national election"], why: "The House charges. The Senate decides." },
          { std: "SS.9-12.Gov.4", kind: "Read the evidence", t: "Three Presidents were impeached and none was removed. What does that show about this check?", o: ["Removal takes two-thirds of the Senate, a high bar", "Impeachment is only a warning and can't remove anyone", "The House has never actually voted to impeach anyone", "Courts overturned each Senate removal vote afterward"], why: "The check exists, but the bar for removal is set very high." }
        ]
      },
      confirm: {
        name: "Senate Confirmation", day: 1, years: "Article II", icon: "🗳️",
        pitch: "The Senate has to approve judges. What if the President picked alone?",
        photos: [
          { src: F("Reagan_with_Robert_Bork_1987.jpg"), cap: "President Reagan meets Robert Bork, his Supreme Court pick, at the White House, 1987" },
          { src: F("Courtroom_in_U.S._Supreme_Court_from_rear.jpg"), cap: "The U.S. Supreme Court courtroom. Justices can serve for life." },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Hart_Senate_Office_Building_Hearing_Room.jpg?width=1280", cap: "A big Senate hearing room in the Hart Building, where nominees face questions" }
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
        help: {"brk": {"know": ["The President NOMINATES federal judges and Cabinet members; the Senate must CONFIRM (majority vote)", "Federal judges serve “during good behavior”, which can mean for life", "The Senate Judiciary Committee holds hearings and questions the nominee first", "Treaties need two-thirds of the Senate too"], "ask": ["If a President picked judges alone, how long would those picks shape the country?", "Why does a check BEFORE a lifetime job matter more than a check after?"]}, "proof": "Pick a case above. Its notes will show up here.", "other": {"know": ["Confirmation fights can leave seats empty for months", "Critics: hearings turn into political shows instead of judging the person", "Supporters: a job for life deserves the toughest check", "The Senate is elected, so it gives voters an indirect say in who becomes a judge"], "ask": ["Is it fair for the Senate to reject a pick because of the judge's views, or only for being unqualified?", "What would happen to the Court if seats stayed empty for a long time?"]}},
        backup: { std: "SS.9-12.Gov.7", kind: "What happens next?", t: "The Senate votes 45–55 on a President's Supreme Court pick. What happens?", o: ["The pick is rejected, so the President must pick again", "The pick joins the Court, since the President chose them", "The House of Representatives votes next to break it", "The pick serves one year on the Court as a trial run"] },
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
          { src: F("HugoLaFayetteBlack.jpg"), cap: "Justice Hugo Black, who wrote the 1952 steel mill ruling against President Truman" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Senate_Watergate_Hearing.jpg?width=1280", cap: "The Senate Watergate hearings, 1973" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Nixon_leaving_whitehouse.jpg?width=1280", cap: "Nixon leaves the White House after resigning, Aug. 9, 1974" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/A_scene_in_a_steel_mill%2C_Republic_Steel%2C_Youngstown%2C_Ohio.jpg?width=1280", cap: "A steel mill in Youngstown, Ohio (Library of Congress). Truman tried to take over mills like it in 1952." }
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
        help: {"brk": {"know": ["Judicial review = courts can rule that a President's action breaks the Constitution", "Courts can ORDER a President to follow the law, like handing over evidence", "Executive privilege = a President's right to keep some talks secret, but it's not unlimited", "The President carries out laws; he doesn't make them (steel mill case, 1952)"], "ask": ["If courts could never give a President an order, who could stop him from hiding evidence of a crime?", "What's the difference between a President carrying out a law and making one?"]}, "proof": "Pick a case above. Its notes will show up here.", "other": {"know": ["Nixon's side: a President needs private advice to do the job, and courts shouldn't boss the President around", "The Court agreed privilege is real, but said a criminal trial's need for evidence comes first", "Truman's side: in a war emergency, the President has to act fast to keep steel flowing", "Trump v. U.S. (2024): Presidents have immunity for official acts, but “not above the law”"], "ask": ["When should a President be allowed to keep secrets? When shouldn't he?", "Does an emergency like a war give a President more power? Who should decide?"]}},
        backup: { std: "SS.9-12.Gov.8", kind: "Apply it", t: "A President refuses a court order to hand over evidence for a criminal trial. Using U.S. v. Nixon, who wins?", o: ["The court, because a criminal trial needs the evidence", "The President, because courts can't give Presidents orders", "The President, because executive privilege always wins", "Neither one, because only Congress can settle this fight"] },
        q: [
          { std: "SS.9-12.Gov.8", kind: "What if?", t: "Pretend courts could never give orders to a President. What most likely happens in 1974?", o: ["Nixon keeps the tapes, and the cover-up stays hidden", "A state court orders Nixon to hand over the tapes", "The Vice President orders Nixon to hand over the tapes", "Nothing changes, because Nixon would resign anyway"], why: "The tapes were the proof. Without the Court's order, Nixon could keep them." },
          { std: "SS.9-12.Gov.7", kind: "Apply it", t: "Truman said a war emergency let him take over the steel mills. Why did the Court say no?", o: ["Making laws is Congress's job, not the President's", "Presidents are never allowed to act alone during a war", "Steel mills are under the control of the states", "The Court ruled that the Korean War was illegal"], why: "The President carries out laws. He doesn't make them, even in a war." }
        ]
      },
      review: {
        name: "Striking Down Laws", day: 2, years: "1803 · 1995", icon: "📜",
        pitch: "Courts can throw out a law of Congress. What if they couldn't?",
        photos: [
          { src: F("John_Marshall_by_Henry_Inman,_1832.jpg"), cap: "Chief Justice John Marshall, who wrote Marbury v. Madison (painting by Henry Inman, 1832)" },
          { src: F("Marbury.jpg"), cap: "William Marbury, whose lawsuit started judicial review (portrait by James Peale)" },
          { src: F("Panorama_of_United_States_Supreme_Court_Building_at_Dusk.jpg"), cap: "The U.S. Supreme Court Building in Washington, D.C." },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Marbury_v_Madison_John_Marshall_by_Swatjester.jpg?width=1280", cap: "A statue of Chief Justice John Marshall, who wrote Marbury v. Madison" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Plaque_of_Marbury_v._Madison_at_SCOTUS_Building.JPG?width=1280", cap: "A plaque at the Supreme Court quoting Marbury v. Madison" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Mary_Beth_Tinker.jpg?width=1280", cap: "Mary Beth Tinker, whose armband case (Tinker v. Des Moines) reached the Supreme Court" }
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
        help: {"brk": {"know": ["Judicial review = courts can strike down a law that breaks the Constitution, so it can't be enforced", "Started with Marbury v. Madison (1803); Marshall: courts “say what the law is”", "Congress only has the powers the Constitution lists (like regulating trade between states)", "Courts also review state and school rules (Brown, Tinker)"], "ask": ["If no court could throw out a law, what could stop Congress from passing one that breaks your rights?", "Why might the framers want unelected judges, not voters, to make this call?"]}, "proof": "Pick a case above. Its notes will show up here.", "other": {"know": ["Judges aren't elected, but Congress is, so some say judges shouldn't overrule the people's lawmakers", "In Lopez (5–4), the dissent said gun violence hurts learning and the economy, so Congress should be able to act", "Courts don't always strike laws down: TikTok (9–0) and Raich upheld Congress", "Close votes (5–4) show judges disagree about how far Congress's power goes"], "ask": ["Should 9 unelected judges be able to cancel a law passed by 535 elected lawmakers? Why?", "What does a 5–4 vote tell you about how settled a question is?"]}},
        backup: { std: "SS.9-12.Gov.8", kind: "Apply it", t: "Lawmakers pass a law banning newspapers from criticizing the governor. Someone sues. What can a court do?", o: ["Rule it unconstitutional, so it can't be enforced", "Nothing, because only lawmakers can change their law", "Rewrite the law so that it is fair to newspapers", "Send the law to the voters for a yes-or-no vote"] },
        q: [
          { std: "SS.9-12.Gov.8", kind: "What if?", t: "Congress passes a law the Constitution doesn't allow. Without judicial review, who could stop it?", o: ["No court could; it stays until Congress changes it", "The Supreme Court would still strike it down anyway", "Each state would hold a vote on whether to keep it", "The Vice President would cancel it in the Senate"], why: "Judicial review is the only way a court can throw out a law." },
          { std: "SS.9-12.Gov.6", kind: "Apply it", t: "In Lopez, why did it matter that the Court said a gun at school is NOT trade?", o: ["Congress only has the powers the Constitution lists", "No government in the U.S. is allowed to make gun laws", "Only the President can make laws about public schools", "The President had already vetoed the school gun law"], why: "Congress used its trade power. If it's not trade, Congress had no power to pass it." }
        ]
      },
      retention: {
        name: "Iowa's Retention Vote", day: 3, years: "2009 · 2010", icon: "✅",
        pitch: "Iowa voters can remove state judges. What if they couldn't?",
        photos: [
          { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Iowa_Judicial_Branch_Building_Des_Moines_2019-1925.jpg/1280px-Iowa_Judicial_Branch_Building_Des_Moines_2019-1925.jpg", cap: "The Iowa Judicial Branch Building in Des Moines, home of the Iowa Supreme Court" },
          { src: F("ES&S_M100_precinct-count_ballot_scanner.jpg"), cap: "A ballot scanner like the ones Iowans use on Election Day (photo by Douglas W. Jones)" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Iowa_House_of_Reps.JPG?width=1280", cap: "The Iowa House of Representatives chamber in the State Capitol" }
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
        help: {"brk": {"know": ["Iowa uses merit selection: a commission of 17 Iowans sends the governor 3 names; the governor must pick one", "After at least a year, the judge faces a retention vote: yes or no, no opponent", "More than half vote no → the judge loses the seat", "Federal judges never face this; they can serve for life"], "ask": ["Without retention votes, how could Iowa voters check a judge they think went too far?", "Is a yes/no vote with no opponent a strong check or a weak one? Why?"]}, "proof": "Pick a case above. Its notes will show up here.", "other": {"know": ["2009: Varnum v. Brien, 7–0. 2010: about 54–55% voted no, and 3 justices lost their seats", "No side: judges must be accountable (answerable) to the people", "Yes side: judges shouldn't lose their jobs over one unpopular ruling", "Worry: judges might rule by what's popular instead of by the law"], "ask": ["Should a judge be able to lose the job for one ruling? Explain.", "What's the danger of judges who are afraid of voters? What's the danger of judges who answer to no one?"]}},
        backup: { std: "SS.9-12.Gov.18", kind: "What happens next?", t: "An Iowa Supreme Court justice is on the retention ballot, and 52% of voters mark no. What happens?", o: ["The justice loses the seat, and a new one is picked", "The justice stays, because no one ran against them", "The justice and the top challenger go to a runoff", "Iowa lawmakers then vote on whether the justice stays"] },
        q: [
          { std: "SS.9-12.Gov.18", kind: "What if?", t: "If Iowa had no retention votes, how could voters check an Iowa Supreme Court justice?", o: ["They'd have no direct way to remove a justice", "They'd elect a new justice in a two-person race", "They'd ask the President to remove the justice", "They'd vote out the governor who picked the justice"], why: "The retention vote is voters' own direct check on Iowa judges." },
          { std: "SS.9-12.Gov.4", kind: "See both sides", t: "In 2010, the yes side said judges shouldn't lose their jobs over one ruling. What were they worried about?", o: ["Judges might rule by what's popular, not by the law", "Judges would start getting paid a lot more money", "Voters would have to pick judges in big, costly campaigns", "The governor would lose the power to pick judges"], why: "That's the tradeoff: judges who answer to voters might fear unpopular rulings." }
        ]
      },
      itemveto: {
        name: "Iowa's Item Veto", day: 3, years: "1968 · 2027", icon: "✂️",
        pitch: "Iowa's governor can cross out one line. What if the governor couldn't?",
        photos: [
          { src: F("Iowa_State_Capitol_2019-1963.jpg"), cap: "The Iowa State Capitol in Des Moines, home of the governor's office and the General Assembly" },
          { src: F("Iowa_Senate.JPG"), cap: "The Iowa Senate chamber, where lawmakers can override a governor's veto with two-thirds" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Iowa_House_of_Reps.JPG?width=1280", cap: "The Iowa House chamber, where lawmakers can vote to override a veto" }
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
        help: {"brk": {"know": ["Iowa's governor can sign or veto bills; lawmakers override with two-thirds of each chamber", "Item veto = on a SPENDING bill, the governor can cross out one item and sign the rest", "Added to the Iowa Constitution in 1968", "The President has NO line-item veto; the Supreme Court struck it down in 1998"], "ask": ["Without the item veto, what would a governor have to do with a 200-item budget that has one bad item?", "Why might the U.S. Supreme Court say the President can't have a power Iowa's governor has?"]}, "proof": "Pick a case above. Its notes will show up here.", "other": {"know": ["Lawmakers worry it lets the governor rewrite their budget one item at a time", "Supporters say it cuts waste without killing a whole spending bill", "Lawmakers can still override an item veto with two-thirds", "2027: Governor Rob Sand (D) and a Republican General Assembly = divided government"], "ask": ["With divided government in 2027, would you expect more item vetoes or fewer? Why?", "Does the item veto give the governor too much power over money? Who should control it?"]}},
        backup: { std: "SS.9-12.Gov.18", kind: "What happens next?", t: "Iowa's governor item-vetoes a road project. Lawmakers want it back. What can they do?", o: ["Override it with two-thirds of each chamber", "Ask the President to cancel the item veto", "Pass it again with a simple majority the next day", "Nothing, because item vetoes can't be overridden"] },
        q: [
          { std: "SS.9-12.Gov.18", kind: "Apply it", t: "Iowa lawmakers pass a budget with 20 items. The governor likes 19. What can Iowa's governor do that the President can't?", o: ["Cross out the one item and sign the other 19", "Rewrite that item and sign the new version", "Send that one item to the Iowa Supreme Court", "Move that item's money to a different program"], why: "The item veto cuts a part. It can't rewrite or move money." },
          { std: "SS.9-12.Gov.4", kind: "What happens next?", t: "Starting in 2027, a Democratic governor and Republican lawmakers share power. Why will vetoes and overrides matter more?", o: ["Each side can block the other, so they must bargain", "The governor can now pass laws without the lawmakers", "Divided government ends the item veto for two years", "Lawmakers no longer need the governor to sign any bill"], why: "Divided government means checks get used, so bargaining matters." }
        ]
      },
      supremacy: {
        name: "Federalism + Supremacy", day: 3, years: "1984 · 2024", icon: "🗺️",
        pitch: "Federal law wins a clash with state law. What if it didn't?",
        photos: [
          { src: F("Interstate_380_Iowa_exit_0A_2007.jpg"), cap: "Interstate 380 near Iowa City, a highway built with federal money" },
          { src: F("United_States_Courthouse_-_Cedar_Rapids,_Iowa_01.jpg"), cap: "The federal courthouse in Cedar Rapids. Federal courts decide when state and national laws clash." },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/I-80_West_-_Iowa_Welcome_Sign_-_MM306_%2844272027252%29.jpg?width=1280", cap: "A Welcome to Iowa sign on Interstate 80, a federally funded highway" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Welcome_to_Iowa_Sign_-_Marquette%2C_Iowa_%2824673427285%29.jpg?width=1280", cap: "A Welcome to Iowa sign at the state line in Marquette, Iowa" }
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
        help: {"brk": {"know": ["Federalism = power split between the nation and the states", "Delegated (nation): money, war, treaties. Reserved (states): schools, licenses, elections. Concurrent (both): taxes", "Supremacy Clause = when a valid federal law and a state law clash, federal law wins", "Federal courts decide when a clash has happened"], "ask": ["Without the Supremacy Clause, what would happen when Iowa's law says one thing and the U.S. law says the opposite?", "Which issues need ONE rule for the whole country? Which are fine to differ state by state?"]}, "proof": "Pick a case above. Its notes will show up here.", "other": {"know": ["Iowa's 2024 immigration law: Iowa said it was helping enforce the law; federal courts blocked it", "Some say states know their own people best", "Drinking age: Congress used highway money to push every state to 21, without a direct order", "Critics call that kind of money pressure a way around state power"], "ask": ["Is using money to pressure states fair, or a sneaky way around federalism?", "When Iowa disagrees with the national government, what are Iowa's fair options?"]}},
        backup: { std: "SS.9-12.Gov.9", kind: "Sort it", t: "Which of these is a reserved power that belongs to Iowa, not the national government?", o: ["Issuing driver's licenses to Iowans", "Printing money for the whole country", "Declaring war on another country", "Making treaties with other nations"] },
        q: [
          { std: "SS.9-12.Gov.9", kind: "What if?", t: "Without the Supremacy Clause, what could happen when Iowa and federal immigration laws clash?", o: ["No law would win; each state could set its own rules", "Federal law would still win every time, just like now", "The President would pick which law wins each time", "Iowa's governor would get to decide which law wins"], why: "The Supremacy Clause is what says which law wins." },
          { std: "SS.9-12.Gov.9", kind: "Apply it", t: "How did Congress get every state to a drinking age of 21 without a law that directly ordered it?", o: ["It threatened to cut their highway money", "The Supreme Court ordered every state to change", "The President signed an executive order", "It added a new amendment to the Constitution"], why: "Money with strings attached is a big federal tool." }
        ]
      }
    },
    links: {}
  };
})();
