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

      <section className="section-padding relative" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid items-start gap-4 lg:grid-cols-12 lg:gap-6">
            <div className="flex flex-col gap-4 lg:col-span-5">
              <div className="surface-card !border-[rgba(0,194,255,0.22)] !bg-[linear-gradient(150deg,rgba(0,194,255,0.10),rgba(110,123,255,0.06))] p-7 lg:p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgba(0,194,255,0.2)] bg-[rgba(0,194,255,0.07)] text-[var(--cyan)]">
                  <FileText size={18} aria-hidden="true" />
                </span>
                <h2 className="mt-5 font-tight text-lg font-bold text-[var(--cool-white)]">
                  No reports published yet
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  This page will list every report as soon as it is ready. To be notified, or to request a specific
                  disclosure, write to{" "}
                  <a
                    href={`mailto:${SITE.email}`}
                    className="text-[var(--cyan)] underline decoration-dotted underline-offset-4 transition-colors duration-200 hover:text-[var(--cool-white)]"
                  >
                    {SITE.email}
                  </a>
                  .
                </p>
              </div>

              <div className="surface-card flex flex-col items-start gap-4 p-7">
                <Link
                  href="/transparency"
                  className="group inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                >
                  Transparency &amp; governance
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
                <Link
                  href="/investors"
                  className="group inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                >
                  Investor relations
                  <ArrowRight
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-x-0.5"
                  />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-4 lg:col-span-7">
              {plannedReports.map((item) => (
                <article key={item.title} className="surface-card surface-card-hover p-7 lg:p-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] px-2.5 py-1 font-tight text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--cyan)]" aria-hidden="true" />
                    Planned publication
                  </span>
                  <h3 className="mt-4 font-tight text-base font-bold text-[var(--cool-white)]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
