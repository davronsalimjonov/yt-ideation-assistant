"use client";
import React, { useState, useTransition } from "react";

export function AnalyzeForm({ onResult }: { onResult: (json: any) => void }) {
  const [pending, startTransition] = useTransition();
  const [input, setInput] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const data = new FormData();
    data.set("channelUrl", input);
    startTransition(async () => {
      try {
        const res = await fetch("/api/analyze", { method: "POST", body: data });
        const json = await res.json();
        if (!res.ok) throw new Error(json?.error || "Request failed");
        onResult(json);
      } catch (err: any) {
        setError(err?.message || "Unknown error");
      }
    });
  };

  return (
    <div className="space-y-3">
      <form onSubmit={onSubmit} className="flex gap-3">
        <input
          name="channelUrl"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="https://www.youtube.com/@yourchannel"
          className="flex-1 px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          disabled={pending || !input}
          className="px-5 py-3 rounded-xl bg-blue-600 text-white font-medium disabled:opacity-50"
        >
          {pending ? "Analyzing…" : "Analyze"}
        </button>
      </form>
      {error && (
        <div className="p-3 rounded-lg bg-red-50 text-red-700 border border-red-200">
          {error}
        </div>
      )}
    </div>
  );
}
