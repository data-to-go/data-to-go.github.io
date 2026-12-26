import React from 'react';

// Invented sample rows.
const ROWS = [
  { id: '4711', email: 'ada@example.com', cipher: '01 01 18 4a 68 26…', amount: '10.50' },
  { id: '4712', email: 'bob@example.com', cipher: '01 01 39 bb 6f c5…', amount: '20.00' },
];

const View: React.FC<{ title: string; hasKey: boolean }> = ({ title, hasKey }) => (
  <div className="ks-view">
    <h3>{title}</h3>
    <table>
      <thead>
        <tr><th scope="col">customer</th><th scope="col">email</th><th scope="col">amount</th></tr>
      </thead>
      <tbody>
        {ROWS.map(r => (
          <tr key={r.id}>
            <td>{r.id}</td>
            <td className={hasKey ? undefined : 'ks-cipher'}>{hasKey ? r.email : r.cipher}</td>
            <td>{r.amount}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const KeyShred: React.FC = () => (
  <section id="keyshred" className="section keyshred">
    <div className="section-inner ks-inner">
      <div className="why-text">
        <div className="section-label">Our Own Product</div>
        <h2>Use AI on your data.<br />Keep client details private.</h2>
        <p>
          KeyShred is our free, open-source tool for working with sensitive data. It encrypts
          personal fields with a separate key for each person. An AI agent without the keys can
          still analyse amounts, dates and regions, but sees only encrypted text where
          names, emails and other protected fields would be.
        </p>
        <p>
          So your clients' protected details are not handed to third-party AI platforms. And when
          someone asks to be erased, you destroy their key and every protected copy becomes unreadable.
        </p>
        <p className="ks-install"><span>$</span> pip install keyshred</p>
        <p>Early release: test it with us before using it on production data.</p>
        <div className="ks-links">
          <a href="https://keyshred.io" className="btn-primary">Visit keyshred.io</a>
          <a href="https://github.com/keyshred-io" className="btn-ghost">View on GitHub</a>
        </div>
      </div>
      <div className="ks-views">
        <View title="Your team, with the key" hasKey />
        <View title="AI agent, without the key" hasKey={false} />
        <p className="ks-caption">The same file, read twice. Sample data.</p>
      </div>
    </div>
  </section>
);

export default KeyShred;
