"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const STATUS_LINES = [
  "Fetching hot posts",
  "Reading top comments",
  "Reading the room",
  "Spotting trends",
  "Compiling digest",
];

interface ScanningLoaderProps {
  name: string;
}

export default function ScanningLoader({ name }: ScanningLoaderProps) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setStep((prev) => (prev + 1) % STATUS_LINES.length);
    }, 1400);
    return () => clearInterval(id);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <div className="radar radar-cross">
        <div className="radar-face" />
        <div className="radar-sweep" />
        <div className="blip" style={{ top: "30%", left: "62%" }} />
        <div className="blip" style={{ top: "58%", left: "37%", animationDelay: "0.9s" }} />
        <div className="blip" style={{ top: "44%", left: "71%", animationDelay: "1.8s" }} />
        <div className="radar-core" />
      </div>

      <p className="mt-10 text-lg text-muted">
        scanning{" "}
        <span className="gradient-text font-mono font-semibold">r/{name}</span>
        <span aria-hidden> …</span>
      </p>

      <div className="mt-3 h-5 overflow-hidden" aria-live="polite">
        <motion.p
          key={step}
          initial={{ y: 8, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="font-mono text-xs uppercase tracking-[0.18em] text-dim"
        >
          {STATUS_LINES[step]}
        </motion.p>
      </div>
    </motion.div>
  );
}
