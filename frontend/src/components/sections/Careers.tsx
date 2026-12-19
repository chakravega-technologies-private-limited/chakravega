"use client";

import { ArrowUpRight, BarChart3, Brain, Code2, Layers } from "lucide-react";
import { SITE } from "@/lib/site";
import { useReveal } from "@/components/useReveal";

const openings = [
  { role: "AI/ML Engineer", type: "Full-time · Remote", icon: Brain },
  { role: "Full-Stack Developer", type: "Full-time · Hybrid", icon: Code2 },
  { role: "Data Scientist", type: "Full-time · Remote", icon: BarChart3 },
  { role: "Systems Architect", type: "Contract · Remote", icon: Layers },
];

const perks = [
  "Mission-driven engineering environment",
  "Work on AI systems with real societal impact",
  "Founding-era equity opportunities",
  "Remote-first culture with deep collaboration",
];

export default function Careers() {
  const ref = useReveal<HTMLElement>(95);

  return (
    <section
      id="careers"
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ background: "var(--void)" }}
    >
      <div className="aurora opacity-40" aria-hidden="true" />

      <div className="container-wide relative">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left */}
          <div className="lg:sticky lg:top-28">
            <span className="pill reveal">06 — Careers</span>
            <h2 className="display reveal delay-100 mt-6 text-3xl sm:text-4xl lg:text-5xl">
              Build Technology
              <br />
              <span className="gradient-text">That Matters.</span>
            </h2>
            <p className="reveal delay-200 mt-6 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)] lg:text-base">
              We are a small, focused team working on hard problems with real-world consequences.
              If you care about building systems that work — not just systems that look like they
              work — we want to hear from you.
            </p>

            <ul className="reveal delay-300 mt-8 flex flex-col gap-3">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-3 text-sm text-[var(--text-secondary)]"
                >
                  <span
                    className="inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--cyan)]"
                    aria-hidden="true"
                  />
                  {perk}
                </li>
              ))}
            </ul>

            <a href="#contact" className="btn btn-primary reveal delay-400 mt-9">
              Explore Opportunities
              <ArrowUpRight size={14} />
            </a>
          </div>

          {/* Right — open roles */}
          <div className="surface-card reveal overflow-hidden p-2">
            <div className="flex flex-col">
              {openings.map((opening) => (
                <a
                  key={opening.role}
                  href="#contact"
                  className="group flex items-center justify-between gap-4 rounded-[18px] px-5 py-4 transition-colors duration-300 hover:bg-white/[0.04]"
                >
                  <span className="flex items-center gap-4">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.18)] bg-[rgba(0,194,255,0.06)] text-[var(--cyan)]">
                      <opening.icon size={16} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-tight text-[15px] font-semibold text-[var(--cool-white)]">
                        {opening.role}
                      </span>
                      <span className="mt-0.5 block font-tight text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                        {opening.type}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="flex-shrink-0 text-[var(--cyan)] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <div className="hairline my-2" />

            <div className="flex flex-col items-start gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[var(--text-muted)]">
                Don&#39;t see your role? We&#39;re always open to exceptional talent.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="font-tight text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
              >
                Send Open Application →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
