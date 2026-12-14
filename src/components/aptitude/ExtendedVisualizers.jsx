import React, { useState } from 'react';
import { motion } from 'framer-motion';

/* 1. NUMBERS & DIVISIBILITY */
export function NumbersVisualizer() {
  const [num, setNum] = useState(2520);
  const [base, setBase] = useState(7);
  const [exp, setExp] = useState(23);

  const checks = [
    { d: 2, ok: num % 2 === 0, rule: 'Last digit even' },
    { d: 3, ok: num % 3 === 0, rule: 'Digit sum ÷ 3' },
    { d: 4, ok: num % 4 === 0, rule: 'Last 2 digits ÷ 4' },
    { d: 5, ok: num % 5 === 0, rule: 'Ends in 0 or 5' },
    { d: 6, ok: num % 6 === 0, rule: 'Divisible by 2 & 3' },
    { d: 8, ok: num % 8 === 0, rule: 'Last 3 digits ÷ 8' },
    { d: 9, ok: num % 9 === 0, rule: 'Digit sum ÷ 9' },
    { d: 11, ok: num % 11 === 0, rule: 'Alt digit diff ÷ 11' }
  ];

  // Units digit of base^exp
  const lastD = ((base % 10) + 10) % 10;
  const rem = exp % 4 === 0 ? 4 : exp % 4;
  const unitDigit = Math.pow(lastD, rem) % 10;

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-indigo">Interactive Number Lab</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Divisibility Checker &amp; Units Digit Power Cycle</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ fontWeight: 700, fontSize: '0.88rem' }}>
            Test Number:
            <input type="number" value={num} onChange={(e) => setNum(Number(e.target.value) || 0)} style={{ marginLeft: '10px', width: '110px', padding: '6px 10px', borderRadius: '8px', border: '1px solid var(--border-color)', background: 'var(--surface-1)', color: 'var(--text-main)', fontWeight: 800 }} />
          </label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginTop: '14px' }}>
            {checks.map((c) => (
              <motion.div
                key={c.d}
                animate={{ scale: c.ok ? 1.03 : 1 }}
                style={{
                  padding: '8px',
                  borderRadius: '8px',
                  textAlign: 'center',
                  background: c.ok ? 'rgba(16, 185, 129, 0.16)' : 'var(--surface-1)',
                  border: `1px solid ${c.ok ? '#10b981' : 'var(--border-color)'}`
                }}
              >
                <div style={{ fontWeight: 800, color: c.ok ? '#10b981' : 'var(--text-dim)' }}>÷ {c.d}</div>
                <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{c.ok ? 'YES' : 'NO'}</div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mono" style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', lineHeight: 1.8 }}>
          <div style={{ fontWeight: 800, marginBottom: '8px' }}>Units Digit Finder: {base}^{exp}</div>
          <div style={{ display: 'flex', gap: '10px', marginBottom: '10px', flexWrap: 'wrap' }}>
            <label style={{ fontSize: '0.82rem' }}>Base: <input type="number" value={base} onChange={(e) => setBase(Number(e.target.value) || 0)} style={{ width: '65px', padding: '4px 8px' }} /></label>
            <label style={{ fontSize: '0.82rem' }}>Power: <input type="number" min="1" value={exp} onChange={(e) => setExp(Math.max(1, Number(e.target.value) || 1))} style={{ width: '75px', padding: '4px 8px' }} /></label>
          </div>
          <div>Cycle remainder ({exp} mod 4) = <strong>{rem}</strong></div>
          <div style={{ fontSize: '1.1rem', color: '#38bdf8', fontWeight: 800 }}>Units Digit = {unitDigit}</div>
        </div>
      </div>
    </div>
  );
}

/* 2. TIME & WORK / PIPES */
export function TimeWorkVisualizer() {
  const [daysA, setDaysA] = useState(10);
  const [daysB, setDaysB] = useState(15);
  const [isDrain, setIsDrain] = useState(false);

  const combinedRate = isDrain ? 1 / daysA - 1 / daysB : 1 / daysA + 1 / daysB;
  const combinedDays = combinedRate > 0 ? (1 / combinedRate).toFixed(2) : 'Never fills';
  const fillPct = Math.min(100, Math.max(10, Math.round((1 / (Math.abs(combinedRate) * 10 || 1)) * 100)));

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-green">Animated Work &amp; Tank Lab</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Time &amp; Work / Pipes &amp; Cisterns Simulator</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', alignItems: 'center' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
            <span>A / Inlet Pipe (days or hrs)</span><span className="mono">{daysA}</span>
          </label>
          <input type="range" min="2" max="30" value={daysA} onChange={(e) => setDaysA(Number(e.target.value))} style={{ width: '100%' }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '12px' }}>
            <span>B / {isDrain ? 'Outlet Drain' : 'Second Worker'}</span><span className="mono">{daysB}</span>
          </label>
          <input type="range" min="2" max="30" value={daysB} onChange={(e) => setDaysB(Number(e.target.value))} style={{ width: '100%' }} />

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '12px', fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer' }}>
            <input type="checkbox" checked={isDrain} onChange={(e) => setIsDrain(e.target.checked)} />
            <span>B is an Outlet (Emptying) Pipe</span>
          </label>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-lg)' }}>
          <div style={{ width: '70px', height: '120px', border: '2px solid #38bdf8', borderRadius: '10px', position: 'relative', overflow: 'hidden', background: 'var(--surface-1)', flexShrink: 0 }}>
            <motion.div
              animate={{ height: `${combinedRate > 0 ? 78 : 20}%` }}
              transition={{ duration: 0.6 }}
              style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(180deg, #38bdf8, #0284c7)' }}
            />
          </div>
          <div className="mono" style={{ fontSize: '0.86rem', lineHeight: 1.8 }}>
            <div>A&apos;s 1-unit work = 1/{daysA}</div>
            <div>B&apos;s 1-unit work = {isDrain ? '−' : '+'}1/{daysB}</div>
            <div style={{ color: '#10b981', fontWeight: 800, fontSize: '1.05rem', marginTop: '4px' }}>
              Combined Time = {combinedDays} {typeof combinedDays === 'string' && combinedDays === 'Never fills' ? '' : 'units'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. TIME, SPEED & DISTANCE */
export function SpeedDistanceVisualizer() {
  const [s1, setS1] = useState(60);
  const [s2, setS2] = useState(40);
  const [opposite, setOpposite] = useState(true);

  const relSpeed = opposite ? s1 + s2 : Math.abs(s1 - s2);
  const mps = (relSpeed * 5) / 18;

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-indigo">Animated Track &amp; Relative Speed</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Trains, Boats &amp; Relative Speed Simulator</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', alignItems: 'center' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem' }}>
            <span>Speed 1 (km/h)</span><span className="mono">{s1}</span>
          </label>
          <input type="range" min="10" max="120" step="5" value={s1} onChange={(e) => setS1(Number(e.target.value))} style={{ width: '100%' }} />

          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '12px' }}>
            <span>Speed 2 (km/h)</span><span className="mono">{s2}</span>
          </label>
          <input type="range" min="10" max="120" step="5" value={s2} onChange={(e) => setS2(Number(e.target.value))} style={{ width: '100%' }} />

          <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
            <button className={opposite ? 'btn-primary' : 'btn-secondary'} onClick={() => setOpposite(true)} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Opposite (S₁ + S₂)</button>
            <button className={!opposite ? 'btn-primary' : 'btn-secondary'} onClick={() => setOpposite(false)} style={{ padding: '6px 12px', fontSize: '0.8rem' }}>Same (|S₁ − S₂|)</button>
          </div>
        </div>

        <div style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-lg)' }}>
          <div style={{ position: 'relative', height: '48px', background: 'var(--surface-1)', borderRadius: '8px', overflow: 'hidden', marginBottom: '12px', border: '1px solid var(--border-color)' }}>
            <motion.div
              animate={{ x: [10, 210] }}
              transition={{ duration: Math.max(0.8, 120 / s1), repeat: Infinity, ease: 'linear' }}
              style={{ position: 'absolute', top: '6px', padding: '2px 8px', borderRadius: '6px', background: '#38bdf8', color: '#000', fontSize: '0.72rem', fontWeight: 800 }}
            >
              Train 1 →
            </motion.div>
            <motion.div
              animate={{ x: opposite ? [210, 10] : [10, 210] }}
              transition={{ duration: Math.max(0.8, 120 / s2), repeat: Infinity, ease: 'linear' }}
              style={{ position: 'absolute', bottom: '6px', padding: '2px 8px', borderRadius: '6px', background: '#f59e0b', color: '#000', fontSize: '0.72rem', fontWeight: 800 }}
            >
              {opposite ? '← Train 2' : 'Train 2 →'}
            </motion.div>
          </div>
          <div className="mono" style={{ fontSize: '0.86rem', lineHeight: 1.7 }}>
            <div>Relative Speed = <strong>{relSpeed} km/h</strong></div>
            <div style={{ color: '#10b981', fontWeight: 800 }}>In m/s (× 5/18) = {mps.toFixed(2)} m/s</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 4. AVERAGES & ALLIGATION */
