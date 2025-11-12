"use client";

import React, { useState, useTransition } from "react";
import { AnalyzeForm } from "@/components/AnalyzeForm";
import { AnalysisResult } from "@/lib/types";
import { ChannelHeader } from "@/components/sections/ChannelHeader";
import { VideosList } from "@/components/sections/VideosList";
import { TopicsList } from "@/components/sections/TopicsList";
import { NewsList } from "@/components/sections/NewsList";
import { RedditList } from "@/components/sections/RedditList";
import { IdeasList } from "@/components/sections/IdeasList";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";

export default function Page() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  async function handleResult(data: FormData) {
    setError(null);
    setResult(null);

    startTransition(async () => {
      try {
        const res = await fetch("/api/analyze", { method: "POST", body: data });
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error || "Request failed");
        setResult(json);
      } catch (err: any) {
        setError(err?.message || "Unknown error");
      }
    });
  }

  return (
    <main className="min-h-screen w-full bg-gray-50 text-gray-900 p-6">
      <div className="max-w-3xl mx-auto space-y-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold">
            YouTube Channel Ideation Assistant
          </h1>
          <p className="text-sm text-gray-600">
            Paste a channel URL. We'll analyze recent videos, infer topics, pull
            today's news and Reddit chatter, then propose 5 next video ideas.
          </p>
        </header>

        <AnalyzeForm onResult={(json) => setResult(json)} />

        {isPending && (
          <div className="p-6 bg-white rounded-xl border shadow-sm">
            <LoadingSkeleton />
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-red-50 text-red-700 border border-red-200">
            {error}
          </div>
        )}

        {result && (
          <section className="space-y-8">
            {result.warnings && result.warnings.length > 0 && (
              <div className="p-4 rounded-xl bg-yellow-50 text-yellow-800 border border-yellow-200">
                <ul className="list-disc list-inside">
                  {result.warnings.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              </div>
            )}

            <ChannelHeader id={result.channelId} title={result.channelTitle} />
            <VideosList videos={result.videos} />
            <TopicsList topics={result.topics} />
            <NewsList news={result.news} />
            <RedditList items={result.reddit} />
            <IdeasList ideas={result.ideas} />
          </section>
        )}
      </div>
    </main>
  );
}
