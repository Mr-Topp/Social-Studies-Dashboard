// =====================================================================
//  WHERE STUDENT WORK GOES
//  Every activity that turns in work uses this one file.
//
//  Paste your Google Apps Script web-app address between the quotes.
//  It looks like: https://script.google.com/macros/s/AKfy.../exec
//  While it is empty, work keeps going to the old site, so nothing breaks.
// =====================================================================
const GOOGLE_SAVER_URL = "https://script.google.com/macros/s/AKfycbwWV93yudtLuny7OwiCluP5nyF7OZ4lJ5c7RBD1vDTYl_ezOYFAXx00XJLctKTdzZmENw/exec";

// Teacher Tools web app (shared/google-saver/TeacherTools.gs). Turns on: grade changes and class-list
// editing on the dashboard, and the feedback card students see on their next activity.
// Paste its /exec address between the quotes after the one-time setup (teacher-submissions/setup-teacher-tools.html).
const TEACHER_TOOLS_URL = "https://script.google.com/macros/s/AKfycbwiVW6Cufw8Dqnwqka-s8eCDvzhh2B-riUzfU80vlIu4CtejXpxgzXiP-pqlqOY-M6o5g/exec";

// =====================================================================
//  ONE SITE, MANY PARTS (Fynn, 2026-12-01: "if there's ever two assignments for the day, not counting
//  the bellringer, just combine into one site"). A combined day page (shared/day-bundle.js) shows each
//  activity inside itself as Part 1, Part 2, ... An activity opened that way (?bundle=1&part=N&of=M)
//  doesn't turn in on its own: Parts 1..M-1 hand their work to the combined page ("Finish Part 1 ▶"),
//  and the last part's turn-in sends ONE turn-in with every part's answers, under the combined day's id.
// =====================================================================
(function () {
  try {
    const q = new URLSearchParams(location.search);
    if (q.get("bundle") !== "1" || window.parent === window || !window.parent.classBundle) return;
    const B = window.CLASS_BUNDLE = { part: +q.get("part") || 1, of: +q.get("of") || 1, host: window.parent.classBundle };
    window.NO_FEEDBACK_POPUP = true;   // no "Not you?" bar or feedback card inside a part: the combined page has them
    if (B.part >= B.of) return;
    // Earlier parts: their "Turn in" button says "Finish Part N" instead, so the whole day has one turn-in.
    const fix = () => {
      const b = document.getElementById("sendBtn"), m = document.getElementById("sendMsg");
      if (b) {
        const t = b.textContent.trim();
        if (/^turn( it)? in/i.test(t) && t !== "Finish Part " + B.part + " ▶") b.textContent = "Finish Part " + B.part + " ▶";
        else if (/^✓\s*turned in/i.test(t)) b.textContent = "✓ Part " + B.part + " done";
      }
      if (m && /turned in/i.test(m.textContent)) m.textContent = "✓ Part " + B.part + " done" + (B.host.keepIds ? " and saved" : "") + ". Part " + (B.part + 1) + " is next.";
    };
    const start = () => { fix(); new MutationObserver(fix).observe(document.body, { childList: true, subtree: true, characterData: true }); };
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  } catch (e) {}
})();

