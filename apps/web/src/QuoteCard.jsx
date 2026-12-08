import { useEffect, useState } from 'react';
import { fetchAssets, fetchQuote } from './api.js';

export default function QuoteCard() {
  const [assets, setAssets] = useState([]);
  const [from, setFrom] = useState('XLM');
  const [to, setTo] = useState('USDC');
  const [amount, setAmount] = useState('');
  const [quote, setQuote] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAssets()
      .then((data) => setAssets(data.assets))
      .catch((err) => setError(err.message));
  }, []);

  function swap() {
    setFrom(to);
    setTo(from);
    setQuote(null);
  }

  async function onSubmit(event) {
    event.preventDefault();
    setError('');
    setQuote(null);
    setLoading(true);
    try {
      setQuote(await fetchQuote({ from, to, amount }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card" aria-labelledby="quote-title">
      <h2 id="quote-title">Get a quote</h2>

      <form onSubmit={onSubmit}>
        <label>
          You send
          <div className="row">
            <input
              inputMode="decimal"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value.trim())}
              required
            />
            <select
              aria-label="Asset to send"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            >
              {assets.map((a) => (
                <option key={a.code} value={a.code}>
                  {a.code}
                </option>
              ))}
            </select>
          </div>
        </label>

        <button type="button" className="swap" onClick={swap}>
          Swap assets
        </button>

        <label>
          You receive
          <select value={to} onChange={(e) => setTo(e.target.value)}>
            {assets.map((a) => (
              <option key={a.code} value={a.code}>
                {a.code}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" disabled={loading || !amount}>
          {loading ? 'Getting quote...' : 'Get quote'}
        </button>
      </form>

      <div aria-live="polite">
        {error && (
          <p role="alert" className="error">
            {error}
          </p>
        )}
        {quote && (
          <dl className="quote">
            <dt>You receive</dt>
            <dd>
              {quote.destinationAmount} {quote.to}
            </dd>
            <dt>Rate</dt>
            <dd>
              1 {quote.from} = {quote.rate} {quote.to}
            </dd>
            <dt>Route</dt>
            <dd>{[quote.from, ...quote.path, quote.to].join(' \u2192 ')}</dd>
          </dl>
        )}
      </div>
    </section>
  );
}
