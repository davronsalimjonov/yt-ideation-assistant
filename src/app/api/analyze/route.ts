import { NextRequest, NextResponse } from "next/server";
import { AnalysisResult } from "@/lib/types";
import { resolveChannelId } from "@/lib/channel";
import { getLastVideos } from "@/lib/youtube";
import { extractTopicsAndIdeas } from "@/lib/llm";
import { fetchNews } from "@/lib/news";
import { searchReddit } from "@/lib/reddit";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const channelUrl = String(form.get("channelUrl") || "").trim();
    if (!channelUrl)
      return NextResponse.json({ error: "Channel URL is required" }, { status: 400 });

    const { channelId, channelTitle } = await resolveChannelId(channelUrl);
    const videos = await getLastVideos(channelId);
    const { topics, ideas } = await extractTopicsAndIdeas(videos);
    const topTopics = topics.slice(0, 6).map((t) => t.topic);
    const [news, reddit] = await Promise.all([
      fetchNews(topTopics),
      searchReddit(topTopics),
    ]);

    const payload: AnalysisResult = {
      channelId,
      channelTitle,
      videos,
      topics,
      news,
      reddit,
      ideas,
      warnings: [],
    };

    return NextResponse.json(payload);
  } catch (e: any) {
    console.error("Analyze route error:", e);
    return NextResponse.json({ error: e?.message || "Analysis failed" }, { status: 500 });
  }
}
