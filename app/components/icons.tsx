// Lightweight inline SVG icons. Stroke icons inherit `currentColor`.

interface IconProps {
  className?: string;
}

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function Logo({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" className={className} aria-hidden>
      <defs>
        <linearGradient id="subscan-logo" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#4f7bff" />
          <stop offset="0.55" stopColor="#7c5cff" />
          <stop offset="1" stopColor="#b14fff" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9" stroke="url(#subscan-logo)" strokeWidth="1.5" opacity="0.45" />
      <circle cx="12" cy="12" r="5" stroke="url(#subscan-logo)" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="1.7" fill="url(#subscan-logo)" />
      <path
        d="M12 1.5V5 M12 19v3.5 M1.5 12H5 M19 12h3.5"
        stroke="url(#subscan-logo)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" className={className} aria-hidden {...base}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  );
}

export function ArrowRight({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" className={className} aria-hidden {...base}>
      <path d="M5 12h13" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function UpvoteIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" className={className} aria-hidden {...base}>
      <path d="m12 5 7 8h-4v6H9v-6H5l7-8Z" />
    </svg>
  );
}

export function CommentIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" className={className} aria-hidden {...base}>
      <path d="M21 12a8 8 0 0 1-11.5 7.2L4 20l.9-4.4A8 8 0 1 1 21 12Z" />
    </svg>
  );
}

export function UsersIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" className={className} aria-hidden {...base}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3.5 19a5.5 5.5 0 0 1 11 0" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 5.8M16.5 19a5.5 5.5 0 0 0-2-4.3" />
    </svg>
  );
}

export function ExternalIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="13" height="13" className={className} aria-hidden {...base}>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4" />
    </svg>
  );
}

export function RefreshIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" className={className} aria-hidden {...base}>
      <path d="M20 11a8 8 0 1 0-1.5 6" />
      <path d="M20 4v6h-6" />
    </svg>
  );
}

export function GhostIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className={className} aria-hidden {...base}>
      <path d="M5 20V11a7 7 0 0 1 14 0v9l-2.3-1.6-2.3 1.6L12 19l-2.3 1.6L7.3 19 5 20Z" />
      <path d="M9.5 10h.01M14.5 10h.01" />
    </svg>
  );
}

export function LockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className={className} aria-hidden {...base}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}

export function AlertIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className={className} aria-hidden {...base}>
      <path d="M12 4 2.5 20h19L12 4Z" />
      <path d="M12 10v4M12 17.5h.01" />
    </svg>
  );
}
