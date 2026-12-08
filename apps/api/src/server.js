import { createApp } from './app.js';
import { loadAssets } from './assets.js';
import { createHorizonClient } from './horizon.js';

const port = Number(process.env.PORT) || 3001;
const horizonUrl =
  process.env.HORIZON_URL || 'https://horizon-testnet.stellar.org';
const corsOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const app = createApp({
  assets: loadAssets(),
  horizon: createHorizonClient({ baseUrl: horizonUrl }),
  corsOrigins,
});

// Vercel runs the exported app as a serverless function and must not bind a port.
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Convert API listening on port ${port} (Horizon: ${horizonUrl})`);
  });
}

export default app;
