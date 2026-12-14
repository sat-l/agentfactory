# Factory

Personal app store: one card per app with stats, screenshots, web/download/GitHub links, plus an About section.
Astro static site, deployed free to GitHub Pages, rebuilt nightly to refresh GitHub stats.

## Run locally

```powershell
npm install
npm run dev        # http://localhost:4321/agentfactory/
```

Optional, to avoid the 60 req/hr anonymous GitHub API limit: `$env:GITHUB_TOKEN = "<a read-only PAT>"` before `npm run dev`.

## Add an app

1. Create `src/content/apps/<slug>/index.md` (copy a sample folder).
2. Drop screenshots (png/jpg/webp/svg) next to it and list them under `screenshots:`.
3. Push. The site rebuilds in ~1 minute.

Frontmatter fields

```
title        required   App name
tagline      required   One-line pitch
credit                  Optional credit line under the tagline
repo         required   owner/name on GitHub (must be public for stats)
web                     URL of the live web app
download                "releases" (latest GitHub Release) or any URL
platforms               e.g. [Web, Windows, macOS, Android]
tags                    Used for the filter chips on the home page
status                  live | beta | wip | archived
featured                true pins it to the top
added      required     YYYY-MM-DD
```

The Markdown body below the frontmatter becomes the long description on the app page.

## Personalize

Edit `src/site.config.ts`: name, GitHub username, tagline, About paragraphs, links.

## Deploy (one time)

1. Create a public GitHub repo `sat-l/agentfactory`.
2. Push this folder to it on `main`.
3. Repo Settings → Pages → Source: GitHub Actions.
4. Live at https://sat-l.github.io/agentfactory/ — apps at `/agentfactory/apps/<slug>/`. Stats refresh nightly; run the workflow manually to refresh now.

Renaming the repo? Update `base` in `astro.config.mjs` to match.

## Per-app tips

Web apps: enable GitHub Pages on the app's repo, use that URL as `web`.
Installables: attach build files to a GitHub Release, set `download: releases`.
