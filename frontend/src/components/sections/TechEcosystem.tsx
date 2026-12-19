"use client";

import { useEffect, useRef, useState } from "react";
import { Brain, Cpu, Database, Globe, Server } from "lucide-react";
import { useReveal } from "@/components/useReveal";

const flowSteps = [
  { icon: Database, label: "Data Sources", sub: "Satellite · Sensors · Telemetry · Enterprise", highlight: false },
  { icon: Brain, label: "Artificial Intelligence", sub: "Machine Learning · Computer Vision · NLP", highlight: false },
  { icon: Cpu, label: "Decision Intelligence", sub: "Risk Models · Prediction Engines · Analytics", highlight: false },
  { icon: Server, label: "Enterprise Systems", sub: "APIs · Dashboards · Integration Layer", highlight: false },
  { icon: Globe, label: "Human Impact", sub: "Safety · Efficiency · Growth · Outcomes", highlight: true },
];

const method = ["Observe", "Analyze", "Predict", "Act"];

export default function TechEcosystem() {
  const ref = useReveal<HTMLElement>(95);
  const flowRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(-1);

  useEffect(() => {
    const node = flowRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setActiveStep(flowSteps.length - 1);
      return;
    }
    const timers: number[] = [];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        flowSteps.forEach((_, index) => {
          timers.push(window.setTimeout(() => setActiveStep(index), 500 + index * 280));
        });
        observer.disconnect();
      },
      { threshold: 0.2 }
    );
    observer.observe(node);
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      observer.disconnect();
    };
  }, []);

  return (
    <section
      id="technology"
      ref={ref}
      className="section-padding relative overflow-hidden"
      style={{ background: "var(--surface)" }}
    >
      <div
        className="dot-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(80%_60%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="container-wide relative">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="pill reveal">Technology Ecosystem</span>
          <h2 className="display reveal delay-100 mt-6 text-3xl sm:text-4xl lg:text-5xl">
            How Data Becomes
            <br />
            <span className="gradient-text">Intelligence.</span>
          </h2>
          <p className="reveal delay-200 mt-6 text-[15px] leading-relaxed text-[var(--text-secondary)] lg:text-base">
            Every platform we build follows the same architectural philosophy: convert raw inputs
            into high-confidence decisions that drive action.
          </p>
        </div>

        {/* Pipeline rail */}
        <div className="reveal mt-16 hidden lg:block" aria-hidden="true">
          <div
            className="h-px w-full"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(0,194,255,0.45), rgba(110,123,255,0.45), transparent)",
            }}
          />
        </div>

        {/* Pipeline */}
        <div ref={flowRef} className="reveal mt-6 grid gap-3 lg:grid-cols-5 lg:gap-4">
          {flowSteps.map((step, index) => {
            const isActive = activeStep >= index;
            return (
              <div
                key={step.label}
                className="surface-card flex flex-col p-6 transition-all duration-700"
                style={{
                  opacity: isActive ? 1 : 0.42,
                  borderColor: isActive
                    ? step.highlight
                      ? "rgba(0,194,255,0.45)"
                      : "rgba(0,194,255,0.2)"
                    : undefined,
                  boxShadow:
                    isActive && step.highlight
                      ? "0 24px 70px rgba(0,0,0,0.45), 0 0 50px rgba(0,194,255,0.14)"
                      : undefined,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.2)] bg-[rgba(0,194,255,0.07)] transition-colors duration-500"
                    style={{ color: isActive ? "var(--cyan)" : "var(--steel)" }}
                  >
                    <step.icon size={17} aria-hidden="true" />
                  </span>
                  <span className="font-tight text-[11px] tracking-[0.2em] text-[var(--text-muted)]">
                    0{index + 1}
                  </span>
                </div>

                <div className="mt-5 font-tight text-sm font-semibold text-[var(--cool-white)]">
                  {step.label}
                </div>
                <div className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {step.sub}
                </div>
              </div>
            );
          })}
        </div>

        {/* Method */}
        <div className="mt-20 lg:mt-24">
          <div className="hairline" />
          <div className="mt-14 text-center">
            <span className="pill reveal">The Chakravega Method</span>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
            {method.map((word, index) => (
              <div
                key={word}
                className="surface-card surface-card-hover reveal p-7 text-center lg:p-8"
              >
                <div className="font-tight text-2xl font-bold tracking-tight text-[var(--cool-white)] lg:text-3xl">
                  {word}
                  <span className="text-[var(--cyan)]">.</span>
                </div>
                <div className="mt-2 font-tight text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  Step {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
