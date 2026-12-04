// Civil War to Modern America Museum (Civics Friday 5, Fynn 12-04).
// Same project as the World History Cold War Museum, but it covers EVERY Friday 5 topic:
// all 29 Iowa civics test questions on the Friday 5 slides (Q90–Q118). Facts match the slides and teacher notes.
// Rooms = the 5 parts of the Friday 5 slides. Every exhibit is a stop on the gallery passport.
// 12-04: trimmed to EXACTLY the 29 test questions (Fynn: 20 minutes or less).
// q: first option is the right one (choices get shuffled). tq = the civics test question number (★ = USCIS starred).
//    The student who builds an exhibit answers ALL of its questions as the research check,
//    and answers every OTHER exhibit's questions on the gallery walk, so every student sees all 29 test questions.
const IMG = "img/";
window.MUSEUM_DAYS = [
  { day: 1, name: "The Country Grows, Splits, and Frees", places: ["grows", "civilwar", "lincoln"] },
  { day: 2, name: "Who Counts as a Citizen?", places: ["amend", "women"] },
  { day: 3, name: "World Wars and the Great Depression", places: ["wwi", "depression", "wwii"] },
  { day: 4, name: "Cold War and Civil Rights", places: ["coldwar", "civilrights"] },
  { day: 5, name: "Gulf War to Sept. 11", places: ["sept11"] }
];
window.MUSEUM_PLACES = {
  grows: {
    name: "The Country Grows", day: 1, years: "1803–1848", icon: "🗺️",
    pitch: "One land deal doubled the country, and Iowa came with it.",
    photos: [
      { src: IMG + "louisiana.jpg", cap: "Map of the Louisiana Purchase (in red), bought from France in 1803" },
      { src: IMG + "meskwaki.jpg", cap: "Meskwaki men and boys in Iowa, 1800s. Native nations lived on this land first." },
      { src: IMG + "war1812.jpg", cap: "British ships attack Fort McHenry in Baltimore, 1814 (War of 1812)" },
      { src: IMG + "mexwar.jpg", cap: "The Battle of Chapultepec in Mexico, 1847 (Mexican-American War)" }
    ],
    facts: [
      "In 1803, President Jefferson bought the Louisiana Territory from France for about $15 million. It doubled the size of the United States.",
      "Iowa was part of the Louisiana Purchase. So were all or part of 14 other states.",
      "The land was not empty. Native nations already lived there, like the Ioway, Meskwaki, Sauk, Osage, and Sioux (Lakota).",
      "In the War of 1812, the U.S. fought Britain again. British troops burned the White House in 1814.",
      "In the Mexican-American War (1846–1848), the U.S. fought Mexico and took California and most of the Southwest."
    ],
    wait: [
      "The U.S. paid less than 3 cents an acre for the Louisiana Purchase.",
      "“The Star-Spangled Banner” was written about the attack on Fort McHenry in the War of 1812."
    ],
    q: [
      { std: "SS.9-12.Gov.3", tq: "Q90", t: "What territory did the United States buy from France in 1803?", o: ["The Louisiana Territory", "The Alaska Territory", "The Oregon Territory", "The Florida Territory"] },
      { std: "History", tq: "Q91", t: "Which of these is a war the United States fought in the 1800s?", o: ["The War of 1812", "The Revolutionary War", "World War I", "The Korean War"] }
    ]
  },
  civilwar: {
    name: "The Civil War", day: 1, years: "1861–1865", icon: "⚔️",
    pitch: "North vs. South. The deadliest war in U.S. history.",
    photos: [
      { src: IMG + "sumter.jpg", cap: "Confederate cannons fire on Fort Sumter, April 1861. The war begins." },
      { src: IMG + "gettysburg.jpg", cap: "Comic panel (1953): Pickett's Charge at the Battle of Gettysburg, 1863" },
      { src: IMG + "appomattox.jpg", cap: "Comic panel (1953): General Lee surrenders to General Grant at Appomattox, 1865" },
      { src: IMG + "medallion.jpg", cap: "An anti-slavery medallion from 1787: “Am I not a man and a brother?”" }
    ],
    facts: [
      "The Civil War was fought between the North (the Union) and the South (the Confederacy). The biggest cause was slavery.",
      "Southern states left the Union and formed the Confederacy. This is called secession (seh-SESH-un).",
      "The war started in April 1861, when Confederate cannons fired on Fort Sumter in South Carolina.",
      "At Gettysburg in 1863, the Union army beat Lee's army. It was the turning point of the war.",
      "In April 1865, General Lee surrendered to General Grant at Appomattox. The Union won, and slavery ended."
    ],
    wait: [
      "At least 620,000 soldiers died in the Civil War, more than in any other American war.",
      "About 76,000 Iowans fought for the Union."
    ],
    q: [
      { std: "History", tq: "Q92", t: "Name the U.S. war between the North and the South.", o: ["The Civil War", "The War of 1812", "The Revolutionary War", "The Mexican-American War"] },
      { std: "History", tq: "Q93", t: "Which of these is a Civil War event?", o: ["The Battle of Gettysburg", "The Boston Tea Party", "The Louisiana Purchase", "The bombing of Pearl Harbor"] },
      { std: "History", tq: "Q96", t: "Name the U.S. war that ended slavery.", o: ["The Civil War", "World War I", "The War of 1812", "The Spanish-American War"] }
    ]
  },
  lincoln: {
    name: "Lincoln and Freedom", day: 1, years: "1861–1865", icon: "🎩",
    pitch: "A president who kept the country together and set people free.",
    photos: [
      { src: IMG + "lincoln.jpg", cap: "Abraham Lincoln, 1863, in the middle of the Civil War" },
      { src: IMG + "emancip.jpg", cap: "Page 1 of the real Emancipation Proclamation, January 1, 1863 (National Archives)" },
      { src: IMG + "celebrate.jpg", cap: "A print from the 1860s celebrating the Emancipation Proclamation" }
    ],
    facts: [
      "Abraham Lincoln was the 16th president of the United States. He led the country during the Civil War.",
      "Lincoln saved (preserved) the Union. That means he kept the country from splitting into two.",
      "On January 1, 1863, Lincoln signed the Emancipation Proclamation. Emancipation means being set free. It freed the slaves in the Confederate states (the states fighting the U.S.).",
      "The Emancipation Proclamation also let Black men join the Union army. It turned the war into a fight for freedom.",
      "In the Gettysburg Address (1863), Lincoln said the war was to keep “government of the people, by the people, for the people.”"
    ],
    wait: [
      "The Gettysburg Address is only about 270 words. It took about 2 minutes to give.",
      "Lincoln visited Council Bluffs, Iowa, in 1859, the year before he was elected president."
    ],
    q: [
      { std: "SS.9-12.Gov.15", tq: "Q94★", t: "Abraham Lincoln is famous for many things. Name one.", o: ["He led the United States during the Civil War", "He was the first president of the United States", "He wrote the Declaration of Independence", "He was the general who won the Revolutionary War"] },
      { std: "SS.9-12.Gov.3", tq: "Q95", t: "What did the Emancipation Proclamation do?", o: ["Freed the slaves in the Confederate states", "Gave women the right to vote", "Ended the War of 1812 with Britain", "Bought the Louisiana Territory from France"] }
    ]
  },
  amend: {
    name: "13 · 14 · 15", day: 2, years: "1865–1870", icon: "📜",
    pitch: "Three amendments after the war: free, citizen, vote.",
    photos: [
      { src: IMG + "am14.jpg", cap: "The real 14th Amendment, 1868 (National Archives)" },
      { src: IMG + "am15.jpg", cap: "The real 15th Amendment, 1870 (National Archives)" },
      { src: IMG + "firstvote.jpg", cap: "“The First Vote,” Harper's Weekly, 1867: Black men vote for the first time" },
      { src: IMG + "clark.jpg", cap: "Alexander Clark of Muscatine, Iowa, who fought for Black Iowans' rights" }
    ],
    facts: [
      "After the Civil War, three amendments changed the Constitution. Memory code: 13 = free, 14 = citizen, 15 = vote.",
      "The 13th Amendment (1865) ended slavery in the whole country.",
      "The 14th Amendment (1868) says anyone born or naturalized in the U.S. is a citizen. Naturalized = became a citizen later in life.",
      "The 15th Amendment (1870) said a man can't be stopped from voting because of his race. This is when all men got the right to vote.",
      "Iowa voters let Black men vote in 1868, two years before the 15th Amendment. Alexander Clark of Muscatine helped lead that fight."
    ],
    wait: [
      "The 14th Amendment overturned the Dred Scott decision, which said Black Americans could not be citizens.",
      "Even after 1870, some states used poll taxes and tests to block Black voters for almost 100 more years."
    ],
    q: [
      { std: "SS.9-12.Gov.14", tq: "Q97", t: "What amendment says all persons born or naturalized in the United States are U.S. citizens?", o: ["The 14th Amendment", "The 1st Amendment", "The 19th Amendment", "The 2nd Amendment"] },
      { std: "SS.9-12.Gov.14", tq: "Q98", t: "When did all men get the right to vote?", o: ["1870, with the 15th Amendment", "1776, with the Declaration", "1920, with the 19th Amendment", "1803, with the Louisiana Purchase"] }
    ]
  },
  women: {
    name: "Votes for Women", day: 2, years: "1848–1920", icon: "🗳️",
    pitch: "A 72-year fight, and an Iowan helped finish it.",
    photos: [
      { src: IMG + "anthony.jpg", cap: "Susan B. Anthony, leader for women's rights" },
      { src: IMG + "stanton.jpg", cap: "Elizabeth Cady Stanton, leader for women's rights" },
      { src: IMG + "truth.jpg", cap: "Sojourner Truth, who spoke for the rights of women and Black Americans" },
      { src: IMG + "tubman.jpg", cap: "Harriet Tubman, who led enslaved people to freedom and backed women's voting" },
      { src: IMG + "parade.jpg", cap: "The 1913 women's suffrage march in Washington, D.C." },
      { src: IMG + "catt.jpg", cap: "Carrie Chapman Catt, who grew up in Iowa and led the fight for the 19th Amendment" },
      { src: IMG + "am19.jpg", cap: "The real 19th Amendment (National Archives)" }
    ],
    facts: [
      "In the 1800s, women could not vote. Leaders for women's rights included Susan B. Anthony, Elizabeth Cady Stanton, Sojourner Truth, and Harriet Tubman.",
      "In 1848, women's rights leaders met at Seneca Falls, New York, and said “all men and women are created equal.”",
      "Susan B. Anthony was arrested in 1872 for voting. She spent the rest of her life fighting for women's right to vote.",
      "Women won the right to vote in 1920, after World War I, with the 19th Amendment.",
      "Carrie Chapman Catt grew up near Charles City, Iowa, and went to Iowa State. She led the group that won the 19th Amendment."
    ],
    wait: [
      "Suffrage (SUFF-rij) means the right to vote.",
      "Susan B. Anthony was fined $100 for voting. She never paid it."
    ],
    q: [
      { std: "SS.9-12.Gov.15", tq: "Q99", t: "Name one leader for women's rights in the 1800s.", o: ["Susan B. Anthony", "Abraham Lincoln", "Woodrow Wilson", "Thomas Jefferson"] },
      { std: "SS.9-12.Gov.14", tq: "Q102", t: "When did all women get the right to vote?", o: ["1920, with the 19th Amendment", "1870, with the 15th Amendment", "1865, with the 13th Amendment", "1776, with the Declaration"] }
    ]
  },
  wwi: {
    name: "World War I", day: 3, years: "1914–1918", icon: "🪖",
    pitch: "The U.S. stayed out for three years. Then the ships started sinking.",
    photos: [
      { src: IMG + "wilson.jpg", cap: "President Woodrow Wilson speaks to Congress about Germany, 1917" },
      { src: IMG + "gas.jpg", cap: "British machine gunners in gas helmets at the Battle of the Somme, July 1916" },
      { src: IMG + "somme.jpg", cap: "British soldiers fire giant guns called howitzers, August 1916" }
    ],
    facts: [
      "World War I started in Europe in 1914. The United States stayed out at first.",
      "German submarines kept sinking ships carrying Americans, including civilian ships. Civilian = not in the military.",
      "In April 1917, President Wilson asked Congress to declare war on Germany, and Congress voted yes.",
      "The U.S. joined the Allied Powers: England, France, Italy, and Russia. They fought the Central Powers: Germany, Austria-Hungary, the Ottoman Empire, and Bulgaria.",
      "Memory trick: Germany is in the CENTER of Europe, so the Central Powers were Germany's team. The war ended in 1918."
    ],
    wait: [
      "Soldiers in World War I had to carry gas masks because both sides used poison gas.",
      "More than 100,000 Americans died in World War I."
    ],
    q: [
      { std: "History", tq: "Q100", t: "Name one war fought by the United States in the 1900s.", o: ["World War I", "The Civil War", "The War of 1812", "The Mexican-American War"] },
      { std: "History", tq: "Q101", t: "Why did the United States enter World War I?", o: ["Because Germany attacked U.S. (civilian) ships", "Because Japan attacked Pearl Harbor", "To stop the spread of communism", "To force Iraq's army out of Kuwait"] }
    ]
  },
  depression: {
    name: "The Great Depression", day: 3, years: "1929–1939", icon: "📉",
    pitch: "The stock market crashed, and the whole country lost its jobs.",
    photos: [
      { src: IMG + "bankrun.jpg", cap: "A crowd outside a bank in Michigan, 1933, trying to get their money out" },
      { src: IMG + "hoover.jpg", cap: "Herbert Hoover, president when the crash hit. Born in West Branch, Iowa." },
      { src: IMG + "fdr.jpg", cap: "Franklin D. Roosevelt (FDR), president during the Depression and World War II" }
    ],
    facts: [
      "The Great Depression was the longest economic recession in modern history. Recession = the economy shrinks, businesses close, and people lose their jobs.",
      "It started with the stock market crash of 1929 (the Great Crash). The stock market is where people buy and sell shares of companies.",
      "Herbert Hoover was president when the crash hit. He was born in West Branch, Iowa, the only president born in Iowa.",
      "Franklin Roosevelt (FDR) was president from 1933 to 1945, during the Depression AND World War II.",
      "FDR was elected four times. After he died, the 22nd Amendment limited presidents to two terms."
    ],
    wait: [
      "Hoover's birthplace and presidential library are in West Branch, about 45 minutes from Marion.",
      "At the worst point, about 1 out of every 4 workers in the U.S. had no job."
    ],
    q: [
      { std: "History", tq: "Q103", t: "What was the Great Depression?", o: ["The longest economic recession in modern history", "The longest war in U.S. history", "A drought that only hit Iowa farms", "The time Congress shut down the government"] },
      { std: "History", tq: "Q104", t: "When did the Great Depression start?", o: ["With the stock market crash of 1929", "With the bombing of Pearl Harbor in 1941", "At the end of the Civil War in 1865", "When World War I started in 1914"] },
      { std: "SS.9-12.Gov.15", tq: "Q105", t: "Who was president during the Great Depression and World War II?", o: ["Franklin Roosevelt", "Herbert Hoover", "Abraham Lincoln", "Woodrow Wilson"] }
    ]
  },
  wwii: {
    name: "World War II", day: 3, years: "1941–1945", icon: "⚓",
    pitch: "One morning in Hawaii pulled America into the biggest war ever.",
    photos: [
      { src: IMG + "arizona.jpg", cap: "The USS Arizona Memorial at Pearl Harbor, over the sunken battleship" },
      { src: IMG + "dday.jpg", cap: "U.S. soldiers wade ashore on D-Day, June 6, 1944" },
      { src: IMG + "ike.jpg", cap: "General Dwight Eisenhower talks with paratroopers the day before D-Day, June 5, 1944" },
      { src: IMG + "navajo.jpg", cap: "Navajo Code Talkers on Saipan, 1944 (U.S. Marine Corps)" },
      { src: IMG + "looselips.jpg", cap: "A home-front poster: “Loose lips might sink ships”" }
    ],
    facts: [
      "World War II started in Europe in 1939. Like World War I, the U.S. stayed out at first.",
      "On December 7, 1941, Japan attacked the U.S. Navy base at Pearl Harbor, Hawaii. The next day, Congress declared war.",
      "The U.S. joined the Allies (England, France, and Russia) against the Axis Powers: Germany, Italy, and Japan. Memory trick: G-I-J.",
      "Dwight Eisenhower was a general in World War II. He led the D-Day invasion in 1944 and later became the 34th president.",
      "Navajo Code Talkers used their language as a secret code. Eight Meskwaki soldiers from Tama County, Iowa, did the same."
    ],
    wait: [
      "1,177 sailors and Marines on the USS Arizona died at Pearl Harbor. More than 900 are still inside the ship.",
      "Eisenhower later signed the 1956 law that built the Interstate highways, like I-380."
    ],
    q: [
      { std: "History", tq: "Q106", t: "Why did the United States enter World War II?", o: ["Japan attacked Pearl Harbor", "Germany attacked U.S. ships in 1917", "To stop the spread of communism", "To force Iraq's army out of Kuwait"] },
      { std: "SS.9-12.Gov.15", tq: "Q107", t: "Dwight Eisenhower is famous for many things. Name one.", o: ["He was a general during World War II", "He freed the slaves in 1863", "He led the civil rights movement", "He bought the Louisiana Territory"] },
      { std: "History", tq: "Q117", t: "Name one American Indian tribe in the United States.", o: ["Navajo", "Aztec", "Inca", "Maya"] }
    ]
  },
  coldwar: {
    name: "The Cold War", day: 4, years: "1947–1991", icon: "🚀",
    pitch: "44 years of fear, spies, and a race to the Moon.",
    photos: [
      { src: IMG + "berlin.jpg", cap: "Crowds on top of the Berlin Wall in 1989, when the wall opened" },
      { src: IMG + "u2cuba.jpg", cap: "U.S. spy plane photo of Soviet missiles in Cuba, October 14, 1962" },
      { src: IMG + "moon.jpg", cap: "Astronaut Buzz Aldrin on the Moon, Apollo 11, 1969 (NASA)" }
    ],
    facts: [
      "The Cold War (1947–1991) was a 44-year rivalry (a long competition) between the United States and the Soviet Union (USSR, mostly Russia).",
      "The U.S. had two main worries: communism and nuclear war. Communism = the government owns businesses and land, and one party controls the country.",
      "It was “cold” because the two sides never fought each other directly. They built nuclear weapons, spied, and raced to space.",
      "The U.S. entered the Korean War (1950) and the Vietnam War (1960s) for the same reason: to stop the spread of communism.",
      "In 1969, Americans landed on the Moon. It's one of the most famous American innovations. Innovation = a new invention or idea, like the light bulb or the airplane."
    ],
    wait: [
      "In 1962, Soviet nuclear missiles in Cuba, 90 miles from Florida, brought the world close to nuclear war.",
      "The Soviet Union broke apart in 1991, and the Cold War ended."
    ],
    q: [
      { std: "History", tq: "Q108", t: "Who was the United States' main rival during the Cold War?", o: ["The Soviet Union", "Great Britain", "Mexico", "Japan"] },
      { std: "History", tq: "Q109", t: "During the Cold War, what was one main concern of the United States?", o: ["Communism", "Slavery", "The Great Depression", "Women's right to vote"] },
      { std: "History", tq: "Q110 + Q111", t: "Why did the U.S. enter the Korean War AND the Vietnam War?", o: ["To stop the spread of communism", "Because Japan attacked Pearl Harbor", "Because Germany attacked U.S. ships", "To force Iraq's army out of Kuwait"] },
      { std: "History", tq: "Q118", t: "Name one American innovation.", o: ["Landing on the Moon", "The pyramids", "The printing press", "Paper money"] }
    ]
  },
  civilrights: {
    name: "The Civil Rights Movement", day: 4, years: "1954–1968", icon: "✊",
    pitch: "Marches, boycotts, and a dream that changed the law.",
    photos: [
      { src: IMG + "mlk.jpg", cap: "Martin Luther King, Jr. at the March on Washington, August 28, 1963" },
      { src: IMG + "march.jpg", cap: "Civil rights leaders at the front of the 1963 March on Washington" },
      { src: IMG + "littlerock.jpg", cap: "U.S. soldiers escort the Little Rock Nine to Central High School, 1957" },
      { src: IMG + "polltax.jpg", cap: "A real 1966 poll tax receipt from Selma, Alabama. Some states charged people to vote." }
    ],
    facts: [
      "The civil rights movement fought to end racial discrimination. Racial discrimination = treating people unfairly because of their race.",
      "Activists used marches, boycotts, sit-ins, and court cases to push for change.",
      "Martin Luther King, Jr. fought for civil rights and worked for equality for all Americans.",
      "At the 1963 March on Washington, King said he dreamed his children would “not be judged by the color of their skin, but by the content of their character.”",
      "The movement pushed Congress to pass the Civil Rights Act (1964) and the Voting Rights Act (1965)."
    ],
    wait: [
      "About 250,000 people came to the March on Washington.",
      "In 1957, the president sent U.S. soldiers to protect nine Black students so they could go to school in Little Rock, Arkansas."
    ],
    q: [
      { std: "SS.9-12.Gov.11", tq: "Q112", t: "What did the civil rights movement do?", o: ["Fought to end racial discrimination", "Fought to end the Cold War", "Fought for the U.S. to leave World War II", "Fought to buy land from France"] },
      { std: "SS.9-12.Gov.15", tq: "Q113★", t: "Martin Luther King, Jr. is famous for many things. Name one.", o: ["He fought for civil rights", "He was a general in World War II", "He was president during the Depression", "He freed the slaves in 1863"] }
    ]
  },
  sept11: {
    name: "Gulf War to Sept. 11", day: 5, years: "1991–today", icon: "🕯️",
    pitch: "One war over Kuwait, one morning that changed everything.",
    photos: [
      { src: IMG + "memorial911.jpg", cap: "The North Pool of the National September 11 Memorial in New York City" },
      { src: "https://upload.wikimedia.org/wikipedia/commons/9/9f/US_Special_Forces_on_horseback%2C_Afghanistan%2C_2001.jpg", cap: "U.S. Special Forces on horseback in Afghanistan, 2001, weeks after 9/11" },
      { src: IMG + "arlington.jpg", cap: "Flags on graves at Arlington National Cemetery, where many who served are buried" }
    ],
    facts: [
      "In 1990, Iraq's army invaded the small country of Kuwait. In 1991, the U.S. entered the Persian Gulf War to force the Iraqi military out of Kuwait.",
      "On September 11, 2001, terrorists attacked the United States. They took over four passenger planes.",
      "Two planes crashed into the World Trade Center in New York City. One crashed into the Pentagon in Virginia. On the fourth, Flight 93, passengers fought back, and it crashed in a field in Pennsylvania.",
      "Nearly 3,000 people were killed. The attackers were a small terrorist group called al-Qaeda. They do not stand for any religion, country, or people. Terrorism = using violence against ordinary people to scare a country.",
      "After 9/11, the U.S. fought the (Global) War on Terror, the War in Afghanistan, and the War in Iraq."
    ],
    wait: [
      "The Persian Gulf War (1991) and the War in Iraq (2003) are two different wars.",
      "The names of the people who died on 9/11 are carved around the edge of the memorial pools."
    ],
    q: [
      { std: "History", tq: "Q114", t: "Why did the United States enter the Persian Gulf War?", o: ["To force the Iraqi military from Kuwait", "To stop the spread of communism", "Because Japan attacked Pearl Harbor", "Because Germany attacked U.S. ships"] },
      { std: "History", tq: "Q115★", t: "What major event happened on September 11, 2001, in the United States?", o: ["Terrorists attacked the United States", "Japan attacked Pearl Harbor", "The stock market crashed", "Americans landed on the Moon"] },
      { std: "History", tq: "Q116", t: "Name one U.S. military conflict after the September 11, 2001, attacks.", o: ["The War in Afghanistan", "The Vietnam War", "The Korean War", "The Persian Gulf War"] }
    ]
  }
};

