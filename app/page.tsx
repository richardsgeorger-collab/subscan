"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SearchBar from "./components/SearchBar";
import ScanningLoader from "./components/ScanningLoader";
import ResultsView from "./components/ResultsView";
import ErrorState from "./components/ErrorState";
import { Logo } from "./components/icons";
import type { ScanErrorKind, ScanResult } from "./lib/types";

const EXAMPLES = ["programming", "AskReddit", "science", "space", "movies"];

type View =
  | { status: "idle" }
  | { status: "loading"; name: string }
  | { status: "results"; data: ScanResult }
  | { status: "error"; name: string; kind: ScanErrorKind; message: string };

export default function Page() {
  const [view, setView] = useState<View>({ status: "idle" });

  const scan = useCallback(async (raw: string) => {
    const name = raw.trim().replace(/^\/?r\//i, "").replace(/\s+/g, "");
    if (!name) return;

    setView({ status: "loading", name });

    try {
      const res = await fetch("/api/scan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subreddit: name }),
      });
      const body = await res.json();

      if (!res.ok) {
        setView({
          status: "error",
          name,
          kind: (body?.kind as ScanErrorKind) ?? "server",
          message: body?.error ?? "Something went wrong.",
        });
        return;
      }

      setView({ status: "results", data: body as ScanResult });
    } catch {
      setView({
        status: "error",
        name,
        kind: "server",
        message: "Couldn't reach the scanner. Check your connection and try again.",
      });
    }
  }, []);

  const goHome = useCallback(() => setView({ status: "idle" }), []);

  const showDataView = view.status === "results" || view.status === "error";

  return (
    <div className="min-h-screen">
      <AnimatePresence mode="wait">
        {view.status === "idle" && (
          <motion.section
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-5 text-center"
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
              <Logo className="h-3.5 w-3.5" />
              AI subreddit digest
            </div>
            <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Scan any <span className="gradient-text">subreddit</span>.
            </h1>
            <p className="mt-5 max-w-md text-balance text-base leading-relaxed text-muted">
              Drop in a community and get a read on what&apos;s happening there today — the vibe, the
              top stories, and what people are actually saying.
            </p>

            <div className="mt-9 flex w-full justify-center">
              <SearchBar variant="hero" onScan={scan} autoFocus />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="font-mono text-xs text-dim">try</span>
              {EXAMPLES.map((example) => (
                <button
                  key={example}
                  onClick={() => scan(example)}
                  className="rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted transition-colors hover:border-accent-2/60 hover:text-text"
                >
                  r/{example}
                </button>
              ))}
            </div>
          </motion.section>
        )}

        {view.status === "loading" && <ScanningLoader key="loading" name={view.name} />}

        {showDataView && (
          <motion.div
            key="data"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="sticky top-0 z-20 border-b border-line bg-bg/80 backdrop-blur-md">
              <div className="mx-auto flex max-w-[760px] items-center justify-between gap-3 px-5 py-3">
                <button
                  onClick={goHome}
                  className="flex items-center gap-2 text-sm font-semibold tracking-tight transition-opacity hover:opacity-80"
                >
                  <Logo className="h-5 w-5" />
                  SubScan
                </button>
                <div className="hidden sm:block">
                  <SearchBar variant="compact" onScan={scan} />
                </div>
              </div>
              <div className="px-5 pb-3 sm:hidden">
                <SearchBar variant="compact" onScan={scan} />
              </div>
            </div>

            {view.status === "results" ? (
              <ResultsView data={view.data} />
            ) : (
              <ErrorState
                name={view.name}
                kind={view.kind}
                message={view.message}
                onScan={scan}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
