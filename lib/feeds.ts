export type Platform = "meta" | "tiktok" | "linkedin" | "x" | "google" | "gaming" | "geral";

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

  // Gaming Marketing
  { name: "Esports Insider", url: "https://esportsinsider.com/feed/", platform: "gaming", lang: "en" },
  { name: "Dot Esports – Business", url: "https://dotesports.com/business/feed", platform: "gaming", lang: "en" },

  // PT-BR Geral
  { name: "Meio & Mensagem", url: "https://www.meioemensagem.com.br/feed/", platform: "geral", lang: "pt" },
  { name: "Proxxima", url: "https://www.proxxima.com.br/feed/", platform: "geral", lang: "pt" },
  { name: "B9", url: "https://www.b9.com.br/feed/", platform: "geral", lang: "pt" },

  // EN Geral
  { name: "AdWeek", url: "https://www.adweek.com/feed/", platform: "geral", lang: "en" },
  { name: "Marketing Week", url: "https://www.marketingweek.com/feed/", platform: "geral", lang: "en" },
  { name: "Campaign", url: "https://www.campaignlive.com/rss", platform: "geral", lang: "en" },
];

export const PLATFORM_CONFIG: Record<Platform, { label: string }> = {
  meta:     { label: "Meta" },
  tiktok:   { label: "TikTok" },
  linkedin: { label: "LinkedIn" },
  x:        { label: "X / Twitter" },
  google:   { label: "Google / YouTube" },
  gaming:   { label: "Gaming" },
  geral:    { label: "Geral" },
};

export const PLATFORM_COLORS: Record<Platform, string> = {
  meta:     "#1877F2",
  tiktok:   "#ffffff",
  linkedin: "#0A66C2",
  x:        "#e7e7e7",
  google:   "#EA4335",
  gaming:   "#A78BFA",
  geral:    "#FF6B9D",
};