export function AlligationVisualizer() {
  const [cheap, setCheap] = useState(20);
  const [dear, setDear] = useState(50);
  const [mean, setMean] = useState(30);

  const leftRatio = Math.max(0, dear - mean);
  const rightRatio = Math.max(0, mean - cheap);

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-amber">Alligation X-Diagram</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Mixtures &amp; Alligation Cross Visualizer</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', alignItems: 'center' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem' }}><span>Cheaper (C)</span><span className="mono">{cheap}</span></label>
          <input type="range" min="5" max="45" value={cheap} onChange={(e) => setCheap(Number(e.target.value))} style={{ width: '100%' }} />
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem', marginTop: '10px' }}><span>Dearer (D)</span><span className="mono">{dear}</span></label>
          <input type="range" min="35" max="100" value={dear} onChange={(e) => setDear(Number(e.target.value))} style={{ width: '100%' }} />
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem', marginTop: '10px' }}><span>Mean (M)</span><span className="mono">{mean}</span></label>
          <input type="range" min={cheap} max={dear} value={mean} onChange={(e) => setMean(Number(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div className="mono" style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-lg)', textAlign: 'center', lineHeight: 1.9 }}>
          <div style={{ display: 'flex', justifyContent: 'space-around', fontWeight: 800 }}>
            <span style={{ color: '#38bdf8' }}>C = {cheap}</span>
            <span style={{ color: '#f59e0b' }}>D = {dear}</span>
          </div>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, margin: '8px 0', color: 'var(--accent-indigo)' }}>Mean = {mean}</div>
          <div style={{ display: 'flex', justifyContent: 'space-around', fontWeight: 800, color: '#10b981' }}>
            <span>D − M = {leftRatio}</span>
            <span>M − C = {rightRatio}</span>
          </div>
          <div style={{ marginTop: '8px', fontSize: '0.92rem' }}>Mix Ratio = <strong>{leftRatio} : {rightRatio}</strong></div>
        </div>
      </div>
    </div>
  );
}

