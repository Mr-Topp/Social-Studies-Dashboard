// READING SUPPORT versions of bell ringer readings (Fynn, 12-03). Same facts, same questions, same right answers
// (c[0] first, like readings.js), same picture. Easier words and shorter sentences (about a 2nd-3rd grade level).
// Loaded only by a bell ringer's easy.html, after readings.js. Key = "<reading>-easy".
(function () {
  const R = window.WTP_READINGS = window.WTP_READINGS || {};
  const base = id => R[id] || {};
  R["stratify-easy"] = {
    id: "stratify-easy",
    title: "Who Counted in the 1780s?",
    goal: "Explain how early America put people in layers, and how much came from birth.",
    html: "<p>Sociologists study <b>social stratification</b>. That means a society puts people in layers, like a cake. Some layers get more power, money, and respect.</p>\n<p>America in the 1780s had no kings. But it still had layers:</p>\n<ul><li>At the top were rich men called \"<b>gentlemen</b>.\" They owned land or were lawyers or business owners. Farmers often voted for them.</li>\n<li>Most white families were small farmers.</li>\n<li>A married woman usually could not own things. Her husband was in charge of them.</li>\n<li>About 1 in 5 people was Black. Most were <b>enslaved</b> and had almost no rights.</li>\n<li>Native nations were treated as outsiders.</li></ul>\n<p>Some places in the layers were <b>ascribed status</b>. That means you got it at birth, like your race or if you were a boy or girl. Other places were <b>achieved status</b>. That means you earned it, like getting rich from a business. In the 1780s, what you were born with mattered a lot. Most of the time, only white men who owned land could vote.</p>",
    qs: [
      { q: "Being born into slavery in 1785 is an example of what?",
        c: ["Ascribed status, because it was given at birth", "Achieved status, because it was earned", "A folkway, because it was an everyday habit", "Upward mobility, because it could change"],
        why: "It was forced on a person from birth. It was not earned.", hint: "Read the last paragraph." },
      { q: "What does social stratification mean?",
        c: ["Putting people in layers with unequal power", "Moving to a new country for a better life", "Splitting the government into three parts", "Everyone in a society having the same rights"],
        why: "Stratification means layers. Some layers get more power, money, and respect.", hint: "Read the first paragraph." }
    ],
    stem: "Even without kings, America in the 1780s was unequal because",
    end: ["things you were born with, like race, decided your rights.", "small farmers were not allowed to vote for leaders.", "gentlemen were born kings who could make any law.", "everyone had to earn their place, and most people failed."],
    img: base("stratify").img
  };
  R["equal-easy"] = {
    id: "equal-easy",
    title: "Separate Is Not Equal",
    serious: true,
    goal: "Explain how the Supreme Court changed its mind from Plessy to Brown.",
    html: "<p>After the Civil War, the <b>14th Amendment</b> (1868) promised that the law would treat every person the same. This is called <b>equal protection</b>. But many states made <b>Jim Crow laws</b>. These laws kept Black and white people apart. They had separate schools, train cars, and even water fountains. This is called <b>segregation</b>.</p>\n<p>In <i>Plessy v. Ferguson</i> (1896), the Supreme Court said keeping people apart was OK if things were <b>\"separate but equal.\"</b> But they almost never were equal.</p>\n<p>In <i>Brown v. Board of Education</i> (1954), the Court changed its mind. A lawyer named <b>Thurgood Marshall</b> spoke up for families like <b>Linda Brown's</b> in Topeka, Kansas. All nine judges agreed. Separate schools are not equal. They break the 14th Amendment.</p>\n<p>Many states fought back. In 1957, the governor of Arkansas tried to stop nine Black students from going into Little Rock Central High. The President sent the Army to help them get in.</p>\n<p><b>Iowa connection:</b> In 1868, Iowa's top court said Iowa schools could not split up students by race. That was 86 years before Brown.</p>",
    qs: [
      { q: "What did \"separate but equal\" allow?",
        c: ["States to keep the races apart if things were \"equal\"", "Students to pick any school they wanted", "Congress to end segregation in the South", "Each state to decide who could vote"],
        why: "Plessy let segregation stay, as long as things were supposed to be equal.", hint: "Read the Plessy paragraph." },
      { q: "How was Brown v. Board different from Plessy?",
        c: ["It said separate schools could never be truly equal", "It said segregation was fine on trains and buses", "It let each school vote on segregation", "It agreed with Plessy but made changes faster"],
        why: "Brown threw out \"separate but equal\" in schools.", hint: "Read the Brown paragraph." }
    ],
    stem: "Brown v. Board was a big change because",
    end: ["the Court said separate schools are unequal and break the Constitution.", "it was the first court ruling anywhere to ban school segregation.", "the Court said separate schools were fine if they were truly equal.", "every state ended segregation the very next day."],
    img: base("equal").img
  };
  R["movements-easy"] = {
    id: "movements-easy",
    title: "How Movements Change the Rules",
    goal: "Explain how social movements change laws and the rules people expect.",
    html: "<p>A <b>social movement</b> is a big group of people who work together for a long time to change something in society.</p>\n<p>Many rules changed because of movements:</p>\n<ul><li><b>Women's right to vote:</b> Women marched and protested for 72 years. They won the vote in 1920.</li>\n<li><b>Civil rights:</b> In the 1950s and 1960s, people stopped riding buses, sat at lunch counters, and marched. They won two big laws in 1964 and 1965.</li>\n<li><b>Youth vote:</b> During the Vietnam War, people said, \"Old enough to fight, old enough to vote.\" In 1971, the voting age dropped to 18.</li></ul>\n<p>Movements use lots of tools: voting, petitions, lawsuits, boycotts, and peaceful protest. Some use <b>civil disobedience</b>. That means breaking an unfair law on purpose and taking the punishment. Some protesters sat at \"whites only\" lunch counters to do this.</p>\n<p>Sociologists see a pattern. Something that seems normal in one time, like only men voting, can seem crazy later. Movements help change a society's <b>norms</b> (the rules people expect).</p>",
    qs: [
      { q: "What is a social movement?",
        c: ["A big group working a long time to change society", "One protest march that happens on just one day", "A new law that Congress passes", "An everyday habit most people follow"],
        why: "Movements are big, organized, and last a long time.", hint: "Read the first sentence." },
      { q: "Sitting at \"whites only\" lunch counters is an example of what?",
        c: ["Civil disobedience", "A literacy test", "Upward mobility", "Achieved status"],
        why: "Protesters broke an unfair law on purpose and accepted getting arrested.", hint: "Read the fourth paragraph." }
    ],
    stem: "Social movements can change a society's norms by",
    end: ["working together over time with protests, petitions, and lawsuits.", "getting one powerful leader to change all the rules overnight.", "keeping things the way they have always been.", "refusing to accept any punishment for breaking a law."],
    img: base("movements").img
  };
})();
