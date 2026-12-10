// Civil Rights catch-up (U.S. History Unit 4, US.42–45). Teacher-only entry on the dashboard; Fynn sends the link.
// Bare-bones Level 1 path: each stop = short brief + real source, 2 checks (FIRST option is right; screen shuffles), 1 sentence.
// Content matches the Unit 4 Form A test and key (what was taught on Days 1–3).
// Reading level: about age 10 (Fynn, 12-10). Short sentences, everyday words, each hard word explained where it shows up.
window.CATCHUP = {
  assignmentId: "ush-u4-catchup",
  title: "Catch-Up: Civil Rights",
  unitLine: "U.S. History · Unit 4 · Civil Rights",
  minutes: "20–30",
  oldApi: "https://fynn-class-assignment-submissions-20261024.neotboy.chatgpt.site/api/submit",
  img: "../catchup-shared/img/",
  hook: "In the 1950s and 60s, many laws kept Black and white Americans apart. This was called <b>segregation</b>. People fought to end it. Some fought to keep it.",
  stops: [
    {
      std: "SS.9-12.US.43", short: "US.43 · Government actions", title: "When the Government Acted",
      brief: `<p>In 1954 the <b>Supreme Court</b> (the highest court in the U.S.) said schools could not split up Black and white kids. The case was called <b>Brown v. Board of Education</b>.</p>
        <p>Some leaders in the South said no. In 1957, a crowd tried to stop nine Black students from going to Central High School in Little Rock, Arkansas. President Eisenhower sent <b>Army soldiers</b> to keep them safe.</p>
        <p>In 1963, TV showed police spraying kids with fire hoses. Many Americans were shocked. <b>Congress</b> (the people who make our laws) passed the <b>Civil Rights Act</b> in 1964. It made segregation in places like restaurants against the law.</p>
        <p>In 1965, TV showed police beating marchers in Selma, Alabama. Congress passed the <b>Voting Rights Act</b>. It helped Black Americans sign up to vote.</p>
        <p><b>How did people feel?</b> Many Black Americans felt more <b>hope and trust</b>. The government was finally protecting their rights. But many white Southerners got <b>angry</b>. They felt the government was bossing them around.</p>`,
      src: { file: "littlerock-escort-1957.jpg", alt: "Soldiers in helmets and army jeeps on a street outside a school, with a student walking by", cap: "U.S. Army soldiers at Central High School in Little Rock, Arkansas, 1957." },
      qs: [
        { id: "cr43a", prompt: "Look at the photo. Why were soldiers at this school?",
          options: ["To keep the Black students safe", "To keep the Black students out", "To train for a war overseas", "To arrest kids who skipped class"],
          hint: "Read the second part. Who sent the Army, and why?" },
        { id: "cr43b", prompt: "After these new laws, how did many Black Americans feel about the government?",
          options: ["More hope that it would protect them", "Sure it would never help them again", "Glad it stayed out of the South", "Mad that it ended the bus boycott"],
          hint: "Read the \"How did people feel?\" part." }
      ],
      write: { stem: "When the government stepped in to protect civil rights, people felt", must: ["hope", "trust", "safe", "angry", "mad", "upset", "happy", "glad", "proud", "protect", "bossed", "bossing", "scared", "believe", "fair"], mustMsg: "Say how people felt about the government (like hope, trust, or anger) and why." }
    },
    {
      std: "SS.9-12.US.42", short: "US.42 · Movements & pushback", title: "Movements and Pushback",
      brief: `<p>A <b>movement</b> is lots of people working together to change something.</p>
        <p>In Montgomery, Alabama, Black people stopped riding the city buses for over a year. This was the <b>bus boycott</b>. It worked. Buses could not be segregated anymore.</p>
        <p>In 1960, four college students sat at a "whites only" lunch counter. They would not leave. This was a <b>sit-in</b>. Sit-ins spread all over.</p>
        <p>Other groups used the same ideas. Farmworkers stopped buying grapes to win better pay. People with disabilities held a sit-in to win the right to get into buildings.</p>
        <p>Some groups fought <i>against</i> change. Phyllis Schlafly led a group called <b>STOP ERA</b>. It worked to block a change to the <b>Constitution</b> (the country's main rule book) that would give women equal rights.</p>`,
      src: { file: "greensboro-four-1960.jpg", alt: "Four young Black men in coats and hats walking out of a store together", cap: "These four students started the sit-ins in Greensboro, North Carolina, in 1960." },
      qs: [
        { id: "cr42a", prompt: "What kind of protest did these four students start?",
          options: ["A sit-in at a lunch counter", "A boycott of the city buses", "A march across a bridge", "A boycott of buying grapes"],
          hint: "Read the part about 1960." },
        { id: "cr42b", prompt: "Which group fought AGAINST change?",
          options: ["Phyllis Schlafly's group", "The four college students", "The farmworkers", "The Montgomery bus riders"],
          hint: "Read the last part of this stop." }
      ],
      write: { stem: "One movement that changed America was", must: ["boycott", "sit-in", "sit in", "sat", "montgomery", "greensboro", "farmworker", "grape", "women", "disab", "march", "selma", "era", "schlafly", "bus", "lunch"], mustMsg: "Name a real movement from this stop and say what it did." }
    },
    {
      std: "SS.9-12.US.44", short: "US.44 · Different ideas", title: "Two Paths to Freedom",
      brief: `<p>These two leaders wanted the same thing: <b>equal rights</b>. But they had different ideas about <i>how</i> to get it.</p>`,
      quotes: [
        { who: "Dr. Martin Luther King Jr., 1963 (written from a jail cell)", text: "Injustice anywhere is a threat to justice everywhere.", plain: "Unfair treatment anywhere is everyone's problem. King said to protest in peace and never fight back. This is called <b>nonviolence</b>." },
        { who: "Malcolm X, 1964", text: "…by any means necessary.", plain: "Black Americans should get their rights any way they have to. Malcolm X said people had the right to <b>defend themselves</b>. He wanted Black pride and Black-run businesses and schools." }
      ],
      src: { file: "king-malcolm-1964.jpg", alt: "Martin Luther King Jr. and Malcolm X shaking hands and smiling", cap: "King and Malcolm X met only once, in 1964." },
      qs: [
        { id: "cr44a", prompt: "What did King mean by his words?",
          options: ["Unfair treatment anywhere hurts everyone", "Each town should fix its own problems", "Only judges can decide what is fair", "People should only protest at home"],
          hint: "Read King's \"In plain words\" line." },
        { id: "cr44b", prompt: "How were their ideas different?",
          options: ["King: never fight back. Malcolm X: defend yourself.", "King: defend yourself. Malcolm X: never fight back.", "King wanted segregation. Malcolm X did not.", "They had the same ideas about everything."],
          hint: "Compare the two \"In plain words\" lines." }
      ],
      write: { stem: "King and Malcolm X had different ideas because", must: ["nonviolen", "non-violen", "violen", "peace", "fight back", "defend", "self", "pride", "any means", "any way"], mustMsg: "Say how King's way and Malcolm X's way were different." }
    },
    {
      std: "SS.9-12.US.45", short: "US.45 · People who made a difference", title: "People Who Risked It",
      brief: `<p><b>Civic virtue</b> means doing what's right for others, even when it could hurt you.</p>`,
      src: { file: "alexander-clark-1887.jpg", alt: "Drawing of an older man in a suit, labeled Alexander Clark", cap: "Alexander Clark of Muscatine, Iowa.", small: true },
      cards: [
        ["Alexander Clark · Muscatine, Iowa", "His daughter was kept out of a white school. He went to court in 1867, and they won."],
        ["Edna Griffin · Des Moines, Iowa", "In 1948 a store in Des Moines would not serve her. She fought back with protests and a court case."],
        ["Thurgood Marshall", "The lawyer who won Brown v. Board. Later he became the first Black Supreme Court judge."],
        ["Fannie Lou Hamer · Mississippi", "She lost her job for trying to vote. She was beaten in jail. She kept fighting so Black people could vote."],
        ["John Lewis", "He led sit-ins and marches. Police beat him in Selma in 1965. Later he served in Congress for 33 years."],
        ["Harvey Milk · California", "In 1977, he became the first openly gay person elected in California."]
      ],
      qs: [
        { id: "cr45a", prompt: "Where did Edna Griffin fight back?",
          options: ["Des Moines, Iowa", "Selma, Alabama", "Little Rock, Arkansas", "Greensboro, North Carolina"],
          hint: "Check Edna Griffin's card." },
        { id: "cr45b", prompt: "What did Fannie Lou Hamer lose for trying to vote?",
          options: ["Her job", "Her house in Iowa", "Her seat in Congress", "Her spot in college"],
          hint: "Check Fannie Lou Hamer's card." }
      ],
      write: { stem: "One person who risked something for civil rights was", must: ["griffin", "clark", "marshall", "hamer", "lewis", "milk", "king", "parks", "malcolm", "edna", "fannie", "thurgood", "harvey", "alexander"], mustMsg: "Name a real person from this stop and say what they did." }
    }
  ]
};
