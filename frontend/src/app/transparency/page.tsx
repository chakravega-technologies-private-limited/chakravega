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

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5">
              <div className="eyebrow mb-4">Corporate identity</div>
              <h2
                className="text-2xl lg:text-3xl font-bold tracking-tight"
                style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
              >
                Who we are, on the record.
              </h2>
            </div>

            <dl className="lg:col-span-7 flex flex-col gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
              {identity.map((row) => (
                <div key={row.label} className="p-6" style={{ background: "var(--surface-2)" }}>
                  <dt
                    className="text-[10px] font-semibold tracking-[0.15em] uppercase mb-2"
                    style={{ color: "var(--text-muted)", fontFamily: "Inter Tight, sans-serif" }}
                  >
                    {row.label}
                  </dt>
                  <dd
                    className="text-sm leading-relaxed"
                    style={{
                      color: row.mono ? "var(--cyan)" : "var(--cool-white)",
                      fontFamily: row.mono
                        ? "ui-monospace, SFMono-Regular, Menlo, monospace"
                        : "Inter, sans-serif",
                    }}
                  >
                    {row.mail ? (
                      <a href={`mailto:${row.value}`} className="hover:underline">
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
      <section className="section-padding" style={{ background: "var(--void)" }}>
        <div className="container-wide">
          <div className="eyebrow mb-4">Group structure</div>
          <h2
            className="text-2xl lg:text-3xl font-bold tracking-tight mb-8 max-w-2xl"
            style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
          >
            An engineering holding company built around focused business units.
          </h2>
          <p
            className="max-w-3xl text-sm lg:text-base leading-relaxed mb-10"
            style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
          >
            Chakravega Technologies is structured as an engineering and industrial holding company, in the tradition of
            diversified Indian industrial groups, with each business unit operating in a distinct high-impact domain.
            Today the group operates {COMPANIES.length} companies.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            {COMPANIES.map((company) => (
              <article key={company.slug} className="p-8 lg:p-10" style={{ background: "var(--surface-2)" }}>
                <div className="eyebrow mb-3">{company.category}</div>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                >
                  {company.name}
                </h3>
                <p
                  className="text-sm leading-relaxed mb-6"
                  style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                >
                  {company.description}
                </p>
                {company.path ? (
                  <Link
                    href={company.path}
                    className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                    style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                  >
                    Company profile
                    <ArrowRight size={13} />
                  </Link>
                ) : (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                    style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                  >
                    Visit website
                    <ArrowRight size={13} />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="eyebrow mb-4">Governance commitments</div>
          <h2
            className="text-2xl lg:text-3xl font-bold tracking-tight mb-10 max-w-2xl"
            style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
          >
            Four commitments that apply to every company we operate.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            {pillars.map((pillar) => (
              <article key={pillar.title} className="p-8" style={{ background: "var(--surface-2)" }}>
                <h3
                  className="text-base font-bold mb-3"
                  style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                >
                  {pillar.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                >
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

