import Link from "next/link";
import { ArrowRight } from "lucide-react";
import FaqAccordion from "@/components/FaqAccordion";
import { HOME_FAQS } from "@/lib/faqs";

/** Home-page FAQ block. Mirrors the FAQPage JSON-LD emitted by the page. */
export default function FaqSection() {
  return (
    <section
      id="faq"
      className="section-padding"
      style={{ background: "var(--surface)" }}
      aria-labelledby="home-faq-heading"
    >
      <div className="container-wide">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-14">
          <div>
            <div className="eyebrow mb-5">Questions</div>
            <h2
              id="home-faq-heading"
              className="text-3xl lg:text-5xl font-bold tracking-tight max-w-2xl"
              style={{ fontFamily: "Inter Tight, sans-serif", color: "var(--cool-white)" }}
            >
              What people ask about{" "}
              <span style={{ color: "var(--cyan)" }}>Chakravega.</span>
            </h2>
          </div>
          <div className="max-w-sm">
            <p
              className="text-sm leading-relaxed mb-5"
              style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
            >
              Quick answers on the group, its companies and how to work with us. For anything else, the team replies
              from the contact section above.
            </p>
            <Link
              href="/?section=contact"
              className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] uppercase transition-colors duration-200 hover:text-[var(--cool-white)]"
              style={{ color: "var(--cyan)", fontFamily: "Inter Tight, sans-serif" }}
            >
              Ask a question
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>

        <div className="max-w-4xl">
          <FaqAccordion items={HOME_FAQS} id="home-faq" />
        </div>
      </div>
    </section>
  );
}
