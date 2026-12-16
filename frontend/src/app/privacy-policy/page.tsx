import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Chakravega Technologies collects, uses, stores and protects the information you submit through this website.",
  path: "/privacy-policy",
  keywords: ["Chakravega privacy policy", "Chakravega data protection"],
});

const sections: { title: string; body: string; items?: string[] }[] = [
  {
    title: "What we collect",
    body: "We collect inquiry data to respond to requests, improve service delivery and support communications with customers. We treat all submitted information as confidential and use it only for the purpose stated on the form where it was provided.",
    items: [
      "Name, organisation, email and message content submitted through the contact form.",
      "Technical metadata such as IP address, browser user agent, referrer and inferred location.",
      "Cookie consent data for website preferences and minimal session tracking.",
    ],
  },
  {
    title: "How we use it",
    body: "Submitted form data is stored in a secure database. Notifications are sent by email and Telegram only when a new inquiry arrives, so that our team can respond promptly.",
  },
  {
    title: "Location and IP address",
    body: "We capture the visitor IP address to protect the website, provide basic location context and support analytics for security and service quality. IP address data is not used for profiling beyond these stated service needs.",
  },
  {
    title: "Third-party notifications",
    body: "Notifications are delivered through configured backend services. Email notifications use a secure transactional email API, and Telegram is used only for internal alerts related to incoming inquiries.",
  },
  {
    title: "Your rights",
    body: `You may request access to, correction of, or deletion of your personal data by contacting the Chakravega Technologies team through the website contact form or at ${SITE.email}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Privacy Policy"
        title="Privacy and data protection."
        description="This policy explains what Chakravega Technologies collects when you use this website, why we collect it and how we protect it."
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy", href: "/privacy-policy" }]}
      />

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="eyebrow mb-4">Summary</div>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                We collect the minimum information required to answer you, keep it confidential, never sell it, and delete
                it on request.
              </p>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
              {sections.map((section) => (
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
