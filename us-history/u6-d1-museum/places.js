// Modern America Museum (U.S. History Unit 6, Fynn 12-04).
// Unit 6 is ONE day (Mon 1/4): a quick teach, then this project. Fynn chose "project is the test", so this IS the unit summative.
// Built on the Civics Friday 5 museum (civics/friday5-civics-museum/), same design studio and live wall.
// Exhibits = what Iowa's "A Global Superpower Facing Change" standards need (US.51–US.56), nothing extra (Fynn: "only teach what
// needs taught via the standards"). Must-includes: 1993 WTC bombing + 1998 embassy bombings, Afghanistan, Iraq (US.52); 9/11 (US.53);
// Bush's address to Congress + the Patriot Act (US.55). The rest are the standards' own examples (Katrina, COVID-19, Great Recession,
// Obergefell, the 2008 floods as the Iowa connection, the ADA as the US.51 movement, Flight 93 / Harkin for US.56).
// Every fact matches the Unit 6 slides (US_History_Unit6_Modern_America deck). Every photo is the real archive photo on that slide.
// q: first option is the right one (choices get shuffled). The builder answers its exhibit's questions as the research check, and
//    answers every OTHER exhibit's questions on the gallery walk, so every student answers all 20.
window.MUSEUM_DAYS = [
  { day: 1, name: "Terror and War", places: ["warnings", "sept11", "wars", "patriot"] },
  { day: 2, name: "Crisis at Home", places: ["katrina", "flood", "recession", "covid"] },
  { day: 3, name: "Still Fighting for Rights", places: ["ada", "marriage"] }
];
window.MUSEUM_PLACES = {
  warnings: {
    name: "Warning Signs", day: 1, years: "1993–1998", icon: "⚠️",
    pitch: "Two attacks before 9/11 that showed al-Qaeda was coming.",
    photos: [
      { src: "https://commons.wikimedia.org/wiki/Special:FilePath/The_U.S._Embassy_in_Dar_es_Salaam%2C_Tanzania%2C_in_the_aftermath_of_the_August_7%2C_1998%2C_al-Qaida_suicide_bombing.jpg", cap: "The U.S. embassy in Dar es Salaam, Tanzania, after the bombing, August 1998 (U.S. State Dept.)" },
      { src: "https://commons.wikimedia.org/wiki/Special:FilePath/Afghanistan_LOC_81692539.jpg?width=1600", cap: "A CIA map of Afghanistan, about 1980. Al-Qaeda later trained here." }
    ],
    facts: [
      "Terrorism means attacking ordinary people to scare a country into changing what it does.",
      "In 1993, terrorists set off a truck bomb under the World Trade Center in New York. Six people died, and over 1,000 were hurt.",
      "Osama bin Laden, a rich Saudi, formed al-Qaeda (al-KY-duh), a terrorist group, around 1988. He was angry that U.S. troops were based in Saudi Arabia.",
      "In 1998, al-Qaeda bombed U.S. embassies in Kenya and Tanzania, killing 224 people.",
      "President Clinton fired missiles at al-Qaeda camps in Afghanistan, where the Taliban let bin Laden hide."
    ],
    wait: ["The World Trade Center was attacked twice: in 1993 with a truck bomb, and in 2001 with planes."],
    q: [
      { std: "SS.9-12.US.52", t: "What happened at the World Trade Center in 1993?", o: ["Terrorists set off a truck bomb under it", "Hijacked planes crashed into both towers", "A hurricane flooded its lower floors", "Protesters took over the building for 26 days"] },
      { std: "SS.9-12.US.52", t: "How did President Clinton respond to the 1998 embassy bombings?", o: ["He fired missiles at al-Qaeda camps in Afghanistan", "He sent ground troops to invade Iraq", "He signed the Patriot Act into law", "He closed every U.S. embassy in Africa"] }
    ]
  },
  sept11: {
    name: "September 11 and Flight 93", day: 1, years: "2001", icon: "🕯️",
    pitch: "The deadliest terrorist attack in U.S. history, and the people who fought back.",
    photos: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Tribute_in_Light_memorial_on_September_11%2C_2010.jpg/1280px-Tribute_in_Light_memorial_on_September_11%2C_2010.jpg", cap: "The Tribute in Light memorial in New York, September 11, 2010" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/38/Flight_93_National_Memorial_-_20211226_-_08_-_Wall_of_Names.jpg/1280px-Flight_93_National_Memorial_-_20211226_-_08_-_Wall_of_Names.jpg", cap: "The Wall of Names at the Flight 93 National Memorial, Pennsylvania" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/US_Navy_080904-N-5319A-008_The_Pentagon_Memorial_honoring_the_184_people_killed_at_the_Pentagon_and_on_American_Airlines_flight_77.jpg/1280px-US_Navy_080904-N-5319A-008_The_Pentagon_Memorial_honoring_the_184_people_killed_at_the_Pentagon_and_on_American_Airlines_flight_77.jpg", cap: "The Pentagon Memorial in Arlington, Virginia, 2008 (U.S. Navy)" }
    ],
    facts: [
      "On September 11, 2001, 19 al-Qaeda terrorists took over four passenger planes.",
      "Two planes hit the Twin Towers of the World Trade Center in New York, and both towers fell. A third plane hit the Pentagon. Nearly 3,000 people were killed.",
      "On Flight 93, passengers learned the other planes had hit buildings. They voted to fight back and rushed the hijackers. The plane crashed in a Pennsylvania field and never reached Washington, D.C.",
      "In New York, 343 firefighters died rushing into the towers to save others. That is civic virtue: putting the common good ahead of yourself.",
      "Some Americans attacked Muslims and Sikhs in hate crimes. President Bush said, “The face of terror is not the true faith of Islam.”"
    ],
    wait: ["Nobody on Flight 93 survived, but their fight kept the plane from reaching its target in Washington, D.C."],
    q: [
      { std: "SS.9-12.US.53", t: "What happened on September 11, 2001?", o: ["Al-Qaeda terrorists took over four planes and attacked the U.S.", "A truck bomb went off under the World Trade Center", "Iraq's army invaded the small country of Kuwait", "The U.S. invaded Afghanistan to remove the Taliban"] },
      { std: "SS.9-12.US.56", t: "How did the Flight 93 passengers show civic virtue?", o: ["They fought the hijackers to protect others", "They gave speeches to Congress about safety", "They flew the plane safely back to the airport", "They wrote a new law about airport security"] }
    ]
  },
  wars: {
    name: "Wars in Afghanistan and Iraq", day: 1, years: "2001–2021", icon: "🪖",
    pitch: "Two wars after 9/11. One against the Taliban, one against Saddam.",
    photos: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/US_Army_51585_Dismounted_patrol_in_the_Nerkh_Valley%2C_Afghanistan.jpg/1280px-US_Army_51585_Dismounted_patrol_in_the_Nerkh_Valley%2C_Afghanistan.jpg", cap: "U.S. soldiers on patrol in Afghanistan, 2009 (U.S. Army)" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/9/9f/US_Special_Forces_on_horseback%2C_Afghanistan%2C_2001.jpg", cap: "U.S. Special Forces on horseback in Afghanistan, 2001, weeks after 9/11" }
    ],
    facts: [
      "Al-Qaeda's leaders hid in Afghanistan, protected by a group called the Taliban.",
      "In October 2001, the U.S. and its allies invaded Afghanistan and pushed the Taliban from power. This was part of the War on Terror.",
      "In 2003, the U.S. invaded Iraq. Leaders said Iraq's dictator, Saddam Hussein (sah-DAHM hoo-SANE), had weapons of mass destruction, like chemical weapons.",
      "Saddam was removed, but no large supplies of those weapons were found. Americans argued about whether the war was worth it.",
      "In 2021, U.S. troops left Afghanistan, and the Taliban took over again."
    ],
    wait: ["The war in Afghanistan lasted almost 20 years, the longest war in U.S. history."],
    q: [
      { std: "SS.9-12.US.52", t: "Why did the U.S. invade Afghanistan in 2001?", o: ["The Taliban protected al-Qaeda's leaders there", "Afghanistan's army had invaded Kuwait", "Leaders said it had weapons of mass destruction", "Afghanistan bombed U.S. embassies in Kenya"] },
      { std: "SS.9-12.US.52", t: "Why did Americans argue about the Iraq War?", o: ["The weapons of mass destruction were never found in large supplies", "Iraq's leader helped plan the Flight 93 rescue", "The war began before the 1993 bombing", "Congress voted to end the war the same week"] }
    ]
  },
  patriot: {
    name: "Bush's Speech and the Patriot Act", day: 1, years: "2001", icon: "🛂",
    pitch: "“With us or with the terrorists.” Then: how much privacy is safety worth?",
    photos: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/5/5d/President_George_W._Bush_address_to_the_nation_and_joint_session_of_Congress_Sept._20.jpg", cap: "President Bush speaks to Congress, September 20, 2001 (White House)" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/TSA_Security_Checkpoint_at_Airport.jpg/1280px-TSA_Security_Checkpoint_at_Airport.jpg", cap: "A TSA security checkpoint at an airport" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/7/71/TSA_Millimeter_Wave_Scanner_avatar.jpg", cap: "The image an airport body scanner shows TSA officers" }
    ],
    facts: [
      "On September 20, 2001, President Bush told Congress: “Every nation, in every region, now has a decision to make. Either you are with us, or you are with the terrorists.”",
      "In plain words: every country must pick a side. A country that helps or hides terrorists will be treated as an enemy of the U.S.",
      "The government created the TSA to screen airport travelers, and the Department of Homeland Security so agencies like the FBI and CIA would share warnings.",
      "Congress passed the Patriot Act in October 2001. It made it easier for the government to collect phone and internet records.",
      "Supporters said it helped stop attacks. Critics said it went too far into Americans' privacy and the 4th Amendment (no unreasonable searches)."
    ],
    wait: ["Before 9/11, the FBI and CIA had warnings they did not share with each other."],
    q: [
      { std: "SS.9-12.US.55", t: "In his speech to Congress, what did Bush say every country had to do?", o: ["Pick a side: with the U.S. or with the terrorists", "Send soldiers to help rebuild New York", "Stop trading oil with the United States", "Hold new elections within one year"] },
      { std: "SS.9-12.US.55", t: "Why did people argue about the Patriot Act?", o: ["It made it easier to collect phone and internet records", "It sent the first troops into Iraq", "It created the 343 firefighter memorials", "It raised taxes to pay for the bailouts"] }
    ]
  },
  katrina: {
    name: "Hurricane Katrina", day: 2, years: "2005", icon: "🌀",
    pitch: "The levees broke. Thousands waited days for help.",
    photos: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Katrina-new-orleans-flooding3-2005.jpg/1280px-Katrina-new-orleans-flooding3-2005.jpg", cap: "Flooded New Orleans after Hurricane Katrina, September 2005 (U.S. Navy)" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/79/US_Navy_050831-N-8154G-057_A_Search_and_Rescue_%28SAR%29_swimmer_assigned_to_Helicopter_Sea_Combat_Squadron_Two_Eight_%28HSC-28%29%2C_prepare_to_assist_in_a_rescue_of_a_Hurricane_Katrina_survivor_in_Louisiana.jpg/1280px-US_Navy_050831-N-8154G-057_A_Search_and_Rescue_%28SAR%29_swimmer_assigned_to_Helicopter_Sea_Combat_Squadron_Two_Eight_%28HSC-28%29%2C_prepare_to_assist_in_a_rescue_of_a_Hurricane_Katrina_survivor_in_Louisiana.jpg", cap: "Navy rescuers prepare to save a Katrina survivor, August 31, 2005" }
    ],
    facts: [
      "In August 2005, Hurricane Katrina slammed into the Gulf Coast.",
      "In New Orleans, the levees (flood walls) broke. About 80 percent of the city flooded.",
      "About 1,800 people died.",
      "Thousands waited days for help on rooftops and at the Superdome. Many were poor and had no car to leave.",
      "FEMA, the federal disaster agency, was blamed for a slow response, and its leader resigned."
    ],
    wait: ["Some families waited on their roofs for days before a boat or helicopter reached them."],
    q: [
      { std: "SS.9-12.US.53", t: "Why was FEMA blamed after Hurricane Katrina?", o: ["Its response was slow while thousands waited for help", "It built the levees too high around the city", "It moved everyone out before the storm hit", "It refused to let the Superdome open its doors"] },
      { std: "SS.9-12.US.53", t: "Why couldn't many New Orleans families leave before the flood?", o: ["Many were poor and had no car", "The airport was closed for the holiday", "The levees had already been removed", "FEMA ordered everyone to stay home"] }
    ]
  },
  flood: {
    name: "The 2008 Cedar Rapids Flood", day: 2, years: "2008", icon: "🌊",
    pitch: "Our town, underwater. Iowa's own disaster.",
    photos: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/f/f7/CAP_Aerial_Survey_Cedar_Rapids_2008_Flood.png", cap: "Aerial view of the Cedar Rapids flood, June 2008 (Civil Air Patrol)" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Flooding_downtown_Cedar_Rapids_Iowa.jpg/1280px-Flooding_downtown_Cedar_Rapids_Iowa.jpg", cap: "Floodwater in downtown Cedar Rapids, June 2008" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/FEMA_-_35423_-_FEMA_Disaster_Recovery_Center_in_Iowa.jpg/1280px-FEMA_-_35423_-_FEMA_Disaster_Recovery_Center_in_Iowa.jpg", cap: "A FEMA disaster recovery center in Iowa, 2008" }
    ],
    facts: [
      "In June 2008, after weeks of heavy rain, the Cedar River rose to 31 feet. The old record was 20 feet.",
      "Water covered more than 10 square miles of Cedar Rapids, including downtown and over 5,000 homes.",
      "Thousands of people had to leave their homes.",
      "The city, the state, and FEMA spent years rebuilding.",
      "Today, Cedar Rapids is still building flood walls and gates for the next big flood."
    ],
    wait: ["The river beat its old record by 11 feet."],
    q: [
      { std: "SS.9-12.US.53", t: "How did governments respond to the 2008 Cedar Rapids flood?", o: ["The city, state, and FEMA spent years rebuilding", "The state moved the whole city to higher ground", "Congress passed the Patriot Act to pay for it", "Nothing was done until the next flood"] },
      { std: "SS.9-12.US.53", t: "What is Cedar Rapids still doing today because of the flood?", o: ["Building flood walls and gates", "Draining the Cedar River every spring", "Paying families to move to Des Moines", "Taking down the downtown bridges"] }
    ]
  },
  recession: {
    name: "The Great Recession", day: 2, years: "2007–2010", icon: "🏚️",
    pitch: "Risky loans broke the economy. Was the bailout help or a mistake?",
    photos: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/8/8f/Foreclosedhome.JPG", cap: "A house in California under foreclosure (taken back by the bank), 2008" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/4/4c/Barack_Obama_signs_American_Recovery_and_Reinvestment_Act_of_2009_on_February_17.jpg", cap: "President Obama signs the stimulus law, February 17, 2009 (White House)" }
    ],
    facts: [
      "In the early 2000s, banks gave many risky home loans (mortgages) to people who could not really afford them.",
      "When home prices fell in 2007 and 2008, millions could not pay. Big banks lost huge amounts of money, and Lehman Brothers went broke.",
      "Millions of Americans lost jobs and homes. It was the worst downturn since the Great Depression: the Great Recession.",
      "In 2008, Congress passed a $700 billion bailout (TARP) to rescue banks. In 2009, Obama's stimulus spent money to create jobs. In 2010, Dodd-Frank set new rules for banks.",
      "Supporters said this stopped a second Great Depression. Critics said it rewarded risky banks and added to the national debt."
    ],
    wait: ["Angry voters started a new movement over the bailouts: the Tea Party."],
    q: [
      { std: "SS.9-12.US.54", t: "What helped cause the Great Recession?", o: ["Banks gave risky home loans people couldn't pay", "A pandemic closed schools and businesses", "Hurricane Katrina flooded the banks in New York", "Congress cut off all trade with China"] },
      { std: "SS.9-12.US.54", t: "What did critics say about the 2008 bailout?", o: ["It rewarded banks that took big risks", "It was too small to help any banks", "It paid for the war in Afghanistan", "It ended the Tea Party movement"] }
    ]
  },
  covid: {
    name: "COVID-19", day: 2, years: "2020–2023", icon: "🦠",
    pitch: "Schools closed. Everyone argued. You lived it.",
    photos: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/SARS-CoV-2_%28CDC-23312%29.png/1280px-SARS-CoV-2_%28CDC-23312%29.png", cap: "CDC illustration of the virus that causes COVID-19, 2020" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Iowa_National_Guard_%2849884401831%29.jpg/1280px-Iowa_National_Guard_%2849884401831%29.jpg", cap: "The Iowa National Guard at a Test Iowa site in Cedar Rapids, May 2020" }
    ],
    facts: [
      "In 2020, COVID-19 became a pandemic, a disease spreading across the world at once.",
      "Schools and many businesses closed.",
      "More than 1 million Americans died over the next few years.",
      "The federal government sent relief checks and helped speed up vaccines.",
      "Americans argued about masks, closings, and vaccine rules. Some said the rules saved lives. Others said closings hurt jobs, school, and freedom."
    ],
    wait: ["States made different COVID rules because the 10th Amendment leaves many powers to the states."],
    q: [
      { std: "SS.9-12.US.53", t: "How did the federal government respond to COVID-19?", o: ["It sent relief checks and helped speed up vaccines", "It built flood walls in every state", "It passed the Americans with Disabilities Act", "It invaded Iraq to find the virus"] },
      { std: "SS.9-12.US.53", t: "What did Americans argue about during COVID-19?", o: ["Masks, closings, and vaccine rules", "Whether to rebuild the Twin Towers", "Who should lead FEMA after Katrina", "How to pay back the bank bailouts"] }
    ]
  },
  ada: {
    name: "Disability Rights and the ADA", day: 3, years: "1977–1990", icon: "♿",
    pitch: "They crawled up the Capitol steps. An Iowan got the law passed.",
    photos: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/President_George_H._W._Bush_signs_into_law_the_Americans_with_Disabilities_Act_of_1990.jpg/1280px-President_George_H._W._Bush_signs_into_law_the_Americans_with_Disabilities_Act_of_1990.jpg", cap: "President George H.W. Bush signs the Americans with Disabilities Act, July 26, 1990 (National Archives)" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Tom_Harkin_official_portrait.jpg/1280px-Tom_Harkin_official_portrait.jpg", cap: "Senator Tom Harkin of Iowa (U.S. Senate)" },
      { src: "https://wwwn.cdc.gov/phil/PHIL_Images/13912/13912_lores.jpg", cap: "A driver rolls up a ramp into her van, 2011 (CDC/Amanda Mills)" }
    ],
    facts: [
      "For years, people with disabilities were shut out of buildings, buses, and jobs.",
      "In 1977, activists took over a federal building in San Francisco for 26 days. The government began enforcing Section 504, a law against disability discrimination.",
      "In the Capitol Crawl of March 1990, about 60 activists left their wheelchairs and pulled themselves up the U.S. Capitol steps to push Congress to pass the ADA.",
      "Senator Tom Harkin of Iowa led the bill in Congress. His brother Frank was deaf, and Harkin gave part of his speech in sign language.",
      "In July 1990, President George H.W. Bush signed the Americans with Disabilities Act (ADA). It banned discrimination against people with disabilities at work and in public places."
    ],
    wait: ["In the 1980s, ADAPT protesters chained their wheelchairs to city buses with no lifts, so every rider could use the bus."],
    q: [
      { std: "SS.9-12.US.51", t: "What did the Capitol Crawl push Congress to do?", o: ["Pass the Americans with Disabilities Act", "Pass the Patriot Act", "Approve the 2008 bank bailout", "Allow same-sex marriage in every state"] },
      { std: "SS.9-12.US.56", t: "How did Iowa's Senator Tom Harkin show civic virtue?", o: ["He led the ADA in Congress to protect people with disabilities", "He rushed the hijackers on Flight 93", "He rebuilt Cedar Rapids after the flood by himself", "He ruled in Varnum v. Brien as a judge"] }
    ]
  },
  marriage: {
    name: "Same-Sex Marriage: Iowa to the Nation", day: 3, years: "2009–2015", icon: "⚖️",
    pitch: "Iowa's Supreme Court ruled first. Then voters pushed back.",
    photos: [
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Iowa_Judicial_Branch_Building_Des_Moines_2019-1925.jpg/1280px-Iowa_Judicial_Branch_Building_Des_Moines_2019-1925.jpg", cap: "The Iowa Judicial Branch Building in Des Moines" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/US_Supreme_Court.JPG/1280px-US_Supreme_Court.JPG", cap: "The U.S. Supreme Court building in Washington, D.C." }
    ],
    facts: [
      "In 2009, the Iowa Supreme Court ruled 7–0 in Varnum v. Brien that same-sex couples could marry.",
      "Iowa was the third state to allow same-sex marriage.",
      "Critics said voters, not judges, should decide.",
      "In 2010, Iowa voters removed three of the justices in a retention election, a vote on whether judges keep their jobs.",
      "In 2015, the U.S. Supreme Court ruled in Obergefell (OH-ber-guh-fell) v. Hodges that every state must allow same-sex marriage."
    ],
    wait: ["Iowa allowed same-sex marriage six years before the whole country did."],
    q: [
      { std: "SS.9-12.US.51", t: "What happened in Iowa after the Varnum v. Brien ruling?", o: ["Voters removed three justices in a retention election", "The governor shut down the Iowa Supreme Court", "Congress moved the court to Washington, D.C.", "The ruling was ignored until 2020"] },
      { std: "SS.9-12.US.51", t: "What did the U.S. Supreme Court decide in Obergefell v. Hodges (2015)?", o: ["Every state must allow same-sex marriage", "Each state could decide for itself forever", "Only Iowa had to allow same-sex marriage", "Judges could no longer face retention votes"] }
    ]
  }
};

