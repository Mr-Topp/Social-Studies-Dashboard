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
      { std: "SS.9-12.US.52", kind: "Look back", t: "Why do historians call the 1993 and 1998 attacks “warning signs”?", o: ["They showed al-Qaeda was already attacking U.S. targets", "They were the opening attacks of the U.S. war in Iraq", "They led Congress to pass the Patriot Act right away", "They proved the Taliban had already been driven from Afghanistan"], why: "Both attacks came years before 9/11 and pointed to the same enemy." },
      { std: "SS.9-12.US.52", kind: "What does it show?", t: "Clinton answered the embassy bombings with missiles, not an invasion. What does that show about U.S. policy before 9/11?", o: ["The U.S. used limited strikes, not full-scale war", "The U.S. had already decided to invade Afghanistan", "Congress refused to let the President use the military", "The U.S. ignored the bombings and did nothing"], why: "After 9/11, the response changed from missile strikes to two wars." } ],
      backup: { std: "SS.9-12.US.52", kind: "Connect it", t: "Why did Clinton aim the 1998 missiles at Afghanistan?", o: ["The Taliban let bin Laden and al-Qaeda hide there", "Iraq's army had its main bases in Afghanistan", "Afghanistan's government planned the 1993 bombing", "The embassies that were bombed were in Afghanistan"] } },
    sept11: { q: [
      { std: "SS.9-12.US.56", kind: "Compare", t: "The Flight 93 passengers and the 343 firefighters both showed civic virtue. What do their actions have in common?", o: ["They risked their own lives to protect other people", "They both followed direct orders from the President", "They both stopped the attacks before they began", "They both worked for the federal government that day"], why: "Civic virtue = putting the common good ahead of yourself." },
      { std: "SS.9-12.US.53", kind: "Why did he say it?", t: "After some Americans attacked Muslims and Sikhs, Bush said, “The face of terror is not the true faith of Islam.” Why?", o: ["To stop Americans from blaming a whole religion for 9/11", "To announce that the U.S. would soon invade Iraq as well", "To explain to Americans why the Twin Towers fell so quickly", "To ask Muslim countries to pay for rebuilding New York City"], why: "He was trying to stop hate crimes against innocent people." } ],
      backup: { std: "SS.9-12.US.53", kind: "Cause and effect", t: "Why did Flight 93 crash in a Pennsylvania field instead of reaching Washington, D.C.?", o: ["The passengers fought back and rushed the hijackers", "Air Force jets shot it down before it reached the city", "The pilots took back control and tried to land in a field", "It ran out of fuel on its long way to New York City"] } },
    wars: { q: [
      { std: "SS.9-12.US.52", kind: "Compare", t: "Afghanistan and Iraq were both part of the War on Terror. Which reason fits Afghanistan but NOT Iraq?", o: ["Its rulers were protecting al-Qaeda's leaders", "Leaders said it had weapons of mass destruction", "Its dictator, Saddam Hussein, ruled the country", "U.S. troops stayed there for less than a year"], why: "Afghanistan = the Taliban hiding al-Qaeda. Iraq = the weapons claim." },
      { std: "SS.9-12.US.52", kind: "What does it show?", t: "In 2021, U.S. troops left Afghanistan and the Taliban took over again. What does that suggest about the 20-year war?", o: ["Pushing a group from power didn't mean it was gone for good", "The war ended when the Taliban surrendered and gave up for good", "The U.S. finally found the weapons it had been looking for", "Iraq's army took over the fight in Afghanistan after 2021"], why: "The Taliban lost power in 2001 and won it back in 2021." } ],
      backup: { std: "SS.9-12.US.52", kind: "Cause and effect", t: "Why did many Americans start doubting the Iraq War?", o: ["The claimed weapons of mass destruction weren't found", "Saddam Hussein stayed in power for the whole war", "Iraq turned out to be the country that hid bin Laden", "The war ended just a few weeks after it first started"] } },
    patriot: { q: [
      { std: "SS.9-12.US.55", kind: "Find the tradeoff", t: "Supporters and critics of the Patriot Act were really arguing about one tradeoff. What was it?", o: ["Safety from attacks vs. Americans' privacy", "Jobs for workers vs. protecting the environment", "State power vs. the power of city governments", "Lower taxes vs. more money for the military"], why: "More records collected = maybe safer, but less private." },
      { std: "SS.9-12.US.55", kind: "Apply it", t: "Bush said, “Either you are with us, or you are with the terrorists.” What would that mean for a country that let terrorists hide there?", o: ["The U.S. would treat that country as an enemy", "The U.S. would send it money to help fight terror", "The U.N. would decide what happened to it", "Nothing would change unless it attacked first"], why: "Hiding terrorists = being on their side, in Bush's words." } ],
      backup: { std: "SS.9-12.US.55", kind: "Connect it", t: "Before 9/11, the FBI and CIA didn't share warnings. Which change was made to fix that?", o: ["Creating the Department of Homeland Security", "Passing the Americans with Disabilities Act", "Building new flood walls around New York City", "Bailing out the biggest banks in New York City"] } },
    katrina: { q: [
      { std: "SS.9-12.US.53", kind: "Cause and effect", t: "Many New Orleans families had no car. How did that make Katrina deadlier?", o: ["They had no way to leave before the levees broke", "It meant they were the first people moved out of the city", "It made the hurricane's winds hit their homes much harder", "It meant they stayed dry while people with cars flooded"], why: "Being poor with no car meant no way out." },
      { std: "SS.9-12.US.53", kind: "What does it show?", t: "FEMA's leader resigned after Katrina. What does that show about how people judged the response?", o: ["Many blamed the federal government for being too slow", "People thought FEMA had built the city's levees too high", "People said FEMA moved families out of the city too early", "Most people blamed the city for opening up the Superdome"], why: "Thousands waited days on rooftops for help." } ],
      backup: { std: "SS.9-12.US.53", kind: "Cause and effect", t: "About 80 percent of New Orleans flooded. What caused that?", o: ["The levees, or flood walls, broke", "The Mississippi River changed course", "FEMA opened the city's flood gates", "An earthquake cracked the city's streets"] } },
    flood: { q: [
      { std: "SS.9-12.US.53", kind: "Read the numbers", t: "The Cedar River hit 31 feet; the old record was 20. How does that help explain why Cedar Rapids is still building flood walls?", o: ["The city learned floods can be far worse than it planned for", "The city's flood walls were already finished before 2008", "Scientists expect the Cedar River to dry up in a few years", "The state ordered the city's old flood walls to be taken down"], why: "An 11-foot jump over the record changed what the city plans for." },
      { std: "SS.9-12.US.53", kind: "Compare", t: "Compare the 2008 Cedar Rapids flood to Hurricane Katrina. What is true about BOTH?", o: ["In both, FEMA worked with the city and state governments", "Both were caused by a hurricane that came in from the Gulf", "In both, the flooding came from the New Orleans levees breaking", "Both were caused by banks giving out risky home loans"], why: "In both, FEMA worked with the city and state." } ],
      backup: { std: "SS.9-12.US.53", kind: "Cause and effect", t: "Why did rebuilding Cedar Rapids take years, not weeks?", o: ["The water covered over 10 square miles and 5,000+ homes", "FEMA refused to send any help to Iowa after the flood", "The Cedar River kept on rising for five more years", "The state made the city wait until the flood walls were done"] } },
    recession: { q: [
      { std: "SS.9-12.US.54", kind: "Fill the chain", t: "Risky home loans → ??? → millions lose jobs and homes. What's the missing middle step?", o: ["Prices fell, people couldn't pay, and banks lost huge amounts", "A huge hurricane destroyed millions of American homes at once", "Congress banned banks from giving any home loans for a year", "A pandemic closed every bank in the country for six months"], why: "When people couldn't pay, the banks holding the loans crashed." },
      { std: "SS.9-12.US.54", kind: "Connect it", t: "In 2010, Dodd-Frank set new rules for banks. Which problem was it trying to stop from happening again?", o: ["Banks making huge, risky loans people couldn't repay", "Hurricanes flooding bank buildings along the Gulf Coast", "Terrorists attacking the stock market in New York City", "States printing their own money instead of using dollars"], why: "New rules were aimed at the cause: risky lending." } ],
      backup: { std: "SS.9-12.US.54", kind: "See both sides", t: "Why did critics say the 2008 bailout was unfair?", o: ["It rescued risky banks and added to the national debt", "It was too small to rescue even a single bank in trouble", "It paid for the war in Afghanistan instead of for banks", "It gave every American family money to buy a new house"] } },
    covid: { q: [
      { std: "SS.9-12.US.53", kind: "Why?", t: "During COVID-19, Iowa and other states made different rules. Why could they do that?", o: ["The 10th Amendment leaves many powers to the states", "The President ordered each state to pick its own rules", "The Supreme Court shut down during the pandemic", "Congress was closed, so the states took over its job"], why: "Powers not given to the nation stay with the states." },
      { std: "SS.9-12.US.53", kind: "Find the tradeoff", t: "One person says COVID closings saved lives. Another says they hurt jobs and school. What are they really disagreeing about?", o: ["Balancing public health against jobs, school, and freedom", "Whether FEMA or the TSA should be put in charge of hospitals", "Whether banks should have to pay back the bailout money", "Whether to spend the money on rebuilding the Twin Towers"], why: "Both sides want good things; they rank them differently." } ],
      backup: { std: "SS.9-12.US.53", kind: "Sort it", t: "Which COVID-19 response came from the federal government?", o: ["Sending relief checks and helping speed up vaccines", "Building new flood walls along rivers in every state", "Ordering every state to close schools for two years", "Bailing out the biggest banks with $700 billion in TARP"] } },
    ada: { q: [
      { std: "SS.9-12.US.51", kind: "Why did they do it?", t: "Why did activists crawl up the Capitol steps instead of just writing letters?", o: ["To make Congress and everyone SEE the barriers they faced", "Because letters to Congress were against the law back then", "Because the President had asked them to come and do it", "To protest the war in Iraq while they were at the Capitol"], why: "A protest people can see is hard to ignore." },
      { std: "SS.9-12.US.51", kind: "What does it show?", t: "The 1977 sit-in and the 1990 Capitol Crawl both led to change. What does that show about social movements?", o: ["Public protest can push the government to act on a law", "Protests only work when the President joins in with them", "Courts, not protests, wrote the ADA and passed it into law", "Movements usually get the law they want the very same week"], why: "The sit-in got Section 504 enforced; the Crawl helped pass the ADA." } ],
      backup: { std: "SS.9-12.US.56", kind: "Connect it", t: "How did Iowa's Senator Tom Harkin help people with disabilities?", o: ["He led the ADA bill through Congress", "He led the 1977 sit-in in San Francisco", "He signed the ADA into law as President", "He ruled on the ADA as a federal judge"] } },
    marriage: { q: [
      { std: "SS.9-12.US.51", kind: "What does it show?", t: "Iowa allowed same-sex marriage 6 years before Obergefell. What does that show about states?", o: ["A state court can expand rights before the nation does", "States must always wait for the U.S. Supreme Court first", "The Obergefell case later overturned Iowa's 2009 ruling", "Only Congress is allowed to expand people's rights"], why: "Varnum (2009) came first; the nation followed in 2015." },
      { std: "SS.9-12.US.51", kind: "See both sides", t: "After Varnum, critics said voters, not judges, should decide. What would the other side argue?", o: ["Judges must protect rights even when it's unpopular", "Voters should elect brand-new judges every single year", "The governor alone should decide all marriage laws", "Only Congress should be allowed to rule on marriage"], why: "That's the debate behind the 2010 retention vote." } ],
      backup: { std: "SS.9-12.US.51", kind: "Connect it", t: "What did the U.S. Supreme Court decide in Obergefell v. Hodges (2015)?", o: ["Every state must allow same-sex marriage", "Each state could decide for itself forever", "Only Iowa had to allow same-sex marriage", "Judges could no longer face retention votes"] } }
  };
  // What each writing box needs, shown under the box as "💡 Use this" (Fynn 12-04: give them the information to fill it out).
  const HELP = {
 "warnings": {
  "what": {
   "know": [
    "Feb. 1993: truck bomb under the World Trade Center; 6 killed, over 1,000 hurt",
    "Aug. 1998: al-Qaeda bombed U.S. embassies in Kenya and Tanzania; 224 killed",
    "Leader: Osama bin Laden. Anger: U.S. troops based in Saudi Arabia",
    "The Taliban, who ruled Afghanistan, let al-Qaeda hide and train there"
   ],
   "ask": [
    "What was al-Qaeda angry about, and how did that lead to attacks?",
    "Why does it matter that both attacks came BEFORE 9/11?"
   ]
  },
  "judge": {
   "know": [
    "1998: Clinton fired cruise missiles at al-Qaeda camps in Afghanistan",
    "No invasion; limited strikes",
    "The Taliban kept protecting bin Laden",
    "Al-Qaeda attacked again on Sept. 11, 2001"
   ],
   "ask": [
    "Did the response stop al-Qaeda? What's your evidence?",
    "What grade fits a response that was careful but didn't work? Why?"
   ]
  },
  "other": {
   "know": [
    "A bigger war in 1998 could have cost many American lives",
    "Americans weren't focused on al-Qaeda yet",
    "Missile strikes avoided a long war",
    "Critics later asked whether the warning signs were taken seriously enough"
   ],
   "ask": [
    "What would someone who gives Clinton a high grade say?",
    "How would you answer them using what happened in 2001?"
   ]
  }
 },
 "sept11": {
  "what": {
   "know": [
    "Sept. 11, 2001: 19 al-Qaeda terrorists hijacked 4 planes",
    "2 hit the Twin Towers, 1 hit the Pentagon, Flight 93 crashed in Pennsylvania",
    "Nearly 3,000 killed, including 343 firefighters",
    "Flight 93 passengers fought back; it never reached Washington, D.C."
   ],
   "ask": [
    "What caused the attacks, going back to the 1990s?",
    "How did the day change how Americans felt about safety?"
   ]
  },
  "judge": {
   "know": [
    "Civic virtue = putting the common good ahead of yourself",
    "Firefighters ran INTO the towers; passengers rushed the hijackers",
    "Some Americans committed hate crimes against Muslims and Sikhs",
    "Bush: “The face of terror is not the true faith of Islam”"
   ],
   "ask": [
    "Which response deserves an A? Which deserves a failing grade? Why?",
    "How can the same day show the best and worst of people?"
   ]
  },
  "other": {
   "know": [
    "Some blamed a whole religion for 19 terrorists",
    "Bush and others pushed back against that blame",
    "Fear after an attack can lead to unfair treatment of innocent people",
    "Compare: Japanese Americans after Pearl Harbor (EO 9066)"
   ],
   "ask": [
    "Why do people sometimes blame a whole group after an attack?",
    "What would you say to someone who did?"
   ]
  }
 },
 "wars": {
  "what": {
   "know": [
    "Oct. 2001: U.S. invaded Afghanistan; the Taliban had protected al-Qaeda",
    "March 2003: U.S. invaded Iraq; leaders said Saddam Hussein had weapons of mass destruction",
    "Large supplies of those weapons were never found",
    "2021: U.S. troops left Afghanistan; the Taliban took over again"
   ],
   "ask": [
    "Were the two wars started for the same reason? Explain the difference.",
    "What changed between 2001 and 2021 in Afghanistan, and what didn't?"
   ]
  },
  "judge": {
   "know": [
    "The Taliban and Saddam were both removed from power",
    "The wars lasted years; thousands of U.S. troops and many more Afghans and Iraqis died",
    "The main reason for Iraq turned out to be wrong",
    "The Taliban came back after almost 20 years"
   ],
   "ask": [
    "Grade each war separately. Do they get the same grade? Why?",
    "What's the strongest fact for your grade?"
   ]
  },
  "other": {
   "know": [
    "Supporters: removing the Taliban and Saddam made the U.S. safer",
    "Critics: the Iraq War was based on a wrong claim and cost too much",
    "Some say leaving Afghanistan was right; others say the exit went badly",
    "Bin Laden was found and killed by U.S. forces in 2011"
   ],
   "ask": [
    "What would someone who disagrees with your grade point to?",
    "Which side do the 2021 events support more?"
   ]
  }
 },
 "patriot": {
  "what": {
   "know": [
    "Sept. 20, 2001: Bush told Congress every nation must choose: “with us, or with the terrorists”",
    "Oct. 2001: the Patriot Act made it easier to collect phone and internet records",
    "New: the Department of Homeland Security and the TSA (airport screening)",
    "Goal: agencies like the FBI and CIA share warnings"
   ],
   "ask": [
    "What problem were these changes trying to fix?",
    "What does “with us or with the terrorists” mean for other countries?"
   ]
  },
  "judge": {
   "know": [
    "Homeland Security helped agencies share warnings",
    "Air travel got tighter screening",
    "The government collected more of Americans' records",
    "4th Amendment = protection from unreasonable searches"
   ],
   "ask": [
    "Did the changes make Americans safer, and what did they cost?",
    "What grade fits a law that trades some privacy for safety? Why?"
   ]
  },
  "other": {
   "know": [
    "Supporters: the Patriot Act helped stop attacks",
    "Critics: it went too far into privacy and the 4th Amendment",
    "The debate = safety vs. freedom",
    "The same debate shows up today with cameras, phones, and data"
   ],
   "ask": [
    "How much privacy would you trade for more safety? Where's your line?",
    "How would you answer someone on the other side?"
   ]
  }
 },
 "katrina": {
  "what": {
   "know": [
    "Aug. 29, 2005: Hurricane Katrina hit the Gulf Coast",
    "New Orleans' levees (flood walls) broke; about 80% of the city flooded",
    "About 1,800 people died",
    "Many poor families had no car to leave before the storm"
   ],
   "ask": [
    "Was it the storm or the broken levees that did the most damage? Explain.",
    "Why were poor families hit hardest?"
   ]
  },
  "judge": {
   "know": [
    "Thousands waited days on rooftops and at the Superdome",
    "FEMA = the Federal Emergency Management Agency",
    "FEMA's leader resigned after being blamed",
    "Help eventually came from the National Guard, Coast Guard, and volunteers"
   ],
   "ask": [
    "What grade does FEMA get? What's your strongest evidence?",
    "Was the problem one agency, or the whole system?"
   ]
  },
  "other": {
   "know": [
    "Some blamed city and state leaders for not moving people out before the storm",
    "Others blamed the federal government for being slow",
    "The levees were built by the Army Corps of Engineers (federal)",
    "Many said race and poverty shaped who got help first"
   ],
   "ask": [
    "Who do YOU think deserves the most blame, and why?",
    "What would someone who blames local leaders say?"
   ]
  }
 },
 "flood": {
  "what": {
   "know": [
    "June 2008: weeks of heavy rain upstream",
    "The Cedar River hit 31 feet; the old record was 20",
    "Water covered over 10 square miles, about 14% of Cedar Rapids",
    "Over 5,000 homes flooded, plus downtown"
   ],
   "ask": [
    "Why does an 11-foot jump over the record matter so much?",
    "Which parts of Cedar Rapids were hit, and why does that matter to people here?"
   ]
  },
  "judge": {
   "know": [
    "The city, the state, and FEMA all helped rebuild",
    "Rebuilding took years",
    "Cedar Rapids is still building flood walls and gates",
    "FEMA helped again after the 2020 derecho"
   ],
   "ask": [
    "What grade fits a response that worked but took years?",
    "Compare it to Katrina: better, worse, or different? Why?"
   ]
  },
  "other": {
   "know": [
    "Some say rebuilding was too slow",
    "Others say no one could plan for a flood that far over the record",
    "Flood walls cost a lot of money and take years",
    "Some families moved away for good"
   ],
   "ask": [
    "Was slow rebuilding the government's fault? Explain.",
    "What would you say to a family that moved away?"
   ]
  }
 },
 "recession": {
  "what": {
   "know": [
    "Banks gave risky home loans to people who might not repay",
    "2007–2008: home prices fell; people couldn't pay",
    "Big banks lost huge amounts; Lehman Brothers went broke (Sept. 2008)",
    "Millions lost jobs and homes: the Great Recession"
   ],
   "ask": [
    "Explain the chain from a risky loan to someone losing their job.",
    "Why did a problem in banks spread to everyone?"
   ]
  },
  "judge": {
   "know": [
    "2008: bailout (TARP, $700 billion) rescued big banks",
    "2009: Obama's stimulus spent money to create jobs",
    "2010: Dodd-Frank set new rules for banks",
    "The economy recovered slowly over several years"
   ],
   "ask": [
    "Which response worked best? What's your evidence?",
    "Was it fair to rescue the banks that caused the problem?"
   ]
  },
  "other": {
   "know": [
    "Supporters: the bailout stopped a second Great Depression",
    "Critics: it rewarded risky banks and added to the debt",
    "Angry voters started the Tea Party movement",
    "Some homeowners felt the banks got more help than they did"
   ],
   "ask": [
    "Why would someone be angry about the bailout even if it worked?",
    "How would you answer them?"
   ]
  }
 },
 "covid": {
  "what": {
   "know": [
    "2020: COVID-19 became a pandemic",
    "Schools and many businesses closed",
    "More than 1 million Americans died over the next few years",
    "States made different rules (10th Amendment powers)"
   ],
   "ask": [
    "Why did states end up with different rules?",
    "How did COVID change school and work?"
   ]
  },
  "judge": {
   "know": [
    "Federal: relief checks to families, help to businesses",
    "Federal: helped speed up vaccines (2020)",
    "States: different rules on masks, closings, reopening",
    "Iowa never issued a full stay-at-home order"
   ],
   "ask": [
    "Which response deserves the best grade? The worst?",
    "Is it a strength or a weakness that states made different rules?"
   ]
  },
  "other": {
   "know": [
    "Some said closings and masks saved lives",
    "Others said closings hurt jobs, school, and freedom",
    "Kids fell behind in school during closings",
    "The debate = public health vs. jobs, school, and freedom"
   ],
   "ask": [
    "What would someone who disagrees with your grade say?",
    "Is there a fair way to balance safety and freedom in a pandemic?"
   ]
  }
 },
 "ada": {
  "what": {
   "know": [
    "People with disabilities were shut out of buildings, buses, and jobs",
    "1977: a 26-day sit-in in a federal building in San Francisco",
    "March 1990: the Capitol Crawl, activists crawling up the Capitol steps",
    "July 26, 1990: President George H.W. Bush signed the ADA"
   ],
   "ask": [
    "Why did activists choose protests people could SEE?",
    "What problem was the ADA trying to fix?"
   ]
  },
  "judge": {
   "know": [
    "Iowa's Senator Tom Harkin led the ADA in Congress",
    "The ADA bans discrimination at work and in public places",
    "Ramps, elevators, and accessible buses became required",
    "Civic virtue = working for the common good"
   ],
   "ask": [
    "Who deserves the most credit: activists, Harkin, or the President? Grade one.",
    "What changed in everyday life because of the ADA?"
   ]
  },
  "other": {
   "know": [
    "Some businesses worried about the cost of changes",
    "Supporters said equal access is a civil right",
    "Changes still aren't finished everywhere",
    "Compare: other civil rights laws (1964 Civil Rights Act)"
   ],
   "ask": [
    "Is cost a fair reason to delay equal access? Explain.",
    "How is this movement like other civil rights movements?"
   ]
  }
 },
 "marriage": {
  "what": {
   "know": [
    "2009: Iowa Supreme Court, Varnum v. Brien, 7–0: same-sex couples can marry",
    "Iowa was the third state",
    "2010: Iowa voters removed three of those justices in a retention vote",
    "2015: Obergefell v. Hodges made every state allow same-sex marriage"
   ],
   "ask": [
    "Why did Iowa matter in the national story?",
    "How did Iowa voters respond, and why?"
   ]
  },
  "judge": {
   "know": [
    "Courts protect rights under a constitution",
    "Iowa judges face yes/no retention votes",
    "Reactionary movement = pushing back against a change",
    "The U.S. Supreme Court settled it nationwide 6 years later"
   ],
   "ask": [
    "Grade the Iowa court OR the voters. What's your evidence?",
    "Should judges decide this, or voters? Why?"
   ]
  },
  "other": {
   "know": [
    "Critics: voters, not judges, should decide big questions",
    "Supporters: courts must protect rights even when unpopular",
    "Both sides care about who gets to decide",
    "The question of judges vs. voters comes up in many cases"
   ],
   "ask": [
    "What would someone who disagrees with your grade say?",
    "How would you answer them?"
   ]
  }
 }
};
  // More photos (Fynn 12-07: more picture options). Real Wikimedia Commons files.
  const MORE_PHOTOS = {
 "sept11": [
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/FEMA_-_3969_-_Photograph_by_Andrea_Booher_taken_on_09-19-2001_in_New_York.jpg?width=1280",
   "cap": "Rescue workers at Ground Zero, Sept. 19, 2001 (FEMA photo by Andrea Booher)"
  },
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Bush_Ground_Zero.jpg?width=1280",
   "cap": "President Bush speaks to rescue workers at Ground Zero, Sept. 2001"
  }
 ],
 "katrina": [
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Superdome_shelter.jpg?width=1280",
   "cap": "People sheltering in the Louisiana Superdome during Hurricane Katrina, 2005"
  },
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Hurricane_Katrina_survivors_in_Houston_Astrodome.jpg?width=1280",
   "cap": "Katrina survivors sheltering in the Houston Astrodome, 2005"
  }
 ],
 "wars": [
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/U.S._Army_soldiers_in_Baghdad%2C_Iraq%2C_in_April_2003.jpg?width=1280",
   "cap": "U.S. Army soldiers in Baghdad, Iraq, April 2003"
  },
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/SaddamStatue.jpg?width=1280",
   "cap": "A statue of Saddam Hussein pulled down in Baghdad, April 9, 2003"
  }
 ],
 "recession": [
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Lehman_Brothers-NYC-20080915.jpg?width=1280",
   "cap": "Lehman Brothers headquarters in New York the day it went broke, Sept. 15, 2008"
  }
 ],
 "covid": [
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Pfizer-BioNTech_COVID-19_vaccine_%282020%29_A.jpg?width=1280",
   "cap": "A vial of the Pfizer-BioNTech COVID-19 vaccine, 2020"
  }
 ],
 "marriage": [
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/SCOTUS_Marriage_Equality_2015_%28Obergefell_v._Hodges%29_-_26_June_2015.jpg?width=1280",
   "cap": "Crowds outside the Supreme Court the day of Obergefell v. Hodges, June 26, 2015"
  },
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Jim_Obergefell.jpg?width=1280",
   "cap": "Jim Obergefell, whose name is on the 2015 Supreme Court case"
  }
 ],
 "patriot": [
  {
   "src": "https://commons.wikimedia.org/wiki/Special:FilePath/Senate_in_session.jpg?width=1280",
   "cap": "The U.S. Senate, which passed the Patriot Act in October 2001"
  }
 ]
};
  Object.keys(MORE_PHOTOS).forEach(k => { PL[k].photos = PL[k].photos.concat(MORE_PHOTOS[k]); });
  Object.keys(Q).forEach(k => { PL[k].q = Q[k].q; PL[k].backup = Q[k].backup; PL[k].help = HELP[k]; });

  const CUR = {
    warnings: { fm: "news", mh: 0, l: "split", c: "charcoal", f: "type", t: "The Attacks Before the Attack", ph: [0, 1], fx: {
      what: "In 1993 terrorists bombed the World Trade Center, and in 1998 al-Qaeda bombed two U.S. embassies. Bin Laden was angry about U.S. troops in Saudi Arabia.",
      judge: "I give the U.S. response a C. Clinton fired missiles at camps in Afghanistan, but the Taliban kept hiding bin Laden.",
      other: "Some say a bigger attack back then would have started a war too soon. But al-Qaeda struck again in 2001." } },
    sept11: { fm: "classic", mh: 0, l: "split", c: "navy", f: "serif", t: "The Morning Everything Changed", ph: [0, 1], fx: {
      what: "On September 11, 2001, al-Qaeda terrorists took over four planes and killed nearly 3,000 people. Flight 93 passengers fought back.",
      judge: "I give the first responders an A. 343 firefighters died rushing into the towers to save others. That is civic virtue.",
      other: "Some Americans blamed all Muslims and Sikhs. But Bush said the face of terror is not the true faith of Islam." } },
    wars: { fm: "mag", mh: 0, l: "split", c: "forest", f: "bold", t: "Twenty Years of War", ph: [0, 1], fx: {
      what: "After 9/11 the U.S. invaded Afghanistan because the Taliban hid al-Qaeda. In 2003 it invaded Iraq over weapons of mass destruction.",
      judge: "I give the Iraq War a D. The weapons were never found in large supplies, and Americans argued it wasn't worth it.",
      other: "Supporters say removing Saddam and the Taliban made the U.S. safer. But the Taliban took over again in 2021." } },
    patriot: { fm: "insta", mh: 0, l: "split", c: "paper", f: "serif", t: "With Us or With the Terrorists", ph: [0, 1], fx: {
      what: "After 9/11, Bush told Congress every nation had to pick a side. Congress passed the Patriot Act to collect phone and internet records.",
      judge: "I give the Patriot Act a B-. Homeland Security helped the FBI and CIA share warnings, but records collection went far.",
      other: "Critics said it went too far into privacy and the 4th Amendment. Supporters said it helped stop attacks." } },
    katrina: { fm: "news", mh: 1, l: "hero", c: "navy", f: "bold", t: "Waiting on the Rooftops", ph: [0], fx: {
      what: "In 2005 Hurricane Katrina broke the levees and flooded about 80 percent of New Orleans. About 1,800 people died.",
      judge: "I give FEMA an F. Thousands waited days on rooftops and at the Superdome, and FEMA's leader resigned.",
      other: "Some say the city and state should have moved people out before the storm. But many poor families had no car to leave." } },
    flood: { fm: "movie", mh: 0, l: "split", c: "forest", f: "serif", t: "When the Cedar River Took Downtown", ph: [0, 1], fx: {
      what: "In June 2008, after weeks of rain, the Cedar River rose to 31 feet and flooded over 5,000 Cedar Rapids homes.",
      judge: "I give the rebuild a B. The city, the state, and FEMA spent years rebuilding, and the flood walls still aren't done.",
      other: "Some say rebuilding took too long. But the river beat its record by 11 feet, so nobody had planned for it." } },
    recession: { fm: "mag", mh: 1, l: "split", c: "oxblood", f: "type", t: "The Loans That Broke the Economy", ph: [0, 1], fx: {
      what: "Banks gave risky home loans. When home prices fell, people couldn't pay, banks lost huge amounts, and millions lost jobs.",
      judge: "I give the bailout a C+. Supporters say TARP stopped a second Great Depression, and Dodd-Frank added rules for banks.",
      other: "Critics said the bailout rewarded risky banks and added to the debt. Angry voters started the Tea Party." } },
    covid: { fm: "news", mh: 2, l: "split", c: "charcoal", f: "bold", t: "The Year Everything Closed", ph: [0, 1], fx: {
      what: "In 2020, COVID-19 became a pandemic. Schools and businesses closed, and more than 1 million Americans died.",
      judge: "I give the vaccine work a B+. The government sent relief checks and helped speed up vaccines.",
      other: "Some say closings hurt jobs, school, and freedom. Others say the rules saved lives." } },
    ada: { fm: "protest", mh: 0, l: "split", c: "paper", f: "bold", t: "Crawling Up the Capitol Steps", ph: [0, 1], fx: {
      what: "People with disabilities were shut out of buildings, buses, and jobs. In 1990 activists crawled up the Capitol steps to push for the ADA.",
      judge: "I give the activists an A. Their protests worked: Bush signed the ADA in July 1990, led in Congress by Iowa's Tom Harkin.",
      other: "Some businesses said changing buildings cost too much. But the ADA banned discrimination at work and in public places." } },
    marriage: { fm: "protest", mh: 1, l: "split", c: "navy", f: "serif", t: "First in the Midwest", ph: [0, 1], fx: {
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
    "Iowa voters removing three justices after Varnum",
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
    "The September 11 plane attacks",
    "The U.S. invasion of Afghanistan",
    "The U.S. war to remove Saddam Hussein"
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
    "TSA",
    "CIA",
    "NASA"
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
    "Setting new rules so banks wouldn't take big risks",
    "Sending COVID-19 relief checks out to American families",
    "Creating the Department of Homeland Security after 9/11",
    "Paying to rebuild Cedar Rapids after the 2008 flood"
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
    "A senator running to win a second term in Congress",
    "A company making big money off of fixing flood damage",
    "A country picking a side in the War on Terror"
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
    // Pick Your Format (Fynn 12-16: "fix the others" after the Gap Report pilot). Same boxes, checks, and grading.
    formats: true,
    formatEdition: "Unit 6 special issue",
    formatRelease: "in theaters January 4",
    formatTag: "#USHistory",
    formatBoxes: "what happened, your grade, the other side",
    formatSerious: ["warnings", "sept11", "wars", "katrina", "covid"],
    formatNames: {"mag": ["MODERN AMERICA", "THE DECADE", "NOW & THEN", "AMERICA TODAY"], "news": ["The Modern Record", "The Heartland Herald", "The American Desk", "The Daily Timeline"], "insta": ["@modern.america", "@history.now", "@since.2001", "@usa.timeline"], "movie": ["Heartland Pictures", "Timeline Films", "Modern Era Studios", "True Story Pictures"]},
    formatLabels: {
      mag: ["Cover story", "The report card", "The debate"], protest: ["What happened", "Our grade for it", "They say / we say"],
      insta: ["🧵 What happened", "📊 My grade", "💬 The other side"], movie: ["The story", "Final grade", "The twist"],
      news: ["The story", "Report card", "Opinion"]
    },
    formatHints: {
      mag: ["Cover line: what happened, and what caused it?", "Grade it like a magazine review: A–F, with one fact.", "The debate page: someone disagrees with your grade. Answer them."],
      protest: ["Tell the crowd what happened and what caused it.", "Signs grade leaders all the time (like \"FEMA: F\"). Put your A–F grade on the sign, with one fact why.", "Someone disagrees. Answer them like you're on the mic."],
      insta: ["Explain what happened like you're telling a friend.", "Rate it A–F and drop one fact as proof.", "Answer the comment that disagrees with your grade."],
      movie: ["Pitch the true story: what happened, and why?", "Final grade: A–F, with one fact why.", "The twist: what would someone who disagrees say? Answer them."],
      news: ["Write the first line of the news story: what happened and why.", "The report card: A–F, backed by one fact.", "Opinion column: answer the other side."]
    },
    formatTitlePh: {"mag": "Like: The Morning Everything Changed", "protest": "Like: Rebuild Cedar Rapids Now", "insta": "Like: The day the Cedar River won", "movie": "Like: Waiting on the Rooftops", "news": "Like: River Floods Downtown Cedar Rapids"},
    formatTags: {"warnings": "#WarningSigns #911", "sept11": "#NeverForget #Flight93", "wars": "#Afghanistan #Iraq", "patriot": "#PatriotAct #CivilLiberties", "katrina": "#Katrina #NewOrleans", "flood": "#CedarRapids #Flood2008", "recession": "#GreatRecession #HousingCrash", "covid": "#COVID19 #Pandemic", "ada": "#ADA #DisabilityRights", "marriage": "#IowaFirst #MarriageEquality"},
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
        must: /\b[B-F][+-]?(?![\w'])|\bA[+-]|\bA(?=\s*[.,!;:)]|$)|\b(an?|grade|gets?|give[sn]?|deserves?|of)\s+(it\s+|them\s+|an?\s+)*A\b/, mustMsg: "give a letter grade, A to F." },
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
              ["3. Build your exhibit", "Pick what you make (poster, magazine, sign, post, movie poster, or front page). Then 3 short boxes: what happened, your grade, the other side.", "17 min"],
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
