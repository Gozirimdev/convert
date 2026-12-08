# Convert

Convert shows live conversion quotes between Stellar assets, using path finding on the Stellar DEX. You enter an amount and a pair, such as XLM to USDC, and see the payout, rate, and route before anything is signed.

The project runs on Stellar testnet. It holds no keys and moves no funds.

## Status

| Feature | State |
| --- | --- |
| Quote API (`/quote`, `/assets`, `/health`) | Working |
| Web quote form | Working |
| Execute a conversion with a user wallet | Planned |
| More assets and fiat-backed tokens | Planned |
| Mainnet support | Planned |

Open issues list the planned work with acceptance criteria.

## Structure

| Path | Purpose |
| --- | --- |
| `apps/api` | Express quote API that calls Stellar Horizon |
| `apps/web` | React and Vite quote interface |
| `docs` | Architecture notes and drafted issues |

## Quick start

Requires Node 20 (see `.nvmrc`).

```sh
npm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
npm run dev:api
npm run dev:web
```

Open the URL Vite prints, usually `http://localhost:5173`.

Try the API directly:

```sh
curl "http://localhost:3001/quote?from=XLM&to=USDC&amount=10"
```

## Tests and build

```sh
npm test
npm run build
```

## Configuration

See `apps/api/.env.example`. Confirm the testnet `USDC_ISSUER` against Circle's current documentation before relying on quotes for USDC.

## Contributing

Read `CONTRIBUTING.md`. Good first issues are labelled in the tracker.

## License

MIT. See `LICENSE`.
