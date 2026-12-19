"use client";

import { Bot, Brain, Navigation, Users, Zap } from "lucide-react";
import { useReveal } from "@/components/useReveal";

const technologies = [
  {
    icon: Bot,
    title: "Robotics",
    description:
      "Intelligent robotic systems capable of operating in complex industrial and hazardous environments.",
  },
  {
    icon: Navigation,
    title: "Autonomous Systems",
    description:
      "Self-directing platforms that perceive, reason, and act with minimal human intervention.",
  },
  {
    icon: Zap,
    title: "Intelligent Drones",
    description:
      "Unmanned aerial vehicles with onboard intelligence for surveillance, inspection, and logistics.",
  },
  {
    icon: Brain,
    title: "Decision Intelligence",
    description:
      "AI architectures that augment and accelerate complex human decision-making in real-time.",
  },
  {
    icon: Users,
    title: "Human-AI Collaboration",
    description:
      "Interfaces and frameworks that enable humans and AI to work as integrated teams.",
  },
];

export default function FutureTech() {
  const ref = useReveal<HTMLElement>(90);

  return (
    <section
      id="solutions"
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ background: "var(--void)" }}
    >
      <div className="aurora opacity-50" aria-hidden="true" />

      <div className="container-wide relative">
        {/* Header */}
        <div className="max-w-2xl">
          <span className="pill reveal">04 — Future Technologies</span>
          <h2 className="display reveal delay-100 mt-6 text-3xl sm:text-4xl lg:text-5xl">
            Building the Technologies
            <br />
            <span className="gradient-text">of Tomorrow.</span>
          </h2>
          <p className="reveal delay-200 mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)] lg:text-base">
            These are not concepts. These are strategic development initiatives that define
            Chakravega&#39;s long-term engineering roadmap.
          </p>
        </div>

        {/* R&D bento */}
        <div className="mt-14 grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {technologies.map((tech, index) => (
            <article
              key={tech.title}
              className="surface-card surface-card-hover reveal group relative flex flex-col overflow-hidden p-7 lg:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.2)] bg-[rgba(0,194,255,0.07)] text-[var(--cyan)] transition-transform duration-500 group-hover:scale-110">
                  <tech.icon size={18} aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-2.5 py-1 font-tight text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" aria-hidden="true" />
                  In Development
                </span>
              </div>

              <h3 className="mt-6 font-tight text-lg font-semibold text-[var(--cool-white)]">
                {tech.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {tech.description}
              </p>

              <span
                className="mt-7 font-tight text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]"
                aria-hidden="true"
              >
                R&amp;D · 0{index + 1}
              </span>
            </article>
          ))}

          {/* Strategy note */}
          <article className="surface-card reveal flex flex-col justify-center border-[rgba(0,194,255,0.2)] bg-[linear-gradient(150deg,rgba(0,194,255,0.10),rgba(110,123,255,0.06))] p-7 lg:p-8">
            <div className="font-tight text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--cyan)]">
              Under Strategic Development
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              These technologies represent Chakravega&#39;s R&amp;D investment areas. Each is aligned
              to a specific market gap where intelligent systems can deliver asymmetric value.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
