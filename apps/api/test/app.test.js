import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { createApp } from '../src/app.js';
import { HorizonError } from '../src/horizon.js';

const assets = [
  { code: 'XLM', issuer: null, name: 'Stellar Lumens' },
  { code: 'USDC', issuer: 'GISSUER', name: 'USD Coin' },
];

let behavior;
let server;
let base;

before(async () => {
  const app = createApp({
    assets,
    horizon: { strictSendPaths: (args) => behavior(args) },
    corsOrigins: ['http://localhost:5173'],
  });
  await new Promise((resolve) => {
    server = app.listen(0, resolve);
  });
  base = `http://127.0.0.1:${server.address().port}`;
});

after(() => new Promise((resolve) => server.close(resolve)));

async function get(path) {
  const response = await fetch(`${base}${path}`);
  return { status: response.status, body: await response.json() };
}

test('GET /health', async () => {
  const { status, body } = await get('/health');
  assert.equal(status, 200);
  assert.equal(body.status, 'ok');
});

test('GET /assets lists supported assets', async () => {
  const { body } = await get('/assets');
  assert.deepEqual(body.assets.map((a) => a.code), ['XLM', 'USDC']);
});

test('GET /quote returns a quote with rate and path', async () => {
  behavior = async () => ({
    sourceAmount: '10.0000000',
    destinationAmount: '1.2500000',
    path: ['XLM'],
  });
  const { status, body } = await get('/quote?from=XLM&to=USDC&amount=10');
  assert.equal(status, 200);
  assert.equal(body.destinationAmount, '1.2500000');
  assert.equal(body.rate, '0.1250000');
  assert.deepEqual(body.path, ['XLM']);
});

test('GET /quote validates input', async () => {
  behavior = async () => {
    throw new Error('should not be called');
  };
  assert.equal((await get('/quote?from=XLM&to=BTC&amount=1')).body.error, 'UNSUPPORTED_ASSET');
  assert.equal((await get('/quote?from=XLM&to=XLM&amount=1')).body.error, 'SAME_ASSET');
  assert.equal((await get('/quote?from=XLM&to=USDC&amount=-5')).body.error, 'INVALID_AMOUNT');
  assert.equal((await get('/quote?from=XLM&to=USDC')).status, 400);
});

test('GET /quote returns 404 when no path exists', async () => {
  behavior = async () => null;
  const { status, body } = await get('/quote?from=XLM&to=USDC&amount=1');
  assert.equal(status, 404);
  assert.equal(body.error, 'NO_PATH');
});

test('GET /quote returns 502 when Horizon fails', async () => {
  behavior = async () => {
    throw new HorizonError('down', 502);
  };
  const { status, body } = await get('/quote?from=XLM&to=USDC&amount=1');
  assert.equal(status, 502);
  assert.equal(body.error, 'UPSTREAM_ERROR');
});