/* 5. VENN DIAGRAMS & SYLLOGISMS */
export function VennSyllogismVisualizer() {
  const [setA, setSetA] = useState(65);
  const [setB, setSetB] = useState(48);
  const [both, setBoth] = useState(30);

  const union = setA + setB - both;
  const neither = Math.max(0, 100 - union);

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-indigo">Animated 2-Set Venn Diagram</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Venn Diagram &amp; Union Formula: n(A∪B) = n(A) + n(B) − n(A∩B)</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', alignItems: 'center' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem' }}><span>Set A %</span><span className="mono">{setA}%</span></label>
          <input type="range" min="10" max="90" value={setA} onChange={(e) => setSetA(Number(e.target.value))} style={{ width: '100%' }} />
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem', marginTop: '10px' }}><span>Set B %</span><span className="mono">{setB}%</span></label>
          <input type="range" min="10" max="90" value={setB} onChange={(e) => setSetB(Number(e.target.value))} style={{ width: '100%' }} />
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.86rem', marginTop: '10px' }}><span>Both (A ∩ B) %</span><span className="mono">{both}%</span></label>
          <input type="range" min="0" max={Math.min(setA, setB)} value={both} onChange={(e) => setBoth(Number(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-lg)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <svg width="240" height="145" viewBox="0 0 240 145">
            <circle cx="90" cy="72" r="52" fill="rgba(56, 189, 248, 0.28)" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx="150" cy="72" r="52" fill="rgba(245, 158, 11, 0.28)" stroke="#f59e0b" strokeWidth="2.5" />
            <text x="65" y="75" textAnchor="middle" fill="var(--text-main)" fontSize="13" fontWeight="800">{setA - both}%</text>
            <text x="120" y="75" textAnchor="middle" fill="#10b981" fontSize="13" fontWeight="800">{both}%</text>
            <text x="175" y="75" textAnchor="middle" fill="var(--text-main)" fontSize="13" fontWeight="800">{setB - both}%</text>
          </svg>
          <div className="mono" style={{ fontSize: '0.84rem', fontWeight: 700 }}>
            A ∪ B = {union}% • Neither = <span style={{ color: '#f43f5e' }}>{neither}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 6. PROGRESSIONS (AP & GP) */
export function ProgressionsVisualizer() {
  const [a, setA] = useState(2);
  const [step, setStep] = useState(3);
  const [n, setN] = useState(6);
  const [isGP, setIsGP] = useState(false);

  const terms = Array.from({ length: n }, (_, i) => (isGP ? a * Math.pow(step, i) : a + i * step));
  const sum = terms.reduce((s, v) => s + v, 0);

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-green">AP &amp; GP Sequence Animator</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Arithmetic &amp; Geometric Progressions Visualizer</h3>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
        <button className={!isGP ? 'btn-primary' : 'btn-secondary'} onClick={() => setIsGP(false)} style={{ padding: '6px 14px', fontSize: '0.82rem' }}>Arithmetic (AP)</button>
        <button className={isGP ? 'btn-primary' : 'btn-secondary'} onClick={() => setIsGP(true)} style={{ padding: '6px 14px', fontSize: '0.82rem' }}>Geometric (GP)</button>
      </div>

      <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '16px', background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)' }}>
        <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>a: <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} style={{ width: '55px', marginLeft: '6px' }} /></label>
        <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>{isGP ? 'r:' : 'd:'} <input type="number" value={step} onChange={(e) => setStep(Number(e.target.value))} style={{ width: '55px', marginLeft: '6px' }} /></label>
        <label style={{ fontSize: '0.84rem', fontWeight: 700 }}>n: <input type="number" min="1" max="8" value={n} onChange={(e) => setN(Math.min(8, Math.max(1, Number(e.target.value))))} style={{ width: '55px', marginLeft: '6px' }} /></label>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        {terms.map((t, i) => (
          <motion.div key={i} initial={{ scale: 0.85 }} animate={{ scale: 1 }} style={{ background: 'var(--surface-2)', padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border-color)', textAlign: 'center' }}>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-dim)' }}>T{i + 1}</div>
            <div className="mono" style={{ fontWeight: 800, color: '#38bdf8' }}>{t}</div>
          </motion.div>
        ))}
      </div>

      <div className="mono" style={{ fontSize: '0.88rem', fontWeight: 800, color: '#10b981' }}>
        nth Term (T{n}) = {terms[terms.length - 1]} • Sum (S{n}) = {sum}
      </div>
    </div>
  );
}

