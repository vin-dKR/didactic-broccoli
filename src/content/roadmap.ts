/* The 1-to-100 plan. Ten rows of ten. Every tenth step is the big one of its row. */

export type Row = { name: string; when: string; c: string };

export const ROWS: Row[] = [
  { name: "Tonight",            when: "One evening, ₹0",        c: "#f2c14e" },
  { name: "The clip machine",   when: "Weeks 1 to 4",           c: "#ef8a4c" },
  { name: "Sleeper cells",      when: "Month 2",                c: "#e2605a" },
  { name: "Always live",        when: "Months 2 and 3",         c: "#d0507e" },
  { name: "Only-Rajeev ideas",  when: "Months 3 and 4",         c: "#9d5a9e" },
  { name: "The singers",        when: "Months 4 and 5",         c: "#6a67ad" },
  { name: "The creators",       when: "Months 5 and 6",         c: "#4a86b4" },
  { name: "Team and money",     when: "Alongside everything",   c: "#3f9c97" },
  { name: "24 zile, 24 din",    when: "Months 7 to 9",          c: "#5fa865" },
  { name: "Ten lakh",           when: "Months 10 to 12",        c: "#a9b84a" }
];

/** one plain line for each row, for people who will never read the hundred steps */
export const STAGES = [
  "Better titles, better thumbnails, and links between your videos.",
  "Every long video gets cut into ten short ones.",
  "Fan pages post your clips everywhere and get paid by the view.",
  "Go live every week, so the fans never drift away.",
  "Make the videos only you can make. Like the files you just saw.",
  "Nagpuri singers get crores of views. Stand next to them.",
  "Five creators, one challenge, five audiences.",
  "T-shirts, members, and a small team that doesn't burn out.",
  "24 districts in 24 days. One big season everyone waits for.",
  "The gold button. Then a video about the first hundred views.",
];

/* [title, detail, source key(s) or ""] */
export type Step = [title: string, detail: string, ref: string];

