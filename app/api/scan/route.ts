import { NextResponse } from "next/server";
import {
  attachTopComments,
  fetchHotPosts,
  fetchSubredditMeta,
  RedditError,
} from "@/app/lib/reddit";
import { generateDigest, MissingApiKeyError } from "@/app/lib/claude";
import type { ScanResult, ScanStory } from "@/app/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const STATUS_FOR_KIND: Record<string, number> = {
  not_found: 404,
  private: 403,
  banned: 404,
  rate_limited: 429,
  empty: 404,
  server: 502,
};

function cleanName(input: unknown): string {
  return String(input ?? "")
    .trim()
    .replace(/^\/?r\//i, "")
    .replace(/[^A-Za-z0-9_]/g, "")
    .slice(0, 30);
}

export async function POST(req: Request) {
  let raw: unknown = "";
  try {
    const body = await req.json();
    raw = body?.subreddit;
  } catch {
    // fall through to validation below
  }

  const name = cleanName(raw);
  if (!name) {
    return NextResponse.json(
      { error: "Enter a subreddit name to scan.", kind: "not_found" },
      { status: 400 },
    );
  }

  try {
    const subreddit = await fetchSubredditMeta(name);
    const posts = await fetchHotPosts(name);
    await attachTopComments(posts);

    const digest = await generateDigest(subreddit, posts);

    // Join Claude's story picks back to real post data so stats and links are accurate.
    const seen = new Set<number>();
    const stories: ScanStory[] = [];
    for (const story of digest.stories) {
      if (seen.has(story.postIndex)) continue;
      const post = posts[story.postIndex];
      if (!post) continue;
      seen.add(story.postIndex);
      stories.push({
        title: post.title,
        summary: story.summary,
        score: post.score,
        comments: post.numComments,
        permalink: `https://www.reddit.com${post.permalink}`,
        author: post.author,
      });
      if (stories.length >= 5) break;
    }

    // Safety net: if the model returned nothing usable, fall back to raw top posts.
    if (stories.length === 0) {
      for (const post of posts.slice(0, 5)) {
        stories.push({
          title: post.title,
          summary: "",
          score: post.score,
          comments: post.numComments,
          permalink: `https://www.reddit.com${post.permalink}`,
          author: post.author,
        });
      }
    }

    const result: ScanResult = {
      subreddit,
      vibe: digest.vibe,
      stories,
      quotes: digest.quotes.slice(0, 4),
      trending: digest.trending.slice(0, 6),
      scannedAt: new Date().toISOString(),
      postCount: posts.length,
    };

    return NextResponse.json(result);
  } catch (err: any) {
    if (err instanceof RedditError) {
      return NextResponse.json(
        { error: err.message, kind: err.kind },
        { status: STATUS_FOR_KIND[err.kind] ?? 502 },
      );
    }
    if (err instanceof MissingApiKeyError) {
      return NextResponse.json(
        {
          error: "The server is missing its ANTHROPIC_API_KEY. Add it to .env.local and restart.",
          kind: "server",
        },
        { status: 500 },
      );
    }
    if (err?.status === 401 || err?.status === 403) {
      return NextResponse.json(
        {
          error: "The Anthropic API key was rejected. Check ANTHROPIC_API_KEY in .env.local.",
          kind: "server",
        },
        { status: 500 },
      );
    }

    console.error("[scan] unexpected error:", err);
    return NextResponse.json(
      { error: "The scan failed unexpectedly. Please try again.", kind: "server" },
      { status: 502 },
    );
  }
}
