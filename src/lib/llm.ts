import OpenAI from "openai";
import { Idea, Topic, Video } from "./types";

export async function extractTopicsAndIdeas(
  videos: Video[]
): Promise<{ topics: Topic[]; ideas: Idea[]; warnings: string[] }> {
  const warnings: string[] = [];

  if (!process.env.OPENAI_API_KEY) {
    return {
      topics: [],
      ideas: [],
      warnings: ["Missing OPENAI_API_KEY — topic/idea generation skipped."],
    };
  }

  if (videos.length === 0) return { topics: [], ideas: [], warnings };

  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const sys =
    "You are a helpful YouTube analyst. Identify recurring content topics and generate new video ideas matching the channel's style. " +
    "Return ONLY valid JSON with this structure: " +
    `{
      "topics": [
        {"topic": "string", "confidence": 0.0-1.0, "evidence": ["title1","title2"]}
      ],
      "ideas": [
        {"title": "string", "thumbDesign": "string", "videoIdea": "string"}
      ]
    }`;

  const user = {
    videos: videos.map((v) => ({
      title: v.title,
      tags: v.tags || [],
      publishedAt: v.publishedAt,
    })),
    instructions: {
      topic_count: 6,
      idea_count: 5,
      today: new Date().toISOString().substring(0, 10),
    },
  };

  const completion = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0.4,
    messages: [
      { role: "system", content: sys },
      {
        role: "user",
        content:
          "Analyze these videos and return JSON only:\n\n" +
          JSON.stringify(user, null, 2),
      },
    ],
  });

  const raw = completion.choices[0]?.message?.content ?? "";
  let parsed: any;

  try {
    parsed = JSON.parse(raw);
  } catch {
    const start = raw.indexOf("{");
    const end = raw.lastIndexOf("}");
    if (start !== -1 && end !== -1) {
      parsed = JSON.parse(raw.slice(start, end + 1));
    } else {
      throw new Error("Model output was not valid JSON:\n" + raw);
    }
  }

  const topics: Topic[] = (parsed.topics || []).map((t: any) => ({
    topic: String(t.topic),
    confidence: Math.max(0, Math.min(1, Number(t.confidence) || 0.6)),
    evidence: Array.isArray(t.evidence) ? t.evidence.slice(0, 5) : [],
  }));

  const ideas: Idea[] = (parsed.ideas || []).slice(0, 5).map((i: any) => ({
    title: String(i.title),
    thumbDesign: String(i.thumbDesign),
    videoIdea: String(i.videoIdea),
  }));

  return { topics, ideas, warnings };
}
