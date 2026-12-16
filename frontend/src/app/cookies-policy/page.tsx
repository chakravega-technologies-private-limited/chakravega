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

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="eyebrow mb-4">At a glance</div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                One consent cookie, standard session cookies, no advertising trackers.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
              {cookies.map((section) => (
                <article key={section.title} className="p-8" style={{ background: "var(--surface-2)" }}>
                  <h2
                    className="text-lg font-bold mb-3"
                    style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
                  >
                    {section.title}
                  </h2>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                  >
                    {section.body}
                  </p>
                  {section.items && (
                    <ul className="mt-4 flex flex-col gap-2">
                      {section.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed"
                          style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
                        >
                          <span
                            className="mt-2 inline-block w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: "var(--cyan)" }}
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
