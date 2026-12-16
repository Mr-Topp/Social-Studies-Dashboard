# Rules for working on Fynn's class site

## Locked: unit calendar and combined lesson days (Fynn decided 2026-11-02)

Do NOT change any of these without Fynn saying yes to that exact change in your current chat.
If you think the calendar doesn't fit, tell Fynn and ask with multiple-choice options. Don't "fix" it yourself.

- **Test dates stay on Fynn's green sheet.** World History Unit 1 test is **Thu 11/19** (not 11/17).
- **Core classes meet Monday–Thursday.** No-school days are in `CLASS_NO_SCHOOL` in `shared/assignments.js`
  (including Nov 2–3, Thanksgiving Nov 25–27, Wed Dec 2, winter break Dec 21–Jan 1, Jan 11, Jan 18).
- **Combined days (Fynn chose "keep test dates, combine days" over the other version):**
  - U.S. History Unit 3 = 5 days: Day 1 = Allies to Enemies + Fear at Home; Day 2 Korea; Day 3 = Fear in the 1950s + Thirteen Days (slides "DAY 3" and "DAY 3, PART 2"; Fynn 11-22: dashboard title and goals match the slides); Day 4 Vietnam; Day 5 Review + test (Thu 12/3)
  - Government Unit 3 (Judicial) = 3 days: Day 1 What is the judicial branch; Day 2 Judicial review; Day 3 review Blooket + test (Thu 12/3). **All Blookets go on summative days** (Fynn, 11-03)
  - Sociology Unit 3 = 7 days: Day 5 = Groups change how we act + Us vs. them; Day 6 review; Day 7 test (Thu 12/10)
  - World History Unit 2 = 9 days: Day 1 = Cold War + Containment; Day 2 = Control + Mao's China; Day 7 = Cambodia + Apartheid; Day 9 test (Thu 12/10)
  - **Every class is done Mon 1/4 (Fynn, 12-04: "only teach what needs taught via the standards").**
  - U.S. History Unit 6 = 1 day (Mon 1/4): quick teach (only the must-include slides; the rest hidden, not deleted) + the
    Modern America Museum project (`us-history/u6-d1-museum/`), which IS the unit test. Kids who need more time finish by Wed 1/6.
  - Government Unit 6 = 1 day (Mon 1/4). **Changed by Fynn 12-04 ("Jan 4, replace the test"):** quick teach + "Who Do I Call?" as the
    warm-up + the Break the Balance poster project (`civics/gov-u6-d1-break-the-balance/`), which IS the unit test (like USH's museum).
    The Form A/B tests stay as backups only. Kids who need more time finish by Wed 1/6.
  - Sociology Unit 4 = 5 days, nothing cut: Day 2 = Titanic (`sociology/u4-d2-layers/`; **changed by Fynn 12-15: "take out the hunger games thing"** — its topics moved into the Titanic page's "Your Ticket" part; the Hunger Games page is kept, unlinked), Day 3 = Katrina only
    (`sociology/u4-d4-i-survived-katrina/`; **changed by Fynn 12-07: "just katrina"** — the Katrina + Four Stories page
    `sociology/u4-d3-institutions-conflict/` is kept, unlinked). **Fynn 12-16: Katrina reading got a "Who Got Hit Hardest" ending** — 5 real-history html pages (race, age, gender, school, population; Commons photos hotlinked via Special:FilePath), parts 6–8 with 5 new checks, writing moved to part 8 (intersectionality) — **then removed by Fynn 12-16 ("remove the short answer"): no writing at all, part 8 is check-only**; 19 pages, 14 checks, ~30 min; same in easy.html; Day 3 deck slides st44k_b + act_u4d4 updated to match (Pear Deck removed from st44k_b). Day 4 Run, Day 5 test (Mon 1/4).
    **Changed by Fynn 12-07 ("Replace the test"):** Day 5 is the Gap Report project (`sociology/u4-d5-gap-report/`), which IS the unit test.
    Form A/B stay as backups only; the review Blooket is unlinked. Kids who need more time finish by Wed 1/6.
  - World History Unit 3 = 5 days, nothing cut: Day 1 trade comics; Day 2 = Rules + Pushing Back (`world-history/u3-d2-rules-pushback/`);
    Day 3 = 9/11 (`world-history/u3-d5-i-survived-911/`); Day 4 = the effects after 9/11, Safety or Freedom (`world-history/u3-d6-reluctant-reading/`);
    Day 5 test (Mon 1/4). **Changed by Fynn 12-15: "take out pop culture and make day 3 9/11 and day 4 the effects afterward."**
    Playlist Passport and the 9/11 + Safety bundle (`world-history/u3-d4-terror-freedom/`) are kept, unlinked; the deck's Pop Culture
    slides are hidden (not deleted) and old "DAY 4" / "DAY 4, PART 2" relabeled DAY 3 / DAY 4. WH.40 was taken out of the Expo too.
    **Changed by Fynn 12-07 ("Replace the test"):** Day 5 is the Connected World Expo project (`world-history/u3-d5-world-expo/`), which IS the
    unit test. Form A/B stay as backups only; the review Blooket is unlinked. Kids who need more time finish by Wed 1/6.
- The six slide decks for those units are labeled to match ("DAY 1, PART 2", "Day 1 Exit Ticket (Part 2)", etc.).
- Where this lives: `CLASS_CALENDAR`, `CLASS_TODAY`, `CLASS_NO_SCHOOL` and activity `day:` numbers in `shared/assignments.js`;
  deck day `plan`s in `teacher-submissions/presentations.js`; day goals in `shared/targets.js`.

## Always: Test T. can skip everything (Fynn decided 2026-11-03)

Every student page (existing and anything new) must let the test student **"Test T."** skip through everything,
so Fynn can see all the content without playing it. Real students stay locked exactly as before.
- `shared/turnin.js` draws the 🧪 bar (Back · Skip · Answer it · Jump · Fill writing · Unlock all) when
  `window.classIsTestT()` is true (device set with `?teacher-test`, or the name "Test T.").
- Every game/reader must register a hook so Back/Skip/Jump/Answer work — see the comment block
  "TEST T. SKIP MODE" at the bottom of `shared/turnin.js`, and copy the pattern at the bottom of
  `us-history/u6-d1-superpower/game.js`. `shared/unit-game.js`, `shared/flip-reader.js` and
  `sociology/reading-reader.js` already do it.
- Behind `classIsTestT()` only: skip reading timers, wrong-answer locks, writing rules (length, keywords, blanks),
  and "finish everything first" gates. The shared writing check already passes Test T.
- Before delivering a new page, check it as Test T.: every screen reachable from the Jump list, no errors.

## Working with other chats

Fynn often has more than one chat working on this site at the same time. Before changing anything shared
(`shared/assignments.js`, `shared/turnin.js`, `index.html`, `teacher-submissions/`), pull first, read the latest
commits, and don't undo another chat's work unless Fynn says to.

## Locked: no grades and no student lookups on the student site (Fynn decided 2026-11-02)

Students see their grades in **PowerSchool**, not here. Fynn chose "no grades, no PINs."
- The student home page and activities never show levels, scores, first-try scores, or paper grades. A turned-in
  activity shows "✓ Turned in" and the teacher's feedback tip.
- **Students can always redo and reassess (Fynn, 2026-11-29; replaces the 11-05 "never redo formatives" rule).**
  Every turned-in online activity on the student home page has a "↻ Redo" button, and the feedback card has
  "↻ Redo it". Both open the activity with `?redo=1`, which clears that page's saved work on the Chromebook and
  starts it fresh (`shared/turnin.js`, "Redo any activity"). Every try saves to the Sheet; the teacher dashboard
  counts each student's **best** try (`bestTry()` in `teacher-submissions/index.html`; ties go to the newest).
  Unit tests: students can retake any part (standard), anytime, no prep required; Form B is the retake form and
  the best score counts. Still no grades or scores on the student site.
- Teacher Tools never sends grades, scores or answers to the public site, and never sends class lists (students type
  their name). **Changed by Fynn 2026-11-03 ("look up by name only"):** `my_work` returns, for the name a student
  types, only which activities that student turned in and which ones the teacher marked M (missing) or EX, so the
  student's to-do matches the teacher dashboard on any Chromebook. Fynn knows a kid could type a classmate's name and
  see that to-do list. Feedback cards are still reached only with the private receipt kept on the student's Chromebook.
- Never write a student's name, language status, background, or accommodations into any file here. This site is public.
- Grades, paper grades and EX stay on the teacher dashboard, behind the teacher code.

**One-time exception (Fynn, 2026-12-04: "i know it breaks the rule but just this time it works"):** the project-is-the-test pages on
`shared/exhibit-project.js` (`us-history/u6-d1-museum/`, `civics/gov-u6-d1-break-the-balance/`, and, added 12-07 as "the same kind of project",
`world-history/u3-d5-world-expo/`, `sociology/u4-d5-gap-report/`) show the student their level
(per standard + overall, from first-try accuracy: 90%+ = 3, 70–89% = 2, under 70% = 1) after they turn in. No other page does.
Those pages also scale effort: each wrong guess locks longer (3/6/10 s) and a miss adds that topic's backup question.

## Work in progress shows on the teacher dashboard (Fynn decided 2026-12-01)

Fynn chose "in the grade boxes" + "count it if they leave".
- `shared/turnin.js` → `window.classProgress` sends a short "working" update (answered, first-try right, total, writing so far)
  to the saver's `working` action while a student works. Pages using `classFirstTry` report by themselves; other games call
  `classProgress.step(itemId, rightOnFirstTry)` and `classProgress.total(n)` (already wired into flip-reader, reading-reader,
  icivics engine, bell-ringers/bell.js). Writing boxes (3+ words) count by themselves. Test T. never sends.
- `shared/google-saver/Code.gs` keeps ONE row per student + activity + part on the "Working" tab (updated in place);
  a turn-in deletes that student's rows for the activity. Rows older than 120 days are tidied away.
- Teacher dashboard: today = yellow dashed "4 of 9 · now" box (refreshes every 30 s); an earlier day = partial grade
  (first-try right ÷ whole activity) with a dashed outline, counted in "Unit so far" and Standards. His M / EX / own grade always wins.
- New games: if they don't use `classFirstTry`, call `classProgress.step()` on each correct answer so they show a count.

## Always: one site per day (Fynn decided 2026-12-01)

Students felt asked for too much when a day had separate assignments. **If a lesson day has two (or more)
assignments, not counting the bell ringer, combine them into ONE site with ONE turn-in.** Exit tickets count
as an assignment and go inside the day's site too.
- Use `shared/day-bundle.js` (how-to at the top of that file; examples: `civics/gov-u3-d2-judicial-review/`,
  `civics/gov-u4-d1-legislative/`). Parts go in strict order with a "Part 1 → Part 2" bar; earlier parts say
  "Finish Part 1 ▶" and the last part sends one turn-in with every part's answers (`shared/turnin.js`,
  "ONE SITE, MANY PARTS").
- Keep the FIRST part's activity id for the combined day (point its `path` at the new page) and comment out the
  other entries in `shared/assignments.js` as "combined into …; page kept, unlinked".
- iCivics/outside games: an `outside` step (open the game, 2 quick questions that open after a few minutes of play).
- Live class games Fynn hosts (floot.app games): a `live` step with a Join button, no questions, skippable.
- Past days that already had grades use `keepIds: true` (Fynn chose "keep both columns", 2026-12-01): each part
  turns in under its own id, the kept entry's `path` points at the combined page, and the other entries get
  `hideLink: true, inBundle: "<kept id>"` (still graded on the teacher dashboard; students only see them alone when
  marked M). Done for Soc U1 D2/D4, Gov U1 D5/D6/D9, U2 D5, U3 D1. Skipped on purpose: reference handouts
  (My Country example, Cinderella Man material) and the optional Pew quiz.
