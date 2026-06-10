import { NextResponse } from "next/server";
import Parser from "rss-parser";
import { FEED_SOURCES, type Platform } from "@/lib/feeds";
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
}

const parser = new Parser({
  customFields: {
    item: [["media:content", "mediaContent"], ["media:thumbnail", "mediaThumbnail"]],
  },
});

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
        image: (item as any).mediaContent?.$.url ?? (item as any).mediaThumbnail?.$.url ?? undefined,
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
