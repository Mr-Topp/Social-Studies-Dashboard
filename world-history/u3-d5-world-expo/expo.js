// CONNECTED WORLD EXPO (World History Unit 3, Fynn 12-07).
// Fynn: WH Unit 3 needs a project like Gov + USH because winter break sits between the last lesson and the test.
// He chose "Replace the test": on Mon 1/4 this project IS the Unit 3 summative (Form A/B stay as backups).
// Runs on shared/exhibit-project.js (same engine as Break the Balance and the Modern America Museum).
// Every fact is from Fynn's deck "World_History_Unit3_The_World_Since_1991" (Days 1–4) and the Iowa standards WH.39–WH.43.
// q: first option is the right one (choices shuffle). backup = only shows after a miss (effort time, not scored).
(function () {
  const F = n => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(n) + "?width=1280";
  window.EXHIBIT = {
    id: "wh-u3-d5-world-expo",
    title: "Day 5 · Connected World Expo (Project · Unit 3 Summative)",
    standard: "SS.9-12.WH.39, SS.9-12.WH.40, SS.9-12.WH.41, SS.9-12.WH.42, SS.9-12.WH.43",
    key: "whexpo1",
    games: ["wh-u3-expo-a", "wh-u3-expo-b", "wh-u3-expo-c"],
    know: [
      { std: "SS.9-12.WH.39", title: "Globalization since the 1990s", ican: "evaluate who won and who lost as the world got connected.",
        points: ["Globalization = goods, money, jobs, people, and ideas crossing borders faster. It sped up after the Cold War ended in 1991.", "Shipping containers (1956) and the internet (1990s) made distance matter less.", "Winners: about 800 million people in China escaped extreme poverty; extreme poverty worldwide fell to about 1 in 10.", "Losers: U.S. factory towns (Maytag in Newton, Iowa, 2007) and garment workers (Rana Plaza, 2013)."],
        q: { t: "Which is the best example of globalization?", o: ["A Cedar Rapids mill buying oats from Canada", "A Marion family growing vegetables in its yard", "A Linn County crew repaving a county road", "A Marion school hiring a teacher from Iowa City"], why: "Goods crossing a border = globalization." } },
      { std: "SS.9-12.WH.40", title: "Pop culture goes global", ican: "compare how regions adopt and adapt pop culture.",
        points: ["Adopt = take a culture as it is. Adapt = change it to fit local life.", "Glocalization = mixing global and local, like McDonald's India's potato burger.", "K-pop, anime, Nollywood, and Bad Bunny show culture now flows in every direction, not just from the U.S.", "Worry: cultural homogenization, every place starting to look the same (France's 40% radio quota pushes back)."],
        q: { t: "K-pop, anime, Nollywood, and Bad Bunny all became hits around the world. What does that show about pop culture today?", o: ["It now spreads from many countries, not just the U.S.", "It still comes almost only from the United States", "It only spreads between countries that share a language", "It mostly stays inside the region where it was made"], why: "Culture now flows in every direction, not just out of the U.S." } },
      { std: "SS.9-12.WH.41", title: "Global institutions", ican: "explain how global groups change the way countries deal with each other.",
        points: ["UN (1945): 193 members, one vote each in the General Assembly; 5 Security Council members have a veto.", "World Bank and IMF (set up in 1944 at a meeting in Bretton Woods, New Hampshire): loans for building and for money crises.", "WTO (1995): writes trade rules and settles trade fights like a referee.", "EU (1993): 27 members, open trade and travel; NATO grew from 16 to 32; the ICC tries people for genocide and war crimes."],
        q: { t: "Which global group settles trade fights between countries?", o: ["The World Trade Organization", "The North Atlantic alliance, NATO", "The International Criminal Court", "The United Nations General Assembly"], why: "The WTO is the trade referee." } },
      { std: "SS.9-12.WH.42", title: "Pushing back on globalization", ican: "explain different ways people and countries responded to globalization.",
        points: ["Protests: about 35,000 union members marched at the WTO meeting in Seattle, 1999.", "Votes: Britain voted 51.9% to leave the EU (Brexit, 2016).", "Tariffs and trade wars: China's 2018 soybean tariff hit Iowa farmers; new U.S. tariffs in 2025–26.", "Reshoring = bringing factories back home. Also: buying local, fair trade, and culture quotas (quota = a set share, like France's radio rule)."],
        q: { t: "Which is a response to globalization by VOTING?", o: ["Britain's 2016 Brexit referendum", "The 1999 WTO protests in Seattle", "Buying fair-trade coffee at a store", "Building new chip plants in the U.S."], why: "Brexit was a referendum, a public vote." } },
      { std: "SS.9-12.WH.43", title: "Terrorism and fighting it", ican: "analyze how terrorist groups grew and how the world fought them.",
        points: ["Terrorism = violence against ordinary people to spread fear for a political goal. No whole religion or group is to blame.", "Al-Qaeda grew out of the Soviet war in Afghanistan; the Taliban gave it a safe home; ISIS recruited online.", "After 9/11: NATO's Article 5 for the first time, war in Afghanistan (2001–2021), the Iraq War (2003).", "At home: the TSA and the Patriot Act, and a debate over safety vs. privacy."],
        q: { t: "Which of these fits the definition of terrorism?", o: ["Bombing a crowd to scare a government into change", "One country's army fighting another country's army", "A crowd marching peacefully to protest a new law", "A government putting a tax on goods from abroad"], why: "Terrorism = violence against ordinary people to spread fear for a political goal." } }
    ],
    days: [
      { day: 1, name: "The world gets connected", places: ["container", "chinashock", "ranaplaza"] },
      { day: 2, name: "Who makes the rules + pushback", places: ["un", "euexit", "tradewar"] },
      { day: 3, name: "Pop culture on the move", places: ["kpop", "glocal"] },
      { day: 4, name: "Terror and the fight back", places: ["rise", "fight"] }
    ],
    fields: [
      { k: "what", head: "What happened, and why", std: "your exhibit's standard", min: 14, hits: 3,
        hint: "Say what happened AND what caused it. Use facts from your notes.",
        starter: "In ____, ____ happened because ____. This led to ____.",
        ph: "In 2013, Rana Plaza collapsed because…",
        need: "use facts from your notes: what happened and what caused it." },
      { k: "judge", head: "Winners + losers: judge it", std: "your exhibit's standard", min: 14, hits: 2,
        hint: "Who won and who paid the price? Give it a letter grade (A–F) and back it up with a fact.",
        starter: "____ gets a grade of ____ (A–F). ____ won because ____. But ____ paid the price.",
        ph: "Cheap shipping gets a B because…",
        need: "back up your grade with a fact from your notes.",
        must: /\b[B-F][+-]?(?![\w'])|\bA[+-]|\bA(?=\s*[.,!;:)]|$)|\b(an?|grade|gets?|give[sn]?|deserves?|of)\s+(it\s+|them\s+|an?\s+)*A\b/, mustMsg: "give a letter grade, A to F." },
      { k: "other", head: "The other side says", std: "your exhibit's standard", min: 12, hits: 1,
        hint: "What would someone who disagrees with your grade say? Then answer them.",
        starter: "Some people say ____ because ____. But ____.",
        ph: "Some people say tariffs protect jobs because…",
        need: "connect the other side to your topic (use a word or fact from your notes)." }
    ],
    text: {
      thing: "exhibit", things: "exhibits", Thing: "Exhibit", room: "Hall",
      samples: ["ranaplaza", "kpop", "fight", "tradewar"],
      startH2: "The Connected World Expo opens today. You're building one of its exhibits.",
      startP: "Since 1991, the whole world got wired together: cheap shipping, global rules, and K-pop. Terror crossed borders too. You build one exhibit that explains what happened, <b>judges who won and who paid</b>, and answers the other side. Then you walk the Expo. <b>This project is your Unit 3 test.</b>",
      three: [["1. Know it", "5 cards: what each standard says you need to know. One quick check each.", "10 min"],
              ["2. Choose + research", "Pick a topic. Read its notes. Answer 2 \"why\" questions.", "8 min"],
              ["3. Build your exhibit", "Photos, layout, and 3 short boxes: what happened, winners + losers, the other side.", "17 min"],
              ["4. Walk the Expo + explain", "9 more exhibits, 2 questions each. Then a 3–4 sentence answer.", "25 min"]],
      startBtn: "Open the Expo", time: "About 60–75 minutes · finish by Wed 1/6",
      chooseH2: "Choose your exhibit",
      chooseP: "Which part of the connected world do you want to teach the class? You'll get its case file to research it.",
      studioP: "Your exhibit has to <b>take a stand</b>: what happened and why, who won and who paid (with a grade), and what the other side would say. Classmates see a number, not your name, and they answer questions from it.",
      titleHint: "Make people stop and look. 3–10 words.",
      titlePh: "Like: The Box That Shrank the World",
      hangBtn: "Hang it in the Expo",
      wallOpen: "Now walk the Expo. Every exhibit you didn't build has 2 questions about what it means. When you finish, the finish page shows everyone's completed work.",
      hallKick: "Connected World Expo · Main Hall", hallTitle: "The Expo Floor",
      doneIcon: "🌍", countsAs: "Unit 3 summative (project is the test)"
    },
    explain: [
      { id: "e1", std: "SS.9-12.WH.39, SS.9-12.WH.42", q: "Has globalization been mostly good or mostly bad for a town like Marion? Use one winner and one loser from the Expo.",
        starter: "For a town like Marion, globalization has been mostly ____ because ____. One winner was ____. One loser was ____.", four: "Go for a 4: explain one way people pushed back, and whether it worked." },
      { id: "e2", std: "SS.9-12.WH.40", q: "Compare two regions from the Expo. How did each one adopt or adapt global pop culture?",
        starter: "____ adapted global culture by ____, while ____ adapted it by ____.", four: "Go for a 4: explain whether this is cultural homogenization or the opposite." },
      { id: "e3", std: "SS.9-12.WH.41, SS.9-12.WH.43", q: "Since 1991, has the world become more connected or more divided? Use one fact about a global institution and one about terrorism.",
        starter: "Since 1991, the world has become more ____ because ____. For example, ____. But ____.", four: "Go for a 4: explain how terrorism and the fight against it changed a global institution (like NATO or the UN)." }
    ],
    curator: {
      container: { l: "split", c: "teal", f: "headline", t: "The Box That Shrank the World", ph: [0, 1], fx: {
        what: "In 1956 Malcom McLean shipped 58 metal boxes on the Ideal-X. Containers cut loading costs from $5.83 a ton to under 16 cents, so trade exploded.",
        judge: "Shipping containers get an A-. Shoppers won cheap goods from everywhere, but one blocked ship like the Ever Given can empty shelves worldwide.",
        other: "Some say cheap shipping sent factory jobs overseas. But it also lets Iowa sell $16.2 billion in goods to the world." } },
      chinashock: { l: "split", c: "brick", f: "block", t: "The World's Factory", ph: [0, 1], fx: {
        what: "China opened up in 1978 and joined the WTO in 2001. Companies moved factories there, and by 2023 it made about 29% of the world's manufacturing.",
        judge: "I give the China shock a C. About 800 million people escaped extreme poverty, but the U.S. lost 2 to 2.4 million jobs and Newton lost Maytag.",
        other: "Some say cheap imports help every shopper. But a town like Newton paid the price when 1,800 jobs left in 2007." } },
      ranaplaza: { l: "split", c: "charcoal", f: "news", t: "The Cost of Cheap Clothes", ph: [0, 1], fx: {
        what: "On April 24, 2013, the Rana Plaza building in Bangladesh collapsed. It held five clothing factories, and 1,134 people died.",
        judge: "I give global clothing makers an F. Workers saw cracks the day before but were told to come back. After, 200+ brands signed a safety accord.",
        other: "Some say factory jobs still help poor countries grow. But workers should not die so clothes can be cheap." } },
      un: { l: "split", c: "sky", f: "serif", t: "One Country, One Vote?", ph: [0, 1], fx: {
        what: "The UN began in 1945 to stop another world war. Today 193 countries each get one vote, but 5 Security Council members can veto anything.",
        judge: "I give the UN a C+. It got 193 countries to agree on Global Goals, but fewer than 1 in 5 targets were on track in 2024.",
        other: "Some say the veto keeps big powers in the UN. But one veto can freeze the UN when it's needed most." } },
      euexit: { l: "split", c: "navy", f: "elegant", t: "Take Back Control", ph: [0, 1], fx: {
        what: "The EU formed in 1993: 27 countries, no tariffs, live and work anywhere. In 2016 Britain voted 51.9% to leave, and it left in 2020.",
        judge: "I give Brexit a C. Leave voters got control of their own laws and borders, but lost open trade and the right to work in Europe.",
        other: "Remain voters said leaving would hurt trade and jobs. Leave voters said control mattered more than easy trade." } },
      tradewar: { l: "hero", c: "gold", f: "poster", t: "Iowa Soybeans in the Crossfire", ph: [1], fx: {
        what: "In 2018 the U.S. put tariffs on Chinese goods, and China hit back with a 25% tariff on U.S. soybeans. China had bought 57% of them.",
        judge: "I give the trade war a D for Iowa farmers. They lost their biggest buyer, and the government had to send aid like $1.65 a bushel.",
        other: "Supporters say tariffs protect U.S. jobs and push better deals. Critics say shoppers pay more and farmers lose sales." } },
      kpop: { l: "split", c: "plum", f: "comic", t: "Seoul to the Whole World", ph: [0, 1], fx: {
        what: "In 2012 Gangnam Style became the first YouTube video to hit 1 billion views. K-pop mixes hip-hop with Korean lyrics.",
        judge: "K-pop gets a B+. Korea won soft power and fans worldwide. But local singers in other countries now fight global hits for airtime.",
        other: "Some worry global pop makes every place the same. But K-pop shows a small country shaping world culture." } },
      glocal: { l: "split", c: "mint", f: "round", t: "Adapt, Don't Copy", ph: [0, 1], fx: {
        what: "When McDonald's opened in India in 1996, it dropped beef and pork and sold the McAloo Tikki potato burger. That's glocalization.",
        judge: "Glocalization gets a B. Nollywood won African audiences with 872 films in 2006. But local artists can lose airtime, so France set a 40% radio quota.",
        other: "Some worry about cultural homogenization, so France makes radio play 40% French songs. Others say listeners should choose." } },
      rise: { l: "split", c: "black", f: "stencil", t: "How Terror Groups Grew", ph: [0, 1], fx: {
        what: "Bin Laden fought the Soviets in Afghanistan, then built al-Qaeda; the Taliban gave it a safe home. Later, ISIS used social media to pull in 25,000+ fighters.",
        judge: "I give the world's early response a D. Al-Qaeda bombed two U.S. embassies in 1998, killing 224, and was still able to plan 9/11.",
        other: "Terrorists come from many backgrounds, like the 1995 Oklahoma City bomber. No whole religion or group is to blame." } },
      fight: { l: "split", c: "navy", f: "headline", t: "An Attack on One Is an Attack on All", ph: [0, 1], fx: {
        what: "After 9/11 killed 2,977 people, NATO used Article 5 for the first time ever. The U.S. and allies invaded Afghanistan in 2001.",
        judge: "I give the fight a C. ISIS lost all its land by 2019, but Iraq had no WMD and the Taliban took back Afghanistan in 2021.",
        other: "Supporters say the Patriot Act helped stop plots. Critics say it invaded privacy, and in 2015 Congress ended the phone-records program." } }
    },
    places: {
      container: {
        name: "The Shipping Container", day: 1, years: "1956 · 1990s", icon: "📦",
        pitch: "A metal box made the whole world one store.",
        photos: [
          { src: F("Ever_Given_container_ship.jpg"), cap: "The Ever Given, the container ship that blocked the Suez Canal for six days in 2021" },
          { src: F("View_of_Port_of_Los_Angeles_with_container_ships.jpg"), cap: "Container ships at the Port of Los Angeles" }
        ],
        facts: [
          "In 1956, Malcom McLean loaded 58 metal boxes onto the ship Ideal-X. It was the start of the shipping container: a box that moves from ship to train to truck without being unpacked.",
          "Loading by hand cost $5.83 a ton. With containers, it cost under 16 cents. Today one giant ship can carry more than 20,000 containers. Goods made far away became cheap enough to ship across the world and still sell.",
          "Supply chains now cross many countries. In 2021 the Ever Given got stuck in the Suez Canal for six days, and that one blocked link left store shelves around the world short.",
          "In the 1990s, the internet spread. By 2025, about 6 billion people were online, but 2.2 billion were still offline.",
          "Comparative advantage: places make what they're best at and trade for the rest. Iowa grows corn and soybeans; the Quaker plant in Cedar Rapids buys its oats from Canada.",
          "In 2025, Iowa exported $16.2 billion in goods; about half went to Canada and Mexico. Exports supported about 96,000 Iowa jobs (2023)."
        ],
        wait: ["In 2021, one ship, the Ever Given, got stuck in the Suez Canal for six days, and store shelves around the world felt it."],
        extraWords: "globalization trade shipping container internet cheap goods",
        q: [
          { std: "SS.9-12.WH.39", kind: "Cause and effect", t: "Containers cut loading costs from $5.83 a ton to under 16 cents. What did that do for goods made far away?", o: ["Let them be shipped across the world and still sell", "Made them cost more, since cargo ships had to get bigger", "Kept them inside the country where they were made", "Changed their prices only inside the United States"], why: "Cheaper shipping = goods from anywhere can compete everywhere." },
          { std: "SS.9-12.WH.39", kind: "Apply it", t: "The Quaker plant in Cedar Rapids buys oats from Canada while Iowa farms grow corn and soybeans. Which idea explains that?", o: ["Comparative advantage: make your best, trade for the rest", "A tariff: Iowa puts a tax on the oats it grows itself", "Glocalization: oats get changed to fit Iowa tastes", "Reshoring: oat mills get moved back home to Iowa farm towns"], why: "Iowa earns more from corn and soybeans; Canada's weather suits oats." } ],
        backup: { std: "SS.9-12.WH.39", kind: "Cause and effect", t: "When the Ever Given blocked the Suez Canal in 2021, why did shelves empty far away?", o: ["Supply chains cross many countries, so one jam slows all", "The ship was carrying nearly every product in the world", "Stores everywhere stopped ordering while it was on the news", "The canal is the only sea route between any two ports"] },
        help: {
          what: { know: ["1956: Malcom McLean, 58 boxes, the Ideal-X", "Loading cost: $5.83 a ton by hand → under 16 cents with containers", "1990s: the internet spreads; 2025: about 6 billion online, 2.2 billion offline", "Comparative advantage: make what you're best at, trade for the rest"], ask: ["Why did a cheaper box change what's in YOUR closet?", "What can the internet move that a ship can't?"] },
          judge: { know: ["Winners: shoppers (cheaper goods), Iowa exporters ($16.2 billion, about 96,000 jobs)", "Losers: workers whose jobs moved to cheaper places", "Risk: one blocked link (Ever Given, COVID-19 in 2020) empties shelves everywhere", "2.2 billion people still offline = cut off from online jobs and school"], ask: ["Who won the most from cheap shipping? Who lost?", "Is a world this connected stronger or more fragile?"] },
          other: { know: ["Some say global trade sends jobs overseas", "Others say it creates jobs, like Iowa's export jobs", "Clinton (2000): globalization is like “a force of nature”", "Reshoring = bringing factories back home"], ask: ["Can a country turn globalization off? Should it?", "How would you answer someone who says trade only hurts workers?"] }
        }
      },
      chinashock: {
        name: "The World's Factory", day: 1, years: "1978 · 2001 · 2007", icon: "🏭",
        pitch: "China's factories lifted millions. Newton, Iowa, lost Maytag.",
        photos: [
          { src: F("Electronics_factory_in_Shenzhen.jpg"), cap: "An electronics factory in Shenzhen, China" },
          { src: F("1910_Maytag_C.jpg"), cap: "A 1910 Maytag washer. Maytag made washers in Newton, Iowa, for about 100 years." }
        ],
        facts: [
          "China began opening its economy in 1978 and joined the WTO in 2001. Companies moved factories there for its huge workforce and low costs.",
          "By 2023, China made about 29% of all the world's manufacturing, by value.",
          "The World Bank says close to 800 million people in China escaped extreme poverty in about 40 years, as new factory and trade jobs raised pay.",
          "Economists estimate the U.S. lost 2 to 2.4 million jobs from 1999 to 2011 because of the China shock, a flood of cheaper goods from China.",
          "Maytag made washers in Newton, Iowa, for about 100 years. Whirlpool bought it and closed the plant; the last washer was built in October 2007, and the work moved to Whirlpool plants in Clyde and Marion, Ohio. About 1,800 people lost their jobs."
        ],
        wait: ["Newton brought in new employers, like a wind-blade factory, but many workers struggled to find jobs that paid as well."],
        extraWords: "china factory factories jobs newton maytag poverty imports",
        q: [
          { std: "SS.9-12.WH.39", kind: "Winners and losers", t: "Cheap goods from China helped U.S. shoppers. Who paid a price for the same change?", o: ["Workers in U.S. factory towns who lost jobs", "Chinese factory owners who sold more goods abroad", "U.S. stores that sold more low-priced products", "Shipping companies that carried more containers"], why: "The China shock cost the U.S. 2 to 2.4 million jobs." },
          { std: "SS.9-12.WH.39", kind: "Cause and effect", t: "About 800 million people in China escaped extreme poverty. What was a big part of the reason?", o: ["New factory jobs as companies moved work there", "China closing itself off from all world trade", "The UN mailing money to every Chinese family", "Chinese farmers no longer growing their own food"], why: "Factory jobs and trade lifted incomes." } ],
        backup: { std: "SS.9-12.WH.39", kind: "Connect it", t: "When Maytag left Newton in 2007, where did the work go?", o: ["To Whirlpool plants in Ohio", "To a brand-new Maytag plant in Cedar Rapids", "To the new wind-blade factory in Newton", "Nowhere, since washers stopped being made"] },
        help: {
          what: { know: ["1978: China opens its economy · 2001: joins the WTO", "Why companies moved there: huge workforce + low costs", "2023: about 29% of the world's manufacturing (by value)", "Newton, Iowa: Maytag for ~100 years → last washer Oct. 2007, ~1,800 jobs lost, work moved to Whirlpool plants in Ohio"], ask: ["Why would a company leave a town it was in for 100 years?", "How are China's rise and Newton's loss connected?"] },
          judge: { know: ["Winners: ~800 million in China escaped extreme poverty; shoppers paid less", "Losers: 2 to 2.4 million U.S. jobs lost, 1999–2011 (the China shock)", "Newton added a wind-blade factory, but many new jobs paid less", "Extreme poverty worldwide: 2.3 billion (1990) → about 824 million (2024)"], ask: ["Can the same change be good for the world and bad for a town? Explain.", "What grade would a Newton worker give? A worker in China?"] },
          other: { know: ["Some say cheap imports help every family's budget", "Others say towns like Newton paid the real price", "Reshoring: Congress set aside $52.7 billion (2022) to make chips in the U.S.", "Tariffs are another response (2018, 2025)"], ask: ["Should the U.S. try to bring factories back? What would it cost shoppers?", "How would you answer someone on the other side?"] }
        }
      },
      ranaplaza: {
        name: "Rana Plaza", day: 1, years: "2013", icon: "🧵",
        pitch: "1,134 garment workers died making clothes for the world.",
        photos: [
          { src: F("2013_savar_building_collapse.jpg"), cap: "The Rana Plaza building in Savar, Bangladesh, after it collapsed, April 2013" },
          { src: F("Rescue-at-Rana-Plaza-collapse.jpg"), cap: "Rescuers at the Rana Plaza collapse, 2013" }
        ],
        facts: [
          "Bangladesh sews clothes for stores around the world.",
          "On April 24, 2013, the eight-story Rana Plaza building near Dhaka collapsed. It held five clothing factories.",
          "1,134 people died, most of them garment workers.",
          "The day before, workers had seen big cracks in the walls, but they were told to come back.",
          "After public outrage over the deaths, more than 200 brands signed an accord, a binding agreement, to inspect factories for safety."
        ],
        wait: ["The comic Made in Rana Plaza follows Fariha into the kind of factory where your clothes might be made."],
        extraWords: "bangladesh garment workers clothes factory collapse safety brands accord",
        q: [
          { std: "SS.9-12.WH.39", kind: "Who pays?", t: "Workers saw cracks the day before but were told to come back. What does that show about who carries the risk of cheap clothes?", o: ["Workers far away face dangers shoppers never see", "Shoppers face the biggest danger when they buy clothes", "Brand bosses face the most danger inside the factories", "No one faces any real danger from global trade"], why: "The cost of cheap clothes landed on garment workers." },
          { std: "SS.9-12.WH.42", kind: "Why did they do it?", t: "After Rana Plaza, 200+ brands signed an accord to inspect factories. Why would brands do that?", o: ["Public outrage after so many workers died", "A WTO rule ordered every brand to sign one", "Bangladesh banned all of its clothing exports", "A new U.S. law closed every clothing store"], why: "Public outrage pushed brands to act." } ],
        backup: { std: "SS.9-12.WH.39", kind: "Connect it", t: "Why did one building collapse kill so many people?", o: ["It held five clothing factories full of workers", "It was the tallest office tower in all of Asia", "It was a shopping mall packed with tourists", "It was shaken apart by a huge earthquake that day"] },
        help: {
          what: { know: ["Bangladesh = a major country for sewing the world's clothes", "April 24, 2013: Rana Plaza (8 stories, 5 factories) collapsed near Dhaka", "1,134 dead, most of them garment workers", "Cracks seen the day before; workers told to come back"], ask: ["Why would workers go back into a cracked building?", "How is your closet connected to Bangladesh?"] },
          judge: { know: ["Winners from cheap clothes: shoppers, brands", "Losers: garment workers paid with their lives", "After: 200+ brands signed a binding accord to inspect factories", "Factory jobs are still a big part of Bangladesh's economy"], ask: ["Who deserves the most blame: building owners, brands, or shoppers? Why?", "Did the accord fix the problem? What's your evidence?"] },
          other: { know: ["Some say factory jobs help poor countries grow", "Others say no job should cost workers their lives", "Fair trade = buyers pay workers or farmers a higher, set price", "Shoppers can push back with what they buy"], ask: ["Would you pay more for clothes made safely? How much?", "How would you answer someone who says cheap factories still help?"] }
        }
      },
      un: {
        name: "The United Nations", day: 2, years: "1945 · today", icon: "🇺🇳",
        pitch: "193 countries, one vote each, and 5 vetoes.",
        photos: [
          { src: F("United_Nations_Headquarters_-_Security_Council_chamber,_straight-on_view.jpg"), cap: "The UN Security Council chamber in New York" },
          { src: F("United_Nations_General_Assembly_Hall_(3).jpg"), cap: "The United Nations General Assembly Hall in New York" }
        ],
        facts: [
          "The United Nations began in 1945 to stop another world war. Today 193 countries are members, and in the General Assembly each gets one vote.",
          "The Security Council decides on war, peace, and punishments. Five permanent members (U.S., Russia, China, Britain, France) each have a veto.",
          "In 2015, every member agreed to 17 Global Goals for 2030. They are promises, not laws the UN can enforce; in 2024 fewer than 1 in 5 targets were on track.",
          "Bretton Woods (1944) created the World Bank (loans to build) and the IMF (loans in a money crisis, usually with rules attached).",
          "NATO grew from 16 members to 32. The International Criminal Court (2002) tries people for genocide and war crimes; the U.S., China, and Russia haven't joined."
        ],
        wait: ["Tiny Tuvalu's vote in the General Assembly counts the same as China's."],
        extraWords: "un united nations veto security council global institution countries vote",
        q: [
          { std: "SS.9-12.WH.41", kind: "What happens?", t: "Fourteen Security Council members vote to stop a war, but Russia votes no. What happens?", o: ["Russia's veto blocks it, so it does not pass", "It passes, since most of the members voted yes", "The General Assembly votes to break the tie", "The ICC steps in and makes the decision"], why: "One permanent member's veto can block anything." },
          { std: "SS.9-12.WH.41", kind: "Why?", t: "Fewer than 1 in 5 Global Goal targets were on track in 2024. Why can't the UN just make countries meet them?", o: ["They are promises, not laws it can enforce", "The UN has only 17 member countries in total", "The goals were cancelled back in 2016", "Only the United States signed the goals"], why: "The UN can't force countries to keep promises." } ],
        backup: { std: "SS.9-12.WH.41", kind: "Sort it", t: "Which global group lends money to a country in a money crisis, usually with rules attached?", o: ["The International Monetary Fund", "The World Trade Organization", "The International Criminal Court", "The North Atlantic alliance, NATO"] },
        help: {
          what: { know: ["1945: UN created to stop another world war", "193 members; General Assembly = one country, one vote", "Security Council: 15 members, 5 permanent with a veto (U.S., Russia, China, Britain, France)", "Also: World Bank + IMF (1944), NATO (16 → 32), ICC (2002)"], ask: ["Why would countries give some power to a world group?", "Why do 5 countries get a veto when everyone else gets one vote?"] },
          judge: { know: ["Global Goals (2015): promises, not laws; fewer than 1 in 5 targets on track in 2024", "Vetoes can freeze the UN when it's needed most", "Resolution 1373 (2001): every country told to block terrorists' money", "The U.S., China, and Russia haven't joined the ICC"], ask: ["Grade the UN: has it kept its 1945 promise to stop world war?", "Is a group that can't enforce rules still useful? Why?"] },
          other: { know: ["Supporters: global groups let countries solve problems together", "Critics: big powers get more say (the veto)", "Some leaders say the ICC could be used unfairly against their people", "Russia's leaders call NATO's growth a threat"], ask: ["Should every country get an equal say? What would change?", "How would you answer someone who says the UN doesn't matter?"] }
        }
      },
      euexit: {
        name: "The EU and Brexit", day: 2, years: "1993 · 2016 · 2020", icon: "🇪🇺",
        pitch: "27 countries opened their borders. Britain voted to walk out.",
        photos: [
          { src: F("European_Union_Flags_2.jpg"), cap: "European Union flags" },
          { src: F("Brexit_Campaigners_out_side_Parliament_November_2016.jpg"), cap: "Brexit campaigners outside Parliament in London, November 2016" }
        ],
        facts: [
          "The European Union formed in 1993. Its 27 members trade with no tariffs, and citizens can live and work in any member country.",
          "Twenty-one members share one money, the euro (Bulgaria became the 21st on Jan. 1, 2026). Members gave up some control over their own laws.",
          "In June 2016, British voters chose to leave the EU, 51.9% to 48.1%. This was Brexit. Britain officially left on January 31, 2020.",
          "Leave voters wanted to control Britain's laws, borders, and immigration: “Take back control.” Remain voters said leaving would hurt trade and jobs.",
          "Prime Minister David Cameron wanted to stay, but the voters had decided. He said: “their will must be respected,” and stepped down."
        ],
        wait: ["51.9% to 48.1%: fewer than 4 out of every 100 voters made the difference."],
        extraWords: "eu european union brexit britain leave remain vote laws borders trade",
        q: [
          { std: "SS.9-12.WH.42", kind: "What did they want?", t: "Leave voters' slogan was “Take back control.” Control of what, and from whom?", o: ["Its laws, borders, and immigration, from the EU", "Its army and its wars, from the NATO military alliance", "Its money and its banks, from the World Bank", "Its seat and its vote, from the United Nations"], why: "EU members share some lawmaking power; Leave wanted it back." },
          { std: "SS.9-12.WH.41", kind: "The tradeoff", t: "To get open trade and travel, EU members gave something up. What?", o: ["Some control over their own laws", "Their citizens' right to vote", "Their seats in the United Nations", "All trade with non-EU countries"], why: "Shared rules = less control alone." } ],
        backup: { std: "SS.9-12.WH.42", kind: "Why?", t: "Cameron campaigned to stay but said the result “must be respected.” Why?", o: ["Voters decided, and leaders follow the vote", "The EU ordered him to say it in a speech", "He had secretly wanted to leave all along", "The vote was a tie, so he had to pick a side"] },
        help: {
          what: { know: ["EU: formed 1993, 27 members, no tariffs between them, live/work anywhere", "21 members use the euro (Bulgaria, Jan. 1, 2026)", "Price of membership: some control over your own laws", "Brexit: June 2016, 51.9% Leave vs. 48.1% Remain; left Jan. 31, 2020"], ask: ["Why would a country join a group that makes some of its rules?", "Why would a country then vote to leave?"] },
          judge: { know: ["Leave won: control of laws, borders, immigration", "Remain warned: hurt trade, jobs, the right to work in Europe", "Cameron: “their will must be respected,” then stepped down", "A vote = one of the ways people pushed back on globalization"], ask: ["Grade Brexit for Britain: who won, who lost?", "Was it right for leaders to follow a vote they disagreed with?"] },
          other: { know: ["Leave side: a country should make its own laws", "Remain side: open trade and travel help jobs", "The vote was close: 51.9% to 48.1%", "Brexit is one of several pushbacks (protests, tariffs, buying local)"], ask: ["What would someone who voted the other way say about your grade?", "How would you answer them?"] }
        }
      },
      tradewar: {
        name: "Tariffs and Trade Wars", day: 2, years: "1999 · 2018 · 2026", icon: "🫘",
        pitch: "Protests in Seattle. A soybean war that hit Iowa farms.",
        photos: [
          { src: F("WTO_protests_in_Seattle_November_30_1999.jpg"), cap: "Protests against the WTO meeting in Seattle, November 30, 1999" },
          { src: F("Soybeans_Ready_for_Harvest_(9622666611).jpg"), cap: "Soybeans ready for harvest" }
        ],
        facts: [
          "1999: the WTO met in Seattle. More than 35,000 union members marched with environmental groups. They said trade rules helped big companies but hurt workers and the planet.",
          "2018: the U.S. put tariffs (taxes on imports) on billions of dollars of Chinese goods. China hit back with a 25% tariff on U.S. soybeans. That's a trade war. Supporters said tariffs protect U.S. jobs; critics said shoppers pay higher prices and farmers lose sales.",
          "In 2017, China had bought 57% of America's soybean exports, about $12 billion. Iowa farmers lost their biggest buyer; the government paid aid like $1.65 a bushel.",
          "In January 2020 the U.S. and China signed the “Phase One” trade deal. China promised to buy $200 billion more in U.S. goods, including farm products, over two years.",
          "2025: new U.S. tariffs on goods from almost every country. In Feb. 2026 the Supreme Court ruled 6–3 that the President used the wrong law for those tariffs. The government switched to other laws.",
          "Reshoring: Congress set aside $52.7 billion (2022) to make computer chips in the U.S."
        ],
        wait: ["Choose Iowa grants (2025) helped 33 Iowa schools buy food from Iowa farms, including nearby Center Point-Urbana."],
        extraWords: "tariff tariffs trade war soybeans china iowa farmers seattle wto protest",
        q: [
          { std: "SS.9-12.WH.42", kind: "Cause and effect", t: "China put a 25% tariff on U.S. soybeans in 2018. Why did that hit Iowa so hard?", o: ["China had been the top buyer of U.S. soybeans", "Iowa farms grow no other crop but soybeans", "Iowa farmers had to pay the tariff to China", "China stopped buying every kind of U.S. product"], why: "57% of U.S. soybean exports had gone to China." },
          { std: "SS.9-12.WH.42", kind: "Both sides", t: "Supporters say tariffs protect U.S. jobs. What do critics say tariffs do?", o: ["Raise prices and cost farmers sales", "Lower prices for shoppers everywhere", "End all trade between the two countries", "Bring back every factory job overnight"], why: "Tariffs are a tax on imports; someone pays." } ],
        backup: { std: "SS.9-12.WH.42", kind: "Why?", t: "Why did tens of thousands protest the WTO in Seattle in 1999?", o: ["They said its rules helped big firms and hurt workers", "They wanted the WTO to add bigger tariffs on soybeans", "They came to celebrate China joining the WTO", "They were marching to support the WTO's new trade rules"] },
        help: {
          what: { know: ["Tariff = a tax on imports", "Seattle 1999: 35,000+ union members march against the WTO", "2018: U.S. tariffs on China → China's 25% tariff on U.S. soybeans", "2017: China bought 57% of U.S. soybean exports (~$12 billion)"], ask: ["Why would a country put taxes on goods from another country?", "Why did a fight between Washington and Beijing land on Iowa farms?"] },
          judge: { know: ["Iowa farmers lost their biggest buyer; aid paid $1.65 a bushel (2018)", "2025: new tariffs on almost every country", "Feb. 2026: Supreme Court, 6–3, said the President used the wrong law for those tariffs", "Reshoring: $52.7 billion for U.S. chip plants (2022)"], ask: ["Grade the trade war for Iowa. What's your strongest fact?", "Who pays a tariff in the end: the other country or us?"] },
          other: { know: ["Supporters: tariffs protect U.S. jobs and push better deals, like the Jan. 2020 “Phase One” deal (China promised to buy $200 billion more in U.S. goods, including farm products, over two years)", "Critics: shoppers pay higher prices; farmers lose sales", "Some push back by buying local (Choose Iowa) or fair trade", "France protects its culture with a radio quota"], ask: ["Would you pay more for something made in Iowa? How much more?", "How would you answer someone who disagrees with your grade?"] }
        }
      },
      kpop: {
        name: "K-Pop and Anime", day: 3, years: "2012 · 2024", icon: "🎤",
        pitch: "Korean pop and Japanese anime took over the world's screens.",
        photos: [
          { src: F("Psy_performing_Gangnam_Style_at_the_Future_Music_Festival_2013.jpg"), cap: "PSY performs Gangnam Style at a music festival in Australia, 2013" },
          { src: F("Psy_Gangnam_Style_performs_at_Marquee,_The_Star,_Sydney,_Australia_(2).jpg"), cap: "Fans watch PSY perform Gangnam Style in Sydney, Australia" }
        ],
        facts: [
          "December 2012: “Gangnam Style” by PSY became the first YouTube video to reach 1 billion views. Fans worldwide sang along in Korean.",
          "K-pop mixes global sounds like hip-hop with Korean lyrics. That's adapting: changing a global style to fit local life. In 2021, “Squid Game” became Netflix's most-watched show at the time.",
          "Hits like these give Korea soft power: a way to win friends without force.",
          "In 2024, Japan's anime industry earned a record 3.84 trillion yen (about $25 billion). More than half came from fans outside Japan, thanks to streaming.",
          "2018: RM of BTS spoke at the UN for a UNICEF youth program: “No matter who you are… speak yourself.”"
        ],
        wait: ["Hip-hop, which K-pop borrows from, began at a teen's back-to-school party in the Bronx on August 11, 1973."],
        extraWords: "kpop k-pop korea korean anime japan music pop culture soft power streaming bts",
        q: [
          { std: "SS.9-12.WH.40", kind: "Adopt or adapt?", t: "K-pop mixes hip-hop beats with Korean lyrics. Is that adopting or adapting?", o: ["Adapting: reshaping a global style for Korea", "Adopting: copying American hip-hop exactly", "Inventing: Korea created hip-hop on its own", "Banning: Korea keeping all American music out"], why: "Changing a style to fit local life = adapting." },
          { std: "SS.9-12.WH.40", kind: "Why?", t: "BTS spoke at the UN in 2018. What does that show about Korea's soft power?", o: ["A Korean group can now reach world leaders", "Korea now controls how the UN spends money", "Korean music is now required in UN countries", "BTS was elected to lead a UN music committee"], why: "Soft power = winning friends without force." } ],
        backup: { std: "SS.9-12.WH.40", kind: "Cause and effect", t: "In 2024, more than half of anime money came from fans outside Japan. What made that possible?", o: ["Streaming lets fans abroad watch right away", "Japan stopped selling anime to its own fans", "Anime is now made only in the English language", "Every country began making its own anime"] },
        help: {
          what: { know: ["Dec. 2012: Gangnam Style = first YouTube video to 1 billion views", "K-pop = global sounds (like hip-hop) + Korean lyrics", "2021: Squid Game, Netflix's most-watched show at the time", "2024: anime earned 3.84 trillion yen (~$25 billion); over half from fans abroad"], ask: ["What made it possible for a Korean song to reach Marion in seconds?", "Is K-pop adopting or adapting? How do you know?"] },
          judge: { know: ["Soft power = winning friends without force", "2018: BTS's RM spoke at the UN for a UNICEF youth program", "Culture now flows in every direction, not just out of the U.S.", "Streaming + subtitles = fans abroad watch almost right away"], ask: ["Grade K-pop's effect on the world. What's your evidence?", "Why would a government care about a pop group?"] },
          other: { know: ["Worry: cultural homogenization, everything blending into one", "France makes radio play 40% French-language songs", "Others say local artists can now reach fans they never could", "Hip-hop itself started in the Bronx in 1973 and spread worldwide"], ask: ["Does global pop help local culture or crowd it out?", "How would you answer someone on the other side?"] }
        }
      },
      glocal: {
        name: "Glocalization", day: 3, years: "1996 · 2006 · 2026", icon: "🍔",
        pitch: "A potato burger in India. 872 films in Nigeria. Spanish at the Super Bowl.",
        photos: [
          { src: F("McAloo_Tikki.jpg"), cap: "A McAloo Tikki, McDonald's India's spiced potato and pea burger" },
          { src: F("McDonald's_in_Worli,_Mumbai,_India.jpg"), cap: "A McDonald's in Mumbai, India" }
        ],
        facts: [
          "Adopt = take a culture as it is. Adapt = change it to fit local life. Mixing global and local is called glocalization.",
          "McDonald's opened in India in 1996. Many people there don't eat beef or pork, so the menu has neither. A top seller is the McAloo Tikki, a spiced potato and pea burger.",
          "In 2006, a UN count found India made 1,091 films, Nigeria made 872, and the U.S. made 485. Nollywood films were shot on video, cheaply and fast, for African audiences.",
          "Bad Bunny sings mostly in Spanish. On Feb. 8, 2026, he headlined the first Super Bowl halftime show performed mostly in a language other than English.",
          "Since 1996, French radio must give 40% of music airtime to French-language songs, a quota to protect French culture."
        ],
        wait: ["In 2024, breaking (breakdancing), born from hip-hop in the Bronx, became an Olympic sport."],
        extraWords: "glocalization adapt adopt mcdonalds india nollywood bollywood culture local global france",
        q: [
          { std: "SS.9-12.WH.40", kind: "Name it", t: "McDonald's India sells a potato burger and no beef. What is that an example of?", o: ["Glocalization: a global brand fitting local life", "Homogenization: every place becoming the same", "A tariff: India taxing burgers from abroad", "Reshoring: bringing restaurant jobs back to the U.S."], why: "Global brand + local tastes = glocalization." },
          { std: "SS.9-12.WH.40", kind: "Why?", t: "France makes radio stations play 40% French-language songs. What worry is France responding to?", o: ["Global hits crowding out French culture", "French songs getting too popular abroad", "French radio stations losing ad money", "U.S. radio refusing to play French songs"], why: "That worry is called cultural homogenization." } ],
        backup: { std: "SS.9-12.WH.40", kind: "How?", t: "Nigeria made 872 films in 2006, more than the U.S. How did Nollywood adapt filmmaking?", o: ["Shot films fast and cheap for African audiences", "Copied Hollywood movies scene for scene", "Made films only in English, for American viewers", "Paid Hollywood studios to make its films for it"] },
        help: {
          what: { know: ["Adopt = take it as is · Adapt = change it to fit · Glocalization = global + local", "McDonald's India (1996): no beef or pork; McAloo Tikki potato burger", "2006: India 1,091 films, Nigeria 872, U.S. 485", "Bad Bunny: first Super Bowl halftime mostly in another language (Feb. 8, 2026)"], ask: ["Why would McDonald's change its menu instead of selling the same burger?", "What does Nollywood show about who gets to tell stories?"] },
          judge: { know: ["Nollywood = cheap, fast, on video, for African audiences who wanted their own stories", "Bad Bunny: Spotify's most-streamed artist in 2020, 2021, 2022, 2025", "France's 40% quota = protecting local culture by law", "Hip-hop: Bronx 1973 → Olympics 2024"], ask: ["Grade glocalization: does it keep local culture alive or water it down?", "Which example best shows a region adapting, not just adopting?"] },
          other: { know: ["Worry: cultural homogenization, every place starting to look the same", "Supporters of quotas: protect local artists", "Critics of quotas: listeners should pick their own music", "Streaming lets local artists reach fans everywhere"], ask: ["Should governments protect local culture? Why or why not?", "How would you answer someone on the other side?"] }
        }
      },
      rise: {
        name: "How Terror Groups Grew", day: 4, years: "1979 · 1998 · 2014", icon: "⚠️",
        pitch: "From a Cold War fight in Afghanistan to al-Qaeda and ISIS.",
        photos: [
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/The_U.S._Embassy_in_Dar_es_Salaam%2C_Tanzania%2C_in_the_aftermath_of_the_August_7%2C_1998%2C_al-Qaida_suicide_bombing.jpg", cap: "The U.S. Embassy in Dar es Salaam, Tanzania, after al-Qaeda's bombing, Aug. 7, 1998" },
          { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Afghanistan_LOC_81692539.jpg?width=1600", cap: "A CIA map of Afghanistan (Library of Congress)" }
        ],
        facts: [
          "Terrorism = violence against ordinary people to spread fear for a political goal. Terrorists come from many backgrounds; in 1995 an anti-government American bombed Oklahoma City, killing 168. No whole religion or group is to blame.",
          "1979: the Soviet Union invaded Afghanistan. The mujahideen fought back for ten years with money and weapons from the U.S., Pakistan, and Saudi Arabia. A rich young Saudi, Osama bin Laden, joined them.",
          "After the Soviets left (1989), bin Laden built al-Qaeda. On Aug. 7, 1998, it bombed U.S. embassies in Kenya and Tanzania; 224 died.",
          "The Taliban took Afghanistan's capital, Kabul, in 1996 and let al-Qaeda run training camps there.",
          "ISIS grew out of al-Qaeda's branch in Iraq. In 2014 it seized cities in Iraq and Syria, and used slick videos and social media to pull in 25,000+ foreign fighters from about 100 countries."
        ],
        wait: ["In 2025, 98% of terrorism deaths were in countries with ongoing fighting. Most victims of terror groups are local people."],
        extraWords: "terrorism terrorist al-qaeda qaeda isis taliban afghanistan bin laden soviet",
        q: [
          { std: "SS.9-12.WH.43", kind: "Connect it", t: "The U.S. helped fund the fighters against the Soviets in the 1980s. How did that war connect to al-Qaeda later?", o: ["Bin Laden fought in it, then built al-Qaeda", "The Soviets set up al-Qaeda to attack the U.S.", "The U.S. built al-Qaeda to be its own army", "That war had no link at all to al-Qaeda"], why: "Al-Qaeda grew out of the Soviet war in Afghanistan." },
          { std: "SS.9-12.WH.43", kind: "Cause and effect", t: "ISIS pulled in 25,000+ foreign fighters from about 100 countries. What helped most?", o: ["Slick videos and social media", "A military draft run by the UN", "Money and weapons from the U.S.", "Orders from the old Soviet army"], why: "ISIS recruited online." } ],
        backup: { std: "SS.9-12.WH.43", kind: "Why?", t: "Why did the Taliban matter to al-Qaeda before 9/11?", o: ["They let it run training camps in Afghanistan", "They drove al-Qaeda out of Afghanistan for good", "They ran al-Qaeda's branch in Iraq for it", "They made al-Qaeda's slick recruiting videos"] },
        help: {
          what: { know: ["Terrorism = violence vs. ordinary people → fear → a political goal", "1979–1989: Soviet war in Afghanistan; mujahideen funded by U.S., Pakistan, Saudi Arabia; bin Laden joins", "Al-Qaeda: demanded U.S. troops leave Saudi Arabia; 1998 embassy bombings (224 dead)", "Taliban (took Kabul 1996) = safe home for al-Qaeda camps · ISIS (2014) = land + online recruiting"], ask: ["Which condition mattered most for these groups to grow: war, a safe home, or the internet?", "How did a Cold War fight help create a later enemy?"] },
          judge: { know: ["1998: U.S. embassies bombed in Kenya and Tanzania (most victims were Kenyans and Tanzanians)", "ISIS controlled land where about 8 million people lived", "2014: Boko Haram kidnapped 276 schoolgirls in Nigeria", "2025: 93% of terrorism deaths were in countries already at war"], ask: ["Grade how well the world saw this threat coming. What's your evidence?", "Why are most victims of terror groups local people?"] },
          other: { know: ["Terrorists come from many backgrounds (Oklahoma City, 1995)", "Bush (Sept. 20, 2001): the enemy is “not our many Muslim friends”", "Blaming a whole group hurts innocent people", "Some argue foreign wars helped these groups recruit"], ask: ["Why is it wrong to blame a whole religion for a terror group?", "How would you answer someone who does?"] }
        }
      },
      fight: {
        name: "Fighting Terror", day: 4, years: "2001 · 2003 · 2021", icon: "🛡️",
        pitch: "NATO's Article 5, two wars, and a fight over safety vs. freedom.",
        photos: [
          { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/010915-N-3995K-024_Old_Glory_at_ground_zero.jpg/960px-010915-N-3995K-024_Old_Glory_at_ground_zero.jpg", cap: "An American flag at Ground Zero, Sept. 15, 2001 (U.S. Navy photo)" },
          { src: "https://upload.wikimedia.org/wikipedia/commons/9/9f/US_Special_Forces_on_horseback%2C_Afghanistan%2C_2001.jpg", cap: "U.S. Special Forces on horseback in Afghanistan, 2001" }
        ],
        facts: [
          "Sept. 11, 2001: 19 al-Qaeda hijackers seized four planes; 2,977 people were killed. NATO used Article 5 (“an attack on one is an attack on all”) for the first time ever, to defend the U.S.",
          "Oct. 2001: the U.S. and allies invaded Afghanistan and drove the Taliban from power. U.S. forces killed bin Laden in 2011. On Aug. 15, 2021, as U.S. troops left, the Taliban took back Kabul.",
          "March 2003: the U.S. invaded Iraq, saying Saddam Hussein had weapons of mass destruction. Supporters also pointed out that Saddam was a brutal dictator who had used chemical weapons against Kurdish Iraqis at Halabja in 1988. A 2004 U.S. report found no stockpiles.",
          "A coalition of dozens of countries fought ISIS; by March 23, 2019, ISIS had lost all its land in Iraq and Syria.",
          "At home: the TSA screens every passenger; the Patriot Act gave more power to watch suspects. Critics said that cost everyone privacy: 2013 leaks showed mass collection of Americans' phone records, and Congress ended that program in 2015."
        ],
        wait: ["The UN's Resolution 1373 (Sept. 28, 2001) told every country to block terrorists' money and hiding places."],
        extraWords: "nato article 5 afghanistan iraq isis patriot act tsa 9/11 terror fight war",
        q: [
          { std: "SS.9-12.WH.43", kind: "Why it matters", t: "NATO's Article 5 was written in 1949 with the Soviet Union in mind. Why was using it after 9/11 a big deal?", o: ["It was its first use ever, after a terror attack", "NATO had already used it ten times that year", "It forced NATO to move out of the United States", "It brought the Cold War with the Soviets to an end"], why: "First use ever, to defend the U.S." },
          { std: "SS.9-12.WH.43", kind: "Both sides", t: "The Patriot Act debate is called “security vs. liberty.” What does that mean?", o: ["Watching suspects can cost everyone privacy", "Soldiers had to pick between two different wars", "Airports had to pick either safety or speed", "Countries had to pick either NATO or the UN"], why: "Safety tools can cost privacy." } ],
        backup: { std: "SS.9-12.WH.43", kind: "Evidence", t: "What did a 2004 U.S. report find about Iraq's weapons?", o: ["No stockpiles of weapons of mass destruction", "The largest pile of nuclear bombs on Earth", "Weapons it had secretly handed over to al-Qaeda", "Weapons it had hidden away in Afghanistan"] },
        help: {
          what: { know: ["9/11: 19 hijackers, 4 planes, 2,977 killed", "NATO Article 5 used for the FIRST time (written 1949 for the Soviets)", "Afghanistan: 2001 invasion → bin Laden killed 2011 → Taliban back Aug. 15, 2021", "Iraq: 2003 invasion over WMD → 2004 report: no stockpiles"], ask: ["How did one day in 2001 change a 1949 alliance?", "Why were Afghanistan and Iraq different wars?"] },
          judge: { know: ["ISIS lost all its land by March 23, 2019 (coalition + Iraqi and Kurdish-led fighters)", "Taliban returned in 2021 and banned girls from school after 6th grade", "Iraq War rested on wrong spy reports; its chaos later helped ISIS grow", "UN Resolution 1373: block terror money worldwide"], ask: ["Grade the fight against terror. What's your strongest fact?", "Which part worked best? Which worked worst?"] },
          other: { know: ["Supporters: the TSA and Patriot Act help stop attacks before they start", "Critics: lets the government watch people who did nothing wrong", "2013 leaks → 2015: Congress ended the phone-records program", "Supporters of the Iraq War: removing a brutal dictator was still right"], ask: ["How much privacy would you trade for safety? Where's your line?", "How would you answer someone who disagrees with your grade?"] }
        }
      }
    },
    links: {}
  };

  // Fynn 12-07: "add more images to choose from". Real Commons photos (file names from Commons search).
  const MORE = {
    container: [["Ideal_X.jpg", "The Ideal-X, the first container ship, 1956"], ["Cranes_at_Oakland's_container_terminal.jpg", "Container cranes at the Port of Oakland, California"]],
    chinashock: [["Shenzhen_Skyline_from_Nanshan.jpg", "Shenzhen, China, one of the factory cities that grew as China opened to trade"]],
    ranaplaza: [["Garment_factory_in_Bangladesh_Women_working.jpg", "Women sewing in a garment factory in Bangladesh"], ["Bangladeshi_women_sewing_clothes.jpg", "Bangladeshi women sewing clothes"]],
    euexit: [["European_Parliament_Strasbourg_Hemicycle_-_Diliff.jpg", "The European Parliament in Strasbourg, France"], ["United_Kingdom_EU_referendum_2016_area_results_2-tone.svg", "Map of the 2016 Brexit vote by area: Leave vs. Remain"]],
    tradewar: [["Container_ship_NYK_Themis_at_the_Port_of_Los_Angeles.jpg", "A container ship bringing imports into the Port of Los Angeles"]],
    kpop: [["180524_BTS_at_a_press_conference_for_Love_Yourself_Tear_(1).png", "BTS at a press conference, May 2018"], ["Cosplayers_of_Hatsune_Miku_and_Kaito_at_Anime_Expo_20110702.jpg", "Fans in costume at Anime Expo in Los Angeles, 2011"]],
    glocal: [["Bad_Bunny_concierto_Ecuador.jpg", "Bad Bunny performing in Ecuador"], ["Shooting_a_nollywood_movie_in_Awka.jpg", "Shooting a Nollywood movie in Awka, Nigeria"]],
    rise: [["RIAN_archive_58833_Withdrawal_of_Soviet_troops_from_Afghanistan.jpg", "Soviet troops pull out of Afghanistan (1988–89)"], ["Afghan_mujahideen.jpg", "Afghan mujahideen, the fighters who battled the Soviets"]],
    fight: [["TSA_Security_Checkpoint_at_Airport.jpg", "A TSA security checkpoint at a U.S. airport"]]
  };
  Object.keys(MORE).forEach(k => MORE[k].forEach(([n, cap]) => window.EXHIBIT.places[k].photos.push({ src: F(n), cap })));
})();
