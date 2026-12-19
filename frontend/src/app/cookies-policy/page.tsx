import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Cookie Policy",
  description:
    "Which cookies the Chakravega Technologies website sets, why they exist and how you can control them.",
  path: "/cookies-policy",
  keywords: ["Chakravega cookie policy", "Chakravega cookies"],
});

const cookies: { title: string; body: string; items?: string[] }[] = [
  {
    title: "What cookies we set",
    body: "Chakravega Technologies uses minimal cookies to support fundamental website behaviour, user preferences and basic analytics.",
    items: [
      "chakravega_consent — remembers your consent status for cookie usage.",
      "Session cookies — preserve navigation and page state while browsing the website.",
    ],
  },
  {
    title: "Why we use cookies",
    body: "Cookies are used only to improve the browsing experience and to let the site function correctly. We do not use cookies for advertising or user profiling.",
  },
  {
    title: "Managing cookies",
    body: "You can clear cookie data from your browser settings at any time. Clearing cookies may reset the website's saved preferences and session state.",
  },
  {
    title: "Data retention",
    body: "Cookie preference information is retained only as long as required for the browsing session and user preference handling.",
  },
];

export default function CookiesPolicyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Cookie Policy"
        title="Cookies and website tracking."
        description="A short, plain-language explanation of the cookies this website uses — and the ones it deliberately does not use."
        crumbs={[{ label: "Home", href: "/" }, { label: "Cookie Policy", href: "/cookies-policy" }]}
      />

      <section className="section-padding relative" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
            <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
              <div className="surface-card p-7 lg:p-8">
                <span className="pill">At a glance</span>
                <p className="mt-5 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                  One consent cookie, standard session cookies, no advertising trackers.
                </p>
              </div>
            </aside>

            <div className="flex flex-col gap-4 lg:col-span-8">
              {cookies.map((section) => (
                <article key={section.title} className="surface-card surface-card-hover p-7 lg:p-8">
                  <h2 className="font-tight text-lg font-bold text-[var(--cool-white)]">{section.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{section.body}</p>
                  {section.items && (
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span
                            className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--cyan)]"
                            aria-hidden="true"
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
