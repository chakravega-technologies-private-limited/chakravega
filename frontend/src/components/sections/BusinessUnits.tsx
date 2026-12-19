"use client";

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
import { useReveal } from "@/components/useReveal";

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
    span: "lg:col-span-3",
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
    span: "lg:col-span-2",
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

/** Decorative terrain + satellite visual for the JhariaWatch card. */
function MiningVisual() {
  return (
    <svg viewBox="0 0 400 220" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="terrainGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="rgba(0,194,255,0.10)" />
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
      <path d="M0,160 Q80,140 140,125 Q200,110 260,100 Q320,92 400,78" fill="none" stroke="rgba(0,194,255,0.22)" strokeWidth="1.5" />
      <path d="M0,178 Q100,160 180,148 Q260,136 320,124 Q360,118 400,104" fill="none" stroke="rgba(0,194,255,0.1)" strokeWidth="1" />
      <circle cx="180" cy="118" r="28" fill="rgba(255,107,74,0.12)" stroke="rgba(255,107,74,0.32)" strokeWidth="1" />
      <circle cx="180" cy="118" r="14" fill="rgba(255,107,74,0.18)" stroke="rgba(255,107,74,0.5)" strokeWidth="1" />
      <circle cx="180" cy="118" r="5" fill="rgba(255,107,74,0.7)" />
      <g transform="translate(320, 32)">
        <rect x="-4" y="-12" width="8" height="16" rx="1" fill="none" stroke="rgba(0,194,255,0.6)" strokeWidth="1.5" />
        <rect x="-14" y="-6" width="10" height="5" rx="1" fill="rgba(0,194,255,0.3)" />
        <rect x="4" y="-6" width="10" height="5" rx="1" fill="rgba(0,194,255,0.3)" />
        <line x1="0" y1="4" x2="180" y2="118" stroke="rgba(0,194,255,0.18)" strokeWidth="1" strokeDasharray="4,4" />
      </g>
      {[[60, 140], [120, 130], [260, 108], [320, 100]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="3" fill="rgba(0,194,255,0.5)" />
      ))}
      <rect x="138" y="80" width="84" height="22" rx="11" fill="rgba(255,107,74,0.14)" stroke="rgba(255,107,74,0.35)" strokeWidth="1" />
      <text x="180" y="95" textAnchor="middle" fill="rgba(255,140,110,0.95)" fontSize="9" fontFamily="Inter Tight, sans-serif" fontWeight="600">
        HIGH RISK ZONE
      </text>
    </svg>
  );
}

