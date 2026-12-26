/* Views of all 221 long videos on Rajeev's channel, newest first, read on 26 Dec 2026.
   The newest 30 are exact. The rest are the rounded numbers YouTube shows. */
export const VIEWS: number[] = [136764,96241,1001667,625529,1811483,175939,483396,61295,1228491,801954,1790933,162059,70923,24337,12866,19093,24754,24232,24290,40209,52997,27914,642480,333569,38507,66488,561063,46546,35117,6729,36000,49000,16000,53000,37000,44000,66000,15000,18000,16000,26000,29000,92000,133000,43000,69000,29000,9900,99000,244000,23000,36000,32000,32000,24000,27000,52000,9500,63000,49000,25000,193000,76000,80000,5700,16000,33000,34000,3000,5300,8500,18000,41000,6400,1500,11000,13000,3900,43000,5300,11000,3800,6400,6100,5500,12000,7000,4500,9300,12000,16000,17000,8000,34000,14000,16000,3400,12000,3200,21000,4000,17000,5900,2100,54000,5400,2500,6900,3900,6500,2300,9900,64000,3600,13000,2000,7800,12000,9100,1300,4100,2500,1000,1500,1500,3400,2100,8000,1100,1500,4000,940,767,607,931,2800,766,530,1800,1600,1200,1500,658,456,1600,1000,4600,428,605,560,17000,944,6400,558,611,2700,1100,494,761,694,608,430,1400,491,477,595,637,625,626,857,2000,973,1100,3700,1000,1300,763,823,1900,1000,734,912,554,1400,511,900,851,472,430,2400,683,557,567,472,770,1500,548,628,461,5500,814,428,439,493,866,605,800,1000,1300,2900,4500,598,711,667,962,3300,5000,1100,1600,2800,11000].reverse();

/* 2026 uploads: [short name, views, likes, youtube id] in upload order */
export type Upload = [name: string, views: number, likes: number, id: string];

export const Y26: Upload[] = [
  ["24 District Championship", 70923, 3721, "yArN5LRJCl0"],
  ["Fake Kidnapper", 162059, 5401, "PGkakYjawzo"],
  ["Dead River Back to Life", 1790933, 113192, "W-uxR4JnCU4"],
  ["Girls' Safety", 801954, 20265, "--Zi4MCjBP0"],
  ["Hijack a School", 1228491, 21554, "cr7D_qsIBpU"],
  ["Deadliest Location", 61295, 3254, "glFQcQn22Ow"],
  ["Temple as a Muslim", 483396, 12289, "162yq1cHNR4"],
  ["Uber vs Police", 175939, 4306, "Qt-dEh9WmqE"],
  ["Raided My City", 1811483, 19609, "XxWw4Cnzmuc"],
  ["My Own Funeral", 625529, 13168, "do3lnXW1maE"],
  ["Hijacked a Bus", 1001667, 16901, "LSmTDVfFBqM"],
  ["100 Dr Dooms", 96241, 2853, "ID0RwG41eqI"],
  ["Kill Me, Win 5 Lakh", 136764, 3931, "UEkE7dH3kM0"]
];

/** Total views on the channel, from its About page, 26 Dec 2026 */
export const LIFETIME_VIEWS = 17358174;
export const RIVER_ID = "W-uxR4JnCU4";

/** Views on Vinod's 101 live streams, newest first, read on 26 Dec 2026 */
export const STREAMS = [5,13,4,5,7,2,1,1,1,5,3,3,9,6,9,2,12,1,2,8,3,4,2,2,3,2,1,1,1,2,1,1,2,5,1,2,1,2,7,0,5,5,0,4,3,3,2,5,6,5,5,5,3,1,2,5,2,3,1,0,7,3,3,3,3,9,7,6,2,8,12,3,6,10,4,4,8,11,5,8,8,12,2,8,12,9,8,8,7,8,19,5,7,9,7,4,5,14,6,9,0];

/** Vinod's IShowSpeed Shorts on @junior_kittu, 26 Oct to 8 Nov 2025, in upload order */
export const SPEED = [22877, 2815, 25783, 2464, 4, 2, 2, 4, 4, 1, 0, 0];

/* @aalsikauaa, Vinod's meme page, read from the public posts on 26 Dec 2026. */
export const KAUAA = "https://www.instagram.com/aalsikauaa/";
export type Reel = { date: string; views: number; likes: number; url: string };
/** the four that took off, in the order they were posted */
export const BIG_REELS: Reel[] = [
  { date: "19 April", views: 2_100_000, likes: 144_000, url: `${KAUAA}reel/CrNyY_wtU1b/` },
  { date: "23 May", views: 1_900_000, likes: 90_000, url: `${KAUAA}reel/CslVkc9Mz9l/` },
  { date: "7 June", views: 11_100_000, likes: 615_000, url: `${KAUAA}reel/CtL9HEnOT0A/` },
  { date: "10 June", views: 15_400_000, likes: 774_000, url: `${KAUAA}reel/CtT0x6qp1Mk/` },
];
/** twenty ordinary reels from the same weeks */
export const SMALL_REELS = [2309, 2376, 2620, 3649, 3558, 4316, 2875, 3749, 7047, 8829, 3101, 3439, 3599, 4054, 4468, 5198, 3381, 5434, 3281, 4302];
