export class HorizonError extends Error {
  constructor(message, status) {
    super(message);
    this.name = 'HorizonError';
    this.status = status;
  }
}

function assetType(asset) {
  if (!asset.issuer) return 'native';
  return asset.code.length <= 4 ? 'credit_alphanum4' : 'credit_alphanum12';
}

function destinationAssetParam(asset) {
  return asset.issuer ? `${asset.code}:${asset.issuer}` : 'native';
}

function pathNodeCode(node) {
  return node.asset_type === 'native' ? 'XLM' : node.asset_code;
}

/**
 * Minimal Horizon client for the strict-send path finding endpoint.
 * `fetchImpl` is injectable so tests never touch the network.
 */
export function createHorizonClient({
  baseUrl,
  fetchImpl = fetch,
  timeoutMs = 8000,
}) {
  async function strictSendPaths({ source, destination, amount }) {
    const params = new URLSearchParams({
      source_asset_type: assetType(source),
      source_amount: amount,
      destination_assets: destinationAssetParam(destination),
    });
    if (source.issuer) {
      params.set('source_asset_code', source.code);
      params.set('source_asset_issuer', source.issuer);
    }

    const url = `${baseUrl.replace(/\/$/, '')}/paths/strict-send?${params}`;
    let response;
    try {
      response = await fetchImpl(url, {
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(timeoutMs),
      });
    } catch (error) {
      throw new HorizonError(`Horizon request failed: ${error.message}`, 502);
    }

    if (!response.ok) {
      throw new HorizonError(
        `Horizon responded with status ${response.status}`,
        502,
      );
    }

    const body = await response.json();
    const records = body?._embedded?.records ?? [];
    if (records.length === 0) return null;

    // Horizon does not guarantee ordering, so pick the largest payout.
    const best = records.reduce((a, b) =>
      Number(b.destination_amount) > Number(a.destination_amount) ? b : a,
    );

    return {
      sourceAmount: best.source_amount,
      destinationAmount: best.destination_amount,
      path: (best.path ?? []).map(pathNodeCode),
    };
  }

  return { strictSendPaths };
}
