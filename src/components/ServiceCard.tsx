import Link from "next/link";
import { ICON_MAP } from "@/components/icons";

export default function ServiceCard({
  slug,
  title,
  summary,
  icon,
  href,
}: {
  slug: string;
  title: string;
  summary: string;
  icon: keyof typeof ICON_MAP;
  href?: string;
}) {
  const Icon = ICON_MAP[icon];

  return (
    <div className="group relative flex flex-col rounded-2xl border border-border bg-background-alt p-8 transition-colors hover:border-accent/60">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-6 text-xl font-semibold text-foreground">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{summary}</p>
      <Link
        href={href ?? `/services#${slug}`}
        className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-accent"
      >
        Learn more
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </Link>
    </div>
  );
}
