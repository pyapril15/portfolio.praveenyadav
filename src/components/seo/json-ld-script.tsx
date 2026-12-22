interface JsonLdScriptProps {
  data: Record<string, unknown>;
}

/**
 * Renders structured JSON-LD metadata safely inside a `<script type="application/ld+json">`.
 */
export function JsonLdScript({ data }: JsonLdScriptProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
