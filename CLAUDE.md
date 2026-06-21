# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
nvm use lts/iron && npm run dev   # dev server → localhost:3000 (Node 20.20.2 required)
npm run build                     # static export to /out — must pass before any commit
npx tsc --noEmit                  # type-check only
```

No lint or test scripts are configured. The global Node default (20.5.1) is intentionally left at the old version — only this project needs lts/iron.

## Tech Stack

- **Next.js 16.2.9** App Router — NOT Pages Router
- **TypeScript** strict mode, path alias `@/*` → `src/*`
- **Tailwind CSS v4** — configured via `@theme` in `globals.css`, no `tailwind.config.ts`
- **gray-matter** parses MDX frontmatter at build time (Node.js `fs`, server-side only)
- **Static export** (`output: 'export'`, `trailingSlash: true`) — targets Cloudflare Pages, `out/` directory

## Architecture

Content pipeline: MDX files in `content/` → `lib/content.ts` (fs + gray-matter) → Server Component pages → static HTML.

`lib/content.ts` is **server-side only** — it uses Node.js `fs`. Never import it in `'use client'` components. Pages call it directly; client components receive data as props.

### Server vs Client boundary

Page files (`app/**/page.tsx`) are Server Components — they read content and pass data to components. Any component using `useState`, `useEffect`, `onClick`, or any browser API (`window.*`, `document.*`, `speechSynthesis`) **must** have `'use client'` as the very first line, before all imports.

Current client components: `NavBar`, `AudioPlayer`, `LikeButton`, `TransliterationToggle`.  
Current server components: `ContentCard`, `YouTubeEmbed`, all page files.

### Slug format

`readMDXFiles` builds slugs from the directory path relative to the content type root. A file at `content/bhajans/hanuman/hanuman-chalisa.mdx` gets slug `hanuman/hanuman-chalisa`. Detail pages use `[...slug]` catch-all routes — `params.slug` is a `string[]` that must be `join('/')` before passing to `getContentBySlug`.

## Content Schema

Every MDX file frontmatter (contract defined in `src/lib/types.ts`):

```yaml
title: "English title"
title_native: "Native script title"
type: bhajan | aarti | story
deity: hanuman | ram | shivji | parvati | devi | none
language: hi | en | mr | sa
language_code: hi-IN | en-US | mr-IN | sa-IN
tags: string[]
youtube_video_id: ""        # empty string if none
transliteration: ""         # Roman script, empty string if none
age_group: "" | "3-6" | "6-10" | "10+"   # empty for bhajans/aartis
```

Content lives at `content/{stories,bhajans,aartis}/{language-or-deity}/*.mdx`.

## Visual Theme

Saffron amber (`#d97706` / `#f59e0b`) primary, cream background (`#FFFDF9`). Custom colors defined in `src/app/globals.css` under `@theme inline` (Tailwind v4 pattern — no config file).  
Noto Sans Devanagari loaded via `next/font/google`, exposed as CSS var `--font-devanagari`.

## Deployment

Cloudflare Pages — push to `main`. Build command: `npm run build`. Output: `out/`.  
`images.unoptimized: true` is required and must stay — Next.js image optimization is incompatible with static export.

## Planned Phases (not yet implemented)

- **Phase 2**: Supabase auth + likes (`LikeButton` stub is wired for this)
- **Phase 3**: Pagefind search
- **Phase 4**: GitHub Actions content crawler
