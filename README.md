# trust-encoder

Small React app that percent-encodes (URL-encodes) and decodes a string. Built with Vite + TypeScript, tested with Vitest + React Testing Library, deployed to GitHub Pages.

Live: https://ivanfranco502.github.io/trust-encoder/

## Develop

Requires [pnpm](https://pnpm.io/). The version is pinned in `package.json` via the `packageManager` field — `corepack enable` will pick it up automatically.

```bash
pnpm install
pnpm dev          # http://localhost:5173/trust-encoder/
pnpm test         # watch mode
pnpm test:run     # single run (used by CI)
pnpm typecheck
pnpm build
pnpm preview
```

## CI / Deploy

- `.github/workflows/ci.yml` runs typecheck, tests, and build on every pull request.
- `.github/workflows/deploy.yml` re-runs the same checks on `main` and deploys `dist/` to GitHub Pages via `actions/deploy-pages`.

### One-time repo setup

1. **Settings → Pages**: set **Source** to **GitHub Actions**.
2. **Settings → Branches**: add a protection rule on `main` requiring the `ci / typecheck, test, build` check to pass before merging.

## Adding another encoder later

`src/encoders/percent.ts` exposes `encode(input)` and `decode(input)` and a `DecodeResult` type. To add a new encoder (e.g. base64), create a sibling module with the same shape and introduce a registry/dropdown in `App.tsx`.
