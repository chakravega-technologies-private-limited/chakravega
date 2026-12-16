import type { Metadata } from "next";
import Link from "next/link";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  Clock,
  Cpu,
  Database,
  FlaskConical,
  Gauge,
  Globe,
  Landmark,
  Languages,
  Layers,
  Map,
  Newspaper,
  Satellite,
  ShieldCheck,
  Siren,
  Smartphone,
  Users,
} from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { JHARIAWATCH_FAQS } from "@/lib/faqs";
import {
  absoluteUrl,
  buildMetadata,
  faqLd,
  softwareApplicationLd,
} from "@/lib/seo";
import { getCompany } from "@/lib/site";

const company = getCompany("jhariawatch");

export const metadata: Metadata = buildMetadata({
  title: "JhariaWatch — AI Early Warning for Coal Mine Land Subsidence",
  description:
    "JhariaWatch, a Chakravega Technologies company, turns Sentinel-1 satellite radar into locality-level land subsidence early warnings for the Jharia Coalfield — in Hindi and English.",
  path: "/products/jhariawatch",
  keywords: [
    "JhariaWatch",
    "Jharia coalfield subsidence",
    "coal mine subsidence monitoring",
    "coal mine fire Jharia",
    "PS-InSAR India",
    "Sentinel-1 subsidence monitoring",
    "Dhanbad land subsidence",
    "mining safety early warning system",
    "Chakravega Technologies JhariaWatch",
  ],
});

const capabilities = [
  {
    icon: Satellite,
    title: "Satellite monitoring",
    body: "ESA Sentinel-1 C-band radar passes over the Jharia Coalfield roughly every 6 to 12 days, building a growing time series of the exact same ground.",
  },
  {
    icon: Activity,
    title: "Subsidence analytics",
    body: "Change detection across stacked radar scenes converts surface movement into a measurable subsidence rate for every tracked locality.",
  },
  {
    icon: Map,
    title: "Locality risk map",
    body: "Alkusa, Ena Colliery, Bera-Dobari, Bastacola, CK-Siding and more — each plotted with its live rate and risk band.",
  },
  {
    icon: Gauge,
    title: "Instant risk check",
    body: "A resident enters their locality and receives an immediate, plain-language read on how fast the ground beneath it is moving.",
  },
  {
    icon: Bell,
    title: "Threshold-based alerts",
    body: "When a locality crosses a dangerous subsidence rate, JhariaWatch notifies the people who asked to be warned — before the crack appears.",
  },
  {
    icon: Siren,
    title: "Emergency & safety guidance",
    body: "What to do, what to avoid and who to contact when the ground moves, written for families rather than engineers.",
  },
  {
    icon: Newspaper,
    title: "Incident & news intelligence",
    body: "Verified developments around the coalfield surface in one feed so residents and officials share the same picture.",
  },
  {
    icon: Languages,
    title: "Bilingual by design",
    body: "Every screen, alert and explanation is delivered in Hindi and English, because warnings only work if they are understood.",
  },
];

const pipeline = [
  {
    step: "01",
    icon: Database,
    title: "Acquire",
    body: "Open Copernicus Sentinel-1 radar scenes covering the Jharia Coalfield are collected on every orbit pass.",
  },
  {
    step: "02",
    icon: Layers,
    title: "Align",
    body: "Passes are co-registered into a single time series so that week one and week thirty describe the same square metres of land.",
  },
  {
    step: "03",
    icon: Cpu,
    title: "Detect",
    body: "Radar backscatter change over time is analysed to isolate ground movement from noise, vegetation and surface activity.",
  },
  {
    step: "04",
    icon: Gauge,
    title: "Score",
    body: "Each locality receives a subsidence rate in millimetres per year and a risk band that is comparable across the coalfield.",
  },
  {
    step: "05",
    icon: Bell,
    title: "Warn",
    body: "Residents, mine safety officers and administrators receive alerts and guidance in the language they read most comfortably.",
  },
];