// =====================================================================
//  JUNK-WRITING CHECK (one check for every writing box on the site)
//  Blocks "idk", "bruh lol", keyboard mashing, the same word over and over,
//  filler, the question copied back, an empty sentence starter, and a bare
//  list of topic words. Never blocks for spelling, grammar, or capitals.
//  Short honest answers pass ("he was scared because the soldiers took his family").
//  Works for English and Spanish answers.
//
//  classWritingCheck(text, {prompt, starter})  -> { ok, reason, message }
//  classJunkStop(box, {prompt, starter, source}) -> "" if fine, or the kind
//     message (also shown in a calm note under the box, with the starter if there is one).
// =====================================================================
(function () {
  "use strict";
  const plain = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[’‘`´]/g, "'");
  const words = s => (plain(s).match(/[\p{L}\p{N}']+/gu) || []).map(w => w.replace(/^'+|'+$/g, "")).filter(Boolean);
  const set = s => new Set(s.split(/\s+/).filter(Boolean));
  // Never a real answer.
  const SLANG = /^(i+d+k+|i+d+c+|idek|dunno+|lo+l+(o*l+)*|lmf?a+o+|rofl|bru+h+|wtf+|wth|smh+|x+d+|(ha){2,}h?|(ah){2,}|(ja){2,}|(je){2,}|(he){2,}h?|kek)$/;
  // Keyboard mashing.
  const MASH = /^(asdf\w*|sdf\w*|qwe\w*|zxc\w*|hjk\w*|jkl\w*|fgh\w*|ghj\w*|(\p{L})\2{3,}|(\p{L}{2})\3{2,})$/u;
  const NO_VOWEL_OK = set("govt ppls pplz thx thnx smth sthg mrs");
  // Small words that hold a sentence together (English + Spanish). They show it's a sentence, not a list.
  const GLUE = set(
    "a an the and or but so because cause cuz bc bcuz cus coz since if then than that this these those there theres their they them theyre " +
    "he him his she her hers it its i me my mine we us our you your who whom whose which what when where why how is are was were be been being am " +
    "do does did done doing have has had having can could would should will wont might must may to of in on at by for from with without about into " +
    "onto over under after before during until up down out off as not no nor all any some each every both one also too still yet again here " +
    "wasnt werent isnt arent didnt dont doesnt couldnt wouldnt shouldnt cant im ive id hes shes were youre gonna wanna gotta got get gets getting let lets make made makes " +
    "el la los las lo un una unos unas de del al en y e o u pero porque por para con sin sobre que quien cual como cuando donde se su sus es son era eran " +
    "fue fueron ser estar esta estaba estaban estan hay habia tiene tienen tenia tenian ha han muy mas ya le les me te nos yo tu ella ellos ellas " +
    "nosotros usted este esto ese esa eso mi mis tan tambien entre hasta desde mucho muchos mucha muchas poco otra otro otros si");
  // Words that don't count as a real idea.
  const FILLER = set(
    "know knew sure idea clue nothing something anything everything stuff thing things whatever boring bored dumb stupid forgot guess maybe " +
    "ok okay okey k kk yes yeah yea yep ya yah nah nope no cool nice fr frfr ong tbh ngl ig istg bro bruv dude fam lowkey highkey " +
    "really very just like literally basically honestly actually totally think thought feel believe answer question idk " +
    "shit fuck fucking damn hell ass crap bye bathroom hmm hmmm umm um uh uhh eh meh " +
    "nada algo cosa cosas pues bueno osea creo nose nse sepa idea respuesta pregunta");
  const FILLER_PHRASES = /\b(i (do ?n'?o?t|dont|do not|dunno) know|(do ?n'?t|dont) know|not sure|no idea|no clue|i forgot|i guess|who cares|no se|no lo se|ni idea|no tengo (ni )?idea|quien sabe)\b/g;
  // Common action words, so a real sentence with lots of names in it isn't mistaken for a list.
  const VERBS = set(
    "give gave take took go went come came see saw get got make made lose lost leave left run ran win won fight fought begin began keep kept put say said " +
    "tell told think thought bring brought buy bought send sent build built feel felt hold held pay paid sell sold stand stood write wrote grow grew know knew " +
    "throw threw hide hid die kill fall fell lead led meet met speak spoke try tried want need help stay stop start eat ate find found become became break broke " +
    "catch caught choose chose drive drove flee fled force join live work vote protect control rule spread show hurt hit cut let move change use mean meant " +
    "set lie lied cost own care happen turn call ask look seem believe agree beat bit sit sat sleep slept steal stole teach taught wear wore");
  // More everyday action words from class answers (so "media shapes teens" or "they attend" counts as a sentence).
  const VERBS2 = set(
    "shape pass attend earn receive report create cause affect influence end attack drop blame hire expect act copy learn play raise rise " +
    "fear hate love support oppose protest march free enslave spend save invest inherit matter depend decide elect sign veto approve declare " +
    "strike follow obey punish arrest bomb invade conquer colonize trade farm migrate settle push pull block ban allow prevent limit divide unite " +
    "split share treat judge label value reward study read watch listen talk post prove suggest explain increase decrease lower improve harm " +
    "benefit gain reach arrive escape survive starve suffer struggle rent owe borrow lend fund lack miss fail include compare refuse deny accept " +
    "reject fit belong respect trust connect compete conform rebel socialize segregate integrate discriminate enforce interpret review appoint " +
    "impeach override amend ratify govern represent serve argue claim plan hope wish carry travel walk return enter open close cross burn destroy " +
    "kill shoot surrender collapse crash invent discover explore produce develop finish grow mean look sound tend need want keep give say");
  // Past forms that are always action words (never a noun in a list).
  const PAST = set("gave took went came saw got made lost left ran won fought began kept said told thought brought bought sent built felt held paid " +
    "sold stood wrote grew knew threw hid fell led met spoke tried found became broke caught chose drove fled meant slept stole taught wore sat " +
    "rose struck shot sank drew ate");
  const MODALS = set("will would can could should might must may wont cant couldnt wouldnt shouldnt didnt dont doesnt did does do to");
  const NOT_VERB = set("thing nothing something anything everything king morning evening ceiling spring string sibling wedding during hundred " +
    "greed speed breed seed weed news class glass grass boss loss less unless across always perhaps sometimes");
  const base = w => {
    const c = [w];
    if (/ies$/.test(w)) c.push(w.slice(0, -3) + "y");
    if (/ied$/.test(w)) c.push(w.slice(0, -3) + "y");
    if (/es$/.test(w)) c.push(w.slice(0, -2));
    if (/s$/.test(w)) c.push(w.slice(0, -1));
    if (/ed$/.test(w)) c.push(w.slice(0, -2), w.slice(0, -1), w.slice(0, -3));
    if (/ing$/.test(w)) c.push(w.slice(0, -3), w.slice(0, -3) + "e", w.slice(0, -4));
    return c.find(x => VERBS.has(x) || VERBS2.has(x)) || "";
  };
  const isVerb = w => VERBS.has(w) || VERBS.has(stem(w)) || (w.length > 4 && /(ed|ing|aron|ieron|aban|ando|iendo)$/.test(w));
  // How sure we are a word is an action word: 3 = sure ("gave", "dropped", "will report"),
  // 2 = likely ("says", "attend", "vote"), 1 = maybe (an -s word in the middle of a sentence), 0 = no.
  function verbLevel(w, i, toks, prompt) {
    if (GLUE.has(w) || FILLER.has(w) || NOT_VERB.has(w) || w.length < 3) return 0;
    const prev = toks[i - 1], prev2 = toks[i - 2];
    if (PAST.has(w)) return 3;
    if (MODALS.has(prev) && prev !== "to" || (prev === "not" && MODALS.has(prev2))) return 3;
    const fromPrompt = prompt.has(w);
    if (w.length > 4 && /ed$/.test(w)) return 3;
    if (w.length > 4 && /ing$/.test(w)) return fromPrompt ? 0 : 3;   // "labeling" copied from the question is a topic word
    if (w.length > 4 && /(aron|ieron|aban|ando|iendo)$/.test(w)) return 3;
    if (base(w) || isVerb(w)) return 2;
    if (prev === "to" && !fromPrompt) return 2;
    if (w.length > 3 && /[^su]s$/.test(w) && !/ous$/.test(w) && i > 0 && i < toks.length - 1) return 1;
    return 0;
  }
  const stem = w => w.length > 4 ? w.replace(/'s$/, "").replace(/ies$/, "y").replace(/(es|s|ed|ing|ly)$/, "") : w.replace(/'s$/, "");
  const isEs = () => !!(window.SiteLang && window.SiteLang.isEs && window.SiteLang.isEs());

  function msgFor(reason, o) {
    const es = o.lang ? o.lang === "es" : isEs();
    const why = /\bwhy\b|because|explain|reason|por ?que|razon|explica/.test(plain(o.prompt || ""));
    const one = es ? (why ? "Dime una razón real " : "Dime un detalle real ") + (o.sourceEs || "de la página") + "."
                   : "Tell me one real " + (why ? "reason" : "detail") + " " + (o.source || "from the page") + ".";
    const M = es ? {
      blank: "Llena cada ___ con tus propias palabras.",
      slang: "Quita \"" + o.word + "\" y " + one.charAt(0).toLowerCase() + one.slice(1),
      mash: "Parte de eso no son palabras reales. " + one,
      repeat: "Repetiste las mismas palabras. " + one,
      list: "Eso es una lista de palabras. Úsalas en una oración que diga qué pasó.",
      copy: "Eso es la pregunta copiada. Ahora contéstala. " + one,
      starter: "Termina el inicio con tus propias palabras. " + one,
      short: "Di un poco más. " + one
    } : {
      blank: "Fill in each ___ with your own words.",
      slang: "Take out \"" + o.word + "\" and t" + one.slice(1),
      mash: "Some of that isn't real words. " + one,
      repeat: "That's the same words over and over. " + one,
      list: "That's a list of words. Put them in a sentence that says what happened.",
      copy: "That's the question copied back. Now answer it. " + one,
      starter: "Finish the starter in your own words. " + one,
      short: "Say a bit more. " + one
    };
    return M[reason] || M.short;
  }

  // Take the starter's own words out, so only what the student added is checked.
  function studentPart(text, starter) {
    let t = " " + words(text).join(" ") + " ";
    let frame = false;
    if (starter) {
      const parts = String(starter).split(/_{2,}|…|\.\.\./).map(p => words(p).join(" ")).filter(p => p.length >= 5 || p.includes(" "));
      let found = 0;
      // Every copy of the starter comes out (typing the starter twice is still just the starter).
      parts.forEach(p => { let i = t.indexOf(" " + p + " "), hit = false; while (i >= 0) { t = t.slice(0, i) + " | " + t.slice(i + p.length + 2); hit = true; i = t.indexOf(" " + p + " "); } if (hit) found++; });
      frame = parts.length > 0 && found >= Math.ceil(parts.length * 0.6);
    }
    return { tokens: t.split(/\s+/).filter(w => w && w !== "|"), runs: t.split("|"), frame };
  }

  function check(text, opts) {
    // Test T. (the teacher checking a page) can type anything in any writing box.
    try { if (window.classIsTestT && window.classIsTestT() && String(text || "").trim()) return { ok: true, reason: "test", message: "" }; } catch (e) {}
    const o = Object.assign({}, opts || {});
    const done = (reason, extra) => { Object.assign(o, extra || {}); return { ok: false, reason, message: msgFor(reason, o) }; };
    // "UN" (United Nations) is a real word here, not the Spanish "un".
    const raw = String(text || "").trim().replace(/\bU\.?N\.?(?=[^\p{L}]|$)/gu, "UNations");
    if (!raw) return { ok: false, reason: "empty", message: "" };
    if (/_{2,}/.test(raw)) return done("blank");
    const p = plain(raw);
    const spaced = p.match(/(^|[^\p{L}])(i[\s.]*d[\s.]*k|i\s+d\s+c)(?=[^\p{L}]|$)/u);
    const all = words(raw);
    const slang = all.find(w => SLANG.test(w));
    if (slang || spaced) return done("slang", { word: slang || "idk" });
    if (!all.length) return done("short");
    // Short ALL-CAPS words are names like FDR, USSR, NAACP, not mashing.
    const caps = new Set((raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").match(/[\p{L}']+/gu) || []).filter(w => /^\p{Lu}{2,6}'?s?$/u.test(w)).map(w => w.toLowerCase().replace(/'/g, "")));
    const isMash = w => MASH.test(w) || (!caps.has(w) && w.length >= 4 && /^\p{L}+$/u.test(w) && !/[aeiouy]/.test(w) && !NO_VOWEL_OK.has(w));
    const mash = all.filter(isMash);
    if (mash.some(w => MASH.test(w)) || mash.length >= 2 || (mash.length && mash.length * 3 >= all.length)) return done("mash");
    // The same word over and over (or one sentence pasted again and again).
    // (Only the student's own words count here, so a starter that repeats itself is fine.)
    const mine = o.starter ? studentPart(p, o.starter).tokens : all;
    if (mine.length >= 4) {
      const n = {}; mine.forEach(w => { const s = stem(w); n[s] = (n[s] || 0) + 1; });
      const top = Math.max(...Object.values(n)), distinct = Object.keys(n).length;
      // 11-30: in short-answer boxes (phrase), four words with one said twice ("from time to time") is a real answer, not "the same words over and over".
      if ((top / mine.length >= 0.5 && !(o.phrase && top === 2 && distinct >= 3)) || (mine.length >= 8 && distinct / mine.length < 0.45)) return done("repeat");
    }
    const sp = studentPart(p.replace(FILLER_PHRASES, " "), o.starter);
    const toks = sp.tokens;
    // Short-answer boxes (opts.phrase, added 11-29): a fill-in box or the end of a sentence starter, where a list
    // or two or three words IS a full answer ("learn Spanish", "it would be legal", "only unreasonable searches").
    // The full-sentence rules below were sending those back. Junk is still stopped above (idk, mashing, the same
    // word over and over); here the answer needs two different real words (opts.phrase: 1 = one is enough, for
    // one-line look-up boxes), and the question copied back still doesn't count. Only pages that ask for it get this.
    if (o.phrase) {
      const need = o.phrase === true ? 2 : Math.max(1, +o.phrase || 2);
      const real = [...new Set(toks.filter(w => !FILLER.has(w)).map(stem))];
      const promptP = new Set(words(o.prompt).map(stem));
      const contentP = real.filter(w => !GLUE.has(w) && w.length > 1);
      if (contentP.length >= 2 && contentP.every(w => promptP.has(w))) return done("copy");
      if (real.length < need || !real.some(w => !GLUE.has(w)) && need === 1) return done(sp.frame && !real.length ? "starter" : "short");
      return { ok: true, reason: "", message: "" };
    }
    // A bare list of topic words: no small sentence words holding it together.
    if (toks.length >= 4) {
      const glue = toks.filter(w => GLUE.has(w)).length;
      let run = 0, longest = 0;
      toks.forEach(w => { run = GLUE.has(w) ? 0 : run + 1; longest = Math.max(longest, run); });
      const commaList = (raw.match(/,/g) || []).length >= 3 && raw.split(/[,;]/).filter(x => words(x).length <= 2).length >= 4;
      const g = glue / toks.length;
      const pw = new Set(words(o.prompt));
      const lv = toks.map((w, i) => verbLevel(w, i, toks, pw));
      const sure = lv.filter(x => x === 3).length, likely = lv.filter(x => x === 2).length, maybe = lv.filter(x => x === 1).length;
      // Only joined by "and"/"because" with no action word: "labeling tyler because friends".
      const joinOnly = toks.filter(w => GLUE.has(w)).every(w => /^(and|or|but|so|because|cause|cuz|bc|bcuz|cus|coz|since|y|o|pero|porque)$/.test(w));
      let list;
      if (!glue) list = !sure;           // no small words at all: needs a clear action word ("radar planes britain germany" is a list)
      else list = (!sure && !likely && (!maybe || joinOnly) && (g < 0.2 || longest >= 5 || joinOnly)) || (g < 0.08 && longest >= 7 && !sure) || (joinOnly && !sure);
      if (list || (commaList && g < 0.25)) return done("list");
    }
    // Two or three words with no small words and no action word ("japan bad"): too thin.
    if (toks.length && toks.length < 4 && !toks.some(w => GLUE.has(w))) {
      const pw2 = new Set(words(o.prompt));
      if (!toks.some((w, i) => verbLevel(w, i, toks, pw2) === 3)) return done("short");
    }
    const promptSet = new Set(words(o.prompt).map(stem));
    const content = [...new Set(toks.filter(w => !GLUE.has(w) && !FILLER.has(w) && w.length > 1).map(stem))];
    const own = content.filter(w => !promptSet.has(w));
    // Words from the question count half: an answer may reuse them, but it has to add something new.
    const score = own.length + 0.5 * (content.length - own.length);
    // Short real answers are fine (Fynn, 11-03): two real words, one of them new, is enough ("they won by a trap").
    if (!own.length || score < 1.5 || content.length < 2) {
      if (content.length >= 2 && !own.length) return done("copy");
      if (sp.frame && content.length < 2) return done("starter");
      return done("short");
    }
    return { ok: true, reason: "", message: "" };
  }
  window.classWritingCheck = check;

  // ---------- On the page: find the question and starter for a box, show a calm note ----------
  const clean = s => String(s || "").replace(/\s+/g, " ").trim();
  function promptFor(box) {
    let txt = "";
    if (box.id) { const l = document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(box.id) : box.id) + '"]'); if (l) txt = l.textContent; }
    if (!txt && box.closest("label")) txt = box.closest("label").textContent;
    if (!txt) txt = box.getAttribute("aria-label") || "";
    if (!txt) {
      let el = box.previousElementSibling, hops = 0;
      while (el && hops++ < 4 && !txt) { if (/^(LABEL|H\d|P|LEGEND|STRONG|B|DIV)$/.test(el.tagName) && !/stem|starter/i.test(el.className)) txt = el.textContent; el = el.previousElementSibling; }
    }
    return clean(txt);
  }
  function starterFor(box) {
    if (box.dataset.starter) return box.dataset.starter;
    let el = box.parentElement;
    for (let hop = 0; el && hop < 4 && el !== document.body; hop++, el = el.parentElement) {
      if (el.querySelectorAll("textarea").length > 1) break;
      const s = [...el.querySelectorAll(".stem, .starter, [class*='starter'], [class*='stem'], [data-starter]")].find(x => x.tagName !== "BUTTON" && x !== box && !x.closest("button") && clean(x.textContent).length > 8);
      if (s) return clean(s.dataset.starter || s.textContent).replace(/^.*?\b(start like this|sentence starter|starter|start with|try|empieza as[ií]|inicio( de la oraci[oó]n)?|para empezar)\s*:\s*/i, "");
    }
    if (/_{2,}/.test(box.placeholder || "")) return clean(box.placeholder);
    return "";
  }
  function clearNote(box) { const n = box.parentElement && box.parentElement.querySelector(".junk-note[data-for='" + noteId(box) + "']"); if (n) n.remove(); }
  let seq = 0;
  function noteId(box) { if (!box.dataset.junkId) box.dataset.junkId = "j" + (++seq); return box.dataset.junkId; }
  function showNote(box, message, starter, reason) {
    clearNote(box);
    const es = isEs();
    const n = document.createElement("div");
    n.className = "junk-note"; n.dataset.for = noteId(box); n.setAttribute("role", "status"); n.setAttribute("data-no-es", "");
    n.style.cssText = "margin:6px 0 8px;padding:9px 12px;border-left:5px solid #2b6cb0;border-radius:8px;background:#eef4fb;color:#19364b;font:700 1rem/1.4 system-ui,Segoe UI,Arial,sans-serif;text-align:left";
    const m = document.createElement("span"); m.textContent = message; n.appendChild(m);
    const frameIn = starter && studentPart(box.value, starter).frame;
    if (starter && !frameIn) {
      const tip = document.createElement("span"); tip.style.cssText = "display:block;font-weight:600;margin-top:4px";
      tip.textContent = (es ? "Prueba este inicio: " : "Try this starter: ") + starter + " ";
      const b = document.createElement("button"); b.type = "button"; b.className = "junk-use";
      b.textContent = es ? "Usarlo" : "Use it";
      b.style.cssText = "font:800 .95rem system-ui,Segoe UI,Arial,sans-serif;background:#fff;color:#19364b;border:2px solid #2b6cb0;border-radius:8px;padding:3px 10px;cursor:pointer;margin-left:4px";
      b.onclick = () => {
        const keep = /^(list|copy)$/.test(reason) ? " " + box.value.trim() : "";
        box.value = starter + keep; box.focus();
        const k = box.value.indexOf("___"); if (k >= 0 && box.setSelectionRange) box.setSelectionRange(k, k + 3);
        box.dispatchEvent(new Event("input", { bubbles: true })); box.dispatchEvent(new Event("change", { bubbles: true }));
        n.remove();
      };
      tip.appendChild(b); n.appendChild(tip);
    }
    box.insertAdjacentElement("afterend", n);
    const off = () => { n.remove(); box.removeEventListener("input", off); };
    box.addEventListener("input", e => { if (e.isTrusted) off(); });
    return n;
  }
  window.classJunkStop = function (box, opts) {
    if (!box) return "";
    const o = Object.assign({}, opts || {});
    if (o.prompt == null) o.prompt = promptFor(box);
    // On a page shown in Spanish, the English question counts as "the question" too.
    if (o.prompt && window.SiteLang && window.SiteLang.toEn) { const en = window.SiteLang.toEn(o.prompt) || window.SiteLang.toEn(o.prompt.replace(/^\d+\.\s*/, "")); if (en) o.prompt += " " + en; }
    if (o.starter == null) o.starter = starterFor(box);
    const r = check(box.value, o);
    if (r.ok || r.reason === "empty") { clearNote(box); return ""; }
    if (!o.quiet) {
      showNote(box, r.message, o.starter, r.reason);
      if (box.getClientRects().length) {
        try { box.scrollIntoView({ block: "center", behavior: "smooth" }); box.focus({ preventScroll: true }); } catch (e) {}
      }
    }
    return r.message;
  };
  window.classJunkPrompt = promptFor;
  window.classJunkStarter = starterFor;
})();

(function () {
  "use strict";

  // --- Names: first name + last initial, like "Jordan M." -------------
  function shortName(raw) {
    const words = String(raw || "").replace(/[^\p{L}\p{M}'.\- ]/gu, " ").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return "";
    const cap = w => w.charAt(0).toUpperCase() + w.slice(1);
    const first = cap(words[0].replace(/\.+$/, ""));
    if (words.length === 1) return first;
    const last = words[words.length - 1].replace(/[^\p{L}]/gu, "");
    return last ? first + " " + last.charAt(0).toUpperCase() + "." : first;
  }
  window.classShortName = shortName;

  // --- Shared Chromebooks (FERPA, Fynn 11/3/26; "save it for later" added 11/9/26) ------------
  // Saved progress lives on the device. When a DIFFERENT student starts using this Chromebook, the last student's
  // saved games, answers and drafts are put away under their name instead of erased (Fynn 11-09: unfinished work
  // should be saved), so the next kid never sees them. When that student signs back in on this Chromebook, their
  // unfinished work comes back and they pick up where they left off. Work nobody comes back for is cleared after 60 days.
  // Who's on the device = the name tapped on the home page, or the name typed into an activity.
  // Site settings (language, home-page class, feedback receipts that are already matched by name) are kept.
  const OWNER_KEY = "site-progress-owner";
  const KEEP_KEY = /^(site-|hub-|class-feedback-receipts$|fd_muted$)/;
  const sameStudent = (a, b) => shortName(a).toLowerCase() === shortName(b).toLowerCase();
  const STASH = "site-stash:", STASH_DAYS = 60;
  const rawSet = Storage.prototype.setItem; // the real save, even after a page's saving is blocked below
  const stashKey = who => STASH + shortName(who).toLowerCase();
  function workKeys() {
    const keys = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && !KEEP_KEY.test(k)) keys.push(k); } } catch (e) {}
    return keys;
  }
  function allStashes() {
    const out = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith(STASH)) out.push(k); } } catch (e) {}
    return out;
  }
  function readStash(key) { try { const s = JSON.parse(localStorage.getItem(key)); if (s && s.data && typeof s.data === "object") return s; } catch (e) {} return null; }
  // Put this Chromebook's unfinished work away under one student's name (added to anything already put away for them).
  // Returns how many saved items were moved off the page.
  function stashWork(who) {
    const keys = workKeys();
    if (!keys.length) return 0;
    if (shortName(who)) {
      const key = stashKey(who), old = readStash(key), data = old ? old.data : {};
      keys.forEach(k => { try { data[k] = localStorage.getItem(k); } catch (e) {} });
      const txt = JSON.stringify({ at: Date.now(), data });
      for (let tries = 0; tries < 60; tries++) {
        try { rawSet.call(localStorage, key, txt); break; }
        catch (e) { // Chromebook storage full: make room by clearing the oldest other student's put-away work
          const others = allStashes().filter(k => k !== key).map(k => ({ k, at: (readStash(k) || {}).at || 0 })).sort((a, b) => a.at - b.at);
          if (!others.length) break;
          try { localStorage.removeItem(others[0].k); } catch (e2) {}
        }
      }
    }
    keys.forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    return keys.length;
  }
  // Bring a student's put-away work back. Anything already saved on the Chromebook stays (it's newer).
  // Returns how many saved items came back.
  function restoreWork(who) {
    const key = stashKey(who), s = shortName(who) ? readStash(key) : null;
    if (!s) return 0;
    let n = 0, failed = false;
    Object.keys(s.data).forEach(k => {
      try { if (!KEEP_KEY.test(k) && s.data[k] != null && localStorage.getItem(k) === null) { rawSet.call(localStorage, k, String(s.data[k])); n++; } }
      catch (e) { failed = true; }
    });
    if (!failed) { try { localStorage.removeItem(key); } catch (e) {} }
    return n;
  }
  // Put-away work nobody came back for in 60 days is cleared off the Chromebook.
  try { allStashes().forEach(k => { const s = readStash(k); if (!s || Date.now() - (s.at || 0) > STASH_DAYS * 864e5) localStorage.removeItem(k); }); } catch (e) {}
  // Before a reload: stop this page from saving its old game on the way out (it would land on the wrong student).
  function blockWorkSaves() {
    try { Storage.prototype.setItem = function (k, v) { if (this === localStorage && !KEEP_KEY.test(String(k))) return; return rawSet.call(this, k, v); }; } catch (e) {}
  }
  // --- Redo any activity, anytime (Fynn, 2026-11-29: "Make it so they can always redo and reassess") ---------
  // Replaces the 11-05 "students never redo formatives" rule. The home page's "↻ Redo" button opens an activity
  // with ?redo=1. This page then starts fresh: everything it saved on this Chromebook (its game, answers, first-try
  // score, writing check, "turned in" lock) is cleared and it reloads clean. Their old turn-in stays in the Sheet;
  // the teacher dashboard counts the student's BEST try (Fynn picked "highest counts").
  // How it finds this page's saved work: while the page loads it watches which saved items the page reads or
  // writes (activities name them all differently), then clears just those. Site settings (site-, hub-) stay.
  try {
    const qs = new URLSearchParams(location.search);
    if (qs.has("redo") && !/teacher-submissions|setup-|update-teacher/.test(location.pathname) && !window.HUB_PAGE) {
      const touched = new Set(["firsttry:" + location.pathname, "writingcheck:" + location.pathname]);
      const P = Storage.prototype, realGet = P.getItem, realSet = P.setItem, realRem = P.removeItem;
      // Device settings that aren't anyone's work stay: dark mode, the "Unlock pages" pass, video caches.
      const REDO_KEEP = /^(ss-theme|readerPass|videoChannels|fd_muted)$|theme|vid.?cache/i;
      const note = (st, k) => { if (st === localStorage && k != null && !KEEP_KEY.test(String(k)) && !REDO_KEEP.test(String(k))) touched.add(String(k)); };
      P.getItem = function (k) { note(this, k); return realGet.call(this, k); };
      P.setItem = function (k, v) { note(this, k); return realSet.call(this, k, v); };
      P.removeItem = function (k) { note(this, k); return realRem.call(this, k); };
      // Cover the page while it clears, so the old finished game never flashes.
      const cover = () => {
        if (!document.body || document.getElementById("siteRedoCover")) return;
        const d = document.createElement("div");
        d.id = "siteRedoCover"; d.setAttribute("role", "status");
        d.style.cssText = "position:fixed;inset:0;z-index:2147483647;background:#fffdf8;color:#19364b;display:flex;align-items:center;justify-content:center;font:800 22px system-ui,Segoe UI,Arial,sans-serif;text-align:center;padding:20px";
        d.textContent = window.SiteLang && window.SiteLang.isEs && window.SiteLang.isEs() ? "↻ Empezando de nuevo…" : "↻ Starting fresh…";
        document.body.appendChild(d);
      };
      if (document.body) cover(); else document.addEventListener("DOMContentLoaded", cover);
      const finish = () => setTimeout(() => {
        // Pages read some saves only later (a part's answer when you reach it), so also clear the page's other
        // saves that share a touched name's prefix ("wh-u2-d2-control-at" -> every "wh-u2-d2-control-…").
        // Never from the site-wide first-try / writing-check names (those are one per page, cleared exactly).
        // Only a prefix that 2+ of this page's saves share, so a one-save page ("ush-bell-u4-d3") never clears its
        // neighbor ("ush-bell-u4-d4").
        const count = new Map();
        touched.forEach(k => { if (/^(firsttry|writingcheck):/.test(k)) return; const m = k.match(/^(.{6,}[-_:.])[^-_:./]+$/); if (m) count.set(m[1], (count.get(m[1]) || 0) + 1); });
        const pre = [...count].filter(([, n]) => n >= 2).map(([p]) => p);
        try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && !KEEP_KEY.test(k) && !REDO_KEEP.test(k) && pre.some(p => k.startsWith(p))) touched.add(k); } } catch (e) {}
        touched.forEach(k => { try { realRem.call(localStorage, k); } catch (e) {} });
        try { for (let i = sessionStorage.length - 1; i >= 0; i--) { const k = sessionStorage.key(i); if (k && !KEEP_KEY.test(k) && !/^testt-/.test(k)) sessionStorage.removeItem(k); } } catch (e) {}
        // Stop the old game from saving itself again on the way out, then reload clean (no ?redo, same #day).
        P.getItem = realGet; P.removeItem = realRem;
        P.setItem = function (k, v) { if (this === localStorage && !KEEP_KEY.test(String(k))) return; return realSet.call(this, k, v); };
        qs.delete("redo");
        const q = qs.toString();
        location.replace(location.pathname + (q ? "?" + q : "") + location.hash);
      }, 1200);
      if (document.readyState === "complete") finish(); else window.addEventListener("load", finish);
    }
  } catch (e) {}

  // "Erase the last student's work" now means "put it away under their name" (Fynn 11-09).
  function wipeOtherStudent(fallbackName) {
    let owner = "";
    try { owner = localStorage.getItem(OWNER_KEY) || ""; } catch (e) {}
    return stashWork(owner || fallbackName || "");
  }
  // The home page remembers the name used for each class ("hub-me"). Drop names that aren't this student,
  // so the home page can't greet the next kid as the last one (or switch the device back to that name).
  function dropOtherHubNames(who) {
    try {
      const m = JSON.parse(localStorage.getItem("hub-me"));
      if (!m || !m.classes || localStorage.getItem("hub-test-student") === "1") return;
      let changed = false;
      Object.keys(m.classes).forEach(k => { if (!sameStudent(m.classes[k], who)) { delete m.classes[k]; changed = true; } });
      if (!changed) return;
      if (!m.classes[m.current]) m.current = Object.keys(m.classes)[0] || "";
      localStorage.setItem("hub-me", JSON.stringify(m));
    } catch (e) {}
  }
  // Call when a student is now using this device. Returns how many saved items were erased.
  function claimDevice(name) {
    const who = shortName(name);
    if (!who || /teacher-submissions/.test(location.pathname)) return 0;
    let moved = 0;
    try {
      const owner = localStorage.getItem(OWNER_KEY) || "";
      if (owner && !sameStudent(owner, who)) moved = stashWork(owner);
      // Their own unfinished work from before comes back (other activities pick it up when they open them).
      moved += restoreWork(who);
      dropOtherHubNames(who);
      localStorage.setItem(OWNER_KEY, who);
      localStorage.setItem("site-student-name", who);
    } catch (e) {}
    return moved;
  }
  window.classClaimDevice = claimDevice;
  // One-time clean start for every Chromebook (Fynn said yes 11/3/26): saved work from before the fix above
  // doesn't say whose it is, so erase it once. Language settings and home-page class stay. Turned-in work is safe.
  try {
    if (!/teacher-submissions/.test(location.pathname) && !localStorage.getItem("site-clean-2026-11-03")) {
      wipeOtherStudent();
      // Keep the signed-in name (Spanish mode is tied to it); just mark it as the owner from now on.
      const nowName = localStorage.getItem("site-student-name") || "";
      if (nowName) localStorage.setItem(OWNER_KEY, shortName(nowName)); else localStorage.removeItem(OWNER_KEY);
      localStorage.setItem("site-clean-2026-11-03", "1");
    }
  } catch (e) {}
  try {
    if (!/teacher-submissions/.test(location.pathname)) {
      try { sessionStorage.removeItem("site-progress-wiped"); } catch (e) {} // old flag: saving is blocked before reloads now
      const nowName = localStorage.getItem("site-student-name") || "";
      const owner = localStorage.getItem(OWNER_KEY) || "";
      let changed = 0;
      if (nowName && owner && !sameStudent(owner, nowName)) {
        changed = stashWork(owner); // the last student's work, put away under their name
        dropOtherHubNames(nowName);
      }
      if (nowName) {
        changed += restoreWork(nowName); // this student's unfinished work comes back
        if (!owner || !sameStudent(owner, nowName)) localStorage.setItem(OWNER_KEY, shortName(nowName));
      }
      // Some activities read their saved game before this file loads. Reload once so they start with the right student's work.
      if (changed) { blockWorkSaves(); location.reload(); }
      // A tab the last student left open: when a different student signs in from another tab, reload this one
      // so it can't keep showing (or re-save) the last student's work. Its saves are blocked on the way out.
      const tabOwner = localStorage.getItem(OWNER_KEY) || "";
      if (tabOwner) window.addEventListener("storage", e => {
        if ((e.key !== OWNER_KEY && e.key !== "site-student-name") || !e.newValue || sameStudent(e.newValue, tabOwner)) return;
        try {
          const set = Storage.prototype.setItem;
          Storage.prototype.setItem = function (k, v) { if (this === localStorage && !KEEP_KEY.test(String(k))) return; return set.call(this, k, v); };
        } catch (err) {}
        location.reload();
      });
    }
  } catch (e) {}

  // --- "Not you? Start fresh" on every activity (Fynn said yes 11/3/26) -------------------
  // Older activities don't have their own "Not NAME? Start fresh" button. When this Chromebook remembers a
  // student's name, a small line shows at the top: "Working as Jordan M. · Not you? Start fresh".
  // One tap (no pop-up) erases the saved work and the name on this Chromebook, then reloads the page clean.
  // Pages that draw their own button (the newer games) keep theirs, and this line stays away.
  // A page can also opt out with window.OWN_NOT_YOU = true or a data-own-not-you attribute.
  const OWN_NOT_YOU = /^\s*(Not .+\?\s*Start fresh|¿No eres .+\?\s*Empieza de nuevo)\s*$/i;
  // Pages with their own "Not NAME? Start fresh" button (the newer games): put that student's work away first, so the
  // button only clears it off the screen, not off the Chromebook (Fynn 11-09).
  document.addEventListener("click", e => {
    const b = e.target && e.target.closest && e.target.closest("button, a, [role=button]");
    if (!b || b.closest("#siteNotYou") || !OWN_NOT_YOU.test(b.textContent || "")) return;
    wipeOtherStudent(rememberedName());
  }, true);
  function noNotYouHere() {
    return !!(window.HUB_PAGE || window.NO_FEEDBACK_POPUP || /teacher-submissions|setup-|update-teacher/.test(location.pathname));
  }
  let sawOwnNotYou = false;
  function hasOwnNotYou() {
    if (sawOwnNotYou) return true;
    if (window.OWN_NOT_YOU || document.querySelector("[data-own-not-you], script[src*='unit-game.js']")) return true;
    for (const b of document.querySelectorAll("button, a, [role=button]")) {
      if (!b.closest("#siteNotYou") && OWN_NOT_YOU.test(b.textContent || "")) return (sawOwnNotYou = true);
    }
    return false;
  }
  function rememberedName() {
    try { return shortName(localStorage.getItem("site-student-name") || ""); } catch (e) { return ""; }
  }
  function startFresh() {
    const who = rememberedName();
    try {
      // The home page's saved name for each class: drop this student's, so it can't sign the next kid in as them.
      const m = JSON.parse(localStorage.getItem("hub-me"));
      if (who && m && m.classes) {
        Object.keys(m.classes).forEach(k => { if (sameStudent(m.classes[k], who)) delete m.classes[k]; });
        if (!m.classes[m.current]) m.current = Object.keys(m.classes)[0] || "";
        if (Object.keys(m.classes).length) localStorage.setItem("hub-me", JSON.stringify(m)); else localStorage.removeItem("hub-me");
      }
    } catch (e) {}
    // Some pages save their game as they close. Block that, so the old student's work can't come back.
    try {
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        if (this === localStorage && (!KEEP_KEY.test(String(k)) || k === "site-student-name" || k === OWNER_KEY)) return;
        return set.call(this, k, v);
      };
    } catch (e) {}
    wipeOtherStudent(who); // puts their work away under their name (Fynn 11-09)
    try { localStorage.removeItem("site-student-name"); localStorage.removeItem(OWNER_KEY); } catch (e) {}
    try { sessionStorage.setItem("site-progress-wiped", "1"); } catch (e) {}
    // Empty any name box on the page right away (it's reloading anyway).
    document.querySelectorAll("input").forEach(i => { if (isNameBox(i)) { i.value = ""; i.dataset.nameTouched = "1"; } });
    location.reload();
  }
  function addNotYouBar() {
    if (noNotYouHere() || !document.body || document.getElementById("siteNotYou")) return;
    const who = rememberedName();
    if (!who || hasOwnNotYou()) return;
    if (!document.getElementById("siteNotYouCss")) {
      const css = document.createElement("style");
      css.id = "siteNotYouCss";
      css.textContent = "#siteNotYou{box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:0 6px;width:100%;margin:0;padding:2px 12px;background:#f4f1ea;border:0;border-bottom:1px solid #e0dacb;color:#33434e;font:600 14px/1.3 system-ui,Segoe UI,Arial,sans-serif;text-align:center}" +
        "#siteNotYou b{font-weight:800;color:#19364b}" +
        "#siteNotYou button.snu-btn{box-sizing:border-box;display:inline-block;width:auto;min-width:0;height:auto;min-height:32px;margin:0;padding:4px 6px;background:none;border:0;border-radius:6px;box-shadow:none;color:#1e4f8a;font:800 14px/1.2 system-ui,Segoe UI,Arial,sans-serif;text-transform:none;letter-spacing:normal;text-decoration:underline;cursor:pointer;transform:none}" +
        "#siteNotYou button.snu-btn:hover{background:#e7e0d1}#siteNotYou button.snu-btn:focus-visible{outline:3px solid #2b6cb0;outline-offset:1px}" +
        "@media (max-width:480px){#siteNotYou{font-size:13px;padding:1px 8px}#siteNotYou button.snu-btn{font-size:13px;min-height:30px}}" +
        // Pages with a fixed header, title screen or toolbar at the top: a small pill at the bottom left instead
        // (the "Read to me" button sits at the bottom right).
        "#siteNotYou.snu-pill{position:fixed;left:12px;bottom:14px;z-index:9989;width:auto;max-width:calc(100vw - 200px);padding:3px 10px;border:2px solid #fff;border-radius:16px;box-shadow:0 4px 14px #0004;justify-content:flex-start;text-align:left;line-height:1.25}" +
        "#siteNotYou.snu-pill button.snu-btn{padding:3px 4px;min-height:30px}#siteNotYou.snu-pill .snu-dot{display:none}#siteNotYou.snu-pill span{margin-right:4px}" +
        "@media print{#siteNotYou{display:none}}";
      document.head.appendChild(css);
    }
    const es = isEs();
    const bar = document.createElement("div");
    bar.id = "siteNotYou"; bar.setAttribute("data-no-es", ""); bar.setAttribute("role", "group");
    bar.setAttribute("aria-label", es ? "Quién está trabajando" : "Who is working");
    const span = document.createElement("span");
    span.appendChild(document.createTextNode(es ? "Trabajando como " : "Working as "));
    const b = document.createElement("b"); b.textContent = who; span.appendChild(b);
    const dot = document.createElement("span"); dot.className = "snu-dot"; dot.textContent = " ·"; span.appendChild(dot);
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "snu-btn";
    btn.textContent = es ? "¿No eres tú? Empieza de nuevo" : "Not you? Start fresh";
    btn.title = es ? "Borra el trabajo guardado y el nombre en esta computadora" : "Erases the saved work and the name on this Chromebook";
    btn.addEventListener("click", e => { e.preventDefault(); startFresh(); });
    bar.appendChild(span); bar.appendChild(btn);
    document.body.insertBefore(bar, document.body.firstChild);
  }
  (function watchNotYou() {
    if (noNotYouHere()) return;
    // Is anything from the page drawn on top of the top line (a fixed header, title screen or toolbar)?
    const coveredAtTop = bar => {
      if (bar.classList.contains("snu-pill") || window.scrollY > 2) return false;
      const r = bar.getBoundingClientRect();
      if (!r.height) return false;
      for (const fx of [0.03, 0.25, 0.5, 0.75, 0.97]) for (const y of [r.top + 3, r.top + r.height / 2, r.bottom - 3]) {
        const hit = document.elementFromPoint(r.left + r.width * fx, y);
        if (hit && !bar.contains(hit) && hit.id !== "readAloudBtn") return true;
      }
      return false;
    };
    const check = () => {
      let bar = document.getElementById("siteNotYou");
      if (bar && hasOwnNotYou()) { bar.remove(); return; }   // the page drew its own button after all
      if (!bar) { addNotYouBar(); bar = document.getElementById("siteNotYou"); }
      if (bar && coveredAtTop(bar)) bar.classList.add("snu-pill");
    };
    let queued = false;
    const later = () => { if (queued) return; queued = true; setTimeout(() => { queued = false; check(); }, 250); };
    const start = () => {
      setTimeout(check, 150);
      if (window.MutationObserver) {
        const mo = new MutationObserver(later);
        mo.observe(document.body, { childList: true, subtree: true });
        setTimeout(() => mo.disconnect(), 20000);
      }
    };
    if (document.readyState === "complete") start(); else window.addEventListener("load", start);
  })();

  const NAME_HELP = "Type your first name and last initial, like Jordan M.";

  function fakeResponse(status, data) {
    return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json" } });
  }

  // Some older activities did not include an id; fill it in from the address.
  function fillMissingId(url, body) {
    if (body.assignmentId) return;
    if (/sociology-theory-showdown/.test(url)) {
      body.assignmentId = /video-progress/.test(url) ? "sociology-theory-casebook-video" : "sociology-theory-casebook";
      if (/video-progress/.test(url)) body.kind = "progress";
    }
  }


  // --- First-try score -----------------------------------------------------------
  // Pages call classFirstTry.wrong() on a miss and classFirstTry.right("item-id") when a
  // question is answered correctly. Each item counts once, even after a refresh.
  // classTurnIn() then adds "First-try correct: X of Y" to the turn-in automatically.
  window.classFirstTry = (function () {
    const key = "firsttry:" + location.pathname;
    let st;
    try { st = JSON.parse(localStorage.getItem(key)); } catch (e) {}
    if (!st || typeof st !== "object" || !st.done) st = { done: {}, miss: false };
    const save = () => { try { localStorage.setItem(key, JSON.stringify(st)); } catch (e) {} };
    return {
      wrong() { st.miss = true; save(); if (window.classRush) window.classRush.answer(false); if (window.classProgress) window.classProgress.poke(); },
      right(id) { id = String(id); if (!(id in st.done)) st.done[id] = !st.miss; st.miss = false; save(); if (window.classRush) window.classRush.answer(true); if (window.classProgress) window.classProgress.poke(); },
      count() { const v = Object.values(st.done); return { right: v.filter(Boolean).length, total: v.length }; },
      text() { const c = this.count(); return c.right + " of " + c.total; },
      reset() { st = { done: {}, miss: false }; save(); if (window.classRush) window.classRush.reset(); }
    };
  })();

  // --- Rushing check (Fynn, 2026-12-08: "if kids are just pressing answers to get through instead of trying,
  // alert them and me and penalize them"). Fynn picked "Cooldown + flag": no change to the score.
  //   Caught = 3 wrong answers inside 10 seconds, OR 2 wrong answers in a row that each came less than
  //   2.5 seconds after the answer before (no time to read the question).
  //   Student: the page locks with a "Slow down" message for 15 s, then 25 s, then 40 s for each catch after that.
  //   The lock survives a refresh. Teacher: "Rushing" goes into the turn-in and the live "working" update, and the
  //   dashboard shows a red ⚡ on that box and a "Rushing" list in Needs attention.
  // Pages using classFirstTry report by themselves. Other games can call classRush.answer(isRight) on every answer.
  // Test T. is never caught. Never on the teacher dashboard or the home page.
  window.classRush = (function () {
    const off = /teacher-submissions|setup-|update-teacher/.test(location.pathname) || window.HUB_PAGE;
    const KEY = "rush:" + location.pathname + location.hash;
    const WINDOW = 10000, FAST = 2500, LOCKS = [15, 25, 40];
    let st; try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (!st || typeof st !== "object" || !Array.isArray(st.caught)) st = { caught: [], until: 0 };
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
    let wrongs = [], last = 0, fastRun = 0, box = null, tick = 0;
    const isTest = () => { try { return !!(window.classIsTestT && window.classIsTestT()); } catch (e) { return false; } };

    function css() {
      if (document.getElementById("rush-css")) return;
      const c = document.createElement("style"); c.id = "rush-css";
      c.textContent = "#rush-lock{position:fixed;inset:0;z-index:2147483646;background:rgba(20,24,32,.72);display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}" +
        "#rush-lock .rl-card{background:#fff;color:#1d1d1f;max-width:440px;width:100%;border-radius:16px;padding:24px 22px;text-align:center;box-shadow:0 12px 40px rgba(0,0,0,.35);border-top:8px solid #c62828}" +
        "#rush-lock h2{margin:0 0 8px;font-size:1.5rem;color:#b71c1c}#rush-lock p{margin:8px 0;font-size:1.05rem;line-height:1.45}" +
        "#rush-lock .rl-num{display:block;font-size:3rem;font-weight:800;color:#b71c1c;margin:10px 0 2px}#rush-lock small{color:#555;font-size:.9rem}";
      (document.head || document.documentElement).appendChild(c);
    }
    function stopEvent(e) { if (box && box.contains(e.target)) { e.stopPropagation(); return; } e.preventDefault(); e.stopImmediatePropagation(); }
    const EVENTS = ["click", "pointerdown", "mousedown", "touchstart", "keydown", "submit"];
    function unlock() {
      clearInterval(tick); tick = 0;
      if (box) { box.remove(); box = null; }
      EVENTS.forEach(t => window.removeEventListener(t, stopEvent, true));
      wrongs = []; fastRun = 0; last = 0;
    }
    function showLock() {
      if (!document.body) { document.addEventListener("DOMContentLoaded", showLock); return; }
      const left = () => Math.max(0, Math.ceil((st.until - Date.now()) / 1000));
      if (left() <= 0) return unlock();
      css();
      if (!box) {
        box = document.createElement("div"); box.id = "rush-lock"; box.setAttribute("role", "alertdialog"); box.setAttribute("aria-live", "assertive");
        box.innerHTML = '<div class="rl-card"><h2>Slow down ✋</h2><p>You\'re guessing instead of reading. Your teacher gets a note when answers are rushed.</p>' +
          '<p><b>Use this time to reread the question and the page.</b></p><span class="rl-num"></span><small>seconds until you can answer again</small></div>';
        document.body.appendChild(box);
        EVENTS.forEach(t => window.addEventListener(t, stopEvent, true));
        try { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); } catch (e) {}
      }
      const paint = () => { const n = left(); if (n <= 0) return unlock(); box.querySelector(".rl-num").textContent = n; };
      paint(); clearInterval(tick); tick = setInterval(paint, 250);
    }
    function caught() {
      const secs = LOCKS[Math.min(st.caught.length, LOCKS.length - 1)];
      const t = new Date();
      st.caught.push(t.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) + " (" + secs + " s lock)");
      st.until = Date.now() + secs * 1000; save();
      wrongs = []; fastRun = 0;
      showLock();
      try { if (window.classProgress) window.classProgress.poke(); } catch (e) {}
    }
    if (!off && st.until > Date.now() && !isTest()) showLock();
    return {
      // Every answer a student gives: isRight = true / false.
      answer(isRight) {
        if (off || isTest() || box) return;
        const now = Date.now();
        if (last && now - last < 400) return;   // one tap that scored several things at once (a "Check" button) = one answer
        const fast = last && now - last < FAST;
        last = now;
        if (isRight) { fastRun = 0; return; }
        wrongs = wrongs.filter(t => now - t < WINDOW); wrongs.push(now);
        fastRun = fast ? fastRun + 1 : 0;
        if (wrongs.length >= 3 || fastRun >= 2) caught();
      },
      count() { return st.caught.length; },
      // One line for the teacher, or "" if never caught.
      text() { const n = st.caught.length; return n ? "Caught guessing " + n + " time" + (n === 1 ? "" : "s") + ": " + st.caught.join(", ") : ""; },
      reset() { st = { caught: [], until: 0 }; save(); unlock(); }
    };
  })();

  // --- Work in progress (Fynn, 2026-12-01) --------------------------------------
  // "If they do part of an assignment I'll be able to see that on my dashboard." While a student works,
  // this sends the teacher's Sheet a short update: questions answered, how many were right on the first
  // try, and writing so far. The dashboard shows it as a yellow "4 of 9" box; if they leave without
  // turning it in, the next day it becomes a partial grade Fynn can keep or change.
  //   - Pages using classFirstTry report by themselves.
  //   - Other games call classProgress.step("item-id", rightOnFirstTry) and classProgress.total(n).
  //   - Writing boxes count by themselves (3+ words).
  // Never shown to students. Test T. never sends. Nothing is sent until something has been answered or typed.
  window.classProgress = (function () {
    const noop = { poke() {}, step() {}, total() {}, done() {} };
    if (/teacher-submissions/.test(location.pathname) || window.HUB_PAGE || !GOOGLE_SAVER_URL) return noop;
    const BUN = window.CLASS_BUNDLE;
    const here = location.pathname.replace(/index\.html?$/i, ""), hash = location.hash;
    const ID_KEY = "site-actid:" + location.pathname + hash;   // remembered after a turn-in (pages shared by two activities)
    function activityId() {
      if (BUN && BUN.host) { const bid = BUN.host.idFor ? BUN.host.idFor(BUN.part) : BUN.host.id; if (bid) return bid; }
      if (window.CLASS_ACTIVITY_ID) return String(window.CLASS_ACTIVITY_ID);
      const REG = window.CLASS_ASSIGNMENTS || {};
      const hits = Object.keys(REG).filter(id => {
        const p = String(REG[id].path || "");
        if (!p || /^[a-z]+:/i.test(p)) return false;
        const [pp, ph] = p.split("#"), clean = pp.replace(/^\.?\//, "").replace(/index\.html?$/i, "");
        return !!clean && here.endsWith("/" + clean) && (!ph || "#" + ph === hash);
      });
      if (hits.length === 1) return hits[0];
      let mem = ""; try { mem = localStorage.getItem(ID_KEY) || ""; } catch (e) {}
      return hits.includes(mem) ? mem : "";
    }
    const KEY = "prog:" + location.pathname + hash;
    let st; try { st = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (!st || typeof st !== "object" || !st.items) st = { items: {}, total: null };
    const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
    let sentSig = "", lastSent = 0, timer = 0, turnedIn = false, touched = false, lastBeat = 0, taps = 0;

    function who() {
      let n = ""; try { n = shortName(localStorage.getItem("site-student-name") || ""); } catch (e) {}
      if (!n) for (const el of document.querySelectorAll("input")) if (isNameBox(el) && nameState(el.value) === "ok") { n = shortName(el.value); break; }
      return n && / [A-Z]\.$/.test(n) ? n : "";
    }
    function promptOf(t) {
      let txt = "";
      if (t.id) { const l = document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(t.id) : t.id) + '"]'); if (l) txt = l.textContent; }
      if (!txt) { const l = t.closest("label"); if (l) txt = l.textContent; }
      return (txt || t.getAttribute("aria-label") || t.placeholder || "Writing").replace(/\s+/g, " ").trim().slice(0, 140);
    }
    function snapshot() {
      // First-try items from classFirstTry pages plus any game that reported steps.
      const ft = window.classFirstTry ? window.classFirstTry.count() : { right: 0, total: 0 };
      const steps = Object.values(st.items);
      const answered = ft.total + steps.length, right = ft.right + steps.filter(Boolean).length;
      const writing = {};
      document.querySelectorAll("textarea:not([data-junk-skip])").forEach((t, i) => {
        const v = String(t.value || "").trim();
        if (v.split(/\s+/).filter(Boolean).length >= 3) writing[(i + 1) + ". " + promptOf(t)] = v.slice(0, 1500);
      });
      const rush = window.classRush ? window.classRush.text() : "";
      return { answered, right, total: st.total, writing, rush };
    }
    function send(final) {
      clearTimeout(timer); timer = 0;
      if (turnedIn) return;
      try { if (window.classIsTestT && window.classIsTestT()) return; } catch (e) {}
      const id = activityId(), name = who();
      if (!id || !name) return;
      const s = snapshot(), nw = Object.keys(s.writing).length;
      if (!s.answered && !nw && taps < 4) return;   // just opened it: nothing yet (games that don't report answers still show "Started" once they play)
      const sig = [name, id, s.answered, s.right, s.total, JSON.stringify(s.writing).length, s.rush].join("|");
      const beat = touched && Date.now() - lastBeat > 90000;   // still working, nothing new: a "still here" every 90 s
      if (sig === sentSig && !beat && !(final && touched)) return;
      if (!final && Date.now() - lastSent < 20000) { timer = setTimeout(send, 20000 - (Date.now() - lastSent)); return; }
      const answers = Object.assign({}, s.writing);
      if (s.rush) answers.Rushing = s.rush;
      const body = JSON.stringify({ action: "working", studentName: name, assignmentId: id, course: window.classCourseFor ? window.classCourseFor(id) : "",
        part: BUN ? "part " + BUN.part : location.pathname + hash, answered: s.answered, right: s.right, total: s.total, writing: nw, answers });
      sentSig = sig; lastSent = lastBeat = Date.now(); touched = false;
      try {
        if (final && navigator.sendBeacon && navigator.sendBeacon(GOOGLE_SAVER_URL, new Blob([body], { type: "text/plain;charset=utf-8" }))) return;
        fetch(GOOGLE_SAVER_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body, keepalive: body.length < 60000 }).catch(() => {});
      } catch (e) {}
    }
    const soon = () => { if (!timer) timer = setTimeout(send, 4000); };
    // Writing: send a few seconds after they stop typing.
    document.addEventListener("input", e => { if (e.target && e.target.tagName === "TEXTAREA") { touched = true; clearTimeout(timer); timer = setTimeout(send, 5000); } }, true);
    document.addEventListener("pointerdown", () => { touched = true; taps++; }, { capture: true, passive: true });
    document.addEventListener("keydown", () => { touched = true; }, { capture: true, passive: true });
    setInterval(() => { if (touched && document.visibilityState === "visible") send(); }, 30000);
    // Leaving the page (closing the tab, Chromebook lid): one last update.
    window.addEventListener("pagehide", () => send(true));
    document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") send(true); });
    return {
      poke() { touched = true; soon(); },
      // A game's question was answered correctly: right = true if it was the first try.
      step(itemId, right) { itemId = String(itemId); if (!(itemId in st.items)) { st.items[itemId] = !!right; save(); } if (window.classRush) window.classRush.answer(true); touched = true; soon(); },
      // How many questions the whole activity has (so the dashboard can show "4 of 9").
      total(n) { n = Math.floor(Number(n)); if (n > 0 && st.total !== n) { st.total = n; save(); } },
      // Turned in: stop sending (the Sheet clears this activity's lines). A redo starts again.
      done(id) { turnedIn = true; clearTimeout(timer); if (id) try { localStorage.setItem(ID_KEY, id); } catch (e) {} }
    };
  })();

  // Activities call classTurnIn(oldAddress, fetchOptions) instead of fetch().
  window.classTurnIn = async function (oldUrl, options) {
    let body;
    try { body = JSON.parse(options && options.body || "{}"); } catch (e) { body = {}; }

    // Last stop for junk writing: any writing box on the page whose words are in this turn-in.
    if (window.classJunkStop && body.kind !== "progress") {
      const strs = [];
      (function walk(v) { if (typeof v === "string") strs.push(v); else if (v && typeof v === "object") Object.values(v).forEach(walk); })(body);
      const sq = s => String(s).replace(/\s+/g, " ").trim();
      const sent = strs.map(sq).join("\n");
      for (const t of document.querySelectorAll("textarea:not([data-junk-skip])")) {
        const v = sq(t.value);
        if (!v || !sent.includes(v)) continue;
        const seen = t.getClientRects().length > 0;
        const m = window.classJunkStop(t, { quiet: !seen });
        if (m) {
          const q = (window.classJunkPrompt(t) || "").replace(/^\d+[.)]\s*/, "");
          const where = !seen && q ? (window.SiteLang && window.SiteLang.isEs() ? " (Pregunta: " : " (Question: ") + (q.length > 70 ? q.slice(0, 67) + "…" : q) + ")" : "";
          return fakeResponse(400, { error: m + where });
        }
      }
    }

    // Add the first-try score (second, right after the standard) if the page tracked one.
    if (body.answers && typeof body.answers === "object" && !Array.isArray(body.answers) && !("First-try correct" in body.answers)) {
      const c = window.classFirstTry.count();
      if (c.total) {
        const out = {};
        if ("Standard" in body.answers) out.Standard = body.answers.Standard;
        out["First-try correct"] = c.right + " of " + c.total;
        Object.keys(body.answers).forEach(k => { if (!(k in out)) out[k] = body.answers[k]; });
        body.answers = out;
      }
    }

    // Save the exact wording of the written questions on the page, so grading always uses
    // the question the student actually saw (even if the activity is reworded later).
    if (body.answers && typeof body.answers === "object" && !Array.isArray(body.answers) && !("Questions on the page" in body.answers)) {
      const qs = [];
      document.querySelectorAll("textarea").forEach(t => {
        let txt = "";
        if (t.id) { const l = document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(t.id) : t.id) + '"]'); if (l) txt = l.textContent; }
        if (!txt) { const l = t.closest("label"); if (l) txt = l.textContent; }
        if (!txt) txt = t.getAttribute("aria-label") || "";
        txt = txt.replace(/\s+/g, " ").trim();
        if (txt.length > 8 && !qs.includes(txt)) qs.push(txt);
      });
      if (qs.length) body.answers["Questions on the page"] = qs;
    }


    // Rushing check (Fynn, 12-08): if this student got caught guessing on this page, the teacher sees it.
    if (body.answers && typeof body.answers === "object" && !Array.isArray(body.answers) && !("Rushing" in body.answers) && window.classRush && window.classRush.text()) {
      body.answers.Rushing = window.classRush.text();
    }

    // Writing check: how much of the written answers was typed vs. pasted in (see "Writing check" below).
    if (body.answers && typeof body.answers === "object" && !Array.isArray(body.answers) && !("Writing check" in body.answers)) {
      const w = writingSummary();
      if (w) { body.answers["Writing check"] = w.text; if (w.mostlyPasted) body.answers["Pasted writing"] = w.detail; }
    }

    if (nameState(body.studentName) !== "ok") {
      return fakeResponse(400, { error: /^(tooMuch|needFirst)$/.test(nameState(body.studentName)) ? guardText(nameState(body.studentName)) : NAME_HELP });
    }
    const name = shortName(body.studentName);
    if (!name || !/ [A-Z]\.$/.test(name)) return fakeResponse(400, { error: NAME_HELP });
    body.studentName = name;

    // Inside a combined day (see "ONE SITE, MANY PARTS" at the top): earlier parts hand their work to the
    // combined page; the last part sends one turn-in with every part's answers.
    const BUN = window.CLASS_BUNDLE;
    if (BUN && body.kind !== "progress" && !BUN.host.keepIds) {
      try {
        if (BUN.part < BUN.of) { BUN.host.partDone(BUN.part, JSON.parse(JSON.stringify(body))); try { window.classProgress.done(); } catch (e) {} return fakeResponse(200, { ok: true, part: true }); }
        body = BUN.host.merge(BUN.part, JSON.parse(JSON.stringify(body)));
      } catch (e) {
        return fakeResponse(503, { error: "This part didn't save. Refresh the page and try again." });
      }
    }

    // Old site: same as before, just with the shorter name.
    if (!GOOGLE_SAVER_URL) {
      const res = await fetch(oldUrl, Object.assign({}, options, { body: JSON.stringify(body) }));
      if (res.status === 400) {
        const data = await res.clone().json().catch(() => ({}));
        // The old site only knows older activities. Say so plainly instead of "Unknown assignment."
        if (/unknown assignment/i.test(data.error || "")) {
          return fakeResponse(400, { error: "Turn-in for this activity isn't switched on yet. Keep this page open and tell your teacher." });
        }
      }
      return res;
    }

    // Google Sheet saver.
    fillMissingId(oldUrl, body);
    // A private receipt for this turn-in, kept on this Chromebook, so the student's feedback can find them later.
    const receipt = newReceipt();
    if (body.answers && typeof body.answers === "object" && !Array.isArray(body.answers)) body.answers.Receipt = receipt;
    const meta = (window.CLASS_ASSIGNMENTS || {})[body.assignmentId];
    body.action = "submit";
    body.course = window.classCourseFor ? window.classCourseFor(body.assignmentId) : "";
    if (!body.assignmentTitle && meta) body.assignmentTitle = meta.title;
    body.page = BUN && !BUN.host.keepIds ? BUN.host.page : location.pathname;

    try {
      const res = await fetch(GOOGLE_SAVER_URL, {
        method: "POST",
        // text/plain keeps the browser from blocking the request to Google.
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(body),
        redirect: "follow"
      });
      const data = await res.json().catch(() => ({}));
      if (data && data.ok) { saveReceipt(receipt, body); try { window.classProgress.done(body.assignmentId); } catch (e) {} if (BUN) try { if (BUN.host.keepIds) BUN.host.partSent(BUN.part); else BUN.host.finished(); } catch (e) {} return fakeResponse(200, data); }
      return fakeResponse(400, { error: (data && data.error) || "Your work did not save. Try again." });
    } catch (e) {
      return fakeResponse(503, { error: "Could not reach the turn-in system. Check your internet and try again." });
    }
  };

  // --- Name guard: first name + last initial ONLY ------------------------
  // If a student types a whole last name, the box turns red and nothing else on the
  // page works (no buttons, links, Enter, or game clicks) until it's just one letter.
  // The page itself never even sees the full last name.
  const NOT_A_PERSON = /country|leader|island|team|place|region|map|law|city|town|nation|party|pet|character|flag|state\d/;
  function isNameBox(el) {
    if (!el || el.tagName !== "INPUT" || (el.type && !/^(text|search)$/i.test(el.type))) return false;
    if (el.dataset.studentName === "1") return true;
    let label = el.getAttribute("aria-label") || "";
    if (el.id) { const l = document.querySelector('label[for="' + (window.CSS && CSS.escape ? CSS.escape(el.id) : el.id) + '"]'); if (l) label += " " + l.textContent; }
    const tag = (el.id + " " + (el.name || "") + " " + (el.placeholder || "") + " " + label).toLowerCase();
    if (NOT_A_PERSON.test(tag)) return false;
    return /student.?name|turn.?name|player.?name|your name|namebox|xname|^name | name$|first and last|first name|last initial|jordan m|nombre/.test(tag) || el.id.toLowerCase() === "name";
  }
  // "ok", "empty", "needInitial" (just a first name), "needFirst" (only a first initial, like "K R."), or "tooMuch"
  function nameState(raw) {
    const words = String(raw || "").trim().split(/\s+/).filter(Boolean);
    if (!words.length) return "empty";
    if (words.length === 1) return "needInitial";
if (words.length === 2 && words[0].replace(/[^\p{L}]/gu, "").length < 2) return "needFirst"; // Fynn 11-09: "K R." made a second student
    if (words.length === 2 && /^\p{L}\.?$/u.test(words[1]) && /\p{L}/u.test(words[0])) return "ok";
    return "tooMuch";
  }
  window.classNameState = nameState;
  const isEs = () => !!(window.SiteLang && window.SiteLang.isEs && window.SiteLang.isEs());
  function guardText(state) {
    if (state === "tooMuch") return isEs()
      ? "Solo la inicial de tu apellido, no el apellido completo. Ejemplo: Jordan M."
      : "Only your last INITIAL, not your whole last name. Example: Jordan M.";
    if (state === "needFirst") return isEs()
? "Escribe tu nombre completo y la inicial de tu apellido. Ejemplo: Jordan M."
: "Type your whole first name, then your last initial. Example: Jordan M.";
return isEs() ? "Agrega la inicial de tu apellido. Ejemplo: Jordan M." : "Add your last initial. Example: Jordan M.";
  }
  function showGuard(box, state) {
    let msg = box.nextElementSibling && box.nextElementSibling.classList.contains("name-guard") ? box.nextElementSibling : null;
    if (!state) {
      if (msg) msg.remove();
      box.style.outline = ""; box.removeAttribute("aria-invalid");
      return;
    }
    if (!msg) {
      msg = document.createElement("p");
      msg.className = "name-guard"; msg.setAttribute("role", "alert");
      msg.style.cssText = "color:#b00020;font-weight:700;margin:6px 0 8px;font-size:1rem;line-height:1.3";
      box.insertAdjacentElement("afterend", msg);
    }
    msg.textContent = "⚠ " + guardText(state);
    box.style.outline = "3px solid #b00020"; box.setAttribute("aria-invalid", "true");
  }
  const visible = el => el.isConnected && !el.disabled && el.getClientRects().length > 0;
  // A visible name box that has something typed in it but isn't "First L." yet.
  function badBox() {
    for (const el of document.querySelectorAll("input")) {
      if (!isNameBox(el) || !visible(el)) continue;
      const s = nameState(el.value);
      if (s === "tooMuch" || s === "needInitial" || s === "needFirst") return { el, s };
    }
    return null;
  }
  function allowed(target, box) {
    if (!target || !target.closest) return false;
    return target === box || target.closest("label") && target.closest("label").control === box ||
      target.closest(".name-guard, #langSwitch, .lang-switch, #siteNotYou");
  }

  // Typing: once they start a whole last name, warn right away and keep it from the page.
  window.addEventListener("input", e => {
    const box = e.target;
    if (!isNameBox(box)) return;
    const s = nameState(box.value);
    if (s === "tooMuch") { showGuard(box, s); e.stopImmediatePropagation(); }
    else showGuard(box, null);
  }, true);
  ["change", "keyup"].forEach(type => window.addEventListener(type, e => {
    if (isNameBox(e.target) && nameState(e.target.value) === "tooMuch") e.stopImmediatePropagation();
  }, true));
  // Leaving the box with a good name: tidy it to "Jordan M."
  window.addEventListener("blur", e => {
    const box = e.target;
    if (!isNameBox(box) || nameState(box.value) !== "ok") return;
    const fixed = shortName(box.value);
    if (fixed && fixed !== box.value) { box.value = fixed; box.dispatchEvent(new Event("input", { bubbles: true })); }
    // A new student typed their name here: erase the last student's other saved work on this Chromebook.
    if (!/teacher-submissions/.test(location.pathname) && !window.HUB_PAGE) claimDevice(fixed || box.value);
  }, true);
  // Trying to move on: block every click, tap, Enter, and form submit until the name is fixed.
  function block(e) {
    const bad = badBox();
    if (!bad || allowed(e.target, bad.el)) return;
    e.stopImmediatePropagation();
    if (e.type === "click" || e.type === "submit") {
      e.preventDefault();
      showGuard(bad.el, bad.s);
      bad.el.scrollIntoView({ block: "center", behavior: "smooth" });
      bad.el.focus({ preventScroll: true });
    }
  }
  ["click", "submit", "pointerdown", "mousedown"].forEach(type => window.addEventListener(type, block, true));
  window.addEventListener("keydown", e => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const bad = badBox();
    if (!bad) return;
    if (e.target === bad.el && e.key === " ") return; // spaces are fine while typing
    if (e.target === bad.el || !allowed(e.target, bad.el)) {
      e.preventDefault(); e.stopImmediatePropagation();
      showGuard(bad.el, bad.s); bad.el.focus();
    }
  }, true);

  // Every name box (even ones a game adds later): right hint, and no Chromebook autofill of a full name.
  // The student's home page (the main Activities page) saves the name they tapped on this Chromebook,
  // so empty name boxes fill in by themselves. They can still change it.
  let savedName = "";
  try { savedName = shortName(localStorage.getItem("site-student-name") || ""); } catch (e) {}
  if (nameState(savedName) !== "ok") savedName = "";
  function fixNameBoxes() {
    document.querySelectorAll("input").forEach(input => {
      if (!isNameBox(input)) return;
      // Wait until the page has finished loading (some activities reset their name box while loading),
      // and never refill a box the student typed in themselves.
      if (savedName && !input.value && input.dataset.nameTouched !== "1" && document.readyState !== "loading" && !/teacher-submissions/.test(location.pathname) && !window.NO_FEEDBACK_POPUP && !window.HUB_PAGE) {
        input.dataset.nameFilled = "1";
        input.value = savedName;
        input.dispatchEvent(new Event("input", { bubbles: true }));
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
      if (input.dataset.nameGuard) return;
      input.dataset.nameGuard = "1";
      input.placeholder = "First name + last initial (like Jordan M.)";
      input.setAttribute("autocomplete", "off");
      if (nameState(input.value) === "tooMuch") showGuard(input, "tooMuch"); // an old saved full name
    });
  }
  new MutationObserver(fixNameBoxes).observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener("input", e => { if (e.isTrusted && isNameBox(e.target)) e.target.dataset.nameTouched = "1"; }, true);
  window.addEventListener("load", () => setTimeout(fixNameBoxes, 50));

  // --- Outside pictures that don't load (blocked by a school filter, site down) ----
  // Show a short note with a link instead of a broken-image icon.
  function isOutside(img) {
    try { return img.currentSrc || img.src ? new URL(img.currentSrc || img.src, location.href).origin !== location.origin : false; }
    catch (e) { return false; }
  }
  function noteFor(img) {
    let note = img.nextElementSibling;
    if (note && note.classList.contains("img-fallback")) return note;
    note = document.createElement("p");
    note.className = "img-fallback";
    note.setAttribute("role", "note");
    note.style.cssText = "margin:8px 0;padding:10px 12px;border:2px dashed #b9ad97;border-radius:10px;background:#fffdf8;color:#22313b;font:600 .95rem/1.4 system-ui,Segoe UI,Arial,sans-serif;text-align:left";
    img.insertAdjacentElement("afterend", note);
    return note;
  }
  function showFallback(img) {
    if (!(img instanceof HTMLImageElement) || !isOutside(img)) return;
    const src = img.currentSrc || img.src, note = noteFor(img);
    note.textContent = "Picture didn't load" + (img.alt ? " (" + img.alt.slice(0, 90) + ")" : "") + ". ";
    const a = document.createElement("a");
    a.href = src; a.target = "_blank"; a.rel = "noopener"; a.textContent = "Open it here ↗";
    note.appendChild(a);
    img.dataset.fallbackHidden = "1";
    img.style.display = "none";
    note.hidden = false;
  }
  document.addEventListener("error", e => { if (e.target && e.target.tagName === "IMG") showFallback(e.target); }, true);
  document.addEventListener("load", e => {
    const img = e.target;
    if (!img || img.tagName !== "IMG" || img.dataset.fallbackHidden !== "1") return;
    img.style.display = ""; delete img.dataset.fallbackHidden;
    const note = img.nextElementSibling;
    if (note && note.classList.contains("img-fallback")) note.hidden = true;
  }, true);
  // Same idea when an image's address changes later and it was hidden before.
  function checkAll() { document.querySelectorAll("img").forEach(img => { if (img.complete && img.src && !img.naturalWidth) showFallback(img); }); }
  if (document.readyState === "complete") checkAll(); else window.addEventListener("load", checkAll);


  // --- Feedback card on the next activity ----------------------------------------------
  // After the hourly AI grader (or the teacher) grades a turn-in, the student sees a short card the
  // next time they open any class activity: what went well, one next step, Got it, and "↻ Redo it" (Fynn 11-29:
  // students can always redo; their best try counts. Replaces the 11-05 "never redo" rule).
  const RECEIPTS = "class-feedback-receipts";
  function newReceipt() {
    const a = new Uint8Array(16);
    (window.crypto || window.msCrypto).getRandomValues(a);
    return Array.from(a, b => b.toString(16).padStart(2, "0")).join("");
  }
  function loadReceipts() { try { return JSON.parse(localStorage.getItem(RECEIPTS)) || []; } catch (e) { return []; } }
  function saveReceipts(list) { try { localStorage.setItem(RECEIPTS, JSON.stringify(list.slice(-40))); } catch (e) {} }
  function saveReceipt(token, body) {
    const meta = (window.CLASS_ASSIGNMENTS || {})[body.assignmentId] || {};
    const list = loadReceipts().filter(r => r.token !== token);
    const ft = body.answers && typeof body.answers === "object" ? String(body.answers["First-try correct"] || "") : "";
    list.push({ token, id: body.assignmentId, title: meta.title || body.assignmentTitle || "Your activity", page: location.pathname + location.hash, at: Date.now(), seen: false, ft, who: shortName(body.studentName || "") });
    saveReceipts(list);
  }
  async function toolsPost(payload) {
    const res = await fetch(TEACHER_TOOLS_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload) });
    return res.json();
  }
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
  async function showFeedback() {
    if (!TEACHER_TOOLS_URL || /teacher-submissions/.test(location.pathname) || window.NO_FEEDBACK_POPUP) return;
    // Fynn 11-05: only feedback on the LAST class day's lesson (Monday shows Thursday's), and only work this
    // student actually turned in (a receipt is saved only when a turn-in really saves). Older feedback still
    // shows on the student's home page under that activity; it just doesn't pop up.
    const fromLast = window.classFromLastClassDay;
    if (!fromLast) return;
    const waiting = loadReceipts().filter(r => !r.seen && fromLast(r.id, r.at));
    if (!waiting.length) return;
    let got;
    try { got = await toolsPost({ action: "feedback", tokens: waiting.map(r => r.token) }); } catch (e) { return; }
    // Only the student who's signed in now sees their cards (Chromebooks get shared). The sheet says whose
    // turn-in each card is; older receipts without that are matched by the name saved with the receipt.
    let nowName = ""; try { nowName = shortName(localStorage.getItem("site-student-name") || ""); } catch (e) {}
    if (!nowName) return;
    const sameKid = (a, b) => !!a && !!b && a.toLowerCase() === b.toLowerCase();
    const byTok = new Map(waiting.map(r => [r.token, r]));
    const ready = ((got && got.items) || []).filter(x => x.graded && sameKid(x.who || (byTok.get(x.token) || {}).who, nowName)).slice(0, 3);
    if (!ready.length) return;
    const byToken = new Map(waiting.map(r => [r.token, r]));
    renderFeedback(ready, byToken, false);
  }
  // "/sociology/x/#day2" -> "/sociology/x/?redo=1#day2" (the page clears its saved work and starts fresh).
  function redoHref(page) {
    const m = String(page || "").match(/^(\/[^?#]*)(?:\?[^#]*)?(#.*)?$/);
    return m ? m[1] + "?redo=1" + (m[2] || "") : "";
  }
  window.classRedoHref = redoHref;
  // Draws the feedback card. preview = true: the teacher's test student sees a sample (nothing is saved or sent).
  function renderFeedback(ready, byToken, preview) {
    if (document.querySelector(".fb-wrap")) return;
    const css = document.createElement("style");
    css.textContent = ".fb-wrap{position:fixed;inset:0;z-index:99999;background:#0f1c2bcc;display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:20px 12px;font:17px/1.5 system-ui,Segoe UI,Arial,sans-serif}" +
      ".fb-card{background:#fffdf8;color:#22313b;max-width:560px;width:100%;border-radius:16px;padding:20px;box-shadow:0 20px 60px #0008}" +
      ".fb-card h2{margin:0 0 4px;font-size:1.35rem;color:#19364b}.fb-sub{margin:0 0 12px;color:#536571}" +
      ".fb-item{border-top:1px solid #e3dccb;padding:12px 0}.fb-item b{display:block;color:#19364b}" +
      ".fb-lvl{display:inline-block;border-radius:8px;padding:2px 10px;font-weight:900;margin:6px 0}.fb-l1{background:#f8dcd8;color:#8e2a20}.fb-l2{background:#fff1c9;color:#7a5a00}.fb-l3{background:#dff0e2;color:#1f5e2c}.fb-l4{background:#dbe8fb;color:#1c3f78}" +
      ".fb-item p{margin:4px 0 8px}.fb-btns{display:flex;gap:8px;flex-wrap:wrap}" +
      ".fb-btns a,.fb-btns button{font:800 16px system-ui,Arial,sans-serif;border:0;border-radius:10px;padding:10px 14px;cursor:pointer;text-decoration:none}" +
      ".fb-fix{background:#a33d36;color:#fff}.fb-ok{background:#e7e0d1;color:#19364b}.fb-close{width:100%;margin-top:6px;background:#19364b!important;color:#fff}" +
      ".fb-card :focus-visible{outline:3px solid #2b6cb0;outline-offset:2px}";
    document.head.appendChild(css);
    const wrap = document.createElement("div");
    wrap.className = "fb-wrap"; wrap.setAttribute("role", "dialog"); wrap.setAttribute("aria-modal", "true"); wrap.setAttribute("aria-label", "Your feedback");
    wrap.innerHTML = `<div class="fb-card">${preview ? '<p class="fb-sub" style="background:#dbe8fb;color:#1c3f78;border-radius:8px;padding:4px 10px;font-weight:700">🧪 Teacher preview: this is the card students see when you grade their work. Sample feedback.</p>' : ""}<h2>Your feedback is ready</h2><p class="fb-sub">Read it, then keep going.</p>` +
      ready.map(x => {
        const r = byToken.get(x.token) || {}, lvl = "";   // no level numbers for students (grades live in PowerSchool)
        const msg = x.flagged ? "Your teacher wants to talk with you about this one." : (x.feedback || "Your teacher graded this one.");
        return `<div class="fb-item"><b>${esc(x.title || r.title)}</b>${lvl}<p>${esc(msg)}</p><div class="fb-btns"><button class="fb-ok" data-t="${esc(x.token)}">Got it</button>${redoHref(r.page) ? `<a class="fb-fix" href="${esc(redoHref(r.page))}" data-redo-t="${esc(x.token)}">↻ Redo it</a>` : ""}</div></div>`;
      }).join("") + `<button class="fb-ok fb-close" data-all="1">Got it, start today's work</button></div>`;
    document.body.appendChild(wrap);
    const done = token => {
      if (preview) return;
      const list = loadReceipts(); list.forEach(r => { if (r.token === token) r.seen = true; }); saveReceipts(list);
      toolsPost({ action: "seen", token }).catch(() => {});
    };
    wrap.querySelectorAll("[data-t]").forEach(b => b.addEventListener("click", () => {
      done(b.dataset.t);
      if (b.tagName === "BUTTON") { const item = b.closest(".fb-item"); item.remove(); if (!wrap.querySelector(".fb-item")) wrap.remove(); }
    }));
    wrap.querySelectorAll("[data-redo-t]").forEach(a => a.addEventListener("click", e => { if (preview) { e.preventDefault(); return; } done(a.dataset.redoT); }));
    wrap.querySelector("[data-all]").addEventListener("click", () => { ready.forEach(x => done(x.token)); wrap.remove(); });
    // "Got it" unlocks after 2 seconds so the feedback gets read, not skipped.
    const oks = wrap.querySelectorAll(".fb-ok"); oks.forEach(b => { b.disabled = true; b.style.opacity = ".55"; });
    setTimeout(() => oks.forEach(b => { b.disabled = false; b.style.opacity = ""; }), 2000);
    const first = wrap.querySelector("a,button"); if (first) first.focus();
  }
  window.classFeedbackPreview = items => renderFeedback(items, new Map(items.map(x => [x.token, x])), true);
  // --- Writing check + no copy/paste ---------------------------------------------------------
  // On student activity pages, copy, cut, paste, and drag-and-drop are turned off. Pasting into an
  // answer box simply doesn't work (students get a plain "type it" note, never a "your teacher knows").
  // Typed counts still go to the teacher dashboard as the writing check, plus how many paste tries were stopped.
  // Counts are kept on this device per page and box, so a refresh doesn't reset them.
  const WKEY = "writingcheck:" + location.pathname;
  let wdata;
  try { wdata = JSON.parse(localStorage.getItem(WKEY)) || {}; } catch (e) { wdata = {}; }
  const wsave = () => { try { localStorage.setItem(WKEY, JSON.stringify(wdata)); } catch (e) {} };
  const wid = t => t.id || t.name || ("box" + [...document.querySelectorAll("textarea")].indexOf(t));
  const wstat = t => (wdata[wid(t)] = wdata[wid(t)] || { typed: 0, pasted: 0, pastes: 0 });
  const NO_COPY = !(window.HUB_PAGE || window.NO_FEEDBACK_POPUP || /teacher-submissions|setup-|update-teacher/.test(location.pathname));
  const isBox = t => t && (t.tagName === "TEXTAREA" || (t.tagName === "INPUT" && /^(text|search|)$/i.test(t.type || "")) || t.isContentEditable);
  function pasteNotice(t) {
    if (!t || !t.insertAdjacentElement) return;
    let n = t.nextElementSibling;
    if (!n || !n.classList || !n.classList.contains("paste-note")) {
      n = document.createElement("p");
      n.className = "paste-note"; n.setAttribute("role", "status");
      n.style.cssText = "margin:6px 0 0;padding:8px 10px;border-radius:8px;background:#eef3f7;color:#19364b;font:700 .9rem/1.35 system-ui,Segoe UI,Arial,sans-serif";
      t.insertAdjacentElement("afterend", n);
    }
    n.textContent = "Pasting is off. Type your answer in your own words.";
    clearTimeout(n._hide); n._hide = setTimeout(() => n.remove(), 4000);
  }
  function blockPaste(e) {
    if (!NO_COPY) return;
    const t = e.target;
    e.preventDefault(); e.stopImmediatePropagation();
    if (t && t.tagName === "TEXTAREA") { const s = wstat(t); s.pastes++; wsave(); }
    if (isBox(t)) pasteNotice(t);
  }
  if (NO_COPY) {
    document.addEventListener("paste", blockPaste, true);
    // Only text dropped into a writing box is stopped, so drag-and-drop games keep working.
    document.addEventListener("drop", e => { if (isBox(e.target)) blockPaste(e); }, true);
    document.addEventListener("beforeinput", e => { if (/^insertFrom(Paste|Drop|PasteAsQuotation)$/.test(e.inputType || "")) blockPaste(e); }, true);
    document.addEventListener("copy", e => e.preventDefault(), true);
    document.addEventListener("cut", e => e.preventDefault(), true);
    // Dragging highlighted text out of the page is stopped; dragging game cards is not.
    document.addEventListener("dragstart", e => { if (e.target && e.target.nodeType === 3) e.preventDefault(); }, true);
  }
  document.addEventListener("input", e => {
    const t = e.target; if (!t || t.tagName !== "TEXTAREA") return;
    if (e.inputType === "insertText" && e.data) { wstat(t).typed += e.data.length; wsave(); }
    else if (e.inputType === "insertReplacementText" && e.data) { wstat(t).typed += e.data.length; wsave(); }
  }, true);
  function writingSummary() {
    let typed = 0, pasted = 0, pastes = 0, written = 0, boxes = 0;
    document.querySelectorAll("textarea").forEach(t => {
      const len = (t.value || "").trim().length; if (!len) return;
      const s = wdata[wid(t)] || { typed: 0, pasted: 0, pastes: 0 };
      written += len; boxes++; typed += s.typed; pasted += Math.min(s.pasted, len); pastes += s.pastes;
    });
    if (!boxes) return null;
    const share = written ? Math.round(pasted / written * 100) : 0;
    const text = "Typed about " + typed + " characters" + (pasted ? ", pasted about " + pasted : "") + (pastes ? " · " + pastes + " paste tr" + (pastes === 1 ? "y" : "ies") + " blocked" : "") + " · final writing " + written + " characters";
    return { text, mostlyPasted: pasted >= 40 && share >= 50, detail: "About " + share + "% of the final writing was pasted in" };
  }

  // --- 🔊 Read to me (every activity page) ---------------------------------------------------
  // Reads what's on the screen right now out loud with the Chromebook's own voice.
  // If the student highlights some words first, it reads just those. Not on the teacher pages or the student home page.
  function addReadAloud() {
    if (!("speechSynthesis" in window) || window.HUB_PAGE || window.NO_FEEDBACK_POPUP || /teacher-submissions|setup-|update-teacher/.test(location.pathname)) return;
    if (document.getElementById("readAloudBtn")) return;
    const css = document.createElement("style");
    css.textContent = "#readAloudBtn{position:fixed;right:14px;bottom:14px;z-index:9990;display:flex;align-items:center;gap:6px;min-height:44px;padding:8px 16px;border:2px solid #fff;border-radius:999px;background:#19364b;color:#fff;font:800 16px/1 system-ui,Segoe UI,Arial,sans-serif;box-shadow:0 4px 14px #0004;cursor:pointer}" +
      "#readAloudBtn[aria-pressed=true]{background:#a33d36}#readAloudBtn:focus-visible{outline:3px solid #2b6cb0;outline-offset:2px}@media print{#readAloudBtn{display:none}}";
    document.head.appendChild(css);
    const btn = document.createElement("button");
    btn.id = "readAloudBtn"; btn.type = "button"; btn.setAttribute("aria-pressed", "false"); btn.setAttribute("data-no-es", "");
    btn.title = "Reads what's on your screen. Highlight words first to hear just those.";
    const es = () => !!(window.SiteLang && window.SiteLang.isEs && window.SiteLang.isEs());
    const label = on => { btn.textContent = on ? (es() ? "⏹ Parar" : "⏹ Stop") : (es() ? "🔊 Léemelo" : "🔊 Read to me"); btn.setAttribute("aria-pressed", String(on)); };
    label(false);
    // Text that's showing on the screen right now (skips hidden screens, buttons' icons, and this button).
    function screenText() {
      const sel = String(window.getSelection ? window.getSelection() : "").trim();
      if (sel.length > 1) return sel;
      const out = [], vh = window.innerHeight, vw = window.innerWidth;
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
          const el = n.parentElement;
          if (!el || !n.nodeValue.trim() || el.closest("script,style,noscript,#readAloudBtn,.lang-switch,[aria-hidden=true]")) return NodeFilter.FILTER_REJECT;
          const r = document.createRange(); r.selectNodeContents(n);
          const box = r.getBoundingClientRect();
          if (!box.width || !box.height || box.bottom < 0 || box.top > vh || box.right < 0 || box.left > vw) return NodeFilter.FILTER_REJECT;
          const cs = getComputedStyle(el);
          return cs.visibility === "hidden" || +cs.opacity === 0 ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
        }
      });
      let n; while ((n = walker.nextNode())) out.push(n.nodeValue.trim());
      return out.join(" ").replace(/Standard\s+SS\.9-12\.[A-Za-z]+\.\d+\s*[—-]?/g, "Standard: ").replace(/SS\.9-12\.[A-Za-z]+\.\d+/g, " ")
        .replace(/[→↗←▶✓✔⚠🔊]/g, " ").replace(/\s+/g, " ").trim();
    }
    btn.addEventListener("click", () => {
      const synth = window.speechSynthesis;
      if (synth.speaking) { synth.cancel(); label(false); return; }
      const text = screenText();
      if (!text) return;
      const u = new SpeechSynthesisUtterance(text.slice(0, 6000));
      u.rate = 0.95; u.lang = es() ? "es-US" : "en-US";
      u.onend = u.onerror = () => label(false);
      synth.cancel(); synth.speak(u); label(true);
    });
    // Keep the highlighted words when the button is pressed.
    btn.addEventListener("mousedown", e => e.preventDefault());
    if (!document.body) return; // page is reloading (shared-Chromebook reset)
    document.body.appendChild(btn);
    window.addEventListener("pagehide", () => window.speechSynthesis.cancel());
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", addReadAloud); else addReadAloud();

  // --- "Start over" lives at the very bottom (Fynn, 11-03) -------------------------------------
  // Kids were hitting Start over by mistake next to Turn in / Check / Next. Every "Start over" button
  // on an activity page is moved (same button, same click handler and "are you sure?") into a small
  // strip at the very bottom of the page. A page can opt one out with data-keep-start-over.
  function moveStartOver() {
    if (!document.body || window.HUB_PAGE || /teacher-submissions|setup-|update-teacher/.test(location.pathname)) return;
    const RX = /^[\s↺↻⟲🔄]*(start over|empezar de nuevo)[\s.!]*$/i;
    let zone = document.querySelector("[data-start-over-zone]");
    const found = [...document.querySelectorAll("button")].filter(b => !b.closest("[data-start-over-zone],[data-keep-start-over]") && RX.test(b.textContent));
    if (found.length && !zone) {
      const css = document.createElement("style");
      css.textContent = ".start-over-zone{clear:both;max-width:900px;margin:56px auto 0;padding:14px 16px 96px;border-top:1px dashed #cbbfa8;text-align:center;font:14px/1.4 system-ui,Segoe UI,Arial,sans-serif;color:#5b6670}" +
        ".start-over-zone[hidden]{display:none}.start-over-zone p{margin:0 0 6px}.start-over-zone .start-over-btn{all:unset;cursor:pointer;color:#7a2b26;text-decoration:underline;font-weight:700;font-size:14px;padding:6px 10px;border-radius:6px}" +
        ".start-over-zone .start-over-btn[hidden]{display:none}.start-over-zone .start-over-btn:focus-visible{outline:3px solid #2b6cb0}.start-over-zone .start-over-btn:hover{background:#f3e6e3}" +
        ".start-over-zone.fixed{position:fixed;left:10px;bottom:10px;z-index:9989;margin:0;padding:4px 8px;border:1px solid #d8cdb8;border-radius:8px;background:#fffdf8e6;max-width:none}.start-over-zone.fixed p{display:none}" +
        // On full-screen pages the "Working as…" pill sits in the same corner: lift Start over above it so they never overlap.
        "body:has(#siteNotYou.snu-pill) .start-over-zone.fixed{bottom:60px}" +
        "@media print{.start-over-zone{display:none}}";
      document.head.appendChild(css);
      zone = document.createElement("div");
      zone.className = "start-over-zone"; zone.setAttribute("data-start-over-zone", ""); zone.setAttribute("role", "region"); zone.setAttribute("aria-label", "Start over");
      const es = window.SiteLang && window.SiteLang.isEs && window.SiteLang.isEs();
      zone.innerHTML = "<p>" + (es ? "¿Necesitas borrar tu trabajo y empezar otra vez?" : "Need to erase your work and begin again?") + "</p>";
      document.body.appendChild(zone);
      // Full-screen pages that don't scroll: keep it reachable as a small tab in the bottom-left corner.
      const noScroll = el => /hidden|clip/.test(getComputedStyle(el).overflowY);
      if (noScroll(document.documentElement) || noScroll(document.body)) zone.classList.add("fixed");
    }
    found.forEach(b => {
      // A page that rebuilds its button: keep only the newest copy.
      [...zone.querySelectorAll("button")].forEach(old => { if (old !== b && ((b.id && old.id === b.id) || (!b.id && !old.id && old.textContent.trim() === b.textContent.trim()))) old.remove(); });
      b.classList.add("start-over-btn"); zone.appendChild(b);
    });
    if (zone) zone.hidden = ![...zone.querySelectorAll("button")].some(b => !b.hidden && b.style.display !== "none");
  }
  {
    let q = false;
    const soon = () => { if (q) return; q = true; setTimeout(() => { q = false; moveStartOver(); }, 150); };
    const go = () => {
      moveStartOver(); setTimeout(moveStartOver, 900);
      if (!window.MutationObserver || !document.body) return;
      new MutationObserver(soon).observe(document.body, { childList: true, subtree: true });
      // Buttons shown/hidden later (like on a game's last screen) show/hide the bottom strip too.
      let watched = null;
      setInterval(() => { const z = document.querySelector("[data-start-over-zone]"); if (z && z !== watched) { watched = z; new MutationObserver(soon).observe(z, { subtree: true, attributes: true, attributeFilter: ["hidden", "style"] }); } }, 1000);
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", go); else go();
  }

  if (document.readyState === "complete") showFeedback(); else window.addEventListener("load", showFeedback);
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fixNameBoxes);
  else fixNameBoxes();
  // Name boxes that show up later (like on a game's last screen) get filled in too.
  if (savedName && window.MutationObserver) {
    let queued = false;
    const later = () => { if (queued) return; queued = true; setTimeout(() => { queued = false; fixNameBoxes(); }, 120); };
    const start = () => new MutationObserver(later).observe(document.body, { childList: true, subtree: true });
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  }
})();

