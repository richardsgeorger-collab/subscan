import type { ScanQuote } from "../lib/types";

interface QuoteCardProps {
  quote: ScanQuote;
}

export default function QuoteCard({ quote }: QuoteCardProps) {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-line bg-surface p-4 pl-5">
      <span className="absolute left-0 top-0 h-full w-1" style={{ background: "var(--grad)" }} />
      <blockquote className="text-sm leading-relaxed text-text">
        &ldquo;{quote.text}&rdquo;
      </blockquote>
      {quote.context && (
        <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-wider text-dim">
          on {quote.context}
        </figcaption>
      )}
    </figure>
  );
}
