// MODERN AMERICA MUSEUM, harder version (Fynn 12-04: "the us one is too easy and simple"; he chose "Reasoning, not more work").
// Runs on shared/exhibit-project.js (same engine as Government's Break the Balance). Keeps the museum's premise, 10 exhibits,
// rooms, photos, and facts from places.js (loaded first; untouched). What changed:
//  - New questions: cause-and-effect, compare, "what does this show", and the other side, instead of look-ups.
//    Each exhibit also has a BACKUP question that only shows if a student misses one (effort time, not scored).
//  - The exhibit has to argue: "What happened, and why" + "Judge it" (a letter grade with evidence) + "The other side says".
//  - Gallery facts card only opens after a wrong try. Explain It is 3–4 sentences.
// The old engine (museum.js) is kept in this folder, unlinked.
(function () {
  const PL = window.MUSEUM_PLACES;
  const Q = {
    warnings: { q: [
      { std: "SS.9-12.US.52", kind: "Look back", t: "Why do historians call the 1993 and 1998 attacks “warning signs”?", o: ["They showed al-Qaeda was already trying to hit U.S. targets", "They were the start of the U.S. war in Iraq", "They led Congress to pass the Patriot Act right away", "They proved the Taliban had already left Afghanistan"], why: "Both attacks came years before 9/11 and pointed to the same enemy." },
      { std: "SS.9-12.US.52", kind: "What does it show?", t: "Clinton answered the embassy bombings with missiles, not an invasion. What does that show about U.S. policy before 9/11?", o: ["The U.S. used limited strikes, not full-scale war", "The U.S. had already decided to invade Afghanistan", "Congress refused to let the President use the military", "The U.S. ignored the bombings and did nothing"], why: "After 9/11, the response changed from missile strikes to two wars." } ],
      backup: { std: "SS.9-12.US.52", kind: "Connect it", t: "Why did Clinton aim the 1998 missiles at Afghanistan?", o: ["The Taliban let bin Laden and al-Qaeda hide there", "Iraq's army had its main bases in Afghanistan", "Afghanistan's government planned the 1993 bombing", "The embassies that were bombed were in Afghanistan"] } },
    sept11: { q: [
      { std: "SS.9-12.US.56", kind: "Compare", t: "The Flight 93 passengers and the 343 firefighters both showed civic virtue. What do their actions have in common?", o: ["They risked their own lives to protect other people", "They both followed direct orders from the President", "They both stopped the attacks before they began", "They both worked for the federal government that day"], why: "Civic virtue = putting the common good ahead of yourself." },
      { std: "SS.9-12.US.53", kind: "Why did he say it?", t: "After some Americans attacked Muslims and Sikhs, Bush said, “The face of terror is not the true faith of Islam.” Why?", o: ["To stop Americans from blaming a whole religion for the terrorists", "To announce that the U.S. would invade Iraq next", "To explain why the Twin Towers fell so quickly", "To ask Muslim countries to pay to rebuild New York"], why: "He was trying to stop hate crimes against innocent people." } ],
      backup: { std: "SS.9-12.US.53", kind: "Cause and effect", t: "Why did Flight 93 crash in a Pennsylvania field instead of reaching Washington, D.C.?", o: ["The passengers fought back and rushed the hijackers", "Air Force jets shot it down over Washington", "The pilots took back control and tried to land", "It ran out of fuel on the way to New York"] } },
    wars: { q: [
      { std: "SS.9-12.US.52", kind: "Compare", t: "Afghanistan and Iraq were both part of the War on Terror. Which reason fits Afghanistan but NOT Iraq?", o: ["Its rulers were protecting al-Qaeda's leaders", "Leaders said it had weapons of mass destruction", "Its dictator was named Saddam Hussein", "U.S. troops stayed there for less than a year"], why: "Afghanistan = the Taliban hiding al-Qaeda. Iraq = the weapons claim." },
      { std: "SS.9-12.US.52", kind: "What does it show?", t: "In 2021, U.S. troops left Afghanistan and the Taliban took over again. What does that suggest about the 20-year war?", o: ["Pushing a group from power didn't mean it was gone for good", "The war ended with the Taliban giving up for good", "The U.S. finally found the weapons it was looking for", "Iraq's army took over the fight in Afghanistan"], why: "The Taliban lost power in 2001 and won it back in 2021." } ],
      backup: { std: "SS.9-12.US.52", kind: "Cause and effect", t: "Why did many Americans start doubting the Iraq War?", o: ["The weapons used to justify it weren't found in large supplies", "Saddam Hussein stayed in power for the whole war", "Iraq was the country that hid bin Laden", "The war ended before it really started"] } },
    patriot: { q: [
      { std: "SS.9-12.US.55", kind: "Find the tradeoff", t: "Supporters and critics of the Patriot Act were really arguing about one tradeoff. What was it?", o: ["Safety from attacks vs. Americans' privacy", "Jobs for workers vs. the environment", "State power vs. city power", "Lower taxes vs. more military spending"], why: "More records collected = maybe safer, but less private." },
      { std: "SS.9-12.US.55", kind: "Apply it", t: "Bush said, “Either you are with us, or you are with the terrorists.” What would that mean for a country that let terrorists hide there?", o: ["The U.S. would treat that country as an enemy", "The U.S. would send it money to fight terror", "The U.N. would decide what happened to it", "Nothing would change unless it attacked first"], why: "Hiding terrorists = being on their side, in Bush's words." } ],
      backup: { std: "SS.9-12.US.55", kind: "Connect it", t: "Before 9/11, the FBI and CIA didn't share warnings. Which change was made to fix that?", o: ["Creating the Department of Homeland Security", "Passing the Americans with Disabilities Act", "Building new flood walls in New York", "Bailing out the biggest banks"] } },
    katrina: { q: [
      { std: "SS.9-12.US.53", kind: "Cause and effect", t: "Many New Orleans families had no car. How did that make Katrina deadlier?", o: ["They couldn't leave before the levees broke, so they got trapped", "They couldn't drive to vote for new FEMA leaders", "Their cars would have blocked the broken levees", "It made the hurricane's winds much stronger"], why: "Being poor with no car meant no way out." },
      { std: "SS.9-12.US.53", kind: "What does it show?", t: "FEMA's leader resigned after Katrina. What does that show about how people judged the response?", o: ["Many blamed the federal government for being too slow", "People thought FEMA built the levees too high", "FEMA was blamed for moving people out too early", "People blamed the city for opening the Superdome"], why: "Thousands waited days on rooftops for help." } ],
      backup: { std: "SS.9-12.US.53", kind: "Cause and effect", t: "About 80 percent of New Orleans flooded. What caused that?", o: ["The levees, or flood walls, broke", "The Mississippi River changed course", "FEMA opened the city's flood gates", "An earthquake cracked the city's streets"] } },
    flood: { q: [
      { std: "SS.9-12.US.53", kind: "Read the numbers", t: "The Cedar River hit 31 feet; the old record was 20. How does that help explain why Cedar Rapids is still building flood walls?", o: ["The city learned floods can be far worse than anyone planned for", "The flood walls were already finished before 2008", "Scientists expect the river to dry up soon", "The state ordered the old walls taken down"], why: "An 11-foot jump over the record changed what the city plans for." },
      { std: "SS.9-12.US.53", kind: "Compare", t: "Compare the 2008 Cedar Rapids flood to Hurricane Katrina. What is true about BOTH?", o: ["Local, state, and federal governments, including FEMA, had roles in the response", "Both were caused by a hurricane from the Gulf", "Both happened when the New Orleans levees broke", "Both were caused by risky home loans"], why: "In both, FEMA worked with the city and state." } ],
      backup: { std: "SS.9-12.US.53", kind: "Cause and effect", t: "Why did rebuilding Cedar Rapids take years, not weeks?", o: ["Water covered over 10 square miles, including downtown and 5,000+ homes", "FEMA refused to send any help to Iowa", "The river kept rising for five more years", "The city decided to move to Des Moines"] } },
    recession: { q: [
      { std: "SS.9-12.US.54", kind: "Fill the chain", t: "Risky home loans → ??? → millions lose jobs and homes. What's the missing middle step?", o: ["Home prices fell, people couldn't pay, and big banks lost huge amounts", "A hurricane destroyed millions of homes at once", "Congress banned all home loans for a year", "A pandemic closed every bank in the country"], why: "When people couldn't pay, the banks holding the loans crashed." },
      { std: "SS.9-12.US.54", kind: "Connect it", t: "In 2010, Dodd-Frank set new rules for banks. Which problem was it trying to stop from happening again?", o: ["Banks making huge, risky loans people couldn't repay", "Hurricanes flooding bank buildings", "Terrorists attacking the stock market", "States printing their own money"], why: "New rules were aimed at the cause: risky lending." } ],
      backup: { std: "SS.9-12.US.54", kind: "See both sides", t: "Why did critics say the 2008 bailout was unfair?", o: ["It rescued banks that took big risks and added to the debt", "It was too small to help a single bank", "It paid for the war in Afghanistan", "It gave every family a new house"] } },
    covid: { q: [
      { std: "SS.9-12.US.53", kind: "Why?", t: "During COVID-19, Iowa and other states made different rules. Why could they do that?", o: ["The 10th Amendment leaves many powers to the states", "The President ordered each state to pick its own", "The Supreme Court shut down during the pandemic", "Congress was closed, so states took over"], why: "Powers not given to the nation stay with the states." },
      { std: "SS.9-12.US.53", kind: "Find the tradeoff", t: "One person says COVID closings saved lives. Another says they hurt jobs and school. What are they really disagreeing about?", o: ["How to balance public health against jobs, school, and freedom", "Whether COVID-19 was a real disease at all", "Who should be the leader of FEMA", "Whether to rebuild the Twin Towers"], why: "Both sides want good things; they rank them differently." } ],
      backup: { std: "SS.9-12.US.53", kind: "Sort it", t: "Which COVID-19 response came from the federal government?", o: ["Sending relief checks and helping speed up vaccines", "Building flood walls in every state", "Passing the Americans with Disabilities Act", "Moving the U.S. capital out of Washington"] } },
    ada: { q: [
      { std: "SS.9-12.US.51", kind: "Why did they do it?", t: "Why did activists crawl up the Capitol steps instead of just writing letters?", o: ["To make Congress and the public SEE the barriers they faced", "Because the Capitol building had no doors that day", "Because the President asked them to do it", "To protest the war in Iraq at the same time"], why: "A protest people can see is hard to ignore." },
      { std: "SS.9-12.US.51", kind: "What does it show?", t: "The 1977 sit-in and the 1990 Capitol Crawl both led to change. What does that show about social movements?", o: ["Public protest can push the government to act on a law", "Protests only work when the President joins them", "Courts, not protests, wrote and passed the ADA", "Movements usually get their law the same week"], why: "The sit-in got Section 504 enforced; the Crawl helped pass the ADA." } ],
      backup: { std: "SS.9-12.US.56", kind: "Connect it", t: "How did Iowa's Senator Tom Harkin help people with disabilities?", o: ["He led the ADA bill in Congress", "He led the 1977 sit-in in San Francisco", "He signed the ADA as President", "He ruled on the ADA as a judge"] } },
    marriage: { q: [
      { std: "SS.9-12.US.51", kind: "What does it show?", t: "Iowa allowed same-sex marriage 6 years before Obergefell. What does that show about states?", o: ["A state court can expand rights before the national government does", "States must always wait for the Supreme Court first", "Obergefell overturned Iowa's 2009 ruling", "Only Congress is allowed to expand rights"], why: "Varnum (2009) came first; the nation followed in 2015." },
      { std: "SS.9-12.US.51", kind: "See both sides", t: "After Varnum, critics said voters, not judges, should decide. What would the other side argue?", o: ["Judges should protect rights even when a ruling is unpopular", "Voters should elect brand-new judges every year", "The governor should decide all marriage laws", "Only Congress is allowed to rule on marriage"], why: "That's the debate behind the 2010 retention vote." } ],
      backup: { std: "SS.9-12.US.51", kind: "Connect it", t: "What did the U.S. Supreme Court decide in Obergefell v. Hodges (2015)?", o: ["Every state must allow same-sex marriage", "Each state could decide for itself forever", "Only Iowa had to allow same-sex marriage", "Judges could no longer face retention votes"] } }
  };
  // What each writing box needs, shown under the box as "💡 Use this" (Fynn 12-04: give them the information to fill it out).
  const HELP = {
 "warnings": {
  "what": "1993: a truck bomb under the World Trade Center (6 died, over 1,000 hurt). 1998: al-Qaeda bombed U.S. embassies in Kenya and Tanzania (224 died). Why: bin Laden was angry that U.S. troops were based in Saudi Arabia.",
  "judge": "Grade the U.S. response: Clinton fired missiles at al-Qaeda camps in Afghanistan. But the Taliban kept protecting bin Laden, and al-Qaeda attacked again in 2001.",
  "other": "The other side: some would say a full war in 1998 would have cost many American lives, so missile strikes were the smarter, smaller choice."
 },
 "sept11": {
  "what": "Sept. 11, 2001: 19 al-Qaeda terrorists took over 4 planes. They hit the Twin Towers and the Pentagon; Flight 93 crashed in Pennsylvania. Nearly 3,000 people were killed.",
  "judge": "Grade how people responded: Flight 93 passengers fought back, and 343 firefighters died saving others. But some Americans attacked Muslims and Sikhs in hate crimes.",
  "other": "The other side: Bush said, “The face of terror is not the true faith of Islam,” pushing back on people who blamed a whole religion for the terrorists."
 },
 "wars": {
  "what": "Oct. 2001: the U.S. invaded Afghanistan because the Taliban protected al-Qaeda's leaders. 2003: the U.S. invaded Iraq; leaders said Saddam Hussein had weapons of mass destruction.",
  "judge": "Grade the wars: the Taliban and Saddam were removed. But no large supplies of weapons were found, and the Taliban took over Afghanistan again in 2021 after almost 20 years.",
  "other": "The other side: supporters said removing the Taliban and Saddam made the U.S. safer. Critics said the Iraq War was based on a wrong claim and cost too much."
 },
 "patriot": {
  "what": "Sept. 20, 2001: Bush told Congress every nation must pick a side. October 2001: the Patriot Act made it easier to collect phone and internet records. The TSA and Homeland Security were created.",
  "judge": "Grade the response: Homeland Security helped the FBI and CIA share warnings. But the Patriot Act also collected Americans' phone and internet records.",
  "other": "The other side: supporters said the Patriot Act helped stop attacks. Critics said it went too far into Americans' privacy and the 4th Amendment."
 },
 "katrina": {
  "what": "August 2005: Hurricane Katrina hit the Gulf Coast. New Orleans' levees (flood walls) broke, about 80% of the city flooded, and about 1,800 people died.",
  "judge": "Grade the response: thousands waited days on rooftops and at the Superdome, many had no car to leave, and FEMA's leader resigned after being blamed.",
  "other": "The other side: some said city and state leaders should have moved people out before the storm, so FEMA wasn't the only one to blame."
 },
 "flood": {
  "what": "June 2008: after weeks of heavy rain, the Cedar River rose to 31 feet (old record: 20). Water covered over 10 square miles of Cedar Rapids, including downtown and over 5,000 homes.",
  "judge": "Grade the response: the city, the state, and FEMA spent years rebuilding. Cedar Rapids is still building flood walls and gates for the next big flood.",
  "other": "The other side: some say rebuilding took too long. Others say no one could have planned for a flood 11 feet over the record."
 },
 "recession": {
  "what": "Banks gave risky home loans. When home prices fell in 2007–2008, people couldn't pay, big banks lost huge amounts, Lehman Brothers went broke, and millions lost jobs and homes.",
  "judge": "Grade the response: the 2008 bailout (TARP, $700 billion) rescued banks, Obama's 2009 stimulus spent money to create jobs, and Dodd-Frank (2010) set new rules for banks.",
  "other": "The other side: supporters said it stopped a second Great Depression. Critics said it rewarded risky banks and added to the debt; angry voters started the Tea Party."
 },
 "covid": {
  "what": "2020: COVID-19 became a pandemic. Schools and many businesses closed, and more than 1 million Americans died over the next few years.",
  "judge": "Grade the response: the federal government sent relief checks and helped speed up vaccines. States made different rules, because the 10th Amendment leaves many powers to them.",
  "other": "The other side: some said masks and closings saved lives. Others said closings hurt jobs, school, and freedom."
 },
 "ada": {
  "what": "People with disabilities were shut out of buildings, buses, and jobs. Activists held a 26-day sit-in in 1977 and the Capitol Crawl in March 1990. The ADA became law in July 1990.",
  "judge": "Grade the activists or Congress: Iowa's Senator Tom Harkin led the ADA, President George H.W. Bush signed it, and it banned discrimination at work and in public places.",
  "other": "The other side: some business owners worried about the cost of ramps, lifts, and other changes. Supporters said equal access is a civil right."
 },
 "marriage": {
  "what": "2009: the Iowa Supreme Court ruled 7–0 in Varnum v. Brien that same-sex couples could marry; Iowa was the third state. 2015: Obergefell v. Hodges made every state allow it.",
  "judge": "Grade the Iowa court or the voters: in 2010, Iowa voters removed three of the justices in a retention election.",
  "other": "The other side: critics said voters, not judges, should decide. Supporters said courts must protect rights even when a ruling is unpopular."
 }
};
  Object.keys(Q).forEach(k => { PL[k].q = Q[k].q; PL[k].backup = Q[k].backup; PL[k].help = HELP[k]; });

  const CUR = {
    warnings: { l: "split", c: "charcoal", f: "type", t: "The Attacks Before the Attack", ph: [0, 1], fx: {
      what: "In 1993 terrorists bombed the World Trade Center, and in 1998 al-Qaeda bombed two U.S. embassies. Bin Laden was angry about U.S. troops in Saudi Arabia.",
      judge: "I give the U.S. response a C. Clinton fired missiles at camps in Afghanistan, but the Taliban kept hiding bin Laden.",
      other: "Some say a bigger attack back then would have started a war too soon. But al-Qaeda struck again in 2001." } },
    sept11: { l: "split", c: "navy", f: "serif", t: "The Morning Everything Changed", ph: [0, 1], fx: {
      what: "On September 11, 2001, al-Qaeda terrorists took over four planes and killed nearly 3,000 people. Flight 93 passengers fought back.",
      judge: "I give the first responders an A. 343 firefighters died rushing into the towers to save others. That is civic virtue.",
      other: "Some Americans blamed all Muslims and Sikhs. But Bush said the face of terror is not the true faith of Islam." } },
    wars: { l: "split", c: "forest", f: "bold", t: "Twenty Years of War", ph: [0, 1], fx: {
      what: "After 9/11 the U.S. invaded Afghanistan because the Taliban hid al-Qaeda. In 2003 it invaded Iraq over weapons of mass destruction.",
      judge: "I give the Iraq War a D. The weapons were never found in large supplies, and Americans argued it wasn't worth it.",
      other: "Supporters say removing Saddam and the Taliban made the U.S. safer. But the Taliban took over again in 2021." } },
    patriot: { l: "split", c: "paper", f: "serif", t: "With Us or With the Terrorists", ph: [0, 1], fx: {
      what: "After 9/11, Bush told Congress every nation had to pick a side. Congress passed the Patriot Act to collect phone and internet records.",
      judge: "I give the Patriot Act a B-. Homeland Security helped the FBI and CIA share warnings, but records collection went far.",
      other: "Critics said it went too far into privacy and the 4th Amendment. Supporters said it helped stop attacks." } },
    katrina: { l: "hero", c: "navy", f: "bold", t: "Waiting on the Rooftops", ph: [0], fx: {
      what: "In 2005 Hurricane Katrina broke the levees and flooded about 80 percent of New Orleans. About 1,800 people died.",
      judge: "I give FEMA an F. Thousands waited days on rooftops and at the Superdome, and FEMA's leader resigned.",
      other: "Some say the city and state should have moved people out before the storm. But many poor families had no car to leave." } },
    flood: { l: "split", c: "forest", f: "serif", t: "When the Cedar River Took Downtown", ph: [0, 1], fx: {
      what: "In June 2008, after weeks of rain, the Cedar River rose to 31 feet and flooded over 5,000 Cedar Rapids homes.",
      judge: "I give the rebuild a B. The city, the state, and FEMA spent years rebuilding, and the flood walls still aren't done.",
      other: "Some say rebuilding took too long. But the river beat its record by 11 feet, so nobody had planned for it." } },
    recession: { l: "split", c: "oxblood", f: "type", t: "The Loans That Broke the Economy", ph: [0, 1], fx: {
      what: "Banks gave risky home loans. When home prices fell, people couldn't pay, banks lost huge amounts, and millions lost jobs.",
      judge: "I give the bailout a C+. Supporters say TARP stopped a second Great Depression, and Dodd-Frank added rules for banks.",
      other: "Critics said the bailout rewarded risky banks and added to the debt. Angry voters started the Tea Party." } },
    covid: { l: "split", c: "charcoal", f: "bold", t: "The Year Everything Closed", ph: [0, 1], fx: {
      what: "In 2020, COVID-19 became a pandemic. Schools and businesses closed, and more than 1 million Americans died.",
      judge: "I give the vaccine work a B+. The government sent relief checks and helped speed up vaccines.",
      other: "Some say closings hurt jobs, school, and freedom. Others say the rules saved lives." } },
    ada: { l: "split", c: "paper", f: "bold", t: "Crawling Up the Capitol Steps", ph: [0, 1], fx: {
      what: "People with disabilities were shut out of buildings, buses, and jobs. In 1990 activists crawled up the Capitol steps to push for the ADA.",
      judge: "I give the activists an A. Their protests worked: Bush signed the ADA in July 1990, led in Congress by Iowa's Tom Harkin.",
      other: "Some businesses said changing buildings cost too much. But the ADA banned discrimination at work and in public places." } },
    marriage: { l: "split", c: "navy", f: "serif", t: "Iowa Ruled First", ph: [0, 1], fx: {
      what: "In 2009 the Iowa Supreme Court ruled 7–0 in Varnum v. Brien that same-sex couples could marry. Iowa was the third state.",
      judge: "I give the Iowa court a B. It ruled first, but voters removed three justices in 2010.",
      other: "Critics said voters, not judges, should decide. In 2015, Obergefell made every state allow same-sex marriage." } }
  };

  window.EXHIBIT = {
    // KNOW IT cards (Fynn 12-04). From the Unit 6 slides + the Iowa standards (US.51–US.56).
    know: [
 {
  "std": "SS.9-12.US.51",
  "title": "Social movements",
  "ican": "explain how movements (and pushback against them) changed laws.",
  "points": [
   "A social movement is lots of people working together to change laws or society.",
   "Disability activists used a 26-day sit-in (1977) and the Capitol Crawl (1990) to push Congress to pass the ADA.",
   "Same-sex marriage: Iowa's Supreme Court ruled first (Varnum, 2009), then the whole country (Obergefell, 2015).",
   "A reactionary movement pushes back against a change, like Iowa voters removing three justices in 2010."
  ],
  "q": {
   "t": "Which is an example of a reactionary movement (pushing back against a change)?",
   "o": [
    "Iowa voters removing three justices after the Varnum ruling",
    "Activists crawling up the Capitol steps for the ADA",
    "Congress passing the Americans with Disabilities Act",
    "The Supreme Court deciding Obergefell v. Hodges"
   ],
   "why": "Reactionary = pushing back against a change."
  }
 },
 {
  "std": "SS.9-12.US.52",
  "title": "Foreign policy after the Cold War",
  "ican": "explain how terrorism changed U.S. foreign policy.",
  "points": [
   "1993: terrorists bombed the World Trade Center. 1998: al-Qaeda bombed U.S. embassies in Kenya and Tanzania.",
   "After 9/11, the U.S. began the War on Terror and invaded Afghanistan (2001), where the Taliban hid al-Qaeda.",
   "2003: the U.S. invaded Iraq over weapons of mass destruction. No large supplies were found.",
   "U.S. troops left Afghanistan in 2021, and the Taliban took over again."
  ],
  "q": {
   "t": "Put them in order. Which happened FIRST?",
   "o": [
    "The World Trade Center truck bomb",
    "The September 11 attacks",
    "The invasion of Afghanistan",
    "The invasion of Iraq"
   ],
   "why": "1993 came before 2001, 2001 (Afghanistan), and 2003."
  }
 },
 {
  "std": "SS.9-12.US.53",
  "title": "Government responses to crises at home",
  "ican": "judge how the government responded to big crises.",
  "points": [
   "9/11 (2001): the government created the TSA and the Department of Homeland Security.",
   "Hurricane Katrina (2005): FEMA was blamed for a slow response while thousands waited for help.",
   "2008 Cedar Rapids flood: the city, the state, and FEMA spent years rebuilding.",
   "COVID-19 (2020): relief checks and faster vaccines; states made different rules (10th Amendment)."
  ],
  "q": {
   "t": "Which federal agency helps after disasters like Katrina and the 2008 flood?",
   "o": [
    "FEMA",
    "The TSA",
    "The CIA",
    "The Supreme Court"
   ],
   "why": "FEMA = the Federal Emergency Management Agency."
  }
 },
 {
  "std": "SS.9-12.US.54",
  "title": "The economy and globalization",
  "ican": "explain what caused the Great Recession and how the government responded.",
  "points": [
   "Banks gave risky home loans. When home prices fell, people couldn't pay and big banks lost huge amounts.",
   "Millions lost jobs and homes: the worst downturn since the Great Depression.",
   "Government responses: the 2008 bailout (TARP), the 2009 stimulus, and Dodd-Frank (2010) rules for banks.",
   "Supporters said it stopped a second Depression. Critics said it rewarded risky banks and added to the debt."
  ],
  "q": {
   "t": "What was Dodd-Frank (2010) for?",
   "o": [
    "Setting new rules so banks wouldn't take such big risks",
    "Sending COVID relief checks to families",
    "Creating the Department of Homeland Security",
    "Rebuilding Cedar Rapids after the flood"
   ],
   "why": "It went after the cause: risky banking."
  }
 },
 {
  "std": "SS.9-12.US.55",
  "title": "Reading the sources",
  "ican": "analyze what primary sources from 2001 show about how Americans saw the world.",
  "points": [
   "Bush's address to Congress (Sept. 20, 2001): “Either you are with us, or you are with the terrorists.”",
   "In plain words: every country had to pick a side, and helping terrorists made you an enemy of the U.S.",
   "The Patriot Act (Oct. 2001) made it easier to collect phone and internet records.",
   "Supporters: it helped stop attacks. Critics: it went too far into privacy and the 4th Amendment."
  ],
  "q": {
   "t": "What did Bush's “with us or with the terrorists” line mean for other countries?",
   "o": [
    "Every country had to pick a side",
    "Every country had to send troops",
    "Every country had to hold elections",
    "Every country had to stop trading oil"
   ],
   "why": "Helping terrorists = being treated as an enemy."
  }
 },
 {
  "std": "SS.9-12.US.56",
  "title": "Civic virtue",
  "ican": "explain how Americans and Iowans showed civic virtue.",
  "points": [
   "Civic virtue means putting the common good ahead of yourself.",
   "Flight 93 passengers fought the hijackers, and the plane never reached Washington, D.C.",
   "343 New York firefighters died rushing into the Twin Towers to save others.",
   "Iowa's Senator Tom Harkin led the ADA in Congress to protect people with disabilities."
  ],
  "q": {
   "t": "Which is the best example of civic virtue?",
   "o": [
    "Firefighters rushing into the towers to save others",
    "A senator running for a second term",
    "A company making money from flood repairs",
    "A country picking a side in a war"
   ],
   "why": "They put others ahead of themselves."
  }
 }
],
    id: "ush-u6-d1-museum",
    title: "Day 1 · Modern America Museum (Project · Unit 6 Summative)",
    standard: "SS.9-12.US.51, SS.9-12.US.52, SS.9-12.US.53, SS.9-12.US.54, SS.9-12.US.55, SS.9-12.US.56",
    key: "ushmuseum2",
    games: ["ush-u6-museum2-a", "ush-u6-museum2-b", "ush-u6-museum2-c"],
    days: window.MUSEUM_DAYS,
    places: PL,
    links: window.MUSEUM_LINKS || {},
    curator: CUR,
    fields: [
      { k: "what", head: "What happened, and why", std: "your exhibit's standard", min: 14, hits: 2,
        hint: "Say what happened AND what caused it. Use facts from your packet.",
        starter: "In ____, ____ happened because ____. This led to ____.",
        ph: "In 2005, the levees broke because…",
        need: "use facts from your packet: what happened and what caused it." },
      { k: "judge", head: "Judge it", std: "your exhibit's standard", min: 14, hits: 2,
        hint: "Give a letter grade (A–F) to the government's response, or to the people who acted. Back it up with a fact.",
        starter: "I give ____ a ____ because ____.",
        ph: "I give FEMA a D because…",
        need: "back up your grade with a fact from your packet.",
        must: /\b[A-F][+-]?(?=\W|$)/, mustMsg: "give a letter grade, A to F." },
      { k: "other", head: "The other side says", std: "your exhibit's standard", min: 12, hits: 1,
        hint: "What would someone who disagrees with your grade say? Then answer them.",
        starter: "Some people say ____ because ____. But ____.",
        ph: "Some people say the response was fine because…",
        need: "connect the other side to your event (use a word or fact from your packet)." }
    ],
    text: {
      thing: "exhibit", things: "exhibits", Thing: "Exhibit", room: "Room",
      samples: ["sept11", "flood", "ada", "katrina"],
      startH2: "The museum opens today. You're the curator, and curators take a stand.",
      startP: "Today's slides covered America from 1993 to today. You build one exhibit that explains what happened, <b>grades how it was handled</b>, and answers the other side. Then you walk the museum and figure out what every other exhibit means. <b>This project is your Unit 6 test.</b>",
      three: [["1. Know it", "6 cards: what each standard says you need to know. One quick check each.", "10 min"],
              ["2. Choose + research", "Pick an event. Read 5 facts. Answer 2 \"why\" questions.", "8 min"],
              ["3. Build your exhibit", "Photos, layout, and 3 short boxes: what happened, your grade, the other side.", "17 min"],
              ["4. Walk the museum + explain", "9 more exhibits, 2 questions each. Then a 3–4 sentence answer.", "25 min"]],
      startBtn: "Open the museum", time: "About 60 minutes · finish by Wed 1/6",
      chooseH2: "Choose your exhibit",
      chooseP: "Which event do you want to teach the class about? You'll get its source packet to research it.",
      studioP: "Your exhibit has to <b>take a stand</b>: what happened and why, your grade for how it was handled, and what the other side would say. Classmates see a number, not your name, and they answer questions from it.",
      titleHint: "Make people stop and look. 3–10 words.",
      titlePh: "Like: A Morning That Started a War",
      hangBtn: "Hang it on the wall",
      wallOpen: "Now walk the museum. When you finish, check the Class gallery tab to see everyone's turned-in exhibits. Every exhibit you didn't build has 2 questions about what it means. Don't wait for classmates: every event already has a Curator's pick.",
      hallKick: "Modern America Museum · Main Hall", hallTitle: "The Gallery Wall",
      doneIcon: "🏛️", countsAs: "Unit 6 summative (project is the test)"
    },
    explain: [
      { id: "e1", std: "SS.9-12.US.52, SS.9-12.US.55", q: "Was the U.S. response to 9/11 mostly right or mostly wrong? Use two facts: Afghanistan, Iraq, Homeland Security, or the Patriot Act.",
        starter: "The response to 9/11 was mostly ____ because ____. One fact that shows this is ____. Another is ____.", four: "Go for a 4: also explain one effect it had on Americans or on another country." },
      { id: "e2", std: "SS.9-12.US.53", q: "Compare TWO crises: Hurricane Katrina, the 2008 Cedar Rapids flood, or COVID-19. Which one did the government handle better, and why?",
        starter: "The government handled ____ better than ____ because ____. For example, ____.", four: "Go for a 4: explain WHY the responses went differently (what caused one to go better)." },
      { id: "e3", std: "SS.9-12.US.56, SS.9-12.US.51", q: "Pick one: the Flight 93 passengers, the 9/11 firefighters, Senator Tom Harkin, or the disability activists. How did they show civic virtue, and what changed because of them?",
        starter: "____ showed civic virtue when they ____. Because of this, ____.", four: "Go for a 4: explain how their action changed a law, a rule, or the country." }
    ]
  };
})();
