import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createHorizonClient, HorizonError } from '../src/horizon.js';

const XLM = { code: 'XLM', issuer: null };
const USDC = { code: 'USDC', issuer: 'GISSUER' };

function jsonResponse(body, status = 200) {
  return { ok: status < 400, status, json: async () => body };
}

test('builds a strict-send request and picks the best record', async () => {
  let requestedUrl;
  const client = createHorizonClient({
    baseUrl: 'https://horizon.example/',
    fetchImpl: async (url) => {
      requestedUrl = new URL(url);
      return jsonResponse({
        _embedded: {
          records: [
            { source_amount: '10.0000000', destination_amount: '1.0000000', path: [] },
            {
              source_amount: '10.0000000',
              destination_amount: '1.2000000',
              path: [{ asset_type: 'native' }, { asset_type: 'credit_alphanum4', asset_code: 'EURC' }],
            },
          ],
        },
      });
    },
  });

  const result = await client.strictSendPaths({ source: XLM, destination: USDC, amount: '10' });

  assert.equal(requestedUrl.pathname, '/paths/strict-send');
  assert.equal(requestedUrl.searchParams.get('source_asset_type'), 'native');
  assert.equal(requestedUrl.searchParams.get('destination_assets'), 'USDC:GISSUER');
  assert.equal(requestedUrl.searchParams.get('source_amount'), '10');
  assert.equal(result.destinationAmount, '1.2000000');
  assert.deepEqual(result.path, ['XLM', 'EURC']);
});

test('returns null when Horizon finds no path', async () => {
  const client = createHorizonClient({
    baseUrl: 'https://horizon.example',
    fetchImpl: async () => jsonResponse({ _embedded: { records: [] } }),
  });
  const result = await client.strictSendPaths({ source: XLM, destination: USDC, amount: '1' });
  assert.equal(result, null);
});

test('throws HorizonError on non-2xx and on network failure', async () => {
  const failing = createHorizonClient({
    baseUrl: 'https://horizon.example',
    fetchImpl: async () => jsonResponse({}, 500),
  });
  await assert.rejects(
    failing.strictSendPaths({ source: XLM, destination: USDC, amount: '1' }),
    HorizonError,
  );

  const offline = createHorizonClient({
    baseUrl: 'https://horizon.example',
    fetchImpl: async () => {
      throw new Error('boom');
    },
  });
  await assert.rejects(
    offline.strictSendPaths({ source: XLM, destination: USDC, amount: '1' }),
    HorizonError,
  );
});
