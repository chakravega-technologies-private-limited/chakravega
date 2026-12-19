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
    <div className="mb-14 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <span className="pill">{eyebrow}</span>
        <h2 className="display mt-5 max-w-2xl text-3xl sm:text-4xl">{title}</h2>
      </div>
      {description && (
        <p className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">{description}</p>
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
        <div className="flex flex-col gap-4 sm:flex-row">
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary group"
          >
            Open JhariaWatch
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
          <Link href="/?section=contact" className="btn btn-ghost">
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

          <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            <article className="surface-card surface-card-hover p-8 lg:p-10">
              <span className="eyebrow">The observation</span>
              <h3 className="mt-5 font-tight text-xl font-bold text-[var(--cool-white)]">
                A century-old fire nobody can see
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Underground coal fires in the Jharia Coalfield have burned for more than a century. They hollow out the strata
                beneath homes, roads, railway lines and schools. Subsidence is slow, then sudden — and by the time a crack is
                visible in a wall, the warning window has usually closed.
              </p>
            </article>

            <article className="surface-card surface-card-hover p-8 lg:p-10">
              <span className="eyebrow">The question</span>
              <h3 className="mt-5 font-tight text-xl font-bold text-[var(--cool-white)]">
                Can a free satellite become a household warning?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Radar satellites already pass over Jharia every few days, freely and openly. The engineering question behind
                JhariaWatch was simple: can that signal be processed, scored and delivered in a form that a family can act on —
                in the language they think in?
              </p>
            </article>

            <article className="surface-card surface-card-hover p-8 lg:p-10">
              <span className="eyebrow">The answer</span>
              <h3 className="mt-5 font-tight text-xl font-bold text-[var(--cool-white)]">
                A warning that arrives before the crack
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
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

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {capabilities.map((cap) => (
              <article key={cap.title} className="surface-card surface-card-hover p-7">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.25)] bg-[rgba(0,194,255,0.06)] text-[var(--cyan)]">
                  <cap.icon size={18} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-tight text-base font-bold text-[var(--cool-white)]">{cap.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">{cap.body}</p>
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

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {pipeline.map((stage) => (
              <article key={stage.step} className="surface-card surface-card-hover p-7">
                <div className="flex items-center justify-between">
                  <span className="font-tight text-3xl font-bold leading-none text-[rgba(0,194,255,0.35)]">
                    {stage.step}
                  </span>
                  <stage.icon size={18} className="text-[var(--cyan)]" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-tight text-base font-bold text-[var(--cool-white)]">{stage.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">{stage.body}</p>
              </article>
            ))}
          </div>

          <div
            className="surface-card mt-10 flex flex-col items-start gap-4 p-6 sm:flex-row sm:items-center"
            style={{ borderColor: "rgba(0,194,255,0.2)", background: "rgba(0,194,255,0.04)" }}
          >
            <Clock size={20} className="flex-shrink-0 text-[var(--cyan)]" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--cool-white)]">Cadence:</strong> Sentinel-1 revisits the Jharia Coalfield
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

          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            {audiences.map((audience) => (
              <article key={audience.title} className="surface-card surface-card-hover flex items-start gap-5 p-8 lg:p-10">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.25)] bg-[rgba(0,194,255,0.06)] text-[var(--cyan)]">
                  <audience.icon size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-tight text-lg font-bold text-[var(--cool-white)]">{audience.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">{audience.body}</p>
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

          <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            <article className="surface-card surface-card-hover p-8 lg:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.25)] bg-[rgba(0,194,255,0.06)] text-[var(--cyan)]">
                <Globe size={19} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-tight text-lg font-bold text-[var(--cool-white)]">Web application</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                The complete platform — locality risk map, subsidence charts, alerts, emergency guidance, safety advisories
                and reports — with nothing to install.
              </p>
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-6 inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
              >
                jhariawatch.chakravega.com
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </article>

            <article className="surface-card surface-card-hover p-8 lg:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.25)] bg-[rgba(0,194,255,0.06)] text-[var(--cyan)]">
                <Smartphone size={19} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-tight text-lg font-bold text-[var(--cool-white)]">Android application</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                A mobile build for residents so that a warning reaches the phone in a pocket — not an inbox that is opened
                once a week. Notification preferences are controlled by the user, locality by locality.
              </p>
            </article>

            <article className="surface-card surface-card-hover p-8 lg:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.25)] bg-[rgba(0,194,255,0.06)] text-[var(--cyan)]">
                <Gauge size={19} aria-hidden="true" />
              </span>
              <h3 className="mt-5 font-tight text-lg font-bold text-[var(--cool-white)]">Free to check, optional Pro</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                Checking the risk of a locality is free for everyone. Continuous monitoring, detailed reports and
                subscription alerts are offered through an optional Pro plan that funds the platform.
              </p>
            </article>
          </div>

          <div
            className="mt-10 flex items-start gap-4 rounded-2xl p-6"
            style={{
              border: "1px solid rgba(255,178,36,0.28)",
              background: "rgba(255,178,36,0.05)",
            }}
          >
            <AlertTriangle
              size={20}
              style={{ color: "rgb(255,178,36)" }}
              className="mt-0.5 flex-shrink-0"
              aria-hidden="true"
            />
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <strong className="text-[var(--cool-white)]">Independent decision support.</strong> JhariaWatch does not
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

          <div className="grid gap-4 sm:grid-cols-2 lg:gap-6">
            {roadmap.map((item) => (
              <article key={item.title} className="surface-card surface-card-hover flex items-start gap-5 p-8 lg:p-10">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.25)] bg-[rgba(0,194,255,0.06)] text-[var(--cyan)]">
                  <item.icon size={19} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-tight text-lg font-bold text-[var(--cool-white)]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {/* TRUST & GOVERNANCE */}
      <section id="trust" className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="lg:sticky lg:top-28">
              <span className="pill">Governance &amp; trust</span>
              <h2 className="display mt-6 text-3xl sm:text-4xl">
                A warning is only useful if people believe it.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] lg:text-base">
                Safety claims carry a duty of honesty. JhariaWatch is governed by the same transparency commitments that bind
                every Chakravega company: publish the inputs, show the reasoning, protect the people who trust the output.
              </p>
              <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <Link href="/transparency" className="btn btn-ghost btn-sm">
                  Transparency commitments
                  <ArrowRight size={13} />
                </Link>
                <Link href="/investors" className="btn btn-ghost btn-sm">
                  Investor relations
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>

            <ul className="flex flex-col gap-3">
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
                <li key={item.title} className="surface-card flex items-start gap-4 p-6 lg:p-7">
                  <span
                    className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--cyan)]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-tight text-base font-bold text-[var(--cool-white)]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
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
        <div className="dot-grid absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-wide relative py-20 lg:py-28">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="pill">See it live</span>
              <h2 className="display mt-6 text-3xl sm:text-4xl">Check the ground beneath any Jharia locality.</h2>
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] lg:text-base">
                JhariaWatch is live, bilingual and free to try. Open the platform, look up a locality, and see the subsidence
                picture for yourself.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={company.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary group"
              >
                Open JhariaWatch
                <ArrowUpRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <Link href="/?section=business-units" className="btn btn-ghost group">
                Back to group companies
                <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

