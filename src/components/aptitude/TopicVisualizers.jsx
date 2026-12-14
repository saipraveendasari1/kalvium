import React, { useState } from 'react';
import { motion } from 'framer-motion';

export function OddManOutVisualizer() {
  const [items, setItems] = useState(['343', '121', '1331', '2197']);

  const analyze = (val) => {
    const s = val.trim();
    const num = Number(s);
    if (!Number.isNaN(num) && s !== '') {
      const isSq = Number.isInteger(Math.sqrt(num));
      const isCb = Number.isInteger(Math.cbrt(num));
      let isPrime = num > 1 && Number.isInteger(num);
      for (let i = 2; i * i <= num; i++) if (num % i === 0) isPrime = false;
      return [
        isPrime ? 'Prime' : 'Composite',
        isSq ? `Square (${Math.sqrt(num)}²)` : null,
        isCb ? `Cube (${Math.cbrt(num)}³)` : null
      ].filter(Boolean).join(' • ') || 'Number';
    }
    const upper = s.toUpperCase().replace(/[^A-Z]/g, '');
    if (upper) {
      const vals = upper.split('').map((c) => `${c}=${c.charCodeAt(0) - 64}`);
      return vals.join(', ');
    }
    return 'Text';
  };

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-indigo">Pattern Analyzer</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Interactive Odd-One-Out Inspector</h3>
        <p className="card-subtitle">Type any 4 numbers or letter codes to inspect primes, squares, cubes, and A=1..Z=26 place values.</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
        <button className="btn-secondary" onClick={() => setItems(['343', '121', '1331', '2197'])} style={{ padding: '6px 12px', fontSize: '0.82rem' }}>Cubes vs Square</button>
        <button className="btn-secondary" onClick={() => setItems(['41', '43', '45', '47'])} style={{ padding: '6px 12px', fontSize: '0.82rem' }}>Primes vs Composite</button>
        <button className="btn-secondary" onClick={() => setItems(['PKP', 'RER', 'TGT', 'XCX'])} style={{ padding: '6px 12px', fontSize: '0.82rem' }}>Opposite Pairs (27)</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px' }}>
        {items.map((val, i) => (
          <div key={i} style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', border: '1px solid var(--border-color)' }}>
            <input
              value={val}
              onChange={(e) => {
                const next = [...items];
                next[i] = e.target.value;
                setItems(next);
              }}
              style={{ width: '100%', background: 'var(--surface-1)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px', fontWeight: 800, textAlign: 'center', fontSize: '1rem' }}
            />
            <div className="mono" style={{ fontSize: '0.78rem', color: '#38bdf8', marginTop: '8px', textAlign: 'center' }}>
              {analyze(val)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ProfitLossVisualizer() {
  const [cp, setCp] = useState(1200);
  const [markup, setMarkup] = useState(50);
  const [discount, setDiscount] = useState(20);

  const mp = cp * (1 + markup / 100);
  const sp = mp * (1 - discount / 100);
  const profit = sp - cp;
  const profitPct = (profit / cp) * 100;

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-green">CP → MP → SP Simulator</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Interactive Markup, Discount &amp; Profit Visualizer</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', alignItems: 'center' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
            <span>Cost Price (CP)</span><span className="mono">₹{cp}</span>
          </label>
          <input type="range" min="200" max="5000" step="100" value={cp} onChange={(e) => setCp(Number(e.target.value))} style={{ width: '100%' }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '12px' }}>
            <span>Markup % above CP</span><span className="mono">+{markup}%</span>
          </label>
          <input type="range" min="0" max="100" step="5" value={markup} onChange={(e) => setMarkup(Number(e.target.value))} style={{ width: '100%' }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '12px' }}>
            <span>Discount % on MP</span><span className="mono">−{discount}%</span>
          </label>
          <input type="range" min="0" max="70" step="5" value={discount} onChange={(e) => setDiscount(Number(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div className="mono" style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-md)', lineHeight: 1.9, fontSize: '0.88rem' }}>
          <div>Cost Price (CP): <strong>₹{cp.toFixed(0)}</strong></div>
          <div style={{ color: '#818cf8' }}>Marked Price (MP): <strong>₹{mp.toFixed(0)}</strong></div>
          <div style={{ color: '#38bdf8' }}>Selling Price (SP): <strong>₹{sp.toFixed(0)}</strong></div>
          <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px dashed var(--border-color)', fontSize: '1.05rem', fontWeight: 800, color: profit >= 0 ? 'var(--accent-green-bright)' : 'var(--accent-red)' }}>
            {profit >= 0 ? `PROFIT: ₹${profit.toFixed(0)} (+${profitPct.toFixed(1)}%)` : `LOSS: ₹${Math.abs(profit).toFixed(0)} (${profitPct.toFixed(1)}%)`}
          </div>
        </div>
      </div>
    </div>
  );
}

export function EquationsAgesVisualizer() {
  const [fatherNow, setFatherNow] = useState(30);
  const [sonNow, setSonNow] = useState(5);
  const [shift, setShift] = useState(0);

  const fShift = fatherNow + shift;
  const sShift = sonNow + shift;
  const ratio = sShift > 0 ? (fShift / sShift).toFixed(2) : '∞';

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-indigo">Age Timeline &amp; Constant Difference</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Interactive Age Difference &amp; Ratio Timeline</h3>
        <p className="card-subtitle">Notice how the <strong>age difference</strong> never changes as you slide between Past and Future!</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', alignItems: 'center' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
            <span>Father Present Age</span><span className="mono">{fatherNow} yrs</span>
          </label>
          <input type="range" min="20" max="70" value={fatherNow} onChange={(e) => setFatherNow(Number(e.target.value))} style={{ width: '100%' }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '10px' }}>
            <span>Son Present Age</span><span className="mono">{sonNow} yrs</span>
          </label>
          <input type="range" min="1" max="35" value={sonNow} onChange={(e) => setSonNow(Number(e.target.value))} style={{ width: '100%' }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '10px' }}>
            <span>Time Shift (Past / Future)</span><span className="mono">{shift >= 0 ? `+${shift}` : shift} yrs</span>
          </label>
          <input type="range" min="-15" max="30" value={shift} onChange={(e) => setShift(Number(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div className="mono" style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-md)', lineHeight: 1.8, fontSize: '0.88rem' }}>
          <div>Father: <strong>{fShift} yrs</strong> • Son: <strong>{sShift} yrs</strong></div>
          <div style={{ color: '#10b981', fontWeight: 800 }}>Age Difference = {fatherNow - sonNow} yrs (Always Constant!)</div>
          <div style={{ color: '#38bdf8' }}>Age Ratio = {ratio}×</div>
        </div>
      </div>
    </div>
  );
}

export function RatioProportionVisualizer() {
  const [a, setA] = useState(2);
  const [b1, setB1] = useState(3);
  const [b2, setB2] = useState(4);
  const [c, setC] = useState(5);

  const combA = a * b2;
  const combB = b1 * b2;
  const combC = b1 * c;
  const meanProp = Math.sqrt(a * c).toFixed(2);

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-indigo">a : b &amp; b : c → a : b : c</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Interactive Ratio Combiner &amp; Proportional</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', alignItems: 'center' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>a: <input type="number" min="1" max="50" value={a} onChange={(e) => setA(Math.max(1, Number(e.target.value)))} style={{ width: '60px', marginLeft: '6px' }} /></label>
          <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>b₁: <input type="number" min="1" max="50" value={b1} onChange={(e) => setB1(Math.max(1, Number(e.target.value)))} style={{ width: '60px', marginLeft: '6px' }} /></label>
          <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>b₂: <input type="number" min="1" max="50" value={b2} onChange={(e) => setB2(Math.max(1, Number(e.target.value)))} style={{ width: '60px', marginLeft: '6px' }} /></label>
          <label style={{ fontSize: '0.82rem', fontWeight: 700 }}>c: <input type="number" min="1" max="50" value={c} onChange={(e) => setC(Math.max(1, Number(e.target.value)))} style={{ width: '60px', marginLeft: '6px' }} /></label>
        </div>

        <div className="mono" style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.88rem', lineHeight: 1.8 }}>
          <div>a : b = {a} : {b1} • b : c = {b2} : {c}</div>
          <div style={{ color: '#10b981', fontWeight: 800, fontSize: '1.05rem' }}>Combined a : b : c = {combA} : {combB} : {combC}</div>
          <div style={{ color: '#38bdf8' }}>Mean Proportional √(a×c) = {meanProp}</div>
        </div>
      </div>
    </div>
  );
}

export function PercentagesVisualizer() {
  const [p1, setP1] = useState(-25);
  const [p2, setP2] = useState(20);
  const net = p1 + p2 + (p1 * p2) / 100;

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-indigo">a + b + (ab)/100</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Successive Percentage Change Visualizer</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', alignItems: 'center' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
            <span>First Change (a%)</span><span className="mono">{p1 > 0 ? `+${p1}%` : `${p1}%`}</span>
          </label>
          <input type="range" min="-50" max="50" step="5" value={p1} onChange={(e) => setP1(Number(e.target.value))} style={{ width: '100%' }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '12px' }}>
            <span>Second Change (b%)</span><span className="mono">{p2 > 0 ? `+${p2}%` : `${p2}%`}</span>
          </label>
          <input type="range" min="-50" max="50" step="5" value={p2} onChange={(e) => setP2(Number(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div className="mono" style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.88rem', lineHeight: 1.8 }}>
          <div>Net = {p1} + ({p2}) + ({p1}×{p2})/100</div>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: net >= 0 ? '#10b981' : '#f43f5e' }}>
            Net Change = {net > 0 ? `+${net.toFixed(2)}% (Increase)` : `${net.toFixed(2)}% (Decrease)`}
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Starting from 100 → Final = {(100 + net).toFixed(2)}</div>
        </div>
      </div>
    </div>
  );
}

export function CodingDecodingVisualizer() {
  const [word, setWord] = useState('LIBERAL');
  const [shift, setShift] = useState(1);

  const clean = word.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 12) || 'APTITUDE';
  const letters = clean.split('');

  const shiftLetter = (ch, k) => {
    const code = ch.charCodeAt(0) - 65;
    return String.fromCharCode(((code + k + 26) % 26) + 65);
  };
  const oppLetter = (ch) => String.fromCharCode(90 - (ch.charCodeAt(0) - 65));

  const placeSum = letters.reduce((s, c) => s + (c.charCodeAt(0) - 64), 0);

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-amber">Live Cipher &amp; Place-Value Lab</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Word Encoder, Opposite Pairs (27) &amp; Shift Decoder</h3>
      </div>

      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '16px' }}>
        <input
          value={word}
          onChange={(e) => setWord(e.target.value)}
          placeholder="Type word..."
          style={{ background: 'var(--surface-2)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px 14px', fontWeight: 800, fontSize: '1rem' }}
        />
        <label style={{ fontSize: '0.85rem', fontWeight: 700 }}>
          Shift ({shift >= 0 ? `+${shift}` : shift}):
          <input type="range" min="-5" max="5" value={shift} onChange={(e) => setShift(Number(e.target.value))} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
        </label>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
        {letters.map((c, idx) => (
          <motion.div
            key={idx}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            style={{ background: 'var(--surface-2)', padding: '10px 12px', borderRadius: '10px', textAlign: 'center', border: '1px solid var(--border-color)', minWidth: '58px' }}
          >
            <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>{c}</div>
            <div className="mono" style={{ fontSize: '0.75rem', color: '#38bdf8' }}>#{c.charCodeAt(0) - 64}</div>
            <div className="mono" style={{ fontSize: '0.75rem', color: '#f59e0b' }}>Opp:{oppLetter(c)}</div>
          </motion.div>
        ))}
      </div>

      <div className="mono" style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.85rem', lineHeight: 1.8 }}>
        <div>Shifted ({shift >= 0 ? `+${shift}` : shift}): <strong style={{ color: '#10b981' }}>{letters.map((c) => shiftLetter(c, shift)).join('')}</strong></div>
        <div>Opposite Pairs (Sum=27): <strong style={{ color: '#f59e0b' }}>{letters.map(oppLetter).join('')}</strong></div>
        <div>Place-Value Sum (A=1..Z=26): <strong style={{ color: '#38bdf8' }}>{placeSum}</strong></div>
      </div>
    </div>
  );
}
