"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useRouter } from "next/navigation";

const navLinks: { label: string; id?: string; href?: string }[] = [
  { label: "Company", id: "company" },
  { label: "Group Companies", id: "business-units" },
  { label: "Industries", id: "industries" },
  { label: "JhariaWatch", href: "/products/jhariawatch" },
  { label: "Technology", id: "technology" },
  { label: "Leadership", id: "leadership" },
  { label: "Careers", id: "careers" },
];

export default function Navbar() {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Query param keeps navigation client-side and the URL free of hashes.
  const goToSection = (id: string) => (event?: React.MouseEvent) => {
    event?.preventDefault();
    router.push(`/?section=${encodeURIComponent(id)}`);
    setMobileOpen(false);
  };

  const goHome = (event: React.MouseEvent) => {
    event.preventDefault();
    router.push("/");
    setMobileOpen(false);
  };

  return (
    <nav
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      role="navigation"
      aria-label="Main navigation"
    >
      <div
        className={`mx-auto flex h-14 max-w-[1320px] items-center justify-between gap-3 rounded-2xl px-4 transition-all duration-500 sm:px-5 lg:h-16 ${
          scrolled || mobileOpen
            ? "border border-[var(--line)] bg-[rgba(10,15,22,0.82)] shadow-[0_18px_50px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            : "border border-transparent"
        }`}
      >
        {/* Logo */}
        <a href="/" onClick={goHome} className="flex items-center gap-2.5" aria-label="Chakravega Technologies Home">
          <span className="relative block h-9 w-9 flex-shrink-0 lg:h-10 lg:w-10">
            <Image
              src="/images/chakravega_logo.png"
              alt="Chakravega Technologies"
              fill
              className="object-contain"
              priority
            />
          </span>
          <span className="hidden flex-col leading-none lg:flex">
            <span className="font-tight text-[13px] font-bold tracking-[0.16em] text-[var(--cool-white)]">
              CHAKRAVEGA
            </span>
            <span className="mt-1 font-tight text-[9px] tracking-[0.32em] text-[var(--text-muted)]">
              TECHNOLOGIES
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) =>
            link.href ? (
              <Link
                key={link.label}
                href={link.href}
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:bg-white/[0.06] hover:text-[var(--cool-white)]"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={`/?section=${link.id}`}
                onClick={goToSection(link.id ?? "")}
                className="rounded-full px-3.5 py-2 text-[13px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:bg-white/[0.06] hover:text-[var(--cool-white)]"
              >
                {link.label}
              </a>
            )
          )}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex">
          <a href="/?section=contact" onClick={goToSection("contact")} className="btn btn-primary btn-sm">
            Schedule Consultation
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-[var(--cool-white)] transition-colors duration-200 hover:border-[rgba(0,194,255,0.45)] lg:hidden"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile sheet */}
      {mobileOpen && (
        <div className="mx-auto mt-2 max-w-[1320px] rounded-2xl border border-[var(--line)] bg-[rgba(10,15,22,0.96)] p-2 shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl lg:hidden">
          <div className="flex flex-col">
            {navLinks.map((link) =>
              link.href ? (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-[var(--cool-white)] transition-colors duration-200 hover:bg-white/[0.05]"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={`/?section=${link.id}`}
                  onClick={goToSection(link.id ?? "")}
                  className="rounded-xl px-4 py-3 text-[15px] font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:bg-white/[0.05] hover:text-[var(--cool-white)]"
                >
                  {link.label}
                </a>
              )
            )}
            <a
              href="/?section=contact"
              onClick={goToSection("contact")}
              className="btn btn-primary mt-2 w-full"
            >
              Schedule Consultation
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
