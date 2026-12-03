// Cold War Museum (World History Unit 2 Day 5) — the 10 places students can build an exhibit on.
// Facts match the Unit 2 slides (Days 1–5). Photos are the same archive images used on those slides.
// q: the 3 gallery questions for this place. First option is the right one (choices get shuffled).
//    The first 2 are also the research checks for the student who picks this place.
const W = "https://upload.wikimedia.org/wikipedia/commons/";
window.MUSEUM_DAYS = [
  { day: 1, name: "Allies to Rivals", places: ["berlin"] },
  { day: 2, name: "Control", places: ["ussr", "china"] },
  { day: 3, name: "Hot Spots", places: ["korea", "cuba"] },
  { day: 4, name: "Empire's End", places: ["india"] },
  { day: 5, name: "Africa", places: ["ghana", "kenya", "algeria", "congo"] }
];
window.MUSEUM_PLACES = {
  berlin: {
    name: "Berlin", day: 1, years: "1945–1949", icon: "✈️",
    pitch: "A city trapped behind the Iron Curtain, kept alive by airplanes.",
    photos: [
      { src: W + "1/12/The_Berlin_Airlift_1948_-_1949_HU98420.jpg", cap: "A British cargo plane of the Berlin Airlift, 1948–49" },
      { src: W + "thumb/6/6f/Map-Germany-1945.svg/1280px-Map-Germany-1945.svg.png", cap: "Map of Germany's four occupation zones after WWII" },
      { src: W + "thumb/2/2a/Iron_Curtain_map.svg/1280px-Iron_Curtain_map.svg.png", cap: "Map of Europe split by the Iron Curtain" },
      { src: "https://commons.wikimedia.org/wiki/Special:FilePath/C-54landingattemplehof.jpg", cap: "Berliners watch a U.S. C-54 land at Tempelhof Airport, 1948" },
      { src: W + "b/b3/Marshall_Plan_poster.JPG", cap: "Marshall Plan poster, 1950" }
    ],
    facts: [
      "After WWII, the winners split Germany into four zones: U.S., British, French, and Soviet. Berlin sat deep inside the Soviet zone, and it was split four ways too.",
      "In 1946, Churchill warned that an “Iron Curtain” had come down across Europe, cutting the Soviet-run East off from the West.",
      "In June 1948, Stalin blocked every road, rail line, and canal into West Berlin to force the West out.",
      "The U.S. and Britain flew in food and coal instead. For about 11 months, planes landed day and night with over 2 million tons of supplies.",
      "Stalin gave up in May 1949. That year Germany split into two countries: West Germany (U.S. side) and East Germany (Soviet side)."
    ],
    wait: [
      "Pilot Gail Halvorsen dropped candy to Berlin kids from tiny parachutes. They called him the “Candy Bomber.”",
      "At the airlift's peak, a plane landed in Berlin about once every minute."
    ],
    q: [
      { std: "SS.9-12.WH.34", t: "Why was Berlin a problem after WWII?", o: ["It sat deep inside the Soviet zone but was split four ways", "It was the only German city the Soviets never entered", "It sat right on the border between France and Britain", "It was handed to the United Nations to run alone"] },
      { std: "SS.9-12.WH.37", t: "How did the U.S. and Britain answer Stalin's blockade?", o: ["They flew food and coal into the city for about 11 months", "They sent tanks to smash through the blocked roads", "They paid Stalin to open the roads and rail lines", "They moved every West Berliner out to West Germany"] },
      { std: "SS.9-12.WH.34", t: "What changed in 1949, after the blockade ended?", o: ["Germany split into West Germany and East Germany", "Germany became one united country again that year", "Berlin was given to France as a reward for the war", "The Soviet Union joined the Western side's alliance"] }
    ]
  },
  ussr: {
    name: "The Soviet Union", day: 2, years: "1945–1953", icon: "🕵️",
    pitch: "One party, secret police, and prison camps. Control by fear.",
    photos: [
      { src: W + "thumb/c/c9/Gulag_Location_Map.svg/1280px-Gulag_Location_Map.svg.png", cap: "Map of Gulag labor camp locations across the USSR" },
      { src: W + "thumb/f/f9/Russian_samizdat_and_photo_negatives_of_unofficial_literature_in_the_USSR.jpg/1280px-Russian_samizdat_and_photo_negatives_of_unofficial_literature_in_the_USSR.jpg", cap: "Soviet samizdat: banned writing copied by hand and typewriter" },
      { src: W + "thumb/4/40/Cold_War_WorldMap_1962.png/1280px-Cold_War_WorldMap_1962.png", cap: "Map of the Cold War world: U.S. side, Soviet side, and others" },
      { src: W + "thumb/e/e3/Lubyanka_Building.jpg/960px-Lubyanka_Building.jpg", cap: "The Lubyanka in Moscow, headquarters of the Soviet secret police" }
    ],
    facts: [
      "The Soviet Union had one party, the Communist Party. Voters got one approved list of candidates, so there was no real choice.",
      "Stalin's secret police arrested people at night, sometimes just for telling a joke about him. Neighbors were pushed to report on each other.",
      "Millions of people were sent to the Gulag, a system of prison labor camps across the USSR. Many camps were in freezing Siberia.",
      "The government controlled newspapers, radio, books, and schools. This is censorship. Posters and films praised Stalin all the time. That's propaganda.",
      "Later, people secretly copied banned writing by hand or typewriter and passed it to friends. This was called samizdat (“self-published”)."
    ],
    wait: [
      "Photos were edited to erase people Stalin turned against, as if they had never existed.",
      "Telling a joke about Stalin could get you years in a labor camp."
    ],
    q: [
      { std: "SS.9-12.WH.35", t: "What made Soviet elections not a real choice?", o: ["Voters got one approved list from one party", "Only soldiers in the army were allowed to vote", "Votes were counted by judges in other countries", "Elections were held only once every fifty years"] },
      { std: "SS.9-12.WH.35", t: "What was the Gulag?", o: ["A system of prison labor camps across the USSR", "The Soviet army's main training base in Moscow", "A newspaper that printed Stalin's speeches daily", "A school where secret police officers were trained"] },
      { std: "SS.9-12.WH.35", t: "How did the Soviet government control what people knew?", o: ["It controlled newspapers, radio, books, and schools", "It let each town choose and print its own news", "It allowed only news from Western countries", "It let any newspaper print whatever it wanted"] }
    ]
  },
  china: {
    name: "Mao's China", day: 2, years: "1949–1976", icon: "🚩",
    pitch: "One leader tried to remake a whole country. Millions paid for it.",
    photos: [
      { src: W + "b/bc/Backyard_furnace2.jpg", cap: "Chinese villagers at backyard steel furnaces, 1958" },
      { src: W + "1/1c/Red_Guards_in_Tian%27anmen_Square.jpg", cap: "Red Guards wait to see Mao in Tiananmen Square, Beijing, 1966" },
      { src: W + "thumb/d/db/LittleRedBook_English.jpg/1280px-LittleRedBook_English.jpg", cap: "English edition of Quotations from Chairman Mao (Little Red Book)" },
      { src: W + "d/df/PLA_entering_Xi%27an.jpg", cap: "Communist army enters the city of Xi'an, China, May 1949" },
      { src: W + "a/a7/Chairman_Mao_Swims_in_the_Yangtze.jpg", cap: "Official photo of Mao swimming in the Yangtze, July 1966" }
    ],
    facts: [
      "In 1949, Mao Zedong's (MOW dzuh-DONG) Communists won China's civil war. The losing side fled to the island of Taiwan.",
      "Mao took land from landlords and gave it to poor farmers. Many landlords were beaten or killed at public meetings.",
      "In 1958, the Great Leap Forward pushed villages to make steel in backyard furnaces and farm in huge groups. Crops failed.",
      "The famine (when people starve because there isn't enough food) killed tens of millions of people. It was one of the deadliest in history.",
      "In 1966, Mao started the Cultural Revolution. Teenage Red Guards attacked teachers, parents, and anyone called an “enemy.”"
    ],
    wait: [
      "More than a billion copies of Mao's “Little Red Book” of sayings were printed.",
      "At age 72, Mao swam in the Yangtze River. State news claimed he swam about 9 miles in about an hour."
    ],
    q: [
      { std: "SS.9-12.WH.35", t: "What happened in China in 1949?", o: ["Mao's Communists won China's civil war", "Japan took over all of China once again", "China became a colony ruled by Britain", "China held its very first free election"] },
      { std: "SS.9-12.WH.35", t: "What did the Great Leap Forward lead to?", o: ["A famine that killed tens of millions of people", "The biggest harvest China had ever grown", "A short war between China and the United States", "China joining the Western alliance in 1958"] },
      { std: "SS.9-12.WH.35", t: "Who were the Red Guards?", o: ["Teens who attacked people Mao called enemies", "Soldiers whose only job was guarding Mao's home", "Doctors sent to villages to stop the famine", "Spies the Soviet Union sent to watch Mao"] }
    ]
  },
  korea: {
    name: "Korea", day: 3, years: "1950–1953", icon: "🪖",
    pitch: "The Cold War's first hot war, and it never officially ended.",
    photos: [
      { src: W + "thumb/2/28/Lopez_scaling_seawall.jpg/960px-Lopez_scaling_seawall.jpg", cap: "U.S. Marines climb the seawall at Inchon, September 15, 1950" },
      { src: W + "thumb/b/bd/Korea_DMZ.svg/1280px-Korea_DMZ.svg.png", cap: "Map of the Korean DMZ that still splits North and South" },
      { src: W + "0/0f/Korean_Peninsula_at_Night_20240124_annotated.jpg", cap: "NASA photo of North and South Korea at night from space, 2024" },
      { src: W + "thumb/7/7b/Chosin.jpg/960px-Chosin.jpg", cap: "U.S. Marines fight their way out of the Chosin Reservoir, December 1950" },
      { src: W + "6/6f/President_Truman_and_General_MacArthur_at_Wake_Island.jpg", cap: "Truman and MacArthur meet at Wake Island, October 1950" }
    ],
    facts: [
      "After WWII, Korea was split at the 38th parallel: a Soviet-backed North and a U.S.-backed South.",
      "In June 1950, North Korea invaded the South and pushed almost all the way to the bottom tip, near Pusan.",
      "UN forces, led by the U.S., struck back with a surprise landing at Inchon and pushed north toward China's border.",
      "China then sent hundreds of thousands of troops and drove the UN forces back south.",
      "Fighting stopped in 1953, near where it started. No peace treaty was ever signed, and the DMZ still splits Korea today."
    ],
    wait: [
      "From space at night, South Korea glows with lights while North Korea is almost completely dark.",
      "The Korean War never officially ended. The two sides only agreed to stop shooting."
    ],
    q: [
      { std: "SS.9-12.WH.34", t: "How was Korea split after WWII?", o: ["At the 38th parallel, into North and South", "Along a river, into East and West Korea", "Into four zones, the same way as Germany", "By the UN, into three separate countries"] },
      { std: "SS.9-12.WH.37", t: "Why did China send troops into the Korean War?", o: ["UN forces were pushing north toward China's border", "North Korea had attacked China earlier that year", "The UN asked China to fight on its side", "The U.S. had already invaded China's capital"] },
      { std: "SS.9-12.WH.34", t: "How did the Korean War end?", o: ["Fighting stopped in 1953, but no peace treaty was signed", "North Korea took over the whole South in 1953", "The UN joined the two halves into one country", "South Korea became part of China after the war"] }
    ]
  },
  cuba: {
    name: "Cuba", day: 3, years: "1959–1962", icon: "🚀",
    pitch: "13 days when the world almost went nuclear, 90 miles from Florida.",
    photos: [
      { src: W + "d/db/Fidel_Castro%27s_entry_into_Havana%2C_1959.jpg", cap: "Fidel Castro rides into Havana, January 8, 1959" },
      { src: W + "7/7f/Kubkrise1962MRBMSite1.jpg", cap: "U-2 spy plane photo of a Soviet missile site in Cuba, Oct. 14, 1962" },
      { src: W + "thumb/b/b6/P-2H_Neptune_over_Soviet_ship_Oct_1962.jpg/1280px-P-2H_Neptune_over_Soviet_ship_Oct_1962.jpg", cap: "U.S. Navy plane flies over a Soviet ship during the 1962 quarantine" },
      { src: W + "9/96/Soviet_b-59_submarine.jpg", cap: "U.S. Navy photo of Soviet submarine B-59 near Cuba, October 1962" }
    ],
    facts: [
      "In 1959, Fidel Castro's rebels took over Cuba, just 90 miles from Florida. Castro soon turned to the Soviet Union for help.",
      "In 1961, the CIA sent Cuban exiles to invade at the Bay of Pigs. They were defeated in about three days.",
      "In October 1962, a U.S. spy plane photographed Soviet nuclear missile sites being built in Cuba.",
      "President Kennedy set up a navy “quarantine” (a blockade) around Cuba. For 13 days, the world came close to nuclear war.",
      "Soviet leader Khrushchev agreed to remove the missiles if the U.S. promised not to invade Cuba. Secretly, the U.S. also removed its missiles from Turkey."
    ],
    wait: [
      "On a Soviet submarine near Cuba, officer Vasili Arkhipov refused to agree to fire a nuclear torpedo.",
      "The U-2 photos that found the missiles were taken from about 13 miles up."
    ],
    q: [
      { std: "SS.9-12.WH.37", t: "Why did Cuba matter so much to both superpowers?", o: ["It was a Soviet ally just 90 miles from Florida", "It had the biggest oil supply in the world", "It was where the United Nations met each year", "It was a British colony until the year 1962"] },
      { std: "SS.9-12.WH.37", t: "What did Kennedy do when he learned about the missiles?", o: ["He set up a navy quarantine around Cuba", "He ordered air strikes on Moscow right away", "He asked the UN to take over Cuba", "He ignored the spy photos for a year"] },
      { std: "SS.9-12.WH.37", t: "How did the Cuban Missile Crisis end?", o: ["Missiles left Cuba, and the U.S. promised not to invade", "Cuba voted to join the United States as a state", "The Soviets won a short war against the U.S. Navy", "Castro was removed from power by his own army"] }
    ]
  },
  india: {
    name: "India", day: 4, years: "1919–1947", icon: "🧂",
    pitch: "A handful of salt helped beat an empire. Then freedom came with a split.",
    photos: [
      { src: W + "thumb/7/7c/Marche_sel.jpg/1280px-Marche_sel.jpg", cap: "Gandhi leads the Salt March, March 1930" },
      { src: W + "thumb/3/3b/Partition_of_India_1947_en.svg/1280px-Partition_of_India_1947_en.svg.png", cap: "Map of the Partition of India, 1947" },
      { src: W + "9/94/Partition_of_Punjab%2C_India_1947.jpg", cap: "Overcrowded refugee train during Partition, Punjab, 1947" },
      { src: W + "9/9c/People_throng_North_Block_and_South_Block_on_15_August_1947.jpg", cap: "Crowds in New Delhi on Independence Day, August 15, 1947" },
      { src: W + "thumb/1/1c/Gandhi_at_Dandi_5_April_1930.jpg/1280px-Gandhi_at_Dandi_5_April_1930.jpg", cap: "Gandhi picks up salt at Dandi, ending the Salt March, April 5, 1930" }
    ],
    facts: [
      "In 1919, British soldiers fired on an unarmed crowd at Amritsar (um-RIT-sur). Hundreds died, and millions of Indians turned against British rule.",
      "In 1930, Gandhi walked about 240 miles to the sea to make salt, breaking a British law. This was civil disobedience: breaking an unfair law peacefully.",
      "WWII left Britain broke. Over 2.5 million Indians had served in its army, and they wanted their own freedom.",
      "India became free in August 1947, but British India was split into mostly Hindu India and mostly Muslim Pakistan. This was the Partition.",
      "About 14 to 15 million people fled their homes during Partition. Violence between religious groups killed hundreds of thousands or more."
    ],
    wait: [
      "The new India–Pakistan border was kept secret until two days after Independence Day.",
      "The man who drew the border had never been to India before, and he had about five weeks to do it."
    ],
    q: [
      { std: "SS.9-12.WH.36", t: "What is civil disobedience?", o: ["Breaking an unfair law peacefully", "Fighting a war for independence", "Moving away to another country", "Voting a leader out of office"] },
      { std: "SS.9-12.WH.36", t: "How did WWII help India win its freedom?", o: ["It left Britain broke, and Indian soldiers wanted freedom", "It made India join the Soviet side against Britain", "It made Gandhi switch to armed fighting", "It gave India's army control of the British Navy"] },
      { std: "SS.9-12.WH.34", t: "What happened when India became free in 1947?", o: ["It was split into India and Pakistan", "It joined the British Empire once again", "It became part of the Soviet Union", "It joined with China into one nation"] }
    ]
  },
  ghana: {
    name: "Ghana", day: 5, years: "1948–1960", icon: "⭐",
    pitch: "A leader won an election from a prison cell, and Africa followed.",
    photos: [
      { src: W + "3/3b/Black_Star_Square_and_Independence_Arch%2C_Accra%2C_Ghana.jpg", cap: "Independence Arch and Black Star Square, Accra, Ghana" },
      { src: W + "8/8c/Ghana%27s_Independence_message.png", cap: "Britain's royal message to Ghana on independence, 1957" },
      { src: W + "thumb/b/b3/Africa_independence_dates.svg/1280px-Africa_independence_dates.svg.png", cap: "Map of African countries colored by year of independence" },
      { src: W + "thumb/8/8a/School_Students_Marching_on_Independence_Day.jpg/1280px-School_Students_Marching_on_Independence_Day.jpg", cap: "Ghanaian students march on Independence Day, March 6, 2024" }
    ],
    facts: [
      "Ghana was once the British colony called the Gold Coast. Kwame Nkrumah (KWAH-mee en-KROO-muh) led strikes (refusing to work) and boycotts (refusing to buy British goods) against British rule.",
      "Britain jailed Nkrumah. But in 1951, while he was still in prison, his party won 34 of 38 elected seats. Britain let him out to lead the government.",
      "On March 6, 1957, the colony became the free country of Ghana, one of the first African colonies to win independence.",
      "Ghana showed that a colony could win freedom mostly through protest and elections instead of war.",
      "Ghana set off a wave. In 1960 alone, 17 African countries became independent. People called it the Year of Africa."
    ],
    wait: [
      "At midnight on Independence Day, Nkrumah told the crowd that Ghana was “free forever.”",
      "Ghana named itself after an old West African empire that was hundreds of miles away from it."
    ],
    q: [
      { std: "SS.9-12.WH.36", t: "What was Ghana called when Britain ruled it?", o: ["The Gold Coast", "The Ivory Coast", "The Congo", "Rhodesia"] },
      { std: "SS.9-12.WH.36", t: "What happened while Nkrumah was in prison?", o: ["His party won 34 of 38 elected seats", "Britain made him a British lord", "Ghana went to war with Nigeria", "His party was banned forever"] },
      { std: "SS.9-12.WH.34", t: "What happened in Africa after Ghana won its freedom?", o: ["A wave: 17 African countries became free in 1960", "Europe took back most African colonies by force", "Ghana joined the Soviet Union as a new member", "No other colony became free until the 1990s"] }
    ]
  },
  kenya: {
    name: "Kenya", day: 5, years: "1952–1963", icon: "⛓️",
    pitch: "A revolt over land, and prison camps Britain kept secret for 50 years.",
    photos: [
      { src: W + "1/18/Patrol_Kenya.jpg", cap: "A British Army patrol during the Mau Mau revolt, Kenya, 1950s" },
      { src: W + "thumb/c/c5/Mau_Mau_safe_conduct_pass.jpg/1280px-Mau_Mau_safe_conduct_pass.jpg", cap: "British leaflet offering Mau Mau fighters safe surrender, 1950s" },
      { src: W + "thumb/b/b3/Africa_independence_dates.svg/1280px-Africa_independence_dates.svg.png", cap: "Map of African countries colored by year of independence" },
      { src: W + "thumb/a/a9/Colonization_1945.png/1280px-Colonization_1945.png", cap: "World map of colonial empires in 1945" }
    ],
    facts: [
      "In Kenya, white settlers had taken much of the best farmland. Many Kenyans were pushed onto poor land or worked for low pay.",
      "A rebel movement called the Mau Mau (MOW MOW) fought British rule. In 1952, Britain sent in troops and took emergency powers.",
      "Britain held tens of thousands of Kenyans in detention camps (prison camps, often with no trial), where many were abused.",
      "Kenya won independence in 1963. Jomo Kenyatta, a man the British had jailed, became its leader.",
      "In 2013, Britain paid £19.9 million to 5,228 Kenyans who survived the camps."
    ],
    wait: [
      "British files about the camps were hidden for decades. They only came out in 2011.",
      "The man Britain jailed as a rebel leader, Jomo Kenyatta, became Kenya's first leader."
    ],
    q: [
      { std: "SS.9-12.WH.37", t: "Who became Kenya's leader when it won freedom in 1963?", o: ["Jomo Kenyatta, a man Britain had jailed", "A British general who ran the camps", "Kwame Nkrumah, the leader of Ghana", "A settler who owned the most land"] },
      { std: "SS.9-12.WH.37", t: "How did Britain respond to the Mau Mau revolt?", o: ["It held tens of thousands in detention camps", "It gave Kenya its freedom the very next week", "It asked the Soviet Union to help calm Kenya", "It made every Kenyan a voter in Britain"] },
      { std: "SS.9-12.WH.36", t: "What did Britain do in 2013?", o: ["Paid £19.9 million to camp survivors", "Took Kenya back as a British colony", "Put the old Mau Mau leaders on trial", "Built a brand-new army base in Kenya"] }
    ]
  },
  algeria: {
    name: "Algeria", day: 5, years: "1954–1962", icon: "🔥",
    pitch: "France said Algeria was France. It took eight years of war to say no.",
    photos: [
      { src: W + "thumb/0/08/Harkis_in_Ghazaouet%2C_Algeria_%28circa_1960%29.jpg/1280px-Harkis_in_Ghazaouet%2C_Algeria_%28circa_1960%29.jpg", cap: "Harkis, Algerians who fought for France, in Algeria, about 1960" },
      { src: W + "thumb/a/a9/Colonization_1945.png/1280px-Colonization_1945.png", cap: "World map of colonial empires in 1945" },
      { src: W + "thumb/b/b3/Africa_independence_dates.svg/1280px-Africa_independence_dates.svg.png", cap: "Map of African countries colored by year of independence" }
    ],
    facts: [
      "France had ruled Algeria since 1830. About a million European settlers lived there, and France called Algeria part of France itself.",
      "In 1954, the FLN (National Liberation Front) started a war for independence.",
      "The war was brutal. Both sides killed regular people, not just soldiers, and the French army used torture.",
      "Algeria won independence in July 1962, after about eight years of war.",
      "Estimates of Algerian deaths range from about 300,000 to 1.5 million. Almost all of the European settlers left."
    ],
    wait: [
      "The war split France so badly that its government collapsed in 1958, and WWII hero Charles de Gaulle came back to lead.",
      "Many Algerians who had fought for France, called harkis (HAR-keez), were left behind, and many were killed after the war."
    ],
    q: [
      { std: "SS.9-12.WH.36", t: "Why did France fight so hard to keep Algeria?", o: ["It had ruled since 1830 and had a million settlers", "Algeria had the most oil of any African colony", "The Soviet Union had asked France to keep it", "Algerians had voted to stay part of France"] },
      { std: "SS.9-12.WH.37", t: "Which group started Algeria's war for independence in 1954?", o: ["The FLN (National Liberation Front)", "The Mau Mau rebels from Kenya", "Mao's Red Guards from China", "The French army in Algeria"] },
      { std: "SS.9-12.WH.36", t: "What made the Algerian War so brutal?", o: ["Both sides killed regular people; France used torture", "Soviet troops fought on the FLN's side", "It was fought mostly by soldiers from Britain", "It was fought only between armies, far from towns"] }
    ]
  },
  congo: {
    name: "The Congo", day: 5, years: "1960–1997", icon: "💎",
    pitch: "Free on June 30, 1960. Within seven months, its leader was dead.",
    photos: [
      { src: W + "7/7b/Patrice_Lumumba%2C_1960.jpg", cap: "Patrice Lumumba, 1960" },
      { src: W + "thumb/4/45/Map_Congo_crisis_1961-en.svg/1280px-Map_Congo_crisis_1961-en.svg.png", cap: "Map of the Congo in 1961, with breakaway Katanga in the south" },
      { src: W + "c/c2/Mobutu_Nixon_1973_crop.jpg", cap: "President Nixon meets Mobutu in the Oval Office, 1973" },
      { src: W + "thumb/3/39/DR_Congo_December_1965.svg/1280px-DR_Congo_December_1965.svg.png", cap: "Map of the Congo in December 1965, just after Mobutu took power" }
    ],
    facts: [
      "Belgium ruled the Congo harshly and trained very few Congolese leaders. The Congo became free on June 30, 1960.",
      "Patrice Lumumba (pah-TREES loo-MOOM-buh) became prime minister. Within weeks, the mining region of Katanga broke away with Belgian help.",
      "When the UN would not help him take Katanga back, Lumumba asked the Soviet Union for help.",
      "U.S. leaders feared a Soviet ally in Africa, and the CIA plotted against him. In January 1961, Lumumba was killed.",
      "Army leader Joseph Mobutu took full control in 1965 and ruled as a dictator for 32 years. The U.S. backed him because he was strongly anti-communist."
    ],
    wait: [
      "In 2022, Belgium returned Lumumba's tooth, the only part of his body left, to his family and apologized.",
      "Much of the uranium for the first atomic bombs came from a mine in the Congo."
    ],
    q: [
      { std: "SS.9-12.WH.37", t: "Why did Lumumba ask the Soviet Union for help?", o: ["The UN would not help him take Katanga back", "He wanted the Congo to join the Warsaw Pact", "Belgium told him to call the Soviets first", "The U.S. had already invaded the Congo"] },
      { std: "SS.9-12.WH.37", t: "Why did U.S. leaders turn against Lumumba?", o: ["They feared the Congo would become a Soviet ally", "He tried to send the Congo's army into Belgium", "He joined the Western alliance without asking", "He refused to let anyone in the Congo vote"] },
      { std: "SS.9-12.WH.37", t: "Why did the U.S. back Mobutu for 32 years?", o: ["He was strongly anti-communist", "He held free elections every year", "He gave the Congo back to Belgium", "He was Lumumba's closest friend"] }
    ]
  }
};

