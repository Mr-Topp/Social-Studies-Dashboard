// iCivics "Second Branch: The Executive" (HS) — activity pages online: A. Presidential Lingo, B. Balancing Act, C. Constitutional Comprehension,
// D. Executive Action, E. Dictators Denied, F. Help Wanted!
const ART2 = "<p>“He shall from time to time give to the Congress Information of the State of the Union, and recommend to their Consideration such Measures as he shall judge necessary and expedient [practical]; he may, on extraordinary Occasions, convene [call together] both Houses, or either of them, and in Case of Disagreement between them, with Respect to the Time of Adjournment [ending], he may adjourn them to such Time as he shall think proper; he shall receive Ambassadors and other public Ministers; he shall take Care that the Laws be faithfully executed [carried out], and shall Commission [appoint] all the Officers of the United States.”</p>";
const AVALON = "After ruling for 20 years, South Avalon’s leader, Hans Mondo, declares war on the neighboring country of North Avalon. He orders the military to invade and destroy everything in its path. Lawmakers are furious that he didn’t tell them about his military plans. Mondo adjourns the entire legislative branch. He makes a law that removes the rights of all North Avalonians living in the war zone. Then he makes a law that requires all South Avalonians who are 16 or older to serve in the military. And he orders any critics of the government to be arrested. Mondo then creates a treaty with several foreign nations to get more powerful weapons in return for any gold and other precious metals the military can confiscate from North Avalon.";
const COFFEE = `<table><tr><th>Job Title and Job Overview</th><td><b>Coffee Shop Manager.</b> Do you love the smell of coffee in the morning? Do you like working with a team and making people smile? Then this might be the job for you!</td></tr>
<tr><th>Responsibilities and Duties</th><td>A typical day might include: • Preparing coffee and donuts • Setting up cash registers • Managing 6–8 employees • Making work schedules • Communicating with vendors • Receiving supply shipments • Dealing with customer complaints</td></tr>
<tr><th>Limits</th><td>Challenges you’ll encounter: - Constant customer complaints - Supplies that don’t arrive - Equipment breaks down - Employees don’t show up</td></tr>
<tr><th>Special Skills / Qualifications</th><td>You’re good at: Writing specials on a chalkboard; Making every type of coffee known; Wearing an apron. You must have: 5 years of management experience; Patience and confidence; Experience working on a team</td></tr>
<tr><th>Job Details</th><td>Things you should know: This job is full-time. Salary determined by experience.</td></tr></table>`;
const DEPTS = ["Agriculture","Commerce","Defense","Education","Energy","Health and Human Services","Homeland Security","Housing and Urban Development","Interior","Justice","Labor","State","Transportation","Treasury","Veterans Affairs"].map(d=>({v:d,label:"Department of "+d}));
window.WS = {
  id: "gov-u5-d2-second-branch-online",
  title: "Day 2 · Second Branch: The Executive: Activity Pages (Online)",
  std: ["SS.9-12.Gov.7"],
  name: "Second Branch: The Executive",
  source: "iCivics, “Second Branch: The Executive” (© 2023 iCivics, Inc.)",
  hook: ["🦅 Powerful — But Not a King", "The president has huge powers, and the Constitution puts a leash on every one of them. Find the limits."],
  paper: "Use your printed reading pages if you need help (especially for Parts D and F).",
  minutes: 20,   // Fynn 12-15: all click questions now, about 20–25 min (was 40)
  parts: [
    { key:"A", name:"Presidential Lingo", plan:"Fill 8 blanks from the word box",
      dir:"<b>Presidential Lingo.</b> Complete each sentence using the words in the box.",
      navLabel:"Sentence", ic:"📝",
      q:{ type:"choice", ask:"Word box:", cols:4, unique:true, opts:["cabinet","religion","executive branch","commander in chief","veto","pardon","oath","executive departments"] },
      items:[
        {text:"1. The _______ serves to carry out the laws.", ans:"executive branch"},
        {text:"2. A president can issue a(n) _______, which forgives a crime entirely.", ans:"pardon"},
        {text:"3. The president must take a(n) _______ to promise to uphold and defend the Constitution.", ans:"oath"},
        {text:"4. Article VI, Section 3 of the Constitution says that someone’s _______ can’t be used as a factor to decide if a candidate is qualified to be president.", ans:"religion"},
        {text:"5. The heads of the 15 main departments make up the president’s _______.", ans:"cabinet"},
        {text:"6. The president is the _______ of the armed forces.", ans:"commander in chief"},
        {text:"7. If a president doesn’t agree with a law Congress passes, they can _______ it.", ans:"veto"},
        {text:"8. The _______ are assigned the task of putting laws into action.", ans:"executive departments"}
      ] },
    { key:"B", name:"Balancing Act", plan:"Match 5 powers to Congress’s checks",
      dir:"<b>Balancing Act.</b> Match the president’s powers with the limits that restrict them.",
      navLabel:"Power", ic:"⚖️",
      q:{ type:"choice", ask:"Congress’s Check:", cols:2, unique:true, opts:[
        {v:"A",ltr:"A.",label:"two-thirds of the Senate must approve"},
        {v:"B",ltr:"B.",label:"two-thirds of Congress can overrule"},
        {v:"C",ltr:"C.",label:"only Congress can declare war"},
        {v:"D",ltr:"D.",label:"Congress makes the laws"},
        {v:"E",ltr:"E.",label:"majority of Senators must approve"} ] },
      items:[
        {who:"President’s Power", text:"1. Commander in chief", style:"term", ans:"C"},
        {who:"President’s Power", text:"2. Appoint ambassadors and federal judges", style:"term", ans:"E"},
        {who:"President’s Power", text:"3. Veto bills passed by Congress", style:"term", ans:"B"},
        {who:"President’s Power", text:"4. Execute the laws", style:"term", ans:"D"},
        {who:"President’s Power", text:"5. Make treaties with foreign nations", style:"term", ans:"A"}
      ] },
    // Fynn 12-15 ("make all typing questions multiple choice or matching, just something not writing"): Parts C, E and F
    // were writing boxes; now every question is multiple choice or matching. Same questions iCivics asks.
    { key:"C", name:"Constitutional Comprehension", plan:"Read Article II, Section 3 (6 questions)",
      dir:"<b>Constitutional Comprehension.</b> Read Article II, Section 3 of the Constitution, which lists the president’s responsibilities. Then answer the questions.",
      navLabel:"Question", ic:"📜", q:{type:"choice", cols:1},
      source:{label:"📜 Article II, Section 3", title:"Article II, Section 3", html:ART2},
      items:[
        {text:"1. How often must the president tell Congress how the nation is doing (the “State of the Union”)?", who:"Use the 📜 Article II button to read the text.", ans:"time",
         qs:[{opts:[{v:"time",label:"“From time to time”"},{v:"term",label:"Only once, at the start of the term"},{v:"asked",label:"Only when Congress asks"},{v:"war",label:"Only during a war"}]}]},
        {text:"2. When can the president <b>call both Houses of Congress together</b> (convene them)?", who:"Use the 📜 Article II button to read the text.", ans:"extra",
         qs:[{opts:[{v:"extra",label:"On extraordinary (very unusual) occasions"},{v:"any",label:"Any time the president wants a law passed"},{v:"jan",label:"Only on the first day of each year"},{v:"never",label:"Never. Only Congress can do that"}]}]},
        {text:"3. When can the president <b>adjourn</b> (end the meeting of) Congress?", who:"Use the 📜 Article II button to read the text.", ans:"disagree",
         qs:[{opts:[{v:"disagree",label:"When the House and Senate disagree about when to end"},{v:"veto",label:"Any time the president vetoes a bill"},{v:"angry",label:"When Congress refuses to do what the president says"},{v:"any",label:"Whenever the president wants, for any reason"}]}]},
        {text:"4. Which one <b>IS</b> a job of the president listed in Article II, Section 3?", who:"Only one of these is in this section. Check the 📜 Article II text.", ans:"amb",
         qs:[{opts:[{v:"amb",label:"Receive ambassadors from other countries"},{v:"war",label:"Declare war"},{v:"tax",label:"Set taxes"},{v:"court",label:"Decide court cases"}]}]},
        {text:"5. Which one <b>IS</b> a job of the president listed in Article II, Section 3?", who:"Only one of these is in this section. Check the 📜 Article II text.", ans:"laws",
         qs:[{opts:[{v:"laws",label:"Make sure the laws are faithfully carried out"},{v:"write",label:"Write and pass new laws"},{v:"money",label:"Print the nation’s money"},{v:"judges",label:"Remove judges from office"}]}]},
        {text:"6. Which one <b>IS</b> a job of the president listed in Article II, Section 3?", who:"Only one of these is in this section. Check the 📜 Article II text.", ans:"rec",
         qs:[{opts:[{v:"rec",label:"Recommend ideas (measures) for Congress to think about"},{v:"budget",label:"Approve the budget without Congress"},{v:"elect",label:"Choose who runs for Congress"},{v:"amend",label:"Change the Constitution"}]}]}
      ] },
    { key:"D", name:"Executive Action", plan:"Which department handles it? (7)",
      dir:"<b>Executive Action.</b> Review the list of executive departments in the reading. Then read each issue or law and pick the department that will execute it.",
      navLabel:"Issue", ic:"🏢",
      q:{ type:"choice", ask:"Executive Department:", cols:3, compact:true, opts:DEPTS },
      items:[
        {text:"A law increases funding for more mental health services for former soldiers.", ans:"Veterans Affairs"},
        {text:"A war breaks out in Europe, and one of our allies requests financial and weapons assistance.", ans:"State"},
        {text:"A law is passed to increase solar energy production.", ans:"Energy"},
        {text:"A virus outbreak causes schools and businesses to close.", ans:"Health and Human Services"},
        {text:"Academic test scores in the United States are falling behind those in other nations.", ans:"Education"},
        {text:"Terrorist threats have increased at airports throughout the country.", ans:"Homeland Security"},
        {text:"A federal law requires abandoned shopping malls to be transformed into apartments for low-income residents.", ans:"Housing and Urban Development"}
      ] },
    { key:"E", name:"Dictators Denied", plan:"Match Hans Mondo’s moves to the rules that stop them (8)",
      dir:"<b>Dictators Denied.</b> Read the scenario. Hans Mondo did things a U.S. president can’t do. Match each one to the part of the Constitution that stops it. Then answer the two “why” questions.",
      navLabel:"Question", ic:"🚫",
      q:{ type:"choice", ask:"What stops a U.S. president?", cols:1, unique:true, opts:[
        {v:"A",ltr:"A.",label:"Only Congress can declare war"},
        {v:"B",ltr:"B.",label:"The president can only adjourn Congress when the House and Senate disagree about when to end"},
        {v:"C",ltr:"C.",label:"Only Congress makes the laws"},
        {v:"D",ltr:"D.",label:"The Bill of Rights protects the right to speak out against the government"},
        {v:"E",ltr:"E.",label:"Two-thirds of the Senate must approve a treaty"},
        {v:"F",ltr:"F.",label:"A president serves 4-year terms and can be elected only twice"},
        {v:"G",ltr:"G.",label:"A president must be at least 35 years old"} ] },
      source:{label:"📖 The scenario", title:"South Avalon", html:"<p>"+AVALON+"</p>"},
      items:[
        {who:"What Hans Mondo did", text:"1. Stays in power for 20 years", style:"term", ans:"F"},
        {who:"What Hans Mondo did", text:"2. Declares war on North Avalon by himself", style:"term", ans:"A"},
        {who:"What Hans Mondo did", text:"3. Sends the whole legislative branch home (adjourns it) because lawmakers are mad at him", style:"term", ans:"B"},
        {who:"What Hans Mondo did", text:"4. Makes laws by himself, like forcing everyone 16 and older into the military", style:"term", ans:"C"},
        {who:"What Hans Mondo did", text:"5. Orders anyone who criticizes the government to be arrested", style:"term", ans:"D"},
        {who:"What Hans Mondo did", text:"6. Makes a weapons treaty with other countries by himself", style:"term", ans:"E"},
        {text:"7. Why is it important that only Congress can declare war?", ans:"many",
         qs:[{ask:"", unique:false, opts:[
           {v:"many",label:"War costs lives and money, so the people’s representatives must agree. One person can’t drag the whole country into war."},
           {v:"fast",label:"So the country can go to war faster. A big group like Congress can act quicker than one president can."},
           {v:"army",label:"Because Congress has its own army. The president only controls the Navy and has to ask Congress for soldiers."},
           {v:"secret",label:"So the president never has to tell anyone about war plans. Congress handles the vote while the president stays quiet."} ]}]},
        {text:"8. Why is it important that a president can’t arrest people for criticizing the government?", ans:"speak",
         qs:[{ask:"", unique:false, opts:[
           {v:"speak",label:"People need to be free to point out a leader’s mistakes. If critics got arrested, no one could stop a leader who abuses power."},
           {v:"quiet",label:"So the government stays calm. Arguing with leaders in public just makes the country weaker and angrier."},
           {v:"jail",label:"Because the president isn’t in charge of police. Only state governors are allowed to have people arrested."},
           {v:"only",label:"Because only Congress is allowed to arrest people, so the president has to ask Congress to do it instead."} ]}]}
      ] },
    { key:"F", name:"Help Wanted!", plan:"Build a job ad for the president (6)",
      dir:"<b>Help Wanted!</b> Build a job advertisement for the president! Pick the right detail for each section of the ad, based on the reading. Review the example job advertisement first. Then pick the best finished ad.",
      navLabel:"Section", ic:"📰", q:{type:"choice", cols:1},
      source:{label:"☕ Example job ad", title:"Example: Coffee Shop Manager", html:COFFEE},
      items:[
        {text:"<b>Job Overview:</b> a short summary of the job.", short:"Job Overview", ans:"lead",
         qs:[{opts:[{v:"lead",label:"Lead the executive branch and carry out the nation’s laws"},{v:"write",label:"Write the nation’s laws and pass the budget"},{v:"court",label:"Decide whether laws follow the Constitution"},{v:"state",label:"Run one state’s government"}]}]},
        {text:"<b>Responsibilities and Duties (powers):</b> what will you do?", short:"Responsibilities and Duties", ans:"cmd",
         qs:[{opts:[{v:"cmd",label:"Command the armed forces, make treaties, veto bills, appoint judges"},{v:"war",label:"Declare war, set taxes, print money"},{v:"cases",label:"Decide court cases and throw out laws"},{v:"vote",label:"Vote on every bill in the Senate"}]}]},
        {text:"<b>Qualifications:</b> what are the requirements to have the job?", short:"Qualifications", ans:"35",
         qs:[{opts:[{v:"35",label:"Natural-born citizen, at least 35 years old, lived in the U.S. 14 years"},{v:"30",label:"Citizen, at least 30 years old, lived in the U.S. 9 years"},{v:"25",label:"Citizen, at least 25 years old, lived in the U.S. 7 years"},{v:"rel",label:"Natural-born citizen, at least 35, and must belong to a religion"}]}]},
        {text:"<b>Limits:</b> what can stop you?", short:"Limits", ans:"checks",
         qs:[{opts:[{v:"checks",label:"Congress can override your vetoes, the Senate must approve treaties and appointments, and only Congress declares war"},{v:"none",label:"Nothing can stop you. In an emergency, the president can do whatever is needed without asking anyone"},{v:"gov",label:"State governors can veto anything the president does, and the Supreme Court picks your cabinet"},{v:"ask",label:"You must get the Supreme Court’s OK before every decision, and Congress votes on every speech"}]}]},
        {text:"<b>Length of Term:</b> how long is the job?", short:"Length of Term", ans:"4",
         qs:[{opts:[{v:"4",label:"4 years, and you can be elected only twice"},{v:"6",label:"6 years, with no limit on terms"},{v:"2",label:"2 years, with no limit on terms"},{v:"life",label:"For life, like a federal judge"}]}]},
        {text:"<b>Presidential Job Advertisement:</b> which finished ad gets every detail right?", short:"Presidential Job Advertisement", ans:"good",
         qs:[{opts:[
           {v:"good",label:"WANTED: Leader of the executive branch. Carry out the laws and command the armed forces. Must be a natural-born citizen, 35 or older. Congress can override your vetoes. 4-year term."},
           {v:"laws",label:"WANTED: Leader of the executive branch. Write the nation’s laws and command the armed forces. Must be a natural-born citizen, 35 or older. 4-year term."},
           {v:"age",label:"WANTED: Leader of the executive branch. Carry out the laws and command the armed forces. Must be a citizen, 25 or older. Congress can override your vetoes. 4-year term."},
           {v:"king",label:"WANTED: Leader of the executive branch. Carry out the laws and command the armed forces. Must be a natural-born citizen, 35 or older. No limits on your power. Stay as long as you like."} ]}]}
      ] }
  ]
};
