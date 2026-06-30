// Fixed ambient layers behind all content: a faint grid that fades out,
// two soft accent glows, and CRT-style scanlines to reinforce the "scan" motif.
export default function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 scanlines opacity-60" />
      <div
        className="absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(79,123,255,0.18), transparent 60%)" }}
      />
      <div
        className="absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(177,79,255,0.13), transparent 60%)" }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.022) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(circle at 50% 28%, #000 0%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(circle at 50% 28%, #000 0%, transparent 72%)",
        }}
      />
    </div>
  );
}
