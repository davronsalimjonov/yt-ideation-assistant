import React from "react";
import { NewsItem } from "@/lib/types";

export function NewsList({ news }: { news: NewsItem[] }) {
  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">Today’s News</h3>
      {news.length === 0 ? (
        <div className="p-4 rounded-xl bg-white border text-sm text-gray-600">
          No news results (add NEWSAPI_KEY to enable).
        </div>
      ) : (
        <ul className="grid gap-3">
          {news.map((n, i) => (
            <li key={i} className="p-4 rounded-xl bg-white border">
              <a
                className="font-medium hover:underline"
                href={n.url}
                target="_blank"
                rel="noreferrer"
              >
                {n.title}
              </a>
              <div className="text-xs text-gray-600">
                {n.source} — {new Date(n.publishedAt).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
