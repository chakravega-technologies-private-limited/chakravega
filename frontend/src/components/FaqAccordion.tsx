export type Faq = { question: string; answer: string };

type FaqAccordionProps = {
  items: Faq[];
  /** Optional JSON-LD FAQ id for aria wiring. */
  id?: string;
};

/**
 * Accessible, JavaScript-free FAQ list built on native <details>/<summary>.
 * Content is always present in the HTML for crawlers.
 */
export default function FaqAccordion({ items, id = "faq" }: FaqAccordionProps) {
  return (
    <div className="flex flex-col gap-px" style={{ background: "rgba(61,90,107,0.2)" }}>
      {items.map((item, index) => (
        <details
          key={item.question}
          id={`${id}-${index + 1}`}
          className="group p-6 lg:p-7"
          style={{ background: "var(--surface-2)" }}
        >
          <summary
            className="flex items-start justify-between gap-6 cursor-pointer list-none"
            style={{
              fontFamily: "Inter Tight, sans-serif",
              color: "var(--cool-white)",
            }}
          >
            <h3 className="text-base lg:text-lg font-semibold leading-snug">
              {item.question}
            </h3>
            <span
              aria-hidden="true"
              className="flex-shrink-0 mt-1 w-5 h-5 relative"
            >
              <span
                className="absolute left-0 top-1/2 w-5 h-px transition-transform duration-300 group-open:rotate-180"
                style={{ background: "var(--cyan)" }}
              />
              <span
                className="absolute left-1/2 top-0 h-5 w-px transition-opacity duration-300 group-open:opacity-0"
                style={{ background: "var(--cyan)" }}
              />
            </span>
          </summary>
          <p
            className="mt-4 text-sm leading-relaxed max-w-3xl"
            style={{ color: "var(--text-secondary)", fontFamily: "Inter, sans-serif" }}
          >
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
