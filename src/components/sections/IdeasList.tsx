import React from "react";
import { Idea } from "@/lib/types";

export function IdeasList({ ideas }: { ideas: Idea[] }) {
  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">Next 5 Video Ideas</h3>
      <ol className="grid gap-3">
        {ideas.map((i, idx) => (
          <li key={idx} className="p-4 rounded-xl bg-white border">
            <div className="font-semibold">{i.title}</div>
            <div className="text-sm text-gray-700 mt-1">
              <span className="font-medium">THUMB DESIGN:</span> {i.thumbDesign}
            </div>
            <div className="text-sm text-gray-700 mt-1">
              <span className="font-medium">VIDEO IDEA:</span> {i.videoIdea}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