export const STEPS: Step[] = [
  /* 1-10 */
  ["Rename the documentary", "Your Jharia film has a 5.3% like rate, better than every prank this year, and the fewest views of the year. Try “This City Has Been On Fire For 110 Years”.", "jharia"],
  ["Test three titles, three thumbnails", "YouTube Studio on a computer runs the test itself and picks the winner by watch time. Start with the documentary, then do it on every upload.", "abtest"],
  ["Link every Short to its long video", "There are 82 Shorts on the channel. In Studio, each one can carry a clickable Related Video. That's 82 doors into your long videos.", "related"],
  ["Point your hits at each other", "End screens: Raid to River, River to the documentary, Bus to School. Nobody should finish a big video of yours and land on someone else.", ""],
  ["Make the “Government Youtuber” playlist", "River, Raid, Girls' Safety, the documentary. Put it first on the channel page.", ""],
  ["Say what you do in one line", "The banner has two seconds to answer “why subscribe?”. My try: Rajeev does the government's job.", ""],
  ["Cut a 40-second channel trailer", "River before and after, the Raid kitchens, the bus doors closing. It's for people who arrive from one video and don't know the rest.", ""],
  ["Update the scoreboard", "Your About page still says “1K - 23/12/2022”. You're at 1.19 lakh. People enjoy watching a number climb.", ""],
  ["Dub the river into English", "YouTube can auto-dub Hindi videos into English and Bengali. Set it to publish manually and listen first. A river needs very little translation.", "dub"],
  ["Ask for the Hype", "3,800 people liked a comment asking where your Hype button was. India has it, channels under 5 lakh qualify, and viewers get it only for a video's first 7 days. Ask inside the video.", "hype"],

  /* 11-20 */
  ["Cut ten Shorts from each big video", "Raid, River, School, Bus, Girls' Safety. That's 50 Shorts without touching a camera.", ""],
  ["Start on the punch", "The first frame is the moment itself: the whistle, the stopped bus, the kitchen door. Setup comes after, if at all.", ""],
  ["Subtitle everything, big", "Hinglish, two or three words at a time. It has to work on mute in a shared auto.", ""],
  ["Cut every clip three ways", "Same moment, three different first seconds. Try them as Instagram trial reels, which go to non-followers first. Post the winner.", "trial"],
  ["Post the winner everywhere", "Shorts, Reels, Facebook. One edit, three shelves.", ""],
  ["One clip a day, same time", "You've already trained people to expect 6 PM. Use it daily.", ""],
  ["End on a question", "Something people must answer in the comments. Would you have stopped the bus?", ""],
  ["Keep a hook sheet", "Every clip, its first line, views at 24 hours, how many swiped away. After 30 clips the sheet tells you what the next 30 should be.", ""],
  ["Turn comments into clips", "Answer a real comment with a 15-second video. “Scripted hai kya?” alone is ten clips.", ""],
  ["30 clips in 30 days", "Your bus Short did 25K on a channel of 1.19 lakh. I did 25K on a channel of 250. The target: beat both, as an average.", ""],

  /* 21-30 */
  ["Name the army", "Sleeper cells. One per district, 24 in total. Ordinary fans by day, editors by night.", ""],
  ["Open a clip room", "One Discord or Telegram where the raw footage lands soon after every upload.", ""],
  ["Hand out the good parts", "Ten timestamps per video, with one line on why each works. Make it easier to clip you than to clip anyone else.", ""],
  ["Write one page of rules", "Tag the channel, link the full video, no fake titles, no faces of people who said no.", ""],
  ["Pay per view", "Set a monthly pot and a rate per 1,000 views. On one big marketplace the going rate is around $1. With your own fans you can start much smaller.", "clipdata"],
  ["Know why they need your money", "YouTube doesn't monetise channels that only repost clips, even with your permission. Your pot is their salary. Their clips are your ads.", "reused"],
  ["Be the Hindi campaign", "On 30 November 2026 that same marketplace couldn't find a single Hindi clipping campaign to list. The shelf is empty.", "clipindia"],
  ["Run a weekly clip war", "Same ten seconds, everyone edits it, the winner goes on your main channel with credit. You've already done this with thumbnails.", ""],
  ["Promote from the army", "The best clipper of the month gets paid work. That's your next editor, already trained on your face.", ""],
  ["Operation 6 PM", "24 cells, one clip, the same minute. One evening when Jharkhand can't scroll past you.", ""],

  /* 31-40 */
  ["Fix two live nights", "Say Wednesday and Sunday, 8 PM. A fan base is a habit before it's a number.", ""],
  ["Go live where your people are", "Your 1.19 lakh are on YouTube. Stream there too, if your Kick terms allow it.", ""],
  ["Stream wide and tall", "YouTube has been rolling out horizontal and vertical lives together with one shared chat, so the Shorts feed can find you too. Check if your account has it.", "live"],
  ["Rehearse off air", "YouTube lets you practise before going live. Fix the mic there, not in front of 500 people.", "live"],
  ["Show one: Sarkari Helpline", "People call in with one small problem from their mohalla. You pick one. That's the next video. The audience writes the channel.", ""],
  ["Show two: Scripted hai kya?", "A week after every upload, play the raw uncut footage and answer the doubters live.", ""],
  ["Show three: Chat drives my scooty", "Chat votes left or right at every turn for two hours. Somebody else drives. Nobody knows where you'll end up.", ""],
  ["Show four: Clip court", "Fans' clips and thumbnails go up, you stamp them approved or rejected, like in the Raid.", ""],
  ["Five clips by breakfast", "Every live becomes five clips the next morning. YouTube's AI highlights can draft them. A human picks.", "live"],
  ["24 hours, 24 problems", "One live stream. You can't go home until chat has helped you fix 24 small things in Ranchi.", ""],

  /* 41-50 */
  ["No remakes for 90 days", "584 people liked “Bro becoming mack”. Drop everyone else's formats for one quarter. Whatever is left is your style.", ""],
  ["Use the mother test", "If your mother can't repeat the title after hearing it once, it isn't an idea yet.", ""],
  ["Write twenty, shoot one", "Twenty titles and five thumbnail sketches before a single camera comes out.", ""],
  ["Shoot Not Police", "A shirt that says NOT POLICE, a whistle, and a whole city.", "idea:not-police"],
  ["Shoot the bus stop", "You hijacked a bus. Now build one a place to stop.", "idea:bus-stop"],
  ["Shoot Jamtara Calling", "The scariest phone call in India. This one pays you.", "idea:jamtara"],
  ["Shoot Chief Guest", "White kurta, garland, no invitation.", "idea:chief-guest"],
  ["Plan the flop first", "Decide on day one what happens if it fails on camera. A video that survives failure never needs a script.", ""],
  ["Upload the receipts", "Ten raw minutes on the second channel, within two days of every main video. The “scripted” argument ends itself.", ""],
  ["Open the sarkari office", "One desk, 25 tokens, everything solved by sunset. If it works once, it's a series.", "idea:sarkari-office"],

  /* 51-60 */
  ["Look where Jharkhand already is", "“Chudi Payal” has 24 crore views. That's one Nagpuri song, against 1.7 crore for your whole channel.", "songs"],
  ["Call Nitesh Kachhap", "Same surname as you. Three songs from the last couple of years, about 14 crore views between them. “Kachhap × Kachhap” is already a title.", "songs"],
  ["Swap lives for 24 hours", "He has to pull off a prank. You have to record a song. Both get uploaded, whatever happens.", ""],
  ["Put both names on it", "YouTube lets you add up to ten collaborators to one video, and tries to show it to everybody's audience.", "collab"],
  ["Own a sound", "Ten seconds of original Nagpuri hook for your intro. Every sleeper cell uses it. The sound becomes the ad.", ""],
  ["Be the backup dancer", "Join a real music video shoot as dancer number 14. Only the singer knows. How long before the director notices?", ""],
  ["Make a list of ten", "Kailash Munda and Anita Bara, Pankaj and Chinta Devi, Avinash Nayak, Kishan Inderjeet, Santosh Daswali. Ask ten, expect three.", "songs"],
  ["Own the festival weeks", "Your 2023 Sarhul vlog did 54K when the videos around it did 2 to 17K. Make one festival film a season, with a singer in it.", ""],
  ["Start a hook step", "One move a five-year-old can do. The singers start it, the cells spread it.", ""],
  ["The ten lakh song", "A Nagpuri track where the chorus is secretly “subscribe”, shot with crowds in all 24 districts.", ""],

  /* 61-70 */
  ["Map thirty creators", "Everyone within 300 km. Comedy, food, gaming, farming, news. Don't sort by size.", ""],
  ["Always trade two for one", "One video on their channel, one on yours, in the same week.", ""],
  ["Go into their world", "Be the worst contestant on a cooking channel. Let their audience decide if they like you.", ""],
  ["Let yourself get pranked", "Ask a smaller creator to prank you on their own channel. It's the cheapest new audience you'll ever get.", ""],
  ["Jharkhand vs Bihar", "Your comments already say “love from Bihar”. A friendly match, silly events, and the loser wears the other state's T-shirt.", ""],
  ["Five cameras, five uploads", "Invite five creators to one big project. Same day, five different videos, all pointing at yours.", ""],
  ["Cross the streams", "Two lives, two chats, one challenge. The losing chat has to subscribe to the other side.", ""],
  ["Start the group", "One WhatsApp group for Jharkhand creators. Sponsor rates, locations, who has a drone.", ""],
  ["Give someone a start", "Every month, one small creator gets 30 seconds in your video. They'll remember it for years.", ""],
  ["The one-day school", "24 creators, one broken school, one day, with the headmaster's permission. Every camera in the state in one place.", ""],

  /* 71-80 */
  ["Upload 48 hours early", "Your own posts mention four upload accidents in about five months: an age restriction, a take-down, a technical fault, one published by mistake. Upload private, let the checks finish, then schedule.", ""],
  ["Use a release checklist", "Title test, end screen, linked Shorts, pinned comment, Hype ask, sponsor check. Six ticks or it doesn't go out.", ""],
  ["Keep betting out", "Since 2025, advertising online money games is illegal in India, and YouTube doesn't allow sending viewers to uncertified gambling sites. No sponsor is worth the channel.", "gaming ytgamble"],
  ["Make a one-page media kit", "84 lakh long-form views in 2026 from 13 uploads. Most brands in Ranchi have no idea.", ""],
  ["Sell the problem, not the logo", "A paint company paints the bus stop. A cement company fixes the school step. The sponsor becomes part of the plot.", ""],
  ["Monday idea room", "Two hours, whole team, phones away. Twenty ideas in, one out.", ""],
  ["Build one edit kit", "Stamps, level cards, subtitles and sounds in a single folder. Every editor and every sleeper cell uses the same one.", ""],
  ["Give members a job", "You've already polled this. Members vote on the next token at the sarkari office and get their name on the wall.", ""],
  ["Sell the shirt", "NOT POLICE, printed in Ranchi. The merch is a scene from the video.", ""],
  ["A video that pays for itself", "Every rupee covered before the shoot, by a sponsor who is inside the story.", ""],

  /* 81-90 */
  ["Announce 24 zile, 24 din", "24 districts, 24 days, one problem fixed in each. One upload a day.", ""],
  ["Let districts nominate", "People pitch their problem on the live. The loudest district goes first.", ""],
  ["Cap the budget", "₹2,400 a day, shown on screen. The limit is the suspense.", ""],
  ["Keep one shape", "Problem in the morning, fix by sunset, stamp at 6 PM. By day three everyone should know how the show works.", ""],
  ["One creator and one singer per district", "That's 48 collabs in a month.", ""],
  ["Put up a scoreboard", "7 of 24. On screen, in every episode.", ""],
  ["Let one fail", "On camera, properly. Day 13 is a better episode if you lost on day 12.", ""],
  ["Halftime from the road", "A live interval on day 12, with every problem you couldn't fix.", ""],
  ["Learn from Ryan Trahan", "He did 50 US states in 50 days as a daily show, and it raised over $11 million for a children's hospital. I couldn't find anyone who has done it for Jharkhand.", "trahan"],
  ["Day 24, Ranchi", "Everyone you helped comes to you. One stage, live, 24 flags.", ""],

  /* 91-100 */
  ["Turn the season into a film", "One hour, one story, first shown in a real Ranchi cinema hall.", ""],
  ["Send it outside", "English dub, clean subtitles, and an email to every regional news desk.", "dub"],
  ["Go back to the river", "One year later, is the water still there? The most loved video you've made deserves a second part.", ""],
  ["Go back to the kitchens", "The ones that failed the Raid. This time they get a second chance.", ""],
  ["Do one honest live", "Real numbers. Money, flops, fights. People forgive almost anything except pretending.", ""],
  ["Rest for two weeks", "Bank four videos first. Tired people make remakes.", ""],
  ["Train an understudy", "For every role, including yours. A channel that needs you every minute can't grow.", ""],
  ["Count down together", "At 9.5 lakh, go live and stay live. Cells, singers, creators, all 24 districts on screen.", ""],
  ["Thank the first hundred", "The people who commented back when nobody did. Find them and call them.", ""],
  ["Ten lakh", "Hang the Gold Play Button at the bus stop you built. It belongs to the people who waited.", ""]
];

