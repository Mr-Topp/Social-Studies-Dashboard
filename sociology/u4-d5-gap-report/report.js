// GAP REPORT (Sociology Unit 4, Fynn 12-07).
// Fynn: Soc Unit 4 needs a project like Gov + USH because winter break sits between the last lesson and the test.
// He chose "Replace the test": on Mon 1/4 this project IS the Unit 4 summative (Form A/B stay as backups).
// Runs on shared/exhibit-project.js (same engine as Break the Balance and the Modern America Museum).
// Every fact is from Fynn's Unit 4 deck (Days 1–4) and the Iowa standards Soc.12–Soc.15.
// q: first option is the right one (choices shuffle). backup = only shows after a miss (effort time, not scored).
(function () {
  const F = n => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(n) + "?width=1280";
  window.EXHIBIT = {
    id: "soc-u4-d5-gap-report",
    title: "Day 5 · Gap Report (Project · Unit 4 Summative)",
    standard: "SS.9-12.Soc.12, SS.9-12.Soc.13, SS.9-12.Soc.14, SS.9-12.Soc.15",
    key: "socgap1",
    games: ["soc-u4-gap-a", "soc-u4-gap-b", "soc-u4-gap-c"],
    know: [
      { std: "SS.9-12.Soc.12", title: "Stratification: society has layers", ican: "explain how layers shape a society and a person's chances.",
        points: ["Social stratification = a society ranking groups into layers by wealth, power, and prestige.", "Closed system (caste, slavery): birth decides. Open system (U.S. class): you can move, but where you start still matters.", "Weber: class (money), status (respect), power (getting your way). They don't always match.", "Global stratification: rich core countries vs. poor periphery. Theories: modernization, dependency, world systems."],
        q: { t: "About 6 in 10 first-class Titanic passengers lived, but only about 1 in 4 in third class. What does that show?", o: ["Stratification is a trait of society: your layer shaped your chances", "Third-class passengers were worse swimmers", "The ship had no lifeboats at all", "Class didn't matter on the Titanic"], why: "Same ship, different layers." } },
      { std: "SS.9-12.Soc.13", title: "Effects of inequality", ican: "analyze how inequality hurts groups and people.",
        points: ["Life chances = your odds of good health, safety, school, and steady work.", "Chetty (2016): the richest 1% of men lived about 15 years longer than the poorest 1%.", "Gaps: typical Black family wealth about 16 cents per White-family dollar (2022); women earn about 82 cents per man's dollar (2025).", "Inequality leads to social problems and conflict: between groups (Deere strike) and inside groups (workers voting down offers)."],
        q: { t: "Which is the best example of a life chance?", o: ["Your odds of getting good health care", "Your favorite sports team", "The color of your car", "Which music you like"], why: "Life chances are your odds at health, school, safety, and work." } },
      { std: "SS.9-12.Soc.14", title: "Institutions and inequality", ican: "explain how institutions can make gaps bigger or smaller.",
        points: ["A social institution = a big, lasting system: schools, the economy, courts, health care, government.", "Institutional inequality = rules or routines that give groups unequal chances, even if no one means harm.", "Examples: school money tied to property taxes, tracking, redlining, the school-to-prison pipeline.", "Institutions can also challenge inequality: Brown v. Board (1954), Iowa's state school aid, Gideon (1963)."],
        q: { t: "Schools in areas with pricey homes raise more money at the same tax rate. That's an example of…", o: ["Institutional inequality", "Upward mobility", "A social movement", "Intra-group conflict"], why: "A rule (property tax) gives unequal chances, even if no one means harm." } },
      { std: "SS.9-12.Soc.15", title: "Responding to inequality", ican: "evaluate how people and groups have fought inequality.",
        points: ["Individual responses: going back to school, training, moving for work.", "Social movements: the Montgomery bus boycott (381 days), Edna Griffin in Des Moines (1948), Carrie Chapman Catt and the 19th Amendment, the ADA (1990).", "Policy responses: the Civil Rights Act (1964), Voting Rights Act (1965), Social Security, Pell Grants, the minimum wage.", "Every response has limits: cost, time, backlash, or laws that don't change things overnight."],
        q: { t: "The Voting Rights Act of 1965 is an example of which kind of response?", o: ["A policy response", "An individual response", "A closed system", "Inter-group conflict"], why: "Government acting with a law = a policy response." } }
    ],
    days: [
      { day: 1, name: "Layers at home and abroad", places: ["layers", "lifechances", "global"] },
      { day: 2, name: "Institutions", places: ["schools", "katrina"] },
      { day: 3, name: "Gaps and conflict", places: ["wealthgap", "paygap", "conflict"] },
      { day: 4, name: "Fighting back", places: ["movements", "policy"] }
    ],
    fields: [
      { k: "gap", head: "The gap: who and what", std: "your report's standard", min: 14, hits: 2,
        hint: "Name the gap: which groups, and what's unequal between them. Use facts from your notes.",
        starter: "The gap is between ____ and ____. One group has ____, while the other ____.",
        ph: "The gap is between first-class and third-class passengers…",
        need: "use facts from your notes: which groups, and what's unequal." },
      { k: "proof", head: "The proof: data + cause", std: "your report's standard", min: 14, hits: 2,
        hint: "Give one number that proves the gap is real, then explain what causes it (an institution, a rule, or history).",
        starter: "The data shows ____. This gap happens because ____.",
        ph: "About 6 in 10 first-class passengers lived, but…",
        need: "give a number from your notes and a cause.",
        must: /\d/, mustMsg: "include at least one number from your notes as proof." },
      { k: "fix", head: "Fix it: a response + its limit", std: "your report's standard", min: 14, hits: 1,
        hint: "Pick one way to close the gap (a person, a movement, or a policy). Then say one limit: why it might not fully work.",
        starter: "One response is ____. It helps because ____. But ____.",
        ph: "One response is a policy like…",
        need: "connect your fix to your topic (use a word or fact from your notes).",
        must: /\b(but|however|though|although|yet|limit|except)\b/i, mustMsg: "name one limit (try “But…”)." }
    ],
    text: {
      thing: "report", things: "reports", Thing: "Report", room: "Wall",
      samples: ["katrina", "layers", "paygap", "movements"],
      startH2: "Today you're a sociologist. You're publishing a Gap Report.",
      startP: "All unit you studied how society sorts people into layers, how gaps hurt people, how institutions make gaps bigger or smaller, and how people fight back. You make one poster-style <b>Gap Report</b>: name a gap, prove it with data, and pitch a fix (and its limit). Then you read the class wall. <b>This project is your Unit 4 test.</b>",
      three: [["1. Know it", "4 cards: what each standard says you need to know. One quick check each.", "8 min"],
              ["2. Choose + research", "Pick a gap. Read its notes. Answer 2 \"why\" questions.", "8 min"],
              ["3. Build your report", "Photos, layout, and 3 short boxes: the gap, the proof, the fix.", "19 min"],
              ["4. Read the wall + explain", "9 more reports, 2 questions each. Then a 3–4 sentence answer.", "25 min"]],
      startBtn: "Start my report", time: "About 60 minutes · finish by Wed 1/6",
      chooseH2: "Choose your gap",
      chooseP: "Which gap do you want to report on? You'll get its research file.",
      studioP: "A good Gap Report <b>proves</b> something: who's on each side of the gap, a number that shows it's real, what causes it, and a fix with an honest limit. Classmates see a number, not your name, and they answer questions from it.",
      titleHint: "Make people stop and read. 3–10 words.",
      titlePh: "Like: Same Ship, Different Odds",
      hangBtn: "Post it on the wall",
      wallOpen: "Now read the wall. Every report you didn't make has 2 questions about what it means. When you finish, the finish page shows everyone's completed work.",
      hallKick: "Sociology · Unit 4 · Class Research Wall", hallTitle: "The Gap Report Wall",
      doneIcon: "📊", countsAs: "Unit 4 summative (project is the test)"
    },
    explain: [
      { id: "e1", std: "SS.9-12.Soc.12, SS.9-12.Soc.13", q: "Is the U.S. class system truly open? Use one gap from the wall as evidence.",
        starter: "The U.S. class system is ____ open because ____. For example, ____.", four: "Go for a 4: compare it to a closed system (caste or slavery) or to global stratification." },
      { id: "e2", std: "SS.9-12.Soc.14", q: "Pick one institution from the wall. How does it reinforce inequality, and how could it challenge it?",
        starter: "The ____ can reinforce inequality when ____. It could challenge inequality by ____.", four: "Go for a 4: use a fact from a second report to back you up." },
      { id: "e3", std: "SS.9-12.Soc.15", q: "Frederick Douglass said, “Power concedes nothing without a demand.” Is he right? Use one response from the wall.",
        starter: "Douglass is ____ because ____. For example, ____. But ____.", four: "Go for a 4: compare a movement response with a policy response. Which worked better?" }
    ],
    curator: {
      layers: { l: "split", c: "navy", f: "elegant", t: "Same Ship, Different Odds", ph: [0, 1], fx: {
        gap: "The gap is between first-class and third-class passengers on the Titanic. First class had suites and lifeboat access; third class slept near the bottom.",
        proof: "About 6 in 10 first-class passengers lived, but only about 1 in 4 in third class. Your layer, not just luck, shaped who lived.",
        fix: "One response is fair rules, like lifeboats for everyone. But stratification is a trait of society, so a rule on one ship doesn't fix the layers." } },
      lifechances: { l: "split", c: "teal", f: "modern", t: "Money Buys Years", ph: [0, 1], fx: {
        gap: "The gap is between the richest and poorest Americans. Rich families can pay for doctors, safe housing, and time off when sick.",
        proof: "Chetty found the richest 1% of men lived about 15 years longer than the poorest 1%. In 2025, 26.7 million Americans had no health insurance.",
        fix: "One response is health centers that charge what people can afford, like Davenport's. But they can't fix pollution or risky jobs." } },
      global: { l: "hero", c: "brick", f: "block", t: "Rich in Cobalt, Still Poor", ph: [0], fx: {
        gap: "The gap is between rich core countries and poor periphery countries. DR Congo digs cobalt for phone batteries but stays low income.",
        proof: "About 3 of every 4 tons of cobalt come from Congo, but most leaves to be refined. About 824 million people live on under $3 a day.",
        fix: "One response is charity, like MrBeast's 100 wells. But critics like Boniface Mwangi asked why leaders hadn't done it; charity doesn't change the system." } },
      schools: { l: "split", c: "gold", f: "headline", t: "Follow the School Money", ph: [0, 1], fx: {
        gap: "The gap is between schools in wealthy areas and schools in poor areas. Rich areas can pay for more teachers and AP classes.",
        proof: "About 44% of school money came from local sources, mostly property tax. Black students were 15.5% of students but 39% of suspensions.",
        fix: "One response is state aid, like Iowa's, which shrinks the gap. But fundraisers can widen it again, since richer families give more." } },
      katrina: { l: "split", c: "charcoal", f: "news", t: "Same Storm, Different Damage", ph: [0, 1], fx: {
        gap: "The gap is between families who could leave New Orleans and families who couldn't. Poor families had no car to escape.",
        proof: "About 1 in 4 households had no car. The government's levees broke, more than 1,800 people died, and thousands waited days at the Superdome.",
        fix: "One response is buses for anyone without a car. But that only works if institutions plan and act fast, which they didn't in 2005." } },
      wealthgap: { l: "split", c: "oxblood", f: "serif", t: "Red Lines, Lasting Gaps", ph: [0, 1], fx: {
        gap: "The gap is between White and Black families' wealth. Homes are how most families build wealth and pass it down.",
        proof: "In 2022 the typical White family had about $285,000; the typical Black family about $44,900. Redlining in the 1930s blocked home loans.",
        fix: "One response was the Fair Housing Act of 1968, which banned this bias. But decades of lost home wealth still get passed down." } },
      paygap: { l: "hero", c: "plum", f: "poster", t: "82 Cents on the Dollar", ph: [0], fx: {
        gap: "The gap is between women's and men's typical pay. Intersectionality means race and gender together can raise the risk.",
        proof: "In 2025 women earned a median $1,089 a week; men earned $1,326. That's about 82 cents. Black women's pregnancy death rate was 44.8 vs. 14.2.",
        fix: "One response is equal-pay laws. But the gap also comes from job choices, caregiving time, and expectations, which laws can't fully change." } },
      conflict: { l: "hero", c: "forest", f: "stencil", t: "10,000 Workers Walk Out", ph: [0], fx: {
        gap: "The gap is between Deere workers and the company over how to split record profits. Conflict theory says groups compete for scarce resources.",
        proof: "In 2021 about 10,000 Deere workers went on strike. They voted down two offers before approving a third, ending a five-week strike.",
        fix: "One response is organizing, like a union strike. But striking means losing paychecks, and workers even argued among themselves." } },
      movements: { l: "split", c: "sky", f: "headline", t: "Power Concedes Nothing", ph: [0, 1], fx: {
        gap: "The gap was between Black and white riders in Montgomery, who were treated unequally on city buses.",
        proof: "Black riders boycotted the buses for 381 days until they were desegregated in 1956. In 1948 Edna Griffin led sit-ins in Des Moines.",
        fix: "One response is a social movement. It worked in Montgomery, but it took over a year of walking and carpools, and many people risked their jobs." } },
      policy: { l: "split", c: "mint", f: "round", t: "A Law Opens the Door", ph: [0, 1], fx: {
        gap: "The gap was between Black and white Americans' right to vote. In Lowndes County, Alabama, not one Black person was registered.",
        proof: "The Voting Rights Act became law on Aug. 6, 1965. Five days later Watts erupted. The minimum wage has been $7.25 since 2009.",
        fix: "One response is a policy, like a new law. But John Lewis shows the law didn't end the fight; SNCC still had to register voters." } }
    },
    places: {
      layers: {
        name: "Society Has Layers", day: 1, years: "1912 · today", icon: "🚢",
        pitch: "Same ship, different layers, different odds of living.",
        photos: [
          { src: F("1912_Titanic_Departure.jpg"), cap: "The Titanic leaving Southampton, England, April 1912" },
          { src: F("RMS_Titanic_3.jpg"), cap: "The RMS Titanic, 1912" }
        ],
        facts: [
          "Social stratification is the way a society ranks groups into layers, based on wealth, power, and prestige (respect). The word comes from rock layers (strata).",
          "When the Titanic sank in 1912, about 6 in 10 first-class passengers lived. Only about 1 in 4 in third class did. Stratification is a trait of society, not just of people.",
          "Closed system: birth decides (India's caste system, slavery). Open system, like the U.S. class system: you can move up or down. That's social mobility.",
          "Of U.S. kids born around 1980, only 7.5% from the bottom fifth of incomes reached the top fifth; 36.5% born in the top fifth stayed there.",
          "Max Weber: class (money), status (respect), and power (getting your way). A pastor may have high status but low pay."
        ],
        wait: ["“Anna Delvey” faked status, the look of being rich, to get the perks of class. In 2019 a jury convicted her of grand larceny."],
        extraWords: "stratification layers class titanic first third mobility open closed caste weber status power",
        q: [
          { std: "SS.9-12.Soc.12", kind: "What does it show?", t: "Only 7.5% of kids born in the bottom fifth reached the top fifth. What does that say about the U.S. “open” system?", o: ["People can move, but where you start still matters a lot", "Everyone ends up in the same layer", "The U.S. is a closed caste system", "Mobility is equal for every kid"], why: "Open, but not equally open." },
          { std: "SS.9-12.Soc.12", kind: "Use the lens", t: "A lottery winner gets rich overnight but isn't respected by old-money families. In Weber's terms, they gained…", o: ["Class, but not status", "Status, but not class", "Power, but not class", "Nothing at all"], why: "Class = money. Status = respect. They don't always match." } ],
        backup: { std: "SS.9-12.Soc.12", kind: "Sort it", t: "Which is an example of a closed system?", o: ["India's caste system, where birth set your job and marriage", "Getting promoted after earning a degree", "Moving to a new city for work", "Winning a scholarship"] },
        help: {
          gap: { know: ["Layers are based on wealth, power, and prestige", "Titanic: first class had suites; third class slept near the bottom", "Closed (caste, slavery) vs. open (U.S. class) systems", "Weber: class, status, and power don't always match"], ask: ["Which two groups are on each side of your gap?", "Is the system you're describing open or closed? How do you know?"] },
          proof: { know: ["Titanic: about 6 in 10 first class lived vs. about 1 in 4 third class", "Kids born ~1980: 7.5% bottom → top; 36.5% top stayed top", "Four rules: a trait of society, passed to kids, in every society, with beliefs that make it seem fair", "Ellis Island 1892–1954: about 12 million came hoping to move up"], ask: ["Which number proves your gap is real?", "What causes the gap: your choices, or the layer you start in?"] },
          fix: { know: ["Mobility paths: school, work, moving for jobs", "Functionalists: rewards pull skilled people into key jobs (Davis + Moore, 1945)", "Conflict view: groups with power protect their advantages", "Beliefs can make layers seem fair, so people don't push back"], ask: ["What would make the system more open?", "What's one limit: why might your fix not work?"] }
        }
      },
      lifechances: {
        name: "Life Chances", day: 1, years: "2016 · 2025", icon: "🏥",
        pitch: "Money buys more than stuff. It can buy years of life.",
        photos: [
          { src: F("Immigrants_-_Ellis_Island_LCCN2001704437.jpg"), cap: "Immigrants at Ellis Island, hoping to move up (Library of Congress)" },
          { src: F("Empty_classroom.jpg"), cap: "A classroom. Education is one path to better life chances." }
        ],
        facts: [
          "Life chances are your odds of good health, safety, school, and steady work. Weber named them.",
          "Raj Chetty's 2016 study: men in the richest 1% lived about 15 years longer than men in the poorest 1% (about 10 years for women).",
          "In 2025, 26.7 million Americans (7.9%) had no health insurance all year. In 2025 a family of four was poor if it earned under $32,649.",
          "Income is money coming in. Wealth is what you own minus what you owe. Wealth is a cushion: when a $900 bill hits, savings catch the fall.",
          "About 90% of kids born in 1940 grew up to earn more than their parents. For kids born in the 1980s, it was only about 50%."
        ],
        wait: ["Brooke has $85 and takes a payday loan for a bad day. It costs about 400% a year. Less money can mean pricier loans."],
        extraWords: "life chances health insurance chetty income wealth poverty line cushion lifespan",
        q: [
          { std: "SS.9-12.Soc.13", kind: "Why?", t: "Why would money change how long someone lives?", o: ["It buys doctor visits, safer housing, healthy food, and time off when sick", "Rich people are born with better genes", "Money itself makes people live longer", "Poor people choose not to see doctors"], why: "Money buys things that protect health." },
          { std: "SS.9-12.Soc.13", kind: "Compare", t: "Two workers earn the same pay. Only one has savings. A $900 bill hits. Why is it worse for one?", o: ["Same income, but only one has wealth as a cushion", "One worker earns more money", "One worker's car is more expensive", "The bill is bigger for one of them"], why: "Wealth, not income, caught the fall." } ],
        backup: { std: "SS.9-12.Soc.13", kind: "Trend", t: "What happened to the share of kids who earn more than their parents?", o: ["It fell from about 90% (born 1940) to about 50% (born 1980s)", "It rose from 50% to 90%", "It stayed at 100%", "It dropped to zero"] },
        help: {
          gap: { know: ["Life chances = odds of good health, safety, school, steady work", "Income = money coming in · Wealth = own minus owe", "Same income can mean very different safety", "Poverty line 2025: under $32,649 for a family of four"], ask: ["Which groups have very different odds in your gap?", "Is your gap about income, wealth, or both?"] },
          proof: { know: ["Chetty 2016: richest 1% men lived ~15 years longer than poorest 1%", "26.7 million (7.9%) uninsured all year, 2025", "Bachelor's degree $1,578/week vs. high school $966 (2025)", "Earning more than parents: ~90% (born 1940) → ~50% (1980s)"], ask: ["Which number best proves your gap?", "What causes the gap: pollution, risky jobs, putting off care, or something else?"] },
          fix: { know: ["Health centers that charge what you can afford (Davenport, Iowa)", "Education is one path up, but it costs time and money", "Pell Grants help low-income students pay for college", "Payday loans can cost about 400% a year"], ask: ["What response would close your gap the most?", "What would still be hard even with your fix?"] }
        }
      },
      global: {
        name: "Global Stratification", day: 1, years: "1960 · 1974 · 2024", icon: "🌍",
        pitch: "Where you're born can add or take away 15 years.",
        photos: [
          { src: F("Artisanal_cobalt_miners_in_the_Democratic_Republic_of_Congo.jpg"), cap: "Miners digging cobalt by hand in DR Congo" }
        ],
        facts: [
          "Global stratification is inequality between countries. The World Bank sorts countries by income per person: low income ($1,175 a year or less, like Chad) to high income (over $14,375, like the U.S.).",
          "In 2024, about 824 million people, roughly 1 in 10 on Earth, lived on under $3.00 a day. That's extreme poverty.",
          "People in high-income countries lived about 80 years on average; in low-income countries, about 65 (2024).",
          "Three theories: modernization (poor countries haven't developed yet, Rostow 1960), dependency (rich countries got rich taking from poor ones), and world systems (core, semi-periphery, periphery, Wallerstein 1974).",
          "About 3 of every 4 tons of the world's cobalt, used in phone batteries, comes from DR Congo. Many miners dig by hand for low pay, and most cobalt leaves to be refined."
        ],
        wait: ["In The Hunger Games, the Capitol is the core and the districts are the periphery: District 12 digs the coal, the Capitol keeps the wealth."],
        extraWords: "global stratification countries poverty core periphery dependency modernization world systems cobalt congo",
        q: [
          { std: "SS.9-12.Soc.12", kind: "Use the theory", t: "Congo digs most of the world's cobalt but stays poor, because others profit from its raw goods. Which theory says that?", o: ["Dependency theory", "Modernization theory", "Functionalism", "Intersectionality"], why: "Dependency: rich countries profit from poor countries' raw goods." },
          { std: "SS.9-12.Soc.12", kind: "Why?", t: "Why do people in high-income countries live about 15 years longer?", o: ["Clean water, doctors, vaccines, food, and safe childbirth", "They exercise more than everyone else", "They live in colder places", "Low-income countries have no hospitals at all"], why: "Country wealth shapes basic life chances." } ],
        backup: { std: "SS.9-12.Soc.12", kind: "Sort it", t: "In world systems theory, what does the periphery mostly provide?", o: ["Raw goods and cheap labor", "Technology and banks", "Movies and music", "Weapons for the core"] },
        help: {
          gap: { know: ["Global stratification = inequality between countries", "Low income: ≤ $1,175/person (Chad) · High: > $14,375 (U.S.)", "Core (U.S., Germany) · semi-periphery (Mexico) · periphery (Chad)", "Absolute poverty = not enough for basics · Relative = poor compared to neighbors"], ask: ["Which countries or regions are on each side of your gap?", "Is it absolute or relative poverty?"] },
          proof: { know: ["~824 million (1 in 10) under $3.00 a day, 2024", "Life expectancy: ~80 (high income) vs. ~65 (low income)", "Congo: ~3 of every 4 tons of cobalt; miners dig by hand; refined elsewhere", "By 1913 Europe ruled almost all of Africa as colonies"], ask: ["Which number proves your gap?", "Which theory explains the cause best: modernization, dependency, or world systems?"] },
          fix: { know: ["Modernization fix: technology, factories, schools, investment (South Korea)", "Critics: modernization blames poor countries, ignores colonialism", "Charity: MrBeast's 100 wells (2023)", "Kenyan activist Boniface Mwangi asked why leaders hadn't done it"], ask: ["Does charity fix the gap, or does the system need to change?", "What's one limit of your fix?"] }
        }
      },
      schools: {
        name: "Schools and Courts", day: 2, years: "1954 · 1985 · 2014", icon: "🏫",
        pitch: "School money follows home values. Discipline gaps follow kids to court.",
        photos: [
          { src: F("Empty_classroom_2020.jpg"), cap: "An empty classroom" },
          { src: F("Empty_classroom.jpg"), cap: "A classroom with desks in rows" }
        ],
        facts: [
          "A social institution is a big, lasting system that meets a need, like schools, the economy, courts, and government. Institutional inequality = rules or routines that give groups unequal chances, even if no one means harm.",
          "In 2020–21, about 44% of public school money came from local sources, mostly property taxes. Areas with pricey homes raise more at the same rate. Iowa's state aid shrinks the gap.",
          "Tracking places students in levels. Jeannie Oakes (1985) found low-track classes got easier work and more focus on following rules.",
          "School-to-prison pipeline: in 2013–14, Black students were 15.5% of public school students but about 39% of those suspended.",
          "Brown v. Board (1954): “Separate educational facilities are inherently unequal.” Iowa's top court banned school segregation 86 years earlier (Clark v. Board, 1868)."
        ],
        wait: ["Since Gideon v. Wainwright (1963), if you're charged with a serious crime and can't afford a lawyer, the state must give you one."],
        extraWords: "schools school funding property tax tracking pipeline suspended brown institution courts",
        q: [
          { std: "SS.9-12.Soc.14", kind: "Cause", t: "Why can wealthy areas raise more school money at the same tax rate?", o: ["Their homes are worth more, so the same property tax brings in more", "They pay a higher tax rate than poor areas", "The state gives them extra money", "They have fewer students to teach"], why: "Property tax money follows home values." },
          { std: "SS.9-12.Soc.14", kind: "Both lenses", t: "A functionalist says tracking sorts talent for future jobs. What would a conflict theorist ask?", o: ["Who gets placed low, and who gains from it?", "How can we make tracking faster?", "Why do students like honors classes?", "How many tracks should a school have?"], why: "Conflict theory asks who has power and who benefits." } ],
        backup: { std: "SS.9-12.Soc.14", kind: "Define it", t: "What is the school-to-prison pipeline?", o: ["Suspensions and police referrals pushing students out of class toward courts", "A program that trains students to be police", "A bus route from school to the courthouse", "A law that closes failing schools"] },
        help: {
          gap: { know: ["Institutional inequality: rules that give unequal chances, even with no one meaning harm", "Discrimination = unfair treatment because of a group", "School money: ~44% local, mostly property tax (2020–21)", "Tracking: honors vs. basic levels"], ask: ["Which students are on each side of your gap?", "Is it institutional inequality, discrimination, or both?"] },
          proof: { know: ["Black students: 15.5% of students, ~39% of suspensions (2013–14)", "Oakes (1985), 25 schools: low track = easier work, more rule-following", "Pricey homes → more money → more teachers, more AP classes", "Brown (1954): 9–0, separate is inherently unequal"], ask: ["Which number proves your gap?", "Which rule or routine causes it?"] },
          fix: { know: ["Iowa's state aid shrinks the funding gap", "Fundraisers can widen it again (richer families give more)", "Brown v. Board (1954) and Iowa's Clark v. Board (1868)", "Gideon (1963): a lawyer for anyone charged with a serious crime"], ask: ["Can a court ruling alone fix unequal schools? Why or why not?", "What's one limit of your fix?"] }
        }
      },
      katrina: {
        name: "Hurricane Katrina", day: 2, years: "2005", icon: "🌀",
        pitch: "The storm hit everyone. Institutions decided who got out.",
        photos: [
          { src: F("Superdome_shelter.jpg"), cap: "People sheltering at the Superdome in New Orleans after Hurricane Katrina, 2005" },
          { src: F("Hurricane_Katrina_survivors_in_Houston_Astrodome.jpg"), cap: "Katrina survivors sheltering in the Houston Astrodome, 2005" }
        ],
        facts: [
          "In August 2005, New Orleans ordered everyone to leave before Hurricane Katrina. But about 1 in 4 households didn't have a car, and many of those families were poor.",
          "The levees, built by the government, broke. The worst flooding hit low-lying neighborhoods.",
          "More than 1,800 people died.",
          "Tens of thousands waited for days at the Superdome and the Convention Center for help.",
          "Institutions like the government and the economy decided who got out, who got help, and how fast."
        ],
        wait: ["In I Survived Hurricane Katrina, Barry's family gets stuck in traffic, his sister gets sick, and they turn back home. Then the levees break."],
        extraWords: "katrina hurricane new orleans levees superdome car evacuate flood government institutions storm",
        q: [
          { std: "SS.9-12.Soc.14", kind: "Cause", t: "The city told everyone to leave. Why didn't everyone?", o: ["About 1 in 4 households had no car, and many were poor", "Everyone wanted to stay and watch the storm", "The roads out of the city were closed all week", "The storm surprised everyone with no warning"], why: "Being told to leave isn't the same as being able to." },
          { std: "SS.9-12.Soc.14", kind: "Institutions", t: "Which institution built the levees that broke?", o: ["The government", "Local churches", "Families in each neighborhood", "The Superdome"], why: "An institution's failure hit poor neighborhoods hardest." } ],
        backup: { std: "SS.9-12.Soc.14", kind: "Big idea", t: "The storm hit everyone. What decided who got out and who got help?", o: ["Institutions like the government and the economy", "Pure luck, nothing else", "Which sports team people cheered for", "How brave each person was"] },
        help: {
          gap: { know: ["Same storm, different damage", "Families with cars vs. families without", "Low-lying neighborhoods flooded worst", "Institutions = government, the economy"], ask: ["Which groups are on each side of your gap?", "Why is “just leave” harder for some families?"] },
          proof: { know: ["About 1 in 4 households had no car", "More than 1,800 died", "Tens of thousands waited days at the Superdome + Convention Center", "Government-built levees broke"], ask: ["Which number proves the gap?", "Which institution failed, and how?"] },
          fix: { know: ["Plans for people without cars (buses, shelters)", "Stronger levees for every neighborhood", "Faster help from the government", "Community responses: neighbors helping neighbors"], ask: ["Which response would have saved the most lives?", "What would still be hard even with your fix?"] }
        }
      },
      wealthgap: {
        name: "The Racial Wealth Gap", day: 3, years: "1930s · 1968 · 2022", icon: "🏠",
        pitch: "Red lines on a 1930s map still show up in family wealth today.",
        photos: [
          { src: F("Home_Owners'_Loan_Corporation_Philadelphia_redlining_map.jpg"), cap: "A 1930s Home Owners' Loan Corporation map of Philadelphia. Red areas were labeled “hazardous.”" },
          { src: F("Holc_redlining_1937.jpeg"), cap: "A 1937 HOLC redlining map" }
        ],
        facts: [
          "Wealth is what you own minus what you owe. Homes are how most families build wealth and pass it down.",
          "In 2022, the typical White family had about $285,000 in wealth. The typical Black family had about $44,900. That's about 16 cents per White-family dollar (Federal Reserve).",
          "In the 1930s, the Home Owners' Loan Corporation graded neighborhoods. Red areas were labeled “hazardous,” and lenders often refused loans there. Black and immigrant neighborhoods were often marked red. Cedar Rapids had one of these maps too.",
          "The Fair Housing Act of 1968 banned this kind of bias.",
          "In mid-2026, the richest 1% of U.S. households held about 32% of all household wealth; the bottom half held less than 3%."
        ],
        wait: ["Median vs. mean: picture 10 families. If one is a billionaire, the average looks huge, but the other 9 aren't rich. That's why researchers use the median."],
        extraWords: "wealth gap redlining homes loans black white families map hoLC fair housing",
        q: [
          { std: "SS.9-12.Soc.13", kind: "Cause and effect", t: "Redlining ended in 1968. Why does the wealth gap still exist today?", o: ["Families who were blocked from buying homes couldn't build wealth to pass down", "The wealth gap started in 2022", "Black families chose not to buy homes", "Redlining is still legal"], why: "Wealth is passed down, so old blocks still matter." },
          { std: "SS.9-12.Soc.14", kind: "Name it", t: "Lenders refused loans in neighborhoods marked red. Which institution is that?", o: ["The economy (banking and housing)", "Religion", "The family", "Sports"], why: "Banks and housing are part of the economy." } ],
        backup: { std: "SS.9-12.Soc.13", kind: "Read the data", t: "Why do researchers use median wealth, not the average?", o: ["A few super-rich families make the average look much higher than most people have", "The median is always bigger", "The average is illegal to report", "The median counts only rich families"] },
        help: {
          gap: { know: ["Wealth = own minus owe; homes are how most families build it", "Typical White family vs. typical Black family wealth", "Redlining: refusing loans in certain neighborhoods", "Black and immigrant neighborhoods often marked red"], ask: ["Who's on each side of your gap?", "Why do homes matter so much for wealth?"] },
          proof: { know: ["2022: ~$285,000 (White) vs. ~$44,900 (Black) = about 16 cents per dollar", "1930s HOLC maps: red = “hazardous,” loans refused", "Cedar Rapids had one of these maps too", "Richest 1% held ~32% of wealth; bottom half < 3% (mid-2026)"], ask: ["Which number proves your gap?", "How does a 1930s map cause a gap in 2022?"] },
          fix: { know: ["Fair Housing Act (1968) banned this bias", "Lost home wealth still gets passed down", "Policy responses: laws and programs", "Movement responses: marches, boycotts, lawsuits"], ask: ["Did the Fair Housing Act close the gap? What's your evidence?", "What would it take to really close it?"] }
        }
      },
      paygap: {
        name: "Gender, Race, and Pay", day: 3, years: "1962 · 1989 · 2025", icon: "⚖️",
        pitch: "82 cents on the dollar, and two walls at once.",
        photos: [
          { src: F("Katherine_Johnson_at_NASA,_in_1966.jpg"), cap: "Katherine Johnson at NASA, 1966" }
        ],
        facts: [
          "The gender pay gap compares typical pay. In 2025, women working full time earned a median $1,089 a week; men earned $1,326. That's about 82 cents per dollar.",
          "Causes researchers point to: different jobs, time off for caregiving, expectations about who does what, and discrimination. It's a typical number, so not every woman earns less.",
          "Intersectionality: race, gender, and class can work together to shape your chances. Kimberlé Crenshaw named it in 1989.",
          "In 2024, Black women died from pregnancy-related causes at 44.8 per 100,000 births; White women at 14.2.",
          "Hidden Figures: Black women doing math for NASA around 1960 faced two walls: a separate office as Black workers, and shut out of meetings as women. In 1962 John Glenn asked Katherine Johnson to check the computer's numbers."
        ],
        wait: ["In Barbie, the Barbies hold every top job. The movie flips the roles so you notice who gets power, jobs, and pay."],
        extraWords: "gender pay gap women men 82 cents intersectionality race crenshaw hidden figures nasa",
        q: [
          { std: "SS.9-12.Soc.13", kind: "Read the data", t: "What can the 82-cent statistic NOT prove by itself?", o: ["That every woman earns less than every man doing the same job", "That women's typical pay is lower", "That a gap exists", "That full-time pay was measured"], why: "It's a typical (median) number." },
          { std: "SS.9-12.Soc.13", kind: "Define it", t: "Why is Hidden Figures an example of intersectionality?", o: ["The women faced barriers for being Black AND for being women", "It's a movie about math", "Everyone at NASA was treated the same", "It only shows a gender gap"], why: "Race and gender worked together." } ],
        backup: { std: "SS.9-12.Soc.13", kind: "Cause", t: "Which is one cause researchers give for the gender pay gap?", o: ["Time off for caregiving", "Women don't work full time", "Men work in every job", "Pay is set by birth order"] },
        help: {
          gap: { know: ["Gender pay gap = typical pay for women vs. men", "Intersectionality (Crenshaw, 1989): race + gender + class together", "Hidden Figures: two walls at once at NASA", "It's a typical number, not every person"], ask: ["Who's on each side of your gap?", "Does more than one part of who someone is matter here?"] },
          proof: { know: ["2025: women $1,089/week vs. men $1,326 ≈ 82 cents", "2024 pregnancy deaths: 44.8 (Black women) vs. 14.2 (White women) per 100,000", "Mary Jackson needed city permission to take classes at an all-white school", "Causes: job types, caregiving, expectations, discrimination"], ask: ["Which number proves your gap?", "Which cause matters most, and why?"] },
          fix: { know: ["Equal-pay laws ban paying differently for the same job", "Caregiving support (paid leave, child care)", "Movements won the vote for women (19th Amendment, 1920)", "Laws can't fully change expectations"], ask: ["What would close the gap the most?", "What's one limit of your fix?"] }
        }
      },
      conflict: {
        name: "Inequality and Conflict", day: 3, years: "1912 · 2021", icon: "✊",
        pitch: "10,000 Deere workers walked out. Why risk your own paycheck?",
        photos: [
          { src: F("1912_Lawrence_Textile_Strike_1.jpg"), cap: "Strikers in Lawrence, Massachusetts, 1912" }
        ],
        facts: [
          "Conflict theory (from Karl Marx): groups compete for scarce resources like money, jobs, and power. Groups on top try to keep their advantages; groups below push back.",
          "1912: mill workers in Lawrence, Massachusetts, went on strike after a pay cut.",
          "2021: about 10,000 John Deere workers in Iowa and other states went on strike over how to split record profits. That's inter-group conflict.",
          "Deere workers voted down two contract offers before approving a third in November 2021, ending a five-week strike. Arguing inside the group = intra-group conflict.",
          "A social problem hurts large numbers of people. On one night in January 2025, 745,652 people in the U.S. were homeless."
        ],
        wait: ["In A Bug's Life, the ants outnumber the grasshoppers a hundred to one. Hopper keeps them scared so they never figure it out."],
        extraWords: "conflict strike deere workers marx inter-group intra-group lawrence union profits social problem",
        q: [
          { std: "SS.9-12.Soc.13", kind: "Use the lens", t: "How would a conflict theorist explain the Deere strike?", o: ["Workers and the company competed over how to split scarce profits", "Everyone at Deere wanted the same thing", "Strikes happen for no reason", "The strike helped the company run smoothly"], why: "Conflict theory = groups compete for scarce resources." },
          { std: "SS.9-12.Soc.13", kind: "Sort it", t: "Deere workers arguing among themselves over a contract offer is…", o: ["Intra-group conflict", "Inter-group conflict", "Global stratification", "A closed system"], why: "Intra = inside one group." } ],
        backup: { std: "SS.9-12.Soc.13", kind: "Define it", t: "Which is the best example of a social problem?", o: ["745,652 people homeless on one night", "A family picking a vacation spot", "A team losing a game", "A store raising one price"] },
        help: {
          gap: { know: ["Conflict theory: groups compete for scarce money, jobs, power", "Inter-group = between groups (workers vs. company)", "Intra-group = inside one group", "Social problems: hunger, homelessness, crime"], ask: ["Which groups are competing in your gap?", "Is the conflict between groups, inside one, or both?"] },
          proof: { know: ["2021: ~10,000 Deere workers struck for five weeks", "Two offers voted down; third approved Nov. 2021", "1912 Lawrence strike after a pay cut", "745,652 homeless on one January night, 2025"], ask: ["Which number proves your gap?", "What caused the conflict?"] },
          fix: { know: ["Workers organizing for higher pay (unions, strikes)", "Strikes cost workers their paychecks", "Kerner Report (1968): segregation and poverty create harmful conditions", "Food pantries help families who come up short"], ask: ["Is a strike a good response? Why?", "What's one limit or cost of your fix?"] }
        }
      },
      movements: {
        name: "Social Movements", day: 4, years: "1948 · 1956 · 1990", icon: "📣",
        pitch: "381 days of walking. A sit-in in Des Moines. An Iowan and the vote.",
        photos: [
          { src: F("Rosa_Parks_on_bus_on_December_21,_1956.jpg"), cap: "Rosa Parks rides a desegregated Montgomery bus, December 21, 1956" },
          { src: F("Carrie_Chapman_Catt.jpg"), cap: "Carrie Chapman Catt, who grew up near Charles City, Iowa" }
        ],
        facts: [
          "A social movement is a large group working together over time to change society, using marches, boycotts, lawsuits, and voting.",
          "In Montgomery, Alabama, Black riders boycotted city buses for 381 days until the buses were desegregated in 1956.",
          "In 1948, Edna Griffin was refused service at a Des Moines drug store, so she led sit-ins and pickets.",
          "Carrie Chapman Catt grew up near Charles City, Iowa, and led the biggest women's suffrage group. In 1919 Iowa ratified the 19th Amendment; it became law in 1920. Many women of color still faced barriers.",
          "In 1977, disability activists stayed in a federal building for almost a month to win enforcement of Section 504. The ADA was signed July 26, 1990."
        ],
        wait: ["Frederick Douglass, 1857: “Power concedes nothing without a demand. It never did and it never will.”"],
        extraWords: "social movement boycott montgomery bus griffin des moines suffrage catt vote ada disability march",
        q: [
          { std: "SS.9-12.Soc.15", kind: "Evaluate", t: "The Montgomery boycott took 381 days. What does that show about movements?", o: ["They can win, but they take time and sacrifice", "They always win in a week", "They never change anything", "Only governments can change rules"], why: "Movements work, with a cost." },
          { std: "SS.9-12.Soc.15", kind: "Limits", t: "Women won the vote in 1920. What limit did that win still have?", o: ["Many women of color still faced barriers to voting for years", "Only Iowa women could vote", "Women could vote only once", "It was overturned in 1921"], why: "A win for some didn't reach everyone." } ],
        backup: { std: "SS.9-12.Soc.15", kind: "Define it", t: "What is a social movement?", o: ["A large group working together over time to change society", "One person moving to a new city", "A new law passed by Congress", "A dance that goes viral"] },
        help: {
          gap: { know: ["Montgomery: Black riders treated unequally on buses", "Des Moines 1948: Edna Griffin refused service", "Women couldn't vote before 1920", "Disability bias in jobs and public places"], ask: ["What gap was your movement fighting?", "Who held the power to change it?"] },
          proof: { know: ["381-day bus boycott → desegregated 1956", "Iowa men voted no on women voting (1916); Iowa ratified 19th (1919)", "1977: almost a month in a federal building for Section 504", "ADA signed July 26, 1990"], ask: ["Which number or date proves your movement made a difference?", "Why did it take so long?"] },
          fix: { know: ["Tools: marches, boycotts, lawsuits, sit-ins, voting", "Douglass: power concedes nothing without a demand", "César Chávez's farmworkers struck five years (union deals, 1970)", "Wins don't always reach everyone at once"], ask: ["Is a movement the best response to your gap? Why?", "What's one limit of movements?"] }
        }
      },
      policy: {
        name: "Policy Responses", day: 4, years: "1935 · 1965 · 2009", icon: "📜",
        pitch: "A law can open the door. People still have to walk through it.",
        photos: [
          { src: F("LyndonJohnson_signs_Voting_Rights_Act_of_1965.jpg"), cap: "President Lyndon Johnson signs the Voting Rights Act, August 6, 1965" },
          { src: F("Lyndon_Johnson_signing_Civil_Rights_Act,_July_2,_1964.jpg"), cap: "President Johnson signs the Civil Rights Act, July 2, 1964" }
        ],
        facts: [
          "A policy response is when government acts with a law or program, like the Civil Rights Act of 1964. Social Security (1935) keeps millions of older and disabled Americans out of poverty; Pell Grants help low-income students pay for college.",
          "The Voting Rights Act became law on August 6, 1965. Five days later, the Watts neighborhood of Los Angeles erupted in six days of fires and fighting.",
          "In Lowndes County, Alabama, most adults were Black, but not one Black person was registered to vote. SNCC workers took on the dangerous job of signing up voters.",
          "The federal minimum wage began in 1938 at 25 cents an hour. Since 2009 it's been $7.25. Iowa uses $7.25 too.",
          "A 2019 study of a $15 minimum estimated pay would rise for 17 million workers and 1.3 million would leave poverty, but about 1.3 million jobs could be lost."
        ],
        wait: ["In Run, John Lewis shows the law opened the door, but the movement still had to help people walk through it."],
        extraWords: "policy law voting rights act civil rights minimum wage social security pell lowndes sncc government",
        q: [
          { std: "SS.9-12.Soc.15", kind: "Limits", t: "After the Voting Rights Act passed, why did SNCC still have to sign up voters?", o: ["A law opens the door, but people still faced danger and pressure", "The law said only SNCC could register voters", "The law was cancelled after five days", "Nobody in Lowndes County wanted to vote"], why: "Laws have limits." },
          { std: "SS.9-12.Soc.15", kind: "Both sides", t: "Why do people disagree about a $15 minimum wage?", o: ["It could raise pay for millions but might cost some jobs", "Nobody earns the minimum wage", "It would lower everyone's pay", "It's already $15 everywhere"], why: "Supporters stress the raise; critics stress lost jobs." } ],
        backup: { std: "SS.9-12.Soc.15", kind: "Sort it", t: "Which is an example of a policy response?", o: ["Social Security (1935)", "Montgomery's carpools", "A family moving for work", "A school fundraiser"] },
        help: {
          gap: { know: ["Lowndes County: most adults Black, not one registered to vote", "Older and disabled Americans at risk of poverty", "Low-income students and college costs", "Low-wage workers on $7.25 since 2009"], ask: ["What gap is your policy trying to close?", "Who's on each side of it?"] },
          proof: { know: ["VRA: Aug. 6, 1965 · Watts erupted five days later", "Minimum wage: 25 cents (1938) → $7.25 (2009)", "$15 study (2019): 17 million raises, 1.3 million out of poverty, ~1.3 million jobs at risk", "Social Security keeps millions out of poverty"], ask: ["Which number proves your gap or your policy's effect?", "What caused the gap the policy targets?"] },
          fix: { know: ["Policy = a law or program (Civil Rights Act, VRA, Pell Grants)", "Community response = people acting with no new law (Montgomery carpools)", "Laws don't end the fight overnight (Run)", "Supporters and critics weigh costs differently"], ask: ["Does your policy work? What's your evidence?", "What's one limit of it?"] }
        }
      }
    },
    links: {}
  };

  // Fynn 12-07: "add more images to choose from". Real Commons photos (file names from Commons search).
  const MORE = {
    layers: [["Grand_Dining_Saloon_Titanic.jpg", "The Titanic's first-class dining saloon"], ["Titanic_survivors_on_the_Carpathia,_1912.jpg", "Titanic survivors aboard the rescue ship Carpathia, 1912"]],
    global: [["BlackMarble20161km.jpg", "Earth at night, 2016 (NASA). Lights show where electricity and wealth are."], ["Black_Marble_-_Africa,_Europe,_and_the_Middle_East_(8247962102).jpg", "Africa, Europe, and the Middle East at night (NASA)"], ["Mina_de_Mutanda_na_República_Democrática_do_Congo.jpg", "The Mutanda mine in DR Congo"]],
    katrina: [["Katrina-new-orleans-flooding3-2005.jpg", "Flooded New Orleans after Hurricane Katrina, 2005"], ["Katrina_NOLA_levee_break_FEMA.jpg", "A broken levee in New Orleans after Katrina (FEMA photo)"]],
    paygap: [["NASA_human_computers_-_l_to_r_Christine_Darden_-_Katherine_Johnson_-_Janet_Stephens_-_Katherine_Smith_-_Sharon_Stack.jpg", "NASA mathematicians, including Katherine Johnson (second from left)"], ["Mary_Jackson_working_2.jpg", "Mary Jackson at work at NASA"]],
    conflict: [["Warrior_Met_Coal_protesters.jpg", "Union coal miners on strike protest against Warrior Met Coal in Alabama"]],
    movements: [["Woman_Suffrage_Procession_1913_opening.jpg", "The Woman Suffrage Procession in Washington, D.C., March 3, 1913"], ["President_George_H._W._Bush_signs_into_law_the_Americans_with_Disabilities_Act_of_1990.jpg", "President George H. W. Bush signs the ADA, July 26, 1990"]],
    policy: [["FDR-SSA-August-14-1935.jpg", "President Franklin Roosevelt signs the Social Security Act, Aug. 14, 1935"]]
  };
  Object.keys(MORE).forEach(k => MORE[k].forEach(([n, cap]) => window.EXHIBIT.places[k].photos.push({ src: F(n), cap })));
})();