// Africa: what's on the Unit 2 test (Ghana Q2/Q12, Kenya Q9, Explain-It choices Ghana/Kenya/Algeria, vocab "decolonization").
window.MUSEUM_AFRICA = {
  cards: [
    { h: "Decolonization", t: "Colonies becoming free countries. After WWII, Europe was broke and worn out, and colonized people demanded freedom. Most of Africa was free by the mid-1960s." },
    { h: "Ghana, 1957", t: "Kwame Nkrumah (KWAH-mee en-KROO-muh) led strikes and boycotts in the British colony called the Gold Coast. Britain jailed him, but his party won the 1951 vote while he was in jail. In 1957 the colony became the free country of Ghana." },
    { h: "1960: The Year of Africa", t: "Ghana set off a wave. In 1960 alone, 17 African countries became free. Freedom came fast, in a big wave." },
    { h: "Kenya: the Mau Mau", t: "White settlers had taken much of Kenya's best land. The Mau Mau rebels fought British rule in the 1950s. Britain held tens of thousands of Kenyans in prison camps. Kenya became free in 1963." },
    { h: "Algeria: eight years of war", t: "France had ruled Algeria since 1830, and about a million European settlers lived there. The FLN fought a brutal war for independence from 1954. Algeria won in 1962." }
  ],
  q: [
    { std: "SS.9-12.WH.34", t: "What is decolonization?", o: ["Colonies becoming free countries", "Empires taking over new colonies", "Countries joining the Warsaw Pact", "Cities rebuilding after a war"] },
    { std: "SS.9-12.WH.37", t: "How did Kwame Nkrumah push for Ghana's freedom?", o: ["He led strikes and boycotts and won elections", "He led an eight-year war against France", "He asked the Soviet army to invade", "He paid Britain to leave the colony"] },
    { std: "SS.9-12.WH.34", t: "Ghana was free in 1957. Then 17 more countries were free in 1960. What does that pattern show?", o: ["Colonies won freedom fast, in a big wave", "Europe took most colonies back after 1960", "Most of Africa stayed colonies until 1990", "All of Africa was free before World War II"] },
    { std: "SS.9-12.WH.36", t: "What was one main cause of the Mau Mau revolt in Kenya?", o: ["White settlers took much of the best land", "The Soviet Union had invaded Kenya first", "Kenyans wanted France to rule them instead", "British troops had already left the colony"] },
    { std: "SS.9-12.WH.36", t: "How did Algeria win its independence?", o: ["An eight-year war against France", "A peaceful vote with no fighting", "A gift from Britain after WWII", "Strikes and boycotts with no war"] }
  ]
};