/* 7. CUBES & DICE */
export function CubesDiceVisualizer() {
  const [n, setN] = useState(4);
  const total = n * n * n;
  const threeFace = 8;
  const twoFace = 12 * Math.max(0, n - 2);
  const oneFace = 6 * Math.pow(Math.max(0, n - 2), 2);
  const zeroFace = Math.pow(Math.max(0, n - 2), 3);

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-amber">Painted Cube Formula Lab</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>n × n × n Painted Cube Cutter ({n}×{n}×{n} = {total} cubes)</h3>
      </div>

      <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', marginBottom: '16px' }}>
        <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}>
          <span>Side Divisions (n)</span><span className="mono">{n}</span>
        </label>
        <input type="range" min="2" max="7" value={n} onChange={(e) => setN(Number(e.target.value))} style={{ width: '100%' }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }}>
        {[
          { label: '3 Faces Painted', val: threeFace, formula: 'Always 8 (Corners)', color: '#f43f5e' },
          { label: '2 Faces Painted', val: twoFace, formula: '12(n − 2) (Edges)', color: '#f59e0b' },
          { label: '1 Face Painted', val: oneFace, formula: '6(n − 2)² (Centers)', color: '#38bdf8' },
          { label: '0 Faces Painted', val: zeroFace, formula: '(n − 2)³ (Inner)', color: '#10b981' }
        ].map((item) => (
          <motion.div key={item.label} animate={{ scale: [0.97, 1] }} style={{ background: 'var(--surface-2)', padding: '12px', borderRadius: '10px', borderTop: `3px solid ${item.color}`, textAlign: 'center' }}>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: item.color }}>{item.val}</div>
            <div style={{ fontSize: '0.78rem', fontWeight: 700 }}>{item.label}</div>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-dim)', marginTop: '4px' }}>{item.formula}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* 8. COUNTING FIGURES */
