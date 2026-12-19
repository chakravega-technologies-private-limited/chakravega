"use client";

import {
  Building2,
  Factory,
  GraduationCap,
  HardHat,
  Landmark,
  Store,
  Users,
  Zap,
} from "lucide-react";
import { useReveal } from "@/components/useReveal";

const industries = [
  { icon: HardHat, label: "Mining", description: "Subsidence monitoring, safety systems, operational intelligence." },
  { icon: Landmark, label: "Government", description: "Digital infrastructure, citizen systems, policy intelligence." },
  { icon: Building2, label: "Infrastructure", description: "Structural monitoring, smart buildings, city intelligence." },
  { icon: Factory, label: "Manufacturing", description: "Process automation, quality control, predictive maintenance." },
  { icon: GraduationCap, label: "Education", description: "Learning platforms, institutional AI, digital campuses." },
  { icon: Zap, label: "Energy", description: "Grid intelligence, renewable optimization, safety monitoring." },
  { icon: Store, label: "SMEs", description: "Affordable enterprise tech, automation, digital transformation." },
  { icon: Users, label: "Public Sector", description: "Data-driven governance, transparency systems, impact analytics." },
];

export default function Industries() {
  const ref = useReveal<HTMLElement>(70);

  return (
    <section
      id="industries"
      ref={ref}
      className="section-padding relative"
      style={{ background: "var(--void)" }}
    >
      <div className="container-wide">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="pill reveal">03 — Industries</span>
            <h2 className="display reveal delay-100 mt-6 text-3xl sm:text-4xl lg:text-5xl">
              Where We
              <br />
              <span className="gradient-text">Create Impact.</span>
            </h2>
          </div>
          <p className="reveal delay-200 max-w-sm text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Our systems are designed for real-world deployment across sectors where data-driven
            intelligence produces measurable outcomes.
          </p>
        </div>

        {/* Industry grid */}
        <div className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {industries.map((industry, index) => (
            <div
              key={industry.label}
              className="surface-card surface-card-hover reveal group flex flex-col p-6 lg:p-7"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--line)] bg-[rgba(0,194,255,0.06)] text-[var(--cyan)] transition-colors duration-300 group-hover:border-[rgba(0,194,255,0.35)]">
                  <industry.icon size={17} aria-hidden="true" />
                </span>
                <span className="font-tight text-[11px] tracking-[0.2em] text-[var(--text-muted)]">
                  0{index + 1}
                </span>
              </div>

              <div className="mt-6 font-tight text-[15px] font-semibold text-[var(--cool-white)]">
                {industry.label}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