// =====================================================================
//  TEST T. SKIP MODE (Fynn, 11/3/26: "Always let Test T. skip through everything
//  so I can see the content.")
//  Who counts as Test T.: this device was turned into the test student with the
//  ?teacher-test link on the home page, OR the name signed in / typed is "Test T.".
//  Real students never see any of this. Test T.'s turn-ins already show on the
//  teacher dashboard with a TEST tag, so nothing counts for a real student.
//
//  Shows a small 🧪 bar in the bottom-left corner:
//    ◀ Back · Skip ▶ · ✓ Answer it · Jump to… · ✍️ Fill writing · 🔓 Unlock all
//  Games plug in by pushing a hook (load order doesn't matter):
//    (window.classTestHooks = window.classTestHooks || []).push({
//      count: () => number of screens, index: () => current screen (0-based),
//      label: i => short name of screen i (optional),
//      go: i => show screen i,  solve: () => answer the current screen correctly (optional)
//    }); if (window.classTestSkip) window.classTestSkip.refresh();
//  Pages with no hook still get ✍️ Fill writing and 🔓 Unlock all (turns on every locked
//  button and shows every hidden part of the page).
// =====================================================================
(function () {
  "use strict";
  const TEST_RE = /^test\s*t\.?$/i;
  function nameIsTest(n) { return TEST_RE.test(String(n || "").replace(/\s+/g, " ").trim()); }
  function isTestT() {
    try {
      if (localStorage.getItem("hub-test-student") === "1") return true;
      if (nameIsTest(localStorage.getItem("site-student-name"))) return true;
      // A name typed into this page's name box (before it is saved anywhere).
      const boxes = document.querySelectorAll('input[id*="name" i], input[name*="name" i], input[placeholder*="Jordan" i]');
      for (const b of boxes) if (nameIsTest(b.value)) return true;
    } catch (e) {}
    return false;
  }
  window.classIsTestT = isTestT;
  if (/teacher-submissions/.test(location.pathname)) return;   // the teacher dashboard isn't an activity

  const hook = () => { const h = window.classTestHooks || []; return h.length ? h[h.length - 1] : null; };
  const SAMPLE = "Test T. preview answer: the teacher is checking this page, so this sample sentence fills the box because it needs words.";
  let bar = null, unlockOn = false, observer = null, open = true;
  try { open = sessionStorage.getItem("testt-bar-closed") !== "1"; } catch (e) {}

  function fire(el) { ["input", "change", "keyup"].forEach(t => { try { el.dispatchEvent(new Event(t, { bubbles: true })); } catch (e) {} }); }
  function fillWriting() {
    let n = 0;
    document.querySelectorAll("textarea, input[type=text], input:not([type])").forEach(el => {
      if (el.closest("#testt-bar")) return;
      const id = (el.id + " " + el.name + " " + el.placeholder).toLowerCase();
      if (/name|search|code|pin|jordan/.test(id)) return;
      if (el.value.trim() || el.readOnly) return;
      if (el.disabled) el.disabled = false;
      el.value = el.tagName === "TEXTAREA" ? SAMPLE : "Test T. sample";
      fire(el); n++;
    });
    say(n ? "Filled " + n + " writing box" + (n === 1 ? "" : "es") + "." : "No empty writing boxes on this screen.");
  }
  const NEVER_SHOW = "dialog, [role=dialog], .modal, .overlay, .fb-wrap, #flipBig, #welcome, .welcome, template, script, style";
  function unlockPass() {
    document.querySelectorAll("button[disabled], input[disabled], textarea[disabled], select[disabled]").forEach(el => {
      if (el.closest("#testt-bar")) return;
      el.disabled = false; el.dataset.testtOpened = "1";
    });
    document.querySelectorAll('[aria-disabled="true"]').forEach(el => { if (!el.closest("#testt-bar")) el.setAttribute("aria-disabled", "false"); });
    document.querySelectorAll("[hidden]").forEach(el => {
      if (el.closest("#testt-bar") || el.matches(NEVER_SHOW) || el.closest(NEVER_SHOW)) return;
      el.hidden = false; el.dataset.testtOpened = "1";
    });
    document.querySelectorAll(".locked, .is-locked").forEach(el => el.classList.remove("locked", "is-locked"));
  }
  function setUnlock(on) {
    unlockOn = on;
    if (observer) { observer.disconnect(); observer = null; }
    if (on) {
      unlockPass();
      let q = false;
      observer = new MutationObserver(() => { if (q) return; q = true; setTimeout(() => { q = false; if (unlockOn) unlockPass(); }, 150); });
      observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["disabled", "hidden", "aria-disabled"] });
    }
    draw();
    say(on ? "Everything is unlocked on this page." : "Locks are back on for new screens.");
  }
  function say(t) { const m = bar && bar.querySelector(".tt-msg"); if (m) { m.textContent = t; clearTimeout(say.t); say.t = setTimeout(() => { m.textContent = ""; }, 3500); } }
  function go(i) {
    const h = hook(); if (!h) return;
    const n = h.count(); i = Math.max(0, Math.min(n - 1, i));
    try { h.go(i); } catch (e) { say("Couldn't jump there."); }
    window.scrollTo(0, 0); setTimeout(draw, 60);
  }
  function solve() {
    const h = hook();
    if (h && h.solve) { try { h.solve(); say("Answered. The explanation shows now."); } catch (e) { say("Nothing to answer here."); } setTimeout(draw, 60); return; }
    setUnlock(true);
  }

  function css() {
    if (document.getElementById("testt-css")) return;
    const s = document.createElement("style"); s.id = "testt-css";
    s.textContent = "#testt-bar{position:fixed;left:10px;bottom:10px;z-index:100000;font:700 14px/1.2 system-ui,Segoe UI,Arial,sans-serif;color:#1c3f78;background:#eef4ff;border:2px solid #1c3f78;border-radius:12px;padding:6px 8px;box-shadow:0 6px 22px #0004;display:flex;flex-wrap:wrap;gap:5px;align-items:center;max-width:calc(100vw - 20px)}" +
      "#testt-bar button,#testt-bar select{font:800 13px system-ui,Arial,sans-serif;border:1px solid #1c3f78;background:#fff;color:#1c3f78;border-radius:8px;padding:5px 8px;cursor:pointer}" +
      "#testt-bar button.on{background:#1c3f78;color:#fff}#testt-bar select{max-width:190px}#testt-bar .tt-msg{font-weight:600;font-size:12px;color:#334;min-width:0}" +
      "#testt-bar.closed{padding:4px 8px}@media print{#testt-bar{display:none}}";
    document.head.appendChild(s);
  }
  function draw() {
    if (!document.body) return;
    const show = isTestT();
    if (!show) { if (bar) { bar.remove(); bar = null; } return; }
    css();
    if (!bar) { bar = document.createElement("div"); bar.id = "testt-bar"; bar.setAttribute("role", "toolbar"); bar.setAttribute("aria-label", "Test T. skip tools"); document.body.appendChild(bar); }
    if (!open) {
      bar.className = "closed";
      bar.innerHTML = '<button type="button" data-a="open" title="Open the Test T. skip tools">🧪 Test T.</button>';
    } else {
      const h = hook();
      bar.className = "";
      let html = '<span>🧪 Test T.</span>';
      if (h) {
        const n = h.count(), i = h.index();
        html += '<button type="button" data-a="back"' + (i <= 0 ? " disabled" : "") + '>◀ Back</button>' +
          '<button type="button" data-a="skip"' + (i >= n - 1 ? " disabled" : "") + '>Skip ▶</button>' +
          (h.solve ? '<button type="button" data-a="solve">✓ Answer it</button>' : "") +
          '<select data-a="jump" aria-label="Jump to a screen">' + Array.from({ length: n }, (_, k) => {
            let l = ""; try { l = h.label ? h.label(k) : ""; } catch (e) {}
            return '<option value="' + k + '"' + (k === i ? " selected" : "") + ">" + (k + 1) + " of " + n + (l ? " · " + String(l).replace(/[<>&"]/g, "").slice(0, 40) : "") + "</option>";
          }).join("") + "</select>";
      } else if (!document.querySelector("textarea, button, input")) {
        html += '<span class="tt-msg">Nothing is locked on this page.</span>';
      }
      html += '<button type="button" data-a="fill">✍️ Fill writing</button>' +
        '<button type="button" data-a="unlock" class="' + (unlockOn ? "on" : "") + '">' + (unlockOn ? "🔓 Unlocked" : "🔓 Unlock all") + "</button>" +
        '<button type="button" data-a="close" title="Shrink this bar" aria-label="Shrink the Test T. bar">✕</button><span class="tt-msg" aria-live="polite"></span>';
      bar.innerHTML = html;
    }
  }
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("#testt-bar [data-a]"); if (!b || b.tagName === "SELECT") return;
    const a = b.dataset.a, h = hook();
    if (a === "open" || a === "close") { open = a === "open"; try { sessionStorage.setItem("testt-bar-closed", open ? "0" : "1"); } catch (x) {} draw(); return; }
    if (a === "back" && h) go(h.index() - 1);
    if (a === "skip" && h) go(h.index() + 1);
    if (a === "solve") solve();
    if (a === "fill") fillWriting();
    if (a === "unlock") setUnlock(!unlockOn);
  });
  document.addEventListener("change", e => { const s = e.target.closest && e.target.closest('#testt-bar select[data-a="jump"]'); if (s) go(+s.value); });
  // Redraw when the page changes screens or someone types "Test T." into a name box.
  let last = "";
  function tick() {
    const h = hook(); let key = String(isTestT());
    try { if (h) key += "|" + h.index() + "/" + h.count(); } catch (e) {}
    if (key !== last) { last = key; draw(); }
  }
  window.classTestSkip = { refresh: () => { last = ""; tick(); }, isOn: isTestT };
  const start = () => { tick(); setInterval(tick, 700); };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();


/* ============================================================
   GOVERNMENT 2:15 PM LOCK (Fynn decided 2026-11-23 at 2:00; make-up rule added 2026-11-30; moved to 2:15 on 2026-12-08)
   Every class day (Mon-Thu, not a no-school day), TODAY'S Government work and anything newer (later days and
   later units) stays locked until 2:15 PM Central, so students can't do it before class. Locks the links on the
   student home page and shows a lock screen on the activity page itself. Earlier days' work stays open.
   Fynn 11-30: work Fynn marked M (missing) for THIS student opens anytime, even before 2:15, so they can make it
   up. Only his M marks count (the "missing" list Teacher Tools sends for the name the student signed in with).
   EX'd work doesn't count as missing, and a unit he opened early for the student (Work ahead) stays open.
   Test T. is never locked. To change the time, change HOUR (24-hour clock) and MIN, plus OPENS (what students see). Don't remove without Fynn saying so.
   ============================================================ */
;(function(){try{
var HOUR=14,MIN=15,OPENS="2:15",COURSE="government",LOCK="🔒";
var me=(document.currentScript&&document.currentScript.src)||"";
var root=me.replace(/shared\/turnin\.js.*$/,"");
if(!root||/\/teacher-submissions\//.test(location.pathname))return;
function now(){var p={};new Intl.DateTimeFormat("en-CA",{timeZone:"America/Chicago",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23",weekday:"short"}).formatToParts(new Date()).forEach(function(x){p[x.type]=x.value;});return{date:p.year+"-"+p.month+"-"+p.day,hour:+p.hour,min:+p.minute,wd:p.weekday};}
// The name this student signed in with for Government (same name the home page asks Teacher Tools about).
function myName(){var n="";try{var m=JSON.parse(localStorage.getItem("hub-me")||"null");n=(m&&m.classes&&m.classes[COURSE])||localStorage.getItem("site-student-name")||"";}catch(e){}
return window.classShortName?window.classShortName(n):String(n||"").trim();}
// This student's own Teacher Tools answer: what Fynn marked M or EX, and units opened early (Work ahead).
// Comes from the copy the home page keeps on this Chromebook, or from the check below on an activity page.
var fresh=null,asked=false;
function sheetKey(p){return "hub-saved:"+p.action+":"+p.course+":"+String(p.name||"").trim().toLowerCase();}
function saved(p){try{var c=JSON.parse(localStorage.getItem(sheetKey(p)));if(c&&c.d&&Date.now()-c.t<14*864e5)return c.d;}catch(e){}return null;}
function myWork(){var n=myName();if(!n)return null;if(fresh&&fresh.name===n)return fresh.d;return saved({action:"my_work",course:COURSE,name:n});}
function opens(){var d=myWork(),out={ids:{},units:{}};if(!d)return out;
var info=saved({action:"class_list",course:COURSE})||{},ex={};
[].concat(d.exempt||[],info.exemptAll||[]).forEach(function(id){ex[id]=1;});
(d.missing||[]).forEach(function(id){if(!ex[id])out.ids[id]=1;});
(d.ahead||[]).forEach(function(u){out.units[+u]=1;});
return out;}
function spanEnd(a){var m=String(a.title||"").match(/^Days (\d+)[–-](\d+)/);return m?+m[2]:a.day;}
function lockedList(){
if(window.classIsTestT&&window.classIsTestT())return null;
var n=now();
if(n.hour*60+n.min>=HOUR*60+MIN||!/^(Mon|Tue|Wed|Thu)$/.test(n.wd))return null;
if((window.CLASS_NO_SCHOOL||[]).some(function(r){return n.date>=r[0]&&n.date<=r[1];}))return null;
var L=window.classLessonOn&&window.classLessonOn(COURSE,n.date);
if(!L)return null;
var A=window.CLASS_ASSIGNMENTS||{},open=opens(),out=[];
Object.keys(A).forEach(function(k){var a=A[k];if(!a||a.course!==COURSE||!a.path||a.part===1||!a.unit||!a.day)return;
var newer=a.unit>L.unit||(a.unit===L.unit&&spanEnd(a)>=L.day);   // today's work and anything newer
if(!newer||open.ids[k]||(a.unit>L.unit&&open.units[a.unit]))return;
try{out.push(new URL(a.path,root));}catch(e){}});
// A link M'd for this student stays open even where it shares a page with locked work.
out.openUrls=[];Object.keys(open.ids).forEach(function(k){var a=A[k];if(a&&a.path)try{out.openUrls.push(new URL(a.path,root));}catch(e){}});
return out;}
function norm(p){return p.replace(/index\.html$/,"").replace(/\/+$/,"");}
function same(t,u){if(t.origin!==u.origin||norm(t.pathname)!==norm(u.pathname))return false;var ok=true;t.searchParams.forEach(function(v,k){if(u.searchParams.get(k)!==v)ok=false;});return ok;}
function hit(u,list){return list.some(function(t){return same(t,u);})&&!(list.openUrls||[]).some(function(t){return same(t,u);});}
// On an activity page that's locked, ask Teacher Tools once whether Fynn marked this work M for this student.
function check(){if(asked||window.HUB_PAGE||typeof TEACHER_TOOLS_URL!=="string"||!TEACHER_TOOLS_URL)return;var n=myName();if(!n)return;asked=true;
fetch(TEACHER_TOOLS_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify({action:"my_work",course:COURSE,name:n})})
.then(function(r){return r.json();}).then(function(d){if(d&&d.ok&&Array.isArray(d.mine)){fresh={name:n,d:d};soon();}}).catch(function(){});}
function apply(){
var list=lockedList(),here=!!list&&hit(new URL(location.href),list),o=document.getElementById("govLock");
if(here)check();
if(here&&!o&&document.body){o=document.createElement("div");o.id="govLock";o.setAttribute("role","alertdialog");o.style.cssText="position:fixed;inset:0;z-index:2147483647;background:#101522;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:24px;font:600 22px/1.4 system-ui,sans-serif";
o.innerHTML='<div style="font-size:64px">'+LOCK+'</div><div style="font-size:30px;margin:12px 0">This opens at '+OPENS+' PM</div><div style="font-weight:400;max-width:520px">Today’s Government work starts in class. Come back at '+OPENS+'.</div>';document.body.appendChild(o);}
if(!here&&o)o.remove();
var as=document.querySelectorAll("a[href],a[data-gov-href]");
for(var i=0;i<as.length;i++){var a=as[i],raw=a.getAttribute("data-gov-href")||a.getAttribute("href"),u;
if(!raw||raw.charAt(0)==="#")continue;
try{u=new URL(raw,location.href);}catch(e){continue;}
var lk=!!list&&hit(u,list);
if(lk&&a.hasAttribute("href")){a.setAttribute("data-gov-href",raw);a.removeAttribute("href");a.setAttribute("aria-disabled","true");a.style.opacity=".55";a.style.cursor="not-allowed";
if(!a.querySelector(".gov-lock-tag")){var s=document.createElement("span");s.className="gov-lock-tag";s.textContent=" "+LOCK+" Opens at "+OPENS+" PM";a.appendChild(s);}}
else if(!lk&&a.hasAttribute("data-gov-href")){a.setAttribute("href",raw);a.removeAttribute("data-gov-href");a.removeAttribute("aria-disabled");a.style.opacity="";a.style.cursor="";var t=a.querySelector(".gov-lock-tag");if(t)t.remove();}}}
var wait=0;function soon(){if(wait)return;wait=setTimeout(function(){wait=0;try{apply();}catch(e){}},60);}
soon();document.addEventListener("DOMContentLoaded",soon);
new MutationObserver(soon).observe(document.documentElement,{childList:true,subtree:true});
setInterval(soon,20000);
}catch(e){}})();
