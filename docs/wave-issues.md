# Drafted Wave issues

Paste each section into a GitHub issue. Each lists context, acceptance criteria, files, and a suggested size (S = 100 points, M = 150, L = 200). Adjust points to match your Wave dashboard. Check each issue against the current code before posting.

---

## 1. Add `GET /quote` support for strict-receive (S)

**Context:** `/quote` only supports strict-send (fixed amount sent). Users sometimes want to fix the amount received.

**Acceptance criteria**
- New optional query `mode=send|receive` (default `send`).
- `receive` mode calls Horizon `/paths/strict-receive` and returns the required source amount.
- Response shape documented in `docs/ARCHITECTURE.md`.
- Unit tests for both modes with a fake `fetch`.

**Files:** `apps/api/src/horizon.js`, `apps/api/src/app.js`, `apps/api/test/`

---

## 2. Add EURC to the supported assets (S)

**Context:** Only XLM and USDC are supported.

**Acceptance criteria**
- EURC added in `assets.js` with an env override for its issuer.
- `.env.example` documents the variable.
- `/assets` test updated.

**Files:** `apps/api/src/assets.js`, `apps/api/.env.example`, `apps/api/test/app.test.js`

---

## 3. Return a quote timestamp and expiry (S)

**Acceptance criteria**
- `/quote` includes `quotedAt` and `expiresAt` (ISO 8601, 30 seconds apart).
- Web app shows a countdown and disables nothing automatically.
- Tests cover the new fields using a fixed clock.

**Files:** `apps/api/src/app.js`, `apps/web/src/App.jsx`

---

## 4. Show all alternative routes (M)

**Context:** The API returns only the best route.

**Acceptance criteria**
- Optional `?alternatives=3` returns up to 3 routes sorted by payout.
- Web UI lists them with payout differences.
- Tests for sorting and the cap.

**Files:** `apps/api/src/horizon.js`, `apps/api/src/app.js`, `apps/web/src/App.jsx`

---

## 5. Add a request timeout and retry for Horizon (S)

**Acceptance criteria**
- One retry on network errors and 5xx, with a short delay.
- No retry on 4xx.
- Tests prove retry count with a fake `fetch`.

**Files:** `apps/api/src/horizon.js`, `apps/api/test/horizon.test.js`

---

## 6. Add structured request logging (S)

**Acceptance criteria**
- One JSON log line per request: method, path, status, duration.
- No query values logged for `/quote` amounts.
- Logging can be disabled with `LOG_LEVEL=silent`.

**Files:** `apps/api/src/app.js`, `apps/api/src/server.js`

---

## 7. OpenAPI spec for the API (M)

**Acceptance criteria**
- `docs/openapi.yaml` describes all routes, parameters, and error codes.
- Spec validates with a standard linter.
- README links to it.

**Files:** `docs/openapi.yaml`, `README.md`

---

## 8. Cache quotes briefly (M)

**Acceptance criteria**
- Identical quotes within 5 seconds are served from an in-memory cache.
- Cache size is bounded.
- Tests prove the second call does not hit Horizon.

**Files:** `apps/api/src/app.js` or a new `apps/api/src/cache.js`

---

## 9. Add ESLint and a lint step in CI (S)

**Acceptance criteria**
- ESLint configured for API (Node) and web (React).
- `npm run lint` at the root.
- CI runs lint. Existing code passes.

**Files:** root `package.json`, `.github/workflows/ci.yml`, ESLint config

---

## 10. Commit `package-lock.json` and switch CI to `npm ci` (S)

**Acceptance criteria**
- Lockfile committed.
- CI uses `npm ci`.
- CI passes.

**Files:** `package-lock.json`, `.github/workflows/ci.yml`

---

## 11. Web: loading skeleton and empty states (S)

**Acceptance criteria**
- Assets list shows a skeleton while loading.
- Clear message when the API is unreachable.
- Screenshot included in the PR.

**Files:** `apps/web/src/App.jsx`, `apps/web/src/styles.css`

---

## 12. Web: keyboard accessibility and ARIA pass (S)

