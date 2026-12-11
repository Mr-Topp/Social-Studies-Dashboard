// Day 8 config for sociology/next/shared/vs-day.js. Built 2026-12-10 (Fynn: "make the rest for this unit").
window.DAY = {
 "day": 8,
 "slug": "u1-d8-ethics-board",
 "std": "SS.9-12.Soc.3",
 "pageTitle": "The Ethics Board",
 "title": "Next Sociology · Unit 1 · Day 8 · The Ethics Board (Three Identical Strangers, Part 3)",
 "kicker": "Three Identical Strangers · Part 3",
 "icon": "⚖️",
 "hook": "The study is over. Now you're the ethics board. What rules did it break?",
 "open": [
  10,
  20
 ],
 "roundsName": "Rules vs. Your Life",
 "showTag": "🎬 The triplet study",
 "showShort": "Triplet study",
 "watchLine": "Watch the rest of <b>Three Identical Strangers</b> with the class.",
 "missed": "Ask your teacher which part of <b>Three Identical Strangers</b> (Netflix) you missed. Watch it with your teacher's help, then come back here.",
 "hotQ": "Should the study's records be opened now, instead of waiting until 2066?",
 "sides": {
  "open": {
   "t": "Open them now",
   "d": "The brothers deserve to know."
  },
  "sealed": {
   "t": "Keep them sealed until 2066",
   "d": "Other people in the study want privacy."
  }
 },
 "vocab": {
  "ethics": "<b>Research ethics</b> = the rules researchers follow to protect the people they study.",
  "consent": "<b>Informed consent</b> = agreeing to be in a study after being told the truth about it.",
  "harm": "<b>Do no harm</b> = researchers must not hurt the people they study.",
  "privacy": "<b>Confidentiality</b> = keeping people's names and private information secret."
 },
 "wordHelp": [
  "ethics",
  "consent",
  "harm",
  "privacy"
 ],
 "roundQ": "Does it follow the research rules, or break one?",
 "proofQ": "Prove it: which words show <b>it</b>?",
 "stuckTip": "Did the people get told the truth and agree? Were they kept safe? Was their private info kept secret?",
 "labels": {
  "ok": {
   "t": "Follows the rules",
   "small": "permission, no harm, private info kept safe",
   "it": "following the rules",
   "proof": "shows the people are protected."
  },
  "broke": {
   "t": "Breaks a rule",
   "small": "no permission, harm, or private info shared",
   "it": "breaking a research rule",
   "proof": "shows a research rule was broken."
  }
 },
 "rounds": [
  {
   "id": "routine",
   "theme": "🗣️ Telling the truth",
   "icon": "📋",
   "k": "broke",
   "cap": "The parents were told it was a routine study of adopted children. Nobody told them the boys were triplets.",
   "clue": [
    "Nobody told them",
    "The parents",
    "a routine study of adopted children"
   ],
   "life": {
    "icon": "📝",
    "t": "Before a class survey, the teacher explains what it's for and asks if you want to take part.",
    "k": "ok",
    "clue": [
     "asks if you want to take part",
     "the teacher",
     "survey"
    ]
   }
  },
  {
   "id": "sealed",
   "theme": "🔒 Private records",
   "icon": "🔒",
   "k": "broke",
   "cap": "The study's records are sealed at Yale until 2066, so the brothers can't see most of their own files.",
   "clue": [
    "can't see most of their own files",
    "The study's records are sealed at Yale",
    "2066"
   ],
   "life": {
    "icon": "🙈",
    "t": "A school survey about dating keeps your name off your answers.",
    "k": "ok",
    "clue": [
     "keeps your name off",
     "about dating",
     "your answers"
    ]
   }
  },
  {
   "id": "labrats",
   "theme": "💔 Getting hurt",
   "icon": "🐀",
   "k": "broke",
   "cap": "After they found out about the study, the brothers said they felt like lab rats.",
   "clue": [
    "felt like lab rats",
    "the study",
    "the brothers"
   ],
   "life": {
    "icon": "🛑",
    "t": "A study about stress at work lets you stop any time you want.",
    "k": "ok",
    "clue": [
     "lets you stop any time",
     "A study about stress at work",
     "you want"
    ]
   }
  },
  {
   "id": "split",
   "theme": "👶 Splitting families",
   "icon": "👶",
   "k": "broke",
   "cap": "The babies were placed with three families who were never told why.",
   "clue": [
    "were never told why",
    "The babies were placed",
    "three families"
   ],
   "life": {
    "icon": "📹",
    "t": "A coach secretly records players in the locker room to study how they talk.",
    "k": "broke",
    "clue": [
     "secretly records players",
     "A coach",
     "in the locker room to study"
    ]
   }
  },
  {
   "id": "others",
   "theme": "👥 Not knowing",
   "icon": "👥",
   "k": "broke",
   "cap": "The study may have included 5 to 21 sets of twins and triplets, and they didn't know they were in it.",
   "clue": [
    "didn't know they were in it",
    "may have included 5 to 21 sets",
    "twins and triplets"
   ],
   "life": {
    "icon": "✍️",
    "t": "Your school asks parents to sign a form before students join a research study.",
    "k": "ok",
    "clue": [
     "asks parents to sign a form",
     "Your school",
     "before students join a research study"
    ]
   }
  },
  {
   "id": "film",
   "theme": "🎥 Telling their story",
   "icon": "🎥",
   "k": "ok",
   "cap": "Years later, the brothers agreed to tell their story on camera for the documentary.",
   "clue": [
    "agreed to tell their story",
    "Years later",
    "on camera for the documentary"
   ],
   "life": {
    "icon": "📱",
    "t": "A YouTuber with a big channel films strangers at the mall and posts it without asking them.",
    "k": "broke",
    "clue": [
     "posts it without asking them",
     "A YouTuber",
     "at the mall"
    ]
   }
  }
 ],
 "write": {
  "prompt": "You're the ethics board. Which rule did the triplet study break the worst? Why?",
  "choiceQ": "The worst rule they broke:",
  "choices": {
   "consent": {
    "t": "Informed consent",
    "starter": "The worst rule they broke was informed consent because ___."
   },
   "harm": {
    "t": "Do no harm",
    "starter": "The worst rule they broke was do no harm because ___."
   },
   "privacy": {
    "t": "Confidentiality",
    "starter": "The worst rule they broke was confidentiality because ___."
   }
  },
  "examples": [
   {
    "h": "Examples (other cases)",
    "items": [
     "The worst rule the app broke was confidentiality because it shared people's messages without asking.",
     "The worst rule the coach broke was informed consent because the players never agreed to be recorded."
    ]
   }
  ],
  "minWords": 12,
  "shortMsg": "Finish the starter. Name the rule, then say why.",
  "need": [
   {
    "word": "because",
    "after": 4,
    "msg": "After \"because,\" say what the study did to break that rule."
   }
  ]
 },
 "key": "socnext-u1-d8-ethics-board-v1",
 "id": "socnext-u1-d8-ethics-board",
 "standard": "SS.9-12.Soc.3"
};
