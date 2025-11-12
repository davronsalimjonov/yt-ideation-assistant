import { Video } from "./types";

const YT_KEY = process.env.YT_API_KEY!;

async function yt(path: string, params: Record<string, string>) {
  const url = new URL("https://www.googleapis.com/youtube/v3/" + path);
  Object.entries({ key: YT_KEY, ...params }).forEach(([k, v]) =>
    url.searchParams.set(k, v)
  );
  const res = await fetch(url.toString(), { next: { revalidate: 60 } });
  if (!res.ok) throw new Error(`YouTube ${path} failed: ${res.status}`);
  return res.json();
}

export async function getUploadsPlaylistId(channelId: string) {
  const data = await yt("channels", { part: "contentDetails", id: channelId });
  return data.items?.[0]?.contentDetails?.relatedPlaylists?.uploads as
    | string
    | undefined;
}

export async function getLastVideos(channelId: string): Promise<Video[]> {
  const uploads = await getUploadsPlaylistId(channelId);
  if (!uploads) throw new Error("Uploads playlist not found");

  const pl = await yt("playlistItems", {
    part: "snippet,contentDetails",
    playlistId: uploads,
    maxResults: "10",
  });
  const ids = (pl.items || [])
    .map((x: any) => x.contentDetails?.videoId)
    .filter(Boolean)
    .join(",");
  if (!ids) return [];

  const vd = await yt("videos", { part: "snippet", id: ids });
  const map: Record<string, any> = {};
  (vd.items || []).forEach((v: any) => (map[v.id] = v));

  return (pl.items || [])
    .map((x: any) => {
      const id = x.contentDetails?.videoId;
      const v = map[id];
      const title = v?.snippet?.title || x.snippet?.title || "Untitled";
      const publishedAt =
        v?.snippet?.publishedAt || x.contentDetails?.videoPublishedAt || "";
      const tags: string[] | undefined = v?.snippet?.tags || undefined;
      return {
        id,
        title,
        publishedAt,
        tags,
        url: `https://www.youtube.com/watch?v=${id}`,
      } as Video;
    })
    .filter(Boolean);
}
