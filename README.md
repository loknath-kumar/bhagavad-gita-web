# Bhagavad Gita — website

Next.js 16 (App Router, TypeScript, Cache Components) site for the Bhagavad Gita companion. It reads
everything from `bhagavad-gita-api`. Sibling repo: `bhagavad-gita-app` (Expo Android app).

## Pages

| Path | What |
| --- | --- |
| `/` | Verse of the day (same verse as the app) and all 18 chapters |
| `/chapters` | Chapter list |
| `/chapters/[n]` | Chapter summary and every verse; all 18 prerendered at build |
| `/chapters/[n]/verses/[v]` | Sanskrit, transliteration, word meanings, Hindi and English translations, other translators, previous / next |
| `/search?q=&scope=` | Reference (`2.47`) and text search in Sanskrit, Hindi or English |
| `/about` | Sources and attribution |

Scripture data is cached for a day (`'use cache'` + `cacheLife('days')`); verse pages are rendered on first
visit and then served from cache. Light and dark themes follow the system setting.

## Develop

```bash
cp .env.example .env.local    # GITA_API_URL, default http://localhost:8080
npm install
npm run dev                   # http://localhost:3000 (start the API first)
npm run lint
npm run typecheck
```

`npm run build` prerenders the home page and the 18 chapter pages, so the API must be reachable from the
build machine. The site calls the API from the server only, so the API needs no CORS entry for it.
