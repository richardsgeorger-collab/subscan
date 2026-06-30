"use client";

import SearchBar from "./SearchBar";
import { AlertIcon, GhostIcon, LockIcon } from "./icons";
import type { ScanErrorKind } from "../lib/types";

type IconComponent = (props: { className?: string }) => JSX.Element;

interface ErrorConfig {
  icon: IconComponent;
  title: (name: string) => string;
}

const CONFIG: Record<ScanErrorKind, ErrorConfig> = {
  not_found: { icon: GhostIcon, title: (n) => `No sign of r/${n}` },
  private: { icon: LockIcon, title: (n) => `r/${n} is private` },
  banned: { icon: GhostIcon, title: (n) => `r/${n} is unavailable` },
  empty: { icon: AlertIcon, title: (n) => `Nothing to scan in r/${n}` },
  rate_limited: { icon: AlertIcon, title: () => "Reddit is throttling us" },
  server: { icon: AlertIcon, title: () => "The scan failed" },
};

interface ErrorStateProps {
  name: string;
  kind: ScanErrorKind;
  message: string;
  onScan: (name: string) => void;
}

export default function ErrorState({ name, kind, message, onScan }: ErrorStateProps) {
  const config = CONFIG[kind] ?? CONFIG.server;
  const Icon = config.icon;

  return (
    <div className="mx-auto flex w-full max-w-[760px] flex-col items-center px-5 pb-24 pt-12 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-surface text-muted">
        <Icon className="h-7 w-7" />
      </div>
      <h2 className="mt-5 text-xl font-semibold">{config.title(name)}</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{message}</p>
      <div className="mt-7 w-full max-w-xs">
        <SearchBar variant="compact" onScan={onScan} autoFocus />
      </div>
    </div>
  );
}