/* ladders: do this one well and it carries you up */
export type Link = [from: number, to: number, why: string];

export const LADDERS: Link[] = [
  [3, 20, "82 doors open at once"],
  [10, 31, "Hyped strangers become live regulars"],
  [35, 50, "The helpline fills the office"],
  [44, 79, "The video sells the shirt"],
  [52, 74, "One right singer is worth twenty steps"],
  [66, 85, "Five cameras teach you to handle forty-eight"],
  [81, 99, "If the season works, this is the way up"]
];
/* snakes: skip this one and you slide down */
export const SNAKES: Link[] = [
  [24, 5, "Skip it: a fake title with your face on it"],
  [41, 18, "Skip it: you're India's version of somebody"],
  [49, 29, "Skip it: “scripted hai” becomes the only comment"],
  [71, 51, "Skip it: age-restricted on upload day"],
  [73, 34, "Skip it: one strike and you start again"],
  [87, 65, "Skip it: one fake win kills the season"],
  [96, 76, "Skip it: back in the idea room with no ideas"]
];

export const SOURCES: Record<string, [label: string, url: string]> = {
  jharia:   ["Jharia coalfield, fire first detected in 1916", "https://en.wikipedia.org/wiki/Jharia_coalfield"],
  abtest:   ["YouTube Help: A/B test titles and thumbnails", "https://support.google.com/youtube/answer/16391400"],
  related:  ["YouTube Blog: related videos on Shorts", "https://blog.youtube/creator-and-artist-stories/youtube-related-videos-traffic-guide/"],
  dub:      ["YouTube Help: automatic dubbing", "https://support.google.com/youtube/answer/15569972"],
  hype:     ["YouTube Help: Hype eligibility", "https://support.google.com/youtube/answer/15509925"],
  trial:    ["Instagram: trial reels", "https://creators.instagram.com/blog/instagram-trial-reels"],
  clipdata: ["Content Rewards: clipping rates, Nov 2026 (their own data)", "https://contentrewards.com/blog/clipping-data"],
  clipindia:["Content Rewards: clipping campaigns in India", "https://contentrewards.com/articles/clipping-campaigns-india"],
  reused:   ["YouTube Help: reused content policy", "https://support.google.com/youtube/answer/1311392"],
  live:     ["Google India: YouTube Live updates, Sept 2025", "https://blog.google/intl/en-in/products/platforms/announcing-our-biggest-updates-to-youtube-live/"],
  collab:   ["YouTube Help: invite collaborators", "https://support.google.com/youtube/answer/16554898"],
  songs:    ["YouTube search, “nagpuri song”, read on 26 Dec 2026", "https://www.youtube.com/results?search_query=nagpuri+song"],
  gaming:   ["Online Gaming Act 2025, section 6", "https://en.vikaspedia.in/viewcontent/e-governance/the-promotion-and-regulation-of-online-gaming-act-2025-e-governance-1?lgn=en"],
  ytgamble: ["Tubefilter: YouTube's gambling rules, Mar 2025", "https://www.tubefilter.com/2025/03/05/youtube-cracking-down-on-gambling-online-casinos/"],
  trahan:   ["YouTube Blog: 50 states in 50 days", "https://blog.youtube/creator-and-artist-stories/ryan-trahan-50-states-50-days/"]
};
