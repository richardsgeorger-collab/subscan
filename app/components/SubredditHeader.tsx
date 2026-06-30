"use client";

import { useState } from "react";
import { UsersIcon } from "./icons";
import { formatCount } from "../lib/format";
import type { ScanSubreddit } from "../lib/types";

interface SubredditHeaderProps {
  sub: ScanSubreddit;
}

export default function SubredditHeader({ sub }: SubredditHeaderProps) {
  const [iconFailed, setIconFailed] = useState(false);
  const initial = sub.name.charAt(0).toUpperCase();
  const showTitle = sub.title && sub.title.toLowerCase() !== sub.name.toLowerCase();

  return (
    <header className="flex items-start gap-4">
      <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-line bg-surface">
        {sub.iconUrl && !iconFailed ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={sub.iconUrl}
            alt=""
            referrerPolicy="no-referrer"
            onError={() => setIconFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center font-mono text-2xl font-bold text-white"
            style={{ background: "var(--grad)" }}
          >
            {initial}
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h1 className="truncate text-2xl font-semibold tracking-tight">{sub.prefixed}</h1>
        {showTitle && <p className="mt-0.5 truncate text-sm text-muted">{sub.title}</p>}
        {sub.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{sub.description}</p>
        )}

        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs text-dim">
          <span className="inline-flex items-center gap-1.5">
            <UsersIcon />
            <span className="text-muted">{formatCount(sub.subscribers)}</span> members
          </span>
          {sub.activeUsers != null && (
            <span className="inline-flex items-center gap-1.5">
              <span className="live-dot" />
              <span className="text-muted">{formatCount(sub.activeUsers)}</span> online
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
