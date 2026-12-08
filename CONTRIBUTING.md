# Contributing to Convert

Thanks for helping. This guide keeps reviews quick.

## Setup

Requires Node 20 (see `.nvmrc`).

```sh
npm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
npm run dev:api   # terminal 1
npm run dev:web   # terminal 2
```

## Working on an issue

1. Pick an issue and read its acceptance criteria.
2. Comment or apply (including through Drips Wave when the issue is part of a
   Wave) and wait to be assigned. One contributor per issue.
3. Branch from `main`, keep the change scoped to the issue.
4. Open a PR that includes `Closes #<issue>` and test evidence. For UI changes,
   add a screenshot.

## Required checks

```sh
npm test
npm run build
```

Both must pass before review.

## Style

- ES modules, 2-space indentation (see `.editorconfig`).
- Add or update tests for behavior changes.
- Do not commit secrets, keys, or `.env` files.
- Keep PRs small. Do not bundle unrelated refactors.
