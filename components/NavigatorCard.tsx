import type { Navigator } from "@/data/mock";
import { Award, HeartHandshake, LibraryBig, ThumbsUp } from "lucide-react";

const badgeClass: Record<Navigator["badge"], string> = {
  学习领航员: "bg-primary-50 text-primary-700",
  竞赛领航员: "bg-gold-100 text-gold-700",
  科创领航员: "bg-emerald-50 text-emerald-700",
  升学领航员: "bg-sky-50 text-sky-700",
  规划领航员: "bg-indigo-50 text-indigo-700"
};

type NavigatorCardProps = {
  navigator: Navigator;
};

export default function NavigatorCard({ navigator }: NavigatorCardProps) {
  return (
    <article className="subtle-border rounded-2xl bg-white p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-700 font-serif text-lg font-black text-white">
            {navigator.name.slice(0, 1)}
          </div>
          <div>
            <h3 className="text-lg font-bold text-ink-900">{navigator.name}</h3>
            <p className="mt-1 text-sm text-ink-700">
              {navigator.grade} / {navigator.major}
            </p>
          </div>
        </div>
        <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${badgeClass[navigator.badge]}`}>
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          {navigator.badge}
        </span>
      </div>
      <p className="mt-4 leading-7 text-ink-700">{navigator.strengths}</p>
      <div className="mt-5 grid grid-cols-3 gap-3 border-t border-gold-700/15 pt-4 text-sm text-ink-700">
        <span className="grid gap-1">
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-700/70">
            <LibraryBig className="h-3.5 w-3.5" aria-hidden="true" />
            内容
          </span>
          <strong className="text-lg text-ink-900">{navigator.contentCount}</strong>
        </span>
        <span className="grid gap-1">
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-700/70">
            <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
            帮助
          </span>
          <strong className="text-lg text-ink-900">{navigator.helpedCount}</strong>
        </span>
        <span className="grid gap-1">
          <span className="inline-flex items-center gap-1.5 text-xs text-ink-700/70">
            <ThumbsUp className="h-3.5 w-3.5" aria-hidden="true" />
            获赞
          </span>
          <strong className="text-lg text-ink-900">{navigator.likes}</strong>
        </span>
      </div>
    </article>
  );
}
