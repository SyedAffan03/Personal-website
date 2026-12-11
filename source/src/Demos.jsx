import { useState } from 'react';
import { search } from './bm25.js';
import { quote } from './quote.js';
import { experience, projects } from './data.js';

const passages = [
  ...experience.flatMap((e) => e.points.map((p) => `${e.org}: ${p}`)),
  ...projects.map((p) => `${p.name} (${p.stack.join(', ')}): ${p.text}`),
];

export function SearchDemo() {
  const [q, setQ] = useState('PostgreSQL records');
  const results = search(passages, q);
  return (
    <div className="demo">
      <label>Search my experience
        <input value={q} onChange={(e) => setQ(e.target.value)} />
      </label>
      <div aria-live="polite">
        {results.map((r) => <p key={r.text}><b>{r.score.toFixed(2)}</b> {r.text}</p>)}
        {!results.length && <p>No match. Try “Odoo”, “JWT” or “Arduino”.</p>}
      </div>
    </div>
  );
}

export function QuoteDemo() {
  const [v, setV] = useState({ hours: 20, rate: 15, discountPct: 10, taxPct: 0 });
  const names = { hours: 'Hours', rate: 'Rate (USD)', discountPct: 'Discount %', taxPct: 'Tax %' };
  return (
    <div className="demo">
      <div className="fields">
        {Object.keys(names).map((k) => (
          <label key={k}>{names[k]}
            <input type="number" min="0" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
          </label>
        ))}
      </div>
      <p className="total" aria-live="polite">Total: ${quote(v).total.toFixed(2)}</p>
    </div>
  );
}