// Websites for research. "Easy read" = Simple English Wikipedia.
window.MUSEUM_LINKS = {
  grows: [["Louisiana Purchase (easy read)", "https://simple.wikipedia.org/wiki/Louisiana_Purchase"], ["War of 1812 (easy read)", "https://simple.wikipedia.org/wiki/War_of_1812"]],
  civilwar: [["American Civil War (easy read)", "https://simple.wikipedia.org/wiki/American_Civil_War"], ["Battle of Gettysburg (easy read)", "https://simple.wikipedia.org/wiki/Battle_of_Gettysburg"]],
  lincoln: [["Abraham Lincoln (easy read)", "https://simple.wikipedia.org/wiki/Abraham_Lincoln"], ["Emancipation Proclamation (easy read)", "https://simple.wikipedia.org/wiki/Emancipation_Proclamation"]],
  amend: [["Fourteenth Amendment (easy read)", "https://simple.wikipedia.org/wiki/Fourteenth_Amendment_to_the_United_States_Constitution"], ["Fifteenth Amendment (more detail)", "https://en.wikipedia.org/wiki/Fifteenth_Amendment_to_the_United_States_Constitution"]],
  women: [["Susan B. Anthony (easy read)", "https://simple.wikipedia.org/wiki/Susan_B._Anthony"], ["Carrie Chapman Catt (more detail)", "https://en.wikipedia.org/wiki/Carrie_Chapman_Catt"]],
  wwi: [["World War I (easy read)", "https://simple.wikipedia.org/wiki/World_War_I"], ["Sinking of the Lusitania (easy read)", "https://simple.wikipedia.org/wiki/RMS_Lusitania"]],
  depression: [["Great Depression (easy read)", "https://simple.wikipedia.org/wiki/Great_Depression"], ["Franklin D. Roosevelt (easy read)", "https://simple.wikipedia.org/wiki/Franklin_D._Roosevelt"]],
  wwii: [["Attack on Pearl Harbor (easy read)", "https://simple.wikipedia.org/wiki/Attack_on_Pearl_Harbor"], ["Code talker (more detail)", "https://en.wikipedia.org/wiki/Code_talker"]],
  coldwar: [["Cold War (easy read)", "https://simple.wikipedia.org/wiki/Cold_War"], ["Apollo 11 (easy read)", "https://simple.wikipedia.org/wiki/Apollo_11"]],
  civilrights: [["Civil rights movement (easy read)", "https://simple.wikipedia.org/wiki/African-American_civil_rights_movement"], ["Martin Luther King Jr. (easy read)", "https://simple.wikipedia.org/wiki/Martin_Luther_King_Jr."]],
  sept11: [["September 11 attacks (easy read)", "https://simple.wikipedia.org/wiki/September_11_attacks"], ["Gulf War (easy read)", "https://simple.wikipedia.org/wiki/Gulf_War"]]
};
