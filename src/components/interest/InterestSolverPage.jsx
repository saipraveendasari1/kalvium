import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator } from 'lucide-react';
import InterestGrowthSVG from './InterestGrowthSVG';

export default function InterestSolverPage() {
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState(4);
  const [freq, setFreq] = useState(1); // 1 = Annual, 2 = Half-yearly, 4 = Quarterly

  const si = (principal * rate * years) / 100;
  const ciAmount = principal * Math.pow(1 + rate / (100 * freq), freq * years);
  const ci = ciAmount - principal;
  const diff = ci - si;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card">
      <div className="card-header">
        <span className="badge badge-amber">Live SI vs CI Calculator</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>
          <Calculator size={20} color="#f59e0b" />
          <span>Interactive Interest Growth &amp; Compounding Solver</span>
        </h3>
        <p className="card-subtitle">
          Adjust Principal, Rate, Time, and Compounding Frequency to compare Simple Interest vs Compound Interest visually.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginBottom: '6px' }}>
              <span>Principal (P)</span>
              <span className="mono" style={{ color: 'var(--accent-indigo)' }}>₹{principal.toLocaleString()}</span>
            </label>
            <input type="range" min="1000" max="100000" step="1000" value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} style={{ width: '100%' }} />

            <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '12px', marginBottom: '6px' }}>
              <span>Rate (R % p.a.)</span>
              <span className="mono" style={{ color: '#38bdf8' }}>{rate}%</span>
            </label>
            <input type="range" min="1" max="25" step="1" value={rate} onChange={(e) => setRate(Number(e.target.value))} style={{ width: '100%' }} />

            <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '12px', marginBottom: '6px' }}>
              <span>Time (Years)</span>
              <span className="mono" style={{ color: '#f59e0b' }}>{years} yrs</span>
            </label>
            <input type="range" min="1" max="8" step="1" value={years} onChange={(e) => setYears(Number(e.target.value))} style={{ width: '100%' }} />

            <div style={{ display: 'flex', gap: '6px', marginTop: '14px', flexWrap: 'wrap' }}>
              {[
                { val: 1, label: 'Annually' },
                { val: 2, label: 'Half-Yearly' },
                { val: 4, label: 'Quarterly' }
              ].map((f) => (
                <button key={f.val} className={freq === f.val ? 'btn-primary' : 'btn-secondary'} onClick={() => setFreq(f.val)} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mono" style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', border: '1px solid var(--border-color)', fontSize: '0.86rem', lineHeight: 1.8 }}>
            <div style={{ color: '#38bdf8' }}>Simple Interest (SI): <strong>₹{si.toFixed(2)}</strong></div>
            <div style={{ color: '#f59e0b' }}>Compound Interest (CI): <strong>₹{ci.toFixed(2)}</strong></div>
            <div style={{ color: '#10b981', fontWeight: 800 }}>CI − SI Difference: ₹{diff.toFixed(2)}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>Final CI Amount: ₹{ciAmount.toFixed(2)}</div>
          </div>
        </div>

        <div style={{ background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
          <InterestGrowthSVG principal={principal} rate={rate} years={years} />
        </div>
      </div>
    </motion.div>
  );
}
