import Link from "next/link";

export default function CTABanner({
  heading = "Ready to Turn Your Online Presence Into a Lead Machine?",
  subheading = "Book a free strategy call and find out exactly what's holding your growth back.",
  ctaLabel = "Book a Free Strategy Call",
}: {
  heading?: string;
  subheading?: string;
  ctaLabel?: string;
}) {
  return (
    <section className="relative overflow-hidden border-y border-border bg-background-alt">
      <div
        className="glow-orb pointer-events-none absolute -bottom-32 left-1/2 h-[400px] w-[600px] -translate-x-1/2"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-3xl px-6 py-20 text-center lg:px-8">
        <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-balance text-muted">{subheading}</p>
        <Link
          href="/contact"
          className="mt-8 inline-block rounded-full bg-accent px-8 py-4 text-base font-semibold text-accent-foreground transition-transform hover:scale-105"
        >
          {ctaLabel}
        </Link>
      </div>
    </section>
  );
}
