/* =====================================================================
   THE NARRATION. Everything that is spoken in the film, in order.

   say  what the voice reads. Hindi letters, numbers written as words,
        so it is pronounced properly. "..." is a small pause.
   hi   Hinglish captions
   en   English captions
   at   which part of the scene the line covers, 0 to 1. You never need to
        fix the timing by hand: the film stretches itself to fit the voice.

   The voice for a line is public/film/voice/<id>.mp3
   To replace any line with your own voice: npm run record
   ===================================================================== */
export type Line = {
  id: string;
  at: [number, number];
  say: string;
  hi: string;
  en: string;
  /** said instead, if Rajeev didn't write the name in the credits */
  alt?: { id: string; say: string; hi: string; en: string };
};

const L = (id: string, a: number, b: number, say: string, hi: string, en: string): Line => ({ id, at: [a, b], say, hi, en });

export const SCRIPT: Record<string, Line[]> = {
  cert: [
    L("cert1", 0.1, 0.48, "ये फ़िल्म, सिर्फ़ एक आदमी के लिए बनी है।", "Ye film sirf ek aadmi ke liye bani hai.", "This film was made for exactly one person."),
    L("cert2", 0.53, 0.84, "राजीव भाई... आपके लिए।", "Rajeev bhai, aapke liye.", "You, Rajeev bhai."),
  ],

  run: [
    L("run1", 0.02, 0.14, "दो हज़ार चौबीस। मिट्टी का घर। लाल दरवाज़ा। एक बल्ब।", "2024. Mitti ka ghar. Laal darwaza. Ek bulb.", "2024. A mud house. A red door. One bulb."),
    L("run2", 0.16, 0.29, "यहीं मैंने एक मिनट की थ्रिलर बनाई थी। नाम है... एस्केप।", "Yahin maine ek minute ki thriller banayi thi. Naam hai Escape.", "I made a one-minute thriller here. It's called Escape."),
    L("run3", 0.31, 0.44, "अट्ठाईस व्यूज़ आए। आधे तो मेरे ही होंगे।", "28 views aaye. Aadhe toh mere hi honge.", "It got 28 views. Half of those are probably me."),
    L("run4", 0.46, 0.6, "कहानी सिंपल है। एक आदमी आता है, पर्ची रखता है, और चला जाता है।", "Kahani simple hai. Ek aadmi aata hai, parchi rakhta hai, aur chala jaata hai.", "Simple story. A man comes in, leaves a note, and goes."),
    L("run5", 0.62, 0.77, "दूसरा आदमी, पर्ची खोलता है।", "Doosra aadmi parchi kholta hai.", "Another man opens it."),
    L("run6", 0.83, 0.96, "लिखा है... भाग!", "Likha hai: bhaag!", "It says: run!"),
  ],

  note: [
    L("note1", 0.1, 0.28, "फिर आपने भी एक पर्ची छोड़ी।", "Phir aapne bhi ek parchi chhodi.", "Then you left a note too."),
    L("note2", 0.33, 0.56, "क्रिएटिविटी मैटर्स मोर, दैन एक्सपीरियंस।", "“Creativity matters more than experience!”", "“Creativity matters more than experience!”"),
    L("note3", 0.62, 0.79, "इस पर्ची पे, भाग नहीं लिखा था। तो मैं रुक गया।", "Is parchi pe “bhaag” nahi likha tha. Toh main ruk gaya.", "This one didn't say run. So I stayed."),
    L("note4", 0.81, 0.95, "सीवी नहीं भेजा। ये फ़िल्म बना दी।", "CV nahi bheja. Ye film bana di.", "I didn't send a CV. I made you a film."),
  ],

  title: [L("title1", 0.56, 0.86, "जोहार, राजीव भाई। मैं विनोद।", "Johar, Rajeev bhai. Main Vinod.", "Johar, Rajeev bhai. I'm Vinod.")],

  find: [
    L("find1", 0.02, 0.18, "इस फ़ोटो में कहीं मैं हूँ। चौदह साल का। ढूँढो।", "Is photo mein kahin main hoon, 14 saal ka. Dhoondho.", "Somewhere in this photo, I'm 14. Find me."),
    L("find2", 0.22, 0.36, "सबसे लेफ़्ट। कॉटन कैंडी वाली टी-शर्ट। कॉन्फ़िडेंस... ज़ीरो।", "Sabse left. Cotton Candy wali T-shirt. Confidence: zero.", "Far left. Cotton Candy T-shirt. Confidence: zero."),
    L("find3", 0.38, 0.52, "दो हज़ार अठारह। जियोग्राफ़ी वाले सर को, यूट्यूब चैनल चाहिए था।", "2018. Geography wale sir ko YouTube channel chahiye tha.", "2018. Our geography sir wanted a YouTube channel."),
    L("find4", 0.54, 0.66, "तो हमने बना दिया। लाइट, कैमरा, एडिट, सब ख़ुद।", "Toh humne bana diya. Light, camera, edit, sab khud.", "So we built one. Lights, camera, edit, all by ourselves."),
    L("find5", 0.68, 0.79, "वहीं से आदत लगी... फ़्रेम के कोने में खड़े रहने की।", "Wahin se aadat lagi, frame ke kone mein khade rehne ki.", "That's where I got used to standing at the edge of the frame."),
    L("find6", 0.84, 0.97, "आठ साल बाद। थोड़ा सा, ग्लो-अप हुआ है।", "8 saal baad. Thoda sa glow-up hua hai.", "Eight years later. A small glow-up."),
  ],

  take_code: [
    L("code1", 0.05, 0.46, "क्लास बारह। स्टार्टअप करना था, तो वेबसाइट बनाना सीख लिया।", "Class 12. Startup karna tha, toh website banana seekh liya.", "Class 12. I wanted a startup, so I learned to build websites."),
    L("code2", 0.5, 0.94, "स्टार्टअप डूब गए। कोडिंग रह गई। और कैमरा... ऑन ही रहा।", "Startup doob gaye. Coding reh gayi. Aur camera on hi raha.", "The startups sank. The coding stayed. And the camera was always on."),
  ],

  take_meme: [
    L("meme1", 0.03, 0.15, "फिर एक मीम पेज बनाया। नाम... आलसी कौआ।", "Phir ek meme page banaya. Naam: Aalsi Kauaa.", "Then I made a meme page. Name: Aalsi Kauaa, the lazy crow."),
    L("meme2", 0.17, 0.3, "हर रील पे, चार हज़ार व्यूज़। रोज़।", "Har reel pe chaar hazaar views. Roz.", "Four thousand views a reel. Every day."),
    L("meme3", 0.33, 0.56, "फिर एक रील उड़ गई। एक करोड़... चौवन लाख व्यूज़!", "Phir ek reel udd gayi. 1 crore 54 lakh views!", "Then one reel took off. 1.54 crore views!"),
    L("meme4", 0.59, 0.79, "बावन दिन, चार रील्स, तीन करोड़ व्यूज़। क्लिप अक्सर दूसरों के थे, क्रेडिट के साथ। नज़र मेरी थी।", "52 din, 4 reels, 3 crore views. Clip aksar doosron ke the, credit ke saath. Nazar meri thi.", "52 days, four reels, 3 crore views. The clips were often other people's, with credit. The eye was mine."),
    L("meme5", 0.82, 0.96, "फिर पेज बंद कर दिया। कौआ, सच में आलसी निकला।", "Phir page band kar diya. Kauaa sach mein aalsi nikla.", "Then I shut the page. The crow really was lazy."),
  ],

  take_app: [
    L("app1", 0.05, 0.32, "फिर एक ऐप बनाया। और उसकी, बीस मिनट की डॉक्यूमेंट्री भी।", "Phir ek app banaya. Aur uski 20 minute ki documentary bhi.", "Then I built an app. And a 20-minute documentary about it."),
    L("app2", 0.35, 0.65, "बिजली गई। कोड टूटा। मैंने कैमरे से पूछा... छोड़ दूँ क्या?", "Bijli gayi. Code toota. Maine camera se poocha: chhod doon kya?", "The power went. The code broke. I asked the camera: should I quit?"),
    L("app3", 0.69, 0.93, "सत्तासीवें डिप्लॉयमेंट पे... लाइव हो गया।", "87ve deployment pe live ho gaya.", "It went live on the 87th deployment."),
  ],

  take_job: [
    L("job1", 0.04, 0.55, "एच सी एल टेक में मौक़ा मिला। कैमरे के सामने बोला, इंजीनियर बनना है... या शायद, फ़िल्ममेकर।", "HCLTech mein mauka mila. Camera ke saamne bola: engineer banna hai… ya shayad filmmaker.", "I got into HCLTech. I told the camera: I want to be an engineer… or maybe a filmmaker."),
    L("job2", 0.6, 0.92, "इंजीनियर वाले पार्ट से... रिज़ाइन कर दिया।", "Engineer wale part se resign kar diya.", "I resigned from the engineer part."),
  ],

  take_phone: [L("phone1", 0.08, 0.78, "जेब में सस्ता फ़ोन था। तो फ़ोटो भी।", "Jeb mein sasta phone tha. Toh photo bhi.", "I had a cheap phone in my pocket. So, photos too.")],

  take_live: [
    L("live1", 0.04, 0.46, "घर से फ़्रीलांस किया। कोड, कोल्ड कॉल, बी जी एम आई... सब लाइव स्ट्रीम किया।", "Ghar se freelance kiya. Code, cold calls, BGMI, sab live stream kiya.", "I freelanced from home. Code, cold calls, BGMI, I streamed it all."),
    L("live2", 0.51, 0.88, "एक सौ एक स्ट्रीम्स। देखने वाले... पाँच।", "101 streams. Dekhne wale: paanch.", "101 streams. People watching: five."),
  ],

  take_speed: [
    L("speed1", 0.03, 0.42, "फिर आई शो स्पीड के क्लिप्स काटे। चार दिन में, चौवन हज़ार व्यूज़। चैनल पे सब्सक्राइबर थे, ढाई सौ।", "Phir IShowSpeed ke clips kaate. 4 din mein 54,000 views. Channel pe subscribers the 250.", "Then I clipped IShowSpeed. 54,000 views in four days, on a channel with 250 subscribers."),
    L("speed2", 0.46, 0.68, "अगले आठ शॉर्ट्स? टोटल... सत्रह व्यूज़।", "Agle aath Shorts? Total: 17 views.", "The next eight Shorts? 17 views. In total."),
    L("speed3", 0.72, 0.94, "तो हिट और फ़्लॉप, दोनों की फ़ीलिंग पता है।", "Toh hit aur flop, dono ki feeling pata hai.", "So I know how both feel."),
  ],

  take_end: [L("end1", 0.22, 0.9, "मैं डेवलपर बनने की कोशिश करता रहा। और कैमरा... पीछे-पीछे आता रहा।", "Main developer banne ki koshish karta raha. Aur camera peeche-peeche aata raha.", "I kept trying to become a developer. And the camera kept following me.")],

  interval: [L("interval1", 0.14, 0.84, "इंटरवल! चाय समोसा ले आओ। दूसरा हाफ़... आपके बारे में है।", "Interval! Chai-samosa le aao. Doosra half aapke baare mein hai.", "Interval! Get your chai and samosa. The second half is about you.")],

  dots: [
    L("dots1", 0.03, 0.14, "ये आपके, दो सौ इक्कीस वीडियोज़ हैं। हर डॉट, एक वीडियो।", "Ye aapke 221 videos hain. Har dot, ek video.", "These are your 221 videos. Every dot is one."),
    L("dots2", 0.17, 0.31, "पहले सौ में से छप्पन... हज़ार व्यूज़ भी पार नहीं कर पाए।", "Pehle sau mein se 56, hazaar views bhi paar nahi kar paye.", "Of the first hundred, 56 never crossed 1,000 views."),
    L("dots3", 0.34, 0.47, "आपने सौ वीडियो डाले, देखने वाला कोई नहीं। मैंने एक सौ एक स्ट्रीम किए... वही हाल।", "Aapne sau video daale, dekhne wala koi nahi. Maine 101 stream kiye, wahi haal.", "You uploaded a hundred videos to almost nobody. I did 101 streams. Same story."),
    L("dots4", 0.49, 0.57, "बीमारी, सेम है।", "Bimaari same hai.", "Same disease."),
    L("dots5", 0.6, 0.76, "फिर आया, दो हज़ार छब्बीस। सिर्फ़ तेरह वीडियो। चौरासी लाख व्यूज़!", "Phir aaya 2026. Sirf 13 video. 84 lakh views!", "Then came 2026. Just 13 videos. 84 lakh views!"),
    L("dots6", 0.79, 0.96, "पूरे चैनल के लगभग आधे व्यूज़... एक ही साल में।", "Poore channel ke lagbhag aadhe views, ek hi saal mein.", "Almost half of all your channel's views, in one year."),
  ],

  love: [
    L("love1", 0.03, 0.17, "ये लाइक्स हैं। एक वीडियो। एक नदी।", "Ye likes hain. Ek video, ek nadi.", "These are likes. One video, about one river."),
    L("love2", 0.21, 0.4, "और ये बाकी बारह वीडियोज़ के लाइक्स हैं। सब मिलाकर।", "Aur ye baaki 12 videos ke likes hain, sab milakar.", "And these are the likes on your other 12 videos, all added up."),
    L("love3", 0.44, 0.58, "प्रैंक लोग देखते हैं। नदी से... उन्हें प्यार है।", "Prank log dekhte hain. Nadi se unhe pyaar hai.", "People watch the pranks. They love the river."),
    L("love4", 0.63, 0.78, "उसके नीचे, दो शब्द का एक कमेंट है। सात हज़ार लाइक्स।", "Uske neeche do shabd ka ek comment hai. 7,000 likes.", "Under it there's a comment, two words long. 7,000 likes."),
    L("love5", 0.82, 0.97, "काम सरकार का था, किया आपने। तो पब्लिक ने आपको ही... सरकारी बना दिया।", "Kaam sarkar ka tha, kiya aapne. Toh public ne aapko hi sarkari bana diya.", "It was the government's job, and you did it. So the public made you the government."),
  ],

  notes: [
    L("notes0", 0.01, 0.11, "अब तीन बातें... जो दोस्त नहीं बोलते।", "Ab teen baatein, jo dost nahi bolte.", "Now three things your friends won't tell you."),
    L("notes1", 0.14, 0.37, "एक। स्कूल वाली वीडियो में आपने ख़ुद लिखा था, इंस्पायर्ड बाय मैक। ईमानदारी। पर कमेंट्स में, अब भी मैक का नाम है।", "Ek. School wali video mein aapne khud likha tha: inspired by Mack. Imaandaari. Par comments mein ab bhi Mack ka naam hai.", "One. On the school video you wrote it yourself: inspired by Mack. Honest. But the comments are still saying Mack's name."),
    L("notes2", 0.41, 0.64, "दो। झरिया वाली डॉक्यूमेंट्री, कमाल की थी। उसका टाइटल... नहीं।", "Do. Jharia wali documentary kamaal ki thi. Uska title nahi.", "Two. The Jharia documentary was brilliant. Its title wasn't."),
    L("notes3", 0.68, 0.95, "तीन। बस वाली वीडियो पे दस लाख व्यूज़, और शॉर्ट सिर्फ़ एक। बाकी क्लिप्स... मुझे काटने दो।", "Teen. Bus wali video pe 10 lakh views, aur Short sirf ek. Baaki clips mujhe kaatne do.", "Three. 10 lakh views on the bus video, and only one Short. Let me cut the rest."),
  ],

  files: [
    L("files0", 0.004, 0.056, "अब आप ऑफ़िसर हो, और मैं फ़ाइल लाया हूँ। अप्रूव करो... या रिजेक्ट।", "Ab aap officer ho, aur main file laya hoon. Approve karo, ya reject.", "Now you're the officer and I've brought the files. Approve them, or reject them."),
    L("file1", 0.076, 0.175, "शर्ट पे लिखा है, नॉट पुलिस। फिर भी कितने लोग बात मानेंगे?", "Shirt pe likha hai NOT POLICE. Phir bhi kitne log baat maanenge?", "The shirt says NOT POLICE. How many people obey it anyway?"),
    L("file2", 0.209, 0.308, "गाँव में नक़ली बस स्टॉप बनाओ। देखो, असली बस रुकती है या नहीं।", "Gaon mein nakli bus stop banao. Dekho, asli bus rukti hai ya nahi.", "Build a fake bus stop in a village. See if a real bus stops."),
    L("file3", 0.342, 0.442, "जामताड़ा से फ़ोन आएगा। पर पैसे लेने नहीं... देने के लिए।", "Jamtara se phone aayega. Par paise lene nahi, dene ke liye.", "A call from Jamtara. Not to take your money. To give you some."),
    L("file4", 0.476, 0.575, "सफ़ेद कुर्ता, काला चश्मा। पाँच फ़ंक्शन में घुसो... बिना बुलाए चीफ़ गेस्ट।", "Safed kurta, kaala chashma. Paanch function mein ghuso, bina bulaye chief guest.", "White kurta, dark glasses. Walk into five functions as the chief guest nobody invited."),
    L("file5", 0.609, 0.708, "राँची में सब बोलते हैं, मैं माही को जानता हूँ। चलो, चेक करते हैं।", "Ranchi mein sab bolte hain, main Mahi ko jaanta hoon. Chalo, check karte hain.", "Everyone in Ranchi says they know Mahi. Let's check."),
    L("file6", 0.742, 0.842, "एक सरकारी ऑफ़िस खोलो, जहाँ सच में काम होता है। आज ही।", "Ek sarkari office kholo, jahan sach mein kaam hota hai. Aaj hi.", "Open a government office where the work actually gets done. Today."),
    L("files9", 0.89, 0.985, "और आइडियाज़, अलमारी में हैं। जो अप्रूव करोगे, वहीं से शुरू।", "Aur ideas almari mein hain. Jo approve karoge, wahin se shuru.", "There are more ideas in the almirah. Whatever you approve, we start there."),
  ],

  why: [
    L("why1", 0.04, 0.3, "अब लंबा प्लान। आप यहाँ हो... एक लाख, उन्नीस हज़ार। जाना यहाँ है... दस लाख।", "Ab lamba plan. Aap yahan ho: 1 lakh 19 hazaar. Jaana yahan hai: 10 lakh.", "Now the long plan. You're here: 1.19 lakh. We're going here: 10 lakh."),
    L("why2", 0.33, 0.49, "बीच में हैं, सौ स्टेप। इसलिए... साँप सीढ़ी।", "Beech mein hain sau step. Isliye, saanp-seedhi.", "In between, a hundred steps. So: snakes and ladders."),
    L("why3", 0.52, 0.7, "सही स्टेप, तो सीढ़ी। ग़लती की... तो साँप।", "Sahi step, toh seedhi. Galti ki, toh saanp.", "A right step is a ladder. A mistake is a snake."),
    L("why4", 0.74, 0.96, "समझ नहीं आया? छोड़ो, स्किप कर दो। ये पार्ट... हायर करने के बाद मिलेगा।", "Samajh nahi aaya? Chhodo, skip kar do. Ye part hire karne ke baad milega.", "Didn't get it? Leave it, skip it. You get this part after you hire me."),
  ],

  board: [
    L("board1", 0.03, 0.27, "पहले दस स्टेप, आज रात हो जाएँगे। मुफ़्त में।", "Pehle das step aaj raat ho jaayenge. Muft mein.", "The first ten steps take one night. Free."),
    L("board2", 0.31, 0.66, "फिर क्लिप्स। फिर लाइव। फिर नागपुरी गाने वाले। और फिर... पागल आइडियाज़।", "Phir clips. Phir live. Phir Nagpuri gaane wale. Aur phir paagal ideas.", "Then clips. Then live streams. Then the Nagpuri singers. And then the crazy ideas."),
    L("board3", 0.71, 0.96, "सौवाँ स्टेप... दस लाख। प्लान आपका है। हायर ना करो, तब भी।", "Sauva step: 10 lakh. Plan aapka hai, hire na karo tab bhi.", "Step 100: 10 lakh. The plan is yours, even if you don't hire me."),
  ],

  crew: [
    L("crew1", 0.05, 0.36, "मैंने आपकी लास्ट वीडियो के क्रेडिट्स पढ़े। डायरेक्टर, कैमरा, ड्रोन, राइटर, एडिटर।", "Maine aapki last video ke credits padhe. Director, camera, drone, writer, editor.", "I read the credits on your last video. Director, camera, drone, writer, editor."),
    L("crew2", 0.52, 0.72, "पूरी टीम है। बस... एक लाइन ख़ाली है।", "Poori team hai. Bas ek line khaali hai.", "It's a full team. Only one line is empty."),
    L("crew3", 0.78, 0.9, "मेरा नाम... लिख दोगे?", "Mera naam likh doge?", "Will you write my name there?"),
  ],

  yes: [
    {
      ...L("yes1", 0.05, 0.2, "तो... कब आना है?", "Toh, kab aana hai?", "So, when do I come?"),
      alt: { id: "yes1b", say: "सोचना हो, तो सोच लो। मैं यहीं हूँ।", hi: "Sochna ho, toh soch lo. Main yahin hoon.", en: "Think about it if you want. I'm right here." },
    },
    L("yes2", 0.25, 0.48, "सबसे लेफ़्ट से... बीच तक। बस, यही फ़िल्म है।", "Sabse left se, beech tak. Bas yahi film hai.", "From the far left to the middle. That's the whole film."),
    L("yes3", 0.55, 0.88, "राँची शिफ़्ट हो जाऊँगा। फ़ोन, ईमेल, इंस्टाग्राम... सब यहीं है।", "Ranchi shift ho jaunga. Phone, email, Instagram, sab yahin hai.", "I'll move to Ranchi. My phone, email and Instagram are all right here."),
  ],

  roll: [L("roll1", 0.77, 0.87, "उधर... हर इंडियन पापा।", "Udhar, har Indian papa:", "Meanwhile, every Indian father:")],

  post: [
    L("post1", 0.6, 0.76, "आलसी कौआ... वापस आएगा।", "Aalsi Kauaa wapas aayega.", "Aalsi Kauaa will return."),
    L("post2", 0.82, 0.95, "बाकी सब ठीक?", "Baaki sab thik?", "Everything else okay?"),
  ],
};

export const ALL_LINES = Object.entries(SCRIPT).flatMap(([scene, lines]) => lines.map((l) => ({ scene, ...l })));