export function CountingFiguresVisualizer() {
  const [gridN, setGridN] = useState(3);
  const [triParts, setTriParts] = useState(4);

  const squares = Array.from({ length: gridN }, (_, i) => (i + 1) * (i + 1)).reduce((a, b) => a + b, 0);
  const triangles = (triParts * (triParts + 1)) / 2;

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-indigo">Visual Counting Shortcuts</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Counting Squares (Σk²) &amp; Triangles (n(n+1)/2)</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ fontWeight: 700, fontSize: '0.88rem' }}>Square Grid ({gridN}×{gridN}):</label>
          <input type="range" min="1" max="6" value={gridN} onChange={(e) => setGridN(Number(e.target.value))} style={{ width: '100%', marginTop: '6px' }} />
          <div className="mono" style={{ color: '#38bdf8', fontWeight: 800, marginTop: '8px' }}>Total Squares = {squares}</div>
        </div>

        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ fontWeight: 700, fontSize: '0.88rem' }}>Triangle Base Segments ({triParts}):</label>
          <input type="range" min="1" max="8" value={triParts} onChange={(e) => setTriParts(Number(e.target.value))} style={{ width: '100%', marginTop: '6px' }} />
          <div className="mono" style={{ color: '#10b981', fontWeight: 800, marginTop: '8px' }}>Total Triangles = {triangles}</div>
        </div>
      </div>
    </div>
  );
}

