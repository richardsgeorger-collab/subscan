import { CommentIcon, ExternalIcon, UpvoteIcon } from "./icons";
import { formatCount } from "../lib/format";
import type { ScanStory } from "../lib/types";

interface StoryCardProps {
  index: number;
  story: ScanStory;
}

export default function StoryCard({ index, story }: StoryCardProps) {
  const rank = String(index + 1).padStart(2, "0");

  return (
    <a
      href={story.permalink}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-2xl border border-line bg-surface p-4 transition-all hover:-translate-y-0.5 hover:border-accent-2/50 hover:bg-surface-2"
    >
      <div className="flex gap-4">
        <div className="gradient-text pt-0.5 font-mono text-xl font-bold leading-none tabular-nums">
          {rank}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-medium leading-snug text-text">
            {story.title}
            <ExternalIcon className="ml-1 inline-block -translate-y-px opacity-0 transition-opacity group-hover:opacity-60" />
          </h3>
          {story.summary && (
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{story.summary}</p>
          )}
          <div className="mt-3 flex items-center gap-4 font-mono text-xs text-dim">
            <span className="inline-flex items-center gap-1">
              <UpvoteIcon />
              <span className="text-muted">{formatCount(story.score)}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <CommentIcon />
              <span className="text-muted">{formatCount(story.comments)}</span>
            </span>
            <span className="truncate">u/{story.author}</span>
          </div>
        </div>
      </div>
    </a>
  );
}
