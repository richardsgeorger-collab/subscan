// Small client-safe formatting helpers.

export function formatCount(n: number | null | undefined): string {
  if (n == null) return "—";
  if (n < 1000) return String(n);
  if (n < 1_000_000) {
    const value = n / 1000;
    return (n < 10_000 ? value.toFixed(1) : value.toFixed(0)).replace(/\.0$/, "") + "k";
  }
  return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
}

export function formatTime(iso: string): string {
  try {
    return new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  } catch {
    return "";
  }
}
