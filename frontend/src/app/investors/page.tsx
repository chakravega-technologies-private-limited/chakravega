import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Investor Relations",
  description:
    "Corporate details, registered identifiers and investor contact points for Chakravega Technologies Private Limited, the Indian deep-tech holding company behind JhariaWatch.",
  path: "/investors",
  keywords: [
    "Chakravega Technologies investors",
    "Chakravega CIN U62099JH2026PTC028403",
    "deep-tech holding company India investor relations",
  ],
});

const facts = [
  { label: "Registered name", value: SITE.legalName },
  { label: "Corporate Identity Number (CIN)", value: SITE.cin },
  { label: "Legal form", value: "Private limited company, incorporated in India" },
  { label: "Incorporation year", value: SITE.founded },
  { label: "Registered office", value: "Japla, Palamau, Jharkhand – 822116, India" },
  { label: "Operational office", value: "BIT Sindri, Sindri, Dhanbad – 828123, Jharkhand, India" },
];

export default function InvestorsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Investor Relations"
        title="Investor relations at Chakravega Technologies."
        description="Chakravega Technologies Private Limited is an Indian deep-tech holding company that builds and operates focused technology businesses, including JhariaWatch and PragyaTek Solutions. This page lists the corporate identifiers and contact points used for investor correspondence."
        crumbs={[{ label: "Home", href: "/" }, { label: "Investors", href: "/investors" }]}
      />

      <section className="section-padding relative" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <span className="pill">Corporate details</span>
          <h2 className="display mt-6 max-w-2xl text-3xl sm:text-4xl">Registered identity</h2>

          <dl className="mt-12 grid gap-3 sm:grid-cols-2 lg:gap-4">
            {facts.map((fact) => (
              <div key={fact.label} className="surface-card surface-card-hover p-6 lg:p-7">
                <dt className="font-tight text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {fact.label}
                </dt>
                <dd
                  className={
                    fact.label.startsWith("Corporate Identity")
                      ? "mt-2 font-mono text-sm font-medium text-[var(--cyan)]"
                      : "mt-2 text-sm font-medium text-[var(--cool-white)]"
                  }
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section-padding relative" style={{ background: "var(--void)" }}>
        <div className="container-wide">
          <div className="grid gap-4 lg:grid-cols-2 lg:gap-6">
            <div className="surface-card p-8 lg:p-10">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.2)] bg-[rgba(0,194,255,0.07)] text-[var(--cyan)]">
                <Mail size={18} aria-hidden="true" />
              </span>
              <h2 className="mt-5 font-tight text-xl font-bold text-[var(--cool-white)]">
                Investor &amp; corporate enquiries
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                All investor correspondence is handled through the corporate email address below. Please include your
                organisation, the entity you are representing and the nature of your enquiry.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="group mt-6 inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
              >
                {SITE.email}
                <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
              <p className="mt-4 text-xs text-[var(--text-muted)]">Phone: {SITE.phone}</p>
            </div>

            <div className="surface-card p-8 lg:p-10">
              <h2 className="font-tight text-xl font-bold text-[var(--cool-white)]">Related disclosures</h2>
              <div className="hairline my-6" />
              <div className="flex flex-col items-start gap-4">
                <Link
                  href="/transparency"
                  className="group inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                >
                  Transparency &amp; governance
                  <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/reports"
                  className="group inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                >
                  Reports &amp; filings
                  <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="/products/jhariawatch"
                  className="group inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                >
                  JhariaWatch company profile
                  <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                </Link>
              </div>
              <p className="mt-7 text-xs leading-relaxed text-[var(--text-muted)]">
                Chakravega Technologies Private Limited is a privately held company. Nothing on this page constitutes an
                offer to sell or a solicitation to buy securities.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
