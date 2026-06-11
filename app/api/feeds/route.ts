import { NextResponse } from "next/server";
import Parser from "rss-parser";
import { FEED_SOURCES, type Platform } from "@/lib/feeds";
import { classifyItem, type Category } from "@/lib/categories";
import { auth } from "@/lib/auth";

export interface NewsItem {
  id: string;
  title: string;
  link: string;
  summary: string;
  source: string;
  platform: Platform;
  lang: "pt" | "en";
  publishedAt: string;
  image?: string;
  category: Category;
}

const parser = new Parser({
  customFields: {
    item: [
      ["media:content", "mediaContent"],
      ["media:thumbnail", "mediaThumbnail"],
      ["enclosure", "enclosure"],
    ],
  },
});

function extractImage(item: any): string | undefined {
  // media:content ou media:thumbnail
  const media =
    item.mediaContent?.$.url ??
    item.mediaThumbnail?.$.url ??
    // array de media:content
    (Array.isArray(item.mediaContent) ? item.mediaContent[0]?.$.url : undefined);
  if (media) return media;

  // enclosure (podcasts/imagens)
  const enc = item.enclosure?.url ?? item.enclosure?.[0]?.$.url;
  if (enc && /\.(jpg|jpeg|png|webp|gif)/i.test(enc)) return enc;

  // primeira <img> no content:encoded ou content
  const html = item["content:encoded"] ?? item.content ?? "";
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  if (match) return match[1];

  return undefined;
}

export async function GET(request: Request) {
  const session = await auth();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(request.url);
  const platform = searchParams.get("platform") as Platform | null;

  const sources = platform ? FEED_SOURCES.filter((s) => s.platform === platform) : FEED_SOURCES;

  const results = await Promise.allSettled(
    sources.map(async (source) => {
      const feed = await parser.parseURL(source.url);
      return feed.items.slice(0, 5).map((item): NewsItem => ({
        id: item.guid ?? item.link ?? Math.random().toString(),
        title: item.title ?? "",
        link: item.link ?? "",
        summary: item.contentSnippet?.slice(0, 200) ?? item.summary?.replace(/<[^>]+>/g, "").slice(0, 200) ?? "",
        source: source.name,
        platform: source.platform,
        lang: source.lang,
        publishedAt: item.pubDate ?? item.isoDate ?? new Date().toISOString(),
        image: extractImage(item),
        category: classifyItem(item.title ?? "", item.contentSnippet ?? item.summary ?? ""),
      }));
    })
  );

  const items: NewsItem[] = results
    .filter((r): r is PromiseFulfilledResult<NewsItem[]> => r.status === "fulfilled")
    .flatMap((r) => r.value)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  return NextResponse.json(items, {
    headers: { "Cache-Control": "s-maxage=3600, stale-while-revalidate" },
  });
}
