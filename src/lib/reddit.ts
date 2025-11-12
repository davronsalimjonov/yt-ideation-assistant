import { RedditItem } from "./types";

export async function searchReddit(topics: string[]): Promise<RedditItem[]> {
  if (topics.length === 0) return [];
  const q = encodeURIComponent(topics.slice(0, 5).join(" OR "));
  const url = `https://www.reddit.com/search.json?q=${q}&sort=new&limit=25&t=month`;
  const res = await fetch(url, {
    headers: { "User-Agent": "yt-ideation/1.0" },
    next: { revalidate: 300 },
  });
  if (!res.ok) return [];
  const data = await res.json();
  const posts = (data.data?.children || []).map((c: any) => c.data);
  return posts.map((p: any) => ({
    title: p.title,
    url: `https://www.reddit.com${p.permalink}`,
    createdUtc: p.created_utc,
    subreddit: p.subreddit,
    score: p.score,
  }));
}
