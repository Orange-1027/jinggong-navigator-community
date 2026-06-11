import type { Post } from "@/data/mock";
import { Bookmark, CalendarDays, Heart, MessageSquareText } from "lucide-react";

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="subtle-border rounded-2xl bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex flex-wrap items-center gap-2">
        {post.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-gold-100 px-3 py-1 text-xs font-bold text-gold-700">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="mt-4 text-xl font-bold leading-8 text-ink-900">{post.title}</h3>
      <p className="mt-3 leading-7 text-ink-700">{post.summary}</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-ink-700">
        <span className="font-semibold text-primary-700">{post.author}</span>
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          {post.publishedAt}
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-gold-700/15 pt-4 text-sm text-ink-700">
        <span className="inline-flex items-center gap-1.5">
          <MessageSquareText className="h-4 w-4 text-primary-600" aria-hidden="true" />
          {post.reads}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Heart className="h-4 w-4 text-primary-600" aria-hidden="true" />
          {post.likes}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Bookmark className="h-4 w-4 text-primary-600" aria-hidden="true" />
          {post.favorites}
        </span>
      </div>
    </article>
  );
}
