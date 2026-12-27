/* The ideas on /ideas: the big ones with a thumbnail and a hook, best first, and everything else as a list.
   Costs are rough guesses in rupees. Numbers inside a hook are examples until the day of the shoot. */
import { IDEAS } from "./ideas";
import { KINDS, type Kind, MORE, type Small } from "./more-ideas";

/** what the camera sees, what Rajeev says, or what somebody else says */
export type Cue = ["see" | "you", string] | ["them", who: string, line: string];
export type Feature = {
  id: string;
  title: string;
  what: string;
  hook: Cue[];
  why: string;
  cost: number;
  needs: string;
};

export const FEATURED: Feature[] = [
  {
    id: "egg",
    title: "I Left a 10-Foot Egg in Ranchi and Told Nobody",
    what: "At 3 am you leave a ten-foot egg in an empty ground, hide your cameras and wait. At sunrise a morning walker finds it. Then the crowd comes, then the reporters, then a very serious team in white coats from the “Anda Research Institute”, who measure it, knock on it and argue. Every day there’s a new crack. On Sunday it hatches in front of the whole city, and out come street puppies that need a home.",
    hook: [
      ["see", "3 am. Torches. Six people carry something huge across an empty ground."],
      ["you", "Hum yahan dus foot ka anda chhod kar ja rahe hain."],
      ["see", "Sunrise, hidden camera. An old man on his walk stops. Then he runs back."],
      ["you", "Kisi ko nahi pata ye kahan se aaya."],
      ["see", "A crowd. News mics. Men in white coats with a magnifying glass."],
      ["you", "Aur Sunday ko… ye phootega."],
    ],
    why: "The city, the reporters and local creators make it famous for you. Your video only has to tell them who did it.",
    cost: 30000,
    needs: "Seven days, the ground owner’s yes, a dated letter to the police, and a vet for the puppies. If anyone starts praying to the egg, you tell the truth that same day.",
  },
  {
    id: "alien",
    title: "I Lived as an Alien in Ranchi",
    what: "You wear a full alien costume and live a normal week in the city. You take autos, bargain for sabzi, stand in the golgappa line and go door to door looking for a room. Local creators chase you for an interview, and everyone gets the same answer: “Kiraya zyada hai.” On the last day you take off the mask and read out the score: who shut the door, and who gave you food.",
    hook: [
      ["see", "An auto stops. Something green with two antennas climbs in."],
      ["them", "Driver", "Kahan jaana hai?"],
      ["them", "Alien", "Kamra dhoondhna hai."],
      ["see", "A landlord opens his door. He looks at the antennas. He thinks."],
      ["them", "Landlord", "Bachelor ho?"],
      ["you", "Main saat din Ranchi mein alien bankar raha. Sabse mushkil kaam? Kamra milna."],
    ],
    why: "It’s funny in every single scene, and at the end the city finds out how it treats an outsider.",
    cost: 15000,
    needs: "Seven days, only in daylight, with two friends always close by.",
  },
  {
    id: "relatives",
    title: "I Sent 50 Fake Relatives to an Old-Age Home",
    what: "Fifty of us walk into an old-age home as one loud, nosy family. We fight over chairs, hand out sweets, say “Kitne patle ho gaye!” and refuse to leave. For one day the quietest house in the city sounds like a wedding. In the evening somebody asks, “Phir kab aaoge?” That’s where it ends.",
    hook: [
      ["see", "An empty visitors’ register. You turn the pages."],
      ["you", "Yahan bees buzurg rehte hain. Is mahine inse milne kaun aaya?"],
      ["see", "You close it."],
      ["you", "Koi nahi."],
      ["see", "A horn outside. A full bus is waiting."],
      ["you", "Toh aaj main 50 rishtedaar laya hoon. Sab nakli."],
    ],
    why: "Your river has 1.13 lakh likes, more than anything else you made this year. People love you most when you do something good.",
    cost: 10000,
    needs: "One day, and a yes from the home and everyone living there.",
  },
  {
    id: "batman",
    title: "I Became Batman for One Night",
    what: "By day, a steel box stands in the market and people drop in their complaints for a laugh. At 2 am you put on the cape and really fix three of them: a dead street light, a broken bench, a school tap. In the morning a hidden camera watches their faces. There’s one new chit in the box: “Thank you, Batman.”",
    hook: [
      ["see", "People laugh and push chits into a steel box."],
      ["you", "Is dabbe par likha hai: shikayat daalo, raat ko Batman aayega. Sabko mazaak lag raha hai."],
      ["see", "Cut. 2 am. An empty road."],
      ["you", "Raat ke do baje hain."],
      ["see", "You turn around. Cape, mask, toolbox."],
      ["you", "Aur mazaak kaam par nikal chuka hai."],
    ],
    why: "“Government ❌ Youtuber ✅” got 7,000 likes under your video. This is that comment, in a cape.",
    cost: 8000,
    needs: "Two nights, and a quiet word with the ward office first.",
  },
  {
    id: "grooms",
    title: "I Opened a Shop That Sells Grooms",
    what: "A real shop with a real shutter, and grooms in a row with price tags: engineer ₹15 lakh, government job ₹40 lakh, YouTuber free with a ring light. People laugh, then they start bargaining. The last groom’s tag says “Not for sale”, and he tells them why.",
    hook: [
      ["see", "A shutter goes up. Three men in sherwanis, price tags on their chests."],
      ["you", "Engineer, pandrah lakh. Sarkari naukri, chaalis lakh. YouTuber, free."],
      ["see", "An uncle walks in and reads the tags like it’s a sabzi mandi."],
      ["them", "Uncle", "Engineer thoda kam mein doge?"],
      ["you", "Maine ye dukaan mazaak mein kholi thi. Inko mazaak nahi laga."],
    ],
    why: "It’s a comedy that says more about dowry than any speech.",
    cost: 8000,
    needs: "One day and one rented shop.",
  },
  {
    id: "festival",
    title: "I Created a New Festival and People Really Celebrated It",
    what: "On Tuesday you invent Mama Diwas, a day for everybody’s mama. You make one WhatsApp greeting with marigolds and a sunrise, and send it to ten people. Nobody checks a festival greeting. Sweet shops put out Mama Laddu and strangers start wishing each other. It ends when your own mama sends it to you. Then you confess, and ask: if this was fake, what else on WhatsApp is?",
    hook: [
      ["see", "Your phone buzzes. Marigolds, a sunrise, folded hands."],
      ["you", "Mere mama ne mujhe Mama Diwas ki badhai bheji hai."],
      ["see", "Sweet shops, banners, uncles in garlands."],
      ["you", "Poora sheher mana raha hai. Bas ek chhoti si problem hai."],
      ["see", "Rewind. You, a laptop, a cup of chai."],
      ["you", "Ye tyohaar maine Tuesday ko banaya tha."],
    ],
    why: "It costs almost nothing, and everybody in India has a mama and a family WhatsApp group.",
    cost: 5000,
    needs: "Ten days. Nothing religious, and you tell the truth the same evening.",
  },
  {
    id: "dhoni-contest",
    title: "I Held a Dhoni Lookalike Contest in Dhoni’s City",
    what: "Ten cheap paper posters go up in Ranchi: “Dhoni jaise dikhte ho? Sunday, 7:07 pm. Inaam ₹777.” Fans share them, news channels call, and the whole country asks one thing: will the real one come? Dhonis of every age turn up, long hair to grey beard. At 7:07 they all hit the helicopter shot together, so it ends well even if he never comes.",
    hook: [
      ["see", "A cheap paper poster on the wall of a tea stall."],
      ["you", "Humne Ranchi mein bas das poster lagaye the."],
      ["see", "A ground full of people. Long-hair Dhoni. Bald Dhoni. A seven-year-old Dhoni."],
      ["you", "Aur itne saare Dhoni aa gaye."],
      ["see", "Everybody keeps looking at the gate."],
      ["you", "Par sabko intezaar sirf ek ka hai."],
    ],
    why: "Only your city can do this. In New York, one flyer did it for Timothée Chalamet, and the real one walked in.",
    cost: 20000,
    needs: "Ten days, a ground with permission, and no promise that he’s coming.",
  },
  {
    id: "wedding",
    title: "I Planned a Wedding for Two Senior Citizens",
    what: "Two people over 60 want to marry, but they’re scared of what their children will say. You become their wedding planner, and your first job is to win over the children. The sangeet ends at 8 pm because everybody sleeps early, and the grandchildren are the baraat. At the end, her own son gives her away.",
    hook: [
      ["see", "Old hands, fresh mehndi. A dhol starts."],
      ["you", "Aaj ek shaadi hai. Dulhan 64 saal ki hai."],
      ["see", "The groom climbs the ghodi, holding his knee."],
      ["you", "Dulha 69. Aur baraat mein inke pote naach rahe hain."],
      ["see", "Four grown-up children, arms folded."],
      ["you", "Bas inko manane mein mujhe saat din lage."],
    ],
    why: "Grandparents, parents and kids will watch this one together.",
    cost: 40000,
    needs: "Ten days, and a couple who truly want it.",
  },
  {
    id: "kids-film",
    title: "Kids Made a Film. I Played It in a Real Theatre.",
    what: "Ten village kids get one phone and one day to make a film. No adult may help. The next evening they walk a red carpet while photographers shout their names, and their film plays on a real cinema screen to a full hall. Their parents are in the front row, and nobody has told them why they’re here.",
    hook: [
      ["see", "Shaky phone footage. A boy with a cardboard sword fights a goat."],
      ["you", "Ye film das bachchon ne banayi hai. Ek phone se, ek din mein."],
      ["see", "A tiny girl shouts “CUT!”"],
      ["you", "Director ki umar, nau saal."],
      ["see", "A dark cinema hall. The curtain opens."],
      ["you", "Aur aaj ye film lagegi, asli theatre mein."],
    ],
    why: "You once gave your city a free cinema. This time the audience made the film.",
    cost: 25000,
    needs: "Two days, and one morning show at a cinema.",
  },
  {
    id: "33",
    title: "I Put the 33% Student on a Topper’s Hoarding",
    what: "Coaching centres put their toppers on hoardings. We find a boy who passed with exactly 33% and give him the same: garland, band, sweets, press conference. He finds out when he looks up. Then the video shows what he’s actually brilliant at.",
    hook: [
      ["see", "Hoarding after hoarding. 99%. 98.6%. 97%."],
      ["you", "Toppers ke hoarding toh har chowk par hain."],
      ["see", "A cloth drops from the biggest one in the city."],
      ["you", "Par iske aaye hain 33."],
      ["see", "The boy stands below, looking up."],
      ["you", "Aur ise abhi pata chala."],
    ],
    why: "Most people watching you are closer to 33 than to 99.",
    cost: 12000,
    needs: "Two days, and his family in on the secret.",
  },
  {
    id: "blind",
    title: "A Blind Man Gave Me a Tour of My Own City",
    what: "You wear the blindfold and he leads. He knows the lane by its smell, the shop by its shutter and the auto driver by his cough. He orders your food, walks you across Main Road and laughs at you all day. In the evening you take off the cloth and walk the same road again.",
    hook: [
      ["see", "You and a man with a white stick, in the middle of Main Road."],
      ["you", "Main Ranchi ko roz dekhta hoon. Inhone kabhi nahi dekhi."],
      ["see", "He ties a cloth over your eyes."],
      ["them", "He", "Chalo, ghumata hoon."],
      ["see", "Black screen. Horns, a pressure cooker, a temple bell."],
      ["you", "Aaj ye mujhe Ranchi dikhayenge."],
    ],
    why: "No crowd, no set, hardly any money. One man, and a line nobody forgets.",
    cost: 2000,
    needs: "One day, and two friends walking close by for safety.",
  },
  {
    id: "hotel-maa",
    title: "I Opened a Restaurant Run by Angry Moms",
    what: "Hotel Maa has no menu. You eat what’s made, your phone goes in the basket, the second roti is compulsory, and she’ll ask about your salary, your hair and your marriage. When you ask for the bill, it says: “Paise? Tumse?”",
    hook: [
      ["see", "A customer looks for the menu. A ladle hits the table."],
      ["them", "Maa", "Jo bana hai, wahi milega."],
      ["see", "He takes out his phone. It’s gone, into a basket."],
      ["them", "Maa", "Khaate waqt phone?"],
      ["see", "Six mothers turn around together."],
      ["you", "Is restaurant mein waiter nahi hain. Mummy hain."],
    ],
    why: "Everyone in India already knows this character. They’ll tag their own mother.",
    cost: 12000,
    needs: "One day and six real mothers.",
  },
  {
    id: "handpump",
    title: "30 Fake Reporters vs One Broken Hand Pump",
    what: "A village hand pump has been broken for months. Thirty friends arrive with cameras and mics that clearly say NOT A NEWS CHANNEL, surround it and interview it. A timer runs: how long before somebody important comes to fix it? If nobody does by evening, we fix it ourselves.",
    hook: [
      ["see", "Thirty cameras flash. Everyone is shouting questions."],
      ["you", "Itna media is gaon mein pehli baar aaya hai."],
      ["see", "The crowd opens. In the middle, a rusty hand pump."],
      ["you", "Handpump ji, aap kab se band hain?"],
      ["see", "Silence. A timer starts."],
      ["you", "Dekhte hain pehle kaun aata hai. Sarkar, ya paani."],
    ],
    why: "Reporter pranks have been done. This one leaves water behind.",
    cost: 8000,
    needs: "One day, and the mukhiya’s yes.",
  },
  {
    id: "school",
    title: "Parents Went Back to School. Their Kids Were the Teachers.",
    what: "Uniform, tie, assembly, attendance. The first period is UPI, the second is Instagram, and whoever talks in class stands outside. At the end there’s a parent-teacher meeting the other way round: the kids complain about the marks.",
    hook: [
      ["see", "A small girl walks between the desks with a register."],
      ["them", "Girl", "Homework kahan hai?"],
      ["see", "A 45-year-old man in a school tie stands up slowly."],
      ["them", "Papa", "Ma’am, ghar par reh gaya."],
      ["you", "Aaj papa student hain. Aur teacher, unki beti."],
    ],
    why: "The one video that kids and parents will send to each other.",
    cost: 5000,
    needs: "One Sunday and one classroom.",
  },
  {
    id: "england",
    title: "I Threw a Tea Party in Jharkhand’s Little England",
    what: "McCluskieganj, about 65 km from Ranchi, was built as a home for Anglo-Indian families. Around 400 once lived there, and only a few are left. You invite all of them to the biggest tea party the town has seen in decades: old songs, old photos, cake, and one story from each of them.",
    hook: [
      ["see", "Mist. An old bungalow. A kettle on the fire."],
      ["you", "Ye England nahi hai. Ye Ranchi se 65 kilometre door hai."],
      ["see", "Locked gates, one after another."],
      ["you", "Yahan kabhi 400 Anglo-Indian parivaar rehte the. Aaj bas kuch bache hain."],
      ["see", "You ring a cycle bell. The basket is full of invitations."],
      ["you", "Toh aaj maine sabko chai par bulaya hai."],
    ],
    why: "The prettiest place you’ll shoot all year, and it’s two hours away.",
    cost: 15000,
    needs: "Two days, in winter, for the mist.",
  },
  {
    id: "one-star",
    title: "I Fixed a 1-Star Place and Called the Reviewer Back",
    what: "Find the worst-rated dhaba, waiting room or cinema in the city. Read its angriest review out loud at its own gate, and fix exactly that one thing. Then bring back the person who wrote it and ask them to look again.",
    hook: [
      ["see", "A phone screen. One star. An angry review."],
      ["you", "Zindagi mein yahan mat aana."],
      ["see", "The phone goes down. You’re standing at that exact gate."],
      ["you", "Main aa gaya."],
      ["see", "You pick up a paintbrush. Behind you, a man folds his arms."],
      ["you", "Aur jisne ye likha tha, use bhi le aaya."],
    ],
    why: "Many people visit 1-star places. I haven’t seen anyone fix one and bring the reviewer back.",
    cost: 10000,
    needs: "Three days, and the owner’s yes.",
  },
];

