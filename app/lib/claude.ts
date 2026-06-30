// Server-only: turns the Reddit snapshot into a digest using the Claude API.
// Uses the official Anthropic SDK and the model requested in the brief, claude-sonnet-4-6.

import Anthropic from "@anthropic-ai/sdk";
import type { RedditPost } from "./reddit";
import type { ScanSubreddit } from "./types";

const MODEL = "claude-sonnet-4-6";

export interface RawDigest {
  vibe: string;
  stories: { postIndex: number; summary: string }[];
  quotes: { text: string; context: string }[];
  trending: string[];
}

export class MissingApiKeyError extends Error {
  code = "no_api_key" as const;
  constructor() {
    super("Missing ANTHROPIC_API_KEY");
    this.name = "MissingApiKeyError";
  }
}

function buildCorpus(posts: RedditPost[]): string {
  return posts
    .map((p, i) => {
      const self = p.selftext
        ? `\n    text: ${p.selftext.replace(/\s+/g, " ").trim().slice(0, 320)}`
        : "";
      const comments = p.topComments.length
        ? "\n    top comments:\n" + p.topComments.map((c) => `      - ${c}`).join("\n")
        : "\n    top comments: (none available)";
      return `[${i}] (score ${p.score}, ${p.numComments} comments) ${p.title}${self}${comments}`;
    })
    .join("\n\n");
}

const SYSTEM_PROMPT =
  "You are SubScan, an analyst that reads a live snapshot of a subreddit's hot posts and " +
  "top comments, then writes a sharp, specific, neutral digest of what's happening there " +
  "today. Your voice is concise and lightly witty — never filler, never hype. You NEVER " +
  "quote comments word-for-word; you paraphrase their sentiment in your own words. You " +
  "output a single JSON object and nothing else — no markdown, no code fences, no commentary.";

function buildUserPrompt(meta: ScanSubreddit, posts: RedditPost[]): string {
  return `Subreddit: ${meta.prefixed}${meta.title ? ` — ${meta.title}` : ""}
${meta.description ? `Description: ${meta.description}\n` : ""}
Here are the current hot posts (0-indexed) with their top comments:

${buildCorpus(posts)}

Produce a JSON object with exactly these keys:
{
  "vibe": string,            // 2-3 sentences capturing the overall mood and energy of ${meta.prefixed} right now
  "stories": [               // the 5 most significant posts, most significant first
    { "postIndex": number,   // the [index] of the post above this story refers to
      "summary": string }    // ONE punchy sentence: what it is and why it matters
  ],
  "quotes": [                // 3-4 notable comment reactions, PARAPHRASED in your own words (never verbatim)
    { "text": string,        // the paraphrased sentiment, one sentence
      "context": string }    // a few words naming what it is reacting to
  ],
  "trending": [ string ]     // 4-6 short topic tags, 1-3 words each, in Title Case
}

Choose 5 distinct posts for the stories. Output only the JSON object.`;
}

function parseDigest(text: string): RawDigest {
  let obj: any;
  const trimmed = text.trim();
  try {
    obj = JSON.parse(trimmed);
  } catch {
    const start = trimmed.indexOf("{");
    const end = trimmed.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) {
      throw new Error("Claude did not return parseable JSON");
    }
    obj = JSON.parse(trimmed.slice(start, end + 1));
  }

  const stories = Array.isArray(obj?.stories)
    ? obj.stories
        .map((s: any) => ({ postIndex: Number(s?.postIndex), summary: String(s?.summary ?? "").trim() }))
        .filter((s: any) => Number.isInteger(s.postIndex) && s.summary)
    : [];

  const quotes = Array.isArray(obj?.quotes)
    ? obj.quotes
        .map((q: any) => ({ text: String(q?.text ?? "").trim(), context: String(q?.context ?? "").trim() }))
        .filter((q: any) => q.text)
    : [];

  const trending = Array.isArray(obj?.trending)
    ? obj.trending.map((t: any) => String(t).trim()).filter(Boolean)
    : [];

  return {
    vibe: String(obj?.vibe ?? "").trim(),
    stories,
    quotes,
    trending,
  };
}

export async function generateDigest(
  meta: ScanSubreddit,
  posts: RedditPost[],
): Promise<RawDigest> {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new MissingApiKeyError();
  }

  const client = new Anthropic();

  const response = await client.messages.create({
    model: MODEL,
    max_tokens: 2000,
    system: SYSTEM_PROMPT,
    messages: [{ role: "user", content: buildUserPrompt(meta, posts) }],
  });

  const text = response.content
    .filter((block: any) => block.type === "text")
    .map((block: any) => block.text)
    .join("");

  return parseDigest(text);
}
