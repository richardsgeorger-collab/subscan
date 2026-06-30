# SubScan

**Scan any subreddit and get an AI-generated digest of what's happening there today** — the overall vibe, the top stories, paraphrased reactions from the comments, and trending topics. No login, no Reddit API key.

![SubScan screenshot](./public/screenshot.png)

> _Add a screenshot at `public/screenshot.png` to replace this placeholder._

---

## What it does

Enter a subreddit name and SubScan will:

1. Pull the top 15 hot posts and the top comments on each, using Reddit's **public JSON endpoints** (e.g. `https://www.reddit.com/r/{subreddit}/hot.json`).
2. Send that snapshot to **Claude (`claude-sonnet-4-6`)**, server-side, to generate:
   - **Today's vibe** — the overall mood and energy of the sub right now
   - **Top 5 stories** — each with a one-line summary, joined back to real upvote/comment counts and a link
   - **From the comments** — notable reactions, **paraphrased** (never quoted verbatim)
   - **Trending topics**
3. Handle private, banned, nonexistent, or empty subreddits with a clean error state.

The Reddit fetch and the Claude call both run **server-side** in a Next.js API route, so your API key never reaches the browser.

---

## Tech stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — design system in `tailwind.config.ts` + `app/globals.css`
- **Framer Motion** — page transitions, staggered reveals, and the scanning loader
- **Anthropic SDK** (`@anthropic-ai/sdk`) — the digest model
- **Reddit public JSON** — no Reddit API key, a descriptive `User-Agent` is sent server-side

---

## Getting started

### Prerequisites

- **Node.js 18.17+**
- An **Anthropic API key** — create one at [console.anthropic.com](https://console.anthropic.com/settings/keys)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Add your API key
cp .env.local.example .env.local
# then open .env.local and set ANTHROPIC_API_KEY=sk-ant-...

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and scan a subreddit.

### Production build

```bash
npm run build
npm run start
```

---

## Configuration

| Variable            | Required | Description                                  |
| ------------------- | -------- | -------------------------------------------- |
| `ANTHROPIC_API_KEY` | Yes      | Your Anthropic API key. Lives only in `.env.local`. |

`.env.local` is git-ignored — your key is never committed.

---

## Project structure

```
app/
  api/scan/route.ts        # POST /api/scan — Reddit fetch + Claude summarization
  components/              # UI: SearchBar, ScanningLoader, ResultsView, cards, error state
  lib/
    reddit.ts              # Reddit public-JSON client (server only)
    claude.ts              # Prompt + Anthropic call (server only)
    types.ts               # Shared types
    format.ts              # Number / time formatting
  globals.css              # Design tokens + the radar "scan" animation
  layout.tsx               # Fonts (Inter + JetBrains Mono) + backdrop
  page.tsx                 # State machine: idle → loading → results / error
```

---

## Notes & limits

- **No Reddit API key needed.** SubScan reads the same `.json` URLs the website serves, with a descriptive `User-Agent`. Reddit rate-limits anonymous traffic, so rapid repeated scans may briefly return a "throttling" state — wait a minute and retry.
- **Private / banned / nonexistent subreddits** are detected and shown as a clean error state rather than a crash.
- **Comments are paraphrased, not quoted**, by design — the prompt instructs Claude never to reproduce comment text verbatim.
- The model is set in [`app/lib/claude.ts`](./app/lib/claude.ts) (`MODEL`), and the number of hot posts in [`app/lib/reddit.ts`](./app/lib/reddit.ts) (`fetchHotPosts`) if you want to tune them.

---

## License

MIT — use it however you like.
