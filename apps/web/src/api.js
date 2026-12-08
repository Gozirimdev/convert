const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001'
).replace(/\/$/, '');

async function request(path) {
  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`);
  } catch {
    throw new Error('Could not reach the Convert API.');
  }
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(body.message || 'Request failed.');
  }
  return body;
}

export function fetchAssets() {
  return request('/assets');
}

export function fetchQuote({ from, to, amount }) {
  const params = new URLSearchParams({ from, to, amount });
  return request(`/quote?${params}`);
}
