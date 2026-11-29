// =====================================================================
//  PLAYLIST PASSPORT  (World History · Unit 3 · Day 4 · Pop Culture)
//  Standard: SS.9-12.WH.40 (how regions adopted and adapted pop culture since the 1990s)
//  Students build their own playlist (pick 3 of 5 music scenes + a song they like),
//  then visit each scene: mix the track (sort each ingredient: from outside or from home),
//  and stamp it (pick the trip-log line that proves adopt / adapt / flowing back).
//  Rival: a made-up bot says every playlist is turning into one song (cultural homogenization).
//  Boss: beat the bot with a fact from YOUR passport. Finish: compare two regions (the Day 4 exit ticket).
//  7 checks (3 mix boards + 3 stamps + 1 boss), 1 short write. About 20 minutes.
//  11-29 (Fynn: "way too much reading and overwhelming"): every line cut short, the stamp check uses the trip-log lines themselves (no second copy to read), no fact box on the last screen.
//  No scores shown to students; first-try data goes to the teacher dashboard (shared/turnin.js).
//  Built 2026-11-29 for Fynn ("Playlist Passport" picked over "Remix It").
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

  // ---------------- The five music scenes ----------------
  // log: [year, icon, text]. chips: [text, "out" | "home", hint that points back to the log, log line to light up].
  // check.right = the trip-log line that answers it; check.miss[i] explains why line i is wrong. On the stamp screen the 4 log lines are the choices (shuffled).
  const REGIONS = {
    kr: {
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
        ["2020", "🇺🇸", "BTS sings “Dynamite” <b>all in English</b>. #1 in the U.S."]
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
        stamp: "MOSTLY ADAPTS",
        reveal: "K-pop mostly <b>adapts</b> (U.S. beat + Korean twist). Sometimes it <b>adopts</b>."
      },
      win: ["“Gangnam Style” hit 1 billion views in Korean", "BTS went #1 singing all in English"]
    },
    pr: {
      flag: "🇵🇷", place: "Puerto Rico", genre: "Reggaeton", know: "Bad Bunny, Daddy Yankee",
      img: "San Juan - Cobblestones.jpg",
      cap: "Old San Juan, Puerto Rico",
      credit: "Photo: Wikimedia Commons (CC BY-SA 4.0)",
      taunt: "Reggaeton? Same hip-hop, new language.",
      beat: "Okay. That's not just copying.",
      log: [
        ["Early 1990s", "🇯🇲", "A <b>dancehall beat from Jamaica</b> reaches Puerto Rico."],
        ["1990s", "🎛️", "San Juan DJs <b>add Spanish rap</b>. Reggaeton is born."],
        ["2004", "⛽", "“Gasolina” becomes a hit around the world."],
        ["2020–2025", "🏆", "Bad Bunny, <b>singing in Spanish</b>, is Spotify's #1 artist 4 times."]
      ],
      chips: [
        ["Jamaican beat", "out", "Look at the early 1990s. Where's the beat from?", 0],
        ["Rapping", "out", "Rap came from hip-hop in New York.", 1],
        ["Spanish words", "home", "Puerto Ricans speak Spanish. Look at the 1990s.", 1],
        ["San Juan DJs", "home", "San Juan is in Puerto Rico.", 1]
      ],
      check: {
        ask: "Which line shows Puerto Rico <b>ADAPTING</b>, changing it to fit?",
        right: 1, miss: { 0: "That's the beat arriving. Nothing changed yet.", 2: "That's the song spreading out.", 3: "That's the music spreading out." },
        stamp: "ADAPTED",
        reveal: "Jamaica's beat + Spanish rap = <b>adapted</b>. Then the world sang in Spanish."
      },
      win: ["Bad Bunny is #1 in the world singing in Spanish", "Reggaeton's beat came from Jamaica"]
    },
    ng: {
      flag: "🇳🇬", place: "Nigeria", genre: "Afrobeats", know: "Burna Boy, Wizkid, Rema",
      img: "Lagos skyline.jpg",
      cap: "Lagos, Nigeria",
      credit: "Photo: Wikimedia Commons (CC BY-SA 2.0)",
      taunt: "Afrobeats? Sounds like U.S. R&B to me.",
      beat: "Wait, Americans copied THEM? Fine.",
      log: [
        ["1970s", "🎺", "Fela Kuti mixes <b>Nigerian highlife</b> with <b>American funk</b>."],
        ["2000s", "🎧", "Nigerian stars mix <b>hip-hop</b> with <b>Yoruba lyrics</b>."],
        ["2016", "🇺🇸", "Drake's “One Dance,” with Wizkid, <b>uses Afrobeats</b>. #1 in the U.S."],
        ["2024", "🏆", "The Grammys add an African music award."]
      ],
      chips: [
        ["American funk", "out", "Look at the 1970s. It says American.", 0],
        ["Hip-hop beats", "out", "Hip-hop came from the U.S.", 1],
        ["Yoruba lyrics", "home", "Yoruba is a Nigerian language.", 1],
        ["Highlife music", "home", "Look at the 1970s. It says Nigerian.", 0]
      ],
      check: {
        ask: "Which line shows <b>Americans ADOPTING</b> Nigeria's sound?",
        right: 2, miss: { 0: "Here Nigeria borrows from America. Flip it.", 1: "That's Nigeria mixing at home.", 3: "That's an award. Which line is a U.S. hit song?" },
        stamp: "ADAPTED, THEN ADOPTED",
        reveal: "It goes <b>both ways</b>. Nigeria adapted U.S. sounds. Then the U.S. adopted Afrobeats."
      },
      win: ["Americans copied Afrobeats for a #1 hit", "Afrobeats uses U.S. hip-hop beats"]
    },
    jp: {
      flag: "🇯🇵", place: "Japan", genre: "Anime songs", know: "YOASOBI, LiSA",
      img: "Akihabara Electric Town, Tokyo, 20240823 1617 5580.jpg",
      cap: "Akihabara, Tokyo",
      credit: "Photo: Wikimedia Commons (CC BY 4.0)",
      taunt: "Anime songs? Just rock with cartoons.",
      beat: "In JAPANESE? Okay, I didn't flatten that.",
      log: [
        ["1960s", "📺", "Every anime episode <b>starts with a theme song</b>."],
        ["1990s", "🎸", "Anime songs use <b>U.S. and British rock</b>, sung in <b>Japanese</b>."],
        ["2023", "🔤", "YOASOBI makes an <b>English version</b> of “Idol” for fans abroad."],
        ["2024", "📱", "Fans abroad stream anime <b>in Japanese</b>, with subtitles."]
      ],
      chips: [
        ["Rock guitars", "out", "Look at the 1990s. Rock came from the U.S. and Britain.", 1],
        ["Japanese lyrics", "home", "Japanese comes from Japan.", 1],
        ["Theme song every episode", "home", "Look at the 1960s. Whose anime?", 0],
        ["British band sound", "out", "Britain is outside Japan. Look at the 1990s.", 1]
      ],
      check: {
        ask: "Which line shows <b>fans abroad ADOPTING</b> anime, as it is?",
        right: 3, miss: { 0: "That's Japan's own tradition.", 1: "That's Japan adapting rock.", 2: "An English version is CHANGED. That's adapting." },
        stamp: "ADOPTED ABROAD",
        reveal: "Japan <b>adapted</b> rock. Fans abroad <b>adopt</b> anime as it is."
      },
      win: ["Fans abroad watch anime in Japanese", "Anime songs use U.S. and British rock"]
    },
    in: {
      flag: "🇮🇳", place: "India", genre: "Bollywood & Punjabi", know: "Diljit Dosanjh, movie hits",
      img: "Mumbai 03-2016 46 evening at Marine Drive.jpg",
      cap: "Mumbai, India, home of Bollywood",
      credit: "Photo: Wikimedia Commons (Free Art License)",
      taunt: "Indian music? Hip-hop took over there too.",
      beat: "Bhangra drums AND an Oscar? Ugh. Fine.",
      log: [
        ["1930s", "🎬", "Bollywood movies are full of <b>song-and-dance scenes</b>."],
        ["2000s", "🥁", "Punjabi <b>bhangra drums</b> get mixed with <b>hip-hop beats</b>."],
        ["2023", "🏆", "“Naatu Naatu,” sung <b>in Telugu</b>, wins an Oscar."],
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
      win: ["A song sung in Telugu won an Oscar", "Indian music uses hip-hop beats"]
    }
  };
  const ORDER = ["kr", "pr", "ng", "jp", "in"];
  const DEFAULT_PICKS = ["kr", "pr", "ng"];
  const ROOT = {
    img: "1520Sedgwick Avenue.jpg",
    credit: "Photo: Wikimedia Commons (CC BY-SA 2.0), 1520 Sedgwick Ave., Bronx"
  };
  const SONG_TAGS = [
    "🌍 Another country, as it is (adopted)",
    "🔀 A mix: global + local (adapted)",
    "🇺🇸 Started in the U.S., went global",
    "🔎 Not sure"
  ];

  // ---------------- State ----------------
  const fresh = () => ({ step: -1, name: "", song: "", picks: [], placed: {}, mixMiss: {}, mixShuffle: {}, done: {}, wrong: {}, optOrder: {}, boss: null, tag: null, writing: "", turnedIn: false, lockUntil: 0, hint: {} });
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
    $("nowPlaying").textContent = st.song ? "🎵 " + st.song : "";
    $("dots").innerHTML = steps().map((s, i) => `<li class="${i < st.step ? "done" : i === st.step ? "now" : ""}" title="${esc(s.short)}"></li>`).join("");
  }
  const photo = (file, cap) => `<figure class="photo"><img src="${IMG(file)}" alt="${esc(cap)}" loading="eager" onerror="this.parentNode.classList.add('noimg');this.remove()"><figcaption>${esc(cap)}</figcaption></figure>`;
  const strip = h => String(h).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&");
  function stopHead(r) {
    const R = REGIONS[r], n = picks().indexOf(r) + 1;
    return `<p class="kick">Stop ${n} of 3 · ${R.flag} ${R.place}</p><h2>${R.genre}</h2>${photo(R.img, R.cap)}<p class="credit">${R.credit}</p>`;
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
        <div class="passport"><span class="pp1">WORLD MUSIC</span><span class="ppglobe">🌍</span><span class="pp2">PASSPORT</span><span class="ppflags">🇰🇷🇵🇷🇳🇬🇯🇵🇮🇳</span></div>
        <span class="tstamp">ADOPTED? ADAPTED?</span>
      </div>
      <div class="tcopy">
        <p class="tk">World History · Unit 3 · Day 4</p>
        <h1>Playlist Passport</h1>
        <p class="hook">Where did your music really come from?</p>
        <ul class="how"><li><span>🎧</span>Pick 3 music scenes you like</li><li><span>🎚️</span>Mix each track</li><li><span>🤖</span>Beat the bot</li></ul>
        <p class="tchips"><span>⏱️ 20 min</span><span>🔍 7 quick checks</span><span>✏️ 1 short answer</span></p>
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
        ${taunt("Pick anything. I'll prove it's all turning into the same song.")}
      </div>
      <div class="card">
        <p class="kick">Step 1</p>
        <h2>Pick 3 music scenes <span class="pickn" id="pickN">(${chosen.size} of 3)</span></h2>
        <div class="tiles">${ORDER.map(r => { const R = REGIONS[r]; return `<button type="button" class="tile${chosen.has(r) ? " on" : ""}" data-r="${r}" aria-pressed="${chosen.has(r)}"><span class="fl" aria-hidden="true">${R.flag}</span><span><b>${R.genre}</b><small>${esc(R.know)}</small></span></button>`; }).join("")}</div>
        <div class="songrow"><label for="songBox">A song you like right now</label>
          <input id="songBox" maxlength="70" autocomplete="off" placeholder="Song and artist" value="${esc(st.song || "")}"></div>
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
        if (chosen.size !== 3) { $("buildMsg").textContent = "Pick 3 music scenes."; return; }
        if (song.length < 2) { $("buildMsg").textContent = "Add a song you like. Any song works."; $("songBox").focus(); return; }
      }
      const list = ORDER.filter(r => chosen.has(r));
      st.picks = list.length === 3 ? list : DEFAULT_PICKS.slice();
      st.song = song || st.song || "Test song";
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
        <p class="kick">🎚️ Mix the track</p>
        <h2>Did it come from 🌍 outside or 🏠 home?</h2>
        <div class="chips" id="chips">${st.mixShuffle[r].map(i => { const c = R.chips[i], p = placed[i]; return `<div class="chip${p ? " placed" : ""}" data-i="${i}"><span class="ct">${esc(c[0])}</span><span class="tag">${p === "out" ? "🌍 Outside" : "🏠 Home"}</span><button type="button" data-v="out">🌍 Outside</button><button type="button" data-v="home">🏠 Home</button></div>`; }).join("")}</div>
        <div class="wave${all ? " live" : ""}" aria-hidden="true">${Array.from({ length: 28 }, (_, k) => `<i style="animation-delay:${(k % 7) * 0.11}s"></i>`).join("")}</div>
        ${hint && !all ? `<p class="hint">🎧 ${esc(hint.text)}</p>` : ""}
        ${all ? `<div class="reveal"><span aria-hidden="true">💡</span><p>Outside sound + home twist = <b>adapting</b>. This mix is called <b>glocalization</b>.</p></div>${nextBtn("Stamp it →")}` : ""}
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
        const loose = st.mixShuffle[r].filter(k => !placed[k]), fixed = st.mixShuffle[r].filter(k => placed[k]);
        st.mixShuffle[r] = fixed.concat(shuffle(loose));
        save(); render();
        const el = app.querySelector(`.chip[data-i="${i}"]`); if (el) el.classList.add("shake");
      }
    });
    bindNext();
  }

  // ---------------- Stamp check (the trip log lines are the choices) ----------------
  const lockLeft = () => isTestT() ? 0 : Math.min(LOCK, Math.ceil(((st.lockUntil || 0) - Date.now()) / 1000));
  const lineBtn = (R, i, cls, dis) => `<button type="button" class="opt ${cls || ""}" data-i="${i}" ${dis ? "disabled" : ""}><span class="oy">${R.log[i][1]} ${esc(R.log[i][0])}</span>${esc(strip(R.log[i][2]))}</button>`;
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
        <p class="q">${C.ask}</p>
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
  function bossOptions() {
    if (st.boss && st.boss.opts) return st.boss;
    const p = picks();
    const winR = p[Math.floor(Math.random() * 3)];
    const others = p.filter(x => x !== winR);
    const opts = [
      { t: REGIONS[winR].win[0], ok: true, why: "" },
      { t: REGIONS[others[0]].win[1], ok: false, why: "True, but that helps the bot. It shows borrowing." },
      { t: REGIONS[others[1]].win[1], ok: false, why: "True, but that helps the bot. It shows borrowing." },
      { t: "Streaming spreads songs overnight", ok: false, why: "True, but fast spreading is what the bot is worried about." }
    ];
    st.boss = { winR, opts, order: shuffle([0, 1, 2, 3]), done: false, wrong: 0, hint: "" };
    save();
    return st.boss;
  }
  function boss() {
    const B = bossOptions(), p = picks();
    app.innerHTML = `<div class="screen">
      <div class="card boss">
        <p class="kick">Final boss</p>
        <div class="bigbot" aria-hidden="true">🤖</div>
        <p class="say">“Every playlist on Earth is turning into the <b>same song</b>.”</p>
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
        ${B.hint && !B.done ? `<p class="hint">🧭 ${esc(B.hint)} Look for a <b>local</b> language or sound winning big.</p>` : ""}
        ${B.done ? `${taunt("Ugh. Okay. But hip-hop beats ARE everywhere.", true)}
          <div class="reveal"><span aria-hidden="true">💡</span><p><b>Both are true.</b> Sounds spread everywhere, but places keep their own twist.</p></div>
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

  // ---------------- Final: compare two regions + turn in ----------------
  const NAMES = { kr: ["korea", "korean", "seoul", "k-pop", "kpop"], pr: ["puerto ric", "san juan", "reggaeton"], ng: ["nigeria", "lagos", "afrobeat"], jp: ["japan", "tokyo", "anime"], in: ["india", "mumbai", "bollywood", "punjab"] };
  const plain = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  function final() {
    const p = picks();
    const starter = `${REGIONS[p[0]].place} adapted music by ___, while ${REGIONS[p[1]].place} ___.`;
    app.innerHTML = `<div class="screen">
      <div class="card">
        <p class="kick">🛂 Your passport</p>
        <div class="stamps">${p.map(r => `<div class="pstamp"><span class="fl" aria-hidden="true">${REGIONS[r].flag}</span><b>${REGIONS[r].genre}</b><small>${esc(REGIONS[r].check.stamp)}</small></div>`).join("")}</div>
        <p class="tagq">🎵 “${esc(st.song)}.” Where's it from?</p>
        <div class="tagopts" id="tags">${SONG_TAGS.map((t, i) => `<button type="button" data-i="${i}" class="${st.tag === i ? "on" : ""}" aria-pressed="${st.tag === i}">${esc(t)}</button>`).join("")}</div>
        <p class="help">Just your best guess.</p>
      </div>
      <div class="card">
        <p class="kick">✏️ Exit ticket</p>
        <label for="w_compare">Compare 2 places from your passport. How did each one adopt or adapt music?</label>
        <textarea id="w_compare" placeholder="${esc(starter)}">${esc(st.writing || "")}</textarea>
        <p class="help">1–2 sentences. Use a fact from each place.</p>
        <p id="sendMsg" class="msg" role="status">${st.turnedIn ? "✓ Turned in. Your teacher can see your work." : ""}</p>
        <div class="next"><button type="button" class="ghost" id="starterBtn">Use the sentence starter</button><button type="button" class="go big" id="sendBtn" ${st.turnedIn ? "disabled" : ""}>${st.turnedIn ? "✓ Turned in" : "Turn in 📨"}</button></div>
      </div></div>`;
    app.querySelectorAll("#tags button").forEach(b => b.onclick = () => { st.tag = +b.dataset.i; save(); app.querySelectorAll("#tags button").forEach(x => { x.classList.toggle("on", +x.dataset.i === st.tag); x.setAttribute("aria-pressed", +x.dataset.i === st.tag); }); });
    const box = $("w_compare");
    box.addEventListener("input", () => { st.writing = box.value; save(); });
    $("starterBtn").onclick = () => { if (!box.value.trim()) { box.value = starter; st.writing = starter; save(); } box.focus(); const i = box.value.indexOf("___"); if (i >= 0) box.setSelectionRange(i, i + 3); };
    $("sendBtn").onclick = send;
  }

  async function send() {
    const msg = $("sendMsg"), box = $("w_compare"), v = (box.value || "").trim();
    const bad = t => { msg.textContent = t; msg.className = "msg bad"; };
    if (!isTestT()) {
      if (st.tag == null) return bad("Tap where your song is from (left side).");
      if (window.classJunkStop) { const junk = window.classJunkStop(box, { starter: REGIONS[picks()[0]].place + " adapted music by", source: "from your passport" }); if (junk) { msg.textContent = junk; msg.className = "msg"; return; } }
      if (/_{2,}/.test(v)) return bad("Fill in the blanks (___) with your own words.");
      if (v.length < 70) return bad("Write a little more: 1–2 full sentences about two places.");
      const named = Object.keys(NAMES).filter(k => NAMES[k].some(w => plain(v).includes(w)));
      if (named.length < 2) return bad("Name two places from your passport (like " + REGIONS[picks()[0]].place + " and " + REGIONS[picks()[1]].place + ").");
      if (!/adapt|adopt|mix|chang|own|twist|as it is|same|borrow|kept|local/.test(plain(v))) return bad("Say HOW each place adopted or adapted (mixed, changed, kept it the same…).");
    }
    if (typeof window.classTurnIn !== "function") { bad("Turn-in isn't working right now. Keep this page open and tell your teacher."); return; }
    const p = picks();
    const answers = { "Standard": STANDARD };
    answers["Playlist (3 picks)"] = p.map(r => REGIONS[r].genre + " (" + REGIONS[r].place + ")").join(" · ");
    answers["Their song"] = st.song;
    answers["Their song's passport (their guess)"] = st.tag == null ? "" : SONG_TAGS[st.tag];
    p.forEach(r => {
      const m = st.mixMiss[r] || 0, w = st.wrong["stamp-" + r] || 0;
      answers["WH.40 · Mix: " + REGIONS[r].genre] = m ? "sorted after " + m + " wrong " + (m === 1 ? "try" : "tries") : "first try";
      answers["WH.40 · Stamp: " + REGIONS[r].genre] = REGIONS[r].log[REGIONS[r].check.right][0] + ": " + strip(REGIONS[r].log[REGIONS[r].check.right][2]) + (w ? " (after " + w + " wrong " + (w === 1 ? "try" : "tries") + ")" : " (first try)");
    });
    const B = st.boss || {};
    answers["WH.40 · Beat the bot (homogenization)"] = (B.opts ? B.opts[0].t : "") + (B.wrong ? " (after " + B.wrong + " wrong " + (B.wrong === 1 ? "try" : "tries") + ")" : " (first try)");
    answers["Writing: compare two regions"] = v;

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
        if (!st.song) st.song = "Test song";
        st.step = i; st.lockUntil = 0; save(); render();
      },
      solve: () => {
        const s = steps()[Math.max(0, Math.min(st.step, TOTAL - 1))]; if (!s) return;
        if (s.type === "build") { if (!st.picks || st.picks.length !== 3) st.picks = DEFAULT_PICKS.slice(); if (!st.song) st.song = "Test song"; }
        else if (s.type === "mix") { const pl = st.placed[s.r] = st.placed[s.r] || {}; REGIONS[s.r].chips.forEach((c, i) => { pl[i] = c[1]; }); st.done[s.id] = true; delete st.hint[s.id]; }
        else if (s.type === "check") { st.done[s.id] = true; delete st.hint[s.id]; }
        else if (s.type === "boss") { const B = bossOptions(); B.done = true; B.hint = ""; st.done.boss = true; }
        else if (s.type === "final") { if (st.tag == null) st.tag = 0; }
        st.lockUntil = 0; save(); render();
      }
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}
})();
