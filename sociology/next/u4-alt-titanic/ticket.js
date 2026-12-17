// =====================================================================
//  Sociology Unit 4 Day 2 · Titanic · "Your Ticket" (Fynn 12-15)
//  Fynn: "take out the hunger games thing and make the titanic one more interesting and longer" and
//  "they get a ticket and go through as a person on the titanic ... whatever it took out of there topic wise
//  for the standards needs to go into this". The Hunger Games part taught core vs. periphery, life chances,
//  a head start, and absolute vs. relative poverty, so "Your Night" teaches those four on the real ship.
//
//  How it works:
//  - Step 1 (after the title): the student draws a ticket. It belongs to one of 8 real passengers.
//    The draw uses the real ticket counts (325 first, 285 second, 706 third), so about half the class
//    gets third class, and inside each class the lived/died mix is close to the real odds.
//    The ticket is saved per student name on this device, so "Start over" can't re-roll a better class.
//  - "Your Night" (after Chapter 5): 5 screens told through the student's own passenger.
//  Fynn 12-15 (after the preview): "cut it to be 35 minutes, no writing questions and publish". Class or Luck (N6) is
//  kept below but not used.
//  - Test T. can switch to any of the 8 passengers on the ticket screen.
//  No photos of the passengers themselves (real people): the boarding pass is drawn with CSS, and the
//  scenes reuse this page's real 1911-12 ship photos in img/.
//
//  Facts checked 12-15 (Encyclopedia Titanica, Wikipedia, mollybrown.org, the British inquiry numbers):
//  fares (Astor group £247 10s 6d; Brown £27 14s 5d; Collyer family £26 5s; Beesley £13; Daly £7 15s;
//  Ayoub £7 4s 7d; Gerios Youssiff £7 4s 7d; Sage family of 11 £69 11s); cabins (Brown B4, Astor C62/64);
//  boats (Brown 6, Madeleine Astor 4, Beesley 13, Charlotte + Marjorie Collyer 14, Daly onto upturned
//  collapsible B); survival 62% / 41% / 25%; children 5 of 6 (1st), 24 of 24 (2nd), about 1 in 3 (3rd);
//  third class at both ends of the ship, kept off the boat deck and A deck; gates kept for US immigration
//  rules (the British inquiry said third class was not locked in; historians still argue).
//  Banoura Ayoub's age differs by source (14 to 17), so the page says "a teenager".
// =====================================================================
(function () {
  "use strict";
  const EASY = !!window.TK_EASY;
  const E = (reg, easy) => (EASY && easy != null ? easy : reg);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const isT = () => { try { return !!(window.classIsTestT && window.classIsTestT()); } catch (e) { return false; } };

  // ---------- the 8 real passengers ----------
  // w = draw weight inside the class (first: 3 lived / 2 died ≈ 60%; second: 2 / 3 ≈ 40%; third: 1+1 / 3+3 = 25%)
  const P = [
    { id: "brown", cls: 1, w: 3, lived: true, name: "Margaret “Molly” Brown", short: "Margaret", age: "44", from: "Denver, Colorado, USA",
      job: E("Rich from her husband's gold mine", "Rich from her husband's gold mine"), fare: "£27 14s 5d", going: E("Home to Denver. Her grandson is sick.", "Home. Her grandson is sick."),
      at: E('Margaret is in cabin B4, just two floors below the lifeboats.', 'Margaret is in cabin B4, just two floors below the lifeboats.'),
      cabin: E("Cabin B4, two floors below the lifeboats", "Cabin B4, two floors below the lifeboats"),
      story: E("Margaret was born poor, in a three-room cottage in Hannibal, Missouri. Her parents were immigrants from Ireland. As a girl, she worked in a tobacco factory. In 1893, her husband struck gold in Colorado, and the family got rich fast.",
               "Margaret was born poor in Hannibal, Missouri. Her parents came from Ireland. As a girl, she worked in a tobacco factory. Then her husband found gold, and the family got rich fast."),
      night: E("Margaret helps other women put on life belts and get to the boats. She doesn't climb in herself.",
               "Margaret helps other women get to the boats. She doesn't get in herself."),
      fate: E("A crewman grabs Margaret and puts her in lifeboat 6. The boat has room for 65 people, but it leaves with about two dozen. Margaret rows for hours and begs the man in charge to go back for people in the water. He says no. She lives, and later raises money for poor families who lost everything.",
              "A crewman puts Margaret in lifeboat 6. It has room for 65 people but leaves with about 24. She rows for hours and asks to go back for people in the water. The man in charge says no. She lives.") },
    { id: "astor", cls: 1, w: 2, lived: false, name: "John Jacob Astor IV", short: "John Jacob", age: "47", from: "New York City, USA",
      job: E("Builds hotels. Richest man on board.", "Builds hotels. Richest man on board."), fare: E("£247 10s 6d (for him, his wife, and 3 workers)", "£247 10s 6d (for 5 people)"), going: E("Home to New York with his wife, Madeleine, 18, who is expecting a baby.", "Home to New York with his wife, Madeleine, 18. She is going to have a baby."),
      at: E('John Jacob and Madeleine are in a suite on C deck. The boats are a short walk up the Grand Staircase.', 'John Jacob is in a suite on C deck. The boats are a short walk up the big staircase.'),
      cabin: E("A suite on C deck, a short walk up the Grand Staircase", "A suite on C deck, near the big staircase"),
      story: E("John Jacob was born into one of the richest families in America. His great-grandfather made the family fortune. He was worth about $87 million, and his family owned big pieces of New York City.",
               "John Jacob was born into one of the richest families in America. He was worth about $87 million. His family owned big parts of New York City."),
      night: E("John Jacob helps Madeleine, who is five months pregnant, into lifeboat 4. He asks if he may go with her because of the baby.",
               "John Jacob helps Madeleine into lifeboat 4. She is pregnant. He asks if he can go with her."),
      fate: E("The officer says no men may go yet. John Jacob steps back and stays on the ship. He dies. His body is found a week later. Madeleine lives, and their son is born in August.",
              "The officer says no men yet. John Jacob stays on the ship. He dies. Madeleine lives. Their son is born in August.") },
    { id: "beesley", cls: 2, w: 2, lived: true, name: "Lawrence Beesley", short: "Lawrence", age: "34", from: "London, England",
      job: E("Science teacher", "Science teacher"), fare: "£13", going: E("To Toronto, Canada, to visit his brother", "To Canada, to see his brother"),
      at: E('Lawrence is reading in bed on D deck when he feels the ship shake.', 'Lawrence is reading in bed when he feels the ship shake.'),
      cabin: E("A second-class cabin on D deck, in the middle of the ship", "A second-class cabin on D deck, in the middle of the ship"),
      story: E("Lawrence went to Cambridge University on a scholarship and teaches science at a school in London. He is traveling alone.",
               "Lawrence went to a top college and teaches science in London. He is traveling alone."),
      night: E("Lawrence goes up on deck to see what happened. He waits near the boats as they fill up.",
               "Lawrence goes up on deck. He waits near the boats as they fill up."),
      fate: E("Lifeboat 13 is being lowered with room to spare. A crewman calls for more women, finds none nearby, and tells Lawrence to jump in. He does. He lives, and nine weeks later he publishes a book about that night.",
              "Lifeboat 13 still has room. A crewman tells Lawrence to jump in. He does. He lives, and later writes a book about it.") },
    { id: "collyer", cls: 2, w: 3, lived: false, name: "Harvey Collyer", short: "Harvey", age: "31", from: "Bishopstoke, England",
      job: E("Ran a small grocery store", "Ran a small grocery store"), fare: E("£26 5s (for him, his wife, and his daughter)", "£26 5s (for 3 people)"), going: E("To a fruit farm in Payette, Idaho, with his wife, Charlotte, and daughter, Marjorie, 8", "To a fruit farm in Idaho with his wife and his daughter, 8"),
      at: E('The Collyers are in their second-class cabin, below first class.', 'The Collyers are in their second-class cabin, below first class.'),
      cabin: E("A second-class cabin, below first class", "A second-class cabin, below first class"),
      story: E("Harvey sold his shop. Friends had done well on a fruit farm in Idaho, and the family hoped the dry air would help Charlotte's health. Harvey is carrying the family's savings in cash.",
               "Harvey sold his shop. Friends did well on a fruit farm in Idaho. The family is carrying all their savings."),
      night: E("Harvey brings Charlotte and Marjorie up to the boat deck and helps them into lifeboat 14.",
               "Harvey helps his wife and daughter into lifeboat 14."),
      fate: E("Men are told to wait. Harvey stays on deck so his wife and daughter can go. He dies. Charlotte and Marjorie live, but the family's savings are gone, and they go back to England.",
              "Men are told to wait. Harvey stays on deck. He dies. His wife and daughter live, but their money is gone.") },
    { id: "daly", cls: 3, w: 1, lived: true, name: "Eugene Daly", short: "Eugene", age: "29", from: "Athlone, Ireland",
      job: E("Weaver at a wool mill. Plays the Irish bagpipes.", "Makes cloth at a wool mill. Plays bagpipes."), fare: "£7 15s", going: E("To New York, to start a new life", "To New York, for a new life"),
      at: E('A strange screeching noise wakes Eugene in his bunk, far down in the ship.', 'A loud noise wakes Eugene in his bunk, far down in the ship.'),
      cabin: E("A third-class bunk room at the far end of the ship, many floors down", "A bunk room at the end of the ship, many floors down"),
      story: E("Eugene saved for years to buy this ticket. As the ship left Ireland, he stood on the third-class deck and played a sad Irish song on his pipes.",
               "Eugene saved for years to buy this ticket. When the ship left Ireland, he played a sad song on his pipes."),
      night: E("Eugene helps two women from his town find their way up to the boats. Then, near the end, he tries to help free one of the last folding boats.",
               "Eugene helps two women from his town get up to the boats. Then he tries to help free one of the last boats."),
      fate: E("The water rises over the deck, and Eugene jumps into the freezing sea. He finds a folding boat floating upside down and pulls himself onto it. Hours later, a lifeboat picks him up. He lives, one of the lucky few third-class men.",
              "Eugene jumps into the freezing water. He climbs onto a boat that is floating upside down. Hours later, a lifeboat picks him up. He lives.") },
    { id: "ayoub", cls: 3, w: 1, lived: true, name: "Banoura Ayoub", short: "Banoura", age: E("A teenager", "A teen"), from: E("Kafr Abaida, in today's Lebanon", "A village in today's Lebanon"),
      job: E("A student. She speaks no English.", "Student. Speaks no English."), fare: "£7 4s 7d", going: E("To join family in North America", "To join family in North America"),
      at: E('Banoura is asleep far down in the ship. Her cousins check on the noise and tell her to go back to sleep.', 'Banoura is asleep far down in the ship. Her cousins tell her to go back to sleep.'),
      cabin: E("A third-class cabin at the far end of the ship, many floors down", "A cabin at the end of the ship, many floors down"),
      story: E("Banoura comes from a mountain village. In 1912, it was part of Syria, ruled by the Ottoman Empire. She left her parents behind and is traveling with cousins.",
               "Banoura comes from a mountain village. In 1912, it was part of Syria, ruled by the Ottoman Empire. She is traveling with cousins."),
      night: E("Later, water is in the halls, and everyone below knows something is very wrong. Banoura and her cousins try to find the way up.",
               "Later, there is water in the halls. Banoura and her cousins try to find the way up."),
      fate: E("Her relatives push Banoura up and toward the boats, and a cousin pulls her by the hand into one. She lives. Several of the men in her group do not. She marries in America that fall and lives to 1970.",
              "Her family pushes Banoura toward the boats, and she gets in. She lives. Some of the men in her group do not.") },
    { id: "sage", cls: 3, w: 3, lived: false, name: "Frederick Sage", short: "Frederick", age: "16", from: "Peterborough, England",
      job: E("Cook", "Cook"), fare: E("£69 11s (for all 11 people in his family)", "£69 11s (for all 11 in his family)"), going: E("To a new family farm in Jacksonville, Florida", "To a new family farm in Florida"),
      at: E('The 11 Sages are spread across third-class cabins at the far end of the ship, many floors down.', 'The 11 Sages are in third-class cabins at the end of the ship, many floors down.'),
      cabin: E("A third-class cabin at the far end of the ship, many floors down", "A cabin at the end of the ship, many floors down"),
      story: E("Frederick is one of nine kids. His dad saved up and bought land in Florida. The family was booked on a different ship, but a coal strike canceled it, so they switched to the Titanic.",
               "Frederick is one of nine kids. His dad bought land in Florida. A coal strike canceled their first ship, so they switched to the Titanic."),
      night: E("Moving a family of 11 up from the bottom of the ship takes time. Accounts from that night say the Sages reached the deck near the very end.",
               "Moving 11 people up from the bottom takes time. Accounts say they got to the deck near the end."),
      fate: E("By the time the Sages reach the deck, the boats are gone. All 11 of them die, the biggest family lost on the Titanic.",
              "When they get up top, the boats are gone. All 11 die.") },
    { id: "gerios", cls: 3, w: 3, lived: false, name: "Gerios Youssiff", short: "Gerios", age: "45", from: E("Hardin, in today's Lebanon", "A village in today's Lebanon"),
      job: E("Not written down. The records don't say.", "The records don't say."), fare: "£7 4s 7d", going: E("To Wilkes-Barre, Pennsylvania, with others from his village", "To Pennsylvania, with others from his village"),
      at: E('Gerios is in a third-class cabin at the far end of the ship, many floors down.', 'Gerios is in a third-class cabin at the end of the ship, many floors down.'),
      cabin: E("A third-class cabin at the far end of the ship, many floors down", "A cabin at the end of the ship, many floors down"),
      story: E("Gerios comes from Hardin, a village that was part of Syria under the Ottoman Empire in 1912. A group of people from his village is traveling together to start over in Pennsylvania.",
               "Gerios comes from a village that was part of Syria in 1912. A group from his village is going to Pennsylvania together."),
      night: E("No one wrote down what Gerios did that night. Like hundreds of third-class men, he had to find his way up from the bottom of the ship.",
               "No one wrote down what Gerios did that night. He had to find his way up from the bottom of the ship."),
      fate: E("Gerios dies. Most third-class men did. For many of them, we know almost nothing except a name, an age, and a ticket price. That is part of the story too.",
              "Gerios dies. Most third-class men did. For many, we only know a name, an age, and a ticket price.") }
  ];
  const CLS_W = { 1: 325, 2: 285, 3: 706 };   // real ticket counts (British inquiry, Real record 2)
  const CLS_NAME = { 1: "First class", 2: "Second class", 3: "Third class" };
  const ODDS = { 1: E("about 6 in 10 lived", "about 6 in 10 lived"), 2: E("about 4 in 10 lived", "about 4 in 10 lived"), 3: E("only about 1 in 4 lived", "only about 1 in 4 lived") };

  // ---------- the student's ticket ----------
  const KEY = "socnext-u4-alt-titanic-ticket";
  const who = () => { try { const s = window.__u3 && window.__u3.state; return (s && s.name || "anon").trim().toLowerCase(); } catch (e) { return "anon"; } };
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { return {}; } };
  const write = m => { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} };
  function draw() {
    let total = 0; for (const c in CLS_W) total += CLS_W[c];
    let r = Math.random() * total, cls = 3;
    for (const c of [1, 2, 3]) { if (r < CLS_W[c]) { cls = c; break; } r -= CLS_W[c]; }
    const pool = P.filter(p => p.cls === cls), sum = pool.reduce((a, p) => a + p.w, 0);
    let k = Math.random() * sum;
    for (const p of pool) { if (k < p.w) return p.id; k -= p.w; }
    return pool[0].id;
  }
  const drawn = () => !!read()[who()];
  function mine() {   // lazy: if a student somehow skips the draw, they still get a ticket
    const m = read(), n = who();
    if (!m[n] || !P.some(p => p.id === m[n])) { m[n] = draw(); write(m); }
    return P.find(p => p.id === m[n]);
  }
  function setMine(id) { const m = read(); m[who()] = id; write(m); }

  // ---------- look ----------
  document.head.insertAdjacentHTML("beforeend", `<style>
  .tk{position:relative;border-radius:18px;background:#fffdf6;border:3px solid #d9cfb2;box-shadow:0 8px 24px #0002;overflow:hidden;font-family:system-ui,sans-serif}
  .tk .tkband{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 16px;color:#fff;font-weight:900;letter-spacing:.08em;font-size:.82rem;text-transform:uppercase}
  .tk.c1 .tkband{background:linear-gradient(90deg,#7a5a12,#b8891e)} .tk.c2 .tkband{background:linear-gradient(90deg,#1c4e80,#3d78b5)} .tk.c3 .tkband{background:linear-gradient(90deg,#7a1f1f,#a83a2e)}
  .tk .tkbody{padding:12px 16px 10px;display:grid;grid-template-columns:1fr auto;gap:4px 14px}
  .tk .tkname{grid-column:1/-1;font:700 1.55rem/1.15 Georgia,serif;margin:0 0 4px;color:#1d1d1d}
  .tk dl{grid-column:1/-1;display:grid;grid-template-columns:auto 1fr;gap:3px 12px;margin:0}
  .tk dt{font-weight:900;font-size:.74rem;letter-spacing:.08em;text-transform:uppercase;color:#7b6f55;padding-top:3px}
  .tk dd{margin:0;font-weight:650;font-size:1.02rem;color:#222}
  .tk .tkfoot{border-top:2px dashed #d9cfb2;padding:7px 16px;font-size:.78rem;color:#6d6550;font-weight:650}
  .tk .tkcls{font-size:1.25rem;letter-spacing:.02em;text-transform:none}
  .tkmini{display:flex;align-items:center;gap:10px;border-radius:12px;padding:8px 12px;margin:0 0 10px;font:800 .98rem system-ui,sans-serif;color:#fff}
  .tkmini.c1{background:#9a7418}.tkmini.c2{background:#2b62a0}.tkmini.c3{background:#93302a}
  .tkmini small{font-weight:700;opacity:.9}
  .tkcover{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:300px;border-radius:18px;border:3px dashed #c9bd9b;background:repeating-linear-gradient(45deg,#fbf6e8,#fbf6e8 12px,#f5edd6 12px,#f5edd6 24px);text-align:center;padding:20px}
  .tkcover .env{font-size:4rem;line-height:1}
  .tkcover p{font:700 1.05rem/1.4 system-ui,sans-serif;margin:0;max-width:340px}
  .tkdraw{font:900 1.2rem system-ui,sans-serif;padding:12px 26px;border-radius:14px;border:0;background:var(--a,#1c4e80);color:#fff;cursor:pointer;box-shadow:0 4px 0 #0003}
  .tkdraw:active{transform:translateY(2px);box-shadow:0 2px 0 #0003}
  .tk.flip{animation:tkflip .6s ease-out}
  @keyframes tkflip{0%{transform:rotateY(90deg) scale(.9);opacity:0}100%{transform:none;opacity:1}}
  .tktest{margin-top:10px;font:700 .8rem system-ui,sans-serif;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
  .tktest button{font:700 .78rem system-ui,sans-serif;border:1px solid #bbb;background:#fff;border-radius:8px;padding:3px 8px;cursor:pointer}
  .tkfate{border-radius:14px;padding:10px 14px;margin:0 0 8px;font-weight:700}
  .tkfate.lived{background:#e3f8ea;border:2px solid #9fdcb6}.tkfate.died{background:#eceff3;border:2px solid #b9c2cc}
  .tkfate .tkbig{display:block;font-size:1.15rem;font-weight:900;margin-bottom:3px}
  .tkbars{display:grid;gap:7px;margin:8px 0 4px}
  .tkbar{display:grid;grid-template-columns:108px 1fr 46px;align-items:center;gap:8px;font:800 .9rem system-ui,sans-serif}
  .tkbar .tr{display:block;height:20px;border-radius:10px;background:#e8e3d4;overflow:hidden}
  .tkbar .fl{display:block;height:100%;border-radius:10px}
  .tkbar.c1 .fl{background:#b8891e}.tkbar.c2 .fl{background:#3d78b5}.tkbar.c3 .fl{background:#a83a2e}
  .tkbar.you{outline:3px solid #222;outline-offset:3px;border-radius:8px}
  .bookpage.tkn figure img{max-height:120px}
  .bookpage .tkyou{font:650 1.02rem/1.55 system-ui,sans-serif;background:#f4efe1;border-left:5px solid var(--a);border-radius:8px;padding:8px 12px;margin:0 0 10px}
  .bookpage .tkyou b{display:block;font-size:.74rem;letter-spacing:.1em;text-transform:uppercase;color:var(--a);margin-bottom:2px}
  </style>`);

  function pass(p, flip) {
    return `<div class="tk c${p.cls}${flip ? " flip" : ""}" aria-label="Your boarding pass">
      <div class="tkband"><span>R.M.S. Titanic · April 10, 1912</span><span class="tkcls">${CLS_NAME[p.cls]}</span></div>
      <div class="tkbody"><p class="tkname">${esc(p.name)}</p>
        <dl><dt>Age</dt><dd>${esc(p.age)}</dd><dt>From</dt><dd>${esc(p.from)}</dd><dt>Work</dt><dd>${esc(p.job)}</dd>
          <dt>Paid</dt><dd>${esc(p.fare)}</dd><dt>Going</dt><dd>${esc(p.going)}</dd><dt>Sleeps</dt><dd>${esc(p.cabin)}</dd></dl></div>
      <div class="tkfoot">${E("🎟️ A real passenger. Real ticket price from the 1912 passenger records. (Pass made for this class.)", "🎟️ A real passenger. Real ticket price from 1912.")}</div></div>`;
  }
  const mini = p => `<div class="tkmini c${p.cls}">🎟️ <span>${E("Your ticket", "You")}: ${esc(p.name)} <small>· ${CLS_NAME[p.cls]} · ${esc(p.from)}</small></span></div>`;
  const you = (title, html) => `<p class="tkyou"><b>${esc(title)}</b>${html}</p>`;
  const testRow = () => isT() ? `<div class="tktest">🧪 Test T. · switch ticket: ${P.map(p => `<button type="button" data-tkset="${p.id}">${esc(p.short)} (${p.cls})</button>`).join("")}</div>` : "";
  const fig = (src, title, by, page) => `<figure><img src="${src}" alt="${esc(title)}" loading="lazy"><figcaption>Photo: ${esc(title)}. By ${esc(by)}, <a href="${page}" target="_blank" rel="noopener">Public domain, Wikimedia Commons</a>.</figcaption></figure>`;
  const IMG = {
    ship: fig("img/p1.jpg", "The Titanic leaving Southampton, England, April 10, 1912", "F. G. O. Stuart", "https://commons.wikimedia.org/wiki/File:RMS_Titanic_3.jpg"),
    third: fig("img/p3.jpg", "A drawing of the third-class general room on the Olympic and Titanic, about 1911", "White Star Line", "https://commons.wikimedia.org/wiki/File:Period_Illustration_of_Olympic_and_Titanic_3rd_Class_General_Room.jpg"),
    stairs: fig("img/p4.jpg", "The first-class Grand Staircase on the Olympic, the Titanic's sister ship, 1911", "William H. Rau", "https://commons.wikimedia.org/wiki/File:Grand_Staircase_aboard_the_RMS_Olympic_%28William_H._Rau_1911%29.jpg"),
    boats: fig("img/p5.jpg", "The Titanic's lifeboats hanging on the rescue ship Carpathia, April 1912", "The New York Times", "https://commons.wikimedia.org/wiki/File:Carpathia_-_Titanic_lifeboats.jpg")
  };
  const book = (chap, h, inner) => `<div class="bookpage tkn"><p class="chap">${esc(chap)}</p><h3>${esc(h)}</h3>${inner}</div>`;

  // ---------- Test T. switcher + the Draw button (the engine draws the screens; these are page-level clicks) ----------
  document.addEventListener("click", e => {
    const d = e.target.closest && e.target.closest("[data-tkdraw]");
    if (d) {
      const p = mine();
      const host = d.closest(".tkhost"); if (host) host.innerHTML = pass(p, true) + testRow();
      const nb = document.getElementById("nextBtn"); if (nb) nb.disabled = false;
      return;
    }
    const t = e.target.closest && e.target.closest("[data-tkset]");
    if (t && isT()) { setMine(t.dataset.tkset); const host = t.closest(".tkhost"); if (host) host.innerHTML = pass(mine(), true) + testRow(); }
  });
  // Next stays off on the ticket screen until the student draws (Test T. never waits).
  try {
    new MutationObserver(() => {
      if (!document.querySelector("[data-tkdraw]")) return;
      const nb = document.getElementById("nextBtn");
      if (nb && !isT() && !drawn()) nb.disabled = true;
    }).observe(document.documentElement, { childList: true, subtree: true });
  } catch (e) {}

  // ---------- step 1: draw your ticket ----------
  const DRAW = {
    kind: "info", id: "t0", label: "Your ticket", kicker: E("Before you open the book", "Before you read"), title: E("Draw Your Ticket", "Draw Your Ticket"),
    get left() {
      return `<div class="tkhost">${drawn() ? pass(mine()) : `<div class="tkcover"><span class="env" aria-hidden="true">✉️</span>
        <p>${E("One ticket. A real person who sailed on the Titanic.", "One ticket. A real person on the Titanic.")}</p>
        <button type="button" class="tkdraw" data-tkdraw>🎟️ Draw my ticket</button></div>`}${testRow()}</div>`;
    },
    right: `<span class="tag">${E("How this works", "How it works")}</span>
      <p class="qt">${E("It's April 10, 1912. You're boarding the Titanic.", "It's April 10, 1912. You're getting on the Titanic.")}</p>
      <p class="opinion">${E("Tap <b>Draw my ticket</b>. You get one of the real people on board. The draw uses the real numbers: about half the people on the ship had third-class tickets.", "Tap <b>Draw my ticket</b>. You get a real person who was on board. About half the people on the ship had third-class tickets.")}</p>
      <p class="opinion">${E("You don't get to pick. Most people don't pick the layer they're born into, either.", "You don't get to pick. Most people don't pick the layer they're born into, either.")}</p>
      <p class="opinion">${E("First, read the story. Then you'll live the night of April 14 as your passenger.", "First, read the story. Then you'll live the night of April 14 as your passenger.")}</p>`,
    nextLabel: E("Open the book", "Open the book")
  };

  // ---------- Your Night ----------
  const ME = () => mine();
  const N1 = {
    kind: "q", id: "n1", label: "Your night: core and periphery", std: "Soc.12", kicker: E("Your Night · 1 of 5", "Your Night · 1 of 5"), title: E("Where You Came From", "Where You Came From"), tag: "Use the idea",
    get left() {
      const p = ME();
      return mini(p) + book("Your Night · Part 1", E("Where You Came From", "Where You Came From"),
        IMG.ship + you(E("Your passenger", "You"), esc(p.story)) +
        `<p>{{In 1912, the United States and Britain were rich countries, full of factories, banks, and big cities.}} {{Most first-class passengers lived in rich cities in America and Europe.}}</p>
         <p>[[${E("Many third-class passengers came from poorer farm villages, in places like Ireland, Sweden, and what is now Lebanon.", "Many third-class passengers came from poorer farm villages, like in Ireland, Sweden, and today's Lebanon.")}]] [+${E("They were crossing the ocean to sell their work in America's factories, mines, and farms.", "They were going to America to work in its factories, mines, and farms.")}+]</p>`);
    },
    q: E("Sociologists say some places are the core: rich, and in charge of money and trade. Others are the periphery: poorer, selling raw goods and cheap work. Which way were many third-class passengers moving?",
         "Core = rich places that run money and trade. Periphery = poorer places that sell cheap work. Which way were many third-class passengers moving?"),
    choices: ["From the periphery to the core, to find jobs", "From the core to the periphery, to work cheap land", "From one core country to another, on vacation", "From the periphery to the periphery, to leave cities"],
    answer: 0, proof: "Tap the sentence on the page that proves it.", proofHint: E("Find where many third-class passengers came from.", "Find where many third-class passengers came from."),
    hint: E("Where did they come from, and where were they going? Which one is rich?", "Where did they start? Where were they going? Which one is rich?"),
    why: E("That's the core and the periphery. People from poorer places moved toward the rich core to sell their work. Stratification isn't just inside one country. The whole world is layered too.",
           "That's core and periphery. People from poorer places moved to the rich core to work. The whole world has layers, not just one ship.")
  };
  const N2 = {
    kind: "q", id: "n2", label: "Your night: relative poverty", std: "Soc.12", kicker: "Your Night · 2 of 5", title: E("Your Deck", "Your Deck"), tag: "Use the idea",
    get left() {
      const p = ME();
      return mini(p) + book("Your Night · Part 2", E("Your Deck", "Your Deck"),
        IMG.third + you(E("Where you sleep", "Where you sleep"), esc(p.cabin) + ".") +
        `<p>{{${E("Third-class cabins had electric lights and running water.", "Third-class cabins had lights and running water.")}}} [[${E("Third class ate three meals a day in its own dining room.", "Third class ate three meals a day in its own dining room.")}]] [+${E("For many third-class passengers, the ship was nicer than what they had at home.", "For many in third class, the ship was nicer than their home.")}+]</p>
         <p>{{${E("Up top, first class had a swimming pool, a gym, and fancy meals with many courses.", "Up top, first class had a pool, a gym, and fancy meals.")}}} {{${E("The best first-class suites even had their own private deck.", "The best first-class rooms had their own private deck.")}}}</p>`);
    },
    q: E("Absolute poverty means not having enough for basics, like food. Relative poverty means having the basics, but much less than others around you. Which fits third class ON the ship?",
         "Absolute poverty = not enough for basics, like food. Relative poverty = you have the basics, but much less than others. Which fits third class ON the ship?"),
    choices: ["Relative poverty: fed and housed, but far below first class", "Absolute poverty: no food or beds on the whole trip", "No poverty at all: everyone on board had the same rooms", "Absolute poverty: they had to sleep outside on deck"],
    answer: 0, proof: E("Tap the sentence that proves third class had the basics.", "Tap the sentence that proves they had the basics."), proofHint: E("Look for food or a home.", "Look for food or home."),
    hint: E("Did third class have food and a bed? Then compare them to first class.", "Did they have food and a bed? Now compare to first class."),
    why: E("That's relative poverty. Third class had food and a bed, so it wasn't absolute poverty on board. But next to a pool, a gym, and private decks, they had far less. Poverty depends on who you're compared to.",
           "That's relative poverty. They had food and beds. But next to first class, they had much less.")
  };
  const N3 = {
    kind: "q", id: "n3", label: "Your night: a head start", std: "Soc.12", kicker: "Your Night · 3 of 5", title: "11:40 PM", tag: "Think like a sociologist",
    get left() {
      const p = ME();
      return mini(p) + book("Your Night · Part 3", E("11:40 PM: The Iceberg", "11:40 PM: The Iceberg"),
        IMG.stairs + you(E("Where you are", "Where you are"), esc(p.at)) +
        `<p>{{At 11:40 PM on April 14, the Titanic hits an iceberg.}} {{The lifeboats are on the boat deck, at the very top of the ship.}}</p>
         <p>[[${E("First-class rooms and decks sit right below the lifeboats.", "First-class rooms are right below the lifeboats.")}]] {{${E("Third class lives at the two far ends of the ship, many floors down.", "Third class lives at the far ends of the ship, many floors down.")}}} {{${E("Third-class passengers were normally kept off the top decks, so many had never seen the way up.", "Third class was kept off the top decks, so many had never seen the way up.")}}}</p>`);
    },
    q: E("A head start is an advantage you get from the group you belong to, not from anything you did. What was first class's head start that night?",
         "A head start = an advantage you get from your group, not from anything you did. What was first class's head start that night?"),
    choices: ["Their rooms were right below the lifeboats on top", "They were braver and moved faster than others", "They got to vote on who rode in the lifeboats", "They had trained for shipwrecks before the trip"],
    answer: 0, proof: "Tap the sentence on the page that proves it.", proofHint: E("Find where first class was, compared to the lifeboats.", "Find where first class was."),
    hint: E("A head start comes from your group, not from how brave you are. What did their ticket give them?", "It comes from your group, not from being brave. What did their ticket give them?"),
    why: E("That's a head start. Nobody in first class did anything to be closer to the boats that night. Their layer put them there before the trip even began.",
           "That's a head start. First class didn't earn being near the boats. Their layer put them there.")
  };
  const N4 = {
    kind: "pick", id: "n4", get label() { const p = ME(); return "Your night: guess (ticket: " + p.name.replace(/[“”]/g, "\"") + ", " + CLS_NAME[p.cls].toLowerCase() + ", " + (p.lived ? "lived" : "died") + ")"; },
    kicker: "Your Night · 4 of 5", title: E("12:45 AM: The Boats", "12:45 AM: The Boats"), tag: E("Your guess", "Your guess"),
    note: E("Not graded. Make your best guess, then find out what really happened.", "Not graded. Guess, then find out."),
    get left() {
      const p = ME();
      return mini(p) + book("Your Night · Part 4", E("12:45 AM: The Boats", "12:45 AM: The Boats"),
        IMG.boats +
        `<p>${E("Around 12:45 AM, the first lifeboat goes down into the sea. The rule is “women and children first.” There are boats for only about half the people on board, and many of the first boats leave half empty because people still think the ship can't sink.",
                "Around 12:45 AM, the first lifeboat goes down. The rule is “women and children first.” There are boats for only about half the people. Many boats leave half empty.")}</p>
         <p>${E("Down below, third-class passengers have to find their way through long halls and stairs. Some later said they found gates shut. Others got lost, or couldn't understand orders shouted in English. The British investigation said third class was not locked in. Historians still argue about it.",
                "Down below, third class has to find the way up long halls and stairs. Some said gates were shut. Some got lost or couldn't understand the English orders. People still argue about the gates today.")}</p>` +
        you(E("What your passenger does", "What you do"), esc(p.night)));
    },
    q: E("Before you find out: do you think your passenger lived?", "Do you think your passenger lived?"),
    options: ["Yes, I think I lived", "No, I think I died", "I really can't tell yet"],
    afterTitle: E("What really happened", "What really happened"),
    after: () => {
      const p = ME();
      return `<div class="tkfate ${p.lived ? "lived" : "died"}"><b class="tkbig">${p.lived ? "🛟 " + esc(p.short) + " lived." : "🕯️ " + esc(p.short) + " did not survive."}</b>${esc(p.fate)}</div>
        <p style="margin:6px 0 0">${E("In " + CLS_NAME[p.cls].toLowerCase() + ", " + ODDS[p.cls] + ".", "In " + CLS_NAME[p.cls].toLowerCase() + ", " + ODDS[p.cls] + ".")}</p>`;
    }
  };
  const N5 = {
    kind: "q", id: "n5", label: "Your night: life chances", std: "Soc.12", kicker: "Your Night · 5 of 5", title: E("The Numbers", "The Numbers"), tag: "Think like a sociologist",
    get left() {
      const p = ME();
      const bar = (c, pct) => `<div class="tkbar c${c}${p.cls === c ? " you" : ""}"><span>${CLS_NAME[c]}${p.cls === c ? " (you)" : ""}</span><span class="tr"><span class="fl" style="width:${pct}%"></span></span><span>${pct}%</span></div>`;
      return mini(p) + book("Your Night · Part 5", E("Who Lived, by Class", "Who Lived, by Class"),
        `<p class="intro" style="font:700 1rem system-ui,sans-serif;margin:0">${E("Passengers who lived:", "Passengers who lived:")}</p>
         <div class="tkbars">${bar(1, 62)}${bar(2, 41)}${bar(3, 25)}</div>
         <p style="font:.78rem system-ui,sans-serif;color:#6d6550;margin:0 0 10px">${E("Numbers from the British and U.S. investigations, 1912. Your passenger's class has a black box around it.", "From the 1912 investigations. Your class has a black box around it.")}</p>
         <p>{{The rule was the same for everyone: women and children first.}} [[${E("In first and second class, almost every child lived: 29 out of 30.", "In first and second class, almost every child lived: 29 out of 30.")}]] [+${E("In third class, only about 1 in 3 children lived.", "In third class, only about 1 in 3 children lived.")}+]</p>
         <p>{{${E("Most of the children on the ship were in third class.", "Most of the kids on the ship were in third class.")}}}</p>`);
    },
    q: E("Life chances are your odds of good things, like safety and a long life. The rule was “women and children first” for everyone. So why did so many more third-class children die?",
         "Life chances = your odds of good things, like staying safe. The rule was “women and children first” for everyone. So why did more third-class kids die?"),
    choices: ["Where they slept put them far from the boats", "Their parents chose to keep them on the ship", "The rule only counted first-class children", "Third-class kids were too young to climb stairs"],
    answer: 0, proof: E("Tap the sentence that proves third-class children had worse odds.", "Tap the sentence that proves it."), proofHint: E("Look for the numbers about children.", "Look for the numbers about kids."),
    hint: E("The rule was the same. What was different about where third-class kids started?", "The rule was the same. What was different about where they started?"),
    why: E("That's life chances. Same rule, same night, same ocean, but the layer you started in changed your odds of living. The rule couldn't fix a head start that was built into the ship.",
           "That's life chances. Same rule, same night. But your layer changed your odds of living.")
  };
  const N6 = {
    kind: "pick", id: "n6", label: "Your night: class or luck?", kicker: "Your Night · 6 of 5", title: E("Class or Luck?", "Class or Luck?"), tag: E("Your call", "Your call"),
    get left() {
      const p = ME();
      return mini(p) + book("Your Night · Part 6", E("Class or Luck?", "Class or Luck?"),
        you(p.lived ? E("Your passenger lived", "You lived") : E("Your passenger died", "You died"), esc(p.fate)) +
        `<p>${E("Some people beat the odds. Lawrence Beesley, a second-class man, got a seat because a crewman happened to call him over. Eugene Daly, a third-class man, found an upside-down boat in the dark.",
                "Some people beat the odds. Lawrence Beesley got a seat because a crewman called him. Eugene Daly found a boat in the dark.")}</p>
         <p>${E("And money didn't save everyone. John Jacob Astor was the richest man on board, and he died, because men were told to wait.",
                "Money didn't save everyone. John Jacob Astor was the richest man on board, and he died.")}</p>`);
    },
    q: E("For your passenger, what mattered more that night?", "For your passenger, what mattered more?"),
    note: E("No wrong answer. Pick what you really think.", "No wrong answer."),
    options: ["Mostly their class (their layer)", "Mostly luck", "Both, about the same"],
    afterTitle: E("How a sociologist sees it", "How a sociologist sees it"),
    after: E("Luck decides what happens to one person. Layers decide the odds for thousands. Lucky escapes happened in every class, but they were much rarer in third class. That's why sociologists study the pattern, not just one story.",
             "Luck decides one person. Layers decide the odds for thousands. Lucky escapes were much rarer in third class.")
  };

  window.TK = { mine, CLS_NAME, passengers: P, steps: { draw: DRAW, night: [N1, N2, N3, N4, N5] } };
})();
