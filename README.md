# widget-store-api

A tiny Express + TypeScript API used as a demo target for the
[Repo Surgeon](https://github.com/itsdun1/repo-surgeon) GitAgent Protocol agent.

This repo deliberately contains a handful of small, well-scoped bugs in
`src/cart.ts`, `src/discount.ts`, and `src/pagination.ts` so the agent has
real things to fix.

## Setup
```bash
pnpm install
pnpm test
pnpm dev
```

## How to trigger Repo Surgeon

File an issue describing a bug or feature. Add the label `surgeon:fix`,
`surgeon:feature`, or `surgeon:refactor`. The Repo Surgeon GitHub App listens
for these labels and opens a PR.

License: MIT
