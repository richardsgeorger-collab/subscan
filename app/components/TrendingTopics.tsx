interface TrendingTopicsProps {
  topics: string[];
}

export default function TrendingTopics({ topics }: TrendingTopicsProps) {
  return (
    <div>
      <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-muted">Trending</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        {topics.map((topic, i) => (
          <span
            key={i}
            className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm text-muted transition-colors hover:border-accent-2/60 hover:text-text"
          >
            <span className="mr-1 font-mono text-dim">#</span>
            {topic}
          </span>
        ))}
      </div>
    </div>
  );
}