**Acceptance criteria**
- All controls reachable and operable by keyboard.
- Errors announced to screen readers.
- Quote result region uses an appropriate live region.

**Files:** `apps/web/src/App.jsx`

---

## 13. Web: dark mode (S)

**Acceptance criteria**
- Respects `prefers-color-scheme`.
- Text contrast meets WCAG AA.
- Screenshots of both themes in the PR.

**Files:** `apps/web/src/styles.css`

---

## 14. Web: component tests with Vitest and Testing Library (M)

**Acceptance criteria**
- Vitest configured for `apps/web`.
- Tests cover successful quote, API error, and swap button.
- `npm test` runs both API and web tests in CI.

**Files:** `apps/web/package.json`, `apps/web/src/*.test.jsx`, root `package.json`

---

## 15. Web: debounced live quote as the user types (M)

**Acceptance criteria**
- Quote updates 400 ms after input stops, with stale responses discarded.
- No request for invalid amounts.
- Test covers out-of-order responses.

**Files:** `apps/web/src/App.jsx`, `apps/web/src/api.js`

---

## 16. Connect a Stellar wallet (Freighter) (L)

**Acceptance criteria**
- "Connect wallet" button using the Freighter API.
- Shows the connected public key (shortened) and network.
- Warns when the wallet is on a different network than the app.
- No secret keys ever pass through app code.

**Files:** `apps/web/src/`

---

## 17. Build an unsigned path-payment transaction (L)

**Acceptance criteria**
- New `POST /transactions/path-payment` returns an unsigned transaction XDR for the quoted route, with slippage tolerance (`destMin`).
- Validates account existence and trustline for the destination asset.
- Unit tests with fixed fixtures. No secret keys handled by the API.

**Files:** `apps/api/src/`, `apps/api/package.json` (add `@stellar/stellar-sdk`)

---

## 18. Sign and submit from the browser (L)

**Depends on:** #16, #17

**Acceptance criteria**
- User reviews the quote, signs in the wallet, and the app submits to Horizon.
- Shows the transaction hash with an explorer link.
- Handles rejection, timeout, and failure states.

**Files:** `apps/web/src/`

---

## 19. Slippage setting (M)

**Acceptance criteria**
- User chooses a tolerance (0.1%, 0.5%, 1%, custom).
- Minimum received is shown before signing.
- Values outside 0 to 50% are rejected on both client and server.

**Files:** `apps/api/src/`, `apps/web/src/App.jsx`

---

## 20. Add trustline helper (M)

**Acceptance criteria**
- If the destination account lacks a trustline, the app offers to add one.
- Builds an unsigned change-trust transaction.
- Tested with fixtures.

**Files:** `apps/api/src/`, `apps/web/src/`

---

## 21. Docker setup for local development (S)

**Acceptance criteria**
- `docker compose up` starts API and web.
- README documents the commands.

**Files:** `Dockerfile`s, `docker-compose.yml`, `README.md`

---

## 22. Deployment guide (S)

**Acceptance criteria**
- `docs/DEPLOYMENT.md` covers hosting the API (Node host) and web (static host).
- Lists every environment variable and CORS setup.

**Files:** `docs/DEPLOYMENT.md`

---

## 23. Rate limit configuration via environment (S)

**Acceptance criteria**
- `RATE_LIMIT_PER_MINUTE` env var, default 60.
- Documented in `.env.example`. Tested.

**Files:** `apps/api/src/app.js`, `apps/api/src/server.js`, `apps/api/.env.example`

---

## 24. Support mainnet through configuration (M)

**Acceptance criteria**
- `STELLAR_NETWORK=testnet|mainnet` selects Horizon URL and asset issuers.
- UI shows a clear network badge.
- Docs describe the risks of mainnet use.

**Files:** `apps/api/src/`, `apps/web/src/`, `README.md`

---

## 25. Quote history in local storage (S)

**Acceptance criteria**
- Last 10 quotes shown, clearable.
- No data sent to any server.

**Files:** `apps/web/src/`
