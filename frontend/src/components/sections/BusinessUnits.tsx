"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Globe,
  Layers,
  MapPin,
  Satellite,
  Shield,
  Workflow,
} from "lucide-react";
import { SITE, getCompany } from "@/lib/site";

const jhariawatch = getCompany("jhariawatch");
const pragyatek = getCompany("pragyatek");

const units = [
  {
    id: "jhariawatch",
    category: "Industrial Intelligence & Public Safety",
    name: jhariawatch.name,
    description:
      "AI-powered coal mine subsidence prediction and early warning platform integrating satellite intelligence, geospatial analytics, and machine learning — designed for the Jharia Coalfield and scalable across mining regions.",
    capabilities: [
      { icon: AlertTriangle, label: "Risk Prediction" },
      { icon: Shield, label: "Early Warning" },
      { icon: Satellite, label: "Satellite Monitoring" },
      { icon: MapPin, label: "Geospatial Intelligence" },
      { icon: Layers, label: "Decision Support" },
    ],
    href: jhariawatch.website,
    path: jhariawatch.path,
    pathLabel: "Read the JhariaWatch story",
    cta: "Visit JhariaWatch",
    accentText: "Industrial Intelligence",
    stat: { value: "ESA Sentinel-1", label: "SAR Data Integration" },
    visual: "mining" as const,
  },
  {
    id: "pragyatek",
    category: "Digital Infrastructure & AI Engineering",
    name: pragyatek.name,
    description:
      "Designing enterprise-grade digital systems and intelligent automation platforms that help organizations scale their digital operations, integrate AI capabilities, and build robust software foundations.",
    capabilities: [
      { icon: Code2, label: "Web Development" },
      { icon: Globe, label: "Mobile Applications" },
      { icon: Bot, label: "AI Agents" },
      { icon: Layers, label: "ML Solutions" },
      { icon: Workflow, label: "Process Automation" },
    ],
    href: pragyatek.website,
    path: pragyatek.path,
    pathLabel: "",
    cta: "Visit PragyaTek",
    accentText: "Digital Infrastructure",
    stat: { value: "Enterprise", label: "Grade Platforms" },
    visual: "digital" as const,
  },
];

const lineWidths = [
  [0.72, 0.55, 0.83, 0.46],
  [0.61, 0.9, 0.52, 0.7],
  [0.8, 0.44, 0.68, 0.58],
  [0.66, 0.78, 0.5, 0.86],
  [0.55, 0.62, 0.75, 0.48],
  [0.9, 0.5, 0.6, 0.72],
];
function MiningVisual() {
  return (
    <div className="relative w-full h-full overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 400 220" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="terrainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="rgba(0,194,255,0.08)" />
            <stop offset="100%" stopColor="rgba(0,194,255,0)" />
          </linearGradient>
        </defs>
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 57} y1="0" x2={i * 57} y2="220" stroke="rgba(0,194,255,0.06)" strokeWidth="1" />
        ))}
        {Array.from({ length: 5 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 47} x2="400" y2={i * 47} stroke="rgba(0,194,255,0.06)" strokeWidth="1" />
        ))}
        <path d="M0,160 Q80,140 140,125 Q200,110 260,100 Q320,92 400,78 L400,220 L0,220 Z" fill="url(#terrainGrad)" />
        <path
          d="M0,160 Q80,140 140,125 Q200,110 260,100 Q320,92 400,78"
          fill="none"
          stroke="rgba(0,194,255,0.2)"
          strokeWidth="1.5"
        />
        <path
          d="M0,178 Q100,160 180,148 Q260,136 320,124 Q360,118 400,104"
          fill="none"
          stroke="rgba(0,194,255,0.1)"
          strokeWidth="1"
        />
        <circle cx="180" cy="118" r="28" fill="rgba(255,80,0,0.12)" stroke="rgba(255,80,0,0.3)" strokeWidth="1" />
        <circle cx="180" cy="118" r="14" fill="rgba(255,80,0,0.18)" stroke="rgba(255,80,0,0.5)" strokeWidth="1" />
        <circle cx="180" cy="118" r="5" fill="rgba(255,80,0,0.6)" />
        <g transform="translate(320, 32)">
          <rect x="-4" y="-12" width="8" height="16" rx="1" fill="none" stroke="rgba(0,194,255,0.6)" strokeWidth="1.5" />
          <rect x="-14" y="-6" width="10" height="5" rx="1" fill="rgba(0,194,255,0.3)" />
          <rect x="4" y="-6" width="10" height="5" rx="1" fill="rgba(0,194,255,0.3)" />
          <line x1="0" y1="4" x2="180" y2="118" stroke="rgba(0,194,255,0.15)" strokeWidth="1" strokeDasharray="4,4" />
        </g>
        {[[60, 140], [120, 130], [260, 108], [320, 100]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill="rgba(0,194,255,0.5)" />
        ))}
        <rect x="138" y="80" width="84" height="22" rx="2" fill="rgba(255,80,0,0.12)" stroke="rgba(255,80,0,0.3)" strokeWidth="1" />
        <text
          x="180"
          y="95"
          textAnchor="middle"
          fill="rgba(255,120,0,0.8)"
          fontSize="9"
          fontFamily="Inter Tight, sans-serif"
          fontWeight="600"
        >
          HIGH RISK ZONE
        </text>
      </svg>
    </div>
  );
}

