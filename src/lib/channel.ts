async function yt(path: string, params: Record<string, string>) {
  const url = new URL("https://www.googleapis.com/youtube/v3/" + path);
  Object.entries({ key: process.env.YT_API_KEY!, ...params }).forEach(([k, v]) =>
    url.searchParams.set(k, v)
  );
  const res = await fetch(url.toString(), { next: { revalidate: 60 } });
  if (!res.ok) {
    const text = await res.text();
    console.error("YouTube API error:", path, res.status, text);
    throw new Error(`YouTube ${path} failed: ${res.status}`);
  }
  return res.json();
}

function parseChannelHandleOrId(urlStr: string): { handle?: string; id?: string; user?: string } {
  try {
    const u = new URL(urlStr);
    const paths = u.pathname.split("/").filter(Boolean);

    if (paths[0] === "channel" && paths[1]) return { id: paths[1] };
    if (paths[0]?.startsWith("@")) return { handle: paths[0] };
    if (u.pathname.startsWith("/@")) return { handle: u.pathname.slice(2) }; // remove leading '/@'
    if (paths[0] === "c" && paths[1]) return { handle: paths[1] };
    if (paths[0] === "user" && paths[1]) return { user: paths[1] };
  } catch {
    // not a valid URL, treat as direct handle or search term
  }

  // fallback: if user typed '@channel' or plain name
  const clean = urlStr.trim().replace(/^@/, "");
  return { handle: clean };
}

export async function resolveChannelId(input: string): Promise<{ channelId: string; channelTitle?: string }> {
  const parsed = parseChannelHandleOrId(input);
  console.log("Parsed input:", parsed);

  // 1️⃣ Direct channel ID
  if (parsed.id) {
    const data = await yt("channels", { part: "snippet", id: parsed.id });
    if (data.items?.[0]?.id)
      return { channelId: data.items[0].id, channelTitle: data.items[0].snippet?.title };
  }

  // 2️⃣ Legacy username
  if (parsed.user) {
    const data = await yt("channels", { part: "snippet", forUsername: parsed.user });
    if (data.items?.[0]?.id)
      return { channelId: data.items[0].id, channelTitle: data.items[0].snippet?.title };
  }

  // 3️⃣ Fallback to search by handle or name
  const q = parsed.handle || input;
  if (!q) throw new Error("Could not extract channel name or handle");

  console.log("Searching YouTube channel for:", q);

  const search = await yt("search", {
    part: "snippet",
    q,
    type: "channel",
    maxResults: "1",
  });

  const item = search.items?.[0];
  if (!item?.snippet?.channelId)
    throw new Error("Unable to resolve channel from search");

  return {
    channelId: item.snippet.channelId,
    channelTitle: item.snippet.channelTitle,
  };
}
