"use client";

import { Brain, Cpu, Factory, Globe } from "lucide-react";
import { useReveal } from "@/components/useReveal";

const pillars = [
  {
    icon: Brain,
    title: "Artificial Intelligence",
    description:
      "Building AI systems that extract signal from noise — turning raw data into decisions that matter, at scale.",
  },
  {
    icon: Factory,
    title: "Industrial Intelligence",
    description:
      "Applying machine intelligence to real-world industrial environments where accuracy and reliability are not optional.",
  },
  {
    icon: Globe,
    title: "Digital Infrastructure",
    description:
      "Designing robust digital systems that serve as the backbone for enterprise-grade intelligent operations.",
  },
  {
    icon: Cpu,
    title: "Engineering Excellence",
    description:
      "Delivering high-reliability, enterprise-grade engineering solutions that scale seamlessly and stand the test of time.",
  },
];

const statements = [
  {
    label: "Mission",
    text: "To build intelligent systems that transform data into action and create measurable impact across industries and society.",
  },
  {
    label: "Vision",
    text: "To become a globally trusted deep-tech company originating from India, advancing the future of industrial intelligence, digital infrastructure, and engineering excellence.",
  },
];

export default function Company() {
  const ref = useReveal<HTMLElement>(90);

  return (
    <section
      id="company"
      ref={ref}
      className="section-padding relative"
      style={{ background: "var(--surface)" }}
    >
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* Sticky intro */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="pill reveal">01 — Who We Are</span>

            <h2 className="display reveal delay-100 mt-6 text-3xl sm:text-4xl lg:text-5xl">
              A Deep-Tech Company
              <br />
              <span className="gradient-text">Originating from India.</span>
            </h2>

            <p className="reveal delay-200 mt-6 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)] lg:text-base">
              Chakravega Technologies was founded to address a gap: the absence of deep-tech
              companies from India&#39;s industrial heartland that build serious, high-impact
              intelligent systems. We operate at the intersection of engineering rigor and applied
              intelligence, targeting problems where the stakes are real.
            </p>

            <div className="reveal delay-300 mt-10 flex flex-col gap-3">
              {statements.map((statement) => (
                <div key={statement.label} className="surface-card p-6">
                  <div className="font-tight text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cyan)]">
                    {statement.label}
                  </div>
                  <p className="mt-3 font-tight text-lg leading-snug text-[var(--cool-white)]">
                    {statement.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Pillar bento */}
          <div className="grid gap-3 sm:grid-cols-2">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                className="surface-card surface-card-hover reveal p-7 lg:p-8"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.2)] bg-[rgba(0,194,255,0.07)] text-[var(--cyan)]">
                    <pillar.icon size={18} aria-hidden="true" />
                  </span>
                  <span className="font-tight text-[11px] tracking-[0.22em] text-[var(--text-muted)]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-tight text-lg font-semibold text-[var(--cool-white)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {pillar.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
