import ServiceCard from "@/components/ServiceCard";
import CTABanner from "@/components/CTABanner";
import SectionHeading from "@/components/SectionHeading";
import FadeIn from "@/components/FadeIn";
import Hero from "@/components/Hero";
import { SERVICES } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="What We Do"
            title="Everything Your Growth Needs, Nothing You Don't"
            description="Two focused services, built to work together and tied to one outcome: more customers."
          />
        </FadeIn>
        <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
          {SERVICES.map((service, index) => (
            <FadeIn key={service.slug} delay={index * 100}>
              <ServiceCard
                slug={service.slug}
                title={service.title}
                summary={service.summary}
                icon={service.icon as "layout" | "share"}
              />
            </FadeIn>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
