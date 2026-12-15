export function StructuredData({ entities }: { entities: object[] }) {
  const data = { "@context": "https://schema.org", "@graph": entities };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}
