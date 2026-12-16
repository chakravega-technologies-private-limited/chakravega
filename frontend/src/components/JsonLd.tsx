type JsonLdProps = {
  data: Record<string, unknown>;
};

/** Renders a JSON-LD structured data block. */
export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is escaped to keep the script tag safe.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
