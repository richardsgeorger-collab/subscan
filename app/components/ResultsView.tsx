"use client";

import { motion, type Variants } from "framer-motion";
import SubredditHeader from "./SubredditHeader";
import VibeBanner from "./VibeBanner";
import TrendingTopics from "./TrendingTopics";
import StoryCard from "./StoryCard";
import QuoteCard from "./QuoteCard";
import { formatTime } from "../lib/format";
import type { ScanResult } from "../lib/types";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.04 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

function SectionLabel({ children, note }: { children: React.ReactNode; note?: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{children}</h2>
      {note && <span className="text-[11px] text-dim">({note})</span>}
    </div>
  );
}

interface ResultsViewProps {
  data: ScanResult;
}

export default function ResultsView({ data }: ResultsViewProps) {
  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="mx-auto w-full max-w-[760px] px-5 pb-24 pt-8"
    >
      <motion.div variants={item}>
        <SubredditHeader sub={data.subreddit} />
      </motion.div>

      <motion.div variants={item} className="mt-7">
        <VibeBanner vibe={data.vibe} />
      </motion.div>

      {data.trending.length > 0 && (
        <motion.div variants={item} className="mt-8">
          <TrendingTopics topics={data.trending} />
        </motion.div>
      )}

      <motion.div variants={item} className="mt-10">
        <SectionLabel>Top stories</SectionLabel>
        <div className="mt-4 space-y-3">
          {data.stories.map((story, idx) => (
            <StoryCard key={idx} index={idx} story={story} />
          ))}
        </div>
      </motion.div>

      {data.quotes.length > 0 && (
        <motion.div variants={item} className="mt-10">
          <SectionLabel note="paraphrased, not verbatim">From the comments</SectionLabel>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {data.quotes.map((quote, idx) => (
              <QuoteCard key={idx} quote={quote} />
            ))}
          </div>
        </motion.div>
      )}

      <motion.div
        variants={item}
        className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-5 font-mono text-xs text-dim"
      >
        <span>
          scanned {data.postCount} hot posts · {formatTime(data.scannedAt)}
        </span>
        <span>digest by claude-sonnet-4-6</span>
      </motion.div>
    </motion.div>
  );
}
