import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { findAsset } from './assets.js';
import { HorizonError } from './horizon.js';
import { parseAmount } from './validate.js';

function publicAsset({ code, issuer, name }) {
  return { code, issuer, name };
}

export function createApp({ assets, horizon, corsOrigins = [] }) {
  const app = express();
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: corsOrigins }));
  app.use(rateLimit({ windowMs: 60_000, limit: 60 }));

  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.get('/assets', (_req, res) => {
    res.json({ assets: assets.map(publicAsset) });
  });

  app.get('/quote', async (req, res) => {
    const { from, to, amount } = req.query;
    const source = findAsset(assets, from);
    const destination = findAsset(assets, to);
    const validAmount = parseAmount(amount);

    if (!source || !destination) {
      return res.status(400).json({
        error: 'UNSUPPORTED_ASSET',
        message: 'from and to must be supported asset codes',
      });
    }
    if (source.code === destination.code) {
      return res.status(400).json({
        error: 'SAME_ASSET',
        message: 'from and to must be different assets',
      });
    }
    if (!validAmount) {
      return res.status(400).json({
        error: 'INVALID_AMOUNT',
        message: 'amount must be a positive number with at most 7 decimals',
      });
    }

    try {
      const result = await horizon.strictSendPaths({
        source,
        destination,
        amount: validAmount,
      });

      if (!result) {
        return res.status(404).json({
          error: 'NO_PATH',
          message: 'No conversion path found for this pair and amount',
        });
      }

      const rate = Number(result.destinationAmount) / Number(result.sourceAmount);
      return res.json({
        from: source.code,
        to: destination.code,
        sourceAmount: result.sourceAmount,
        destinationAmount: result.destinationAmount,
        rate: rate.toFixed(7),
        path: result.path,
      });
    } catch (error) {
      if (error instanceof HorizonError) {
        return res.status(error.status).json({
          error: 'UPSTREAM_ERROR',
          message: 'Could not reach the Stellar network. Try again shortly.',
        });
      }
      return res
        .status(500)
        .json({ error: 'INTERNAL_ERROR', message: 'Unexpected error' });
    }
  });

  return app;
}
