import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Reports & Filings",
  description:
    "Corporate reports, annual statements and transparency documents published by Chakravega Technologies Private Limited.",
  path: "/reports",
  keywords: ["Chakravega Technologies reports", "Chakravega filings", "Chakravega annual report"],
});

const plannedReports = [
  {
    title: "Annual statement",
    body: "A yearly summary of group activity, company performance and governance decisions.",
  },
  {
    title: "Transparency note",
    body: "A plain-language account of what each company published, measured and corrected during the year.",
  },
  {
    title: "JhariaWatch methodology note",
    body: "Documentation of the satellite data windows, processing steps and thresholds behind published alerts.",
  },
];

export default function ReportsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Reports"
        title="Reports & filings."
        description="Corporate reports and transparency documents are published here as they are approved. The group is newly incorporated, so the first reporting cycle is still open."
        crumbs={[{ label: "Home", href: "/" }, { label: "Reports", href: "/reports" }]}
      />

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div
                className="flex items-start gap-4 p-7 border"
                style={{ borderColor: "rgba(0,194,255,0.2)", background: "rgba(0,194,255,0.04)" }}
              >
                <FileText size={20} style={{ color: "var(--cyan)" }} className="flex-shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h2
                    className="text-lg font-bold mb-2"
                    style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                  >
                    No reports published yet
                  </h2>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                  >
                    This page will list every report as soon as it is ready. To be notified, or to request a specific
                    disclosure, write to{" "}
                    <a
                      href={`mailto:${SITE.email}`}
                      className="underline decoration-dotted underline-offset-4"
                      style={{ color: "var(--cyan)" }}
                    >
                      {SITE.email}
                    </a>
                    .
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/transparency"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                  style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  Transparency &amp; governance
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

            <div className="lg:col-span-7 flex flex-col gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
              {plannedReports.map((item) => (
                <article key={item.title} className="p-7" style={{ background: "var(--surface-2)" }}>
                  <div
                    className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-3"
                    style={{ color: "var(--text-muted)", fontFamily: "Inter Tight, sans-serif" }}
                  >
                    Planned publication
                  </div>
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
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
