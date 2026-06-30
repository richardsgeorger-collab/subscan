interface VibeBannerProps {
  vibe: string;
}

export default function VibeBanner({ vibe }: VibeBannerProps) {
  if (!vibe) return null;

  return (
    <div className="grad-border rounded-2xl p-5">
      <div className="mb-2 flex items-center gap-2">
        <span className="h-1.5 w-1.5 rounded-full" style={{ background: "var(--grad)" }} />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
          Today&apos;s vibe
        </span>
      </div>
      <p className="text-[17px] leading-relaxed text-text">{vibe}</p>
    </div>
  );
}
