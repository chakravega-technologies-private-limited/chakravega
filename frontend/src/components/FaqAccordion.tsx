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
    <div className="flex flex-col gap-2">
      {items.map((item, index) => (
        <details
          key={item.question}
          id={`${id}-${index + 1}`}
          className="surface-card group overflow-hidden transition-colors duration-300 open:border-[rgba(0,194,255,0.28)]"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-6 px-6 py-5 lg:px-7">
            <h3 className="font-tight text-base font-semibold leading-snug text-[var(--cool-white)] lg:text-lg">
              {item.question}
            </h3>
            <span aria-hidden="true" className="relative mt-1 h-5 w-5 flex-shrink-0">
              <span className="absolute left-0 top-1/2 h-px w-5 bg-[var(--cyan)]" />
              <span className="absolute left-1/2 top-0 h-5 w-px bg-[var(--cyan)] transition-opacity duration-300 group-open:opacity-0" />
            </span>
          </summary>
          <p className="max-w-3xl px-6 pb-6 text-sm leading-relaxed text-[var(--text-secondary)] lg:px-7">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
