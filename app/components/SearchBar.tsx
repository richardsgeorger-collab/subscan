"use client";

import { useState } from "react";
import { ArrowRight, SearchIcon } from "./icons";

interface SearchBarProps {
  onScan: (name: string) => void;
  disabled?: boolean;
  variant?: "hero" | "compact";
  autoFocus?: boolean;
}

export default function SearchBar({
  onScan,
  disabled = false,
  variant = "hero",
  autoFocus = false,
}: SearchBarProps) {
  const [value, setValue] = useState("");
  const hero = variant === "hero";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = value.trim().replace(/^\/?r\//i, "");
    if (name && !disabled) onScan(name);
  };

  return (
    <form onSubmit={handleSubmit} className={hero ? "w-full max-w-xl" : "w-full sm:max-w-xs"}>
      <div
        className={`focus-grad flex items-center gap-2 rounded-2xl border border-line bg-surface ${
          hero ? "px-4 py-3" : "px-3 py-2"
        }`}
      >
        <SearchIcon className="shrink-0 text-dim" />
        <span className={`shrink-0 font-mono text-muted ${hero ? "text-base" : "text-sm"}`}>r/</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/^\/?r\//i, ""))}
          placeholder="programming"
          disabled={disabled}
          autoFocus={autoFocus}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          aria-label="Subreddit name"
          className={`min-w-0 flex-1 bg-transparent font-mono text-text placeholder:text-dim outline-none ${
            hero ? "text-base" : "text-sm"
          }`}
        />
        <button
          type="submit"
          disabled={disabled || !value.trim()}
          className={`group inline-flex shrink-0 items-center gap-1.5 rounded-xl font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-40 ${
            hero ? "px-4 py-2 text-sm" : "px-3 py-1.5 text-xs"
          }`}
          style={{ background: "var(--grad)" }}
        >
          Scan
          <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </form>
  );
}
