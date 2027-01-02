"use client";

import { useEffect, useState } from "react";
import { Logo } from "@/components/site/ui/Logo";
import { CONTACT, FOOTER, SERVICES } from "@/lib/site/content";
import { useRoute } from "@/lib/site/store";
import { ArrowUpRight } from "lucide-react";

function useISTClock() {
  const [time, setTime] = useState({ hh: "--", mm: "--", colon: true });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).formatToParts(now);
      const hh = parts.find((p) => p.type === "hour")?.value ?? "--";
      const mm = parts.find((p) => p.type === "minute")?.value ?? "--";
      setTime((prev) => ({ hh, mm, colon: !prev.colon }));
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

export function Footer() {
  const go = useRoute((s) => s.go);
  const clock = useISTClock();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/15 bg-black pt-16 md:pt-24">
      <div aria-hidden="true" className="ambient-orb absolute -bottom-24 left-1/3 h-[34rem] w-[34rem]" />
      {/* Vygron exact 12-col bento grid footer */}
      <div className="container-x relative z-10 grid gap-3 md:grid-cols-6 lg:grid-cols-12">
        {/* Giant inverted white CTA card */}
        <div className="group relative flex min-h-64 flex-col justify-between overflow-hidden rounded-3xl bg-white p-6 text-black md:col-span-6 md:p-10 lg:col-span-8">
          <span className="eyebrow !text-black/55">Start a project</span>
          <div>
            <span className="display block text-[clamp(2.5rem,6vw,6rem)] text-black">
              Say hello
            </span>
            <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
              <a
                href="mailto:contact@sujith.tech"
                className="inline-flex items-center gap-2 break-all text-lg font-semibold text-black transition-opacity hover:opacity-70 md:text-2xl"
              >
                contact@sujith.tech
                <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              {CONTACT.phones.map((p) => (
                <span key={p.href} className="inline-flex items-center gap-4">
                  <span className="select-none text-lg font-light text-black/30 md:text-2xl" aria-hidden="true">
                    |
                  </span>
                  <a
                    href={p.href}
                    className="font-mono text-base font-semibold text-black/85 transition-opacity hover:text-black hover:opacity-100 md:text-lg"
                  >
                    {p.label}
                  </a>
                </span>
              ))}
            </div>
          </div>
          <span
            aria-hidden="true"
            className="display pointer-events-none absolute -bottom-[0.2em] -right-[0.03em] select-none text-[clamp(8rem,18vw,16rem)] leading-none text-black/[0.05]"
          >
            @
          </span>
        </div>

        {/* Live IST Local Time bento card */}
        <div className="glass-card flex flex-col justify-between rounded-3xl p-6 md:col-span-3 md:p-8 lg:col-span-4">
          <span className="eyebrow mb-5 block">Local time · India</span>
          <div>
            <p className="display text-[clamp(2.75rem,5vw,4.5rem)] tabular-nums text-white">
              {clock.hh}
              <span className={clock.colon ? "text-white/40" : "text-white/15"}>:</span>
              {clock.mm}
            </p>
            <p className="mt-2 flex items-center gap-2 text-sm text-white/60">
              <span aria-hidden="true" className="pulse-dot h-2 w-2 rounded-full bg-white" />
              Available · IST
            </p>
          </div>
        </div>

        {/* Brand bento card */}
        <div className="glass-card flex flex-col justify-between rounded-3xl p-6 md:col-span-3 md:p-8 lg:col-span-4">
          <Logo size={28} />
          <p className="mt-8 text-sm leading-relaxed text-white/66">
            {FOOTER.tagline}
          </p>
        </div>

        {/* Explore nav card */}
        <nav
          aria-label="Footer"
          className="glass-card rounded-3xl p-6 md:col-span-2 md:p-8 lg:col-span-2"
        >
          <span className="eyebrow mb-5 block">Explore</span>
          <ul className="space-y-3 text-sm">
            {[
              { label: "Home", page: "home" as const },
              { label: "About", page: "about" as const },
              { label: "Services", page: "services" as const },
              { label: "Work", page: "work" as const },
              { label: "Contact", page: "contact" as const },
            ].map((item) => (
              <li key={item.label}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    go(item.page);
                  }}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Services card */}
        <div className="glass-card rounded-3xl p-6 md:col-span-2 md:p-8 lg:col-span-3">
          <span className="eyebrow mb-5 block">Services</span>
          <ul className="space-y-3 text-sm">
            {SERVICES.map((svc) => (
              <li key={svc.slug}>
                <a
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    go("services", { anchor: svc.slug });
                  }}
                  className="text-white/70 transition-colors hover:text-white"
                >
                  {svc.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Socials & Legal card */}
        <div className="glass-card flex flex-col justify-between rounded-3xl p-6 md:col-span-2 md:p-8 lg:col-span-3">
          <div>
            <span className="eyebrow mb-5 block">Connect</span>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="group flex items-center justify-between gap-2 break-all text-sm font-semibold text-white/80 transition-colors hover:text-white"
                >
                  <span>{CONTACT.email}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
              {FOOTER.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between text-base font-semibold text-white/80 transition-colors hover:text-white"
                  >
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 border-t border-white/15 pt-4 text-xs text-white/45">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                go("legal", { anchor: "privacy" });
              }}
              className="hover:text-white"
            >
              Privacy
            </a>
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                go("legal", { anchor: "terms" });
              }}
              className="hover:text-white"
            >
              Terms
            </a>
          </div>
        </div>
      </div>

      {/* Bottom meta bar */}
      <div className="container-x mt-8 flex flex-col gap-2 py-4 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
        <p>&copy; {year} Platina Tech. All rights reserved.</p>
        <p className="font-mono uppercase tracking-[0.14em]">Software · AI · Automation</p>
      </div>

      {/* Giant watermarked wordmark */}
      <div aria-hidden="true" className="select-none overflow-hidden px-4 pt-2">
        <p className="display text-center text-[clamp(4rem,18.5vw,22rem)] leading-[0.78] tracking-[-0.06em] text-white/[0.06]">
          PLATINA
        </p>
      </div>
    </footer>
  );
}
