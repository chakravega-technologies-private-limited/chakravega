"use client";

import { ArrowRight } from "lucide-react";
import { useReveal } from "@/components/useReveal";

const founders = [
  {
    name: "Kamlesh Kumar Sharma",
    role: "Founder & Director",
    department: "Product · Strategy · AI Systems",
    initials: "KS",
    bio: "Engineering student with deep roots in Jharia, Dhanbad. Leading JhariaWatch development and overall company direction.",
  },
  {
    name: "Varun Kumar Barnwal",
    role: "Co-Founder & Director",
    department: "Engineering · Operations",
    initials: "VB",
    bio: "Civil engineering background with focus on structural intelligence and operational systems design.",
  },
  {
    name: "Priyanshu Kumar",
    role: "Co-Founder",
    department: "Technology · Development",
    initials: "PK",
    bio: "Technical co-founder driving platform development and infrastructure engineering at Chakravega.",
  },
  {
    name: "Aman Kumar Arya",
    role: "Co-Founder",
    department: "Research · Innovation",
    initials: "AA",
    bio: "Research-focused co-founder contributing to analytical frameworks and innovation pipeline.",
  },
];

export default function Leadership() {
  const ref = useReveal<HTMLElement>(95);

  return (
    <section
      id="leadership"
      ref={ref}
      className="section-padding relative"
      style={{ background: "var(--surface)" }}
    >
      <div className="container-wide">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="pill reveal">05 — Leadership</span>
            <h2 className="display reveal delay-100 mt-6 text-3xl sm:text-4xl lg:text-5xl">
              Founding Team.
            </h2>
          </div>
          <p className="reveal delay-200 max-w-md text-[15px] leading-relaxed text-[var(--text-secondary)]">
            A multidisciplinary founding team committed to solving meaningful real-world problems
            through engineering, technology, and innovation. All four are Civil Engineering
            graduates from BIT Sindri, Dhanbad.
          </p>
        </div>

        {/* Founder cards */}
        <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {founders.map((founder, index) => (
            <article
              key={founder.name}
              className={`surface-card surface-card-hover reveal delay-${(index + 1) * 100} flex flex-col p-7`}
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[rgba(0,194,255,0.22)] bg-[linear-gradient(140deg,rgba(0,194,255,0.18),rgba(110,123,255,0.12))] font-tight text-lg font-bold tracking-[0.04em] text-[var(--cool-white)]">
                {founder.initials}
              </span>

              <h3 className="mt-6 font-tight text-base font-semibold text-[var(--cool-white)]">
                {founder.name}
              </h3>
              <div className="mt-1.5 font-tight text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--cyan)]">
                {founder.role}
              </div>
              <div className="mt-1 font-tight text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                {founder.department}
              </div>

              <div className="hairline my-5" />

              <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{founder.bio}</p>
            </article>
          ))}
        </div>

        {/* Org note */}
        <div className="surface-card reveal mt-4 flex flex-col gap-6 p-7 lg:flex-row lg:items-center lg:justify-between lg:p-8">
          <p className="max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            Chakravega Technologies Private Limited is a founder-led organization. The founding team
            holds equity stakes reflecting their individual contributions to the company&#39;s
            creation, direction, and technical development.
          </p>
          <a
            href="#careers"
            className="group inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
          >
            Join Our Team
            <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