const audiences = [
  {
    icon: Users,
    title: "Families & residents",
    body: "People who live, study and work above the coal seams need to know how fast the ground below their home is moving — and what to do about it.",
  },
  {
    icon: ShieldCheck,
    title: "Mine operators & safety officers",
    body: "An independent, satellite-verified view of surface movement complements survey markers and helps prioritise inspection and stabilisation work.",
  },
  {
    icon: Landmark,
    title: "District administration",
    body: "Disaster-management teams get locality-level evidence for preparedness, communication and resource planning.",
  },
  {
    icon: FlaskConical,
    title: "Researchers & journalists",
    body: "A timestamped, reproducible trail of subsidence estimates for studies, audits and public-interest reporting.",
  },
];

const roadmap = [
  {
    icon: Satellite,
    title: "PS-InSAR processing upgrade",
    body: "Persistent-scatterer interferometry on the same Sentinel-1 archive to push displacement accuracy toward sub-millimetre levels.",
  },
  {
    icon: Layers,
    title: "Deeper time series",
    body: "More scenes, more localities and longer baselines, so that risk bands sharpen with every orbit.",
  },
  {
    icon: Building2,
    title: "Institutional dashboards",
    body: "Role-based views for mine operators and district teams that turn locality data into inspection and response workflows.",
  },
  {
    icon: Map,
    title: "Replication across coalfields",
    body: "The pipeline is built to be pointed at other Indian mining regions where the same physical risk exists.",
  },
];
function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
      <div>
        <div className="eyebrow mb-4">{eyebrow}</div>
        <h2
          className="text-3xl lg:text-4xl font-bold tracking-tight max-w-2xl"
          style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
        >
          {title}
        </h2>
      </div>
      {description && (
        <p
          className="max-w-md text-sm leading-relaxed"
          style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default function JhariaWatchPage() {
  return (
    <PageShell>
      <JsonLd
        data={softwareApplicationLd({
          id: `${absoluteUrl("/products/jhariawatch")}#software`,
          name: "JhariaWatch",
          description:
            "Satellite-powered land subsidence monitoring and early-warning platform for the Jharia Coalfield, delivering locality-level risk intelligence and bilingual alerts.",
          url: company.website,
          category: "BusinessApplication",
          featureList: capabilities.map((item) => item.title),
          language: "en-IN",
        })}
      />
      <JsonLd data={faqLd(JHARIAWATCH_FAQS)} />

      <PageHero
        eyebrow="Group Company · Industrial Intelligence & Public Safety"
        title="JhariaWatch: an early-warning system for the ground beneath Jharia."
        description="JhariaWatch is the flagship industrial-intelligence company of Chakravega Technologies. It converts free Sentinel-1 satellite radar passes into locality-level subsidence intelligence for the families, mine operators and administrators of the Jharia Coalfield — so that people move before the ground does."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Group Companies", href: "/?section=business-units" },
          { label: "JhariaWatch", href: "/products/jhariawatch" },
        ]}
        meta={[
          { label: "Status", value: "Live in production" },
          { label: "Category", value: "Industrial intelligence & public safety" },
          { label: "Data source", value: "ESA Sentinel-1 C-band SAR" },
          { label: "Languages", value: "हिन्दी + English" },
        ]}
      >
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[12px] font-semibold tracking-[0.12em] uppercase transition-all duration-300"
            style={{
              background: "var(--cyan)",
              color: "var(--void)",
              fontFamily: "Inter Tight, sans-serif",
            }}
          >
            Open JhariaWatch
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <Link
            href="/?section=contact"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[12px] font-semibold tracking-[0.12em] uppercase border transition-all duration-300 hover:bg-[rgba(0,194,255,0.08)]"
            style={{
              borderColor: "rgba(0,194,255,0.35)",
              color: "var(--cyan)",
              fontFamily: "Inter Tight, sans-serif",
            }}
          >
            Talk to the team
            <ArrowRight size={14} />
          </Link>
        </div>
      </PageHero>
      {/* STORY */}
      <section id="story" className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <SectionHeading
            eyebrow="Our story"
            title="Born above the coal seams, built for the people who live there."
            description="Chakravega was founded in Jharkhand, close enough to the Jharia Coalfield to see what a slow-moving disaster looks like up close."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            <article className="p-8 lg:p-10" style={{ background: "var(--surface-2)" }}>
              <div
                className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4"
                style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
              >
                The observation
              </div>
              <h3
                className="text-xl font-bold mb-4"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                A century-old fire nobody can see
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                Underground coal fires in the Jharia Coalfield have burned for more than a century. They hollow out the strata
                beneath homes, roads, railway lines and schools. Subsidence is slow, then sudden — and by the time a crack is
                visible in a wall, the warning window has usually closed.
              </p>
            </article>

            <article className="p-8 lg:p-10" style={{ background: "var(--surface-2)" }}>
              <div
                className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4"
                style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
              >
                The question
              </div>
              <h3
                className="text-xl font-bold mb-4"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                Can a free satellite become a household warning?
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                Radar satellites already pass over Jharia every few days, freely and openly. The engineering question behind
                JhariaWatch was simple: can that signal be processed, scored and delivered in a form that a family can act on —
                in the language they think in?
              </p>
            </article>

            <article className="p-8 lg:p-10" style={{ background: "var(--surface-2)" }}>
              <div
                className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-4"
                style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
              >
                The answer
              </div>
              <h3
                className="text-xl font-bold mb-4"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                A warning that arrives before the crack
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                JhariaWatch is the working answer: a live platform that tracks localities across the coalfield, publishes their
                subsidence rates, and alerts the people who asked to be warned — built and operated by Chakravega Technologies as
                a long-term public-safety commitment.
              </p>
            </article>
          </div>
        </div>
      </section>
      {/* CAPABILITIES */}
      <section id="platform" className="section-padding" style={{ background: "var(--void)" }}>
        <div className="container-wide">
          <SectionHeading
            eyebrow="The platform"
            title="Eight capabilities, one purpose: move people before the ground does."
            description="Every module of JhariaWatch exists to shorten the distance between a satellite measurement and a household decision."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            {capabilities.map((cap) => (
              <article
                key={cap.title}
                className="group p-7 transition-colors duration-300 hover:bg-[#1A2332]"
                style={{ background: "var(--surface-2)" }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center mb-5 border"
                  style={{
                    borderColor: "rgba(0,194,255,0.25)",
                    background: "rgba(0,194,255,0.06)",
                  }}
                >
                  <cap.icon size={18} style={{ color: "var(--cyan)" }} aria-hidden="true" />
                </div>
                <h3
                  className="text-base font-bold mb-3"
                  style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                >
                  {cap.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                >
                  {cap.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* HOW IT WORKS */}
      <section id="how-it-works" className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <SectionHeading
            eyebrow="How it works"
            title="From an open satellite pass to a warning on a phone."
            description="Five disciplined stages, repeated on every orbit. Nothing is hidden behind a black box — each alert can be traced back to the data window that produced it."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            {pipeline.map((stage) => (
              <article
                key={stage.step}
                className="group p-7 lg:p-8 transition-colors duration-300 hover:bg-[#1A2332]"
                style={{ background: "var(--surface-2)" }}
              >
                <div className="flex items-center justify-between mb-6">
                  <span
                    className="text-3xl font-bold leading-none"
                    style={{ fontFamily: "Inter Tight, sans-serif", color: "rgba(0,194,255,0.35)" }}
                  >
                    {stage.step}
                  </span>
                  <stage.icon size={18} style={{ color: "var(--cyan)" }} aria-hidden="true" />
                </div>
                <h3
                  className="text-base font-bold mb-3"
                  style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                >
                  {stage.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                >
                  {stage.body}
                </p>
              </article>
            ))}
          </div>

          <div
            className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4 p-6 border"
            style={{
              borderColor: "rgba(0,194,255,0.2)",
              background: "rgba(0,194,255,0.04)",
            }}
          >
            <Clock size={20} style={{ color: "var(--cyan)" }} aria-hidden="true" />
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
            >
              <strong style={{ color: "var(--cool-white)" }}>Cadence:</strong> Sentinel-1 revisits the Jharia Coalfield
              approximately every 6 to 12 days. Each pass extends the time series, sharpens the rate estimate and refreshes the
              risk band shown to residents.
            </p>
          </div>
        </div>
      </section>
      {/* AUDIENCES */}
      <section id="audiences" className="section-padding" style={{ background: "var(--void)" }}>
        <div className="container-wide">
          <SectionHeading
            eyebrow="Who it serves"
            title="One platform, four audiences, a single source of truth."
            description="Subsidence is a shared problem, so JhariaWatch is built to be read by the people who live with it and the people responsible for it."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            {audiences.map((audience) => (
              <article
                key={audience.title}
                className="flex items-start gap-5 p-8 lg:p-10 transition-colors duration-300 hover:bg-[#1A2332]"
                style={{ background: "var(--surface-2)" }}
              >
                <div
                  className="flex-shrink-0 w-11 h-11 flex items-center justify-center border"
                  style={{
                    borderColor: "rgba(0,194,255,0.25)",
                    background: "rgba(0,194,255,0.06)",
                  }}
                >
                  <audience.icon size={19} style={{ color: "var(--cyan)" }} aria-hidden="true" />
                </div>
                <div>
                  <h3
                    className="text-lg font-bold mb-3"
                    style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                  >
                    {audience.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                  >
                    {audience.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* ACCESS */}
      <section id="access" className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <SectionHeading
            eyebrow="Access & deployment"
            title="Built as a product, operated as a public service."
            description="JhariaWatch is live today and reachable from any browser. The platform is designed so that the people with the least computing power get the same warning as the people with the most."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            <article className="p-8 lg:p-10" style={{ background: "var(--surface-2)" }}>
              <Globe size={20} style={{ color: "var(--cyan)" }} aria-hidden="true" />
              <h3
                className="mt-5 text-lg font-bold mb-3"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                Web application
              </h3>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                The complete platform — locality risk map, subsidence charts, alerts, emergency guidance, safety advisories
                and reports — with nothing to install.
              </p>
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
              >
                jhariawatch.chakravega.com
                <ArrowUpRight size={13} />
              </a>
            </article>

            <article className="p-8 lg:p-10" style={{ background: "var(--surface-2)" }}>
              <Smartphone size={20} style={{ color: "var(--cyan)" }} aria-hidden="true" />
              <h3
                className="mt-5 text-lg font-bold mb-3"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                Android application
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                A mobile build for residents so that a warning reaches the phone in a pocket — not an inbox that is opened
                once a week. Notification preferences are controlled by the user, locality by locality.
              </p>
            </article>

            <article className="p-8 lg:p-10" style={{ background: "var(--surface-2)" }}>
              <Gauge size={20} style={{ color: "var(--cyan)" }} aria-hidden="true" />
              <h3
                className="mt-5 text-lg font-bold mb-3"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                Free to check, optional Pro
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                Checking the risk of a locality is free for everyone. Continuous monitoring, detailed reports and
                subscription alerts are offered through an optional Pro plan that funds the platform.
              </p>
            </article>
          </div>

          <div
            className="mt-10 flex items-start gap-4 p-6 border"
            style={{
              borderColor: "rgba(255,178,36,0.28)",
              background: "rgba(255,178,36,0.05)",
            }}
          >
            <AlertTriangle
              size={20}
              style={{ color: "rgb(255,178,36)" }}
              className="flex-shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
            >
              <strong style={{ color: "var(--cool-white)" }}>Independent decision support.</strong> JhariaWatch does not
              replace official surveys, mine-management directives or district administration orders. In an emergency,
              always follow the instructions of the authorities and local emergency services first.
            </p>
          </div>
        </div>
      </section>
      {/* ROADMAP */}
      <section id="roadmap" className="section-padding" style={{ background: "var(--void)" }}>
        <div className="container-wide">
          <SectionHeading
            eyebrow="Roadmap"
            title="Where JhariaWatch goes next."
            description="The platform improves on every satellite pass. These are the four engineering priorities the team is working through."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            {roadmap.map((item) => (
              <article
                key={item.title}
                className="p-8 lg:p-10 transition-colors duration-300 hover:bg-[#1A2332]"
                style={{ background: "var(--surface-2)" }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="flex-shrink-0 w-11 h-11 flex items-center justify-center border"
                    style={{
                      borderColor: "rgba(0,194,255,0.25)",
                      background: "rgba(0,194,255,0.06)",
                    }}
                  >
                    <item.icon size={19} style={{ color: "var(--cyan)" }} aria-hidden="true" />
                  </div>
                  <div>
                    <h3
                      className="text-lg font-bold mb-3"
                      style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                    >
                      {item.body}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* TRUST & GOVERNANCE */}
      <section id="trust" className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <div className="eyebrow mb-4">Governance & trust</div>
              <h2
                className="text-3xl lg:text-4xl font-bold tracking-tight mb-6"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                A warning is only useful if people believe it.
              </h2>
              <p
                className="text-sm lg:text-base leading-relaxed mb-8"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                Safety claims carry a duty of honesty. JhariaWatch is governed by the same transparency commitments that bind
                every Chakravega company: publish the inputs, show the reasoning, protect the people who trust the output.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/transparency"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                  style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  Transparency commitments
                  <ArrowRight size={13} />
                </Link>
                <Link
                  href="/investors"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                  style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  Investor relations
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <ul className="flex flex-col gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
              {[
                {
                  title: "Open inputs",
                  body: "Every estimate begins with open Copernicus Sentinel-1 data, so what JhariaWatch publishes can be reproduced by anyone.",
                },
                {
                  title: "Explainable alerts",
                  body: "Each warning names the locality, the measured subsidence rate and the data window that produced it — never a bare score.",
                },
                {
                  title: "Privacy by design",
                  body: "Residents decide which localities they follow, and their personal details are never sold or shared with advertisers.",
                },
                {
                  title: "Human accountability",
                  body: "The platform supports decisions made by people. It never issues evacuation orders and never claims to replace the authorities.",
                },
              ].map((item) => (
                <li key={item.title} className="p-6 lg:p-7" style={{ background: "var(--surface-2)" }}>
                  <div className="flex items-start gap-4">
                    <span
                      className="mt-2 inline-block w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ background: "var(--cyan)" }}
                      aria-hidden="true"
                    />
                    <div>
                      <h3
                        className="text-base font-bold mb-2"
                        style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                      >
                        {item.title}
                      </h3>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                      >
                        {item.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      {/* FAQ */}
      <section id="faq" className="section-padding" style={{ background: "var(--void)" }}>
        <div className="container-wide">
          <SectionHeading
            eyebrow="Questions"
            title="What people ask about JhariaWatch."
            description="Straight answers on the data, the method and the limits of the platform."
          />
          <div className="max-w-4xl">
            <FaqAccordion items={JHARIAWATCH_FAQS} id="jhariawatch-faq" />
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section
        className="relative overflow-hidden"
        style={{ background: "var(--surface)", borderTop: "1px solid rgba(61,90,107,0.2)" }}
      >
        <div className="absolute inset-0 grid-overlay opacity-30" aria-hidden="true" />
        <div className="container-wide relative py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            <div className="max-w-2xl">
              <div className="eyebrow mb-4">See it live</div>
              <h2
                className="text-3xl lg:text-4xl font-bold tracking-tight mb-4"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                Check the ground beneath any Jharia locality.
              </h2>
              <p
                className="text-sm lg:text-base leading-relaxed"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                JhariaWatch is live, bilingual and free to try. Open the platform, look up a locality, and see the subsidence
                picture for yourself.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[12px] font-semibold tracking-[0.12em] uppercase transition-all duration-300"
                style={{
                  background: "var(--cyan)",
                  color: "var(--void)",
                  fontFamily: "Inter Tight, sans-serif",
                }}
              >
                Open JhariaWatch
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <Link
                href="/?section=business-units"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-[12px] font-semibold tracking-[0.12em] uppercase border transition-all duration-300 hover:bg-[rgba(0,194,255,0.08)]"
                style={{
                  borderColor: "rgba(0,194,255,0.35)",
                  color: "var(--cyan)",
                  fontFamily: "Inter Tight, sans-serif",
                }}
              >
                Back to group companies
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

