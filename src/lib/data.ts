export type Article = {
  slug: string;
  title: string;
  kicker: string;
  excerpt: string;
  body: string[];
  author: string;
  date: string;
  readTime: number;
  category: string;
  tags: string[];
  image: string;
  featured?: boolean;
  breaking?: boolean;
};

export type Video = {
  id: string;
  title: string;
  creator: string;
  thumbnail: string;
  duration: string;
  views: string;
  category: string;
};

export const categories = [
  { slug: "politics", name: "Politics", count: 42 },
  { slug: "tech", name: "Tech & AI", count: 78 },
  { slug: "culture", name: "Culture", count: 56 },
  { slug: "internet", name: "Internet", count: 91 },
  { slug: "opinion", name: "Opinion", count: 33 },
  { slug: "creators", name: "Creators", count: 64 },
];

const img = (seed: string, w = 1200, h = 800) =>
  `https://images.unsplash.com/photo-${seed}?w=${w}&h=${h}&fit=crop&auto=format&q=80`;

const lorem = [
  "In the unfolding theater of the modern internet, every scroll becomes a headline and every headline a memory. Sarthak's desk is no different — only louder, sharper, and stitched together with the chaos of a generation that refuses to look away.",
  "What begins as a meme often ends as a movement. The boundary between joke and journalism has thinned to the width of a single share button, and we are all complicit cartographers of this new terrain.",
  "Sources close to the matter, who spoke on condition of anonymity because of the sensitivity of the timeline, suggest the story is only beginning. The implications, they argue, are not technical but cultural.",
  "There is a particular kind of silence that follows a viral moment — a hush before the discourse erupts. In that silence, the real reporting happens.",
  "We publish, you decide. But we also remember: the page is paper, the ink is permanent, and the internet, for all its forgetting, has a very long memory.",
];

export const articles: Article[] = [
  {
    slug: "the-quiet-revolution-of-creator-newsrooms",
    title: "The Quiet Revolution of Creator-Led Newsrooms",
    kicker: "Editor's Cut",
    excerpt: "How a generation of solo journalists rebuilt trust from a bedroom and a ring light.",
    body: lorem,
    author: "Sarthak Mehra",
    date: "May 18, 2026",
    readTime: 9,
    category: "creators",
    tags: ["creator economy", "journalism", "media"],
    image: img("1495020689067-958852a7765e"),
    featured: true,
    breaking: true,
  },
  {
    slug: "ai-replaced-the-anchor-then-the-anchor-replaced-ai",
    title: "AI Replaced the Anchor. Then the Anchor Replaced AI.",
    kicker: "Tech Dispatch",
    excerpt: "Inside the year-long war for the 9 PM slot, where neural nets met news desks.",
    body: lorem,
    author: "Ira Khanna",
    date: "May 17, 2026",
    readTime: 7,
    category: "tech",
    tags: ["AI", "broadcast"],
    image: img("1518770660439-4636190af475"),
    featured: true,
  },
  {
    slug: "the-meme-that-moved-a-market",
    title: "The Meme That Moved a Market",
    kicker: "Internet",
    excerpt: "Forty-eight hours, one bad cropped image, and a $2.1B swing.",
    body: lorem,
    author: "Devan Roy",
    date: "May 16, 2026",
    readTime: 5,
    category: "internet",
    tags: ["finance", "memes"],
    image: img("1611224923853-80b023f02d71"),
    featured: true,
  },
  {
    slug: "letter-from-the-algorithm",
    title: "Letter From the Algorithm",
    kicker: "Opinion",
    excerpt: "It sees you. It misreads you. And it would like to apologize, sort of.",
    body: lorem,
    author: "Sarthak Mehra",
    date: "May 15, 2026",
    readTime: 6,
    category: "opinion",
    tags: ["essay", "platforms"],
    image: img("1457369804613-52c61a468e7d"),
  },
  {
    slug: "delhi-after-midnight",
    title: "Delhi, After Midnight",
    kicker: "Culture",
    excerpt: "A photo essay on a city that refuses to sleep, narrated by the people who keep it awake.",
    body: lorem,
    author: "Naina Bhatt",
    date: "May 14, 2026",
    readTime: 11,
    category: "culture",
    tags: ["photo essay", "delhi"],
    image: img("1514565131-fce0801e5785"),
  },
  {
    slug: "the-podcast-wars",
    title: "The Podcast Wars Have a New General",
    kicker: "Creators",
    excerpt: "How a quiet upstart unseated three legacy networks in under a quarter.",
    body: lorem,
    author: "Ira Khanna",
    date: "May 13, 2026",
    readTime: 8,
    category: "creators",
    tags: ["podcast", "media"],
    image: img("1478737270239-2f02b77fc618"),
  },
  {
    slug: "why-the-feed-feels-tired",
    title: "Why the Feed Feels Tired",
    kicker: "Internet",
    excerpt: "A diagnosis of the soft melancholia spreading across timelines.",
    body: lorem,
    author: "Devan Roy",
    date: "May 12, 2026",
    readTime: 6,
    category: "internet",
    tags: ["social", "essay"],
    image: img("1504384308090-c894fdcc538d"),
  },
  {
    slug: "the-new-rules-of-going-viral",
    title: "The New Rules of Going Viral",
    kicker: "Field Guide",
    excerpt: "Six creators, six approaches, one uncomfortable consensus.",
    body: lorem,
    author: "Sarthak Mehra",
    date: "May 11, 2026",
    readTime: 10,
    category: "creators",
    tags: ["creator economy"],
    image: img("1492724441997-5dc865305da7"),
  },
  {
    slug: "parliament-vs-the-timeline",
    title: "Parliament vs. the Timeline",
    kicker: "Politics",
    excerpt: "When policy is debated in committee but decided in comment sections.",
    body: lorem,
    author: "Naina Bhatt",
    date: "May 10, 2026",
    readTime: 9,
    category: "politics",
    tags: ["policy", "democracy"],
    image: img("1529107386315-e1a2ed48a620"),
  },
];

