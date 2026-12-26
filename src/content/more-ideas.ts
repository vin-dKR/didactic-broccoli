/** The almirah: short ideas, no storyboard yet. Approve the good ones, throw out the rest.
    Costs are rough estimates in rupees. */
export const KINDS = {
  prank: { name: "Pranks", c: "#d8432c" },
  sarkari: { name: "Government Youtuber", c: "#1c7a4b" },
  heart: { name: "From the heart", c: "#c9415c" },
  test: { name: "Experiments", c: "#2f7fb5" },
} as const;
export type Kind = keyof typeof KINDS;
export type Small = { id: string; kind: Kind; title: string; what: string; cost: number };

export const MORE: Small[] = [
  { id: "m-hotel-maa", kind: "prank", cost: 12000, title: "I Opened a Restaurant Run by Angry Moms", what: "Hotel Maa. No menu, you eat what's cooked. Phone in the basket, second helping is compulsory, and she will ask about your marriage. The bill says: “Money? From you?”" },
  { id: "m-auto-air", kind: "prank", cost: 10000, title: "I Turned an Auto Into an Airline", what: "Boarding pass, safety demo, window seat, one samosa. Every pothole is announced as turbulence. “Ladies and gentlemen, we have begun our descent into Ratu Road.”" },
  { id: "m-groom-shop", kind: "prank", cost: 8000, title: "I Opened a Shop That Sells Grooms", what: "Price tags: engineer ₹15 lakh, government job ₹40 lakh, YouTuber free with a ring light. People laugh, then start bargaining. The last tag says “not for sale”. A comedy that quietly kills dowry." },
  { id: "m-var", kind: "prank", cost: 2000, title: "I Refereed Street Arguments With a Red Card", what: "Whistle, shorts, red card. The auto driver says ₹150, the passenger says ₹60? Stop the game, check VAR on a phone, give the decision. The loser buys the chai." },
  { id: "m-statue", kind: "prank", cost: 4000, title: "I Became a Statue. How Long Until Someone Garlands Me?", what: "Painted gold, on an empty pedestal, with a very serious plaque. A timer runs. First selfie, first pranam, first garland. Then the statue sneezes." },
  { id: "m-gym", kind: "prank", cost: 12000, title: "Gym Bros Paid Me to Build a School Wall", what: "“Ranchi's first Functional Strength Camp.” Brick press, cement curl, wheelbarrow sprint. Nobody asks why the weights are turning into a wall. Then the school kids come out and clap." },
  { id: "m-33", kind: "prank", cost: 12000, title: "I Put the 33% Student on a Coaching Billboard", what: "Toppers get hoardings. This time the boy who passed with exactly 33 gets one: garland, sweets, a press conference. Then we show what he is actually brilliant at." },
  { id: "m-band", kind: "prank", cost: 9000, title: "I Hired a Wedding Band for People's Tiny Wins", what: "A full band hides round the corner. Somebody finds parking. Somebody gets the window seat. Somebody's Aadhaar finally has the right name. Band! Flowers! Dance!" },
  { id: "m-box", kind: "prank", cost: 6000, title: "I Made a Complaint Box That Answers Back", what: "A steel box in the market that says “Complaints”. Drop one in and it sighs, argues and asks follow-up questions. At night we open it and actually fix three of them." },

  { id: "m-dogs", kind: "sarkari", cost: 8000, title: "I Gave 20 Street Dogs Government Jobs", what: "Interview, medical, joining letter, ID card. Post: Night Guard, Grade D. The uniform is a reflective collar, so cars can see them after dark. Salary day is the best scene: biscuits, in a queue." },
  { id: "m-parcel", kind: "sarkari", cost: 6000, title: "This Village Never Got a Parcel. I Ordered One.", what: "Ask the oldest woman in the village what she wants. Order it online. Follow the box: warehouse, truck, bike, and the last 8 km no delivery boy will do. So you do it." },
  { id: "m-google", kind: "sarkari", cost: 2000, title: "This Village Has No Internet. I Became Their Google.", what: "They ask, you run up the hill for signal and come back with the answer. Loading time: 22 minutes. It's funny until somebody asks, “When is my son coming home?”" },
  { id: "m-1star", kind: "sarkari", cost: 10000, title: "I Went to Every 1-Star Place in Ranchi and Fixed One Thing", what: "The worst-rated dhaba, toilet, cinema and waiting room in the city. Read the angry review out loud, fix exactly that, and leave a new review." },
  { id: "m-umbrella", kind: "sarkari", cost: 15000, title: "I Left 100 Umbrellas in Ranchi. How Many Came Back?", what: "Monsoon. Bus stands, hospital gates, colleges. Each one says “take me, bring me back”. Count them after seven days. Which part of the city is the most honest?" },
  { id: "m-relatives", kind: "sarkari", cost: 10000, title: "I Sent 50 Fake Relatives to an Old-Age Home", what: "Loud, hungry, nosy. “Kitne patle ho gaye!” They fight over chairs, hand out sweets and refuse to leave. For one day the quietest house in the city sounds like a wedding." },
  { id: "m-mall", kind: "sarkari", cost: 10000, title: "I Turned a Cobbler's Box Into a Shopping Mall", what: "Security check, parking token, a food court with one chaiwala, and an AC that is a friend with a hand fan. Grand opening sale. Count his earnings before and after." },
  { id: "m-press", kind: "sarkari", cost: 5000, title: "30 Fake Reporters vs One Broken Hand Pump", what: "Thirty friends, flashing cameras, and mics that clearly say NOT A NEWS CHANNEL. They surround one broken hand pump and ask it questions. A timer runs: how long until somebody important comes and fixes it?" },

  { id: "m-photo", kind: "heart", cost: 6000, title: "She Is 80. This Is Her First Photo.", what: "A chair, a bedsheet, a camera and a small printer. Find elders who have never held a picture of themselves. Shoot, print, hand it over. Then say nothing and film the face." },
  { id: "m-note10", kind: "heart", cost: 3000, title: "I Followed One ₹10 Note for 7 Days", what: "Buy a chai with it. Now follow the note: chaiwala, barber, flower seller, temple. It's a documentary about your city, and the hero is a piece of paper." },
  { id: "m-england", kind: "heart", cost: 15000, title: "This Town in Jharkhand Was Once Little England", what: "McCluskieganj, about 60 km from Ranchi. Old bungalows, a handful of families left. Host the biggest tea party it has seen in decades, and let them tell the story." },
  { id: "m-blind", kind: "heart", cost: 2000, title: "A Blind Man Gave Me a Tour of My Own City", what: "You wear the blindfold, he leads. He knows the lane by its smell and the shop by its shutter. By evening you realise you never really saw Ranchi." },
  { id: "m-letters", kind: "heart", cost: 5000, title: "I Became a Postman for Letters Nobody Sent", what: "A red box: “Write the letter you never sent.” Read them, pick one, get on a bike and deliver it by hand, however far it is." },
  { id: "m-weather", kind: "heart", cost: 1500, title: "My Grandfather vs Google Weather. 7 Days.", what: "He looks at ants and clouds. Google looks at satellites. Both predict every morning, and every evening we check. The loser washes the winner's clothes." },
  { id: "m-dadi", kind: "heart", cost: 500, title: "My Dadi Directed This Video. I Couldn't Say No.", what: "She picks the location, the costume, the dialogue and the final cut. “Itna patla kyun ho? Cut. Pehle khana.” Zero budget, and everyone sends it to their own dadi." },

  { id: "m-olympics", kind: "test", cost: 10000, title: "India's First Aalsi Olympics", what: "Longest nap, slowest roti, fewest steps in a day. The commentary is a whisper so nobody wakes up. The gold medal goes to the man who registered and never came." },
  { id: "m-school", kind: "test", cost: 5000, title: "Parents Went Back to School. Their Kids Were the Teachers.", what: "Attendance, homework, “where is your tie?” Subject one is UPI, subject two is Instagram. Then a parent-teacher meeting in reverse: the kids complain about the marks." },
  { id: "m-premiere", kind: "test", cost: 25000, title: "Kids Made a Film in One Day. I Gave It a Real Premiere.", what: "Ten village kids, one phone, no adult help. The next morning: red carpet, paparazzi, critics, and their film on a real cinema screen." },
  { id: "m-100shots", kind: "test", cost: 2000, title: "100 Subscribers Shot This Film. Nobody Knew the Story.", what: "Everyone gets one instruction: “open a door and look scared”. They film it wherever they are. You cut 100 shots into one thriller and premiere it live." },
  { id: "m-beach", kind: "test", cost: 25000, title: "Ranchi Has No Beach. So I Built One.", what: "Sand, umbrellas, a lifeguard with nothing to do, and six friends making waves with a plank. Open for one Sunday. The entry ticket is one bag of litter." },
  { id: "m-chowk", kind: "test", cost: 3000, title: "An MBA, an Engineer and I Went to Labour Chowk", what: "6 am, old clothes, no introductions. Who gets hired first, and for how much? At night, put the day's pay next to the price of the degree." },
  { id: "m-nagpuri", kind: "test", cost: 2000, title: "I Spoke Only Nagpuri for 24 Hours", what: "Bank, mall, five-star hotel, call centre. Not one word of Hindi or English. Everybody who answers in Nagpuri gets a box of mithai. Count the boxes at the end." },
  { id: "m-kirana", kind: "test", cost: 3000, title: "Kirana Uncle vs the 10-Minute App", what: "Same list, same address, same second. On one side an app. On the other, uncle's nephew on a cycle with one brake. Ten rounds, live commentary." },
  { id: "m-trailer", kind: "test", cost: 7000, title: "I Made a Bollywood Trailer for a Golgappa Wala", what: "Slow motion, thunder, “ek aadmi… ek thela…” Shot like a ₹100 crore film and projected on a wall in his own market at night. Then we watch the queue." },
  { id: "m-100kids", kind: "test", cost: 15000, title: "11 Club Cricketers vs 100 School Kids", what: "One pitch, 100 fielders, no gaps. Can real players score 30? The kids plan it like a war, and that meeting is the funniest scene." },
];
