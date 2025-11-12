import { NewsItem } from "./types";

export async function fetchNews(topics: string[]): Promise<NewsItem[]> {
  const NEWS_KEY = process.env.NEWSAPI_KEY;
  if (!NEWS_KEY || topics.length === 0) return [];
  const q = topics.slice(0, 5).join(" OR ");
  const todayISO = new Date().toISOString().substring(0, 10);
  const url = new URL("https://newsapi.org/v2/everything");
  url.searchParams.set("q", q);
  url.searchParams.set("from", todayISO);
  url.searchParams.set("sortBy", "publishedAt");
  url.searchParams.set("language", "en");
  url.searchParams.set("pageSize", "15");

  const res = await fetch(url.toString(), {
    headers: { "X-Api-Key": NEWS_KEY },
    next: { revalidate: 300 },
  });
  if (!res.ok) return [];
  const data = await res.json();
  return (data.articles || []).map((a: any) => ({
    title: a.title,
    url: a.url,
    publishedAt: a.publishedAt,
    source: a.source?.name || "News",
  }));
}
