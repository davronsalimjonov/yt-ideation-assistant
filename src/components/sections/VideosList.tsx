import React from "react";
import Image from "next/image";
import { Video } from "@/lib/types";

function ytThumb(id: string) {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

export function VideosList({ videos }: { videos: Video[] }) {
  return (
    <div className="space-y-3">
      <h3 className="text-xl font-semibold">Last 10 Videos</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {videos.map((v) => (
          <li
            key={v.id}
            className="rounded-2xl border bg-white overflow-hidden shadow-sm hover:shadow-md transition"
          >
            <a href={v.url} target="_blank" rel="noreferrer" className="block">
              <div className="relative aspect-video">
                <Image
                  src={ytThumb(v.id)}
                  alt={v.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                  loading="lazy"
                />
              </div>
            </a>
            <div className="p-4">
              <a
                href={v.url}
                target="_blank"
                rel="noreferrer"
                className="font-medium hover:underline line-clamp-2"
              >
                {v.title}
              </a>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
