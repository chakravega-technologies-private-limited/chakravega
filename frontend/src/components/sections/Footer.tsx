"use client";

import Image from "next/image";
import { getCompany, SITE } from "@/lib/site";

const jhariawatch = getCompany("jhariawatch");
const pragyatek = getCompany("pragyatek");

const footerLinks = {
  Products: [
    { label: "JhariaWatch", href: jhariawatch.website },
    { label: "JhariaWatch — company story", href: "/products/jhariawatch" },
    { label: "PragyaTek Solutions", href: pragyatek.website },
  ],
  Industries: [
    { label: "Mining", href: "/?section=industries" },
    { label: "Government", href: "/?section=industries" },
    { label: "Manufacturing", href: "/?section=industries" },
    { label: "Energy", href: "/?section=industries" },
  ],
  Company: [
    { label: "About Us", href: "/?section=company" },
    { label: "Group Companies", href: "/?section=business-units" },
    { label: "Technology", href: "/?section=technology" },
    { label: "Leadership", href: "/?section=leadership" },
    { label: "Careers", href: "/?section=careers" },
    { label: "Investors", href: "/investors" },
    { label: "Reports", href: "/reports" },
    { label: "Transparency", href: "/transparency" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Cookie Policy", href: "/cookies-policy" },
  ],
};

const sections = ["Products", "Industries", "Company", "Legal"] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden" style={{ background: "var(--void)" }} role="contentinfo">
      <div className="hairline" />
      <div
        className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 opacity-60"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0,194,255,0.10) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-wide relative py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="relative block h-11 w-11 flex-shrink-0">
                <Image
                  src="/images/chakravega_logo.png"
                  alt="Chakravega Technologies"
                  fill
                  className="object-contain"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-tight text-sm font-bold tracking-[0.16em] text-[var(--cool-white)]">
                  CHAKRAVEGA
                </span>
                <span className="mt-1 font-tight text-[9px] tracking-[0.32em] text-[var(--text-muted)]">
                  TECHNOLOGIES
                </span>
              </span>
            </div>

            <p className="mt-6 max-w-sm text-[13px] leading-relaxed text-[var(--text-secondary)]">
              Engineering Intelligence for a Safer and Smarter Future. A deep-tech company
              originating from India.
            </p>

            <div className="mt-7 flex flex-col gap-2 text-[11px] leading-relaxed text-[var(--text-muted)]">
              <div>
                <span className="font-semibold text-[var(--text-secondary)]">CIN:</span> {SITE.cin}
              </div>
              <div>
                <span className="font-semibold text-[var(--text-secondary)]">Regd. Office:</span>{" "}
                C/O Chinta Devi, Samudih, Japla, Palamau, Jharkhand – 822116
              </div>
              <div>
                <span className="font-semibold text-[var(--text-secondary)]">Ops. Office:</span> BIT
                Sindri, Sindri, Dhanbad, Jharkhand – 828123
              </div>
            </div>

            <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-3 py-1.5 font-tight text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--cyan)]"
                aria-hidden="true"
              />
              Incorporated · India
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-7">
            {sections.map((section) => (
              <div key={section}>
                <div className="font-tight text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {section}
                </div>
                <ul className="mt-5 flex flex-col gap-3">
                  {footerLinks[section].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-[13px] leading-snug text-[var(--text-secondary)] transition-colors duration-200 hover:text-[var(--cool-white)]"
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-[var(--text-muted)]">
            © {year} {SITE.legalName}. All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={`mailto:${SITE.email}`}
              className="text-[11px] text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--cyan)]"
            >
              {SITE.email}
            </a>
            <span className="text-[10px] text-[var(--steel)]" aria-hidden="true">
              |
            </span>
            <a
              href="mailto:jhariawatch@chakravega.com"
              className="text-[11px] text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--cyan)]"
            >
              jhariawatch@chakravega.com
            </a>
            <span className="text-[10px] text-[var(--steel)]" aria-hidden="true">
              |
            </span>
            <span className="text-[11px] text-[var(--text-muted)]">+91 72092 13003</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
