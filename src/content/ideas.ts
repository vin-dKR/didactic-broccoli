import type { Fx } from "@/film/sound";

/** One shot of a storyboard: what the voice says, and the caption in both languages. */
export type Beat = { say: string; hi: string; en: string };

export type Idea = {
  slug: string;
  no: number;
  short: string;
  title: string;
  /** the idea in one breath */
  line: string;
  /** why it is Rajeev's and nobody else's */
  why: string;
  /** four shots, told in order. The voice for shot 2 is public/film/voice/<slug>-2.mp3 */
  beats: [Beat, Beat, Beat, Beat];
  /** the sound each shot opens with */
  fx: [Fx, Fx, Fx, Fx];
  rule: string;
  cost: number;
};

const b = (say: string, hi: string, en: string): Beat => ({ say, hi, en });

export const IDEAS: Idea[] = [
  {
    slug: "not-police",
    no: 1,
    short: "Not Police",
    title: "I Wore a “NOT POLICE” Shirt and Controlled a City",
    line: "The shirt tells everyone you have no power. How many people obey anyway?",
    why: "The Raid worked on one blue shirt: 18 lakh views. This shirt tells the truth, and still works.",
    beats: [
      b("सोचो, आपकी शर्ट पे बड़ा सा लिखा है, नॉट पुलिस। फिर भी आप बोलते हो, लाइन में लग जाइए। और लोग... लग जाते हैं।", "Aapki shirt pe bada sa likha hai NOT POLICE. Phir bhi aap bolte ho “line mein lag jaiye”. Aur log lag jaate hain.", "Your shirt says NOT POLICE in huge letters. You still say “please join the line”. And people join it."),
      b("फिर एक जाम लगी पार्किंग। एक सीटी, दो इशारे। बड़े-बड़े लोग, गाड़ी रिवर्स करते हैं।", "Phir ek jaam lagi parking. Ek seeti, do ishaare. Bade-bade log gaadi reverse karte hain.", "Then a jammed parking lot. One whistle, two hand signals, and grown men reverse their cars."),
      b("फिर एक पूरी बारात को, एक क़दम लेफ़्ट खिसका दो। बैंड बाजे समेत।", "Phir ek poori baraat ko ek kadam left khiska do. Band-baaje samet.", "Then move an entire wedding procession one step to the left. Band included."),
      b("आख़िर में, वही शर्ट एक पुतले को पहना दो। लोग पुतले की भी सुनते हैं। और आपसे... ज़्यादा।", "Aakhir mein wahi shirt ek putle ko pehna do. Log putle ki bhi sunte hain. Aur aapse zyada!", "At the end, put the shirt on a dummy. People obey the dummy too. More than they obeyed you."),
    ],
    fx: ["whistle", "whistle", "applause", "vine"],
    rule: "Never say you're an officer. If anyone asks, point at the shirt.",
    cost: 2750,
  },
  {
    slug: "bus-stop",
    no: 2,
    short: "The Bus Stop",
    title: "I Built a Fake Bus Stop. A Real Bus Stopped.",
    line: "You hijacked a bus. Now build one a place to stop.",
    why: "Your bus video got the views. Your river got the love. This one gets both.",
    beats: [
      b("एक गाँव। लोग रोज़, धूप में बस का इंतज़ार करते हैं। दस साल से।", "Ek gaon. Log roz dhoop mein bus ka intezaar karte hain. Das saal se.", "A village. People wait for the bus in the sun every day. For ten years."),
      b("आप तीन दिन में, बाँस और टीन का बस स्टॉप बना देते हो। टाइमटेबल ईमानदार है। बस, जब आएगी, तब आएगी।", "Aap 3 din mein baans aur teen ka bus stop bana dete ho. Timetable imaandaar hai: “jab aayegi, tab aayegi”.", "In three days you build a stop from bamboo and tin. The timetable is honest: “it comes when it comes”."),
      b("फिर आप वहीं बैठ जाते हो। बस आती है... और निकल जाती है। हर बार।", "Phir aap wahin baith jaate ho. Bus aati hai, aur nikal jaati hai. Har baar.", "Then you sit there and wait. A bus comes, and drives past. Every time."),
      b("फिर एक दिन, एक दादी को देखकर, बस रुक जाती है। ड्राइवर पूछता है, ये कब बना? वीडियो ख़त्म। पर बस स्टॉप... वहीं रहता है।", "Phir ek din, ek dadi ko dekhkar, bus ruk jaati hai. Driver poochta hai: ye kab bana? Video khatam, par bus stop wahin rehta hai.", "Then one day a bus sees somebody's dadi, and stops. The driver asks: when was this built? The video ends. The bus stop stays."),
    ],
    fx: ["birds", "stamp", "horn", "tada"],
    rule: "The mukhiya and the landowner say yes on camera, and it's built off the road.",
    cost: 20000,
  },
  {
    slug: "jamtara",
    no: 3,
    short: "Jamtara Calling",
    title: "I Called 100 People From Jamtara to GIVE Them Money",
    line: "The scariest phone call in India. This one pays you.",
    why: "The whole country knows this town for one thing. Only Jharkhand can flip the joke.",
    beats: [
      b("पूरा देश, जामताड़ा के फ़ोन से डरता है। आप वहीं से फ़ोन करते हो, और सच बोलते हो। मैं, जामताड़ा से बोल रहा हूँ।", "Poora desh Jamtara ke phone se darta hai. Aap wahin se phone karte ho, aur sach bolte ho: “main Jamtara se bol raha hoon”.", "The whole country is scared of calls from Jamtara. You call from there and tell the truth: “I'm calling from Jamtara”."),
      b("सामने वाला गाली देगा। पर आप पैसे माँग नहीं रहे... दे रहे हो। पाँच सौ रुपये।", "Saamne wala gaali dega. Par aap paise maang nahi rahe, de rahe ho. ₹500.", "They'll swear at you. But you aren't asking for money. You're giving it. ₹500."),
      b("तिरसठ कॉल। एक भी विनर नहीं। फ़्री के पैसे भी... कोई नहीं लेता।", "63 calls. Ek bhi winner nahi. Free ke paise bhi koi nahi leta.", "63 calls. Not one winner. Nobody will take free money."),
      b("फिर एक नानी, फ़ोन नहीं काटती। पूछती है, बेटा... खाना खाया? और वही, जीतती हैं।", "Phir ek nani phone nahi kaat-ti. Poochti hai: beta, khana khaya? Aur wahi jeet-ti hain.", "Then one nani doesn't hang up. She asks: beta, have you eaten? And she wins."),
    ],
    fx: ["ring", "drop", "trombone", "tada"],
    rule: "Only call people their own family nominated. Never ask for a single detail. End on 1930, the cyber crime helpline.",
    cost: 14000,
  },
  {
    slug: "chief-guest",
    no: 4,
    short: "Chief Guest",
    title: "I Became Chief Guest at 5 Events. Nobody Invited Me.",
    line: "White kurta, dark glasses, two friends with a garland. How far does that get you?",
    why: "You've walked into strangers' weddings uninvited. This is the promotion.",
    beats: [
      b("सफ़ेद कुर्ता, काला चश्मा, गले में माला। आप एक दुकान की ओपनिंग में घुसते हो। मालिक पूछता है, आप? आप बोलते हो... राजीव।", "Safed kurta, kaala chashma, gale mein maala. Aap ek dukaan ki opening mein ghuste ho. Maalik poochta hai: aap? Aap bolte ho: Rajeev.", "White kurta, dark glasses, a garland. You walk into a shop opening. The owner asks: and you are? You say: Rajeev."),
      b("बस। कैंची आपके हाथ में है। और रिबन... कट गया।", "Bas. Kainchi aapke haath mein hai. Aur ribbon kat gaya.", "That's all. The scissors are in your hand. And the ribbon is cut."),
      b("फिर माइक। फिर भाषण, डिसिप्लिन पे। झूठ एक भी नहीं बोला। सिर्फ़ नाम बताया।", "Phir mic. Phir bhaashan, discipline pe. Jhooth ek bhi nahi bola, sirf naam bataya.", "Then the mic. Then a speech about discipline. You never told a lie. You only said your name."),
      b("आख़िरी फ़ंक्शन में, माला उतार के उस आदमी को पहना दो, जिसने कुर्सियाँ लगाई थीं। असली चीफ़ गेस्ट... वही है।", "Aakhri function mein maala utaar ke us aadmi ko pehna do, jisne kursiyan lagayi thi. Asli chief guest wahi hai.", "At the last event, take off the garland and put it on the man who set up the chairs. He's the real chief guest."),
    ],
    fx: ["applause", "paper", "drum", "applause"],
    rule: "No government functions, no politicians, and every organiser hears the truth before you leave.",
    cost: 7000,
  },
  {
    slug: "dhoni",
    no: 5,
    short: "Everyone Knows Mahi",
    title: "Everyone in Ranchi Says They Know Dhoni. I Checked.",
    line: "Fifty claims, one evidence wall, zero mercy.",
    why: "The biggest fan base in India, and this video can only be made in your city.",
    beats: [
      b("राँची में, हर चाय वाला बोलता है... माही, मेरे साथ खेलता था।", "Ranchi mein har chai wala bolta hai: Mahi mere saath khelta tha.", "In Ranchi, every chaiwala says it: Mahi used to play with me."),
      b("आप डिटेक्टिव बन जाते हो। पचास दावे, एक बोर्ड, तीन ख़ाने। पक्का, शायद, और झूठ।", "Aap detective ban jaate ho. 50 daave, ek board, teen khaane: Pakka, Shayad, Jhooth.", "You turn detective. Fifty claims, one board, three columns: True, Maybe, Lie."),
      b("एक आदमी है, जिसपे पूरा मोहल्ला हँसता है। आप उसी को... सबसे सीरियसली लेते हो।", "Ek aadmi hai, jis pe poora mohalla hansta hai. Aap usi ko sabse seriously lete ho.", "There's one man the whole mohalla laughs at. He's the one you take most seriously."),
      b("अब सोचो, उसकी पुरानी फ़ोटो मिल जाए। वो सच बोल रहा था! और ना मिले... तो ट्रॉफ़ी, राँची के सबसे बड़े झूठे को।", "Ab socho, uski purani photo mil jaaye. Woh sach bol raha tha! Aur na mile, toh trophy Ranchi ke sabse bade jhoothe ko.", "Now imagine you find his old photo. He was telling the truth! And if you don't, he wins the trophy for Ranchi's best liar."),
    ],
    fx: ["slurp", "pop", "trombone", "shutter"],
    rule: "Don't go to his house or bother his family. If something can't be proved, say so.",
    cost: 4000,
  },
  {
    slug: "sarkari-office",
    no: 6,
    short: "The Sarkari Office",
    title: "I Opened a Sarkari Office Where Everything Works",
    line: "Your public named you Government Youtuber. So open the office.",
    why: "7,000 people already gave you the title. And it can move to a new town every month.",
    beats: [
      b("पब्लिक ने आपको सरकारी बोला। तो ऑफ़िस खोल दो। बोर्ड पे लिखा है, कल आइए। उसे काट दो। आज ही।", "Public ne aapko sarkari bola. Toh office khol do. Board pe likha hai “kal aaiye”. Use kaat do. Aaj hi.", "The public called you the government. So open the office. The board says “come tomorrow”. Cross it out. Today."),
      b("यहाँ सब उल्टा है। ऑफ़िसर खड़ा है, पब्लिक बैठी है। और चाय... पब्लिक के लिए आती है।", "Yahan sab ulta hai. Officer khada hai, public baithi hai. Aur chai public ke liye aati hai.", "Here everything is reversed. The officer stands, the public sits, and the chai comes to them."),
      b("पच्चीस टोकन, एक दिन। पर टोकन नंबर सत्रह... नामुमकिन है। पूरी भीड़ को, मदद करनी पड़ती है।", "25 token, ek din. Par token number 17 namumkin hai. Poori bheed ko madad karni padti hai.", "25 tokens, one day. But token number 17 is impossible. The whole crowd has to help."),
      b("शाम तक, पच्चीस में से बाईस काम हो गए। जो तीन रह गए... वही, अगला एपिसोड है।", "Shaam tak 25 mein se 22 kaam ho gaye. Jo teen reh gaye, wahi agla episode hai.", "By sunset, 22 out of 25 are done. The three that are left are your next episode."),
    ],
    fx: ["stamp", "slurp", "boom", "tada"],
    rule: "No national emblem, no uniforms, and a big board that says this isn't a government office.",
    cost: 15000,
  },
];

export const KILLED: [string, string][] = [
  ["Last to leave the circle wins ₹1 lakh", "You made this in 2024. 16K views."],
  ["₹1 hotel vs ₹1 lakh hotel", "Everybody has made it."],
  ["100 Batmans in Ranchi", "You just did 100 Dr Dooms."],
  ["A pothole as a tourist attraction", "My favourite, until I searched. India has already done a pothole beach party."],
  ["Fake Kidnapper 2", "One day somebody calls the real police."],
];

export const beatId = (slug: string, i: number) => `${slug}-${i + 1}`;
export const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");
