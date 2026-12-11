// Day 7 config for sociology/next/shared/vs-day.js. Built 2026-12-10 (Fynn: "make the rest for this unit").
window.DAY = {
 "day": 7,
 "slug": "u1-d7-secret-study",
 "std": "SS.9-12.Soc.3",
 "pageTitle": "The Secret Study",
 "title": "Next Sociology · Unit 1 · Day 7 · The Secret Study (Three Identical Strangers, Part 2)",
 "kicker": "Three Identical Strangers · Part 2",
 "icon": "🔬",
 "hook": "Someone was watching the triplets their whole childhood. Who, and how?",
 "open": [
  10,
  20
 ],
 "roundsName": "Methods vs. Your Life",
 "showTag": "🎬 The triplet study",
 "showShort": "Triplet study",
 "watchLine": "Watch <b>Three Identical Strangers</b> (Part 2) with the class.",
 "missed": "Ask your teacher which part of <b>Three Identical Strangers</b> (Netflix) you missed. Watch it with your teacher's help, then come back here.",
 "hotQ": "Was secretly watching kids a good way to study them?",
 "sides": {
  "yes": {
   "t": "Yes, it was good science",
   "d": "They learned a lot by watching."
  },
  "no": {
   "t": "No, it was wrong",
   "d": "Kids shouldn't be studied in secret."
  }
 },
 "vocab": {
  "survey": "<b>Survey</b> = asking lots of people the same questions. <b>Interview</b> = asking one person questions face to face.",
  "exp": "<b>Experiment</b> = changing one thing on purpose to see what it causes.",
  "obs": "<b>Observation</b> = watching people and writing down what they do.",
  "content": "<b>Content analysis</b> = studying things people made, like videos, posts, or records."
 },
 "wordHelp": [
  "survey",
  "exp",
  "obs",
  "content"
 ],
 "roundQ": "Which research method is it?",
 "proofQ": "Prove it: which words show the <b>method</b>?",
 "stuckTip": "Are they asking questions, changing one thing on purpose, watching people, or studying things people made?",
 "labels": {
  "survey": {
   "t": "Survey or interview",
   "small": "asking people questions",
   "it": "a survey or interview",
   "proof": "shows people are being asked questions."
  },
  "exp": {
   "t": "Experiment",
   "small": "changing one thing on purpose",
   "it": "an experiment",
   "proof": "shows someone changed one thing on purpose to compare."
  },
  "obs": {
   "t": "Observation",
   "small": "watching what people do",
   "it": "observation",
   "proof": "shows someone is watching what people do."
  },
  "content": {
   "t": "Content analysis",
   "small": "studying things people made",
   "it": "content analysis",
   "proof": "shows someone is studying things people already made."
  }
 },
 "rounds": [
  {
   "id": "homevisit",
   "theme": "👀 Watching",
   "icon": "🎥",
   "k": "obs",
   "cap": "Researchers came to each boy's home and filmed him while he played.",
   "clue": [
    "filmed him",
    "Researchers",
    "each boy's home"
   ],
   "life": {
    "icon": "🛒",
    "t": "A student sits in the Hy-Vee parking lot for an hour and writes down how many people return their carts.",
    "k": "obs",
    "clue": [
     "writes down how many",
     "A student",
     "in the Hy-Vee parking lot"
    ]
   }
  },
  {
   "id": "interviews",
   "theme": "🎤 Asking questions",
   "icon": "🎤",
   "k": "survey",
   "cap": "Researchers interviewed the boys and their parents again and again as the boys grew up.",
   "clue": [
    "interviewed",
    "Researchers",
    "as the boys grew up"
   ],
   "life": {
    "icon": "📧",
    "t": "Your school emails every student the same 10 questions about how much they sleep.",
    "k": "survey",
    "clue": [
     "the same 10 questions",
     "Your school",
     "every student"
    ]
   }
  },
  {
   "id": "placed",
   "theme": "🔀 Changing one thing",
   "icon": "👶",
   "k": "exp",
   "cap": "Researchers placed each baby in a different kind of family on purpose: working class, middle class, and upper class.",
   "clue": [
    "a different kind of family on purpose",
    "each baby",
    "working class"
   ],
   "life": {
    "icon": "📵",
    "t": "A teacher takes phones away from one class for a month but not the other, then compares their grades.",
    "k": "exp",
    "clue": [
     "takes phones away",
     "A teacher",
     "compares their grades"
    ]
   }
  },
  {
   "id": "records",
   "theme": "📁 Old records",
   "icon": "📁",
   "k": "content",
   "cap": "Someday, researchers could study the films and notes the study left behind. They are sealed at Yale until 2066.",
   "clue": [
    "study the films",
    "Someday",
    "until 2066"
   ],
   "life": {
    "icon": "🎬",
    "t": "A student counts how many TikToks this week mention a new energy drink.",
    "k": "content",
    "clue": [
     "counts how many TikToks",
     "A student",
     "this week"
    ]
   }
  },
  {
   "id": "family",
   "theme": "👀 Watching families",
   "icon": "🏡",
   "k": "obs",
   "cap": "On home visits, researchers watched how each boy acted with his family and took notes.",
   "clue": [
    "watched how each boy acted",
    "On home visits, researchers",
    "with his family"
   ],
   "life": {
    "icon": "🍽️",
    "t": "A student stands in the lunchroom and writes down where each group sits.",
    "k": "obs",
    "clue": [
     "writes down where",
     "A student",
     "stands in the lunchroom"
    ]
   }
  },
  {
   "id": "news",
   "theme": "📰 Old news stories",
   "icon": "📰",
   "k": "content",
   "cap": "In 1980, newspapers and TV shows covered the triplets. A sociologist could study those old stories.",
   "clue": [
    "study those old stories",
    "In 1980",
    "newspapers and TV shows covered the triplets"
   ],
   "life": {
    "icon": "📚",
    "t": "A student reads 50 years of old yearbooks to see how school clubs changed.",
    "k": "content",
    "clue": [
     "old yearbooks",
     "A student",
     "how school clubs changed"
    ]
   }
  }
 ],
 "write": {
  "prompt": "Pick ONE method the researchers used on the triplets. Give one strength and one weakness.",
  "choiceQ": "Your method:",
  "choices": {
   "obs": {
    "t": "Observation",
    "starter": "One strength of observation is ___. One weakness is ___."
   },
   "survey": {
    "t": "Interviews",
    "starter": "One strength of interviews is ___. One weakness is ___."
   },
   "exp": {
    "t": "Experiment",
    "starter": "One strength of an experiment is ___. One weakness is ___."
   }
  },
  "examples": [
   {
    "h": "Examples (other studies)",
    "items": [
     "One strength of a survey is you can ask lots of people fast. One weakness is people might lie.",
     "One strength of content analysis is the posts are already there to study. One weakness is you can't ask anyone why they posted it."
    ]
   }
  ],
  "minWords": 14,
  "shortMsg": "Finish both parts: one strength and one weakness.",
  "need": [
   {
    "word": "strength",
    "after": 3,
    "msg": "Say one strength: \"One strength of ___ is ___.\""
   },
   {
    "word": "weakness",
    "after": 3,
    "msg": "Say one weakness: \"One weakness is ___.\""
   }
  ]
 },
 "key": "socnext-u1-d7-secret-study-v1",
 "id": "socnext-u1-d7-secret-study",
 "standard": "SS.9-12.Soc.3"
};
