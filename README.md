# How to GraphQL — Next.js modernization PoC

This repository is a **Proof of Concept** for the [GraphQL Foundation 2027 Call for Projects](https://graphql.org/blog/2026-12-17-call-for-2027-projects/). It modernizes a small slice of [howtographql.com](https://www.howtographql.com/) with a current web stack while keeping the original lesson URLs.

The live tutorial is still a useful GraphQL resource, but the original site is built on Gatsby 1 beta, React 15, and Node 7.9. Its hosted GraphQL sandbox is no longer available, so the Core Concepts lesson currently tells readers that **Run in Sandbox is no longer provided**. This PoC replaces that broken dependency with real GraphQL execution in the browser.

**Live demo:** `https://YOUR-VERCEL-DEMO-URL.vercel.app` _(placeholder — replace after deployment)_

## What this PoC includes

- `/` — landing page with a before/after summary and links to the migrated lessons
- `/basics/0-introduction` — Fundamentals lesson 1
- `/basics/2-core-concepts` — Fundamentals lesson 2, including an interactive playground
- MDX lesson content with `Instruction` and `Quiz` components
- Light/dark mode, responsive lesson sidebar, and client-side lesson search
- In-browser GraphQL execution with `graphql` 17 (no external backend)

## Stack

- Next.js App Router, React 19, TypeScript (strict)
- Tailwind CSS
- MDX via `@next/mdx`
- Node.js 22 LTS
- `graphql` 17.1.0

## Local setup

```bash
nvm use
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Useful scripts:

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

## Docker

```bash
docker compose up --build
```

Then open [http://localhost:3000](http://localhost:3000).

## Architecture notes

- Lesson content lives in `content/basics/*.mdx` and is rendered by `app/basics/[slug]/page.tsx`, which preserves the legacy `/basics/0-introduction` and `/basics/2-core-concepts` routes.
- Custom MDX components are registered in `mdx-components.tsx`. `Instruction` is a callout used in the original curriculum; `Quiz` is an interactive multiple-choice check.
- The Core Concepts playground is a client component. It builds a `Person` / `Post` schema with graphql-js, keeps data in memory, and executes queries and the `createPerson` mutation with `graphql()`. Reviewers can use the preset buttons or edit the query directly. **Show schema** reveals the executable SDL.
- Search is fully client-side and matches lesson titles, descriptions, and indexed keywords. No search backend is required.
- Theme preference is stored in `localStorage` and falls back to `prefers-color-scheme`.

## Content attribution

Lesson text is migrated from the MIT-licensed [howtographql/howtographql](https://github.com/howtographql/howtographql) project. This PoC is also released under the MIT license.

## Scope

This is intentionally a small proof of concept, not a full rewrite of every How to GraphQL track. The two migrated lessons are enough to demonstrate URL compatibility, MDX authoring, and a playground that cannot go offline with a third-party sandbox.