// Websites for research. "Easy read" = Simple English Wikipedia.
window.MUSEUM_LINKS = {
  warnings: [["1993 World Trade Center bombing (more detail)", "https://en.wikipedia.org/wiki/1993_World_Trade_Center_bombing"], ["1998 embassy bombings (more detail)", "https://en.wikipedia.org/wiki/1998_United_States_embassy_bombings"]],
  sept11: [["September 11 attacks (easy read)", "https://simple.wikipedia.org/wiki/September_11_attacks"], ["United Airlines Flight 93 (easy read)", "https://simple.wikipedia.org/wiki/United_Airlines_Flight_93"]],
  wars: [["War in Afghanistan (easy read)", "https://simple.wikipedia.org/wiki/War_in_Afghanistan_(2001%E2%80%932021)"], ["Iraq War (easy read)", "https://simple.wikipedia.org/wiki/Iraq_War"]],
  patriot: [["USA PATRIOT Act (easy read)", "https://simple.wikipedia.org/wiki/USA_PATRIOT_Act"], ["Bush's speech to Congress (more detail)", "https://en.wikipedia.org/wiki/Address_to_a_joint_session_of_Congress_and_the_American_people"]],
  katrina: [["Hurricane Katrina (easy read)", "https://simple.wikipedia.org/wiki/Hurricane_Katrina"]],
  flood: [["Iowa flood of 2008 (more detail)", "https://en.wikipedia.org/wiki/Iowa_flood_of_2008"]],
  recession: [["Great Recession (easy read)", "https://simple.wikipedia.org/wiki/Great_Recession"]],
  covid: [["COVID-19 pandemic (easy read)", "https://simple.wikipedia.org/wiki/COVID-19_pandemic"]],
  ada: [["Americans with Disabilities Act (easy read)", "https://simple.wikipedia.org/wiki/Americans_with_Disabilities_Act_of_1990"], ["Capitol Crawl (more detail)", "https://en.wikipedia.org/wiki/Capitol_Crawl"]],
  marriage: [["Varnum v. Brien (more detail)", "https://en.wikipedia.org/wiki/Varnum_v._Brien"], ["Obergefell v. Hodges (easy read)", "https://simple.wikipedia.org/wiki/Obergefell_v._Hodges"]]
};
