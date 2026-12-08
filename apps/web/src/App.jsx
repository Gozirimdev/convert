import QuoteCard from './QuoteCard.jsx';

const STEPS = [
  {
    title: 'Pick a pair',
    body: 'Choose the asset you hold and the asset you want, then enter an amount.',
  },
  {
    title: 'We search the DEX',
    body: 'Convert asks the Stellar network for the best path across its order books and liquidity pools.',
  },
  {
    title: 'See the full picture',
    body: 'You get the payout, the rate, and the exact route before anything is signed.',
  },
];

const FAQ = [
  {
    q: 'Does Convert hold my money?',
    a: 'No. Convert holds no funds and no keys. Today it only shows quotes, and nothing moves.',
  },
  {
    q: 'Is this real money?',
    a: 'No. The app runs on Stellar testnet, so assets have no real value and prices can look odd because testnet markets are thin.',
  },
  {
    q: 'Where do the prices come from?',
    a: 'From Stellar Horizon path finding, which looks at open offers on the Stellar decentralized exchange.',
  },
  {
    q: 'What is coming next?',
    a: 'Connecting a Stellar wallet, signing a conversion yourself, slippage settings, and more assets. See the open issues.',
  },
];

export default function App() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">
          Convert
        </a>
        <nav aria-label="Primary">
          <a href="#how">How it works</a>
          <a href="#faq">FAQ</a>
          <span className="badge">Testnet</span>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Built on Stellar</p>
            <h1>Know exactly what you get before you convert.</h1>
            <p className="lead">
              Live quotes between Stellar assets, with the rate and the route
              shown up front. Open source and non-custodial by design.
            </p>
          </div>
          <QuoteCard />
        </section>

        <section id="how" className="section">
          <h2>How it works</h2>
          <ol className="steps">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="step-number">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="faq" className="section">
          <h2>Questions</h2>
          <div className="faq">
            {FAQ.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>Convert is open source under the MIT license. Testnet only.</p>
        <p>Quotes are estimates and can change before any transaction.</p>
      </footer>
    </>
  );
}
