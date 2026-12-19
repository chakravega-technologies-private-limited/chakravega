import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import { HOME_FAQS } from "@/lib/faqs";

/** Home-page FAQ block. Mirrors the FAQPage JSON-LD emitted by the page. */
export default function FaqSection() {
  return (
    <section
      id="faq"
      className="section-padding relative"
      style={{ background: "var(--void)" }}
      aria-labelledby="home-faq-heading"
    >
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="pill">08 — Questions</span>
            <h2
              id="home-faq-heading"
              className="display mt-6 text-3xl sm:text-4xl lg:text-5xl"
            >
              What people ask about{" "}
              <span className="gradient-text">Chakravega.</span>
            </h2>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-[var(--text-secondary)]">
              Quick answers on the group, its companies and how to work with us. For anything else,
              the team replies from the contact section above.
            </p>
            <Link href="/?section=contact" className="btn btn-ghost btn-sm group mt-7">
              Ask a question
              <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <div>
            <FaqAccordion items={HOME_FAQS} id="home-faq" />
          </div>
        </div>
      </div>
    </section>
  );
}
