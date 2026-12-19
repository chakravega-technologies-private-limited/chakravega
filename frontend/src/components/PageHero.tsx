"use client";

import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { useReveal } from "@/components/useReveal";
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
  const ref = useReveal<HTMLElement>(90);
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
        ref={ref}
        className="relative isolate overflow-hidden border-b border-[var(--line)]"
        style={{ background: "var(--void)" }}
      >
        <div className="aurora opacity-80" aria-hidden="true" />
        <div
          className="dot-grid absolute inset-0 opacity-40 [mask-image:radial-gradient(75%_65%_at_50%_30%,black,transparent)]"
          aria-hidden="true"
        />

        <div className="container-wide relative py-16 lg:py-24">
          {crumbs && crumbs.length > 0 && (
            <nav aria-label="Breadcrumb" className="reveal mb-8">
              <ol className="flex flex-wrap items-center gap-2 font-tight text-[10px] uppercase tracking-[0.16em]">
                {crumbs.map((crumb, index) => {
                  const isLast = index === crumbs.length - 1;
                  return (
                    <li key={crumb.label} className="flex items-center gap-2">
                      {crumb.href && !isLast ? (
                        <Link
                          href={crumb.href}
                          className="text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                        >
                          {crumb.label}
                        </Link>
                      ) : (
                        <span
                          aria-current={isLast ? "page" : undefined}
                          className={
                            isLast ? "text-[var(--cyan)]" : "text-[var(--text-muted)]"
                          }
                        >
                          {crumb.label}
                        </span>
                      )}
                      {!isLast && (
                        <span className="text-[var(--steel)]" aria-hidden="true">
                          /
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          )}

          <span className="pill reveal">
            <span className="pill-dot" aria-hidden="true" />
            {eyebrow}
          </span>

          <h1 className="display reveal delay-100 mt-6 max-w-4xl text-4xl sm:text-5xl lg:text-6xl">
            {title}
          </h1>

          {description && (
            <p className="reveal delay-200 mt-6 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] lg:text-lg">
              {description}
            </p>
          )}

          {meta && meta.length > 0 && (
            <dl className="reveal delay-300 mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              {meta.map((item) => (
                <div key={item.label} className="surface-card p-5">
                  <dt className="font-tight text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {item.label}
                  </dt>
                  <dd className="mt-2 font-tight text-sm font-semibold text-[var(--cool-white)]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {children && <div className="reveal delay-400 mt-10">{children}</div>}
        </div>
      </section>
    </>
  );
}
