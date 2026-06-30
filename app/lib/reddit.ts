// Server-only helpers for reading Reddit's public JSON endpoints.
// No Reddit API key is required — these are the same `.json` URLs the website serves.
// A descriptive User-Agent is sent so Reddit doesn't throttle anonymous traffic as harshly.

import type { ScanErrorKind, ScanSubreddit } from "./types";

const USER_AGENT = "web:subscan:1.0.0 (educational subreddit digest)";
const TIMEOUT_MS = 8000;

export interface RedditPost {
  id: string;
  title: string;
  score: number;
  numComments: number;
  permalink: string; // path, e.g. /r/sub/comments/abc/title/
  author: string;
  selftext: string;
  createdUtc: number;
  topComments: string[];
}

export class RedditError extends Error {
  kind: ScanErrorKind;
  constructor(kind: ScanErrorKind, message: string) {
    super(message);
    this.name = "RedditError";
    this.kind = kind;
  }
}

interface RedditResponse {
  status: number;
  json: any | null;
}

async function redditFetch(url: string): Promise<RedditResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
      signal: controller.signal,
      cache: "no-store",
    });
    let json: any = null;
    const text = await res.text().catch(() => "");
    try {
      json = text ? JSON.parse(text) : null;
    } catch {
      json = null;
    }
    return { status: res.status, json };
  } finally {
    clearTimeout(timer);
  }
}

function statusToError(status: number): RedditError | null {
  if (status === 429)
    return new RedditError("rate_limited", "Reddit is rate-limiting requests right now. Wait a minute and try again.");
  if (status === 403)
    return new RedditError("private", "This community is private, so its posts aren't publicly readable.");
  if (status === 404)
    return new RedditError("not_found", "We couldn't find that subreddit.");
  if (status >= 500)
    return new RedditError("server", "Reddit is having a moment. Try again shortly.");
  return null;
}

// Reddit sometimes serves its HTML app shell (not JSON) to automated/datacenter
// traffic. `redditFetch` leaves `json` null in that case; surface it as a clear,
// transient error rather than a misleading "not found".
function assertJson(json: any | null): void {
  if (json == null) {
    throw new RedditError(
      "server",
      "Reddit didn't return readable data — it may be temporarily blocking automated requests. Try again in a moment.",
    );
  }
}

function pickIcon(d: any): string | null {
  const candidates = [d?.community_icon, d?.icon_img];
  for (const c of candidates) {
    if (typeof c === "string" && c.trim()) return c.trim();
  }
  return null;
}

export async function fetchSubredditMeta(name: string): Promise<ScanSubreddit> {
  const { status, json } = await redditFetch(
    `https://www.reddit.com/r/${name}/about.json?raw_json=1`,
  );

  const statusError = statusToError(status);
  if (statusError) throw statusError;
  assertJson(json);

  const d = json?.data;
  if (!d || json?.kind !== "t5" || !d.display_name) {
    throw new RedditError("not_found", "We couldn't find that subreddit.");
  }
  if (d.subreddit_type === "private") {
    throw new RedditError("private", "This community is private, so its posts aren't publicly readable.");
  }

  const banner =
    (typeof d.banner_background_image === "string" && d.banner_background_image) ||
    (typeof d.banner_img === "string" && d.banner_img) ||
    null;

  return {
    name: d.display_name,
    prefixed: d.display_name_prefixed || `r/${d.display_name}`,
    title: typeof d.title === "string" ? d.title.trim() : "",
    description: typeof d.public_description === "string" ? d.public_description.trim() : "",
    subscribers: typeof d.subscribers === "number" ? d.subscribers : 0,
    activeUsers: typeof d.active_user_count === "number" ? d.active_user_count : null,
    iconUrl: pickIcon(d),
    bannerUrl: banner || null,
  };
}

function mapPost(d: any): RedditPost {
  return {
    id: String(d.id ?? ""),
    title: String(d.title ?? "").trim(),
    score: typeof d.score === "number" ? d.score : 0,
    numComments: typeof d.num_comments === "number" ? d.num_comments : 0,
    permalink: String(d.permalink ?? ""),
    author: String(d.author ?? "unknown"),
    selftext: typeof d.selftext === "string" ? d.selftext : "",
    createdUtc: typeof d.created_utc === "number" ? d.created_utc : 0,
    topComments: [],
  };
}

export async function fetchHotPosts(name: string): Promise<RedditPost[]> {
  const { status, json } = await redditFetch(
    `https://www.reddit.com/r/${name}/hot.json?limit=25&raw_json=1`,
  );

  const statusError = statusToError(status);
  if (statusError) throw statusError;
  assertJson(json);

  const children = json?.data?.children;
  if (!Array.isArray(children)) {
    throw new RedditError("empty", "This community doesn't have any posts to scan right now.");
  }

  const posts = children
    .filter((c: any) => c?.kind === "t3" && c.data && !c.data.stickied && c.data.permalink)
    .slice(0, 15)
    .map((c: any) => mapPost(c.data));

  if (posts.length === 0) {
    throw new RedditError("empty", "This community doesn't have any hot posts to scan right now.");
  }

  return posts;
}

// Fetches the top few comments for each post in parallel. Comment fetching is
// best-effort: if Reddit throttles a single request, that post simply gets no
// comments and the digest still goes through.
export async function attachTopComments(posts: RedditPost[]): Promise<void> {
  await Promise.allSettled(
    posts.map(async (post) => {
      const { json } = await redditFetch(
        `https://www.reddit.com${post.permalink}.json?limit=6&depth=1&sort=top&raw_json=1`,
      );
      const children = Array.isArray(json) ? json[1]?.data?.children : null;
      if (!Array.isArray(children)) return;

      post.topComments = children
        .filter(
          (c: any) =>
            c?.kind === "t1" &&
            typeof c.data?.body === "string" &&
            c.data.author !== "AutoModerator",
        )
        .map((c: any) => String(c.data.body))
        .filter((body: string) => body && body !== "[removed]" && body !== "[deleted]")
        .slice(0, 4)
        .map((body: string) => body.replace(/\s+/g, " ").trim().slice(0, 240));
    }),
  );
}
