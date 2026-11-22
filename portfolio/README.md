# WerList99 — Portfolio & Project Explorer

A single-page portfolio for **[@zougar99](https://github.com/zougar99)** that reads live data from the
GitHub API: repositories, stars, forks, languages and last-updated dates. The design is built around the
content of the profile README — Firefox extensions, Python desktop apps and the tech blog.

![stack](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react)
![stack](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![stack](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![stack](https://img.shields.io/badge/CSS-custom-1572B6?style=flat-square&logo=css3&logoColor=white)

## Features

- **Live GitHub data** — `api.github.com/users/zougar99` + `/repos?per_page=100`, cached in
  `localStorage` for 30 minutes. If the API is rate-limited or offline, a bundled snapshot is shown
  instead and the UI says so.
- **Project explorer** — search by name/description/topic, filter by featured projects or language,
  sort by stars or recency, and load more in pages of nine. Press `/` (or `⌘K` / `Ctrl+K`) to jump
  straight to search.
- **Profile card** — avatar, repo/star/follower counters and a live top-languages bar.
- **README parity** — every section of the profile README has an equivalent: About Me (YAML), What I
  Do, Tech Stack, Featured Projects, GitHub Stats, a 12-week activity map, Highlights and profile
  views in the footer.
- **Dark & light themes** — respects `prefers-color-scheme`, remembers your choice, and applies it
  before first paint.
- **Accessible & responsive** — semantic landmarks, keyboard support, visible focus rings, skip link
  and `prefers-reduced-motion` handling.
- **Zero runtime dependencies beyond React** — no UI kit, no animation library; the design system is
  plain CSS with tokens.

## Run it

```bash
cd portfolio
npm install
npm run dev      # http://localhost:5173
```

Production build:

```bash
npm run build    # type-checks, then emits a portable ./dist
npm run preview  # serve the build locally
```

## Deploy

The build uses a **relative base** (`base: './'`), so `dist/` works as-is on GitHub Pages (including
the `/zougar99/` sub-path of a profile repo), Vercel, Netlify or any static host.

- **Vercel / Netlify:** import the repo, set the project root to `portfolio`, build `npm run build`,
  output `dist`.
- **GitHub Pages:** push to `main` and the included workflow
  [`.github/workflows/deploy-portfolio.yml`](../.github/workflows/deploy-portfolio.yml) builds and
  publishes the site. Enable **Settings → Pages → Source: GitHub Actions** once.

## Project structure

```
portfolio/
├── index.html                 # meta tags, JSON-LD, theme boot script
├── public/favicon.svg
├── src/
│   ├── App.tsx                # page composition
│   ├── components/            # Nav, Hero, Stats, About, Stack, Projects, Featured,
│   │                          # GithubStats, Writing, Contact, Footer, Icons
│   ├── data/
│   │   ├── profile.ts         # copy, links, skills, featured projects (from the README)
│   │   └── repos.snapshot.json# offline fallback of the 36 public repos
│   ├── hooks/                 # GitHub data, theme, scroll reveal, typewriter, count-up
│   ├── lib/github.ts          # API client, cache, language colours, relative dates
│   └── styles/                # tokens/reset + component styles
└── vite.config.ts
```

## Editing content

Almost everything user-facing lives in **`src/data/profile.ts`**: the hero copy, roles for the
typewriter, links, the `about_me.yml` block, skill groups, the exact README tech stack, featured
projects and blog cards. Repository cards are generated from
GitHub, so new repos appear automatically — the bundled snapshot only matters for offline/first-load
fallback. Refresh it with:

```bash
curl -s "https://api.github.com/users/zougar99/repos?per_page=100&sort=updated" \
  > src/data/repos.raw.json   # then trim the fields listed in src/lib/github.ts
```

## Section order (mirrors the README)

`Hero → Highlights → About Me → Tech Stack → Projects → Featured → GitHub Stats → Writing → Connect`

## Notes

- The GitHub API allows 60 unauthenticated requests per hour per IP. The 30-minute cache keeps normal
  browsing far below that limit.
- The site never needs a token: everything it reads is public.