export const videos: Video[] = [
  { id: "v1", title: "Inside Sarthak's Newsroom — A Day in 4K", creator: "SubdaySarthak", thumbnail: img("1611162616475-46b635cb6868", 640, 360), duration: "12:48", views: "1.2M", category: "behind the scenes" },
  { id: "v2", title: "The Internet Lost Its Mind This Week", creator: "SubdaySarthak", thumbnail: img("1633356122544-f134324a6cee", 640, 360), duration: "08:12", views: "847K", category: "recap" },
  { id: "v3", title: "I Read 100 Manifestos So You Don't Have To", creator: "SubdaySarthak", thumbnail: img("1581090700227-1e37b190418e", 640, 360), duration: "19:03", views: "2.1M", category: "deep dive" },
  { id: "v4", title: "The Anatomy of a Headline", creator: "SubdaySarthak", thumbnail: img("1495020689067-958852a7765e", 640, 360), duration: "06:30", views: "412K", category: "essay" },
  { id: "v5", title: "Cancelled, Discussed", creator: "SubdaySarthak", thumbnail: img("1542744173-8e7e53415bb0", 640, 360), duration: "15:22", views: "988K", category: "discourse" },
  { id: "v6", title: "Tour of a Print Shop in 2026", creator: "SubdaySarthak", thumbnail: img("1506784983877-45594efa4cbe", 640, 360), duration: "10:05", views: "623K", category: "field" },
];

export const funnyTopics = [
  { id: "f1", title: "Man Insists His Browser History Is 'For Research'", tag: "EXCLUSIVE", reactions: "12.4k 🤡" },
  { id: "f2", title: "Local Group Chat Declares Independence From Outside World", tag: "BREAKING", reactions: "8.9k 💀" },
  { id: "f3", title: "Influencer's Apology Now Available in 4K HDR", tag: "WATCH", reactions: "21.1k 🎬" },
  { id: "f4", title: "Nation's Pets Demand Equal Screen Time Rights", tag: "OP-ED", reactions: "5.7k 🐈" },
  { id: "f5", title: "Wi-Fi Router Achieves Sentience, Immediately Disconnects", tag: "TECH", reactions: "14.2k 📡" },
  { id: "f6", title: "AI Writes Better Apology Than Most Humans, Studies Confirm", tag: "AI", reactions: "9.3k 🤖" },
];

export const communityPosts = [
  { id: "c1", user: "@ananya.codes", text: "Sarthak's piece on creator newsrooms hit different. The bit about silence before discourse — chef's kiss.", likes: 482, replies: 38 },
  { id: "c2", user: "@delhi_dispatch", text: "Where do I submit a tip? Got something on the parliament/timeline piece.", likes: 211, replies: 27 },
  { id: "c3", user: "@iraread", text: "Reading Subday with chai at 6 AM has become the only stable thing in my routine.", likes: 894, replies: 102 },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
export function getByCategory(slug: string) {
  return articles.filter((a) => a.category === slug);
}
export function searchArticles(q: string) {
  const s = q.toLowerCase().trim();
  if (!s) return [];
  return articles.filter(
    (a) =>
      a.title.toLowerCase().includes(s) ||
      a.excerpt.toLowerCase().includes(s) ||
      a.tags.some((t) => t.toLowerCase().includes(s)),
  );
}
