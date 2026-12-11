// Day 6 config for sociology/next/shared/vs-day.js. Built 2026-12-10 (Fynn: "make the rest for this unit").
window.DAY = {
 "day": 6,
 "slug": "u1-d6-same-genes",
 "std": "SS.9-12.Soc.1",
 "pageTitle": "The Classic Experiments",
 "title": "Next Sociology · Unit 1 · Day 6 · The Classic Experiments (Hawthorne, Asch, Bobo Doll, Brown Eyes/Blue Eyes + the triplets)",
 "kicker": "The Classics · Part 1",
 "icon": "🧪",
 "hook": "Famous experiments changed one thing to see what would happen. Can you spot what they changed, and what they counted?",
 "open": [
  10,
  20
 ],
 "roundsName": "Classics vs. Your Life",
 "showTag": "📚 Classic study",
 "showShort": "Classic",
 "watchLine": "Watch today's clip of <b>Three Identical Strangers</b> with the class.",
 "missed": "Ask your teacher for today's clip of <b>Three Identical Strangers</b> (Netflix). Watch it with your teacher's help, then come back here.",
 "hotQ": "If everyone in class said the same wrong answer out loud, would you go along with them?",
 "sides": {
  "yes": {
   "t": "Yes, I'd go along",
   "d": "Nobody wants to be the odd one out."
  },
  "no": {
   "t": "No, I'd say the right answer",
   "d": "Wrong is wrong, even if everyone says it."
  }
 },
 "vocab": {
  "hyp": "<b>Hypothesis</b> = a guess that can be tested.",
  "iv": "<b>Independent variable</b> = the cause: the thing that is different or changed.",
  "dv": "<b>Dependent variable</b> = the effect: the thing that gets measured.",
  "nature": "<b>Nature</b> = what you're born with (your genes). <b>Nurture</b> = how you're raised."
 },
 "wordHelp": [
  "hyp",
  "iv",
  "dv"
 ],
 "roundQ": "Look at the part in quotes. Is it the independent variable or the dependent variable?",
 "proofQ": "Prove it: which words are the <b>other</b> variable?",
 "stuckTip": "Is the part in quotes the CAUSE (what's different) or the EFFECT (what gets measured)?",
 "labels": {
  "iv": {
   "t": "Independent variable",
   "small": "the cause: what's different",
   "it": "the independent variable",
   "proof": "is the dependent variable: the effect that gets measured."
  },
  "dv": {
   "t": "Dependent variable",
   "small": "the effect: what gets measured",
   "it": "the dependent variable",
   "proof": "is the independent variable: the cause that's different."
  }
 },
 "rounds": [
  {
   "id": "hawthorne",
   "theme": "🏭 Factory work",
   "icon": "🏭",
   "k": "iv",
   "cap": "Hawthorne Works, near Chicago, 1924: if the lights in the factory are brighter, then workers will build more parts.",
   "who": "Look at: \"the lights in the factory are brighter\"",
   "clue": [
    "build more parts",
    "Hawthorne Works, near Chicago, 1924",
    "in the factory"
   ],
   "life": {
    "icon": "🧾",
    "t": "If a fast-food shift has more workers, then customers will wait less at lunchtime.",
    "who": "Look at: \"customers will wait less\"",
    "k": "dv",
    "clue": [
     "has more workers",
     "a fast-food shift",
     "at lunchtime"
    ]
   }
  },
  {
   "id": "asch",
   "theme": "👥 Going along",
   "icon": "📏",
   "k": "dv",
   "cap": "Solomon Asch, 1951: if every actor in the room says the same wrong answer, then college students will give more wrong answers about which lines match.",
   "who": "Look at: \"give more wrong answers\"",
   "clue": [
    "the same wrong answer",
    "Solomon Asch, 1951",
    "about which lines match"
   ],
   "life": {
    "icon": "🎧",
    "t": "If all your friends say a new song is fire, then you will rate that song higher.",
    "who": "Look at: \"all your friends say a new song is fire\"",
    "k": "iv",
    "clue": [
     "rate that song higher",
     "If all your friends say",
     "a new song is fire"
    ]
   }
  },
  {
   "id": "bobo",
   "theme": "👀 Copying what you see",
   "icon": "🤡",
   "k": "iv",
   "cap": "Albert Bandura, 1961: if preschool kids watch an adult hit a blow-up clown doll, then they will hit the doll more when they play.",
   "who": "Look at: \"watch an adult hit a blow-up clown doll\"",
   "clue": [
    "hit the doll more",
    "Albert Bandura, 1961",
    "preschool kids"
   ],
   "life": {
    "icon": "🎮",
    "t": "If teens play video games before bed, then they will fall asleep later on school nights.",
    "who": "Look at: \"fall asleep later\"",
    "k": "dv",
    "clue": [
     "play video games",
     "later on school nights",
     "teens"
    ]
   }
  },
  {
   "id": "elliott",
   "theme": "🏷️ Labels",
   "icon": "👁️",
   "k": "dv",
   "cap": "Jane Elliott, Riceville, Iowa, 1968: if third graders are told their eye color makes them the bottom group, then they will do worse on their schoolwork that day.",
   "who": "Look at: \"do worse on their schoolwork\"",
   "clue": [
    "the bottom group",
    "Jane Elliott, Riceville, Iowa, 1968",
    "third graders"
   ],
   "life": {
    "icon": "🏀",
    "t": "If a coach calls one player the weak link, then that player will try less at practice.",
    "who": "Look at: \"calls one player the weak link\"",
    "k": "iv",
    "clue": [
     "try less at practice",
     "If a coach calls one player",
     "that player"
    ]
   }
  },
  {
   "id": "apart",
   "theme": "🏠 Growing up apart",
   "icon": "👥",
   "k": "iv",
   "cap": "The triplets: if identical brothers grow up in different families, then they will still act alike as teens.",
   "who": "Look at: \"grow up in different families\"",
   "clue": [
    "act alike",
    "The triplets",
    "identical brothers"
   ],
   "life": {
    "icon": "😴",
    "t": "If students at your school sleep 8 hours, then they will get higher test scores on Mondays.",
    "who": "Look at: \"get higher test scores\"",
    "k": "dv",
    "clue": [
     "sleep 8 hours",
     "students at your school",
     "on Mondays"
    ]
   }
  },
  {
   "id": "money",
   "theme": "💵 Money at home",
   "icon": "💵",
   "k": "dv",
   "cap": "The triplets: if one brother is raised in a richer family, then he will get better grades in high school.",
   "who": "Look at: \"get better grades\"",
   "clue": [
    "a richer family",
    "The triplets: if one brother",
    "in high school"
   ],
   "life": {
    "icon": "🍔",
    "t": "If teens in Cedar Rapids work more hours at their job, then their grades will drop by the end of the year.",
    "who": "Look at: \"work more hours at their job\"",
    "k": "iv",
    "clue": [
     "grades will drop",
     "teens in Cedar Rapids",
     "by the end of the year"
    ]
   }
  }
 ],
 "write": {
  "prompt": "Write your own hypothesis, about one of today's studies or your own life. Then name your IV and DV.",
  "starter": "If ___, then ___. My IV is ___ and my DV is ___.",
  "examples": [
   {
    "h": "Examples",
    "items": [
     "If teens work night shifts, then their grades will drop. My IV is working night shifts and my DV is their grades.",
     "If a family moves to a new town, then the kids will make fewer friends the first year. My IV is moving and my DV is how many friends they make."
    ]
   }
  ],
  "minWords": 14,
  "shortMsg": "Finish the whole starter: If ___, then ___, plus your IV and DV.",
  "need": [
   {
    "word": "if",
    "after": 2,
    "msg": "Start with \"If\" and say what's different (your IV)."
   },
   {
    "word": "then",
    "after": 2,
    "msg": "Add \"then\" and say what you'd measure (your DV)."
   },
   {
    "word": "iv",
    "after": 1,
    "msg": "Name your IV: \"My IV is ___.\""
   },
   {
    "word": "dv",
    "after": 1,
    "msg": "Name your DV: \"my DV is ___.\""
   }
  ]
 },
 "key": "socnext-u1-d6-same-genes-v1",
 "id": "socnext-u1-d6-same-genes",
 "standard": "SS.9-12.Soc.1"
};
