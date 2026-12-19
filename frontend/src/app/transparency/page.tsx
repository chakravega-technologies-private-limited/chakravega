import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { buildMetadata } from "@/lib/seo";
import { COMPANIES, SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Transparency & Governance",
  description:
    "Corporate identity, registered offices, group structure and governance commitments of Chakravega Technologies Private Limited.",
  path: "/transparency",
  keywords: [
    "Chakravega Technologies transparency",
    "Chakravega governance",
    "Chakravega group structure",
    "Chakravega registered office",
  ],
});

const identity: { label: string; value: string; mono?: boolean; mail?: boolean }[] = [
  { label: "Registered name", value: SITE.legalName },
  { label: "Corporate Identity Number (CIN)", value: SITE.cin, mono: true },
  {
    label: "Registered office",
    value:
      "C/O Chinta Devi, Village – Samudih, P.O. – Jhargara, Japla, District – Palamau, Jharkhand – 822116, India",
  },
  {
    label: "Operational office",
    value: "Birsa Institute of Technology (BIT) Sindri, Sindri, Dhanbad – 828123, Jharkhand, India",
  },
  { label: "Corporate email", value: SITE.email, mail: true },
];

const pillars = [
  {
    title: "Published ownership of facts",
    body: "Our legal name, CIN, offices and company structure are published here and kept current, so that any counterparty can verify who they are dealing with.",
  },
  {
    title: "Evidence-led products",
    body: "JhariaWatch publishes the measured subsidence rate and the data window behind every alert. Claims about safety are backed by open satellite data, never by marketing language.",
  },
  {
    title: "Clear responsibility",
    body: "Each group company has a defined domain, a named leadership team and an explicit boundary between what its systems recommend and what human authorities decide.",
  },
  {
    title: "Data minimisation",
    body: "We collect only what a service needs to function, store it securely, and never sell personal information.",
  },
];
export default function TransparencyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Transparency"
        title="Transparency & governance."
        description="Chakravega Technologies publishes the legal and structural facts of the group, and holds every company it operates to the same standard of evidence."
        crumbs={[{ label: "Home", href: "/" }, { label: "Transparency", href: "/transparency" }]}
      />

      <section className="section-padding relative" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <span className="pill">Corporate identity</span>
              <h2 className="display mt-6 max-w-lg text-3xl sm:text-4xl">
                Who we are, on the record.
              </h2>
            </div>

            <dl className="flex flex-col gap-3 lg:col-span-7">
              {identity.map((row) => (
                <div key={row.label} className="surface-card p-6 lg:p-7">
                  <dt className="font-tight text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {row.label}
                  </dt>
                  <dd
                    className={
                      row.mono
                        ? "mt-2 font-mono text-sm leading-relaxed text-[var(--cyan)]"
                        : "mt-2 text-sm leading-relaxed text-[var(--cool-white)]"
                    }
                  >
                    {row.mail ? (
                      <a
                        href={`mailto:${row.value}`}
                        className="text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
      <section className="section-padding relative" style={{ background: "var(--void)" }}>
        <div className="container-wide">
          <span className="pill">Group structure</span>
          <h2 className="display mt-6 max-w-2xl text-3xl sm:text-4xl">
            An engineering holding company built around focused business units.
          </h2>
          <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] lg:text-base">
            Chakravega Technologies is structured as an engineering and industrial holding company, in the tradition of
            diversified Indian industrial groups, with each business unit operating in a distinct high-impact domain.
            Today the group operates {COMPANIES.length} companies.
          </p>

          <div className="mt-12 grid gap-4 lg:grid-cols-2 lg:gap-6">
            {COMPANIES.map((company) => (
              <article key={company.slug} className="surface-card surface-card-hover p-8 lg:p-10">
                <span className="eyebrow">{company.category}</span>
                <h3 className="mt-4 font-tight text-xl font-bold text-[var(--cool-white)]">{company.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{company.description}</p>
                {company.path ? (
                  <Link
                    href={company.path}
                    className="group mt-6 inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                  >
                    Company profile
                    <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </Link>
                ) : (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 inline-flex items-center gap-2 font-tight text-[12px] font-semibold uppercase tracking-[0.1em] text-[var(--cyan)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                  >
                    Visit website
                    <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding relative" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <span className="pill">Governance commitments</span>
          <h2 className="display mt-6 max-w-2xl text-3xl sm:text-4xl">
            Four commitments that apply to every company we operate.
          </h2>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:gap-6">
            {pillars.map((pillar, index) => (
              <article key={pillar.title} className="surface-card surface-card-hover relative overflow-hidden p-8">
                <span
                  className="pointer-events-none absolute right-7 top-6 font-tight text-[11px] font-semibold tracking-[0.18em] text-[var(--text-muted)]"
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="pill-dot inline-block" aria-hidden="true" />
                <h3 className="mt-5 font-tight text-base font-bold text-[var(--cool-white)]">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{pillar.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

