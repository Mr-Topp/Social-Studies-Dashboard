// =====================================================================
//  PLAYLIST PASSPORT  (World History · Unit 3 · Day 4 · Pop Culture)
//  Standard: SS.9-12.WH.40 (how regions adopted and adapted pop culture since the 1990s)
//  Students build their own playlist: pick 3 of 15 things they're into (music, shows, games, sports, food)
//  + type their own favorite thing (traced at the end).
//  then visit each scene: mix the track (sort each ingredient: from outside or from home),
//  and stamp it (pick the trip-log line that proves adopt / adapt / flowing back).
//  Rival: a made-up bot says everything is turning into one culture (cultural homogenization).
//  Boss: beat the bot with a fact from YOUR passport. Finish: trace your own favorite + compare two stops (exit ticket).
//  7 checks (3 mix boards + 3 stamps + 1 boss), 2 short writes. About 20 minutes.
//  11-29 (later, Fynn: "this isn't customizable to their interests"): 15 stops across all pop culture + trace-your-own.
//  11-29 (Fynn: "way too much reading and overwhelming"): every line cut short, the stamp check uses the trip-log lines themselves (no second copy to read), no fact box on the last screen.
//  No scores shown to students; first-try data goes to the teacher dashboard (shared/turnin.js).
//  Built 2026-11-29 for Fynn ("Playlist Passport" picked over "Remix It").
//  11-30 (review fix): Beat the bot has ONE answer every round. win[0] is always a "changed it / kept its own twist" fact from that
//  stop's trip log; win[1] is always a borrowing fact (or, with "same" as a third item, a "same everywhere" fact). The note after
//  a miss says what the picked line shows. Lines like "X won big in its own language" are out: they could be argued both ways.
//  Lengths: each win[0] is 1-3 characters off its own win[1], so the right line is never the longest of the four (checked for all 1,274 rounds).
// =====================================================================
(function () {
  "use strict";
  const KEY = "wh-u3-d4-playlist-passport-v1";
  const ASSIGNMENT_ID = "wh-u3-d4-playlist-passport";
  const TITLE = "World History · Unit 3 · Day 4 · Playlist Passport";
  const STANDARD = "SS.9-12.WH.40";
  const OLD_API = "https://fynn-class-assignment-submissions-20261024.neotboy.chatgpt.site/api/submit";
  const LOCK = 5;

  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  const IMG = f => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=900";
  const isTestT = () => !!(window.classIsTestT && window.classIsTestT());

  // ---------------- The 15 stops (music, shows, games, sports, food) ----------------
  // 11-29 (Fynn: "this isn't customizable to their interests"): chose "Pick Your Passport" + "All pop culture".
  // Students pick 3 of 15 things they're into, then trace their OWN favorite at the end.
  // log: [year, icon, text]. chips: [text, "out" | "home", hint that points back to the log, log line to light up].
  // "out"/"home" = from outside / from inside the stop's place. check.right = the trip-log line that answers it.
  const CATS = { music: "🎵", shows: "📺", games: "🎮", sports: "⚽", food: "🍜" };
  const REGIONS = {
    kr: {
      cat: "music", names: ["korea", "k-pop", "kpop", "seoul"],
      flag: "🇰🇷", place: "South Korea", genre: "K-pop", know: "BTS, BLACKPINK",
      img: "Seoul-metro-222-Gangnam-station-sign-20181121-142734.jpg",
      cap: "Gangnam Station, Seoul",
      credit: "Photo: Wikimedia Commons (CC BY-SA 4.0)",
      taunt: "K-pop? Just American pop in Korean.",
      beat: "Fine. That one has a Korean twist.",
      log: [
        ["1992", "🎤", "First big Korean rap hit: <b>hip-hop beats, Korean words</b>."],
        ["1990s", "🏫", "Korean companies <b>train teen idols</b> for years."],
        ["2012", "📈", "“Gangnam Style,” <b>in Korean</b>, hits 1 billion views."],
        ["2020", "🎵", "BTS sings “Dynamite” <b>all in English</b>. #1 in the U.S."]
      ],
      chips: [
        ["Hip-hop beats", "out", "Look at 1992. Hip-hop came from the U.S.", 0],
        ["Korean words", "home", "Korean comes from Korea. Look at 1992.", 0],
        ["Idol training", "home", "Look at the 1990s. Whose companies?", 1],
        ["All-English songs", "out", "Look at 2020. English came from outside.", 3]
      ],
      check: {
        ask: "Which line shows Korea <b>ADOPTING</b>, taking a style as it is?",
        right: 3, miss: { 0: "That's a mix of U.S. beats and Korean words.", 1: "That's Korea's own system.", 2: "It's in Korean. That's a local twist." },
        stamp: "ADAPTS, SOMETIMES ADOPTS",
        reveal: "K-pop mostly <b>adapts</b> (U.S. beat + Korean twist). Sometimes it <b>adopts</b>."
      },
      win: ["K-pop put Korean words on hip-hop beats", "K-pop took its beats from American hip-hop"]
    },
    pr: {
      cat: "music", names: ["puerto ric", "reggaeton", "san juan"],
      flag: "🇵🇷", place: "Puerto Rico", genre: "Reggaeton", know: "Bad Bunny, Daddy Yankee",
      img: "San Juan - Cobblestones.jpg",
      cap: "Old San Juan, Puerto Rico",
      credit: "Photo: Wikimedia Commons (CC BY-SA 4.0)",
      taunt: "Reggaeton? Same hip-hop, new language.",
      beat: "Okay. That's not just copying.",
      log: [
        ["Early 1990s", "🇯🇲", "A <b>dancehall beat from Jamaica</b> reaches Puerto Rico."],
        ["1990s", "🎛️", "San Juan DJs <b>rap in Spanish</b> over it, New York style. Reggaeton is born."],
        ["2004", "⛽", "“Gasolina” becomes a hit around the world."],
        ["2020–2025", "🏆", "Bad Bunny, <b>singing in Spanish</b>, is Spotify's #1 artist in the world 4 times (2020, 2021, 2022, 2025)."]
      ],
      chips: [
        ["Jamaican beat", "out", "Look at the early 1990s. Where's the beat from?", 0],
        ["Rap style", "out", "Look at the 1990s. Rap's style came from New York.", 1],
        ["Spanish words", "home", "Puerto Ricans speak Spanish. Look at the 1990s.", 1],
        ["San Juan DJs", "home", "San Juan is in Puerto Rico.", 1]
      ],
      check: {
        ask: "Which line shows Puerto Rico <b>ADAPTING</b>, changing it to fit?",
        right: 1, miss: { 0: "That's the beat arriving. Nothing changed yet.", 2: "That's the song spreading out.", 3: "That's the music spreading out." },
        stamp: "ADAPTED",
        reveal: "Jamaica's beat + Spanish rap = <b>adapted</b>. Then the world sang in Spanish."
      },
      win: ["Puerto Rico added rap in Spanish", "Reggaeton's beat came from Jamaica"]
    },
    ng: {
      cat: "music", names: ["nigeria", "afrobeat", "lagos"],
      flag: "🇳🇬", place: "Nigeria", genre: "Afrobeats", know: "Burna Boy, Wizkid, Rema",
      img: "Lagos skyline.jpg",
      cap: "Lagos, Nigeria",
      credit: "Photo: Wikimedia Commons (CC BY-SA 2.0)",
      taunt: "Afrobeats? Sounds like U.S. R&B to me.",
      beat: "Wait, a U.S. #1 hit used THEIR sound? Fine.",
      log: [
        ["1970s", "🎺", "Fela Kuti mixes <b>Nigerian highlife</b> (dance music) with <b>American funk</b>."],
        ["2000s", "🎧", "Nigerian stars mix <b>hip-hop</b> with <b>Yoruba lyrics</b>."],
        ["2016", "🎶", "Drake's “One Dance,” with Wizkid, <b>uses Afrobeats</b>. #1 in the U.S."],
        ["2024", "🏆", "The Grammys add an African music award."]
      ],
      chips: [
        ["American funk", "out", "Look at the 1970s. It says American.", 0],
        ["Hip-hop beats", "out", "Hip-hop came from the U.S.", 1],
        ["Yoruba lyrics", "home", "Yoruba is a Nigerian language.", 1],
        ["Highlife music", "home", "Look at the 1970s. It says Nigerian.", 0]
      ],
      check: {
        ask: "Which line shows <b>U.S. listeners ADOPTING</b> Nigeria's sound?",
        right: 2, miss: { 0: "Here Nigeria borrows from America. Flip it.", 1: "That's Nigeria mixing at home.", 3: "That's an award. Which line is a U.S. hit song?" },
        stamp: "ADAPTED, THEN ADOPTED",
        reveal: "It goes <b>both ways</b>. Nigeria adapted U.S. sounds. Then the U.S. adopted Afrobeats."
      },
      win: ["Afrobeats still sings in Yoruba", "Afrobeats uses U.S. hip-hop beats"]
    },
    cw: {
      cat: "music", icon: "🤠", names: ["country", "old town road", "morgan wallen", "banjo"], noWin: true,
      flag: "🇺🇸", place: "United States", genre: "Country", know: "Morgan Wallen, Zach Bryan, Shaboozey",
      img: "", cap: "", credit: "",
      taunt: "Country? That's 100% American. Nothing from outside.",
      beat: "Africa, Ireland, the Netherlands, AND London? Okay.",
      log: [
        ["1800s", "🪕", "The <b>banjo</b> grows out of instruments made by <b>enslaved West Africans</b>."],
        ["1920s", "🎻", "The first country records mix that banjo with <b>Irish and Scottish fiddle tunes</b>."],
        ["2019", "🐴", "“Old Town Road” mixes country with <b>rap</b>. A teen in the <b>Netherlands</b> made the beat."],
        ["2024", "🎤", "Morgan Wallen plays the <b>biggest country concert in U.K. history</b>, in London."]
      ],
      chips: [
        ["Banjo", "out", "Look at the 1800s. Where did the banjo's roots come from?", 0],
        ["Fiddle tunes", "out", "Look at the 1920s. Whose fiddle tunes?", 1],
        ["Rap verses", "home", "Rap was born in the Bronx, New York. That's the U.S.", 2],
        ["Old Town Road beat", "out", "Look at 2019. Who made the beat?", 2]
      ],
      check: {
        ask: "Which line shows <b>another country ADOPTING</b> country music, as it is?",
        right: 3, miss: { 0: "That's where the banjo came from.", 1: "That's country mixing in outside music. That's adapting.", 2: "That's country mixing in rap. That's adapting." },
        stamp: "ADAPTED, THEN ADOPTED",
        reveal: "Country <b>adapted</b> African and Irish sounds. Now the U.K. <b>adopts</b> it, twang and all."
      },
      win: ["Country keeps changing with new sounds", "Country's banjo has roots in West Africa"]
    },
    hh: {
      cat: "music", icon: "🎤", names: ["hip-hop", "hip hop", "rap", "drill", "bronx", "london"],
      flag: "🇺🇸", place: "United States", genre: "Rap & drill", know: "Kendrick Lamar, Lil Baby, UK drill",
      img: "1520Sedgwick Avenue.jpg",
      cap: "1520 Sedgwick Ave., the Bronx, where hip-hop started",
      credit: "Photo: Wikimedia Commons (CC BY-SA 2.0)",
      taunt: "Rap is American. The whole world just copies it.",
      beat: "London changed it, then Brooklyn copied LONDON? Fine.",
      log: [
        ["1973", "🔊", "DJ Kool Herc, who moved from <b>Jamaica</b>, throws a Bronx party with Jamaican-style <b>giant speakers</b>."],
        ["1970s", "🎤", "Bronx kids add <b>rapping, breakdancing, and graffiti</b>. Hip-hop is born."],
        ["2010s", "🎧", "London rappers change Chicago drill with <b>sliding bass</b> and <b>British slang</b>: UK drill."],
        ["2019", "🗽", "Brooklyn's Pop Smoke raps over beats by <b>UK drill producers</b>, as they are."]
      ],
      chips: [
        ["Giant-speaker parties", "out", "Look at 1973. Where was Kool Herc from?", 0],
        ["Rapping", "home", "Look at the 1970s. Where were these kids?", 1],
        ["Breakdancing", "home", "Look at the 1970s. The Bronx is in New York.", 1],
        ["UK drill beats", "out", "Look at 2019. Where were the producers from?", 3]
      ],
      check: {
        ask: "Which line shows <b>another country ADAPTING</b> hip-hop, changing it to fit?",
        right: 2, miss: { 0: "That's Jamaica's style coming to the Bronx.", 1: "That's the Bronx making hip-hop.", 3: "That's Brooklyn taking UK beats as they are. That's adopting." },
        stamp: "ADAPTED ABROAD",
        reveal: "London <b>adapted</b> U.S. drill. Then Brooklyn <b>adopted</b> the UK sound right back."
      },
      win: ["London changed drill with British slang", "Hip-hop's giant speakers came from Jamaica"]
    },
    mx: {
      cat: "music", names: ["mexic", "corrido", "peso pluma"],
      flag: "🇲🇽", place: "Mexico", genre: "Corridos", know: "Peso Pluma, Fuerza Regida",
      img: "Plaza Garibaldi- accordion player.jpg",
      cap: "An accordion player in Mexico City",
      credit: "Photo: Wikimedia Commons",
      taunt: "Corridos? Just trap music with a tuba.",
      beat: "Top 5 in the U.S., in Spanish? Okay.",
      log: [
        ["1910s", "🎸", "In the Mexican Revolution, <b>corridos</b> (story songs with guitars) spread the news."],
        ["2019", "🎧", "Natanael Cano mixes corridos with <b>U.S. trap and rap</b>. Fans call it corridos tumbados (trap corridos)."],
        ["2023", "📈", "“Ella Baila Sola,” <b>in Spanish</b>, hits #4 in the U.S. No Mexican-style song had made the top 10 before."],
        ["2024", "🏆", "Peso Pluma wins a <b>Grammy</b> for an album of Mexican music."]
      ],
      chips: [
        ["Story songs (corridos)", "home", "Look at the 1910s. Whose revolution?", 0],
        ["Mexican guitars", "home", "Look at the 1910s. Where were these songs played?", 0],
        ["Trap beats", "out", "Look at 2019. Trap came from the U.S.", 1],
        ["Rap flow", "out", "Rap came from the U.S. Look at 2019.", 1]
      ],
      check: {
        ask: "Which line shows <b>U.S. listeners ADOPTING</b> a Mexican song, as it is?",
        right: 2, miss: { 0: "That's Mexico's own tradition.", 1: "That's Mexico mixing in U.S. trap. That's adapting.", 3: "That's an award. Which line is U.S. fans listening?" },
        stamp: "ADAPTED, THEN ADOPTED",
        reveal: "Mexico <b>adapted</b> U.S. trap. Then the U.S. <b>adopted</b> corridos, in Spanish."
      },
      win: ["Mexico kept singing its story songs", "Corridos tumbados use U.S. trap beats"]
    },
    in: {
      cat: "music", names: ["india", "bollywood", "punjab", "bhangra", "mumbai"],
      flag: "🇮🇳", place: "India", genre: "Indian music", know: "Bollywood, Punjabi, Diljit Dosanjh",
      img: "Mumbai 03-2016 46 evening at Marine Drive.jpg",
      cap: "Mumbai, India, home of Bollywood",
      credit: "Photo: Wikimedia Commons (Free Art License)",
      taunt: "Indian music? Hip-hop took over there too.",
      beat: "Bhangra drums AND an Oscar? Ugh. Fine.",
      log: [
        ["1930s", "🎬", "Bollywood movies are full of <b>song-and-dance scenes</b>."],
        ["2000s", "🥁", "Punjabi <b>bhangra drums</b> get mixed with <b>hip-hop beats</b>."],
        ["2023", "🏆", "“Naatu Naatu,” sung <b>in Telugu</b> (a language from India), wins an Oscar."],
        ["2023", "🎪", "Diljit Dosanjh sings <b>in Punjabi</b> at Coachella in the U.S."]
      ],
      chips: [
        ["Hip-hop beats", "out", "Hip-hop came from the U.S.", 1],
        ["Bhangra drums", "home", "Bhangra is Punjabi, from India.", 1],
        ["Punjabi lyrics", "home", "Punjabi is a language from India.", 3],
        ["Song-and-dance scenes", "home", "Look at the 1930s. Whose movies?", 0]
      ],
      check: {
        ask: "Which line shows India <b>ADAPTING</b> an outside sound?",
        right: 1, miss: { 0: "That's India's own tradition.", 2: "That's Indian music winning abroad.", 3: "That's Punjabi music traveling to the U.S." },
        stamp: "ADAPTED",
        reveal: "Bhangra drums + hip-hop beats = <b>adapted</b>."
      },
      win: ["India kept its own bhangra drums", "Indian music uses hip-hop beats"]
    },
    an: {
      icon: "📺", cat: "shows", names: ["anime", "japan", "tokyo"],
      flag: "🇯🇵", place: "Japan", genre: "Anime", know: "Naruto, Demon Slayer, One Piece",
      img: "Akihabara Electric Town, Tokyo, 20240823 1617 5580.jpg",
      cap: "Akihabara, Tokyo",
      credit: "Photo: Wikimedia Commons (CC BY 4.0)",
      taunt: "Anime? Just Disney cartoons with spiky hair.",
      beat: "Japanese myths, in Japanese? Fine, that's not Disney.",
      log: [
        ["1963", "🦌", "Astro Boy's creator watched <b>Disney's Bambi</b> again and again. He draws <b>big round eyes</b>."],
        ["1980s–90s", "🍙", "Anime is full of <b>Japanese schools, food, and myths</b>."],
        ["1995", "🔤", "Sailor Moon hits U.S. TV <b>in English</b>, with new names and scenes cut."],
        ["2020s", "📱", "Millions of U.S. fans watch anime <b>in Japanese</b>, with English words on screen."]
      ],
      chips: [
        ["Big round eyes", "out", "Look at 1963. Where did that look come from?", 0],
        ["Disney-style drawing", "out", "Disney is American. Look at 1963.", 0],
        ["Japanese schools & food", "home", "Look at the 1980s–90s.", 1],
        ["Japanese myths", "home", "Look at the 1980s–90s. Whose myths?", 1]
      ],
      check: {
        ask: "Which line shows <b>U.S. fans ADOPTING</b> anime, as it is?",
        right: 3, miss: { 0: "That's Japan borrowing from Disney.", 1: "That's Japan's own stuff.", 2: "New names and cut scenes = CHANGED. That's adapting." },
        stamp: "ADOPTED ABROAD",
        reveal: "Japan <b>adapted</b> Disney's look. Now U.S. fans <b>adopt</b> anime as it is."
      },
      win: ["Anime is full of Japanese myths", "Anime's big eyes came from Disney"]
    },
    kd: {
      icon: "📺", cat: "shows", names: ["korea", "squid", "k-drama", "kdrama"],
      flag: "🇰🇷", place: "South Korea", genre: "Squid Game", know: "K-dramas on Netflix",
      img: "Dalgona.jpg",
      cap: "Dalgona candy, a Korean street snack",
      credit: "Photo: 도자놀자, Wikimedia Commons (CC BY 4.0)",
      taunt: "Squid Game? Hollywood with Korean actors.",
      beat: "Korean kids' games, worldwide? Okay, that's Korea.",
      log: [
        ["2008", "📚", "Squid Game's creator reads <b>Japanese survival comics</b> like Battle Royale."],
        ["2021", "🦑", "<b>Netflix</b>, a U.S. company, pays for Squid Game. It's made <b>in Korean</b>."],
        ["2021", "🍬", "The games are <b>Korean kids' games</b>, like ddakji and dalgona candy."],
        ["2023", "📺", "Netflix turns it into a <b>reality game show</b>. Real players, cash prize, nobody gets hurt."]
      ],
      chips: [
        ["Survival-game story", "out", "Look at 2008. Whose comics?", 0],
        ["Netflix money", "out", "Look at the first 2021 line. Netflix is a U.S. company.", 1],
        ["Korean language", "home", "Look at the first 2021 line.", 1],
        ["Ddakji and dalgona", "home", "Look at the second 2021 line. Whose kids' games?", 2]
      ],
      check: {
        ask: "Which line shows <b>Squid Game itself</b> being <b>ADAPTED</b> into something new?",
        right: 3, miss: { 0: "That's before the show existed. Look for Squid Game being changed.", 1: "That's who paid for it and what language it's in.", 2: "Those games are Korea's own." },
        stamp: "ADAPTED AGAIN",
        reveal: "Korea <b>adapted</b> a Japanese idea. Then Netflix <b>adapted</b> Squid Game into a game show."
      },
      win: ["Squid Game uses Korean children's games", "Squid Game borrowed from Japanese comics"]
    },
    pk: {
      icon: "🎮", cat: "games", names: ["pokemon", "pokémon", "japan", "pikachu"],
      flag: "🇯🇵", place: "Japan", genre: "Pokémon", know: "Pikachu, Pokémon GO",
      img: "Game-Boy-Original.jpg", pos: "center 35%",
      cap: "A Game Boy, where Pokémon started",
      credit: "Photo: Evan-Amos, Wikimedia Commons (public domain)",
      taunt: "Pokémon? Kids everywhere play the SAME thing. See? One culture.",
      beat: "Japanese bug catching, all over the world? Fine.",
      log: [
        ["1996", "🐛", "Pokémon comes out in Japan. Its creator loved <b>catching bugs</b> as a kid."],
        ["1997", "🍙", "The cartoon starts in Japan, full of <b>rice balls and Japanese towns</b>."],
        ["1998", "🍩", "The U.S. version changes names. Brock's <b>rice balls become “jelly donuts.”</b>"],
        ["2016", "📱", "Kids worldwide play <b>Pokémon GO</b>. Same Pikachu everywhere."]
      ],
      chips: [
        ["Bug-catching idea", "home", "Look at 1996. Where did the creator grow up?", 0],
        ["Rice balls", "home", "Look at 1997. Whose food?", 1],
        ["English names", "out", "Look at 1998. Who changed the names?", 2],
        ["Jelly donut joke", "out", "Look at 1998. That was the U.S. version.", 2]
      ],
      check: {
        ask: "Which line shows <b>another country (not Japan) ADAPTING</b> Pokémon?",
        right: 2, miss: { 0: "That's Japan's own idea.", 1: "That's Japan's own version.", 3: "Same Pikachu everywhere = taken as it is. That's adopting." },
        stamp: "ADAPTED FOR THE U.S.",
        reveal: "Japan made it. The U.S. <b>adapted</b> it: new names, new snacks."
      },
      win: ["The U.S. changed the names in Pokémon", "Kids worldwide play the same Pokémon GO", "same"]
    },
    fn: {
      icon: "🎮", cat: "games", names: ["fortnite", "battle royale", "america", "united states", "u.s.", "epic"],
      flag: "🇺🇸", place: "United States", genre: "Fortnite", know: "Battle royale, PUBG, Warzone",
      img: "Epic Games' Headquarters.jpg",
      cap: "Epic Games, maker of Fortnite, Cary, North Carolina",
      credit: "Photo: whohoo120, Wikimedia Commons (CC BY 2.0)",
      taunt: "Fortnite? American. Everyone plays American games now.",
      beat: "Japan, then Korea, then the U.S.? Okay, okay.",
      log: [
        ["2000", "🎬", "A Japanese movie, <b>Battle Royale</b>, is about the last one standing. The game style is named after it."],
        ["2017", "🎯", "<b>PUBG</b>, from a South Korean company, makes it a <b>100-player</b> game."],
        ["2017", "🛠️", "Fortnite, from <b>North Carolina</b>, adds its own twist: <b>building</b>."],
        ["2021–22", "🍥", "Fortnite adds <b>Naruto and Dragon Ball</b> skins, straight from Japanese anime."]
      ],
      chips: [
        ["Last-one-standing idea", "out", "Look at 2000. Whose movie?", 0],
        ["100-player mode", "out", "Look at the first 2017 line. Which country?", 1],
        ["Building", "home", "Look at the second 2017 line. Where is Fortnite from?", 2],
        ["Anime skins", "out", "Look at 2021–22. Whose anime?", 3]
      ],
      check: {
        ask: "Which line shows the U.S. <b>ADAPTING</b> battle royale, adding its own twist?",
        right: 2, miss: { 0: "That's where the idea started.", 1: "That's Korea's version.", 3: "Those skins are anime characters, taken as they are." },
        stamp: "ADAPTED",
        reveal: "Fortnite <b>adapted</b> a Japanese idea and a Korean game, then added building."
      },
      win: ["Fortnite added something new: building", "Battle royale came from a Japanese movie"]
    },
    sc: {
      icon: "⚽", cat: "sports", names: ["brazil", "soccer", "futbol", "football"],
      flag: "🇧🇷", place: "Brazil", genre: "Soccer", know: "Neymar, Vinícius Jr.",
      img: "Maracana Stadium 2013.jpg",
      cap: "Maracanã Stadium, Rio de Janeiro",
      credit: "Photo: Rob / BBM Explorer, Wikimedia Commons (CC BY 2.0)",
      taunt: "Soccer? Same English game everywhere.",
      beat: "The world copies BRAZIL's moves? Fine.",
      log: [
        ["1863", "📜", "<b>England</b> writes the rules of soccer."],
        ["1894", "🚢", "Charles Miller brings <b>soccer balls from England</b> to Brazil."],
        ["1958", "🕺", "Pelé and Brazil win the World Cup with a <b>dancing, tricky style</b>."],
        ["2000s", "🌀", "Ronaldinho's <b>elástico</b> trick, from Brazil, gets copied by kids worldwide."]
      ],
      chips: [
        ["Soccer rules", "out", "Look at 1863. Who wrote the rules?", 0],
        ["Soccer balls", "out", "Look at 1894. Where did the balls come from?", 1],
        ["Dancing style", "home", "Look at 1958. Whose style?", 2],
        ["Elástico trick", "home", "Look at the 2000s. Where is the trick from?", 3]
      ],
      check: {
        ask: "Which line shows <b>other countries ADOPTING</b> a Brazilian move, as it is?",
        right: 3, miss: { 0: "That's England making the rules.", 1: "That's soccer arriving in Brazil.", 2: "That's Brazil changing the game. That's adapting." },
        stamp: "ADAPTED, THEN ADOPTED",
        reveal: "English rules + Brazilian style = <b>adapted</b>. Then the world copied Brazil's moves."
      },
      win: ["Brazil added its dancing style", "Soccer's rules came from England"]
    },
    bb: {
      icon: "🏀", cat: "sports", names: ["europe", "basketball", "euro", "serbia"],
      flag: "🇪🇺", place: "Europe", genre: "Basketball", know: "Jokić, Wembanyama, Giannis",
      img: "Serbia Russia basketball friendly 20130812.jpg",
      cap: "Serbia vs. Russia, Belgrade, Serbia",
      credit: "Photo: Vitriden, Wikimedia Commons (CC BY-SA 3.0)",
      taunt: "Basketball? The whole world just copies the NBA.",
      beat: "Okay, Europe changed the game. Fine.",
      log: [
        ["1891", "🏀", "Basketball is invented in <b>Massachusetts</b>, U.S."],
        ["1980s", "👣", "European players use <b>tricky footwork</b>. One move gets called the <b>Euro step</b>."],
        ["2000s–10s", "👟", "NBA stars like LeBron James and James Harden <b>copy the Euro step</b>."],
        ["2019–26", "🏆", "Every NBA MVP is <b>born outside the U.S.</b>"]
      ],
      chips: [
        ["Basketball rules", "out", "Look at 1891. Where was it invented?", 0],
        ["Hoops and backboards", "out", "Look at 1891. The game came with them.", 0],
        ["Euro step", "home", "Look at the 1980s. Whose players?", 1],
        ["Tricky footwork", "home", "Look at the 1980s.", 1]
      ],
      check: {
        ask: "Which line shows <b>Americans ADOPTING</b> a move from Europe?",
        right: 2, miss: { 0: "That's where basketball started.", 1: "That's Europe adapting the game.", 3: "That's who wins MVP, not a move being copied." },
        stamp: "ADAPTED, THEN ADOPTED",
        reveal: "Europe <b>adapted</b> basketball with new footwork. Then NBA stars <b>adopted</b> the Euro step."
      },
      win: ["Europe added new footwork to basketball", "Basketball was invented in Massachusetts"]
    },
    rm: {
      icon: "🍜", cat: "food", names: ["ramen", "noodle", "japan", "buldak"],
      flag: "🇯🇵", place: "Japan", genre: "Ramen", know: "Maruchan, Top Ramen, Buldak",
      img: "Shoyu Ramen.jpg",
      cap: "Shoyu (soy sauce) ramen",
      credit: "Photo: Guilhem Vellut, Wikimedia Commons (CC BY 2.0)",
      taunt: "Ramen? Cheap noodles. Same everywhere.",
      beat: "China, then Japan, then Korean fire? Fine.",
      log: [
        ["1910", "🥢", "A Tokyo shop mixes <b>Chinese noodles</b> with <b>Japanese soy-sauce broth</b>. Early ramen."],
        ["1958", "⏱️", "Momofuku Ando invents <b>instant ramen</b> in Japan."],
        ["1970s", "🛒", "Americans start buying <b>instant ramen</b> from Japanese companies like Maruchan."],
        ["2012", "🌶️", "South Korea makes super-spicy <b>Buldak</b>. The fire noodle challenge goes viral."]
      ],
      chips: [
        ["Chinese noodles", "out", "Look at 1910. Whose noodles?", 0],
        ["Soy-sauce broth", "home", "Look at 1910. It says Japanese.", 0],
        ["Instant noodles", "home", "Look at 1958. Where was it invented?", 1],
        ["Buldak spice", "out", "Look at 2012. Which country?", 3]
      ],
      check: {
        ask: "Which line shows <b>another country (not Japan) ADAPTING</b> ramen?",
        right: 3, miss: { 0: "That's Japan adapting. Look for ANOTHER country.", 1: "That's Japan's own invention.", 2: "That's the U.S. buying it as it is. That's adopting." },
        stamp: "ADAPTED AGAIN",
        reveal: "Japan <b>adapted</b> Chinese noodles. Then Korea <b>adapted</b> ramen with fire-hot spice."
      },
      win: ["Korea made ramen fire-hot with Buldak", "Ramen started out with noodles from China"]
    },
    tc: {
      icon: "🌮", cat: "food", names: ["taco", "mexic", "al pastor"],
      flag: "🇲🇽", place: "Mexico", genre: "Tacos", know: "Al pastor, birria, Taco Bell",
      img: "Tacos al pastor.jpg",
      cap: "Tacos al pastor",
      credit: "Photo: T.Tseng, Wikimedia Commons (CC BY 2.0)",
      taunt: "Tacos? Taco Bell won. American fast food.",
      beat: "Lebanon, then Mexico, then you? Not just Taco Bell.",
      log: [
        ["1930s", "🥙", "<b>Lebanese immigrants</b> in Puebla, Mexico, cook <b>shawarma</b>: meat on a spinning spit."],
        ["1960s", "🌶️", "Mexican cooks switch to <b>pork, chiles, and corn tortillas</b>: tacos al pastor."],
        ["1962", "🔔", "Taco Bell opens in California: fast-food <b>crunchy tacos with cheddar</b>."],
        ["2020s", "🫕", "<b>Birria tacos</b> from Mexico go viral across the U.S."]
      ],
      chips: [
        ["Spinning meat spit", "out", "Look at the 1930s. Who brought it?", 0],
        ["Shawarma idea", "out", "Look at the 1930s. Lebanon is outside Mexico.", 0],
        ["Corn tortillas", "home", "Corn tortillas are Mexican. Look at the 1960s line.", 1],
        ["Chile sauce", "home", "Look at the 1960s. Mexican cooks.", 1]
      ],
      check: {
        ask: "Which line shows the <b>U.S. ADOPTING</b> a Mexican taco, as it is?",
        right: 3, miss: { 0: "That's Lebanese food arriving in Mexico.", 1: "That's Mexico adapting.", 2: "Crunchy shells and cheddar = CHANGED. That's adapting." },
        stamp: "ADAPTED, THEN ADOPTED",
        reveal: "Mexico <b>adapted</b> shawarma into tacos. Now the U.S. <b>adopts</b> birria tacos as they are."
      },
      win: ["Mexico made shawarma into pork tacos", "Al pastor came from Lebanese shawarma"]
    }
  };
  const ORDER = ["kr", "pr", "ng", "mx", "in", "cw", "hh", "an", "kd", "pk", "fn", "sc", "bb", "rm", "tc"];
  const DEFAULT_PICKS = ["kr", "pk", "sc"];
  const ROOT = {
    img: "1520Sedgwick Avenue.jpg",
    credit: "Photo: Wikimedia Commons (CC BY-SA 2.0), 1520 Sedgwick Ave., Bronx"
  };
  const OWN_START = ["🇺🇸 The U.S.", "🌍 Another country", "🤷 Not sure"];
  const OWN_HOW = ["📦 Adopted: taken as it is", "🔀 Adapted: a mix, changed to fit"];
  const JUNK = /^(idk|i|dk|dunno|dont|don't|know|nothing|none|no|nah|na|n\/a|lol|lmao|bruh|bro|ok|okay|yes|yeah|ya|stuff|things?|something|whatever|asdf\w*|[a-z])$/;
  const realWords = (t, skip) => String(t || "").toLowerCase().split(/[^a-z0-9'&]+/).filter(w => w.length >= 2 && !JUNK.test(w) && /[aeiouy0-9]/.test(w) && !/^(.)\1+$/.test(w) && !(skip || []).includes(w));
  const GENERIC = new Set("adopt adopted adopts adopting adapt adapted adapts adapting outside home from with their they them that this then into over made makes make called style sound sounds music songs song game games idea twist mix mixes mixed changed change world around same each every other another country countries people fans kids first again still just the and for are was but has had not you all can its his her one our out now new big".split(" "));
  const details = k => { const R = REGIONS[k]; const src = R.chips.map(c => c[0]).concat(R.log.map(l => l[2]), [R.check.reveal]).join(" ");
    return [...new Set(plain(src.replace(/<[^>]+>/g, " ")).split(/[^a-z0-9]+/).filter(w => w.length >= 3 && !GENERIC.has(w) && w !== plain(R.place) && !R.names.some(n => plain(n) === w)))]; };
  const where = R => R.place === "United States" ? "the U.S." : R.place;

  // ---------------- State ----------------
  const fresh = () => ({ step: -1, name: "", song: "", ownStart: null, ownHow: null, ownWhy: "", picks: [], placed: {}, mixMiss: {}, mixShuffle: {}, done: {}, wrong: {}, optOrder: {}, boss: null, tag: null, writing: "", turnedIn: false, lockUntil: 0, hint: {} });
  let st;
  try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!st || typeof st !== "object") st = fresh();
  st = Object.assign(fresh(), st);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };

  const picks = () => (st.picks && st.picks.length === 3 ? st.picks : DEFAULT_PICKS);
  function steps() {
    const s = [{ type: "build", id: "build", short: "Build your playlist" }];
    picks().forEach((r, i) => {
      s.push({ type: "mix", r, id: "mix-" + r, short: "Stop " + (i + 1) + " · Mix: " + REGIONS[r].genre });
      s.push({ type: "check", r, id: "stamp-" + r, short: "Stop " + (i + 1) + " · Stamp: " + REGIONS[r].genre });
    });
    s.push({ type: "boss", id: "boss", short: "Beat the bot" });
    s.push({ type: "final", id: "final", short: "Compare + turn in" });
    return s;
  }
  const TOTAL = 9;
  const app = $("app");

  // ---------------- Shared pieces ----------------
  function bar() {
    const on = st.step >= 0;
    $("bar").hidden = !on;
    document.body.classList.toggle("on-title", !on);
    if (!on) return;
    $("nowPlaying").hidden = !st.song;
    $("nowPlaying").textContent = st.song ? "⭐ " + st.song : "";
    $("dots").innerHTML = steps().map((s, i) => `<li class="${i < st.step ? "done" : i === st.step ? "now" : ""}" title="${esc(s.short)}"></li>`).join("");
  }
  const photo = (file, cap, pos) => `<figure class="photo"><img src="${IMG(file)}" alt="${esc(cap)}"${pos ? ` style="object-position:${pos}"` : ""} loading="eager" onerror="this.parentNode.classList.add('noimg');this.remove()"><figcaption>${esc(cap)}</figcaption></figure>`;
  const strip = h => String(h).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
  function stopHead(r) {
    const R = REGIONS[r], n = picks().indexOf(r) + 1;
    return `<p class="kick">Stop ${n} of 3 · ${R.flag} ${R.place}</p><h2>${R.genre}</h2>${R.img ? photo(R.img, R.cap, R.pos) + `<p class="credit">${R.credit}</p>` : ""}`;
  }
  function logPanel(r, hl) {
    const R = REGIONS[r];
    return `<div class="card">${stopHead(r)}
      <ol class="log">${R.log.map((l, i) => `<li class="${hl === i ? "hl" : ""}"><span class="yr">${l[0]}</span><span class="ic" aria-hidden="true">${l[1]}</span><span>${l[2]}</span></li>`).join("")}</ol>
    </div>`;
  }
  function mixPanel(r) {
    const R = REGIONS[r];
    return `<div class="card">${stopHead(r)}
      <p class="mixsum-h">Your mix</p>
      <div class="mixsum">${R.chips.map(c => `<span class="${c[1]}">${c[1] === "out" ? "🌍" : "🏠"} ${esc(c[0])}</span>`).join("")}</div>
    </div>`;
  }
  const taunt = (t, beat) => `<div class="taunt${beat ? " beat" : ""}"><span class="bot" aria-hidden="true">🤖</span><span>${esc(t)}</span></div>`;
  const nextBtn = (label) => `<div class="next"><button type="button" class="go big" id="nextBtn">${label}</button></div>`;
  function bindNext() { const b = $("nextBtn"); if (b) b.onclick = () => { st.step++; save(); render(); window.scrollTo(0, 0); }; }
  const firstTryWrong = () => { try { window.classFirstTry && window.classFirstTry.wrong(); } catch (e) {} };
  const firstTryRight = id => { try { window.classFirstTry && window.classFirstTry.right(id); } catch (e) {} };

  // ---------------- Title ----------------
  function title() {
    let pre = st.name;
    if (!pre) { try { const raw = localStorage.getItem("site-student-name") || ""; pre = window.classShortName ? window.classShortName(raw) : raw; } catch (e) {} }
    app.innerHTML = `<section class="title">
      <div class="tart" aria-hidden="true">
        <div class="passport"><span class="pp1">POP CULTURE</span><span class="ppglobe">🌍</span><span class="pp2">PASSPORT</span><span class="ppflags">🎵📺🎮⚽🍜</span></div>
        <span class="tstamp">ADOPTED? ADAPTED?</span>
      </div>
      <div class="tcopy">
        <p class="tk">World History · Unit 3 · Day 4</p>
        <h1>Playlist Passport</h1>
        <p class="hook">Where did the stuff you love really come from?</p>
        <ul class="how"><li><span>🎧</span>Pick 3 things you're into: music, shows, games, sports, food</li><li><span>🎚️</span>Mix each one</li><li><span>🤖</span>Beat the bot</li></ul>
        <p class="tchips"><span>⏱️ 20 min</span><span>🔍 7 quick checks</span><span>✏️ 2 short answers</span></p>
        <label for="nameBox">Your name (first name + last initial)</label>
        <div class="namerow"><input id="nameBox" data-student-name="1" maxlength="60" autocomplete="off" placeholder="Like Jordan M." value="${esc(pre || "")}"><button type="button" class="go big" id="startBtn">Open my passport 🎧</button></div>
        <p id="introMsg" class="msg bad" role="status"></p>
        <p class="src">The bot is made up. Every fact is real. Standard: SS.9-12.WH.40.</p>
      </div></section>`;
    $("startBtn").onclick = () => {
      const fixed = window.classShortName ? window.classShortName($("nameBox").value) : $("nameBox").value.trim();
      if (!/^\S+ [A-Z]\.$/.test(fixed)) { $("introMsg").textContent = "Type your first name and last initial, like Jordan M."; $("nameBox").focus(); return; }
      try { if (window.classClaimDevice) window.classClaimDevice(fixed); } catch (e) {}
      st = fresh(); st.name = fixed; st.step = 0;
      try { window.classFirstTry && window.classFirstTry.reset(); } catch (e) {}
      save(); render(); window.scrollTo(0, 0);
    };
    $("nameBox").addEventListener("keydown", e => { if (e.key === "Enter") $("startBtn").click(); });
  }

  // ---------------- Step 1: build the playlist ----------------
  function build() {
    const chosen = new Set(st.picks || []);
    app.innerHTML = `<div class="screen">
      <div class="card">
        <p class="kick">Today's 2 words</p>
        <div class="words"><div class="word"><b>📦 ADOPT</b><span>take it as it is</span></div><div class="word"><b>🔀 ADAPT</b><span>change it to fit</span></div></div>
        <div class="root"><div class="rootpic"><img src="${IMG(ROOT.img)}" alt="The apartment building at 1520 Sedgwick Avenue in the Bronx, New York" onerror="this.parentNode.classList.add('noimg');this.remove()"></div>
          <p><b>1973:</b> Hip-hop starts at a party in the Bronx, New York. Now it's made all over the world.</p></div>
        <p class="credit">${ROOT.credit}</p>
        ${taunt("Pick anything. I'll prove it's all turning into the same thing.")}
      </div>
      <div class="card">
        <p class="kick">Step 1</p>
        <h2>Pick 3 things you're into <span class="pickn" id="pickN">(${chosen.size} of 3)</span></h2>
        <div class="tiles">${ORDER.map(r => { const R = REGIONS[r]; return `<button type="button" class="tile${chosen.has(r) ? " on" : ""}" data-r="${r}" aria-pressed="${chosen.has(r)}"><span class="fl" aria-hidden="true">${R.icon || CATS[R.cat]}</span><span><b>${esc(R.genre)} <i aria-hidden="true">${R.flag}</i></b><small>${esc(R.know)}</small></span></button>`; }).join("")}</div>
        <div class="songrow"><label for="songBox">⭐ Your own favorite thing right now (any song, show, game, team, or food)</label>
          <input id="songBox" maxlength="70" autocomplete="off" placeholder="Like: Morgan Wallen, Fortnite, the Chiefs, Takis" value="${esc(st.song || "")}"></div>
        <p id="buildMsg" class="msg bad" role="status"></p>
        ${nextBtn("Start my trip ✈️")}
      </div></div>`;
    const sync = () => { $("pickN").textContent = "(" + chosen.size + " of 3)"; };
    $("songBox").addEventListener("input", () => { $("buildMsg").textContent = ""; });
    app.querySelectorAll(".tile").forEach(t => t.onclick = () => {
      const r = t.dataset.r;
      if (chosen.has(r)) chosen.delete(r);
      else { if (chosen.size >= 3) { $("buildMsg").textContent = "You have 3. Tap one to remove it."; return; } chosen.add(r); }
      $("buildMsg").textContent = "";
      t.classList.toggle("on", chosen.has(r)); t.setAttribute("aria-pressed", chosen.has(r)); sync();
    });
    $("nextBtn").onclick = () => {
      const song = $("songBox").value.trim().replace(/\s+/g, " ");
      if (!isTestT()) {
        if (chosen.size !== 3) { $("buildMsg").textContent = "Pick 3 things you're into."; return; }
        if (song.length < 2 || !realWords(song).length) { $("buildMsg").textContent = "Type your own favorite thing. Anything works."; $("songBox").focus(); return; }
      }
      const list = ORDER.filter(r => chosen.has(r));
      st.picks = list.length === 3 ? list : DEFAULT_PICKS.slice();
      st.song = song || st.song || "Test favorite";
      st.step = 1; save(); render(); window.scrollTo(0, 0);
    };
  }

  // ---------------- Mix board ----------------
  function mix(step) {
    const r = step.r, R = REGIONS[r];
    const placed = st.placed[r] = st.placed[r] || {};
    if (!st.mixShuffle[r]) st.mixShuffle[r] = shuffle([0, 1, 2, 3]);
    const all = Object.keys(placed).length === 4;
    const hint = st.hint[step.id];
    app.innerHTML = `<div class="screen">
      ${logPanel(r, hint && !all ? hint.line : -1)}
      <div class="card">
        ${all ? taunt(R.beat, true) : taunt(R.taunt)}
        <p class="kick">🎚️ Mix it</p>
        <h2>Did it come from 🌍 outside ${esc(where(R))} or 🏠 ${esc(where(R))}?</h2>${R.place === "United States" ? `<p class="legend">Here, 🏠 home = the U.S.</p>` : ""}
        <div class="chips" id="chips">${st.mixShuffle[r].map(i => { const c = R.chips[i], p = placed[i]; return `<div class="chip${p ? " placed" : ""}" data-i="${i}"><span class="ct">${esc(c[0])}</span><span class="tag">${p === "out" ? "🌍 Outside" : "🏠 Home"}</span><button type="button" data-v="out">🌍 Outside</button><button type="button" data-v="home">🏠 Home</button></div>`; }).join("")}</div>
        <div class="wave${all ? " live" : ""}" aria-hidden="true">${Array.from({ length: 28 }, (_, k) => `<i style="animation-delay:${(k % 7) * 0.11}s"></i>`).join("")}</div>
        ${hint && !all ? `<p class="hint">🎧 ${esc(hint.text)}</p>` : ""}
        ${all ? `<div class="reveal"><span aria-hidden="true">💡</span><p>${picks().indexOf(r) === 0 ? "Outside idea + home twist = <b>adapting</b>. This mix is called <b>glocalization</b> (global + local)." : "Another 🌍 + 🏠 mix. That's <b>glocalization</b> again."}</p></div>${nextBtn("Stamp it →")}` : ""}
      </div></div>`;
    app.querySelectorAll(".chip button").forEach(b => b.onclick = () => {
      const i = +b.closest(".chip").dataset.i, v = b.dataset.v, c = R.chips[i];
      if (v === c[1]) {
        placed[i] = v;
        if (Object.keys(placed).length === 4) {
          if (!st.done[step.id]) { st.done[step.id] = true; firstTryRight(step.id); }
          delete st.hint[step.id];
        }
        save(); render();
      } else {
        st.mixMiss[r] = (st.mixMiss[r] || 0) + 1;
        if (st.mixMiss[r] === 1) firstTryWrong();
        st.hint[step.id] = { text: c[2], line: c[3] };
        save(); render();
        const el = app.querySelector(`.chip[data-i="${i}"]`); if (el) el.classList.add("shake");
      }
    });
    bindNext();
  }

  // ---------------- Stamp check (the trip log lines are the choices) ----------------
  const lockLeft = () => isTestT() ? 0 : Math.min(LOCK, Math.ceil(((st.lockUntil || 0) - Date.now()) / 1000));
  const lineBtn = (R, i, cls, dis) => `<button type="button" class="opt ${cls || ""}" data-i="${i}" ${dis ? "disabled" : ""}><span class="oy">${esc(R.log[i][0])}</span>${esc(strip(R.log[i][2]))}</button>`;
  function check(step) {
    const r = step.r, R = REGIONS[r], C = R.check;
    if (!st.optOrder[step.id]) st.optOrder[step.id] = shuffle([0, 1, 2, 3]);
    const done = !!st.done[step.id];
    const hint = st.hint[step.id];
    app.innerHTML = `<div class="screen">
      ${mixPanel(r)}
      <div class="card">
        ${done ? taunt(R.beat, true) : taunt(R.taunt)}
        <p class="kick">🛂 Stamp it</p>
        <p class="q">${C.ask}</p><p class="legend">📦 ADOPT = take it as it is · 🔀 ADAPT = change it to fit</p>
        <div class="opts" id="opts">${done ? lineBtn(R, C.right, "right", true) : st.optOrder[step.id].map(i => lineBtn(R, i)).join("")}</div>
        <p class="wait" id="wait" role="status"></p>
        ${hint && !done ? `<p class="hint">🧭 ${esc(hint)} Try again.</p>` : ""}
        ${done ? `<div class="stampbox"><span class="stamp">${R.flag} ${esc(C.stamp)}</span></div><div class="reveal"><span aria-hidden="true">💡</span><p>${C.reveal}</p></div>${nextBtn(step.id === "stamp-" + picks()[2] ? "Face the bot 🤖" : "Next stop ✈️")}` : ""}
      </div></div>`;
    if (!done) {
      const btns = app.querySelectorAll(".opt");
      const tick = () => {
        const left = lockLeft();
        btns.forEach(b => b.disabled = left > 0);
        $("wait").textContent = left > 0 ? "Try again in " + left + "s" : "";
        if (left > 0) setTimeout(tick, 400);
      };
      tick();
      btns.forEach(b => b.onclick = () => {
        if (lockLeft() > 0) return;
        const i = +b.dataset.i;
        if (i === C.right) {
          st.done[step.id] = true; delete st.hint[step.id]; firstTryRight(step.id);
        } else {
          st.wrong[step.id] = (st.wrong[step.id] || 0) + 1;
          if (st.wrong[step.id] === 1) firstTryWrong();
          st.hint[step.id] = C.miss[i];
          st.optOrder[step.id] = shuffle([0, 1, 2, 3]);
          st.lockUntil = Date.now() + LOCK * 1000;
        }
        save(); render();
      });
    }
    bindNext();
  }

  // ---------------- Boss: beat the bot ----------------
  const BOSS_V = 3;   // 11-30: lines and notes changed, then line lengths evened out (see the top of this file)
  const NOTE_BORROW = "True, but that helps the bot. It shows borrowing.";
  const NOTE_SAME = "True, but “same everywhere” is the bot's point.";
  const loseNote = r => REGIONS[r].win[2] === "same" ? NOTE_SAME : NOTE_BORROW;
  function bossOptions() {
    if (st.boss && st.boss.opts && (st.boss.v === BOSS_V || st.boss.done)) return st.boss;
    const old = st.boss || {};   // a round saved before the fix and not finished: build it again, keep its misses
    const p = picks();
    const pool = p.filter(x => !REGIONS[x].noWin), winR = pool.includes(old.winR) ? old.winR : (pool.length ? pool : p)[Math.floor(Math.random() * (pool.length || 3))];
    const others = p.filter(x => x !== winR);
    const opts = [
      { t: REGIONS[winR].win[0], ok: true, why: "" },
      { t: REGIONS[others[0]].win[1], ok: false, why: loseNote(others[0]) },
      { t: REGIONS[others[1]].win[1], ok: false, why: loseNote(others[1]) },
      { t: REGIONS[winR].win[1], ok: false, why: loseNote(winR) }
    ];
    st.boss = { v: BOSS_V, winR, opts, order: shuffle([0, 1, 2, 3]), done: false, wrong: old.wrong || 0, hint: "" };
    save();
    return st.boss;
  }
  function boss() {
    const B = bossOptions(), p = picks();
    app.innerHTML = `<div class="screen">
      <div class="card boss">
        <p class="kick">Final boss</p>
        <div class="bigbot" aria-hidden="true">🤖</div>
        <p class="say">“Everything on Earth is turning into the <b>same culture</b>.”</p>
        <p class="term">That worry is called <b>cultural homogenization</b>: cultures blending into one.</p>
        <div class="myst">${p.map(r => `<span>${REGIONS[r].flag} ${REGIONS[r].genre}</span>`).join("")}</div>
      </div>
      <div class="card">
        <p class="kick">🥊 Your comeback</p>
        <p class="q">All 4 are true. Which one proves the bot <b>wrong</b>?</p>
        <div class="opts">${B.done
          ? `<button type="button" class="opt right" disabled>✓ ${esc(B.opts[0].t)}</button>`
          : B.order.map(i => `<button type="button" class="opt" data-i="${i}">${esc(B.opts[i].t)}</button>`).join("")}</div>
        <p class="wait" id="wait" role="status"></p>
        ${B.hint && !B.done ? `<p class="hint">🧭 ${esc(B.hint)} Look for a place adding or keeping its <b>own twist</b>.</p>` : ""}
        ${B.done ? `${taunt("Ugh. Okay. But American stuff IS everywhere.", true)}
          <div class="reveal"><span aria-hidden="true">💡</span><p><b>Both are true.</b> Culture spreads everywhere, but places keep their own twist.</p></div>
          ${nextBtn("Finish my passport 🛂")}` : ""}
      </div></div>`;
    if (!B.done) {
      const btns = app.querySelectorAll(".opt");
      const tick = () => {
        const left = lockLeft();
        btns.forEach(b => b.disabled = left > 0);
        $("wait").textContent = left > 0 ? "Try again in " + left + "s" : "";
        if (left > 0) setTimeout(tick, 400);
      };
      tick();
      btns.forEach(b => b.onclick = () => {
        if (lockLeft() > 0) return;
        const i = +b.dataset.i;
        if (B.opts[i].ok) { B.done = true; B.hint = ""; st.done.boss = true; firstTryRight("boss"); }
        else { B.wrong++; if (B.wrong === 1) firstTryWrong(); B.hint = B.opts[i].why; B.order = shuffle([0, 1, 2, 3]); st.lockUntil = Date.now() + LOCK * 1000; }
        save(); render();
      });
    }
    bindNext();
  }

  // ---------------- Final: trace your own favorite + compare two stops + turn in ----------------
  const plain = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const optRow = (id, list, val) => `<div class="tagopts" id="${id}">${list.map((t, i) => `<button type="button" data-i="${i}" class="${val === i ? "on" : ""}" aria-pressed="${val === i}">${esc(t)}</button>`).join("")}</div>`;
  function final() {
    const p = picks(), A = REGIONS[p[0]], B2 = REGIONS[p[1]];
    const starter = `${A.genre} in ${where(A)} ___. ${B2.genre} in ${where(B2)} ___.`;
    app.innerHTML = `<div class="screen">
      <div class="card">
        <p class="kick">🛂 Your passport</p>
        <div class="stamps">${p.map(r => `<div class="pstamp"><span class="fl" aria-hidden="true">${REGIONS[r].flag}</span><b>${esc(REGIONS[r].genre)}</b><small>${esc(REGIONS[r].check.stamp)}</small><span class="pfact">${REGIONS[r].check.reveal}</span></div>`).join("")}</div>
        <p class="kick">🔎 Trace your own: ⭐ ${esc(st.song)}</p>
        <p class="tagq">1. Where did it start?</p>
        ${optRow("ownStart", OWN_START, st.ownStart)}
        <p class="tagq">2. Which fits it better?</p>
        ${optRow("ownHow", OWN_HOW, st.ownHow)}
        <label class="tagq" for="ownWhy">3. Your proof: one thing you know about it</label>
        <input id="ownWhy" maxlength="140" autocomplete="off" placeholder="Like: it's sung in Spanish, it mixes rap and country…" value="${esc(st.ownWhy || "")}">
      </div>
      <div class="card">
        <p class="kick">✏️ Exit ticket</p>
        <label for="w_compare">Compare 2 stops from your passport. How did each one adopt or adapt?</label>
        <textarea id="w_compare" placeholder="${esc(starter)}">${esc(st.writing || "")}</textarea>
        <p class="help">1–2 sentences. Use a fact from each stop.</p>
        <p id="sendMsg" class="msg" role="status">${st.turnedIn ? "✓ Turned in. Your teacher can see your work." : ""}</p>
        <div class="next"><button type="button" class="ghost" id="starterBtn">Use the sentence starter</button><button type="button" class="go big" id="sendBtn" ${st.turnedIn ? "disabled" : ""}>${st.turnedIn ? "✓ Turned in" : "Turn in 📨"}</button></div>
      </div></div>`;
    const wire = (id, key) => app.querySelectorAll("#" + id + " button").forEach(b => b.onclick = () => {
      st[key] = +b.dataset.i; save();
      app.querySelectorAll("#" + id + " button").forEach(x => { const on = +x.dataset.i === st[key]; x.classList.toggle("on", on); x.setAttribute("aria-pressed", on); });
    });
    wire("ownStart", "ownStart"); wire("ownHow", "ownHow");
    $("ownWhy").addEventListener("input", e => { st.ownWhy = e.target.value; save(); });
    const box = $("w_compare");
    box.addEventListener("input", () => { st.writing = box.value; save(); });
    $("starterBtn").onclick = () => { if (!box.value.trim()) { box.value = starter; st.writing = starter; save(); } box.focus(); const i = box.value.indexOf("___"); if (i >= 0) box.setSelectionRange(i, i + 3); };
    $("sendBtn").onclick = send;
  }

  async function send() {
    const msg = $("sendMsg"), box = $("w_compare"), v = (box.value || "").trim(), why = ($("ownWhy").value || "").trim();
    const bad = t => { msg.textContent = t; msg.className = "msg bad"; };
    const p = picks();
    if (!isTestT()) {
      if (st.ownStart == null) return bad("Tracing your own: tap where it started (left side).");
      if (st.ownHow == null) return bad("Tracing your own: tap adopted or adapted (left side).");
      if (why.length < 12 || realWords(why, realWords(st.song)).length < 2) { bad("Tracing your own: add one fact about " + st.song + " (left side)."); $("ownWhy").focus(); return; }
      if (/_{2,}/.test(v)) return bad("Fill in the blanks (___) with your own words.");
      if (v.length < 45) return bad("Write a little more: 1–2 full sentences about two stops.");
      const txt = " " + plain(v).replace(/\b(another|other|each|every|new|a|one|that|this|the|its|which|what) countr(y|ies)\b/g, " ") + " ";
      const has = w => new RegExp("(^|[^a-z])" + plain(w).replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(txt);
      const named = p.filter(k => REGIONS[k].names.some(has) || has(REGIONS[k].genre.split(" ")[0]));
      if (named.length < 2) return bad("Name two stops from your passport (like " + REGIONS[p[0]].genre + " and " + REGIONS[p[1]].genre + ").");
      const detailHits = named.filter(k => details(k).some(has));
      if (detailHits.length < 2) return bad("Good start! Add one fact for each stop, like what got mixed in. Your passport stamps (left) have facts.");
      if (!/adapt|adopt|mix|chang|twist|as it is|borrow|kept|local|cop(y|ied)/.test(plain(v))) return bad("Say HOW each one was adopted or adapted (mixed, changed, kept as it is…).");
    }
    if (typeof window.classTurnIn !== "function") { bad("Turn-in isn't working right now. Keep this page open and tell your teacher."); return; }
    const answers = { "Standard": STANDARD };
    answers["Playlist (3 picks)"] = p.map(r => REGIONS[r].genre + " (" + REGIONS[r].place + ")").join(" · ");
    answers["Their own favorite"] = st.song;
    answers["Own favorite: where it started (their guess)"] = st.ownStart == null ? "" : OWN_START[st.ownStart];
    answers["Own favorite: adopted or adapted (their guess)"] = st.ownHow == null ? "" : OWN_HOW[st.ownHow];
    answers["Own favorite: their proof"] = why;
    p.forEach(r => {
      const m = st.mixMiss[r] || 0, w = st.wrong["stamp-" + r] || 0;
      answers["WH.40 · Mix: " + REGIONS[r].genre] = m ? "sorted after " + m + " wrong " + (m === 1 ? "try" : "tries") : "first try";
      answers["WH.40 · Stamp: " + REGIONS[r].genre] = REGIONS[r].log[REGIONS[r].check.right][0] + ": " + strip(REGIONS[r].log[REGIONS[r].check.right][2]) + (w ? " (after " + w + " wrong " + (w === 1 ? "try" : "tries") + ")" : " (first try)");
    });
    const B = st.boss || {};
    answers["WH.40 · Beat the bot (homogenization)"] = (B.opts ? B.opts[0].t : "") + (B.wrong ? " (after " + B.wrong + " wrong " + (B.wrong === 1 ? "try" : "tries") + ")" : " (first try)");
    answers["Writing: compare two stops"] = v;

    $("sendBtn").disabled = true; msg.textContent = "Sending your work…"; msg.className = "msg";
    try {
      const res = await window.classTurnIn(OLD_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: st.name, assignmentId: ASSIGNMENT_ID, assignmentTitle: TITLE, answers }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your work did not save. Try again.");
      st.turnedIn = true; save();
      msg.textContent = "✓ Turned in. Your teacher can see your work. Passport complete!"; msg.className = "msg good";
      $("sendBtn").textContent = "✓ Turned in";
    } catch (err) { msg.textContent = err.message || "Could not turn in. Try again."; msg.className = "msg bad"; $("sendBtn").disabled = false; }
  }

  // ---------------- Router ----------------
  let firstRender = true;
  function render() {
    if (!firstRender && $("welcome")) $("welcome").hidden = true;
    firstRender = false;
    bar();
    if (st.step < 0) return title();
    const all = steps(), s = all[Math.min(st.step, TOTAL - 1)];
    document.body.dataset.step = s.id;
    if (s.type === "build") return build();
    if (s.type === "mix") return mix(s);
    if (s.type === "check") return check(s);
    if (s.type === "boss") return boss();
    return final();
  }

  $("restartBtn").onclick = () => {
    if (!confirm("Start over? This clears your work on this device.")) return;
    const name = st.name, wasIn = st.turnedIn; st = fresh(); st.name = name; st.turnedIn = wasIn;   // Start over never re-opens turning in
    st.step = name ? 0 : -1;
    try { window.classFirstTry && window.classFirstTry.reset(); } catch (e) {}
    save(); render(); window.scrollTo(0, 0);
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
  try {
    (window.classTestHooks = window.classTestHooks || []).push({
      count: () => TOTAL,
      index: () => Math.max(0, Math.min(st.step, TOTAL - 1)),
      label: i => steps()[i].short,
      go: i => {
        if (!st.name) st.name = "Test T.";
        if (!st.picks || st.picks.length !== 3) st.picks = DEFAULT_PICKS.slice();
        if (!st.song) st.song = "Test favorite";
        st.step = i; st.lockUntil = 0; save(); render();
      },
      solve: () => {
        const s = steps()[Math.max(0, Math.min(st.step, TOTAL - 1))]; if (!s) return;
        if (s.type === "build") { if (!st.picks || st.picks.length !== 3) st.picks = DEFAULT_PICKS.slice(); if (!st.song) st.song = "Test favorite"; }
        else if (s.type === "mix") { const pl = st.placed[s.r] = st.placed[s.r] || {}; REGIONS[s.r].chips.forEach((c, i) => { pl[i] = c[1]; }); st.done[s.id] = true; delete st.hint[s.id]; }
        else if (s.type === "check") { st.done[s.id] = true; delete st.hint[s.id]; }
        else if (s.type === "boss") { const B = bossOptions(); B.done = true; B.hint = ""; st.done.boss = true; }
        else if (s.type === "final") { if (st.ownStart == null) st.ownStart = 2; if (st.ownHow == null) st.ownHow = 1; if (!st.ownWhy) st.ownWhy = "Test proof"; }
        st.lockUntil = 0; save(); render();
      }
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}
})();
