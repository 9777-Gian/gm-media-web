import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Gian Marcos Mendez, founder of GM Media, a Puerto Rico-based agency built on confidence, real results, and rejecting superficial marketing.",
};

const VALUES = [
  {
    title: "Confidence Over Guesswork",
    description:
      "We don't throw tactics at the wall. Every recommendation is backed by a clear reason it will move your business forward.",
  },
  {
    title: "Faith-Driven Work Ethic",
    description:
      "We show up, do the work with integrity, and treat every client relationship as one worth honoring, not just billing.",
  },
  {
    title: "No Superficiality",
    description:
      "We're not chasing likes or vanity metrics. If it doesn't lead to a real customer, it doesn't belong in your strategy.",
  },
  {
    title: "Real Results for Real Businesses",
    description:
      "Local and mid-sized businesses are our focus, not because they're easy, but because they deserve agency-level work too.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-grid border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-8">
          <FadeIn>
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              About GM Media
            </span>
            <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Your Growth is Our Business
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-muted">
              Built in Puerto Rico, for businesses tired of agencies that talk
              big and deliver little.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-24 lg:px-8">
        <FadeIn>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
            <div className="aspect-square w-full max-w-xs overflow-hidden rounded-2xl border border-border bg-background-alt">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/founder-gian-marcos.png"
                alt="Gian Marcos Mendez, founder of GM Media"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-wide text-accent">
                Founder Story
              </span>
              <h2 className="mt-3 text-3xl font-bold text-foreground">
                Meet Gian Marcos Mendez
              </h2>
              <div className="mt-5 space-y-4 text-muted">
                <p>
                  Gian Marcos Mendez started GM Media after growing his own
                  audience from scratch, turning a fashion and lifestyle page
                  into a 60K+ following before he ever thought of it as a
                  business skill.
                </p>
                <p>
                  That experience taught him something most agencies miss:
                  &quot;a great product doesn&apos;t sell itself if nobody can
                  find it, and a website that just sits there isn&apos;t
                  doing its job.&quot;
                </p>
                <p>
                  Now he helps small businesses across Puerto Rico fix exactly
                  that, building sites that actually bring in customers and
                  content that actually grows. It&apos;s the strategy from
                  someone who&apos;s done the work himself.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="bg-background-alt py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <FadeIn>
            <SectionHeading
              eyebrow="What We Stand For"
              title="Our Mission &amp; Values"
              description="The principles that shape how we work with every client, every time."
            />
          </FadeIn>
          <div className="mt-14 grid gap-6 sm:grid-cols-2">
            {VALUES.map((value, index) => (
              <FadeIn key={value.title} delay={index * 80}>
                <div className="h-full rounded-2xl border border-border bg-background p-8">
                  <h3 className="text-lg font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Why GM Media"
            title="Different From the Typical Agency"
          />
          <p className="mx-auto mt-6 max-w-2xl text-muted">
            Most agencies sell deliverables, a website, a set of posts, and
            move on. We sell outcomes. We stay close to the numbers that
            actually matter to your business, we tell you the truth even when
            it&apos;s not what you want to hear, and we treat your growth as
            our own job to protect.
          </p>
        </FadeIn>
      </section>

      <CTABanner
        heading="Let's Talk About Your Business"
        subheading="Book a free strategy call and see if GM Media is the right fit."
      />
    </>
  );
}
