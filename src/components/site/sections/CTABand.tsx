"use client";

import { useState, type FormEvent } from "react";
import { CONTACT } from "@/lib/site/content";
import { ArrowUpRight, Check, Loader2 } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

const EMPTY: FormState = {
  name: "",
  email: "",
  company: "",
  service: "",
  message: "",
};

export function CTABand({
  title = "Let's build it.",
  body = "Tell us what slows your business down. We will reply by email with a written scope or a straight answer.",
}: {
  title?: string;
  body?: string;
  ctaLabel?: string;
}) {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.service || form.message.trim().length < 20) {
      setStatus("error");
      setFeedback("Please complete name, email, service, and a message (at least 20 characters).");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(data.error || "Something went wrong. Please email us directly.");
        return;
      }
      setStatus("success");
      setForm(EMPTY);
      setFeedback(data.message || "Thanks — we received your inquiry and will reply shortly.");
    } catch {
      setStatus("error");
      setFeedback("Network error sending the form. Please try again or email us directly.");
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-white/15 bg-black py-24 md:py-36"
    >
      <div aria-hidden="true" className="grid-backdrop absolute inset-0 opacity-70" />
      <div aria-hidden="true" className="ambient-orb absolute left-1/4 top-1/2 h-[32rem] w-[32rem]" />

      <div className="container-x relative z-10">
        <p className="eyebrow mb-6 flex items-center gap-3">
          <span className="font-mono text-xs tracking-widest text-white">06</span>
          <span aria-hidden="true" className="h-px w-8 bg-white/30" />
          Contact
        </p>

        <h2 id="contact-title" className="display text-[clamp(3.5rem,12vw,12rem)] text-white">
          {title}
        </h2>

        <div className="mt-16 grid gap-14 border-t border-white/15 pt-14 lg:grid-cols-12">
          <div className="glass-card rounded-3xl p-6 md:p-10 lg:col-span-7">
            <p className="mb-10 max-w-lg text-lg leading-relaxed text-white/66 md:text-xl">
              {body}
            </p>

            <form onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Contact form">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="hp-name" className="eyebrow">
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="hp-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-base text-white placeholder:text-white/30 transition-colors focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="hp-email" className="eyebrow">
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="hp-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-base text-white placeholder:text-white/30 transition-colors focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="hp-company" className="eyebrow">Company</label>
                  <input
                    id="hp-company"
                    type="text"
                    value={form.company}
                    onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                    placeholder="Company name"
                    className="glass-input mt-2 w-full rounded-xl px-4 py-3 text-base text-white placeholder:text-white/30 transition-colors focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="hp-service" className="eyebrow">
                    Service <span aria-hidden="true">*</span>
                  </label>
                  <select
                    id="hp-service"
                    required
                    value={form.service}
                    onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                    className="glass-input mt-2 w-full appearance-none rounded-xl px-4 py-3 text-base text-white transition-colors focus:outline-none"
                  >
                    <option value="" disabled>
                      Choose one
                    </option>
                    {CONTACT.serviceOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-black text-white">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="hp-message" className="eyebrow">
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="hp-message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us about the process you want to automate or software you need built..."
                  className="glass-input mt-2 w-full resize-none rounded-xl px-4 py-3 text-base text-white placeholder:text-white/30 transition-colors focus:outline-none"
                />
              </div>

              {feedback && (
                <p
                  role="status"
                  className={`flex items-center gap-2 text-sm ${
                    status === "success" ? "text-white" : "text-white/75 underline decoration-dashed"
                  }`}
                >
                  {status === "success" && <Check className="h-4 w-4 shrink-0" />}
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="group inline-flex items-center rounded-full disabled:opacity-50"
              >
                <span className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-black transition-colors group-hover:bg-white/90">
                  {status === "submitting" && <Loader2 className="h-4 w-4 animate-spin" />}
                  {status === "submitting" ? "Sending..." : "Send message"}
                </span>
                <span
                  aria-hidden="true"
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
            </form>
          </div>

          {/* Right sidebar: Direct contact details */}
          <div className="glass-card space-y-8 rounded-3xl p-6 md:p-10 lg:col-span-4 lg:col-start-9">
            <div className="border-b border-white/15 pb-6">
              <h3 className="eyebrow mb-2">Email</h3>
              <a
                href={`mailto:${CONTACT.email}`}
                className="break-all text-lg font-medium text-white transition-opacity hover:opacity-75"
              >
                {CONTACT.email}
              </a>
            </div>

            <div className="border-b border-white/15 pb-6">
              <h3 className="eyebrow mb-2">Phone</h3>
              <div className="flex flex-col gap-1.5">
                {CONTACT.phones.map((p) => (
                  <a
                    key={p.href}
                    href={p.href}
                    className="text-lg font-medium text-white transition-opacity hover:opacity-75"
                  >
                    {p.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="border-b border-white/15 pb-6">
              <h3 className="eyebrow mb-3">What to expect</h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-white/66">
                {CONTACT.expectations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-white" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