/* 9. PERMUTATIONS, COMBINATIONS & PROBABILITY */
export function PnCProbabilityVisualizer() {
  const [n, setN] = useState(6);
  const [r, setR] = useState(2);

  const fact = (k) => (k <= 1 ? 1 : k * fact(k - 1));
  const safeR = Math.min(n, r);
  const nPr = fact(n) / fact(n - safeR);
  const nCr = nPr / fact(safeR);

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-green">nPr &amp; nCr Calculator</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Permutations, Combinations &amp; Probability Lab</h3>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', alignItems: 'center' }}>
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>Total Items (n)</span><span className="mono">{n}</span></label>
          <input type="range" min="1" max="10" value={n} onChange={(e) => setN(Number(e.target.value))} style={{ width: '100%' }} />
          <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginTop: '10px' }}><span>Selected (r)</span><span className="mono">{safeR}</span></label>
          <input type="range" min="0" max={n} value={safeR} onChange={(e) => setR(Number(e.target.value))} style={{ width: '100%' }} />
        </div>

        <div className="mono" style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', lineHeight: 1.8 }}>
          <div>{n}! = <strong>{fact(n).toLocaleString()}</strong></div>
          <div style={{ color: '#38bdf8' }}>Arrangements ({n}P{safeR}) = <strong>{nPr.toLocaleString()}</strong></div>
          <div style={{ color: '#10b981' }}>Selections ({n}C{safeR}) = <strong>{nCr.toLocaleString()}</strong></div>
        </div>
      </div>
    </div>
  );
}

/* 10. TRIGONOMETRY & COORDINATE GEOMETRY */
export function TrigGeometryVisualizer() {
  const [angle, setAngle] = useState(45);
  const [dist, setDist] = useState(50);

  const height = dist * Math.tan((angle * Math.PI) / 180);

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-indigo">Heights &amp; Distances</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Trigonometry Right-Triangle Explorer (tan θ = Height / Distance)</h3>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
        {[30, 45, 60].map((a) => (
          <button key={a} className={angle === a ? 'btn-primary' : 'btn-secondary'} onClick={() => setAngle(a)} style={{ padding: '6px 14px', fontSize: '0.84rem' }}>
            θ = {a}°
          </button>
        ))}
      </div>

      <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', marginBottom: '12px' }}>
        <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700 }}><span>Base Distance (m)</span><span className="mono">{dist} m</span></label>
        <input type="range" min="10" max="200" step="10" value={dist} onChange={(e) => setDist(Number(e.target.value))} style={{ width: '100%' }} />
      </div>

      <div className="mono" style={{ fontSize: '0.92rem', fontWeight: 800, color: '#10b981' }}>
        Tower Height = {dist} × tan({angle}°) = {height.toFixed(2)} m
      </div>
    </div>
  );
}

/* 11. QUADRATIC & LOGARITHMS */
export function QuadraticLogVisualizer() {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-5);
  const [c, setC] = useState(6);

  const disc = b * b - 4 * a * c;
  const r1 = disc >= 0 ? ((-b + Math.sqrt(disc)) / (2 * a)).toFixed(2) : 'Complex';
  const r2 = disc >= 0 ? ((-b - Math.sqrt(disc)) / (2 * a)).toFixed(2) : 'Complex';

  return (
    <div className="glass-card">
      <div className="card-header">
        <span className="badge badge-amber">ax² + bx + c = 0</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>Quadratic Roots &amp; Discriminant (Δ = b² − 4ac)</h3>
      </div>

      <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', marginBottom: '14px' }}>
        <label style={{ fontWeight: 700 }}>a: <input type="number" value={a} onChange={(e) => setA(Number(e.target.value) || 1)} style={{ width: '55px', marginLeft: '6px' }} /></label>
        <label style={{ fontWeight: 700 }}>b: <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} style={{ width: '55px', marginLeft: '6px' }} /></label>
        <label style={{ fontWeight: 700 }}>c: <input type="number" value={c} onChange={(e) => setC(Number(e.target.value))} style={{ width: '55px', marginLeft: '6px' }} /></label>
      </div>

      <div className="mono" style={{ fontSize: '0.88rem', lineHeight: 1.8 }}>
        <div>Discriminant Δ = {disc} ({disc > 0 ? '2 Real Distinct Roots' : disc === 0 ? 'Equal Roots' : 'Imaginary Roots'})</div>
        <div style={{ color: '#10b981', fontWeight: 800 }}>Roots: α = {r1}, β = {r2} • Sum = {(-b / a).toFixed(2)} • Product = {(c / a).toFixed(2)}</div>
      </div>
    </div>
  );
}
