export type Platform = "meta" | "tiktok" | "linkedin" | "x" | "google" | "geral";

export interface FeedSource {
  name: string;
  url: string;
  platform: Platform;
  lang: "pt" | "en";
}

export const FEED_SOURCES: FeedSource[] = [
  // Meta
  { name: "Meta Newsroom", url: "https://about.fb.com/news/feed/", platform: "meta", lang: "en" },
  { name: "Social Media Today – Meta", url: "https://www.socialmediatoday.com/feeds/rss/?tag=facebook", platform: "meta", lang: "en" },

  // TikTok
  { name: "TikTok Newsroom", url: "https://newsroom.tiktok.com/en-us/rss.xml", platform: "tiktok", lang: "en" },
  { name: "Social Media Today – TikTok", url: "https://www.socialmediatoday.com/feeds/rss/?tag=tiktok", platform: "tiktok", lang: "en" },

  // LinkedIn
  { name: "LinkedIn Marketing Blog", url: "https://www.linkedin.com/blog/marketing/rss", platform: "linkedin", lang: "en" },
  { name: "Social Media Today – LinkedIn", url: "https://www.socialmediatoday.com/feeds/rss/?tag=linkedin", platform: "linkedin", lang: "en" },

  // X / Twitter
  { name: "Social Media Today – X", url: "https://www.socialmediatoday.com/feeds/rss/?tag=twitter", platform: "x", lang: "en" },
  { name: "TechCrunch – Social", url: "https://techcrunch.com/tag/twitter/feed/", platform: "x", lang: "en" },

  // Google / YouTube
  { name: "Google Ads Blog", url: "https://blog.google/products/ads-commerce/rss/", platform: "google", lang: "en" },
  { name: "YouTube Official Blog", url: "https://blog.youtube/rss/", platform: "google", lang: "en" },
  { name: "Think with Google", url: "https://www.thinkwithgoogle.com/rss/", platform: "google", lang: "en" },

  // PT-BR Geral
  { name: "Meio & Mensagem", url: "https://www.meioemensagem.com.br/feed/", platform: "geral", lang: "pt" },
  { name: "Proxxima", url: "https://www.proxxima.com.br/feed/", platform: "geral", lang: "pt" },
  { name: "B9", url: "https://www.b9.com.br/feed/", platform: "geral", lang: "pt" },

  // EN Geral
  { name: "AdWeek", url: "https://www.adweek.com/feed/", platform: "geral", lang: "en" },
  { name: "Marketing Week", url: "https://www.marketingweek.com/feed/", platform: "geral", lang: "en" },
  { name: "Campaign", url: "https://www.campaignlive.com/rss", platform: "geral", lang: "en" },
];

export const PLATFORM_CONFIG: Record<Platform, { label: string; color: string; icon: string }> = {
  meta: { label: "Meta", color: "bg-blue-500", icon: "🔵" },
  tiktok: { label: "TikTok", color: "bg-black", icon: "🎵" },
  linkedin: { label: "LinkedIn", color: "bg-blue-700", icon: "💼" },
  x: { label: "X / Twitter", color: "bg-gray-900", icon: "✖" },
  google: { label: "Google / YouTube", color: "bg-red-500", icon: "▶" },
  geral: { label: "Geral", color: "bg-purple-600", icon: "📢" },
};
