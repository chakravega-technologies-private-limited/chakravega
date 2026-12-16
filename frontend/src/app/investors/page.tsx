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

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="eyebrow mb-4">Corporate details</div>
          <h2
            className="text-2xl lg:text-3xl font-bold tracking-tight mb-10"
            style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
          >
            Registered identity
          </h2>

          <dl className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            {facts.map((fact) => (
              <div key={fact.label} className="p-6 lg:p-7" style={{ background: "var(--surface-2)" }}>
                <dt
                  className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-2"
                  style={{ color: "var(--text-muted)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  {fact.label}
                </dt>
                <dd
                  className="text-sm font-medium"
                  style={{
                    color: fact.label.startsWith("Corporate Identity") ? "var(--cyan)" : "var(--cool-white)",
                    fontFamily: fact.label.startsWith("Corporate Identity")
                      ? "ui-monospace, SFMono-Regular, Menlo, monospace"
                      : "Inter, sans-serif",
                  }}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <section className="section-padding" style={{ background: "var(--void)" }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            <div className="p-8 lg:p-10" style={{ background: "var(--surface-2)" }}>
              <Mail size={20} style={{ color: "var(--cyan)" }} aria-hidden="true" />
              <h2
                className="mt-5 text-xl font-bold mb-3"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                Investor & corporate enquiries
              </h2>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                All investor correspondence is handled through the corporate email address below. Please include your
                organisation, the entity you are representing and the nature of your enquiry.
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
              >
                {SITE.email}
                <ArrowRight size={13} />
              </a>
              <p className="mt-4 text-xs" style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}>
                Phone: {SITE.phone}
              </p>
            </div>

            <div className="p-8 lg:p-10" style={{ background: "var(--surface-2)" }}>
              <h2
                className="text-xl font-bold mb-4"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                Related disclosures
              </h2>
              <div className="flex flex-col gap-3">
                <Link
                  href="/transparency"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                  style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  Transparency &amp; governance
                  <ArrowRight size={13} />
                </Link>
                <Link
                  href="/reports"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                  style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  Reports &amp; filings
                  <ArrowRight size={13} />
                </Link>
                <Link
                  href="/products/jhariawatch"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                  style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  JhariaWatch company profile
                  <ArrowRight size={13} />
                </Link>
              </div>
              <p
                className="mt-6 text-xs leading-relaxed"
                style={{ color: "var(--text-muted)", fontFamily: "Inter, sans-serif" }}
              >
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
