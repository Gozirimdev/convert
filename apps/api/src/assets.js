const DEFAULT_USDC_ISSUER =
  'GBBD47IF6LWK7P7MDEVSCWR7DPUWV3NY3DTQEVFL4NAT4AQH3ZLLFLA5';

export function loadAssets(env = process.env) {
  return [
    { code: 'XLM', issuer: null, name: 'Stellar Lumens' },
    {
      code: 'USDC',
      issuer: env.USDC_ISSUER || DEFAULT_USDC_ISSUER,
      name: 'USD Coin',
    },
  ];
}

export function findAsset(assets, code) {
  return assets.find((asset) => asset.code === code) || null;
}
