// READING SUPPORT version of Rule Breaker Court (Fynn, 12-03). Same 8 real cases, same rulings, same right answers,
// same proof sentences, same short answer, same activity id and turn-in. Only the reading is easier:
// short sentences, everyday words, about a 2nd–3rd grade reading level, still teen topics (never babyish).
// Opened automatically by index.html for students with reading support on (shared/reading-support.js).
window.U3GAME = {
  key: "soc-u3-d3-rule-breaker-court-easy-v1",
  pace: 270, minRead: 5, maxRead: 30, wrongLocks: [3, 5, 8, 10], readBook: 5,
  assignmentId: "soc-u3-d3-rule-breaker-court",
  title: "Sociology · Unit 3 · Day 3 · Rule Breaker Court",
  standard: "SS.9-12.Soc.4, SS.9-12.Soc.9",
  stdText: [["SS.9-12.Soc.4", "Explain the sociological theories that are the basis of sociology."], ["SS.9-12.Soc.9", "Describe the process of socialization across the life course."]],
  brand: "⚖️ RULE BREAKER COURT",
  eyebrow: "Sociology · Unit 3 · Day 3",
  titleHtml: "⚖️ RULE BREAKER COURT<small>You are the judge. Eight real cases.</small>",
  hook: "A hero. A fake rich girl. A shock machine. Kids on TikTok. They all broke a rule. Now you are the judge.",
  chips: ["🚌 1955", "⚡ 1961", "👜 2019", "🚗 2022"],
  tiles: ["📁 <b>8</b> short real cases", "⚖️ <b>8</b> rulings", "🔎 Prove every ruling", "🔮 <b>1</b> guess", "✍️ <b>1</b> short answer", "⏱ <b>30</b> min"],
  goal: "Explain why people break rules, how others react, and why it depends on time and place.",
  how: ["Read each case. They are short.", "Pick your ruling. Then tap the ONE sentence that proves it.", "Stuck on a word? Tap the 📘 Vocab tab. At the end, write one answer and turn it in."],
  startLabel: "Open the first case",
  stepWord: "Step",
  vocab: [
    { t: "Norm", d: "A rule people expect you to follow." },
    { t: "Deviance", d: "Breaking a norm. It is not always a crime. It is not always bad." },
    { t: "Deviance is relative", d: "If something counts as deviant depends on the time, the place, and who is judging.", ex: "Yelling is wrong in a library. It is normal at a football game." },
    { t: "Sanction", d: "How people react to what you do. It can be a reward or a punishment." },
    { t: "Positive vs. negative sanction", d: "Positive = a reward. Negative = a punishment." },
    { t: "Informal sanction", d: "Comes from regular people.", ex: "A dirty look, a laugh, or a like." },
    { t: "Formal sanction", d: "Comes from an official group, like a school, court, or boss.", ex: "A ticket, a suspension, a diploma, or a raise." },
    { t: "Obedience", d: "Doing what a boss or leader tells you.", ex: "Milgram's shock study at Yale in 1961." },
    { t: "Strain theory (Merton)", d: "If people can't reach a goal the fair way, some find another way." },
    { t: "Conformity", d: "Keep the goal. Follow the rules." },
    { t: "Innovation", d: "Keep the goal. Break the rules to get it.", ex: "Copying answers to pass." },
    { t: "Retreatism", d: "Give up on the goal AND the rules." },
    { t: "Rebellion", d: "Throw out the goal and the rules. Push for new ones." },
    { t: "Differential association (Sutherland)", d: "You learn to break rules from the people around you.", ex: "If your friends skip every Friday, skipping feels normal." },
    { t: "Labeling theory (Becker)", d: "A group decides what is \"bad.\" Once you get a label, you may start to act like it.", ex: "A kid called a \"troublemaker\" starts acting like one." },
    { t: "Stereotype", d: "Thinking everyone in a group is the same.", ex: "\"All teens are lazy.\"" },
    { t: "Stigma", d: "Shame or rejection aimed at someone seen as different." }
  ],
  steps: [
    { kind: "q", id: "c1", label: "Rosa Parks: why deviant", std: "Soc.9", kicker: "Case 1 · Montgomery, Alabama · 1955", title: "The bus seat",
      left: `<div class="who"><span class="icon">🚌</span><div><b><span class="real">REAL</span>Rosa Parks</b><span>December 1, 1955</span></div></div>
        <p class="fact">{{In 1955, the city of Montgomery, Alabama, had a bus law.}} [[Black riders had to give their seats to white riders.]] {{If you broke the law, you could go to jail.}}</p>
        <p class="fact">{{Rosa Parks was on the bus, going home from work.}} {{The driver told her to get up.}} {{Parks <b>did not move</b>.}}</p>
        <p class="fact">{{The police came and arrested her.}} {{Today, schools teach her story as a brave act.}}</p>`,
      proof: "Prove it: tap the ONE sentence that tells the rule she broke.", proofHint: "Not what she did. Find the sentence that tells the rule.",
      tag: "Your ruling", q: "Today she is a hero. So why do sociologists call what she did deviance?",
      choices: ["She broke a rule of her time and place.", "She hurt the other people on the bus.", "Deviance means anything that is bad.", "She broke a rule that is still law today."], answer: 0,
      why: "Deviance means breaking a norm. It is not always bad. It depends on the time and place.",
      hint: "Deviance means breaking a rule. It does not have to hurt anyone.",
      revealTitle: "What happened next",
      reveal: "She had to pay $10, plus $4 to the court. That is a <b>formal negative sanction</b> (a punishment from an official group). In 1999, Congress gave her a gold medal. That is a <b>formal positive sanction</b> (a reward). Same act. Different time." },
    { kind: "pick", id: "v1", label: "Prediction: the bus law", kicker: "Case 1 · Your guess", title: "What happens to the rule?", tag: "Your guess", note: "Make your best guess. Then see what really happened.",
      left: `<p class="fact">A sociologist named Howard Becker said groups "create deviance by making the rules."</p><p class="fact">That means a group makes a rule. Then anyone who breaks it is called deviant.</p><p class="fact">Montgomery made the bus rule. Rosa Parks broke it.</p>`,
      q: "Guess: what happened to the bus law after she was arrested?",
      options: ["It stayed the law for a long time.", "The Supreme Court threw it out.", "The city just stopped using it."],
      afterTitle: "What really happened",
      after: "Black riders stopped riding the buses for over a year. In 1956, the Supreme Court said the bus law broke the Constitution. Breaking a rule can push people to change it." },
    { kind: "q", id: "c7", label: "Milgram: who broke the norm", std: "Soc.9", kicker: "Case 2 · New Haven, Connecticut · 1961", title: "The shock machine",
      left: `<div class="who"><span class="icon">⚡</span><div><b><span class="real">REAL</span>Stanley Milgram's study</b><span>Yale University, 1961</span></div></div>
        <p class="fact">{{In 1961, men came to a lab at Yale.}} {{They were told it was a memory test.}} {{Each man had to shock a "learner" for every wrong answer.}} {{The shocks got stronger, all the way up to <b>450 volts</b>.}}</p>
        <p class="fact">{{The learner was an actor, and the shocks were fake.}} {{The men did not know that.}} {{Some men wanted to stop.}} {{A man in a lab coat told them to keep going.}}</p>
        <p class="fact">{{26 of the 40 men went all the way to the end.}} [[The other 14 men stopped and said no.]]</p>`,
      proof: "Prove it: tap the ONE sentence about the men who broke the lab's norm.", proofHint: "In this lab, doing what you were told was normal. Find the men who did not.",
      tag: "Your ruling", q: "In that lab, everyone was told to obey. So who broke the norm?",
      choices: ["The men who said no and stopped.", "The men who went all the way to 450.", "The actor who kept getting answers wrong.", "The man in the coat giving the orders."], answer: 0,
      why: "Deviance depends on the place. In that lab, obeying was normal. So the men who said no were the deviant ones. Most of us would say they were right.",
      hint: "Deviance means breaking what is expected in that place. What was expected in the lab?",
      revealTitle: "What Milgram found next",
      reveal: "Milgram ran it again. This time, two fake helpers quit first. Now only <b>4 of 40</b> men went to the end. Saying no is easier when someone goes first. Today's rules would not allow this study." },
    { kind: "q", id: "c2", label: "College scandal: strain theory", std: "Soc.4", kicker: "Case 3 · Los Angeles · 2019", title: "The fake rowers",
      left: `<div class="who"><span class="icon">🎓</span><div><b><span class="real">REAL</span>Lori Loughlin</b><span>Actress, <i>Full House</i></span></div></div>
        <p class="fact">{{Lori Loughlin and her husband wanted their two daughters to go to USC.}} {{USC is a top college.}} {{It says no to most kids who apply.}}</p>
        <p class="fact">{{The parents paid a man named Rick Singer to help.}} [[They paid <b>$500,000</b> to get the girls in as rowers, but <b>neither girl rowed</b>.]] [+The girls posed on rowing machines for fake photos.+]</p>
        <p class="fact">{{Both girls got in.}} {{Lots of other rich families paid Singer too.}}</p>`,
      proof: "Prove it: tap the ONE sentence that shows them cheating to reach the goal.", proofHint: "The goal was a top college. Find the sentence that shows how they cheated to get there.",
      tag: "Your ruling", q: "In Merton's strain theory, which one fits the parents?",
      choices: ["Innovation: kept the goal, broke the rules.", "Conformity: kept the goal, followed the rules.", "Retreatism: gave up the goal and the rules.", "Rebellion: made a new goal and new rules."], answer: 0,
      why: "Innovation. They kept the goal (a top college). They broke the rules to get there.",
      hint: "Did they keep the goal? Did they follow the rules?",
      revealTitle: "What happened next",
      reveal: "In 2020, Loughlin said she was guilty. She spent 2 months in prison. That is a <b>formal negative sanction</b>. More than 50 people were charged in the scam." },
    { kind: "q", id: "c8", label: "Anna Delvey: labeling theory", std: "Soc.4", kicker: "Case 4 · New York City · 2013–2019", title: "The fake heiress",
      left: `<div class="who"><span class="icon">👜</span><div><b><span class="real">REAL</span>Anna Sorokin, "Anna Delvey"</b><span>Born in Russia, grew up in Germany</span></div></div>
        <p class="fact">{{In New York, Anna Sorokin called herself <b>Anna Delvey</b>.}} {{She said she was a rich girl from Germany.}} {{She lived in fancy hotels.}} {{She used fake bank papers to ask for a <b>$22 million</b> loan.}}</p>
        <p class="fact">{{In 2019, a jury said she cheated banks and hotels out of about $200,000.}} {{She got 4 to 12 years in prison.}}</p>
        <p class="fact">{{After prison, she did not hide from the name.}} [[She sold her art as "Anna Delvey," the famous scammer.]] [+She danced on <i>Dancing with the Stars</i> with her ankle monitor on.+] {{Netflix had already paid her $320,000 for her story.}}</p>`,
      proof: "Prove it: tap the ONE sentence that shows her living up to her label.", proofHint: "Skip the crimes. Find what she DID with the scammer name after prison. More than one sentence works.",
      tag: "Your ruling", q: "What she did after prison fits which theory best?",
      choices: ["Labeling theory: she lived up to her label.", "Strain theory: she stopped wanting money.", "Differential association: learned it in prison.", "Conformity: she followed every rule after prison."], answer: 0,
      why: "Labeling theory. People called her a scammer. She made that label who she was, and she even sold it.",
      hint: "After prison, did she drop the scammer name or use it?",
      revealTitle: "Look closer",
      reveal: "Before prison, her lies fit <b>strain theory: innovation</b>. She wanted a rich life and broke rules to get it. Prison was a <b>formal negative sanction</b>. The fans and fame after were more like an <b>informal positive sanction</b> (a reward from regular people)." },
    { kind: "q", id: "c3", label: "Kia challenge: differential association", std: "Soc.4", kicker: "Case 5 · Cities across the U.S. · 2022", title: "The car-theft videos",
      left: `<div class="who"><span class="icon">🚗</span><div><b><span class="real">REAL</span>The "Kia Boys" trend</b><span>TikTok, 2022</span></div></div>
        <p class="fact">{{In 2022, videos went around online.}} {{They showed how to start some Kia and Hyundai cars <b>with a USB cord</b>.}} {{Many of those cars were missing a part that stops thieves.}}</p>
        <p class="fact">[[Teens learned the trick from the videos and from their friends.]] {{Some posted their joyrides to show off.}} {{<b>Thefts of those cars went way up</b> all over the country.}}</p>
        <p class="fact">{{Car owners sued the car companies.}}</p>`,
      proof: "Prove it: tap the ONE sentence that shows where the teens learned it.", proofHint: "Sutherland's theory is about WHO teaches you. Find the sentence that tells who taught them.",
      tag: "Your ruling", q: "Which theory best explains how these teens learned to steal cars?",
      choices: ["Differential association: learned from people around them.", "Strain theory: no fair way to a job, so they stole.", "Labeling theory: stole after being called criminals.", "Conformity: followed rules most people follow."], answer: 0,
      why: "Differential association (Sutherland). You learn to break rules from the people around you, the same way you learn anything else.",
      hint: "Look at where they learned it: the videos and the kids making them.",
      revealTitle: "What happened next",
      reveal: "Police arrested many teens. That is a <b>formal negative sanction</b>. In 2023, Kia and Hyundai gave owners a free update to stop the trick." },
    { kind: "q", id: "c4", label: "Devious licks: sanction type", std: "Soc.9", kicker: "Case 6 · Schools everywhere · 2021", title: "Devious licks",
      left: `<div class="who"><span class="icon">📱</span><div><b><span class="real">REAL</span>"Devious licks"</b><span>TikTok, September 2021</span></div></div>
        <p class="fact">{{In September 2021, a TikTok trend called "devious licks" took off.}} {{Students filmed themselves stealing or breaking things in school bathrooms.}} {{They took <b>soap dispensers</b>, mirrors, and even sinks.}}</p>
        <p class="fact">[[The videos got <b>millions of views and likes</b>.]] {{Each new video made other kids want to do something bigger.}} {{Some schools had to lock their bathrooms.}}</p>
        <p class="fact">{{Principals suspended students who got caught.}}</p>`,
      proof: "Prove it: tap the ONE sentence that shows the informal positive sanction.", proofHint: "Informal = regular people. Positive = a reward. Don't pick what the school did.",
      tag: "Your ruling", q: "The likes and views on those videos are what kind of sanction?",
      choices: ["Informal positive: regular people rewarding it.", "Formal positive: an official group rewarding it.", "Informal negative: regular people punishing it.", "Formal negative: an official group punishing it."], answer: 0,
      why: "Informal positive. Likes come from regular people, not an official group. And likes are a reward.",
      hint: "Do likes come from an official group or regular people? Are they a reward or a punishment?",
      revealTitle: "What happened next",
      reveal: "The suspensions were a <b>formal negative sanction</b>. TikTok took the videos down. So kids online rewarded the same act the school punished." },
    { kind: "q", id: "c5", label: "Frances Haugen: labeling theory", std: "Soc.4", kicker: "Case 7 · Washington, D.C. · 2021", title: "The Instagram files",
      left: `<div class="who"><span class="icon">📂</span><div><b><span class="real">REAL</span>Frances Haugen</b><span>Worked at Facebook, which owns Instagram</span></div></div>
        <p class="fact">{{In 2021, Haugen <b>copied thousands of secret company pages</b>.}} {{She gave them to reporters and to Congress.}} {{That broke her company's rules.}}</p>
        <p class="fact">{{The pages showed Facebook's own research.}} {{It found Instagram made some teen girls <b>feel worse about their bodies</b>.}} {{Haugen said people had a right to know.}}</p>
        <p class="fact">[[Senators praised her, but Facebook's boss said she gave a "false picture."]]</p>`,
      proof: "Prove it: tap the ONE sentence that shows two groups judging the same act.", proofHint: "Find the sentence where two groups say different things about her.",
      tag: "Your ruling", q: "Same act: some praised it, some attacked it. Which theory explains that?",
      choices: ["Labeling theory: deviance depends on who is judging.", "Differential association: she learned it from coworkers.", "Strain theory: she had no fair way to her goal.", "Conformity: she did what her coworkers expected."], answer: 0,
      why: "Labeling theory (Becker). Her act stayed the same. What changed was who was judging it.",
      hint: "One act, two reactions. Which theory is about the labels people give?",
      revealTitle: "What happened next",
      reveal: "She spoke to the U.S. Senate on October 5, 2021. That is the big idea: <b>deviance is relative</b>. It depends on who is judging." },
    { kind: "q", id: "c6", label: "Criminal record study: stigma", std: "Soc.4", kicker: "Case 8 · Milwaukee, Wisconsin · 2003", title: "The job hunt",
      left: `<div class="who"><span class="icon">📄</span><div><b><span class="real">REAL</span>Devah Pager's study</b><span>Sociologist, 2003</span></div></div>
        <p class="fact">{{A sociologist named Devah Pager did a job test.}} {{She sent pairs of young men to apply for the same jobs.}} {{The two men in each pair had the <b>same résumé</b>.}}</p>
        <p class="fact">{{There was one difference.}} {{One man said he had a criminal record and had already served his time.}} [[That man got called back <b>about half as often</b>.]]</p>
        <p class="fact">{{Pager tested white pairs and Black pairs.}} {{The record hurt both groups.}}</p>`,
      proof: "Prove it: tap the ONE sentence that shows bosses rejecting the man with the label.", proofHint: "Stigma is rejection. Find what the bosses did to the man with the record.",
      tag: "Your ruling", q: "The shame and rejection that follow someone with that label is called what?",
      choices: ["Stigma", "Strain", "A stereotype", "A positive sanction"], answer: 0,
      why: "Stigma means shame or rejection aimed at someone seen as different. The label followed him even after he served his time.",
      hint: "Which word means shame or rejection aimed at a person?",
      revealTitle: "Why it matters",
      reveal: "Labeling theory warns about this. If a label blocks every job, a person may start to act the part. Many states and cities now <b>\"ban the box.\"</b> That means job forms wait to ask about a record." }
  ],
  end: {
    kicker: "Court is out of session", title: "Your docket",
    html: st => `<div class="cards3">
        <div class="mini"><b>🚌 Rosa Parks</b><span>Deviance depends on time and place</span></div>
        <div class="mini"><b>⚡ The shock machine</b><span>In that lab, saying no was deviant</span></div>
        <div class="mini"><b>🎓 Fake rowers</b><span>Strain: innovation</span></div>
        <div class="mini"><b>👜 Anna Delvey</b><span>Labeling: living up to the label</span></div>
        <div class="mini"><b>🚗 Car-theft videos</b><span>Differential association</span></div>
        <div class="mini"><b>📱 Devious licks</b><span>Informal positive sanction</span></div>
        <div class="mini"><b>📂 Frances Haugen</b><span>Labeling: who is judging</span></div>
        <div class="mini"><b>📄 The job hunt</b><span>Stigma</span></div></div>
      <p class="bigidea">Breaking a rule isn't always wrong. <b>Society decides what counts as deviant</b>, and that can change.</p>`
  },
  write: {
    id: "w1", short: "Which theory explains a case + which agent taught it", heading: "Write your opinion for the court",
    label: "Pick one case. Which theory explains it best? Who might have taught them to do it?",
    help: "Theories: strain, differential association, labeling. Who teaches us (agents of socialization): family, school, friends, media, religion, work.",
    stem: "___ explains this best because ___. The agent that taught it was ___.",
    min: 80, more: "Name the case, the theory, and who taught it.",
    mustAll: [{ words: ["strain", "innovat", "differential", "association", "label", "stigma", "merton", "sutherland", "becker", "relative"], msg: "Name a theory: strain, differential association, or labeling." },
              { words: ["family", "parent", "school", "peer", "friend", "media", "tiktok", "video", "social media", "netflix", "religion", "church", "work", "job", "coworker"], msg: "Name who taught it: family, school, friends, media, religion, or work." },
              { words: ["because", "since"], msg: "Say why. Use the word \"because.\"" }]
  }
};
