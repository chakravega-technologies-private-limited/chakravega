"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Satellite } from "lucide-react";
import { SITE } from "@/lib/site";
import { useReveal } from "@/components/useReveal";

const metrics = [
  { value: 2, suffix: "", label: "Group Companies" },
  { value: 8, suffix: "+", label: "Industries Supported" },
  { value: 15, suffix: "+", label: "Engineering Capabilities" },
  { value: 5, suffix: "", label: "Future Technologies" },
];

const riskFeed = [
  { locality: "Bastacola", band: "High", width: 92, tone: "#FF6B4A" },
  { locality: "Alkusa", band: "High", width: 84, tone: "#FF6B4A" },
  { locality: "Ena Colliery", band: "Moderate", width: 61, tone: "#FFC24A" },
  { locality: "Bera-Dobari", band: "Moderate", width: 48, tone: "#FFC24A" },
];

function MetricCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setCount(value);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let current = 0;
        const step = () => {
          current += Math.ceil(value / 30);
          if (current >= value) {
            setCount(value);
            return;
          }
          setCount(current);
          requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref}>
      <div className="display text-[2rem] lg:text-[2.4rem]">
        <span className="gradient-text">
          {count}
          {suffix}
        </span>
      </div>
      <div className="mt-1.5 font-tight text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
        {label}
      </div>
    </div>
  );
}

/** Illustrative JhariaWatch risk feed — pure CSS/SVG, no data dependency. */
function RiskPanel() {
  return (
    <div
      className="surface-card overflow-hidden"
      role="img"
      aria-label="Illustrative JhariaWatch risk feed with high subsidence risk for Bastacola and Alkusa"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4">
        <span className="flex items-center gap-2.5">
          <span className="pulse-ring relative inline-block h-2 w-2 rounded-full bg-[var(--cyan)]" aria-hidden="true" />
          <span className="font-tight text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--cool-white)]">
            JhariaWatch · Risk feed
          </span>
        </span>
        <span className="hidden items-center gap-1.5 rounded-full border border-[var(--line)] px-2.5 py-1 font-tight text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] sm:inline-flex">
          <Satellite size={11} aria-hidden="true" />
          Sentinel-1 SAR
        </span>
      </div>

      <div className="relative overflow-hidden px-5 py-6">
        <div className="scan-line" aria-hidden="true" />
        <div className="relative flex flex-col gap-5">
          {riskFeed.map((row, index) => (
            <div key={row.locality} className="flex items-center gap-4">
              <span className="w-24 shrink-0 text-[12px] text-[var(--text-secondary)] sm:w-28">
                {row.locality}
              </span>
              <span className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.07]">
                <span
                  className="bar-grow absolute inset-y-0 left-0 rounded-full"
                  style={{
                    width: `${row.width}%`,
                    background: `linear-gradient(90deg, ${row.tone}55, ${row.tone})`,
                    animationDelay: `${index * 140}ms`,
                  }}
                />
              </span>
              <span
                className="w-16 shrink-0 text-right font-tight text-[10px] font-semibold uppercase tracking-[0.12em]"
                style={{ color: row.tone }}
              >
                {row.band}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="hairline" />
      <div className="flex items-center justify-between gap-3 px-5 py-4 font-tight text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
        <span>Locality-level early warning</span>
        <span className="text-[var(--text-secondary)]">हिन्दी + English</span>
      </div>
    </div>
  );
}

export default function Hero() {
  const ref = useReveal<HTMLElement>(110);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative isolate overflow-hidden"
      style={{ background: "var(--void)" }}
      aria-label="Hero Section"
    >
      <div className="aurora" aria-hidden="true" />
      <div
        className="dot-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(75%_65%_at_50%_30%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-14 pt-24 sm:px-8 lg:px-12 lg:pb-16 lg:pt-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          {/* Copy */}
          <div>
            <span className="pill reveal">
              <span className="pill-dot" aria-hidden="true" />
              Deep-tech group · Jharkhand, India
            </span>

            <h1 className="display reveal delay-100 mt-6 text-[2.6rem] sm:text-6xl lg:text-[4.2rem]">
              Engineering Intelligence
              <br />
              <span className="gradient-text">for a Safer and Smarter Future.</span>
            </h1>

            <p className="reveal delay-200 mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] lg:text-lg">
              Chakravega Technologies is an Indian deep-tech group that builds companies for
              high-stakes problems. Our flagship,{" "}
              <span className="text-[var(--cool-white)]">JhariaWatch</span>, turns satellite radar
              into household-level land-subsidence early warning for the Jharia Coalfield.
            </p>

            <div className="reveal delay-300 mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link href="/products/jhariawatch" className="btn btn-primary group">
                Explore JhariaWatch
                <ArrowRight size={15} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <a href="#company" className="btn btn-ghost">
                Who We Are
              </a>
            </div>

            <dl className="reveal delay-400 mt-10 flex flex-wrap gap-x-8 gap-y-3 font-tight text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
              <div>
                <dt className="sr-only">Corporate identity number</dt>
                <dd>CIN {SITE.cin}</dd>
              </div>
              <div>
                <dt className="sr-only">Incorporated</dt>
                <dd>Incorporated {SITE.founded} · India</dd>
              </div>
              <div>
                <dt className="sr-only">Operational base</dt>
                <dd>BIT Sindri, Dhanbad</dd>
              </div>
            </dl>
          </div>

          {/* Product panel */}
          <div className="reveal delay-200">
            <RiskPanel />
          </div>
        </div>

        {/* Metrics bento */}
        <div className="mt-14 grid grid-cols-2 gap-3 lg:mt-16 lg:grid-cols-4 lg:gap-4">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`surface-card surface-card-hover reveal delay-${(index + 1) * 100} p-6 lg:p-7`}
            >
              <MetricCounter {...metric} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