function DigitalVisual() {
  return (
    <div className="relative w-full h-full overflow-hidden" aria-hidden="true">
      <svg viewBox="0 0 400 220" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0,194,255,0)" />
            <stop offset="50%" stopColor="rgba(0,194,255,0.6)" />
            <stop offset="100%" stopColor="rgba(0,194,255,0)" />
          </linearGradient>
        </defs>
        {Array.from({ length: 7 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 67} y1="0" x2={i * 67} y2="220" stroke="rgba(0,194,255,0.05)" strokeWidth="1" />
        ))}
        {Array.from({ length: 4 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 55} x2="400" y2={i * 55} stroke="rgba(0,194,255,0.05)" strokeWidth="1" />
        ))}
        {[
          { x: 20, y: 26, w: 100, h: 54 },
          { x: 150, y: 14, w: 120, h: 46 },
          { x: 290, y: 40, w: 90, h: 62 },
          { x: 40, y: 124, w: 110, h: 62 },
          { x: 190, y: 112, w: 80, h: 78 },
          { x: 300, y: 138, w: 85, h: 60 },
        ].map((b, blockIndex) => (
          <g key={blockIndex}>
            <rect
              x={b.x}
              y={b.y}
              width={b.w}
              height={b.h}
              rx="4"
              fill="rgba(13,17,23,0.8)"
              stroke="rgba(0,194,255,0.15)"
              strokeWidth="1"
            />
            {[12, 22, 32, 42]
              .filter((dy) => dy < b.h - 10)
              .map((dy, lineIndex) => (
                <rect
                  key={lineIndex}
                  x={b.x + 10}
                  y={b.y + dy}
                  width={(b.w - 20) * lineWidths[blockIndex][lineIndex]}
                  height="4"
                  rx="2"
                  fill={lineIndex === 0 ? "rgba(0,194,255,0.4)" : "rgba(0,194,255,0.12)"}
                />
              ))}
          </g>
        ))}
        <path d="M120,54 L150,37" stroke="rgba(0,194,255,0.25)" strokeWidth="1.5" fill="none" />
        <path d="M270,37 L290,72" stroke="rgba(0,194,255,0.25)" strokeWidth="1.5" fill="none" />
        <path d="M150,154 L190,148" stroke="rgba(0,194,255,0.25)" strokeWidth="1.5" fill="none" />
        <path d="M270,150 L300,166" stroke="rgba(0,194,255,0.25)" strokeWidth="1.5" fill="none" />
        <line x1="0" y1="110" x2="400" y2="110" stroke="url(#flowGrad)" strokeWidth="1" />
      </svg>
    </div>
  );
}
export default function BusinessUnits() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 120);
            });
          }
        });
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="business-units"
      className="section-padding"
      style={{ background: "var(--surface)" }}
      ref={sectionRef}
      aria-labelledby="group-companies-heading"
    >
      <div className="container-wide">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <div className="eyebrow mb-5 reveal">Group Companies</div>
            <h2
              id="group-companies-heading"
              className="text-3xl lg:text-5xl font-bold tracking-tight reveal delay-100"
              style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
            >
              Two companies.
              <br />
              <span style={{ color: "var(--cyan)" }}>One engineering standard.</span>
            </h2>
          </div>
          <p
            className="max-w-sm text-sm leading-relaxed reveal delay-200"
            style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
          >
            Chakravega Technologies operates as a holding company for focused deep-tech businesses. Each company runs its
            own product agenda in a distinct high-impact domain — and all of them answer to the same engineering and
            transparency bar.
          </p>
        </div>

        {/* Group structure: holding company node */}
        <div className="flex flex-col items-center reveal">
          <div
            className="w-full max-w-xl border px-6 py-5 text-center"
            style={{ borderColor: "rgba(0,194,255,0.25)", background: "var(--surface-2)" }}
          >
            <div className="eyebrow mb-2">Holding Company</div>
            <div
              className="text-base lg:text-lg font-bold"
              style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
            >
              {SITE.legalName}
            </div>
            <div
              className="mt-2 text-[10px] tracking-[0.15em] uppercase"
              style={{ color: "var(--text-muted)", fontFamily: "Inter Tight, sans-serif" }}
            >
              CIN {SITE.cin} · Jharkhand, India
            </div>
          </div>
          <div
            className="w-px h-10"
            style={{ background: "linear-gradient(180deg, rgba(0,194,255,0.45), rgba(0,194,255,0.05))" }}
            aria-hidden="true"
          />
        </div>

        {/* Company cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
          {units.map((unit) => (
            <article
              key={unit.id}
              className="flex flex-col reveal"
              style={{ background: "var(--surface-2)" }}
            >
              {/* Visual band */}
              <div className="relative h-[200px] sm:h-[220px]" style={{ background: "var(--void)" }}>
                <div className="absolute inset-0 grid-overlay opacity-30" aria-hidden="true" />
                {unit.visual === "mining" ? <MiningVisual /> : <DigitalVisual />}
                <div
                  className="absolute bottom-0 left-0 right-0 px-6 py-4 border-t flex items-center justify-between"
                  style={{
                    borderColor: "rgba(61,90,107,0.2)",
                    background: "rgba(8,11,16,0.72)",
                    backdropFilter: "blur(10px)",
                  }}
                >
                  <span
                    className="text-[10px] tracking-[0.2em] uppercase font-semibold"
                    style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                  >
                    {unit.accentText}
                  </span>
                  <span
                    className="inline-flex items-center gap-2 text-[10px] tracking-[0.15em] uppercase"
                    style={{ color: "var(--text-muted)", fontFamily: "Inter Tight, sans-serif" }}
                  >
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full animate-pulse"
                      style={{ background: "var(--cyan)" }}
                      aria-hidden="true"
                    />
                    Live platform
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 lg:p-10 flex flex-col flex-1">
                <div className="eyebrow mb-3">{unit.category}</div>
                <h3
                  className="text-2xl lg:text-3xl font-bold mb-4"
                  style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                >
                  {unit.name}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-7"
                  style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                >
                  {unit.description}
                </p>

                {/* Capabilities */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {unit.capabilities.map((cap) => (
                    <div
                      key={cap.label}
                      className="flex items-center gap-1.5 px-3 py-1.5 border text-[11px] font-medium tracking-wide"
                      style={{
                        borderColor: "rgba(0,194,255,0.15)",
                        color: "var(--text-secondary)",
                        fontFamily: "Inter Tight, sans-serif",
                        background: "rgba(0,194,255,0.04)",
                      }}
                    >
                      <cap.icon size={11} style={{ color: "var(--cyan)" }} aria-hidden="true" />
                      {cap.label}
                    </div>
                  ))}
                </div>

                {/* Stat + CTAs */}
                <div className="mt-auto flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                  <div>
                    <div
                      className="text-lg font-bold"
                      style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cyan)" }}
                    >
                      {unit.stat.value}
                    </div>
                    <div
                      className="text-[11px] tracking-wide"
                      style={{ color: "var(--text-muted)", fontFamily: "Inter Tight, sans-serif" }}
                    >
                      {unit.stat.label}
                    </div>
                  </div>
                  <div className="flex flex-col gap-3 sm:items-end">
                    <a
                      href={unit.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 px-6 py-3 text-[12px] font-semibold tracking-[0.08em] uppercase border transition-all duration-300 hover:bg-[rgba(0,194,255,0.1)]"
                      style={{
                        borderColor: "rgba(0,194,255,0.3)",
                        color: "var(--cyan)",
                        fontFamily: "Inter Tight, sans-serif",
                      }}
                    >
                      {unit.cta}
                      <ArrowUpRight
                        size={13}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                    {unit.path && unit.pathLabel ? (
                      <Link
                        href={unit.path}
                        className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                        style={{ color: "var(--text-secondary)", fontFamily: "Inter Tight, sans-serif" }}
                      >
                        {unit.pathLabel}
                        <ArrowRight size={12} />
                      </Link>
                    ) : null}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}