/** already on top, so not in the list below */
const UP = ["m-relatives", "m-box", "m-groom-shop", "m-premiere", "m-33", "m-blind", "m-hotel-maa", "m-press", "m-school", "m-england", "m-1star"];
/** the six storyboards of the film, sorted into the same four kinds as the almirah */
const SIX: Record<string, Kind> = { "not-police": "prank", jamtara: "prank", "chief-guest": "prank", "bus-stop": "sarkari", "sarkari-office": "sarkari", dhoni: "test" };

/** thought of after the film */
const LATER: Small[] = [
  { id: "l-missing", kind: "test", cost: 4000, title: "My Missing Posters Were Everywhere. I Stood Right Next to Them.", what: "LAPATA posters with your face go up on one street. Reward: one samosa. An hour later you come back and stand right under them. How long before anyone looks up? Then the second row goes up: children who are really missing, with the number to call. How many people look at those?" },
];

let n = FEATURED.length;
export const REST = (Object.keys(KINDS) as Kind[]).map((kind) => ({
  kind,
  name: KINDS[kind].name,
  ideas: [
    ...IDEAS.filter((i) => SIX[i.slug] === kind).map((i) => ({ title: i.title, what: i.line, cost: i.cost })),
    ...[...LATER, ...MORE].filter((m) => m.kind === kind && !UP.includes(m.id)).map((m) => ({ title: m.title, what: m.what, cost: m.cost })),
  ].map((i) => ({ ...i, no: ++n })),
}));
