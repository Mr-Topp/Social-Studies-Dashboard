// =====================================================================
//  EXHIBIT PROJECT ENGINE (Fynn 12-04): one engine for the "project is the test" days.
//  Used by:  us-history/u6-d1-museum/        (Modern America Museum, USH Unit 6)
//            civics/gov-u6-d1-break-the-balance/ (Break the Balance posters, Gov Unit 6)
//  Grew out of the old museum.js (kept in the museum folder, unlinked). Fynn said the museum was "too easy and simple",
//  so this version is harder by REASONING, not by more reading (Fynn chose "Reasoning, not more work"):
//   - Research and gallery questions are new scenarios / cause-and-effect, not look-ups.
//   - The exhibit has to ARGUE: 3 short writing boxes (set per page in window.EXHIBIT.fields), each checked
//     for real words + facts from the packet. One photo + its label, a title.
//   - Gallery: no "open the facts" card up front. The facts unlock only after a wrong try (first try is what counts).
//  Flow: start -> choose + research (packet, 2 checks) -> design studio -> gallery wall (every other topic, 2 checks
//  each) -> Explain It (Pick ONE, starter, "Go for a 4") -> one turn-in.
//  EFFORT (Fynn 12-04: "those who try hard it won't take long, those giving no effort it takes them longer"):
//   - each wrong guess on the same question locks longer (3 s, 6 s, 10 s), and
//   - missing a question adds that topic's BACKUP question, which must be answered right too. Careful readers never see it.
//   Only the 2 main questions per topic count toward the score; backups are effort time only.
//  LEVEL AT THE END (Fynn 12-04, one-time exception to "no scores on the student site", for these project pages only):
//   after turn-in the student sees a level per standard + overall from Fynn's mastery math (first-try: 90%+ = 3, 70-89% = 2,
//   under 70% = 1), with a note that Fynn checks the writing and can raise it to a 4.
//  60-MINUTE VERSION (Fynn 12-04): adds a KNOW IT step (one card per standard: what you need to know + 1 check),
//  every photo in the project for everyone, more layouts/colors/fonts/size/frame/sticker, and a CLASS GALLERY tab
//  (everyone's turned-in work, all week, numbers only) saved by the saver's gallery_add / gallery_list.
//  Live wall: the Google saver's arena_post (extra <= 600 chars each), so each exhibit is split over 3 game keys.
//  Classmates never see names (exhibit numbers only). Test T. skip bar hooks at the bottom.
// =====================================================================
(function () {
  "use strict";
  const X = window.EXHIBIT;
  const ID = X.id, TITLE = X.title, STANDARD = X.standard;
  const KEY = X.key + ":" + location.pathname;
  const GAMES = X.games;                                   // 3 live-wall keys
  const CASES = X.cases || {};
  const KNOW = X.know || [];
  const DAYS = X.days, PL = X.places, FIELDS = X.fields, CUR = X.curator, T = X.text, EXPLAIN = X.explain;
  const ORDER = DAYS.reduce((a, d) => a.concat(d.places), []);
  const DAYNUMS = DAYS.map(d => d.day);
  const OLD_API = "about:blank";
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const shuffle = a => { const b = a.slice(); for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
  // Fynn 12-16 ("they can't be able to cheat at all"): test mode on these graded projects needs BOTH the test device/name check
  // AND the name on this page to be "Test T.". A student on a test-flagged Chromebook who types their own name gets no skips.
  const TEST_NAME = /^test\s*t\.?$/i;
  const pageName = () => { try { return st && st.name; } catch (e) { return ""; } };
  const isTestT = () => !!(window.classIsTestT && window.classIsTestT()) && (!pageName() || TEST_NAME.test(String(pageName()).trim()));
  const short = n => (window.classShortName ? window.classShortName(n || "") : String(n || "").trim());
  const dayOf = d => DAYS.find(x => x.day === d);
  const words = s => String(s || "").trim().split(/\s+/).filter(Boolean).length;
  const LIM = { t: 60, f: 180, c: 80 };
  const LABEL_STARTER = "This shows ____. It matters because ____.";
  const STOP = new Set("about after again also because before being between both could during every first from have into just made many more most much only other over said same some such than that their them then there these they this those through very were what when where which while will with would your years year".split(" "));
  const factText = p => { const P = PL[p]; return P.facts.join(" ") + " " + P.name + " " + (P.wait || []).join(" ") + " " + P.photos.map(x => x.cap).join(" ") + " " + Object.values(P.help || {}).map(helpText).join(" ") + " " + (P.extraWords || ""); };
  const factWords = p => { const set = new Set(); (factText(p).toLowerCase().match(/[a-z0-9]{4,}/g) || []).forEach(w => { if (!STOP.has(w)) set.add(w.slice(0, 5)); }); return set; };
  const caseWords = id => { const set = new Set(); const C = CASES[id]; if (C) ((C.name + " " + C.year + " " + C.sum + " " + (C.notes || []).join(" ")).toLowerCase().match(/[a-z0-9]{4,}/g) || []).forEach(w => { if (!STOP.has(w)) set.add(w.slice(0, 5)); }); return set; };
  const caseHits = (id, text) => { const cw = caseWords(id); const seen = new Set(); (String(text).toLowerCase().match(/[a-z0-9]{4,}/g) || []).forEach(w => { if (cw.has(w.slice(0, 5))) seen.add(w.slice(0, 5)); }); return seen.size; };
  const topicHits = (p, text) => { const fw = factWords(p); const seen = new Set(); (String(text).toLowerCase().match(/[a-z0-9]{4,}/g) || []).forEach(w => { if (fw.has(w.slice(0, 5))) seen.add(w.slice(0, 5)); }); return seen.size; };
  const COPIED = /(in your words|what is this, and why|like: |your (exhibit|poster) title|your artifact label)/i;
  const JUNK = /^(idk|lol|lmao|bruh|nah|asdf|bro|shit|fuck|fucking|bitch|damn|ass|sex|dick|stupid|dumb|sucks|poop)$/;

  const LAYOUTS = [{ id: "hero", name: "Big photo", icon: "▭", n: 1 }, { id: "banner", name: "Banner", icon: "▬", n: 1 }, { id: "split", name: "Photo + words", icon: "◧", n: 2 }, { id: "flip", name: "Words + photo", icon: "◨", n: 2 }, { id: "trio", name: "Gallery of 3", icon: "▦", n: 3 }];
  const SIZES = [{ id: "m", name: "Normal text" }, { id: "l", name: "Big text" }];
  const FRAMES = [{ id: "frame", name: "White frame" }, { id: "tape", name: "Taped" }, { id: "none", name: "No frame" }];
  const STICKERS = ["", "⚖️", "🏛️", "🔥", "⚠️", "✋", "📜", "🗳️", "💵", "🚨", "⭐", "❓", "❗", "🔒", "🔓", "🗽", "🇺🇸", "📰", "📸", "🕰️", "💥", "✊", "🧭", "🌊", "🏚️", "💡"];
  const PATTERNS = [{ id: "plain", name: "Plain" }, { id: "stripes", name: "Stripes" }, { id: "dots", name: "Dots" }, { id: "grid", name: "Grid" }, { id: "paper", name: "Old paper" }, { id: "fade", name: "Fade" }];
  const TITLES = [{ id: "plain", name: "Plain" }, { id: "banner", name: "Banner" }, { id: "stamp", name: "Stamp" }, { id: "marker", name: "Highlighter" }, { id: "under", name: "Underline" }];
  const FILTERS = [{ id: "none", name: "Color" }, { id: "bw", name: "Black + white" }, { id: "sepia", name: "Sepia" }, { id: "old", name: "Vintage" }];
  const BOXES = [{ id: "line", name: "Side line" }, { id: "card", name: "Cards" }, { id: "quote", name: "Quote" }];
  // PICK YOUR FORMAT (Fynn 12-16: "make my projects for the final week more enjoyable… no creativity"; he chose "Pick Your Format").
  // Only pages with window.EXHIBIT.formats = true get this. Same 3 writing boxes, same checks, same grading: the format only
  // changes what the student is MAKING and how the board looks. Names (mastheads, handles, studios) are picked from lists, never typed.
  const FMT_ON = !!X.formats;
  if (FMT_ON) document.documentElement.classList.add("has-fmt");
  const FMT_NAMES = Object.assign({ mag: ["THE ISSUE", "NOW", "BIG IDEAS", "THE REPORT"], news: ["The Daily Report", "The Class Times", "The Weekly Record", "The Morning Bell"],
    insta: ["@the.real.story", "@class.report", "@facts.daily", "@look.closer"], movie: ["Classroom Pictures", "Big Idea Films", "Real Story Studios", "Bell Ringer Films"] }, X.formatNames || {});
  const FORMATS = [
    { id: "classic", icon: "🖼️", name: "Classic poster", line: "A clean poster with photos and boxes.", font: "", theme: "", labels: null },
    { id: "mag", icon: "📕", name: "Magazine cover", line: "Your topic is the cover story.", font: "elegant", theme: "paper", pick: "Magazine name", labels: ["Cover story", "By the numbers", "Inside: the fix"], titleHint: "Your cover headline. Make people grab the magazine. 3–10 words.", titlePh: "Like: Same Ship, Different Odds" },
    { id: "protest", icon: "🪧", name: "Protest sign", line: "A big sign you'd carry at a march.", font: "marker", theme: "gold", labels: ["What's wrong", "The proof", "What we want"], titleHint: "Your sign's slogan: short, loud, and true. 3–10 words.", titlePh: "Like: Same Ship? Not the Same Odds" },
    { id: "insta", icon: "📱", name: "Social media post", line: "A post that teaches people something real.", font: "round", theme: "paper", pick: "Your account", labels: ["🧵 The gap", "📊 Receipts", "🔧 The fix"], titleHint: "The first line of your post: make people stop scrolling. 3–10 words.", titlePh: "Like: Your ticket decided if you lived" },
    { id: "movie", icon: "🎬", name: "Movie poster", line: "Your topic as a movie based on true events.", font: "poster", theme: "black", pick: "Movie studio", labels: ["The story", "Based on real data", "The ending"], titleHint: "Your movie's title. 3–10 words.", titlePh: "Like: Third Class" },
    { id: "news", icon: "🗞️", name: "Newspaper front page", line: "Breaking news, with the numbers.", font: "news", theme: "paper", pick: "Newspaper name", labels: ["The story", "By the numbers", "Opinion: the fix"], titleHint: "Your front-page headline. 3–10 words.", titlePh: "Like: Ship Sinks; Third Class Left Behind" }
  ];
  // One small writing twist per format (Fynn's student panel 12-16: "the format should change how you write, not just how it looks").
  // Hints only; the checks on each box stay exactly the same.
  const FMT_HINTS = { mag: ["Write it like a cover line that makes people want to read more.", "Lead with your best number.", "Tell readers what's inside: one fix, and why it might not be enough."],
    protest: ["Say it like you're telling a crowd what's unfair.", "Give the crowd your proof: one number and its cause.", "Make it a demand, then be honest: what won't it fix?"],
    insta: ["Explain the gap like you're telling a friend.", "Drop the proof: one number, then why it happens.", "End with one fix and one honest \"but…\""],
    movie: ["Pitch the story: who is on each side, and what's unequal?", "Prove it's based on real life: one number and its cause.", "How does it end? Does the fix work, or only partly?"],
    news: ["Write it like the first line of a news story: who and what.", "Report the numbers and the cause, like a reporter.", "This is the opinion column: argue for one fix, then admit its limit."] };
  Object.assign(FMT_HINTS, X.formatHints || {});
  const FMT_TPH = X.formatTitlePh || {};
  const SERIOUS = new Set(X.formatSerious || []);   // topics where real people died: keep every format serious
  const fmtOf = ex => (FMT_ON ? FORMATS.find(f => f.id === ex.fm) : null) || null;
  // PEOPLE'S CHOICE BY FORMAT (Fynn 12-16, "do those"): one vote per format (best magazine cover, best sign...). Classmates' work only.
  const fmtIdOf = ex => (FMT_ON && FORMATS.some(f => f.id === ex.fm)) ? ex.fm : "classic";
  const BEST = { classic: "Best Poster", mag: "Best Magazine Cover", protest: "Best Protest Sign", insta: "Best Social Post", movie: "Best Movie Poster", news: "Best Front Page" };
  const fmtLabel = (fm, i, f) => { const L = Object.assign({}, X.formatLabels || {})[fm.id] || fm.labels; return (L && L[i]) || f.head; };
  const hexOk = h => /^#[0-9a-f]{6}$/i.test(h || "");
  const lum = h => { const n = parseInt(h.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * c[0] + .7152 * c[1] + .0722 * c[2]; };
  const THEMES = [
    { id: "navy", name: "Navy", bg: "#18364a", fg: "#fff", ac: "#e6bd64" },
    { id: "oxblood", name: "Oxblood", bg: "#5e1f1c", fg: "#fff", ac: "#f1d991" },
    { id: "forest", name: "Forest", bg: "#1f3d2e", fg: "#fff", ac: "#e6bd64" },
    { id: "charcoal", name: "Charcoal", bg: "#2a2a2a", fg: "#fff", ac: "#ef8a7e" },
    { id: "paper", name: "Poster white", bg: "#f4efe4", fg: "#1c2a33", ac: "#a33d36" },
    { id: "sky", name: "Sky", bg: "#dcecf7", fg: "#13293a", ac: "#b2452f" },
    { id: "gold", name: "Gold", bg: "#f3dc9a", fg: "#2a2110", ac: "#7a1f1a" },
    { id: "plum", name: "Plum", bg: "#3b2449", fg: "#fff", ac: "#f2c26b" },
    { id: "teal", name: "Teal", bg: "#0f4c4f", fg: "#fff", ac: "#ffd166" },
    { id: "brick", name: "Brick", bg: "#8a3324", fg: "#fff", ac: "#ffe0a3" },
    { id: "mint", name: "Mint", bg: "#d6efe2", fg: "#14352a", ac: "#b2452f" },
    { id: "black", name: "Black", bg: "#111111", fg: "#fff", ac: "#ff5a4f" }
  ];
  const FONTS = [{ id: "serif", name: "Classic" }, { id: "bold", name: "Bold" }, { id: "type", name: "Typewriter" }, { id: "modern", name: "Modern" },
    { id: "headline", name: "Headline" }, { id: "poster", name: "Poster" }, { id: "elegant", name: "Elegant" }, { id: "marker", name: "Marker" },
    { id: "comic", name: "Comic" }, { id: "block", name: "Block" }, { id: "news", name: "Newspaper" }, { id: "round", name: "Rounded" }, { id: "stencil", name: "Stencil" }];

  // Every photo in the project, for every student (Fynn: "more options for images"). A frame stores "topic:index".
  const POOL = [];
  Object.keys(X.places).forEach(k => X.places[k].photos.forEach((ph, i) => POOL.push({ ref: k + ":" + i, k, src: ph.src, cap: ph.cap })));
  const morePhotos = () => { const seen = new Set(POOL.filter(x => x.k === st.place).map(x => x.src)); return POOL.filter(x => { if (x.k === st.place || seen.has(x.src)) return false; seen.add(x.src); return true; }); };
  const photoOf = (p, ref) => { if (ref == null || ref === "") return null; if (typeof ref === "number") { const ph = PL[p] && PL[p].photos[ref]; return ph ? { src: ph.src, cap: ph.cap, k: p } : null; } const [k, i] = String(ref).split(":"); const ph = PL[k] && PL[k].photos[+i]; return ph ? { src: ph.src, cap: ph.cap, k } : null; };
  // Research notes (Fynn 12-07: "the use this's need to be more informative, it kinda feels like you are just giving them a sentence to copy").
  // A help entry is { know: [notes], ask: [questions] } (an old plain string still works).
  const helpText = h => typeof h === "string" ? h : [].concat(h.know || [], h.ask || []).join(" ");
  const notesHTML = (title, h) => {
    if (!h) return "";
    if (typeof h === "string") return `<div class="usethis"><p class="ut-h">${title}</p><p>${esc(h)}</p></div>`;
    return `<div class="usethis"><p class="ut-h">${title}</p><ul class="ut-know">${(h.know || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>${(h.ask || []).length ? `<p class="ut-h ask">🤔 Ask yourself (answer these in YOUR words)</p><ul class="ut-ask">${h.ask.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}</div>`;
  };
  const STYLE_KEYS = ["l", "c", "f", "z", "bd", "sk", "pt", "ts", "pf", "bx", "cb", "ca", "fm", "mh"];
  const styleOf = ex => { const o = {}; STYLE_KEYS.forEach(k => { if (ex[k] != null && ex[k] !== "") o[k] = ex[k]; }); return o; };
  const LINKS = X.links || {};
  const linksHTML = p => (LINKS[p] || []).length ? `<div class="sites"><b>🔎 Dig deeper (opens a new tab):</b> ${(LINKS[p] || []).map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`).join("")}<small>Find one more fact that's not in the packet.</small></div>` : "";
  const curator = p => ({ key: "c-" + p, curator: true, ex: Object.assign({ p }, CUR[p], { fx: Object.assign({}, CUR[p].fx), cp: CUR[p].ph.map(i => PL[p].photos[i].cap) }) });
  const imgTag = (src, alt) => `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" onerror="this.classList.add('img-miss')">`;

  // ---------------- Saved state (this Chromebook) ----------------
  const blankEx = () => ({ fm: "", mh: 0, l: "hero", c: "navy", f: "serif", z: "m", bd: "frame", sk: "", pt: "plain", ts: "plain", pf: "none", bx: "line", cb: "", ca: "", t: "", cs: "", fx: {}, ph: [], cp: [] });
  const fresh = () => ({ name: "", screen: 0, place: "", research: {}, know: {}, ex: blankEx(), hung: false,
                          visits: {}, starred: [], votes: {}, wrong: {}, explain: { pick: "", text: "" }, turnedIn: false });
  let st;
  try { st = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { st = fresh(); }
  if (!st.ex || typeof st.ex !== "object") st.ex = blankEx();
  if (!st.ex.fx) st.ex.fx = {};
  if (!st.know) st.know = {};
  if (!st.votes) st.votes = {};
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
  if (!st.name) try { st.name = short(localStorage.getItem("site-student-name") || ""); } catch (e) {}
  const slots = () => { const fm = fmtOf(st.ex); if (fm && fm.id !== "classic") return 1; return (LAYOUTS.find(l => l.id === st.ex.l) || LAYOUTS[0]).n; };

  // ---------------- Live wall (3 keys so each part fits the saver's 600-character limit) ----------------
  const saverUrl = () => { try { return typeof GOOGLE_SAVER_URL === "string" ? GOOGLE_SAVER_URL : ""; } catch (e) { return ""; } };
  const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const keyOf = name => { let h = 7; for (const c of String(name).toLowerCase()) h = (h * 31 + c.charCodeAt(0)) >>> 0; return "x" + h.toString(36); };
  const numOf = key => 10 + (parseInt(key.slice(1), 36) % 90);
  const W = { on: false, live: false, fails: 0, parts: [{}, {}, {}], since: 0, timer: null, turn: 0 };
  const starCount = {};
  const fk = FIELDS.map(f => f.k);
  const cut = (s, n) => String(s || "").slice(0, n);
  const part = n => {
    if (isTestT() || !st.hung) return {};
    const ex = st.ex;
    if (n === 0) return Object.assign(styleOf(ex), { p: st.place, t: cut(ex.t, LIM.t), a: cut(ex.fx[fk[0]], LIM.f), cs: ex.cs || "" });
    if (n === 1) return { ph: ex.ph.slice(0, 3), cp: ex.cp.slice(0, 2).map(c => cut(c, LIM.c)), b: cut(ex.fx[fk[1]], LIM.f) };
    return { d: cut(ex.fx[fk[2]], LIM.f), c3: cut(ex.cp[2], LIM.c) };
  };
  async function call(body) {
    const r = await fetch(saverUrl(), { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body), redirect: "follow" });
    return r.json();
  }
  async function tick() {
    clearTimeout(W.timer);
    const nm = isTestT() ? "Test T." : short(st.name);
    const n = W.turn++ % 3;
    try {
      const d = await call({ action: "arena_post", game: GAMES[n], room: today(), name: nm, score: Object.values(st.visits).filter(v => v.done).length, stage: st.hung ? "hung" : "", extra: part(n), since: n === 0 ? W.since : 0 });
      if (!d || !d.ok) throw new Error("wall");
      W.fails = 0; W.live = true;
      const map = {};
      (d.players || []).forEach(p => { if (p.name !== nm) map[keyOf(p.name)] = p.extra || {}; });
      W.parts[n] = map;
      if (n === 0) { W.since = d.now || Date.now(); (d.events || []).forEach(onEvent); }
      if (st.screen === 4 && !$("zoom")) drawWall();
    } catch (e) {
      W.fails++;
      if (W.fails >= 3) { W.live = false; if (st.screen === 4 && !$("zoom")) drawWall(); }
      if (W.fails >= 6) return;   // give up quietly; curator exhibits still work
    }
    W.timer = setTimeout(tick, 4000 + Math.floor(Math.random() * 1500));
  }
  function onEvent(ev) {
    if (ev.kind !== "star" || !ev.data || !ev.data.k) return;
    starCount[ev.data.k] = (starCount[ev.data.k] || 0) + 1;
    if (ev.data.k === keyOf(short(st.name))) toast(FMT_ON ? "🏆 Someone voted for your " + T.thing + ": " + BEST[fmtIdOf(st.ex)] + "!" : "⭐ Someone starred your " + T.thing + "!");
  }
  function startWall() {
    if (W.on || !saverUrl()) return;
    if (!isTestT() && (!st.hung || !/^\S+ [A-Z]\.$/.test(short(st.name)))) return;
    W.on = true; tick();
  }
  const pushNow = () => { if (W.on) { W.turn = 0; tick(); setTimeout(() => { W.turn = 1; tick(); }, 1400); setTimeout(() => { W.turn = 2; tick(); }, 2800); } else startWall(); };
  function sendStar(k) {
    if (!W.live) return;
    call({ action: "arena_event", game: GAMES[0], room: today(), from: isTestT() ? "Test T." : short(st.name), to: "*", kind: "star", data: { k } }).catch(() => {});
  }
  function liveExhibits() {
    const out = [];
    Object.keys(W.parts[0]).forEach(k => {
      const a = W.parts[0][k], b = W.parts[1][k] || {}, c = W.parts[2][k] || {};
      if (!a || !PL[a.p] || !a.t) return;
      const fx = {}; fx[fk[0]] = a.a || ""; fx[fk[1]] = b.b || ""; fx[fk[2]] = c.d || "";
      out.push({ key: k, ex: Object.assign(styleOf(a), { p: a.p, t: a.t, cs: CASES[a.cs] ? a.cs : "", fx, ph: (b.ph || []).map(r => (photoOf(a.p, r) ? r : null)), cp: (b.cp || []).concat(c.c3 ? [c.c3] : []) }) });
    });
    return out;
  }
  function toast(t) { const el = $("toast"); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => { el.hidden = true; }, 3200); }

  // ---------------- The board (an exhibit / poster) ----------------
  function boardHTML(ex, opts) {
    opts = opts || {};
    const P = PL[ex.p]; if (!P) return "";
    const FM = fmtOf(ex);
    if (FM && FM.id !== "classic") return formatHTML(ex, FM, opts);
    const th = THEMES.find(t => t.id === ex.c) || THEMES[0];
    const L = LAYOUTS.find(l => l.id === ex.l) || LAYOUTS[0], lay = L.id, n = L.n;
    const fx = ex.fx || {};
    const frames = [];
    for (let k = 0; k < n; k++) {
      const ph = photoOf(ex.p, (ex.ph || [])[k]), cap = (ex.cp || [])[k] || "";
      if (!ph && !opts.edit) continue;
      frames.push(`<figure class="fr${opts.edit ? " drop" : ""}" data-slot="${k}">
        ${ph ? imgTag(ph.src, ph.cap) : `<div class="empty-fr">Tap a photo<br>or drag it here</div>`}
        <figcaption>${cap ? esc(cap) : opts.edit ? `<i>Your photo label</i>` : ""}</figcaption></figure>`);
    }
    const secs = FIELDS.map((f, i) => {
      const v = fx[f.k];
      if (!v && !opts.edit) return "";
      const cn = f.pickCase && CASES[ex.cs] ? " · " + CASES[ex.cs].name + " (" + CASES[ex.cs].year + ")" : "";
      return `<div class="b-intro b-sec s${i}"><b class="b-h">${esc(f.head + cn)}</b> ${v ? esc(v) : `<i>${esc(f.ph)}</i>`}</div>`;
    }).join("");
    const sk = STICKERS.includes(ex.sk) && ex.sk ? `<span class="b-stick">${ex.sk}</span>` : "";
    const pick = (list, v, d) => (list.some(o => o.id === v) ? v : d);
    const bg = hexOk(ex.cb) ? ex.cb : th.bg, fg = hexOk(ex.cb) ? (lum(ex.cb) > .4 ? "#16202a" : "#ffffff") : th.fg, ac = hexOk(ex.ca) ? ex.ca : th.ac;
    const cls = ["board", "lay-" + lay, "font-" + pick(FONTS, ex.f, "serif"), "sz-" + (ex.z === "l" ? "l" : "m"), "bd-" + pick(FRAMES, ex.bd, "frame"),
      "pt-" + pick(PATTERNS, ex.pt, "plain"), "ts-" + pick(TITLES, ex.ts, "plain"), "pf-" + pick(FILTERS, ex.pf, "none"), "bx-" + pick(BOXES, ex.bx, "line")].join(" ");
    return `<article class="${cls}${opts.mini ? " mini" : ""}" style="--bg:${bg};--fg:${fg};--ac:${ac}">${sk}
      <div class="b-top"><span class="b-kick">${esc(P.icon)} ${esc(P.name)} · ${esc(P.years)}</span><span class="b-room">${esc(T.room)} ${P.day}</span></div>
      <h2 class="b-title">${ex.t ? esc(ex.t) : opts.edit ? `<i>Your ${esc(T.thing)} title</i>` : ""}</h2>
      <div class="b-body"><div class="b-frames">${frames.join("")}</div><div class="b-secs">${secs}</div></div>
    </article>`;
  }

  // ---------------- Format boards (magazine, sign, post, movie, front page) ----------------
  function formatHTML(ex, FM, opts) {
    const P = PL[ex.p], fx = ex.fx || {};
    const th = THEMES.find(t => t.id === ex.c) || THEMES[0];
    const pick = (list, v, d) => (list.some(o => o.id === v) ? v : d);
    const bg = hexOk(ex.cb) ? ex.cb : th.bg, fg = hexOk(ex.cb) ? (lum(ex.cb) > .4 ? "#16202a" : "#ffffff") : th.fg, ac = hexOk(ex.ca) ? ex.ca : th.ac;
    const names = FMT_NAMES[FM.id] || [], nm = names.length ? names[Math.min(Math.max(+ex.mh || 0, 0), names.length - 1)] : "";
    const ph = photoOf(ex.p, (ex.ph || [])[0]), cap = (ex.cp || [])[0] || "";
    const photo = ph ? `<figure class="fr f-ph${opts.edit ? " drop" : ""}" data-slot="0">${imgTag(ph.src, ph.cap)}</figure>`
      : opts.edit ? `<figure class="fr f-ph drop" data-slot="0"><div class="empty-fr">Tap a photo<br>or drag it here</div></figure>` : "";
    const capT = cap ? esc(cap) : opts.edit ? `<i>Your photo label</i>` : "";
    const title = ex.t ? esc(ex.t) : opts.edit ? `<i>${esc(FMT_TPH[FM.id] || FM.titlePh || "Your title")}</i>` : "";
    const sec = (i, tag) => { const f = FIELDS[i]; if (!f) return ""; const v = fx[f.k]; if (!v && !opts.edit) return "";
      return `<${tag || "div"} class="b-sec f-sec s${i}"><b class="b-h">${esc(fmtLabel(FM, i, f))}</b> ${v ? esc(v) : `<i>${esc(f.ph)}</i>`}</${tag || "div"}>`; };
    const secs = FIELDS.map((_, i) => sec(i)).join("");
    const sk = STICKERS.includes(ex.sk) && ex.sk ? `<span class="b-stick">${ex.sk}</span>` : "";
    const cls = ["board", "fmt", "fmt-" + FM.id, "font-" + pick(FONTS, ex.f, FM.font || "serif"), "sz-" + (ex.z === "l" ? "l" : "m"), "pf-" + pick(FILTERS, ex.pf, "none"), "pt-" + pick(PATTERNS, ex.pt, "plain")].join(" ");
    const open = `<article class="${cls}${opts.mini ? " mini" : ""}" style="--bg:${bg};--fg:${fg};--ac:${ac}">${sk}`;
    const topic = `${esc(P.icon)} ${esc(P.name)}`;
    const tags = (X.formatTags && X.formatTags[ex.p]) ? esc(X.formatTags[ex.p]) : "#" + String(P.name).replace(/[^A-Za-z0-9 ]/g, "").split(/\s+/).filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join("") + " " + esc(X.formatTag || "#RealData");
    let body = "";
    if (FM.id === "mag") body = `<div class="m-mast">${esc(nm)}</div><div class="m-issue">${esc(X.formatEdition || "Special issue")} · ${topic}</div>
        <div class="m-cover">${photo}<h2 class="b-title">${title}</h2></div>
        <div class="m-lines">${secs}</div><p class="f-cap">📷 ${capT}</p>`;
    else if (FM.id === "protest") body = `<div class="p-sign"><h2 class="b-title">${title}</h2><div class="p-row">${photo}<div class="p-secs">${secs}</div></div><p class="f-cap">${capT}</p></div><div class="p-stick" aria-hidden="true"></div>`;
    else if (FM.id === "insta") body = `<div class="i-head"><span class="i-av">${esc(P.icon)}</span><b>${esc(nm)}</b>${SERIOUS.has(ex.p) ? "" : `<span class="i-fol">Follow</span>`}<span class="i-dots">•••</span></div>
        ${photo}${SERIOUS.has(ex.p) ? `<div class="i-act i-mem">🕯️ In memory</div>` : `<div class="i-act"><span>♡</span><span>💬</span><span>➤</span><span class="i-sv">🔖</span></div>`}
        <div class="i-cap"><p><b>${esc(nm)}</b> <span class="b-title">${title}</span></p>${secs}<p class="i-tags">${tags}</p><p class="f-cap">📷 ${capT}</p></div>`;
    else if (FM.id === "movie") body = `<div class="v-tag">${sec(0)}</div><div class="v-art">${photo}<h2 class="b-title">${title}</h2></div>
        <div class="v-low">${sec(1)}${sec(2)}</div><p class="f-cap">${capT}</p>
        <p class="v-bill">${esc(nm)} presents · ${topic} · based on true events${SERIOUS.has(ex.p) ? "" : " · " + esc(X.formatRelease || "in theaters soon")}</p>`;
    else body = `<div class="n-mast">${esc(nm)}</div><div class="n-date"><span>${esc(X.formatEdition || "Special edition")}</span><span>${topic}</span><span>Late edition</span></div>
        <h2 class="b-title">${title}</h2><div class="n-cols"><div class="n-main">${photo}<p class="f-cap">${capT}</p>${sec(0)}</div><div class="n-side">${sec(1)}${sec(2)}</div></div>`;
    return open + body + `</article>`;
  }

  // ---------------- Checks (retry until right; first try is what counts) ----------------
  const order = {}, lockUntil = {}, timers = [];
  function clearLocks() { timers.forEach(clearTimeout); timers.length = 0; Object.keys(lockUntil).forEach(k => delete lockUntil[k]); }
  function checkHTML(cid, q, done, n) {
    const locked = (lockUntil[cid] || 0) > Date.now();
    if (!order[cid]) order[cid] = shuffle(q.o.map((_, i) => i));
    return `<div class="check${done ? " done" : ""}" id="ck-${cid}">
      <span class="tag${q.backup ? " bk" : ""}">${q.backup ? "Backup question · you missed one, so prove it here" : "Question " + n + " · " + esc(q.kind || "Think it through")} · ${esc(q.std.replace(/SS\.9-12\./g, ""))}</span>
      <p class="q">${esc(q.t)}</p>
      ${done ? `<p class="ok">✓ ${esc(q.o[0])}${q.why ? `<small>${esc(q.why)}</small>` : ""}</p>` :
        `<div class="opts">${order[cid].map((i, pos) => `<button type="button" class="opt" data-c="${cid}" data-i="${pos}"${locked ? " disabled" : ""}>${esc(q.o[i])}</button>`).join("")}</div><p class="try" id="tr-${cid}"${locked ? "" : " hidden"}>${locked ? "Not quite. Read it again and think it through. Try again in a few seconds." : ""}</p>`}
    </div>`;
  }
  function wireChecks(root, onRight, redraw) {
    root.querySelectorAll(".opt[data-c]").forEach(b => b.onclick = () => {
      const cid = b.dataset.c, i = order[cid][+b.dataset.i];
      if (i === 0) {
        try { window.classFirstTry && window.classFirstTry.right(cid); } catch (e) {}
        onRight(cid); save(); redraw();
      } else {
        st.wrong[cid] = (st.wrong[cid] || 0) + 1; save();
        try { window.classFirstTry && window.classFirstTry.wrong(); } catch (e) {}
        const wait = waitFor(st.wrong[cid]);
        lockUntil[cid] = Date.now() + wait; order[cid] = shuffle(order[cid]);
        const box = $("ck-" + cid); box.querySelectorAll(".opt").forEach(o => o.disabled = true);
        const tr = $("tr-" + cid); tr.hidden = false; tr.textContent = "Not quite. Read it again and think about what would really happen. Try again in " + Math.round(wait / 1000) + " seconds." + (st.wrong[cid] > 1 ? " (Guessing makes the wait longer.)" : "");
        const scr = st.screen;
        timers.push(setTimeout(() => { delete lockUntil[cid]; if (st.screen === scr && $("ck-" + cid)) redraw(); }, wait + 30));
      }
    });
  }

  // ---------------- Effort: backup question after a miss ----------------
  const needBackup = (P, pre) => !!P.backup && (!!st.wrong[pre + 0] || !!st.wrong[pre + 1]);
  const qList = (P, pre) => needBackup(P, pre) ? P.q.concat([Object.assign({ backup: true }, P.backup)]) : P.q.slice();
  const waitFor = n => isTestT() ? 0 : [3000, 6000, 10000][Math.min(Math.max(n, 1), 3) - 1];

  // ---------------- Progress ----------------
  const researchDone = () => { if (!st.place) return false; const pre = st.place + "-r"; return qList(PL[st.place], pre).every((_, i) => st.research[pre + i]); };
  const knowDone = () => KNOW.every((_, i) => st.know["k" + i]);
  // Fynn 12-07 ("Keep 9 + halfway stop"): walk order puts posters that cover new standards first, so the first half covers every standard.
  const VISIT = (() => { const left = ORDER.slice(), out = [], got = new Set(); const stds = p => new Set((PL[p].q || []).map(q => q.std));
    while (left.length) { let best = 0, bn = -1; left.forEach((p, i) => { const n = [...stds(p)].filter(x => !got.has(x)).length; if (n > bn) { bn = n; best = i; } }); const p = left.splice(best, 1)[0]; out.push(p); stds(p).forEach(x => got.add(x)); } return out; })();
  const toVisit = () => VISIT.filter(p => p !== st.place);
  const galleryDone = () => toVisit().every(p => st.visits[p] && st.visits[p].done);
  const STAGES = [["Know it", KNOW.length + " standards"], ["Choose + research", "your case file"], ["Design", "build your " + T.thing], ["Gallery", (ORDER.length - 1) + " " + T.things + " · " + ((ORDER.length - 1) * 2) + " questions"], ["Explain + turn in", "one short answer"]];
  function route() {
    const at = st.screen === 1 ? 0 : st.screen - 1;
    const done = [knowDone(), researchDone(), st.hung, galleryDone(), st.turnedIn];
    $("route").innerHTML = STAGES.map((s, i) => `<li class="${done[i] ? "done" : ""}"><a href="#app" aria-current="${i === at ? "step" : "false"}"><span class="dot"><span>${i + 1}</span></span><span>${s[0]}<small>${s[1]}</small></span></a></li>`).join("");
  }

  // ---------------- Screens ----------------
  function render() {
    route();
    [startScreen, knowScreen, placeScreen, studioScreen, wallScreen][Math.max(0, Math.min(st.screen, 4))]($("app"));
  }
  const topOfApp = () => { const h = document.querySelector(".gr-head"); return h ? h.offsetTop + h.offsetHeight : 0; };
  const go = n => { clearLocks(); st.screen = n; save(); render(); window.scrollTo({ top: topOfApp(), behavior: "auto" }); };

  function startScreen(app) {
    const samples = T.samples.map(curator);
    app.innerHTML = `<section class="card entrance-card">
      <h2>${esc(T.startH2)}</h2>
      <p>${T.startP}</p>
      <label class="nm" for="studentName">First name + last initial (like Jordan M.)</label>
      <input class="txt" id="studentName" maxlength="40" autocomplete="off" placeholder="Jordan M." value="${esc(st.name)}">
      <div class="row" style="margin-top:16px"><button type="button" class="btn big gold" id="startBtn">${esc(T.startBtn)} ▶</button><span class="muted">${esc(T.time)}</span></div>
      <p class="msg" id="startMsg"></p>
      <div class="entrance">${samples.map((e, i) => `<div class="ent" style="--r:${[-2, 1.5, -1, 2][i]}deg">${boardHTML(e.ex, { mini: true })}</div>`).join("")}</div>
      <div class="three">${T.three.map(t => `<div><b>${esc(t[0])}</b>${esc(t[1])} <i>(${esc(t[2])})</i></div>`).join("")}</div>
    </section>`;
    $("startBtn").onclick = () => {
      const nm = short($("studentName").value);
      if (!isTestT() && !/^\S+ [A-Z]\.$/.test(nm)) { $("startMsg").textContent = "Type your first name and last initial, like Jordan M."; $("startMsg").className = "msg bad"; $("studentName").focus(); return; }
      st.name = nm || "Test T."; try { localStorage.setItem("site-student-name", st.name); } catch (e) {}
      go(!knowDone() ? 1 : !researchDone() ? 2 : !st.hung ? 3 : 4);
    };
  }

  function knowScreen(app) {
    const draw = () => {
      route();
      app.innerHTML = `<section class="card">
        <h2>📚 Know it first: what the test standards say</h2>
        <p>${esc(T.knowP || "Read each card. It's what you need to know for this test. Answer its question to unlock the next step.")}</p>
        <div class="know-grid">${KNOW.map((k, i) => `<div class="know">
          <p class="know-std">${esc(k.std.replace("SS.9-12.", "Standard "))}</p>
          <h3>${esc(k.title)}</h3>
          <p class="know-ican"><b>I can</b> ${esc(k.ican)}</p>
          <ul>${k.points.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
          ${checkHTML("k" + i, Object.assign({ std: k.std, kind: "Check it" }, k.q), !!st.know["k" + i], 1)}
        </div>`).join("")}</div>
        <div class="row"><button type="button" class="btn big gold" id="knowNext"${knowDone() || isTestT() ? "" : " disabled"}>${knowDone() ? "Pick my topic ▶" : "Answer every card to go on"}</button></div>
      </section>`;
      wireChecks(app, cid => { st.know[cid] = true; }, () => { const y = window.scrollY; draw(); window.scrollTo(0, y); });
      $("knowNext").onclick = () => go(2);
    };
    draw();
  }

  function placeScreen(app) {
    const draw = () => {
      route();
      if (!st.place) {
        app.innerHTML = `<section class="card">
          <h2>${esc(T.chooseH2)}</h2>
          <p>${esc(T.chooseP)}</p>
          ${DAYS.map(d => `<div class="dayrow"><h3>${esc(T.room)} ${d.day} · ${esc(d.name)}</h3><div class="places">
            ${d.places.map(p => `<button type="button" class="place" data-p="${p}">${imgTag(PL[p].photos[0].src, "")}<span><b>${esc(PL[p].icon)} ${esc(PL[p].name)}</b><span>${esc(PL[p].pitch)}</span></span></button>`).join("")}
          </div></div>`).join("")}
        </section>`;
        app.querySelectorAll(".place").forEach(b => b.onclick = () => { st.place = b.dataset.p; st.ex = blankEx(); save(); draw(); window.scrollTo({ top: topOfApp() }); });
        return;
      }
      const P = PL[st.place];
      app.innerHTML = `<section class="card">
        <div class="row" style="justify-content:space-between"><h2 style="margin:0">📁 Case file: ${esc(P.name)}</h2><button type="button" class="btn ghost" id="swapBtn">← Choose a different one</button></div>
        <p>Read the 5 facts. Then answer the ${P.q.length} questions. They ask what would <b>happen</b>, not what the facts say, so think it through.</p>
        <div class="file">
          <div class="folder"><span class="tab">${esc(T.room)} ${P.day} · ${esc(P.years)}</span>
            <h3 style="margin:6px 0 6px">Photos</h3>
            <div class="strip">${P.photos.map(ph => `<figure>${imgTag(ph.src, ph.cap)}<figcaption>${esc(ph.cap)}</figcaption></figure>`).join("")}</div>
            <h3 style="margin:14px 0 0">The facts</h3>
            <ol class="facts">${P.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ol>
            ${(P.wait || []).map(w => `<p class="wtr"><b>Wait, that's real?</b> ${esc(w)}</p>`).join("")}
            ${linksHTML(st.place)}
          </div>
          <div>${qList(P, st.place + "-r").map((q, i) => checkHTML(st.place + "-r" + i, q, !!st.research[st.place + "-r" + i], i + 1)).join("")}
            <div class="row"><button type="button" class="btn big gold" id="nextBtn"${researchDone() || isTestT() ? "" : " disabled"}>Open the design studio ▶</button></div>
          </div>
        </div></section>`;
      wireChecks(app, cid => { st.research[cid] = true; }, draw);
      $("swapBtn").onclick = () => {
        if (st.hung && !confirm("Your " + T.thing + " is already up. Start a new one on a different topic?")) return;
        st.place = ""; st.hung = false; st.ex = blankEx(); st.visits = {}; save(); draw();
      };
      $("nextBtn").onclick = () => go(3);
    };
    draw();
  }

  function casePicker() {
    const ex = st.ex, units = [];
    Object.keys(CASES).forEach(id => { const u = CASES[id].unit; if (!units.includes(u)) units.push(u); });
    return `<div class="casepick"><label for="caseSel"><b>Pick your real case from class</b> (it has to show <i>${esc(PL[st.place].name)}</i>):</label>
      <select id="caseSel" class="txt"><option value="">Choose a case…</option>${units.map(u => `<optgroup label="${esc(u)}">${Object.keys(CASES).filter(id => CASES[id].unit === u).map(id => `<option value="${id}"${ex.cs === id ? " selected" : ""}>${esc(CASES[id].name)} (${esc(CASES[id].year)})</option>`).join("")}</optgroup>`).join("")}</select>
      <p class="msg" id="caseMsg" role="status"></p></div>`;
  }
  function studioScreen(app) {
    const P = PL[st.place];
    const ex = st.ex;
    const fixSlots = () => { ex.ph = ex.ph.slice(0, slots()); ex.cp = ex.cp.slice(0, slots()); };
    fixSlots();
    app.innerHTML = `<section class="card studio">
      <h2>🎨 Design studio: ${esc(P.name)}</h2>
      ${FMT_ON ? "" : `<p>${T.studioP}</p>`}
      ${FMT_ON ? `<div class="tool fmt-tool"><h3>✨ What are you making?</h3><p class="hint">Pick one. You'll still write the same 3 short boxes: ${esc(X.formatBoxes || FIELDS.map(f => f.head.toLowerCase()).join(", "))}.</p>
            <div class="fmt-pick" id="fmtPick">${FORMATS.map(f => `<button type="button" data-fm="${f.id}" class="${ex.fm === f.id ? "on" : ""}"><span class="fi">${f.icon}</span><b>${esc(f.name)}</b><small>${esc(f.line)}</small></button>`).join("")}</div>
            ${fmtOf(ex) && FMT_NAMES[ex.fm] ? `<p class="hint" style="margin:10px 0 4px">${esc(fmtOf(ex).pick)}:</p><div class="seg small" id="mhSeg">${FMT_NAMES[ex.fm].map((n, i) => `<button type="button" data-mh="${i}" class="${(+ex.mh || 0) === i ? "on" : ""}">${esc(n)}</button>`).join("")}</div>` : ""}
            ${SERIOUS.has(st.place) ? `<p class="hint fmt-serious">🕯️ Real people died in this event. Whatever you make, keep it serious and respectful.</p>` : ""}
            ${fmtOf(ex) ? `<button type="button" class="btn gold fmt-next" id="fmtNext">Next: write your 3 boxes ↓</button>` : ""}</div>` : ""}
      ${FMT_ON ? `<p>${T.studioP}</p>` : ""}
      <p class="muted"><a href="#" id="toWriting">✍️ Jump to the writing boxes ↓</a> · Style it first or after. Your call.</p>
      <div class="studio-grid">
        <div class="tools">
          ${FMT_ON ? `<details class="tool more-style"${ex.fm === "classic" ? " open" : ""}><summary><h3>1 · ${fmtOf(ex) && ex.fm !== "classic" ? "Colors + style (you don't have to)" : "Layout + style"}</h3></summary>` : `<div class="tool"><h3>1 · Layout + style</h3>`}<div class="seg" id="laySeg"${fmtOf(ex) && ex.fm !== "classic" ? " hidden" : ""}>${LAYOUTS.map(l => `<button type="button" data-l="${l.id}" class="${ex.l === l.id ? "on" : ""}"><span>${l.icon}</span>${esc(l.name)}</button>`).join("")}</div>
            <div class="swatches">${THEMES.map(t => `<button type="button" data-c="${t.id}" class="sw${ex.c === t.id ? " on" : ""}" style="background:${t.bg}" title="${esc(t.name)}" aria-label="${esc(t.name)}"></button>`).join("")}</div>
            <div class="seg small" id="fontSeg">${FONTS.map(f => `<button type="button" data-f="${f.id}" class="font-${f.id}${ex.f === f.id ? " on" : ""}">${esc(f.name)}</button>`).join("")}</div>
            <div class="seg small" id="sizeSeg">${SIZES.map(z => `<button type="button" data-z="${z.id}" class="${ex.z === z.id ? "on" : ""}">${esc(z.name)}</button>`).join("")}</div>
            <div class="seg small" id="frameSeg">${FRAMES.map(f => `<button type="button" data-bd="${f.id}" class="${ex.bd === f.id ? "on" : ""}">${esc(f.name)}</button>`).join("")}</div>
            <p class="hint" style="margin:10px 0 4px">Or mix your own colors:</p>
            <div class="mixer"><label>Background <input type="color" id="cbPick" value="${hexOk(ex.cb) ? ex.cb : (THEMES.find(t => t.id === ex.c) || THEMES[0]).bg}"></label><label>Accent <input type="color" id="caPick" value="${hexOk(ex.ca) ? ex.ca : (THEMES.find(t => t.id === ex.c) || THEMES[0]).ac}"></label><button type="button" class="starter" id="mixReset">Use the swatch colors</button></div>
            <p class="hint" style="margin:10px 0 4px">Background pattern:</p><div class="seg small" id="ptSeg">${PATTERNS.map(o => `<button type="button" data-pt="${o.id}" class="${(ex.pt || "plain") === o.id ? "on" : ""}">${esc(o.name)}</button>`).join("")}</div>
            <p class="hint" style="margin:10px 0 4px">Title style:</p><div class="seg small" id="tsSeg">${TITLES.map(o => `<button type="button" data-ts="${o.id}" class="${(ex.ts || "plain") === o.id ? "on" : ""}">${esc(o.name)}</button>`).join("")}</div>
            <p class="hint" style="margin:10px 0 4px">Photo look:</p><div class="seg small" id="pfSeg">${FILTERS.map(o => `<button type="button" data-pf="${o.id}" class="${(ex.pf || "none") === o.id ? "on" : ""}">${esc(o.name)}</button>`).join("")}</div>
            <p class="hint" style="margin:10px 0 4px">Writing boxes:</p><div class="seg small" id="bxSeg">${BOXES.map(o => `<button type="button" data-bx="${o.id}" class="${(ex.bx || "line") === o.id ? "on" : ""}">${esc(o.name)}</button>`).join("")}</div>
            <p class="hint" style="margin:8px 0 4px">Sticker (optional):</p><div class="stickers">${STICKERS.map(k => `<button type="button" class="stk${(ex.sk || "") === k ? " on" : ""}" data-sk="${k}" aria-label="${k ? "Sticker " + k : "No sticker"}">${k || "✕"}</button>`).join("")}</div>${FMT_ON ? "</details>" : "</div>"}
          <div class="tool"><h3>2 · Photos + labels</h3><p class="hint">Tap a photo to put it in a frame (your layout has ${slots()}). Then label it in your own words: what it shows and why it matters to YOUR topic.</p>
            <p class="tray-h">Your topic</p><div class="tray">${POOL.filter(x => x.k === st.place).map(x => `<button type="button" class="tr-ph${ex.ph.includes(x.ref) ? " used" : ""}" draggable="true" data-ph="${x.ref}" title="${esc(x.cap)}">${imgTag(x.src, x.cap)}</button>`).join("")}</div>
            <details class="more-ph"><summary>Other topics' photos (${morePhotos().length}) · only use one if it fits YOUR topic</summary><div class="tray">${morePhotos().map(x => `<button type="button" class="tr-ph${ex.ph.includes(x.ref) ? " used" : ""}" draggable="true" data-ph="${x.ref}" title="${esc(x.cap)}">${imgTag(x.src, x.cap)}</button>`).join("")}</div></details>
            <div id="labels">${Array.from({ length: slots() }, (_, n) => {
              const ph = photoOf(st.place, ex.ph[n]);
              return !ph ? `<p class="lbl-empty">Frame ${n + 1}: empty</p>` : `<div class="lbl"><div class="lbl-top">${imgTag(ph.src, "")}<span><b>Frame ${n + 1} label</b><small>What it shows: ${esc(ph.cap)}</small></span><button type="button" class="x" data-x="${n}" aria-label="Empty frame ${n + 1}">✕</button></div>
                <input class="txt cp" data-n="${n}" maxlength="${LIM.c}" value="${esc(ex.cp[n] || "")}" placeholder="In your words: what is this, and why does it matter?"><button type="button" class="starter lblStarter" data-n="${n}">Use a starter</button></div>`; }).join("")}</div></div>
          <div class="tool"><h3>3 · ${fmtOf(ex) && fmtOf(ex).labels ? esc({ mag: "Cover headline", protest: "Slogan", insta: "First line of your post", movie: "Movie title", news: "Headline" }[ex.fm]) : "Title"}</h3><p class="hint">${esc((fmtOf(ex) && fmtOf(ex).titleHint) || T.titleHint)}</p>
            <input class="txt" id="tBox" maxlength="${LIM.t}" value="${esc(ex.t)}" placeholder="${esc((fmtOf(ex) && (FMT_TPH[ex.fm] || fmtOf(ex).titlePh)) || T.titlePh)}"></div>
          <details class="packet" open><summary>📁 Your case file (use these facts)</summary><ol>${P.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ol>${(P.wait || []).map(w => `<p class="wtr"><b>Wait, that's real?</b> ${esc(w)}</p>`).join("")}${linksHTML(st.place)}</details>
          ${FIELDS.map((f, i) => `<div class="tool"${i === 0 ? ' id="writeStart"' : ""}><h3>${i + 4} · ${fmtOf(ex) && fmtOf(ex).labels ? (() => { const lb = fmtLabel(fmtOf(ex), i, f).replace(/^[^A-Za-z]+\s*/, ""); return esc(lb) + (f.head.toLowerCase().startsWith(lb.toLowerCase()) ? ((r => r.split(/\s+/).filter(w => /[a-z]/.test(w)).length >= 2 ? ` <small class="fmt-was">(${esc(r)})</small>` : "")(f.head.toLowerCase().slice(lb.length).replace(/^[,:\s]+/, ""))) : ` <small class="fmt-was">(${esc(f.head.toLowerCase())})</small>`); })() : esc(f.head)}</h3><p class="hint">${esc(f.hint)}</p>${fmtOf(ex) && FMT_HINTS[ex.fm] ? `<p class="hint fmt-hint">${fmtOf(ex).icon} ${esc(FMT_HINTS[ex.fm][i] || "")}</p>` : ""}
            ${f.pickCase ? casePicker() : ""}
            ${(() => { const nb = f.pickCase && CASES[ex.cs] ? notesHTML("📒 Research notes: " + CASES[ex.cs].name + " (" + CASES[ex.cs].year + ")", CASES[ex.cs].notes ? { know: CASES[ex.cs].notes, ask: CASES[ex.cs].ask } : CASES[ex.cs].sum)
              : f.pickCase ? `<div class="usethis"><p class="ut-h">📒 Research notes</p><p>Pick a case above. Its notes will show up here.</p></div>`
              : P.help && P.help[f.k] ? notesHTML("📒 Research notes for this box", P.help[f.k]) : ""; const done = words(ex.fx[f.k]) >= f.min;
              return FMT_ON && nb && done ? `<details class="notes-fold"><summary>📒 Research notes (tap to open again)</summary>${nb}</details>` : nb; })()}
            <textarea class="txt fx" data-k="${f.k}" maxlength="${LIM.f}" placeholder="${esc(f.ph)}">${esc(ex.fx[f.k] || "")}</textarea>
            <div class="row" style="justify-content:space-between"><button type="button" class="starter fxStarter" data-k="${f.k}">Use a sentence starter</button><small class="cnt" id="cnt-${f.k}"></small></div></div>`).join("")}
          <div class="row"><button type="button" class="btn ghost" id="backBtn">← Case file</button>
            <button type="button" class="btn big gold" id="hangBtn">${st.hung ? "Update my " + esc(T.thing) + " ▶" : esc(T.hangBtn) + " ▶"}</button></div>
          <p class="msg" id="buildMsg"></p>
        </div>
        <div class="canvas-wrap"><p class="eyebrow">Your ${esc(T.thing)}, live</p><div id="canvas">${boardHTML(Object.assign({ p: st.place }, ex), { edit: true })}</div></div>
      </div></section>`;
    const counts = () => FIELDS.forEach(f => { const c = $("cnt-" + f.k); if (c) { const w = words(ex.fx[f.k]); c.textContent = w + " words" + (w < f.min ? " · need " + f.min + "+" : " ✓"); c.className = "cnt" + (w >= f.min ? " ok" : ""); } });
    const redrawCanvas = () => { $("canvas").innerHTML = boardHTML(Object.assign({ p: st.place }, ex), { edit: true }); wireDrops(); counts(); save(); };
    const keepScroll = fn => { const y = window.scrollY; fn(); window.scrollTo(0, y); };
    const place = (pi, slot) => {
      const at = ex.ph.indexOf(pi);
      if (at >= 0) { if (slot == null || slot === at) return; const op = ex.ph[slot], oc = ex.cp[slot]; ex.ph[slot] = pi; ex.cp[slot] = ex.cp[at]; ex.ph[at] = op == null ? null : op; ex.cp[at] = oc || ""; }
      else {
        if (slot == null) { slot = Array.from({ length: slots() }, (_, n) => n).find(n => ex.ph[n] == null); if (slot == null) { $("buildMsg").textContent = "All your frames are full. Tap ✕ on a label to swap a photo, or pick a layout with more frames."; $("buildMsg").className = "msg bad"; return; } }
        ex.ph[slot] = pi; ex.cp[slot] = "";
      }
      for (let n = 0; n < slots(); n++) if (ex.ph[n] === undefined) ex.ph[n] = null;
      save(); keepScroll(() => studioScreen(app));
    };
    function wireDrops() {
      $("canvas").querySelectorAll(".drop").forEach(f => {
        f.ondragover = e => { e.preventDefault(); f.classList.add("over"); };
        f.ondragleave = () => f.classList.remove("over");
        f.ondrop = e => { e.preventDefault(); const r = e.dataTransfer.getData("text/plain"); if (photoOf(st.place, r)) place(r, +f.dataset.slot); };
      });
    }
    wireDrops(); counts();
    app.querySelectorAll(".tr-ph").forEach(b => { b.onclick = () => place(b.dataset.ph, null); b.ondragstart = e => e.dataTransfer.setData("text/plain", b.dataset.ph); });
    app.querySelectorAll("[data-x]").forEach(b => b.onclick = () => { const n = +b.dataset.x; ex.ph[n] = null; ex.cp[n] = ""; save(); keepScroll(() => studioScreen(app)); });
    app.querySelectorAll("#fmtPick [data-fm]").forEach(b => b.onclick = () => {
      const F = FORMATS.find(f => f.id === b.dataset.fm); if (!F) return;
      const was = ex.fm; ex.fm = F.id; if (was !== F.id) { ex.mh = 0; if (F.font) ex.f = F.font; if (F.theme) { ex.c = F.theme; ex.cb = ""; ex.ca = ""; } }
      fixSlots(); save(); keepScroll(() => studioScreen(app));
    });
    if ($("fmtNext")) $("fmtNext").onclick = () => { const w = $("writeStart"); if (w) window.scrollTo({ top: w.getBoundingClientRect().top + window.scrollY - 95, behavior: "smooth" }); };
    app.querySelectorAll("#mhSeg [data-mh]").forEach(b => b.onclick = () => { ex.mh = +b.dataset.mh; app.querySelectorAll("#mhSeg button").forEach(s => s.classList.toggle("on", s === b)); redrawCanvas(); });
    app.querySelectorAll("#laySeg [data-l]").forEach(b => b.onclick = () => { ex.l = b.dataset.l; fixSlots(); save(); keepScroll(() => studioScreen(app)); });
    app.querySelectorAll(".sw[data-c]").forEach(b => b.onclick = () => { ex.c = b.dataset.c; ex.cb = ""; ex.ca = ""; app.querySelectorAll(".sw").forEach(s => s.classList.toggle("on", s === b)); redrawCanvas(); });
    app.querySelectorAll("#sizeSeg [data-z]").forEach(b => b.onclick = () => { ex.z = b.dataset.z; app.querySelectorAll("#sizeSeg button").forEach(s => s.classList.toggle("on", s === b)); redrawCanvas(); });
    app.querySelectorAll("#frameSeg [data-bd]").forEach(b => b.onclick = () => { ex.bd = b.dataset.bd; app.querySelectorAll("#frameSeg button").forEach(s => s.classList.toggle("on", s === b)); redrawCanvas(); });
    [["ptSeg", "pt"], ["tsSeg", "ts"], ["pfSeg", "pf"], ["bxSeg", "bx"]].forEach(([id, k]) => app.querySelectorAll("#" + id + " [data-" + k + "]").forEach(b => b.onclick = () => { ex[k] = b.dataset[k]; app.querySelectorAll("#" + id + " button").forEach(s => s.classList.toggle("on", s === b)); redrawCanvas(); }));
    if ($("cbPick")) $("cbPick").oninput = e => { ex.cb = e.target.value; redrawCanvas(); };
    if ($("caPick")) $("caPick").oninput = e => { ex.ca = e.target.value; redrawCanvas(); };
    if ($("mixReset")) $("mixReset").onclick = () => { ex.cb = ""; ex.ca = ""; keepScroll(() => studioScreen(app)); };
    app.querySelectorAll(".stk").forEach(b => b.onclick = () => { ex.sk = b.dataset.sk; app.querySelectorAll(".stk").forEach(s => s.classList.toggle("on", s === b)); redrawCanvas(); });
    app.querySelectorAll("#fontSeg [data-f]").forEach(b => b.onclick = () => { ex.f = b.dataset.f; app.querySelectorAll("#fontSeg button").forEach(s => s.classList.toggle("on", s === b)); redrawCanvas(); });
    app.querySelectorAll("input.cp").forEach(inp => inp.oninput = () => { ex.cp[+inp.dataset.n] = inp.value; redrawCanvas(); });
    app.querySelectorAll("textarea.fx").forEach(tb => tb.oninput = () => { ex.fx[tb.dataset.k] = tb.value; redrawCanvas(); });
    // Fold a box's research notes after it's written (Kiara: less scrolling to Post). Waits a beat so a click on the next box still lands.
    if (FMT_ON) app.querySelectorAll("textarea.fx").forEach(tb => tb.addEventListener("blur", () => setTimeout(() => {
      const f = FIELDS.find(x => x.k === tb.dataset.k), tool = tb.closest(".tool"), nb = tool && tool.querySelector(":scope > .usethis");
      if (!f || !nb || words(tb.value) < f.min) return;
      const y = window.scrollY, h0 = nb.offsetHeight, d = document.createElement("details"); d.className = "notes-fold"; d.innerHTML = "<summary>📒 Research notes (tap to open again)</summary>";
      nb.replaceWith(d); d.appendChild(nb);
      if (tool.getBoundingClientRect().top < 0) window.scrollTo(0, y - (h0 - d.offsetHeight));
    }, 250)));
    $("tBox").oninput = e => { ex.t = e.target.value; redrawCanvas(); };
    const blank = box => { box.focus(); const k = box.value.indexOf("____"); if (k >= 0) box.setSelectionRange(k, k + 4); };
    app.querySelectorAll(".lblStarter").forEach(b => b.onclick = () => { const n = +b.dataset.n, box = document.querySelector(`input.cp[data-n="${n}"]`); if (!box.value.trim()) { box.value = LABEL_STARTER; ex.cp[n] = LABEL_STARTER; redrawCanvas(); } blank(box); });
    if ($("toWriting")) $("toWriting").onclick = ev => { ev.preventDefault(); const w = $("writeStart"); if (w) w.scrollIntoView({ block: "start", behavior: "smooth" }); };
    app.querySelectorAll(".fxStarter").forEach(b => b.onclick = () => { const f = FIELDS.find(x => x.k === b.dataset.k), box = document.querySelector(`textarea.fx[data-k="${f.k}"]`); if (!box.value.trim()) { box.value = f.starter; ex.fx[f.k] = f.starter; redrawCanvas(); } blank(box); });
    if ($("caseSel")) $("caseSel").onchange = e => {
      const id = e.target.value, m = $("caseMsg");
      if (!id) return;
      if (CASES[id].fits.includes(st.place) || isTestT()) { ex.cs = id; save(); keepScroll(() => studioScreen(app)); return; }
      st.caseMiss = (st.caseMiss || 0) + 1; (st.caseMissList = st.caseMissList || []).push(CASES[id].name); save();
      e.target.value = ex.cs || "";
      m.className = "msg bad"; m.textContent = "Not a fit. " + CASES[id].name + " doesn't show " + PL[st.place].name + ". Think: which branch checked which in that case? Pick another one.";
    };
    $("backBtn").onclick = () => go(2);
    $("hangBtn").onclick = hang;
  }

  const GLUE = new Set("a an the is are was were be been being am because so but and or to of in on at for from it its they them their this that these those he she his her we our you your i with by had has have can could would will should not no than then if when who what why how which more less got get did do does there over up out all after before about into per one every while until since nearly just also only very much many most some any each couldn't didn't wasn't weren't don't doesn't can't won't isn't aren't they're it's that's".split(" "));
  const sentenceOk = v => { const w = String(v).toLowerCase().match(/[a-z']+/g) || []; if (w.length < 8) return true; return w.filter(x => GLUE.has(x)).length / w.length >= 0.10; };   // real samples score 0.15+, keyword lists 0.00–0.07
  const sourceText = () => { const P = PL[st.place] || {}, h = P.help || {}, C = CASES[st.ex.cs] || {};
    const boards = Object.values(CUR).map(c => Object.values(c.fx || {}).join(" \n ")).concat(W.on ? liveExhibits().map(e => Object.values(e.ex.fx || {}).join(" \n ")) : []);
    return [].concat(P.facts || [], Object.values(h).map(helpText), C.notes || [], C.sum || [], boards).join(" \n ").toLowerCase(); };
  const allText = () => [].concat(...Object.values(PL).map(P => [].concat(P.facts || [], Object.values(P.help || {}).map(helpText))), Object.values(CUR).map(c => Object.values(c.fx || {}).join(" \n ")), W.on ? liveExhibits().map(e => Object.values(e.ex.fx || {}).join(" \n ")) : []).join(" \n ").toLowerCase();
  const copiedRun = (v, wide) => { const src = (wide ? allText() : sourceText()).replace(/[^a-z0-9\n ]+/g, " ").replace(/ +/g, " "), w = String(v).toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/).filter(Boolean);
    for (let i = 0; i + 10 <= w.length; i++) if (src.includes(" " + w.slice(i, i + 10).join(" ") + " ")) return true; return false; };
  function hang() {
    const msg = $("buildMsg"), ex = st.ex;
    const bad = (t, el) => { msg.textContent = t; msg.className = "msg bad"; const old = document.getElementById("gateNear"); if (old) old.remove(); if (el) { const near = document.createElement("p"); near.id = "gateNear"; near.className = "msg bad"; near.textContent = t; (el.closest(".tool") || el.parentNode).appendChild(near); el.focus(); el.scrollIntoView({ block: "center", behavior: "smooth" }); } };
    const plainOk = s => { const w = String(s).toLowerCase().match(/[a-z']+/g) || []; return !(w.some(x => JUNK.test(x)) || /(.)\1{3,}/.test(s) || new Set(w).size < Math.ceil(w.length / 2)); };
    if (FMT_ON && !isTestT() && !fmtOf(ex)) return bad("Pick what you're making first: tap a poster, magazine, sign, post, movie, or front page at the top.", $("fmtPick"));
    if (!isTestT()) {
      const placed = ex.ph.filter(n => n != null);
      if (placed.length < 1) return bad("Step 2: put a photo in the frame.");
      for (let n = 0; n < ex.ph.length; n++) if (ex.ph[n] != null) {
        const box = document.querySelector(`input.cp[data-n="${n}"]`), v = (ex.cp[n] || "").trim();
        if (words(v) < 5) return bad("Step 2: write a label for frame " + (n + 1) + " (5+ words: what it is and why it matters).", box);
        if (/_{2,}/.test(v)) return bad("Step 2: fill in the blanks (____) in the label.", box);
        const capHit = (String(photoOf(st.place, ex.ph[n]).cap).toLowerCase().match(/[a-z]{4,}/g) || []).some(w => v.toLowerCase().includes(w.slice(0, 5)));
        if (!plainOk(v) || COPIED.test(v) || (topicHits(st.place, v) < 1 && !capHit)) return bad("Step 2: say what the photo shows and why it matters to your topic.", box);
      }
      const tw = words(ex.t);
      if (tw < 3 || tw > 10 || !plainOk(ex.t) || COPIED.test(ex.t)) return bad("Step 3: write your own title, 3–10 words.", $("tBox"));
      const seen = new Set();
      for (let i = 0; i < FIELDS.length; i++) {
        const f = FIELDS[i], el = document.querySelector(`textarea.fx[data-k="${f.k}"]`), v = String(ex.fx[f.k] || "").trim(), step = "Step " + (i + 4) + " (" + f.head + "): ";
        if (words(v) < f.min) return bad(step + "write at least " + f.min + " words.", el);
        if (/_{2,}/.test(v)) return bad(step + "fill in the blanks (____) with your own words.", el);
        if (!plainOk(v) || COPIED.test(v)) return bad(step + "try using different words.", el);
        // Fynn 12-16 ("do those"): stop keyword lists and copied notes. Real sentences need small glue words (the, is, because…).
        { const key0 = v.toLowerCase().replace(/[^a-z]/g, "").slice(0, 40); if (seen.has(key0)) return bad(step + "don't repeat another box. Each box says something new.", el); }
        if (!sentenceOk(v)) return bad(step + "write it as real sentences, not a list of words. Try the sentence starter.", el);
        if (copiedRun(v)) return bad(step + "put it in your own words. Don't copy the notes word for word.", el);
        if (f.pickCase && !CASES[ex.cs]) return bad(step + "pick a real case from class that fits your check.", $("caseSel"));
        if (f.pickCase ? caseHits(ex.cs, v) < f.hits : topicHits(st.place, v) < f.hits) return bad(step + f.need, el);
        if (f.must && !f.must.test(v)) return bad(step + f.mustMsg, el);
        const key = v.toLowerCase().replace(/[^a-z]/g, "").slice(0, 40);
        if (seen.has(key)) return bad(step + "don't repeat another box. Each box says something new.", el);
        seen.add(key);
        if (window.classJunkStop) { const j = window.classJunkStop(el, { prompt: f.head + ": " + f.hint, starter: f.starter, source: "from the case file" }); if (j) return bad(step + j, el); }
      }
    } else {
      const c = CUR[st.place];
      if (ex.ph.filter(n => n != null).length < 1) { ex.ph = c.ph.slice(0, slots()).map(i => st.place + ":" + i); ex.cp = ex.ph.map(r => photoOf(st.place, r).cap); }
      if (!ex.t) ex.t = "Test T. preview: " + c.t;
      if (FMT_ON && !fmtOf(ex)) ex.fm = c.fm || "classic";
      FIELDS.forEach(f => { if (!ex.fx[f.k]) ex.fx[f.k] = c.fx[f.k]; });
      if (!ex.cs && c.cs) ex.cs = c.cs;
    }
    ex.cp = ex.cp.map(c => String(c || "").trim());
    st.hung = true; st.justHung = true; save();
    pushNow();
    go(4);
  }

  // ---------------- The gallery wall ----------------
  let filter = 0;
  function wallScreen(app) {
    const first = st.justHung; st.justHung = false; save();
    app.innerHTML = `<div class="tabs" role="tablist"><button type="button" class="tab on" id="tabWall" role="tab">📌 The wall (answer questions)</button><button type="button" class="tab" id="tabGal" role="tab">🖼️ Class gallery (everyone's turned-in work)</button></div>
      <div id="galPane" hidden></div><div id="wallPane">
      ${first ? `<section class="card opening"><div class="ribbon">📌 Now showing</div><h2>Your ${esc(T.thing)} is on the wall.</h2><p>${esc(T.wallOpen)}</p></section>` : ""}
      <section class="hall">
        <div class="hall-head">
          <div><p class="hall-kick">${esc(T.hallKick)}</p><h2>${esc(T.hallTitle)}</h2></div>
          <span class="livechip" id="liveChip"></span>
        </div>
        ${FMT_ON ? `<p class="pc-board" id="pcBoard"></p>` : ""}
        <p class="hall-tip">Every topic has a finished <b>Curator's pick</b> ready now. Visit that one or a classmate's on the same topic. Either one stamps your passport. <b>The questions are new situations.</b> Read the ${esc(T.thing)} closely; the case-file facts only open after a wrong try.</p>
        <div class="passport" id="passport"></div>
        <div class="filters" id="filters"></div>
        <div class="wall" id="wall"></div>
      </section>
      <section class="card">
        <h3>Your ${esc(T.thing)}</h3>
        <div class="mine-wrap">${boardHTML(Object.assign({ p: st.place }, st.ex))}</div>
        <div class="row" style="margin-top:12px"><button type="button" class="btn ghost" id="editBtn">✏️ Edit my ${esc(T.thing)}</button><span class="muted" id="myStars"></span></div>
      </section>
      <section class="card done-card" id="finish"></section></div>`;
    $("editBtn").onclick = () => go(3);
    $("tabWall").onclick = () => { $("tabWall").classList.add("on"); $("tabGal").classList.remove("on"); $("wallPane").hidden = false; $("galPane").hidden = true; };
    $("tabGal").onclick = () => { $("tabGal").classList.add("on"); $("tabWall").classList.remove("on"); $("wallPane").hidden = true; $("galPane").hidden = false; loadGallery(st.turnedIn); };
    drawWall();
    startWall();
  }
  function drawWall() {
    if (!$("wall")) return;
    const live = liveExhibits();
    const mine = keyOf(short(st.name));
    const all = live.filter(e => e.key !== mine).concat(Object.keys(PL).map(curator));
    $("liveChip").className = "livechip" + (W.live ? "" : " off");
    $("liveChip").textContent = W.live ? "Live · " + live.length + " classmate " + (live.length === 1 ? T.thing : T.things) : W.on ? "Connecting to the wall…" : "Curator " + T.things;
    $("passport").innerHTML = `<b>Gallery passport:</b> ${ORDER.map(p => {
      const own = p === st.place, v = st.visits[p];
      return `<span class="stamp${own ? " own" : v && v.done ? " got" : ""}">${own ? "✎" : v && v.done ? "✓" : "○"} ${esc(PL[p].icon)} ${esc(PL[p].name)}</span>`; }).join("")}`;
    $("filters").innerHTML = [0].concat(DAYNUMS).map(d => `<button type="button" class="chip${filter === d ? " on" : ""}" data-d="${d}">${d ? esc(T.room) + " " + d + " · " + esc(dayOf(d).name) : "All"}</button>`).join("");
    $("filters").querySelectorAll(".chip").forEach(b => b.onclick = () => { filter = +b.dataset.d; drawWall(); });
    const shown = all.filter(e => !filter || PL[e.ex.p].day === filter)
      .sort((a, b) => (a.curator - b.curator) || (PL[a.ex.p].day - PL[b.ex.p].day));
    const top3 = FMT_ON ? [] : Object.keys(starCount).filter(k => starCount[k] > 0).sort((a, b) => starCount[b] - starCount[a]).slice(0, 3);
    const lead = {};   // format -> leading classmate exhibit
    if (FMT_ON) { live.concat(st.hung ? [{ key: mine, ex: st.ex }] : []).forEach(e => { const n = starCount[e.key] || 0, f = fmtIdOf(e.ex); if (n > 0 && (!lead[f] || n > lead[f].n)) lead[f] = { key: e.key, n }; });
      const pc = $("pcBoard"); if (pc) pc.innerHTML = `<b>🏆 People's Choice:</b> ` + (Object.keys(lead).length ? FORMATS.filter(f => lead[f.id]).map(f => `<span class="pc-chip">${f.icon} ${esc(BEST[f.id])}: ${lead[f.id].key === mine ? "yours!" : "#" + numOf(lead[f.id].key)} · ${lead[f.id].n} vote${lead[f.id].n === 1 ? "" : "s"}</span>`).join("") : `<span class="pc-none">No votes yet. Open a classmate's ${esc(T.thing)} and vote for the best one in each format. One vote per format.</span>`); }
    const winOf = k => FMT_ON ? Object.keys(lead).find(f => lead[f].key === k) : null;
    $("wall").innerHTML = shown.map(e => {
      const P = PL[e.ex.p], v = st.visits[e.ex.p], seen = v && v.key === e.key;
      return `<button type="button" class="hang" data-k="${esc(e.key)}"><span class="spot"></span>${boardHTML(e.ex, { mini: true })}
        ${top3.includes(e.key) ? `<span class="ribbon-pc">🏅 People's Choice</span>` : winOf(e.key) ? `<span class="ribbon-pc">🏆 ${esc(BEST[winOf(e.key)])}</span>` : ""}<span class="plaque">${e.curator ? "Curator's pick · ready now" : esc(T.Thing) + " #" + numOf(e.key)} · ${esc(P.name)}${starCount[e.key] ? (FMT_ON ? " · 🏆" : " · ⭐") + starCount[e.key] : ""}${seen ? " · ✓ visited" : ""}</span></button>`; }).join("");
    $("wall").querySelectorAll(".hang").forEach(b => b.onclick = () => { const e = all.find(x => x.key === b.dataset.k); if (e) zoom(e); });
    const ms = starCount[mine]; $("myStars").textContent = ms ? (FMT_ON ? "🏆 Yours has " + ms + " vote" + (ms === 1 ? "" : "s") + " for " + BEST[fmtIdOf(st.ex)] : "⭐ Yours has " + ms + " star" + (ms === 1 ? "" : "s")) : "";
    drawFinish();
  }
  // ---------------- Class gallery (all week, from the saver's "Gallery" tab; numbers only, no names) ----------------
  const packEx = ex => Object.assign(styleOf(ex), { p: st.place, t: ex.t, cs: ex.cs || "", fx: ex.fx, ph: ex.ph, cp: ex.cp });
  // Finish page (Fynn 12-07: "when they are all done with the whole thing they will see a page of the completed works").
  // Opens by itself after a turn-in. Shows the all-week Class gallery; if the saver's gallery isn't on, it shows
  // today's wall (classmates' finished work + the Curator's picks) so there is always a page of completed works.
  async function loadGallery(finale) {
    const pane = $("galPane");
    pane.innerHTML = `${finale ? `<section class="card finale"><div class="big">🎉</div><h2>You finished! Your ${esc(T.thing)} is in the gallery.</h2><p>Here's everyone's completed work. Tap any ${esc(T.thing)} to look closer.</p>${st.level ? `<div class="level-card">${levelHTML(st.level)}</div>` : ""}</section>` : ""}
      <section class="hall"><div class="hall-head"><div><p class="hall-kick">${esc(T.hallKick)}</p><h2 id="galTitle">Class gallery</h2></div></div><p class="hall-tip" id="galTip">Every ${esc(T.thing)} your classmates turned in this week, from every class period. Names stay hidden. Tap one to look closer.</p><div class="wall" id="galWall"><p class="muted">Loading the gallery…</p></div></section>`;
    const mine = keyOf(short(st.name));
    let list = null;
    try {
      const d = await call({ action: "gallery_list", project: ID }); if (!d || !d.ok) throw new Error(d && d.error || "off");
      list = (d.items || []).map(it => { try { return { key: it.k, t: it.t, ex: JSON.parse(it.poster) }; } catch (e) { return null; } }).filter(e => e && PL[e.ex.p] && e.ex.t);
      if (st.turnedIn && st.hung && !list.some(e => e.key === mine)) list.unshift({ key: mine, ex: packEx(st.ex) });
    } catch (e) { list = null; }
    if (!list) {
      $("galTitle").textContent = "Today's finished work";
      $("galTip").textContent = "Your " + T.thing + ", your classmates' from today, and a finished Curator's pick for every topic. Tap one to look closer.";
      list = (st.hung ? [{ key: mine, ex: packEx(st.ex) }] : []).concat(liveExhibits().filter(e => e.key !== mine), Object.keys(PL).map(curator));
    }
    if (!list.length) { $("galWall").innerHTML = `<p class="muted">Nothing turned in yet. Be the first!</p>`; return; }
    const lab = e => e.key === mine ? "Yours" : e.curator ? "Curator's pick" : T.Thing + " #" + numOf(e.key);
    $("galWall").innerHTML = list.map((e, n) => `<button type="button" class="hang" data-n="${n}"><span class="spot"></span>${boardHTML(e.ex, { mini: true })}<span class="plaque">${esc(lab(e))} · ${esc(PL[e.ex.p].name)}</span></button>`).join("");
    $("galWall").querySelectorAll(".hang").forEach(b => b.onclick = () => {
      const e = list[+b.dataset.n];
      let ov = document.createElement("div"); ov.id = "zoom"; ov.className = "zoom"; ov.setAttribute("role", "dialog"); document.body.appendChild(ov); document.body.classList.add("zoomed");
      ov.innerHTML = `<div class="zoom-in gal-zoom"><div class="zoom-bar"><b>${esc(lab(e))} · ${esc(PL[e.ex.p].name)}</b><button type="button" class="btn ghost" id="closeZoom">✕ Back to the gallery</button></div>${boardHTML(e.ex)}</div>`;
      const close = () => { ov.remove(); document.body.classList.remove("zoomed"); };
      $("closeZoom").onclick = close; ov.onclick = ev => { if (ev.target === ov) close(); };
    });
  }

  const explainOk = () => {
    const x = st.explain || {}, v = String(x.text || "").trim();
    if (!x.pick) return "Pick ONE question to answer.";
    if (words(v) < 25) return "Write at least 3 sentences (25+ words).";
    if (!isTestT() && !sentenceOk(v)) return "Write real sentences, not a list of words. Try the sentence starter.";
    if (!isTestT() && copiedRun(v, true)) return "Put it in your own words. Don't copy a report or the notes word for word.";
    if (/_{2,}/.test(v)) return "Fill in the blanks (____) with your own words.";
    if (!isTestT() && Math.max(0, ...Object.keys(PL).map(k => topicHits(k, v))) < 4) return "Use facts from the wall: name the topic and give a fact, a name, a date, or a number you saw.";
    return "";
  };
  function drawFinish() {
    const left = toVisit().filter(p => !(st.visits[p] && st.visits[p].done));
    const x = st.explain || (st.explain = { pick: "", text: "" });
    const E = EXPLAIN.find(e => e.id === x.pick);
    const open = !left.length || isTestT();
    $("finish").innerHTML = `${left.length ? `<p><b>${left.length} left on your passport:</b> ${left.map(p => esc(PL[p].name)).join(", ")}. The last step opens when your passport is full.</p>` : `<div class="big">${esc(T.doneIcon)}</div><h2>Passport full. You walked the whole wall.</h2>`}
      ${open ? `<div class="explain">
        <h3>Last step · Explain It</h3>
        <p>Pick ONE question. Answer it in 3–4 sentences in your own words. Use at least one real case or fact from the wall.</p>
        <div class="xpick-one">${EXPLAIN.map(e => `<label class="xpick${x.pick === e.id ? " on" : ""}"><input type="radio" name="exPick" value="${e.id}"${x.pick === e.id ? " checked" : ""}${st.turnedIn ? " disabled" : ""}> <span>${esc(e.q)}</span></label>`).join("")}</div>
        ${E ? `<p class="hint"><b>${esc(E.four)}</b></p>
        <textarea class="txt" id="exBox" rows="6" maxlength="1200" placeholder="3–4 sentences. Stuck? Tap 'Use a sentence starter.'"${st.turnedIn ? " disabled" : ""}>${esc(x.text)}</textarea>
        <div class="row"><button type="button" class="starter" id="exStarter"${st.turnedIn ? " disabled" : ""}>Use a sentence starter</button></div>` : ""}
      </div>` : ""}
      <button type="button" class="btn big gold" id="sendBtn"${(!open || st.turnedIn) ? " disabled" : ""}>${st.turnedIn ? "✓ Turned in" : "Turn in"}</button>
      <p class="msg${st.turnedIn ? " good" : ""}" id="sendMsg" role="status">${st.turnedIn ? "✓ Turned in. Your teacher can see your work, and it's in the Class gallery." : ""}</p>`;
    $("finish").querySelectorAll('input[name="exPick"]').forEach(r => r.onchange = () => { x.pick = r.value; save(); drawFinish(); });
    if ($("exBox")) $("exBox").oninput = e => { x.text = e.target.value; save(); };
    if ($("exStarter")) $("exStarter").onclick = () => { const b = $("exBox"); if (!b.value.trim()) { b.value = E.starter; x.text = E.starter; save(); } b.focus(); const k = b.value.indexOf("____"); if (k >= 0) b.setSelectionRange(k, k + 4); };
    $("sendBtn").onclick = send;
    if (st.turnedIn) showLevel();
  }
  const nextUp = () => toVisit().find(p => !(st.visits[p] && st.visits[p].done));
  function zoom(e) {
    const P = PL[e.ex.p], pk = e.ex.p;
    const own = st.place === pk;
    const pre = "g-" + pk + "-";
    const label = (e.curator ? "Curator's pick" : T.Thing + " #" + numOf(e.key)) + " · " + P.name;
    let ov = $("zoom");
    if (!ov) { ov = document.createElement("div"); ov.id = "zoom"; ov.className = "zoom"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); document.body.appendChild(ov); document.body.classList.add("zoomed"); }
    const close = () => { ov.remove(); document.body.classList.remove("zoomed"); route(); drawWall(); if (!toVisit().some(p => !(st.visits[p] && st.visits[p].done)) && $("finish")) setTimeout(() => $("finish").scrollIntoView({ block: "start", behavior: "smooth" }), 50); };
    const draw = () => {
      const v = st.visits[pk];
      const done = i => !!(v && v.right && v.right[i]);
      const QS = qList(P, pre);
      const allDone = QS.every((_, i) => done(i));
      const starred = st.starred.includes(e.key);
      const missed = [0, 1, 2].some(i => st.wrong[pre + i]) || isTestT();
      ov.innerHTML = `<div class="zoom-in">
        <div class="zoom-bar"><b>${esc(label)}</b><button type="button" class="btn ghost" id="closeZoom">✕ Back to the wall</button></div>
        <div class="zoom-grid">
          <div>${boardHTML(e.ex)}
            <div class="row" style="margin-top:10px">${!FMT_ON ? `<button type="button" class="star${starred ? " on" : ""}" id="starBtn">${starred ? "⭐ Starred" : "☆ Star this " + esc(T.thing)}</button>`
              : e.curator ? `<span class="muted">🏆 Curator's picks can't win People's Choice. Vote for a classmate's.</span>`
              : (() => { const f = fmtIdOf(e.ex), vk = st.votes[f]; return vk === e.key ? `<button type="button" class="star on" id="starBtn" disabled>🏆 Your vote for ${esc(BEST[f])}</button>`
                  : vk ? `<span class="muted">🏆 You already used your ${esc(BEST[f])} vote. One vote per format.</span>`
                  : `<button type="button" class="star" id="starBtn">🏆 Vote: ${esc(BEST[f])}</button><small class="muted" style="margin-left:6px">One vote per format, so pick your favorite.</small>`; })()}</div>
            ${missed ? `<details class="label-card" open><summary>📋 Case file unlocked: the facts on ${esc(P.name)}</summary><ol>${P.facts.map(f => `<li>${esc(f)}</li>`).join("")}</ol></details>` : `<p class="muted locknote">🔒 The case file opens if you miss a question.</p>`}
          </div>
          <div>${own ? `<div class="check"><p class="q">This is your own topic. You already answered its questions. Pick a different one to stamp your passport.</p></div>`
            : v && v.done && v.key !== e.key ? `<div class="check done"><p class="ok">✓ You already stamped ${esc(P.name)} with ${esc(v.label)}. You can still look and ${FMT_ON ? "vote" : "give stars"}.</p></div>`
            : `<p class="muted">Use what this ${esc(T.thing)} teaches. These are new situations, so think about what would happen.</p>${QS.map((q, i) => checkHTML(pre + i, q, done(i), i + 1)).join("")}
               ${allDone ? `<p class="msg good">✓ ${esc(P.name)} stamped on your passport!</p>${(() => { const all = toVisit(), n = all.filter(p => st.visits[p] && st.visits[p].done).length; return n === Math.ceil(all.length / 2) ? `<p class="halfway">🎉 <b>Halfway there.</b> Your work is saved on this Chromebook. Stretch, then keep going. ${all.length - n} to go.</p>` : ""; })()}<div class="row">${nextUp() ? `<button type="button" class="btn gold" id="goNext">Next: ${esc(PL[nextUp()].name)} ▶</button>` : ""}<button type="button" class="btn ${nextUp() ? "ghost" : "gold"}" id="nextBtn">Back to the wall</button></div>` : ""}`}
          </div>
        </div></div>`;
      $("closeZoom").onclick = close;
      if ($("nextBtn")) $("nextBtn").onclick = close;
      if ($("goNext")) $("goNext").onclick = () => { const np = nextUp(); const live = liveExhibits().filter(x => x.ex.p === np && x.key !== keyOf(short(st.name))); zoom(live.length ? live[Math.floor(Math.random() * live.length)] : curator(np)); };
      if ($("starBtn")) $("starBtn").onclick = () => { if (st.starred.includes(e.key)) return; if (FMT_ON) { const f = fmtIdOf(e.ex); if (e.curator || st.votes[f]) return; st.votes[f] = e.key; } st.starred.push(e.key); starCount[e.key] = (starCount[e.key] || 0) + 1; save(); sendStar(e.key); draw(); };
      wireChecks(ov, cid => {
        const i = +cid.slice(pre.length);
        const rec = st.visits[pk] || { place: pk, key: e.key, label, right: {} };
        rec.right[i] = true; rec.done = qList(P, pre).every((_, k) => rec.right[k]);
        st.visits[pk] = rec;
      }, () => { save(); draw(); });
    };
    ov.onclick = ev => { if (ev.target === ov) close(); };
    document.onkeydown = ev => { if (ev.key === "Escape" && $("zoom")) close(); };
    draw();
    ov.scrollTop = 0;
  }

  // ---------------- Turn in ----------------
  async function send() {
    const msg = $("sendMsg");
    if (!galleryDone() && !isTestT()) { msg.textContent = "Fill your passport first: every topic you didn't build."; msg.className = "msg bad"; return; }
    if (!isTestT()) {
      const bad = explainOk();
      if (bad) { msg.textContent = "Explain It: " + bad; msg.className = "msg bad"; if ($("exBox")) $("exBox").focus(); return; }
      if (window.classJunkStop && $("exBox")) { const E = EXPLAIN.find(e => e.id === st.explain.pick); const j = window.classJunkStop($("exBox"), { prompt: E.q, starter: E.starter, source: "from the wall" }); if (j) { msg.textContent = "Explain It: " + j; msg.className = "msg bad"; return; } }
    }
    if (typeof window.classTurnIn !== "function") { msg.textContent = "Turn-in isn't working right now. Keep this page open and tell your teacher."; msg.className = "msg bad"; return; }
    const P = PL[st.place];
    const checks = [];
    KNOW.forEach((k, i) => checks.push({ id: "k" + i, q: Object.assign({ std: k.std }, k.q), where: "Know it · " + k.title }));
    P.q.forEach((q, i) => checks.push({ id: st.place + "-r" + i, q, where: "Research · " + P.name }));
    toVisit().forEach(p => { if (st.visits[p]) PL[p].q.forEach((q, i) => checks.push({ id: "g-" + p + "-" + i, q, where: "Gallery · " + PL[p].name })); });
    const first = checks.filter(c => !st.wrong[c.id]).length;
    const answers = { "Standard": STANDARD, "Counts as": T.countsAs, "First-try correct": first + " of " + checks.length };
    const byStd = {};
    checks.forEach(c => { const k = c.q.std; byStd[k] = byStd[k] || [0, 0]; byStd[k][1]++; if (!st.wrong[c.id]) byStd[k][0]++; });
    answers["First-try by standard"] = Object.keys(byStd).sort().map(k => k + ": " + byStd[k][0] + " of " + byStd[k][1]).join(" · ");
    answers[T.Thing + " · topic"] = T.room + " " + P.day + " · " + P.name;
    const nameOfCheck = id => { const k = id.replace(/^g-/, "").replace(/-r?\d+$/, ""); return PL[k] ? PL[k].name : ""; };
    const miss = checks.filter(c => st.wrong[c.id]).map(c => nameOfCheck(c.id)).filter(Boolean);
    answers["Topics to review"] = miss.length ? Array.from(new Set(miss)).join(", ") : "None";
    answers[T.Thing + " · title"] = st.ex.t.trim();
    if (FMT_ON && !fmtOf(st.ex) && isTestT() && CUR[st.place] && CUR[st.place].fm) st.ex.fm = CUR[st.place].fm;   // Test T. jumps skip the studio
    if (FMT_ON && fmtOf(st.ex)) { const F = fmtOf(st.ex), N = FMT_NAMES[F.id]; answers[T.Thing + " · format"] = F.name + (N ? " (" + N[Math.min(+st.ex.mh || 0, N.length - 1)] + ")" : ""); }
    if (CASES[st.ex.cs]) { answers["Case picked"] = CASES[st.ex.cs].name + " (" + CASES[st.ex.cs].year + ")"; answers["Case picks that didn't fit"] = st.caseMiss ? st.caseMiss + ": " + st.caseMissList.join(", ") : "None"; }
    FIELDS.forEach(f => { const sd = /your/i.test(f.std) && PL[st.place] ? [...new Set((PL[st.place].q || []).map(q => q.std))].join(", ") : f.std; answers["Writing: " + f.head + " (" + sd + ")"] = String(st.ex.fx[f.k] || "").trim(); });
    st.ex.ph.forEach((r, n) => { const ph = photoOf(st.place, r); if (ph) answers["Writing: Photo label " + (n + 1)] = (st.ex.cp[n] || "").trim() + "  [photo: " + ph.cap + "]"; });
    { const E = EXPLAIN.find(e => e.id === (st.explain || {}).pick); if (E) { answers["Explain It · question (" + E.std + ")"] = E.q; answers["Writing: Explain It"] = String(st.explain.text || "").trim(); } }
    checks.forEach(c => { const w = st.wrong[c.id]; answers[c.q.std + " · " + c.where + " · " + c.q.t] = c.q.o[0] + (w ? " (after " + w + " wrong " + (w === 1 ? "try" : "tries") + ")" : " (first try)"); });
    const backups = [st.place + "-r"].concat(toVisit().map(p => "g-" + p + "-")).filter(pre => st.wrong[pre + 0] || st.wrong[pre + 1]);
    answers["Backup questions (effort, not scored)"] = backups.length + " topic" + (backups.length === 1 ? "" : "s") + (backups.length ? ": " + backups.map(pre => nameOfCheck(pre + "0")).join(", ") : "");
    const lv = levels(byStd, first, checks.length);
    answers["Level shown to student"] = "Overall " + lv.overall + " · " + lv.rows.map(r => r.std.replace("SS.9-12.", "") + " " + r.level).join(" · ");
    answers["Gallery visits"] = toVisit().map(p => st.visits[p] ? st.visits[p].label : PL[p].name + ": not visited").join(" · ");
    answers["Stars given"] = String(st.starred.length);
    $("sendBtn").disabled = true; msg.textContent = "Sending your work…"; msg.className = "msg";
    try {
      const res = await window.classTurnIn(OLD_API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ studentName: short(st.name), assignmentId: ID, assignmentTitle: TITLE, answers }) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your work did not save. Try again.");
      st.turnedIn = true; st.level = lv; save();
      if (!isTestT()) call({ action: "gallery_add", project: ID, k: keyOf(short(st.name)), poster: JSON.stringify(packEx(st.ex)) }).catch(() => {});
      msg.textContent = "✓ Turned in. Your teacher can see your work. Yours stays on the wall."; msg.className = "msg good";
      $("sendBtn").textContent = "✓ Turned in"; route(); showLevel();
      setTimeout(() => { if ($("tabGal")) { $("tabGal").click(); window.scrollTo({ top: topOfApp(), behavior: "smooth" }); } }, 2500);
    } catch (err) { msg.textContent = err.message || "Could not turn in. Try again."; msg.className = "msg bad"; $("sendBtn").disabled = false; }
  }

  // ---------------- Level at the end (one-time exception, Fynn 12-04) ----------------
  const lvOf = pct => pct >= 90 ? 3 : pct >= 70 ? 2 : 1;
  function levels(byStd, first, total) {
    const rows = Object.keys(byStd).sort().map(k => { const [r, n] = byStd[k], pct = n ? Math.round(100 * r / n) : 0; return { std: k, right: r, of: n, pct, level: lvOf(pct) }; });
    const pct = total ? Math.round(100 * first / total) : 0;
    return { overall: lvOf(pct), pct, first, total, rows };
  }
  const LV_WORDS = { 1: "Beginning", 2: "Approaching", 3: "Proficient" };
  function showLevel() {
    const lv = st.level; if (!lv || !$("finish")) return;
    const old = $("levelCard"); if (old) old.remove();
    const box = document.createElement("div"); box.id = "levelCard"; box.className = "level-card";
    box.innerHTML = levelHTML(lv);
    $("finish").appendChild(box);
  }
  function levelHTML(lv) {
    return `<p class="lv-kick">Your level this time</p>
      <div class="lv-big"><span class="lv-num">${lv.overall}</span><span><b>${LV_WORDS[lv.overall]}</b><small>${lv.first} of ${lv.total} questions right on the first try (${lv.pct}%)</small></span></div>
      <p class="lv-done">✓ You finished the whole project. That counts.</p>
      <ul class="lv-rows">${lv.rows.map(r => { const k = KNOW.find(c => c.std === r.std); return `<li><span>${k ? esc(k.title) + " <small>(" + esc(r.std.replace("SS.9-12.", "")) + ")</small>" : esc(r.std.replace("SS.9-12.", ""))}</span><b>Level ${r.level}</b><small>${r.right} of ${r.of}</small></li>`; }).join("")}</ul>
      ${lv.overall === 1 ? `<p class="lv-note"><b>Level 1 so far</b> just means a lot of first tries missed. It is not your final grade.</p>` : ""}<p class="lv-note">Your teacher reads your ${esc(T.thing)} and your Explain It answer. Strong writing that explains <b>why</b> can raise you to a <b>4</b>. Want a higher level? You can redo this anytime; your best try counts.</p>`;
  }

  // ---------------- Start over / welcome back ----------------
  $("restartBtn").onclick = () => {
    if (!confirm("Start over? This clears your work on this Chromebook.")) return;
    // Fynn 12-16 ("can't cheat at all"): Start over keeps every wrong try, so restarting can't wipe misses and fake a perfect first try.
    const name = st.name, wrong = st.wrong || {}; st = fresh(); st.name = name; st.wrong = wrong;
    save(); render();
  };
  if (st.screen > 0 && st.name) {
    const w = $("welcome"); w.style.display = "block";
    const step = st.turnedIn ? "You already turned this in." : !knowDone() ? "You're on step 1 of 5: Know it." : !researchDone() ? "You're on step 2 of 5: the case file." : !st.hung ? "You're on step 3 of 5: the design studio." : !galleryDone() ? "You're on step 4 of 5: the wall. " + toVisit().filter(p => !(st.visits[p] && st.visits[p].done)).length + " left." : "You're on step 5 of 5: Explain It.";
    w.textContent = "👋 Welcome back, " + st.name + (/\.$/.test(st.name) ? "" : ".") + " Your work was saved. " + step;
  }
  if (st.screen === 2 && !knowDone() && KNOW.length) st.screen = 1;
  if (st.screen >= 3 && !st.place) st.screen = 2;
  if (st.screen >= 4 && !st.hung) st.screen = 3;
  render();
  if (st.hung) startWall();

  // ---------------- Test T. skip bar (shared/turnin.js) ----------------
  const SCREENS = [["Start", 0], ["Know it", 1], ["Choose + research", 2], ["Design studio", 3], ["Wall + gallery", 4]];
  try {
    (window.classTestHooks = window.classTestHooks || []).push({
      count: () => SCREENS.length,
      index: () => Math.max(0, SCREENS.findIndex(x => x[1] === st.screen)),
      label: i => SCREENS[i][0],
      go: i => {
        if (st.name && !TEST_NAME.test(String(st.name).trim())) { toast("Skipping is only for the test student."); return; }
        const scr = SCREENS[i][1];
        if (!st.name) st.name = "Test T.";
        if (scr >= 3 && !st.place) st.place = ORDER[0];
        if (scr >= 4 && !st.hung) { const c = CUR[st.place]; st.ex = { l: c.l, c: c.c, f: c.f, cs: c.cs || "", t: "Test T. preview: " + c.t, fx: Object.assign({}, c.fx), ph: c.ph.slice(), cp: c.ph.map(n => PL[st.place].photos[n].cap) }; st.hung = true; }
        if (scr >= 4 && !(st.explain && st.explain.pick)) st.explain = { pick: EXPLAIN[0].id, text: "Test T. preview answer." };
        if ($("zoom")) { $("zoom").remove(); document.body.classList.remove("zoomed"); }
        st.screen = scr; save(); render();
      },
      solve: () => { if (!isTestT()) return; const b = [...document.querySelectorAll(".opt[data-c]:not([disabled])")].find(x => order[x.dataset.c] && order[x.dataset.c][+x.dataset.i] === 0); if (b) b.click(); }
    });
    if (window.classTestSkip) window.classTestSkip.refresh();
  } catch (e) {}
})();
