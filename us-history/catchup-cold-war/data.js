// Cold War catch-up (U.S. History Unit 3, US.35–41). Teacher-only entry on the dashboard; Fynn sends the link.
// Bare-bones Level 1 path: each stop = short brief + real source, 2 checks (FIRST option is right; screen shuffles), 1 sentence.
// Content matches the Unit 3 Form A test and key (what was taught on Days 1–4).
// Reading level: about age 10 (Fynn, 12-10). Short sentences, everyday words, each hard word explained where it shows up.
window.CATCHUP = {
  assignmentId: "ush-u3-catchup",
  title: "Catch-Up: The Cold War",
  unitLine: "U.S. History · Unit 3 · The Cold War",
  minutes: "35–45",
  oldApi: "https://fynn-class-assignment-submissions-20261024.neotboy.chatgpt.site/api/submit",
  img: "../catchup-shared/img/",
  hook: "After World War II, the U.S. and the Soviet Union became enemies. They never fought each other face to face. That's why it's called the <b>Cold</b> War. The big fight was about <b>communism</b>.",
  stops: [
    {
      std: "SS.9-12.US.37", short: "US.37 · Containment", title: "Stop the Spread",
      brief: `<p><b>Communism</b> is a kind of government. The government owns the farms and factories, and one group runs everything. People can't vote them out.</p>
        <p>The <b>Soviet Union</b> was a big communist country. It took control of countries in Eastern Europe.</p>
        <p>The U.S. had a plan called <b>containment</b>. It means: stop communism from spreading to new countries.</p>
        <p>The U.S. gave money to help Europe rebuild after the war. This was the <b>Marshall Plan</b>. Why? Poor, hungry countries were more likely to turn communist.</p>
        <p>In 1948 the Soviets blocked the roads into the city of West Berlin. U.S. planes flew in food for almost a year. This was the <b>Berlin Airlift</b>.</p>
        <p>In 1962, U.S. spy planes found Soviet nuclear missiles in Cuba. Cuba is only 90 miles from Florida! The Soviets finally took the missiles out. This was the <b>Cuban Missile Crisis</b>.</p>`,
      src: { file: "cuba-u2-1962.jpg", alt: "Black-and-white spy photo taken from the sky, with labels added by the U.S. military", cap: "A U.S. spy plane took this photo of a Soviet missile site in Cuba in 1962." },
      qs: [
        { id: "cw37a", prompt: "Look at the spy photo. Why was it so scary?",
          options: ["Soviet missiles were close to Florida", "It showed the roads to Berlin were blocked", "It showed where the U.S. money went", "It showed Cuba had joined the U.S. side"],
          hint: "Read the last part about 1962." },
        { id: "cw37b", prompt: "Which one is containment?",
          options: ["Giving money so countries don't turn communist", "Attacking the Soviet Union to end communism", "Staying out of the rest of the world's problems", "Letting communism spread wherever it wants"],
          hint: "Containment means stopping communism from spreading." }
      ],
      write: { stem: "One way the U.S. tried to stop communism from spreading was", must: ["marshall", "truman", "airlift", "berlin", "nato", "money", "rebuild", "korea", "food", "plane", "cuba", "missile", "ships", "troops"], mustMsg: "Name a real example from this stop, like the Marshall Plan, the Berlin Airlift, or Cuba." }
    },
    {
      std: "SS.9-12.US.36", short: "US.36 · The Red Scare", title: "Fear at Home",
      brief: `<p>In 1949 two scary things happened. The Soviet Union made its own <b>atomic bomb</b>. And <b>China</b> became communist.</p>
        <p>Some real spies gave U.S. secrets to the Soviets. Two of them, <b>Julius and Ethel Rosenberg</b>, were caught and put to death in 1953.</p>
        <p>A few Americans really were communists. But many Americans got scared that communists were hiding everywhere. This fear was called the <b>Red Scare</b>.</p>
        <p><b>Congress</b> (the people who make our laws) questioned people, even movie stars. People called communists were put on a <b>blacklist</b>. That means no one would hire them.</p>
        <p>Senator <b>Joseph McCarthy</b> called people communists with no proof. Today, <b>McCarthyism</b> means blaming people without proof.</p>`,
      src: { file: "is-this-tomorrow-1947.jpg", alt: "Inside cover of a 1947 comic book with a red banner that says To Make You THINK", cap: "A page from a 1947 comic book called <i>Is This Tomorrow?</i> Look at the line that ends with \"YOUR GOVERNMENT!\"", tall: true, plain: "Communists are hiding in American jobs. They are working day and night to take over YOUR government. Don't think it can't happen here!" },
      qs: [
        { id: "cw36a", prompt: "Look at the comic page. What did it want Americans to think?",
          options: ["Hidden communists were trying to take over", "Communism was a good idea to try", "The Soviet Union was a good friend", "All the communists had left the U.S."],
          hint: "Read the \"In plain words\" box under the comic page." },
        { id: "cw36b", prompt: "What does McCarthyism mean?",
          options: ["Blaming people without proof", "Giving money to fix Europe", "Building shelters for bombs", "Fighting a war in Korea"],
          hint: "Read the last part of this stop." }
      ],
      write: { stem: "Many Americans were scared of communists at home because", must: ["bomb", "atomic", "china", "spy", "spies", "rosenberg", "mccarthy", "soviet", "secret", "hiding", "everywhere", "government", "take over", "comic"], mustMsg: "Give a real reason from this stop, like the Soviet bomb, China, or the spies." }
    },
    {
      std: "SS.9-12.US.38", short: "US.38 · New technology", title: "Bombs, Rockets, and TV",
      brief: `<p>The U.S. and the Soviets raced to build bigger bombs. This was the <b>arms race</b>.</p>
        <p>In 1952 the U.S. tested a <b>hydrogen bomb</b>. It was hundreds of times stronger than the bomb used on Japan in World War II.</p>
        <p>People got ready for an attack. Kids practiced <b>"duck and cover"</b>: hide under your desk and cover your head.</p>
        <p>In 1957 the Soviets sent <b>Sputnik</b> into space. It was the first satellite ever (a machine that circles the Earth). Americans felt like they were losing. So the U.S. started <b>NASA</b> and paid for more science in schools. In 1969, Americans walked on the Moon.</p>
        <p><b>TV</b> changed life too. Families watched the Vietnam War on the news every night.</p>`,
      src: { file: "duck-and-cover-1951.jpg", alt: "Cover of a pink government booklet with a cartoon turtle in a helmet. It says Bert the Turtle says Duck and Cover", cap: "A booklet the U.S. government made for kids in 1951." },
      qs: [
        { id: "cw38a", prompt: "Look at the booklet. Why did the government make it?",
          options: ["To teach kids what to do if a bomb hit", "To get kids excited about going to space", "To warn kids about spies in their school", "To get families to buy a new TV set"],
          hint: "What does \"duck and cover\" protect you from?" },
        { id: "cw38b", prompt: "What did the U.S. do after Sputnik?",
          options: ["Started NASA and paid for more science", "Stopped making bombs and made peace", "Stopped the TV news from showing space", "Sent ships to Cuba to block the missiles"],
          hint: "Sputnik made Americans feel like they were losing." }
      ],
      write: { stem: "One invention that changed life in America was", must: ["bomb", "hydrogen", "atomic", "nuclear", "sputnik", "nasa", "tv", "television", "rocket", "satellite", "moon", "shelter", "space"], mustMsg: "Name a real invention from this stop, like the hydrogen bomb, Sputnik, or TV." }
    },
    {
      std: "SS.9-12.US.39", short: "US.39 · Government & the economy", title: "Highways and New Towns",
      brief: `<p>After the war, the <b>GI Bill</b> helped soldiers coming home. It helped pay for college. It also gave them cheap loans to buy houses. (A <b>loan</b> is money you borrow and pay back over time.)</p>
        <p>Builders made whole towns of houses that looked the same, like <b>Levittown</b>. Lots of families moved out of big cities to these towns. Towns like this are called <b>suburbs</b>.</p>
        <p>Workers joined <b>unions</b> (groups of workers who bargain together). Unions won higher pay, so many factory workers could buy a house and a car.</p>
        <p>In 1956 the government started building big <b>highways</b> across the country. More highways meant more cars and more suburbs.</p>
        <p>Not everyone got to move. Banks would not give loans in Black neighborhoods. This was called <b>redlining</b>. Levittown would not sell houses to Black families at first.</p>`,
      src: { file: "levittown.jpg", alt: "Black-and-white photo of new houses with lawns and small trees along a curving street", cap: "New houses in Levittown, New York. Photo: Library of Congress." },
      qs: [
        { id: "cw39a", prompt: "The photo shows a new suburb. What helped families buy houses like these?",
          options: ["The GI Bill gave soldiers cheap loans", "The Marshall Plan built these houses", "The Soviets paid for these new houses", "Redlining gave everyone the same loan"],
          hint: "Read the first part of this stop." },
        { id: "cw39b", prompt: "Who was often left out?",
          options: ["Black families, because of redlining", "Soldiers, because they were away", "Kids, because towns had no schools", "Farmers, because the roads were bad"],
          hint: "Read the last part of this stop." }
      ],
      write: { stem: "The government changed where Americans lived when it", must: ["gi bill", "gi", "loan", "highway", "road", "suburb", "redlin", "levittown", "soldier", "veteran", "house", "home"], mustMsg: "Name something real from this stop, like the GI Bill, highways, or redlining." }
    },
    {
      std: "SS.9-12.US.35", short: "US.35 · Korea vs. Vietnam", title: "Two Wars, Two Endings",
      brief: `<p>Korea and Vietnam were both split in two. The <b>north</b> was communist. The <b>south</b> was not.</p>
        <p>In both wars, the U.S. fought to stop the north from taking over. Use the chart to see how they were different.</p>`,
      table: {
        head: ["", "Korean War (1950–1953)", "Vietnam War (1960s–1973)"],
        rows: [
          ["How it started", "North Korea attacked South Korea.", "Congress let the President send troops. It never officially declared war."],
          ["How it ended", "The fighting stopped in 1953. Korea is <b>still split</b> today.", "U.S. troops left in 1973. Then the communist north <b>took over</b> all of Vietnam."],
          ["Back home", "President Truman fired his top general, who wanted to attack China.", "TV showed the fighting. Many young men were forced to go (the <b>draft</b>). Big protests broke out."]
        ]
      },
      qs: [
        { id: "cw35a", prompt: "How were the two wars the SAME?",
          options: ["The U.S. fought to stop communism", "The communists won both wars", "The Soviets attacked the U.S. first", "Both wars ended with the U.S. winning"],
          hint: "Read the part above the chart." },
        { id: "cw35b", prompt: "Look at the chart. How were the endings DIFFERENT?",
          options: ["Korea is still split; communists took all of Vietnam", "Korea went all communist; Vietnam is still split", "Both ended when the U.S. took over the north", "The U.S. won in Vietnam and lost in Korea"],
          hint: "Look at the \"How it ended\" row." }
      ],
      write: { stem: "The Korean War and the Vietnam War were different because", must: ["split", "communist", "took over", "unit", "protest", "tv", "draft", "ended", "won", "lost", "north", "south", "1953", "1973", "stopped"], mustMsg: "Use something real from the chart, like how each war ended." }
    },
    {
      std: "SS.9-12.US.40", short: "US.40 · Two primary sources", title: "Two Voices on Freedom",
      brief: `<p>A <b>primary source</b> is something people said or wrote back then. Both of these people talked about freedom. But they meant different things.</p>`,
      quotes: [
        { who: "President Harry Truman, 1947", text: "…support free peoples who are resisting…outside pressures.", plain: "The U.S. will help free countries fight off communists who want to take over." },
        { who: "Senator Margaret Chase Smith, 1950 (she was in the Senate, part of Congress, and spoke up while Senator McCarthy was blaming people with no proof)", text: "The right to criticize; the right to hold unpopular beliefs; the right to protest…", plain: "Americans must keep the right to disagree, even when people are scared." }
      ],
      qs: [
        { id: "cw40a", prompt: "Read Truman's words. What did he want to protect?",
          options: ["Other countries' freedom", "Americans' right to protest", "The Soviet Union's power", "Movie stars on the blacklist"],
          hint: "Read Truman's \"In plain words\" line." },
        { id: "cw40b", prompt: "Read Smith's words. What did she want to protect?",
          options: ["Americans' right to disagree", "Other countries far away", "The roads into West Berlin", "The U.S. bombs and missiles"],
          hint: "Read Smith's \"In plain words\" line." }
      ],
      write: { stem: "Truman wanted to protect other countries, but Smith wanted to protect", must: ["right", "criticiz", "protest", "speak", "speech", "belief", "think", "american", "people", "disagree", "free", "say"], mustMsg: "Say what Smith wanted to protect. Look at her list of rights." }
    },
    {
      std: "SS.9-12.US.41", short: "US.41 · People who stood up", title: "Who Stood Up?",
      brief: `<p><b>Civic virtue</b> means doing the right thing for other people, even when it's risky.</p>`,
      cards: [
        ["Margaret Chase Smith", "The only woman in the Senate in 1950. She spoke up against McCarthy when others were too scared."],
        ["Joseph Welch", "A lawyer on live TV in 1954. He stood up to McCarthy for attacking a young man with no proof. After that, people stopped trusting McCarthy."],
        ["Mary Beth Tinker · Des Moines, Iowa", "At 13, she wore a black armband to school to protest the Vietnam War. She got in trouble. The <b>Supreme Court</b> (the highest court in the U.S.) said students have free speech at school. The case is called <b>Tinker v. Des Moines</b> (1969)."],
        ["Robert Ray · Iowa governor", "In 1975 he invited families running from war in Asia to come live safely in Iowa."]
      ],
      qs: [
        { id: "cw41a", prompt: "Who wore a black armband to school in Iowa?",
          options: ["Mary Beth Tinker", "Margaret Chase Smith", "Joseph Welch", "Robert Ray"],
          hint: "Check the cards. Look for Des Moines." },
        { id: "cw41b", prompt: "What did Robert Ray do?",
          options: ["Invited families running from war to live in Iowa", "Wore an armband to school to protest the war", "Stood up to McCarthy on TV for attacking people", "Spoke up as the only woman in the Senate"],
          hint: "Check Robert Ray's card." }
      ],
      write: { stem: "One person who stood up for others during the Cold War was", must: ["tinker", "welch", "smith", "ray", "margaret", "mary beth", "robert", "joseph"], mustMsg: "Name one of the people on the cards and say what they did." }
    }
  ]
};
