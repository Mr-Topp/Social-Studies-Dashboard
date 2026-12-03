// READING SUPPORT version of the Sociology Case File (Fynn, 12-03). Same project, same steps, same quick checks and
// right answers, same pick-lists (the words students pick stay the same, so the infographic still prints every test word),
// same activity id and turn-in. Only the reading is easier: short sentences, everyday words (about a 2nd-3rd grade level).
// Opened automatically by index.html for students with reading support on (shared/reading-support.js).
window.CF = {
  key: "soc-u3-d6-case-file-easy-v1",
  assignmentId: "soc-u3-d6-case-file",
  title: "Sociology · Unit 3 · Day 6 · Sociology Case File",
  standard: "SS.9-12.Soc.4, SS.9-12.Soc.9, SS.9-12.Soc.10, SS.9-12.Soc.11",
  stdText: [
    ["SS.9-12.Soc.4", "Explain the sociological theories that are the basis of sociology."],
    ["SS.9-12.Soc.9", "Describe the process of socialization across the life course."],
    ["SS.9-12.Soc.10", "Explain the process of the social construction of the self."],
    ["SS.9-12.Soc.11", "Explain the social construction of groups and their impact on the life chances of individuals."]
  ],
  ideas: ["LeBron James", "Taylor Swift", "Bad Bunny", "Simone Biles", "MrBeast", "Malala Yousafzai", "Muhammad Ali", "Serena Williams", "Shohei Ohtani", "Steve Jobs", "Rihanna", "Lionel Messi"],

  sections: [
    { id: "raised", std: "SS.9-12.Soc.9", short: "Soc.9", icon: "🏠", name: "Raised By", sub: "Socialization",
      poster: "Who taught them how to act",
      checks: [
        { id: "c1", q: "Before {P} was famous, they copied how the pros talked, dressed, and practiced. Which idea is this?",
          choices: ["Anticipatory socialization", "Resocialization", "Primary socialization", "Hidden curriculum"], answer: 0,
          hint: "{P} was getting ready for a role they didn't have yet.", why: "Anticipatory socialization: practicing for a role before you get it." },
        { id: "c2", q: "Say {P} retires one day. They have to learn a new daily routine and make new friends. What does that show?",
          choices: ["Socialization keeps going your whole life", "Socialization ends when school ends", "New friends replace what family taught", "Older adults can't learn new rules"], answer: 0,
          hint: "Would {P} still be learning new ways to act?", why: "Socialization never stops. You keep learning how to act your whole life." }
      ],
      fields: [
        { id: "agent", type: "pick", label: "Who taught your person a lot about how to act?", options: ["Family", "School", "Peers", "Mass media", "Religion", "The workplace"] },
        { id: "fact", type: "text", label: "A real fact that shows it", ph: "Like: Her grandma was a singer who took her to shows.", min: 30 },
        { id: "write", type: "write", label: "How did they teach your person something?", stem: "___ taught ___ to ___. For example, ___.", mustTerm: "agent" },
        { id: "stage", type: "pick", label: "Find one more moment in their life. Which kind of learning is it?", options: ["Primary socialization", "Anticipatory socialization", "Resocialization"] },
        { id: "stageFact", type: "text", label: "What happened? (one real moment)", ph: "Like: He moved to a new country and had to learn a new language.", min: 30 },
        { id: "photo", type: "photo", label: "Optional: add a photo for this part (like them as a kid)" }
      ] },
    { id: "rule", std: "SS.9-12.Soc.4", short: "Soc.4", icon: "🚨", name: "Rule Breaker", sub: "Deviance theories",
      poster: "The rule or norm they broke",
      checks: [
        { id: "c3", q: "What if {P} stopped caring about success AND stopped working for it? They just gave up on everything. In Merton's strain theory, which one is that?",
          choices: ["Retreatism", "Innovation", "Conformity", "Rebellion"], answer: 0,
          hint: "{P} would be giving up on the goal AND the rules.", why: "Retreatism: giving up on the goal and the normal ways to reach it." },
        { id: "c4", q: "Say a reporter calls {P} \"a troublemaker.\" Fans start saying it too. Soon {P} starts acting like one. Which theory explains that?",
          choices: ["Labeling theory", "Strain theory", "Differential association", "Conformity"], answer: 0,
          hint: "What changed after people gave {P} a name?", why: "Labeling theory: once people call you bad, you may start to act that way." }
      ],
      fields: [
        { id: "fact", type: "text", label: "What rule did your person break?", help: "Deviance = breaking a rule. It can be a law, a sports rule, or just what people expect. It does not have to be a crime.", ph: "Like: She played a sport people said girls shouldn't play.", min: 30 },
        { id: "who", type: "pick", label: "Who said it was breaking the rules?", help: "Becker: a group's rules decide what counts as deviant.", options: ["The law or government", "Their sport, school, or job", "Fans, the media, or the public", "Their family or religion"] },
        { id: "theory", type: "pick", label: "Which theory explains WHY they broke it?", options: ["Strain theory", "Differential association", "Labeling theory"] },
        { id: "mode", type: "pick", label: "Strain theory: which one is it?", options: ["Innovation", "Ritualism", "Retreatism", "Rebellion"], showIf: ["theory", "Strain theory"] },
        { id: "write", type: "write", label: "Which theory explains why your person broke the rule?", stem: "___ explains ___'s rule-breaking best because ___.", mustTerm: "theory" },
        { id: "photo", type: "photo", label: "Optional: add a photo for this part" }
      ] },
    { id: "mirror", std: "SS.9-12.Soc.10", short: "Soc.10", icon: "🪞", name: "The Mirror", sub: "Building the self",
      poster: "How other people shaped who they are",
      checks: [
        { id: "c5", q: "Say {P} posts online and gets lots of mean comments. Then {P} thinks, \"Maybe I'm not that good.\" Which idea is this?",
          choices: ["Looking-glass self", "Generalized other", "The \"I\"", "Play stage"], answer: 0,
          hint: "{P} is judging themselves by what others seem to think.", why: "Looking-glass self: we see ourselves the way we think others see us." },
        { id: "c6", q: "Even with no cameras around, {P} still waits in line and follows the rules. This is the...",
          choices: ["Generalized other", "Looking-glass self", "Play stage", "The \"I\""], answer: 0,
          hint: "{P} follows the rules even when no one is watching.", why: "Generalized other (Mead): knowing what society expects of you." }
      ],
      fields: [
        { id: "fact", type: "text", label: "A real time when other people changed how your person saw themselves", help: "Think: a coach who doubted them, fans who cheered, a nickname, haters, or a teacher who believed in them.", ph: "Like: A coach cut him from the team, so he trained every morning.", min: 30 },
        { id: "idea", type: "pick", label: "Which idea fits best?", options: ["Looking-glass self", "Generalized other"] },
        { id: "write", type: "write", label: "How did other people shape how your person sees themselves?", stem: "Other people shaped ___'s self because ___. This shows the ___.", mustTerm: "idea" },
        { id: "photo", type: "photo", label: "Optional: add a photo for this part" }
      ] },
    { id: "crew", std: "SS.9-12.Soc.11", short: "Soc.11", icon: "👥", name: "The Crew", sub: "Groups: us vs. them",
      poster: "The groups that changed them",
      checks: [
        { id: "c7", q: "Note 1: Someone thinks all people from {P}'s hometown are lazy. Note 2: That person won't hire anyone from there. Which is right?",
          choices: ["Note 1 = prejudice; Note 2 = discrimination", "Note 1 = discrimination; Note 2 = prejudice", "Both notes are prejudice", "Both notes are discrimination"], answer: 0,
          hint: "One note is a thought. The other is an action.", why: "Prejudice is a thought about a group. Discrimination is treating people unfairly because of it." },
        { id: "c8", q: "{P} waits at an airport with 50 strangers. Nobody talks or knows each other. What kind of group is that?",
          choices: ["Aggregate", "Category", "Primary group", "Secondary group"], answer: 0,
          hint: "They're in the same place. But are they connected?", why: "Aggregate: people in the same place at the same time who don't talk to each other." },
        { id: "c9", q: "Everyone on {P}'s team thinks a plan is bad. But nobody speaks up because they want to look like they agree. The plan fails. What is this?",
          choices: ["Groupthink", "Looking-glass self", "Strain theory", "Resocialization"], answer: 0,
          hint: "The group cared more about agreeing than making a good choice.", why: "Groupthink: a group goes along to keep the peace and makes a worse choice." }
      ],
      fields: [
        { id: "primary", type: "text", label: "Primary group: a small, close group in their life", ph: "Like: his mom and two brothers", min: 4 },
        { id: "secondary", type: "text", label: "Secondary group: a bigger group made for a goal or job", ph: "Like: the Lakers, a record label, their school", min: 4 },
        { id: "ingroup", type: "text", label: "In-group: a group they see as \"us\"", ph: "Like: Team USA", min: 4 },
        { id: "outgroup", type: "text", label: "Out-group: a group they see as \"them\" (a rival)", ph: "Like: the Celtics", min: 4 },
        { id: "push", type: "pick", label: "How did a group change how people acted?", options: ["They favored their in-group over others", "They went along with the group (conformity)", "The group made a bad choice together (groupthink)", "A group opened or blocked chances in life"] },
        { id: "write", type: "write", label: "How did being in a group change how people acted?", stem: "Being in ___ changed how ___ acted because ___.", mustTerm: null },
        { id: "photo", type: "photo", label: "Optional: add a photo for this part (like them with their team)" }
      ] }
  ],

  // The 9 Part 5 test words + every other idea students can pick. Printed on the infographic.
  vocab: ["Deviance", "Socialization", "Agent of socialization", "Resocialization", "Looking-glass self", "Primary group", "Secondary group", "In-group", "Groupthink"],
  defs: {
    "Deviance": "Breaking a rule or norm. A group's rules decide what counts as deviant.",
    "Socialization": "Learning how to act in your society, from birth to old age.",
    "Agent of socialization": "A person or group that teaches you how to act: family, school, friends, media, religion, work.",
    "Resocialization": "Unlearning old ways and learning new ones, like when you join the military.",
    "Looking-glass self": "Cooley: we see ourselves the way we think others see us.",
    "Primary group": "Small, close, and lasts a long time, like family or best friends.",
    "Secondary group": "Bigger, made for a goal or job, and usually doesn't last as long.",
    "In-group": "A group you feel part of (\"us\"). We tend to like it more than the out-group (\"them\").",
    "Groupthink": "A group goes along to keep the peace and makes a worse choice.",
    "Family": "Usually the first and strongest teacher of how to act.",
    "School": "Teaches skills, plus hidden lessons like be on time.",
    "Peers": "People about your age. They matter more in the teen years.",
    "Mass media": "TV, music, social media, and news teach us what's normal.",
    "Religion": "Teaches values and gives people a community.",
    "The workplace": "A job teaches new rules, like deadlines and teamwork.",
    "Primary socialization": "The first lessons, learned as a little kid, mostly at home.",
    "Anticipatory socialization": "Practicing for a role before you have it.",
    "Strain theory": "Merton: people break rules when they can't reach their goals the normal way.",
    "Differential association": "Sutherland: people learn to break rules from the people around them.",
    "Labeling theory": "Once people call you bad, you may start acting that way.",
    "Innovation": "Keeps the goal. Breaks the rules to reach it.",
    "Ritualism": "Gives up on the goal but still follows the rules.",
    "Retreatism": "Gives up on the goal AND the rules.",
    "Rebellion": "Throws out the goals and rules, and tries to make new ones.",
    "Generalized other": "Mead: knowing what society expects, even when no one is watching.",
    "Conformity": "Going along with a group, like in Asch's line study."
  }
};
