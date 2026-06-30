// Shared types used by both the API route and the client UI.

export type ScanErrorKind =
  | "not_found"
  | "private"
  | "banned"
  | "rate_limited"
  | "empty"
  | "server";

export interface ScanSubreddit {
  name: string;
  prefixed: string;
  title: string;
  description: string;
  subscribers: number;
  activeUsers: number | null;
  iconUrl: string | null;
  bannerUrl: string | null;
}

export interface ScanStory {
  title: string;
  summary: string;
  score: number;
  comments: number;
  permalink: string;
  author: string;
}

export interface ScanQuote {
  text: string;
  context: string;
}

export interface ScanResult {
  subreddit: ScanSubreddit;
  vibe: string;
  stories: ScanStory[];
  quotes: ScanQuote[];
  trending: string[];
  scannedAt: string;
  postCount: number;
}

export interface ScanErrorBody {
  error: string;
  kind: ScanErrorKind;
}
