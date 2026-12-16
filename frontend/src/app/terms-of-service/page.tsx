import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "The terms that govern use of the Chakravega Technologies website and the information published on it.",
  path: "/terms-of-service",
  keywords: ["Chakravega terms of service", "Chakravega legal"],
});

const sections: { title: string; body: string; items?: string[] }[] = [
  {
    title: "1. Acceptance of these terms",
    body: "By accessing or using www.chakravega.com you agree to these Terms of Service. If you do not agree, please do not use the website. These terms apply to the website only; each group company publishes its own product terms.",
  },
  {
    title: "2. Use of this website",
    body: "You may read, browse and share the content of this website for lawful purposes. You agree not to interfere with the operation of the site, attempt unauthorised access, or submit false, misleading or unlawful content through any form.",
  },
  {
    title: "3. Information accuracy and no warranty",
    body: "We work to keep the information on this website accurate and current, but it is provided on an \"as is\" basis without warranties of any kind, express or implied. Descriptions of products, capabilities and roadmaps are indicative and may change.",
    items: [
      "Nothing on this website is engineering, legal, financial or safety advice.",
      "Safety-related content, including descriptions of JhariaWatch, is informational and does not replace official surveys, mine-management directives or orders issued by public authorities.",
      "In an emergency, always follow the instructions of local authorities and emergency services.",
    ],
  },
  {
    title: "4. Intellectual property",
    body: "The name Chakravega Technologies, its logos, text, graphics and the design of this website are owned by Chakravega Technologies Private Limited unless stated otherwise, and may not be copied or used commercially without prior written permission.",
  },
  {
    title: "5. Third-party and group websites",
    body: "This website links to websites operated by group companies and other parties, including JhariaWatch and PragyaTek Solutions. Those websites are governed by their own terms and privacy policies, and we are not responsible for their content.",
  },
  {
    title: "6. Limitation of liability",
    body: "To the maximum extent permitted by law, Chakravega Technologies Private Limited shall not be liable for any indirect, incidental or consequential loss arising from use of, or reliance on, this website or the information it contains.",
  },
  {
    title: "7. Privacy and cookies",
    body: "Our handling of personal data and cookies is described in the Privacy Policy and the Cookie Policy, which form part of these terms.",
  },
  {
    title: "8. Changes to these terms",
    body: "We may update these terms from time to time. The version published on this page is the version in force. Continued use of the website after a change constitutes acceptance of the updated terms.",
  },
  {
    title: "9. Governing law",
    body: "These terms are governed by the laws of India, and the courts at Jharkhand shall have jurisdiction over any dispute arising from them.",
  },
  {
    title: "10. Contact",
    body: `Questions about these terms can be sent to ${SITE.email} or through the contact form on the home page.`,
  },
];
export default function TermsOfServicePage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Terms of Service"
        title="Terms of service."
        description="These terms govern your use of the Chakravega Technologies website. They are written to be read, not to hide behind."
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms of Service", href: "/terms-of-service" }]}
      />

      <section className="section-padding" style={{ background: "var(--surface)" }}>
        <div className="container-wide">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <div className="eyebrow mb-4">In short</div>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
              >
                Read the site, share it, do not misuse it. Information is provided in good faith but is not advice. Group
                companies publish their own product terms.
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  href="/privacy-policy"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                  style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/cookies-policy"
                  className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
                  style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
                >
                  Cookie Policy
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 flex flex-col gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
              {sections.map((section) => (
                <article key={section.title} className="p-8" style={{ background: "var(--surface-2)" }}>
                  <h2
                    className="text-base font-bold mb-3"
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

