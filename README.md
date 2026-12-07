# Blog

Markdown blog built with [Astro](https://astro.build) and published to GitHub Pages.
Every word in `src/content/posts/` is written by Paul. Tooling and agents never draft posts (see `AGENTS.md`).

## Write and publish

```sh
npm install
npm run new -- til "What I learned about X" --tags python,sqlite
npm run dev            # http://localhost:4321, drafts shown
```

`npm run new` makes `src/content/posts/YYYY-MM-DD-slug.md` with frontmatter and an empty body.
Kinds: `post`, `til`, `project` (set `--link` to the repo, app or artifact), `link`.
New entries start with `draft: true`; flip it to `false` when it's ready.

Astro telemetry is off in the npm scripts and in CI. To turn it off for any other `astro` command on your machine, run `npx astro telemetry disable` once.

Publishing is a merge (or push) to `master`. The Deploy workflow builds the site and pushes it to the `gh-pages` branch.

Every pull request gets a preview at `<site>/pr-preview/pr-<n>/`, linked in a PR comment.
Previews show drafts, carry `noindex`, and are deleted when the PR closes.

A build fails if an entry is not a draft and has an empty body, so an empty stub can't go live by accident.

## Frontmatter

```yaml
title: "Title"
date: 2026-12-05
kind: til            # post | til | project | link
tags: [python]
link: https://...    # optional: the thing this entry is about
description: ...     # optional: used in RSS and meta tags
draft: true
```

Interactive things live elsewhere (Vercel apps, Claude artifacts) and are linked with `link:`.
For an embed, rename the file to `.mdx`.

## Feeds and pages

`/rss.xml` (everything), `/til/rss.xml`, `/til/`, `/projects/`, `/tags/<tag>/`, `/sitemap-index.xml`.

## One-time setup

1. Settings > Pages > Source: **Deploy from a branch**, branch `gh-pages`, folder `/`.
   (Run the Deploy workflow once first so the branch exists.)
2. Settings > Actions > General > Workflow permissions: **Read and write**.
3. Custom domain: `blog.tiplady.dev`, set by `public/CNAME`. DNS needs a CNAME record
   `blog.tiplady.dev -> paultiplady.github.io`. Verify `tiplady.dev` under GitHub Settings > Pages (account level)
   so nobody else can claim the subdomain, then tick Enforce HTTPS.
   The workflows read the site URL and base path from the Pages settings, so nothing in the code changes.

Site title and links are in `src/site.config.ts`.
