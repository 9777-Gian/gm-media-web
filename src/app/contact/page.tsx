import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import FadeIn from "@/components/FadeIn";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free strategy call with GM Media. Tell us about your business and what you're hoping to achieve.",
};

export default function ContactPage() {
  return (
    <section className="bg-grid">
      <div className="mx-auto max-w-6xl px-6 py-24 lg:px-8">
        <FadeIn>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wide text-accent">
              Contact
            </span>
            <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Book Your Free Strategy Call
            </h1>
            <p className="mt-5 text-balance text-lg text-muted">
              Tell us a bit about your business. We&apos;ll follow up within
              one business day to schedule your call.
            </p>
          </div>
        </FadeIn>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
          <FadeIn>
            <div className="rounded-2xl border border-border bg-background-alt p-8 sm:p-10">
              <ContactForm />
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="space-y-8">
              <div className="rounded-2xl border border-border bg-background-alt p-8">
                <h2 className="text-lg font-semibold text-foreground">
                  Get in Touch
                </h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div>
                    <dt className="text-muted">Email</dt>
                    <dd className="mt-1 font-medium text-foreground">
                      <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-accent">
                        {CONTACT_INFO.email}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Phone</dt>
                    <dd className="mt-1 font-medium text-foreground">
                      <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-accent">
                        {CONTACT_INFO.phone}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-muted">Location</dt>
                    <dd className="mt-1 font-medium text-foreground">
                      {CONTACT_INFO.location}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-border bg-background-alt p-8">
                <h2 className="text-lg font-semibold text-foreground">Follow Along</h2>
                <ul className="mt-5 space-y-3">
                  {SOCIAL_LINKS.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium text-muted hover:text-accent"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