// Websites for research (checked 12-03: these pages load). "Easy read" = Simple English Wikipedia.
window.MUSEUM_LINKS = {
  berlin: [["Berlin Blockade (easy read)", "https://simple.wikipedia.org/wiki/Berlin_Blockade"], ["Berlin Blockade (more detail)", "https://en.wikipedia.org/wiki/Berlin_Blockade"]],
  ussr: [["The Gulag (easy read)", "https://simple.wikipedia.org/wiki/Gulag"], ["Stalin's Great Purge (more detail)", "https://en.wikipedia.org/wiki/Great_Purge"]],
  china: [["Great Leap Forward (easy read)", "https://simple.wikipedia.org/wiki/Great_Leap_Forward"], ["Cultural Revolution (easy read)", "https://simple.wikipedia.org/wiki/Cultural_Revolution"]],
  korea: [["Korean War (easy read)", "https://simple.wikipedia.org/wiki/Korean_War"], ["Battle of Inchon (more detail)", "https://en.wikipedia.org/wiki/Battle_of_Inchon"]],
  cuba: [["Cuban Missile Crisis (easy read)", "https://simple.wikipedia.org/wiki/Cuban_Missile_Crisis"], ["Cuban Missile Crisis (more detail)", "https://en.wikipedia.org/wiki/Cuban_Missile_Crisis"]],
  india: [["Salt March (easy read)", "https://simple.wikipedia.org/wiki/Salt_March"], ["Partition of India (easy read)", "https://simple.wikipedia.org/wiki/Partition_of_India"]],
  ghana: [["Kwame Nkrumah (easy read)", "https://simple.wikipedia.org/wiki/Kwame_Nkrumah"], ["Kwame Nkrumah (more detail)", "https://en.wikipedia.org/wiki/Kwame_Nkrumah"]],
  kenya: [["Mau Mau rebellion (more detail)", "https://en.wikipedia.org/wiki/Mau_Mau_rebellion"]],
  algeria: [["Algerian War (easy read)", "https://simple.wikipedia.org/wiki/Algerian_War"], ["Algerian War (more detail)", "https://en.wikipedia.org/wiki/Algerian_War"]],
  congo: [["Patrice Lumumba (easy read)", "https://simple.wikipedia.org/wiki/Patrice_Lumumba"], ["Congo Crisis (more detail)", "https://en.wikipedia.org/wiki/Congo_Crisis"]]
};
