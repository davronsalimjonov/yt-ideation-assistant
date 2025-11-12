import React from "react";
import { Topic } from "@/lib/types";

export function TopicsList({ topics }: { topics: Topic[] }) {
  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">Inferred Topics</h3>
      <ul className="grid gap-3 sm:grid-cols-2">
        {topics.map((t, i) => (
          <li key={i} className="p-4 rounded-xl bg-white border">
            <div className="flex items-center justify-between">
              <span className="font-medium">{t.topic}</span>
              <span className="text-xs text-gray-600">
                {Math.round(t.confidence * 100)}% match
              </span>
            </div>
            {t.evidence?.length > 0 && (
              <ul className="mt-2 text-xs text-gray-700 list-disc list-inside space-y-1">
                {t.evidence.slice(0, 3).map((e, j) => (
                  <li key={j}>{e}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
