/**
 * Renders a JSON-LD <script> for structured data. Server component — the
 * markup ships in the initial HTML so crawlers see it without running JS.
 */
export default function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe to inline; no user input flows in here.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
