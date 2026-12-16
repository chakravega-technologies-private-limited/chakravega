import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { breadcrumbLd } from "@/lib/seo";

export type Crumb = { label: string; href?: string };

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  crumbs?: Crumb[];
  meta?: { label: string; value: string }[];
  children?: React.ReactNode;
};

/** Hero band used at the top of every inner page. */
export default function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  meta,
  children,
}: PageHeroProps) {
  const breadcrumbItems = (crumbs ?? []).map((crumb) => ({
    name: crumb.label,
    path: (crumb.href ?? "/").replace("/?section=", "/#"),
  }));

  return (
    <>
    {crumbs && crumbs.length > 1 && (
      <JsonLd data={breadcrumbLd(breadcrumbItems)} />
    )}
    <section
      className="relative overflow-hidden border-b"
      style={{
        background: "var(--void)",
        borderColor: "rgba(61,90,107,0.25)",
      }}
    >
      <div className="absolute inset-0 grid-overlay opacity-40" aria-hidden="true" />
      <div
        className="absolute -top-40 right-[-10%] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(0,194,255,0.14) 0%, rgba(0,194,255,0) 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-wide relative py-16 lg:py-24">
        {crumbs && crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.12em] uppercase">
              {crumbs.map((crumb, index) => {
                const isLast = index === crumbs.length - 1;
                return (
                  <li key={crumb.label} className="flex items-center gap-2">
                    {crumb.href && !isLast ? (
                      <Link
                        href={crumb.href}
                        className="transition-colors duration-200 hover:text-[var(--cool-white)]"
                        style={{
                          color: "var(--text-muted)",
                          fontFamily: "Inter Tight, sans-serif",
                        }}
                      >
                        {crumb.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? "page" : undefined}
                        style={{
                          color: isLast ? "var(--cyan)" : "var(--text-muted)",
                          fontFamily: "Inter Tight, sans-serif",
                        }}
                      >
                        {crumb.label}
                      </span>
                    )}
                    {!isLast && (
                      <span style={{ color: "var(--steel)" }} aria-hidden="true">
                        /
                      </span>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="eyebrow mb-5">{eyebrow}</div>

        <h1
          className="text-4xl lg:text-6xl font-bold tracking-tight max-w-4xl"
          style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
        >
          {title}
        </h1>

        {description && (
          <p
            className="mt-6 max-w-2xl text-base lg:text-lg leading-relaxed"
            style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
          >
            {description}
          </p>
        )}

        {meta && meta.length > 0 && (
          <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
            {meta.map((item) => (
              <div
                key={item.label}
                className="p-5"
                style={{ background: "var(--surface)" }}
              >
                <dt
                  className="text-[10px] tracking-[0.15em] uppercase mb-2"
                  style={{ color: "var(--text-muted)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  {item.label}
                </dt>
                <dd
                  className="text-sm font-semibold"
                  style={{ color: "var(--cool-white)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
    </>
  );
}
