import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

type CategoryCardProps = {
  title: string;
  description?: string;
  icon?: LucideIcon;
  compact?: boolean;
};

export default function CategoryCard({
  title,
  description,
  icon: Icon,
  compact = false
}: CategoryCardProps) {
  return (
    <article className="subtle-border group rounded-2xl bg-white/90 p-5 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
      <div className="flex items-start gap-4">
        {Icon ? (
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-700">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>
        ) : null}
        <div className="min-w-0">
          <h3 className="text-lg font-bold text-ink-900">{title}</h3>
          {description ? (
            <p className={compact ? "mt-2 text-sm leading-6 text-ink-700" : "mt-3 leading-7 text-ink-700"}>
              {description}
            </p>
          ) : null}
        </div>
      </div>
      <div className="mt-5 flex items-center text-sm font-semibold text-primary-600">
        查看沉淀方向
        <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
      </div>
    </article>
  );
}
