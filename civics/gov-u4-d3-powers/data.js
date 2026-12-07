// Gov Unit 4 Day 3 · Powers of Congress (Fynn, 12-07: "the combinations don't match the learning" → chose "Add a Powers part to Day 3").
// Built straight from the Day 3 slides (g4d3s02–g4d3s10 + the Lopez/Raich case slides), same words and facts.
// Part 1 of the Day 3 site (civics/gov-u4-d3-live-games/); the live games come after. The exit ticket is the slide's exit ticket.
const SORT = [{v:"x",label:"Expressed (listed in Article I)"},{v:"i",label:"Implied (from the elastic clause)"}];
const LOPEZ = `<p><b>United States v. Lopez (1995)</b></p>
<p>In 1992, a senior at a high school in San Antonio, Texas, brought a hidden handgun to school. He was charged under the Gun-Free School Zones Act of 1990, a federal law. Congress said it could pass that law using its power to <b>regulate commerce</b> (trade between states).</p>
<p><b>Ruling, 5–4:</b> The Court struck the law down. Chief Justice Rehnquist wrote that having a gun in a school zone is “in no sense an economic activity.” If Congress could call that commerce, it could control almost anything. Texas had its own law, so states could still act.</p>`;
const RAICH = `<p><b>Gonzales v. Raich (2005)</b></p>
<p>Two seriously ill women in California used marijuana their doctors recommended. California law allowed it, but a federal law, the Controlled Substances Act, banned it everywhere. Their plants were homegrown, never sold, and never left California.</p>
<p><b>Ruling, 6–3:</b> The Court sided with the federal government. Justice Stevens said small home crops, added together, affect the national market (like the homegrown wheat in Wickard v. Filburn, 1942), so Congress can reach them. Justice O'Connor disagreed: the plants were never sold, so states should decide.</p>`;
window.WS = {
  id: "gov-u4-d3-scenario-game",
  title: "Day 3 · Powers of Congress",
  std: ["SS.9-12.Gov.6"],
  name: "Powers of Congress",
  source: "Built from today's slides: Legislative Branch, Day 3",
  hook: ["💰 Who Controls the Money?", "Congress can tax, declare war, and stretch its powers. But its biggest weapon is money."],
  paper: "Use today's slides if you need help.",
  minutes: 20,
  parts: [
    { key:"A", name:"Listed or Stretched?", plan:"Expressed vs. implied powers",
      dir:"<b>Listed or Stretched?</b> Expressed powers are listed in Article I, Section 8. Implied powers come from the Necessary and Proper Clause, the “elastic clause.” Sort each power.",
      navLabel:"Power", ic:"📜",
      q:{type:"choice", opts:SORT},
      items:[
        {text:"Collect taxes", ic:"🧾", ans:"x"},
        {text:"Declare war", ic:"⚔️", ans:"x"},
        {text:"Create a national bank (the word “bank” isn't in the Constitution)", ic:"🏦", ans:"i"},
        {text:"Regulate commerce (make rules for trade between states)", ic:"🚚", ans:"x"},
        {text:"Coin money", ic:"🪙", ans:"x"},
        {text:"What does the Necessary and Proper Clause let Congress do?", ic:"🧷", style:"long", qs:[{type:"choice", ans:"n", opts:[
          {v:"n",label:"Make laws needed to carry out its listed powers"},
          {v:"a",label:"Add new amendments without the states"},
          {v:"v",label:"Veto laws the President signs"},
          {v:"c",label:"Overturn Supreme Court rulings"}]}], short:"What the elastic clause does"}
      ] },
    { key:"B", name:"You Be the Justice", plan:"How far can the commerce power stretch?",
      dir:"<b>You Be the Justice.</b> Both cases asked the same question: how far can Congress's power to regulate commerce stretch? Open the case file if you need it.",
      navLabel:"Case", ic:"⚖️",
      source:{label:"⚖️ Case files", title:"Two Commerce Power Cases", html:LOPEZ+"<hr>"+RAICH},
      items:[
        {who:"United States v. Lopez, 1995", text:"Why did the Court strike down the Gun-Free School Zones Act?", ic:"🏫", style:"long", qs:[{type:"choice", ans:"e", opts:[
          {v:"e",label:"Having a gun at school is not economic activity, so it isn't commerce"},
          {v:"g",label:"The Second Amendment protects guns at school"},
          {v:"p",label:"The President had vetoed the law"},
          {v:"t",label:"Texas asked the Court to cancel it"}]}], short:"Why Lopez won"},
        {who:"Gonzales v. Raich, 2005", text:"Why did the Court say Congress could ban homegrown marijuana?", ic:"🌿", style:"long", qs:[{type:"choice", ans:"m", opts:[
          {v:"m",label:"Small home crops, added together, affect the national market"},
          {v:"s",label:"California asked Congress to ban it"},
          {v:"w",label:"Congress declared war on drugs"},
          {v:"d",label:"Doctors are not allowed to recommend medicine"}]}], short:"Why the government won Raich"},
        {text:"Both cases were about the commerce power. Why did Congress lose in Lopez but win in Raich?", ic:"🤔", style:"long", qs:[{type:"write", full:true, starter:"Congress lost in Lopez because"}], short:"Lopez vs. Raich"}
      ] },
    { key:"C", name:"Money and Watchdog Powers", plan:"Purse, shutdowns, oversight, constituents, Iowa",
      dir:"<b>Money and Watchdog Powers.</b> Answer each question using today's lesson.",
      navLabel:"Question", ic:"💰",
      items:[
        {text:"What is an appropriation?", ic:"💵", style:"long", qs:[{type:"choice", ans:"a", opts:[
          {v:"a",label:"A law that allows federal money to be spent"},
          {v:"t",label:"A tax the President sets"},
          {v:"r",label:"A court ruling about money"},
          {v:"b",label:"A loan from another country"}]}], short:"Appropriation"},
        {text:"What causes a government shutdown?", ic:"🚧", style:"long", qs:[{type:"choice", ans:"s", opts:[
          {v:"s",label:"Congress doesn't pass spending laws in time"},
          {v:"v",label:"The Supreme Court strikes down a law"},
          {v:"e",label:"An election is held"},
          {v:"i",label:"The House impeaches the President"}]}], short:"Shutdown cause"},
        {text:"After the House impeaches an official, who holds the trial?", ic:"🔨", style:"long", qs:[{type:"choice", ans:"sen", opts:[
          {v:"sen",label:"The Senate"},
          {v:"sc",label:"The Supreme Court"},
          {v:"h",label:"The House"},
          {v:"p",label:"The President"}]}], short:"Impeachment trial"},
        {text:"What is casework?", ic:"📬", style:"long", qs:[{type:"choice", ans:"c", opts:[
          {v:"c",label:"Helping people back home fix problems with federal agencies"},
          {v:"j",label:"Deciding court cases"},
          {v:"w",label:"Writing the budget for the military"},
          {v:"r",label:"Running for re-election"}]}], short:"Casework"},
        {text:"What can Iowa's governor do that the President can't?", ic:"🌽", style:"long", qs:[{type:"choice", ans:"iv", opts:[
          {v:"iv",label:"Cross out one item in a spending bill and sign the rest (item veto)"},
          {v:"w",label:"Declare war"},
          {v:"c",label:"Coin money"},
          {v:"t",label:"Serve a life term"}]}], short:"Iowa item veto"}
      ] },
    { key:"D", name:"Exit Ticket", plan:"Why the power of the purse is so strong",
      dir:"<b>Exit Ticket.</b> Use evidence from today: appropriations, the 2025 shutdown, the 2026 Homeland Security shutdown, or Iowa's item veto.",
      navLabel:"Question", ic:"🎟️",
      items:[
        {text:"Why is the power of the purse one of Congress's strongest powers? Give one real example from today.", ic:"💰", style:"long",
         qs:[{type:"write", full:true, starter:"The power of the purse is strong because"}], short:"Exit ticket: power of the purse"}
      ] }
  ]
};
