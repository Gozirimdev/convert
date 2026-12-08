# Architecture

Convert is a quote service and web UI for converting between Stellar assets.

```
Browser (apps/web, React + Vite)
   |  GET /assets, GET /quote
   v
API (apps/api, Express)
   |  GET /paths/strict-send
   v
Stellar Horizon (testnet by default)
```

## API

| Route | Purpose |
| --- | --- |
| `GET /health` | Liveness check |
| `GET /assets` | Supported assets |
| `GET /quote?from=XLM&to=USDC&amount=10` | Best path and payout for a strict-send conversion |

Quote errors use a stable shape: `{ "error": "CODE", "message": "..." }`.
Codes: `UNSUPPORTED_ASSET`, `SAME_ASSET`, `INVALID_AMOUNT`, `NO_PATH`,
`UPSTREAM_ERROR`.

## Key modules

- `src/horizon.js`: Horizon client. `fetch` is injectable for tests.
- `src/validate.js`: Stellar amount validation (positive, max 7 decimals).
- `src/assets.js`: Supported assets. Add new assets here.
- `src/app.js`: Express app factory with routes and security middleware.

## Scope today

Quotes only. The service holds no keys and moves no funds. Executing
conversions (building and submitting path payment transactions signed by the
user's wallet) is on the roadmap. See `docs/wave-issues.md`.
