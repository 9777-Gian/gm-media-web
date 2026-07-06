"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_INFO } from "@/lib/data";

type FormState = {
  name: string;
  business: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

const INITIAL_STATE: FormState = {
  name: "",
  business: "",
  email: "",
  phone: "",
  service: "Web Design",
  budget: "",
  message: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.business.trim()) nextErrors.business = "Please enter your business name.";
    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email.";
    } else if (!EMAIL_REGEX.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) nextErrors.message = "Tell us a bit about what you need.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    const subject = `New lead: ${form.business}`;
    const body = [
      `Name: ${form.name}`,
      `Business: ${form.business}`,
      `Email: ${form.email}`,
      `Phone: ${form.phone || "Not provided"}`,
      `Service interested in: ${form.service}`,
      `Budget range: ${form.budget || "Not specified"}`,
      "",
      "Message:",
      form.message,
    ].join("\n");

    const mailtoLink = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoLink;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-accent/40 bg-background-alt p-10 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-accent/10 text-accent">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-7 w-7">
            <path d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="mt-6 text-xl font-semibold text-foreground">
          Almost done, {form.name.split(" ")[0] || "there"}.
        </h3>
        <p className="mt-2 text-sm text-muted">
          We just opened your email app with your message ready to go. Hit
          send there and we&apos;ll get back to you within one business day.
        </p>
        <button
          type="button"
          onClick={() => {
            setForm(INITIAL_STATE);
            setSubmitted(false);
          }}
          className="mt-6 text-sm font-semibold text-accent"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name}>
          <input
            type="text"
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className={inputClasses(!!errors.name)}
            placeholder="Jane Rivera"
          />
        </Field>

        <Field label="Business Name" error={errors.business}>
          <input
            type="text"
            value={form.business}
            onChange={(e) => update("business", e.target.value)}
            className={inputClasses(!!errors.business)}
            placeholder="Rivera Realty Group"
          />
        </Field>

        <Field label="Email" error={errors.email}>
          <input
            type="email"
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={inputClasses(!!errors.email)}
            placeholder="jane@business.com"
          />
        </Field>

        <Field label="Phone" optional>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={inputClasses(false)}
            placeholder="(787) 555-0123"
          />
        </Field>

        <Field label="Service Interested In">
          <select
            value={form.service}
            onChange={(e) => update("service", e.target.value)}
            className={inputClasses(false)}
          >
            <option>Web Design</option>
            <option>Social Media Management</option>
            <option>Not Sure Yet</option>
          </select>
        </Field>

        <Field label="Budget Range" optional>
          <select
            value={form.budget}
            onChange={(e) => update("budget", e.target.value)}
            className={inputClasses(false)}
          >
            <option value="">Select a range</option>
            <option>Under $1,000</option>
            <option>$1,000 – $2,500</option>
            <option>$2,500 – $5,000</option>
            <option>$5,000+</option>
          </select>
        </Field>
      </div>

      <Field label="Message" error={errors.message}>
        <textarea
          rows={5}
          value={form.message}
          onChange={(e) => update("message", e.target.value)}
          className={inputClasses(!!errors.message)}
          placeholder="Tell us about your business and what you're hoping to achieve."
        />
      </Field>

      <button
        type="submit"
        className="w-full rounded-full bg-accent px-8 py-4 text-base font-semibold text-accent-foreground transition-transform hover:scale-[1.02] sm:w-auto"
      >
        Send Message
      </button>
    </form>
  );
}

function Field({
  label,
  error,
  optional,
  children,
}: {
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-foreground">
        {label}
        {optional && <span className="ml-1 text-xs font-normal text-muted">(optional)</span>}
      </span>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1.5 text-xs text-red-400">{error}</p>}
    </label>
  );
}

function inputClasses(hasError: boolean) {
  return `w-full rounded-lg border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-accent/50 ${
    hasError ? "border-red-400/60" : "border-border"
  }`;
}
