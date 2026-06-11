"use client";

import type { Resource } from "@/data/mock";
import { Bookmark, Download, Eye, Star } from "lucide-react";
import { useState } from "react";

type ResourceCardProps = {
  resource: Resource;
};

export default function ResourceCard({ resource }: ResourceCardProps) {
  const [saved, setSaved] = useState(false);

  return (
    <article className="subtle-border flex h-full flex-col rounded-2xl bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex flex-wrap gap-2">
        {resource.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-700">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="mt-4 text-xl font-bold leading-8 text-ink-900">{resource.title}</h3>
      <p className="mt-3 line-clamp-3 leading-7 text-ink-700">{resource.description}</p>
      <div className="mt-4 text-sm text-ink-700">
        <span className="font-semibold text-ink-900">{resource.uploader}</span>
        <span className="mx-2 text-ink-700/35">/</span>
        {resource.course}
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 text-sm text-ink-700">
        <div className="flex items-center gap-1.5">
          <Download className="h-4 w-4 text-primary-600" aria-hidden="true" />
          {resource.downloads}
        </div>
        <div className="flex items-center gap-1.5">
          <Bookmark className="h-4 w-4 text-primary-600" aria-hidden="true" />
          {resource.favorites}
        </div>
        <div className="flex items-center gap-1.5">
          <Star className="h-4 w-4 fill-gold-300 text-gold-500" aria-hidden="true" />
          {resource.rating}
        </div>
      </div>
      <div className="mt-auto flex flex-col gap-3 pt-6 sm:flex-row">
        <button
          type="button"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-ink-900 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-primary-700"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
          查看详情
        </button>
        <button
          type="button"
          onClick={() => setSaved((value) => !value)}
          className={`inline-flex flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition ${
            saved
              ? "border-primary-600 bg-primary-50 text-primary-700"
              : "border-ink-800/15 text-ink-800 hover:border-primary-600 hover:text-primary-700"
          }`}
        >
          <Bookmark className={saved ? "h-4 w-4 fill-primary-600" : "h-4 w-4"} aria-hidden="true" />
          {saved ? "已收藏" : "收藏"}
        </button>
      </div>
    </article>
  );
}
