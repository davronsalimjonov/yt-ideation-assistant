import React from "react";
import { RedditItem } from "@/lib/types";

export function RedditList({ items }: { items: RedditItem[] }) {
  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">Recent Reddit Chatter</h3>
      {items.length === 0 ? (
        <div className="p-4 rounded-xl bg-white border text-sm text-gray-600">
          No Reddit results.
        </div>
      ) : (
        <ul className="grid gap-3">
          {items.map((r, i) => (
            <li key={i} className="p-4 rounded-xl bg-white border">
              <a
                className="font-medium hover:underline"
                href={r.url}
                target="_blank"
                rel="noreferrer"
              >
                {r.title}
              </a>
              <div className="text-xs text-gray-600">
                r/{r.subreddit} — score {r.score} —{" "}
                {new Date(r.createdUtc * 1000).toLocaleString()}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