/** Decorative modular-architecture visual for the PragyaTek card. */
function DigitalVisual() {
  const blocks = [
    { x: 20, y: 26, w: 100, h: 54 },
    { x: 150, y: 14, w: 120, h: 46 },
    { x: 290, y: 40, w: 90, h: 62 },
    { x: 40, y: 124, w: 110, h: 62 },
    { x: 190, y: 112, w: 80, h: 78 },
    { x: 300, y: 138, w: 85, h: 60 },
  ];
  return (
    <svg viewBox="0 0 400 220" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, i) => (
        <line key={`v${i}`} x1={i * 67} y1="0" x2={i * 67} y2="220" stroke="rgba(0,194,255,0.05)" strokeWidth="1" />
      ))}
      {blocks.map((b, blockIndex) => (
        <g key={blockIndex}>
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx="8" fill="rgba(10,15,22,0.85)" stroke="rgba(0,194,255,0.16)" strokeWidth="1" />
          {[16, 26, 36, 46]
            .filter((dy) => dy < b.h - 12)
            .map((dy, lineIndex) => (
              <rect
                key={lineIndex}
                x={b.x + 12}
                y={b.y + dy}
                width={(b.w - 24) * lineWidths[blockIndex % lineWidths.length][lineIndex]}
                height="4"
                rx="2"
                fill={lineIndex === 0 ? "rgba(0,194,255,0.4)" : "rgba(0,194,255,0.12)"}
              />
            ))}
        </g>
      ))}
      <path d="M120,54 L150,37" stroke="rgba(0,194,255,0.22)" strokeWidth="1.5" fill="none" />
      <path d="M270,37 L290,72" stroke="rgba(0,194,255,0.22)" strokeWidth="1.5" fill="none" />
      <path d="M150,154 L190,148" stroke="rgba(0,194,255,0.22)" strokeWidth="1.5" fill="none" />
      <path d="M270,150 L300,166" stroke="rgba(0,194,255,0.22)" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export default function BusinessUnits() {
  const ref = useReveal<HTMLElement>(110);

  return (
    <section
      id="business-units"
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ background: "var(--surface)" }}
      aria-labelledby="group-companies-heading"
    >
      <div className="aurora opacity-70" aria-hidden="true" />

      <div className="container-wide relative">
        {/* Header */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="pill reveal">02 — Group Companies</span>
            <h2
              id="group-companies-heading"
              className="display reveal delay-100 mt-6 text-3xl sm:text-4xl lg:text-5xl"
            >
              Two companies.
              <br />
              <span className="gradient-text">One engineering standard.</span>
            </h2>
          </div>
          <p className="reveal delay-200 max-w-sm text-[15px] leading-relaxed text-[var(--text-secondary)]">
            Chakravega Technologies operates as a holding company for focused deep-tech businesses.
            Each company runs its own product agenda in a distinct high-impact domain — and all of
            them answer to the same engineering and transparency bar.
          </p>
        </div>

        {/* Holding company strip */}
        <div className="surface-card reveal mt-12 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between lg:px-7">
          <div className="flex items-center gap-3.5">
            <span
              className="pulse-ring relative inline-block h-2 w-2 flex-shrink-0 rounded-full bg-[var(--cyan)]"
              aria-hidden="true"
            />
            <div>
              <div className="font-tight text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                Holding Company
              </div>
              <div className="mt-1 font-tight text-base font-semibold text-[var(--cool-white)] lg:text-lg">
                {SITE.legalName}
              </div>
            </div>
          </div>
          <div className="font-tight text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)] sm:text-right">
            CIN {SITE.cin}
            <br />
            Jharkhand, India
          </div>
        </div>

        {/* Company bento */}
        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          {units.map((unit) => (
            <article
              key={unit.id}
              className={`surface-card surface-card-hover reveal flex flex-col overflow-hidden ${unit.span}`}
            >
              {/* Visual band */}
              <div className="relative h-52 border-b border-[var(--line)] bg-[var(--void)]">
                <div className="grid-overlay opacity-25" aria-hidden="true" />
                {unit.visual === "mining" ? <MiningVisual /> : <DigitalVisual />}
                <span className="pill absolute left-5 top-5 !bg-[rgba(6,9,15,0.72)] backdrop-blur">
                  {unit.accentText}
                </span>
                <span className="absolute bottom-4 right-5 flex items-center gap-2 font-tight text-[10px] uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" aria-hidden="true" />
                  Live platform
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-7 lg:p-8">
                <div className="font-tight text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--cyan)]">
                  {unit.category}
                </div>
                <h3 className="mt-3 font-tight text-2xl font-bold text-[var(--cool-white)] lg:text-3xl">
                  {unit.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {unit.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {unit.capabilities.map((cap) => (
                    <span
                      key={cap.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-white/[0.03] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      <cap.icon size={11} className="text-[var(--cyan)]" aria-hidden="true" />
                      {cap.label}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-1 flex-col gap-5 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <div className="font-tight text-lg font-bold text-[var(--cool-white)]">
                      {unit.stat.value}
                    </div>
                    <div className="font-tight text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {unit.stat.label}
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-3 sm:items-end">
                    <a
                      href={unit.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm group"
                    >
                      {unit.cta}
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                    {unit.path && unit.pathLabel ? (
                      <Link
                        href={unit.path}
                        className="group inline-flex items-center gap-1.5 font-tight text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                      >
                        {unit.pathLabel}
                        <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-0.5" />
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


