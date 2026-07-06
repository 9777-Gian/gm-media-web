"use client";

import Link from "next/link";
import HeroWave from "@/components/ui/dynamic-wave-canvas-background";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <HeroWave />
      <div
        className="glow-orb pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[700px] -translate-x-1/2"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-28 text-center lg:px-8 lg:pt-36">
        <span className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-border bg-background-alt px-4 py-1.5 text-xs font-medium text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Web Design &amp; Social Media for Growing Businesses
        </span>

        <h1
          className="animate-fade-in-up glow-text mt-6 text-balance text-4xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl"
          style={{ animationDelay: "100ms" }}
        >
          Websites &amp; Social That Turn{" "}
          <span className="text-accent">Attention Into Customers</span>
        </h1>

        <p
          className="animate-fade-in-up mx-auto mt-6 max-w-2xl text-balance text-lg text-muted sm:text-xl"
          style={{ animationDelay: "200ms" }}
        >
          GM Media builds lead-generation websites and runs social media for
          local businesses across Puerto Rico and content creators worldwide.
          No fluff, no vanity metrics, just more booked calls and customers.
        </p>

        <div
          className="animate-fade-in-up mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          style={{ animationDelay: "300ms" }}
        >
          {/* shimmer sweep */}
          <Link
            href="/contact"
            className="group relative block w-full overflow-hidden rounded-full bg-accent px-8 py-4 text-base font-semibold text-accent-foreground transition-colors duration-300 sm:w-auto"
          >
            <span
              className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 ease-in-out group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative">Book a Free Strategy Call</span>
          </Link>

          {/* shimmer sweep */}
          <Link
            href="/services"
            className="group relative block w-full overflow-hidden rounded-full border border-border px-8 py-4 text-base font-semibold text-foreground hover:border-accent hover:text-accent transition-colors duration-300 sm:w-auto"
          >
            <span
              className="absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-500 ease-in-out group-hover:translate-x-full"
              aria-hidden="true"
            />
            <span className="relative">See Our Services</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
