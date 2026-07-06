import type { Metadata } from "next";
import CTABanner from "@/components/CTABanner";
import FadeIn from "@/components/FadeIn";
import { ICON_MAP } from "@/components/icons";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Lead-generation web design and social media management for local businesses in Puerto Rico and content creators worldwide.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-grid border-b border-border">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center lg:px-8">
          <FadeIn>
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              Services
            </span>
            <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Built to Generate Leads, Not Just Look Good
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-muted">
              Every service we offer is judged by one standard: did it bring
              your business more customers.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="space-y-24">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon as keyof typeof ICON_MAP];
            const reversed = index % 2 === 1;
            return (
              <FadeIn key={service.slug}>
                <div
                  id={service.slug}
                  className={`grid scroll-mt-24 items-center gap-12 lg:grid-cols-2 ${
                    reversed ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="flex h-full flex-col justify-center rounded-2xl border border-border bg-background-alt p-10">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h2 className="mt-6 text-2xl font-bold text-foreground">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-sm text-muted">{service.summary}</p>
                    <dl className="mt-6 space-y-3 border-t border-border pt-6 text-sm">
                      <div>
                        <dt className="font-semibold text-foreground">Ideal for</dt>
                        <dd className="mt-1 text-muted">{service.idealFor}</dd>
                      </div>
                      <div>
                        <dt className="font-semibold text-foreground">Outcome</dt>
                        <dd className="mt-1 text-muted">{service.outcome}</dd>
                      </div>
                    </dl>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">
                      What&apos;s Included
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {service.included.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 rounded-xl border border-border bg-background-alt px-5 py-4 text-sm text-foreground"
                        >
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
