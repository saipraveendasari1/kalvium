import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, ChevronRight, Layers, Percent, Clock, Users } from 'lucide-react';
import InterestGrowthSVG from './InterestGrowthSVG';

export default function InterestLecturePage({ onOpenSolver }) {
  const [activeSection, setActiveSection] = useState('si');
  const [compMode, setCompMode] = useState('annual'); // 'annual' | 'half' | 'quarter'

  const sections = [
    { id: 'si', label: '1. Simple Interest (SI)' },
    { id: 'ci', label: '2. Compound Interest (CI)' },
    { id: 'freq', label: '3. Half-Yearly & Quarterly' },
    { id: 'diff', label: '4. SI vs CI Difference Tricks' },
    { id: 'pop', label: '5. Population & Present Worth' }
  ];

  return (
    <div>
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{
          background: 'linear-gradient(135deg, rgba(245, 158, 11, 0.14), rgba(16, 185, 129, 0.12))',
          borderColor: 'rgba(245, 158, 11, 0.32)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="badge badge-amber" style={{ marginBottom: '8px' }}>
              SI = PTR/100 • CI = P(1 + R/100)ⁿ − P
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '6px' }}>
              Simple &amp; Compound Interest: Visual Theory
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '750px' }}>
              Compare linear vs exponential growth visually, master half-yearly/quarterly compounding, and memorize the 2-year &amp; 3-year SI–CI difference formulas.
            </p>
          </div>

          <button className="btn-primary" onClick={onOpenSolver}>
            <span>Open SI vs CI Calculator</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>

      {/* Main Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', alignItems: 'start' }}>
        {/* Sidebar */}
        <div className="glass-card" style={{ padding: '16px', maxWidth: '320px', width: '100%' }}>
          <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text-muted)', fontWeight: 800, marginBottom: '12px', paddingLeft: '8px' }}>
            Lesson Modules
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {sections.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSection(s.id)}
                style={{
                  background: activeSection === s.id ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'transparent',
                  color: activeSection === s.id ? '#ffffff' : 'var(--text-muted)',
                  border: 'none',
                  textAlign: 'left',
                  padding: '10px 14px',
                  borderRadius: 'var(--cal-radius-md)',
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}
              >
                <span>{s.label}</span>
                {activeSection === s.id && <ChevronRight size={16} />}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ gridColumn: 'span 2', minWidth: 0 }}>
          <AnimatePresence mode="wait">
            {/* 1. SIMPLE INTEREST */}
            {activeSection === 'si' && (
              <motion.div key="si" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-indigo">Linear Growth</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>1. Simple Interest (SI)</h3>
                  <p className="card-subtitle">
                    Interest is calculated uniformly on the <strong>original Principal (P)</strong> every year.
                  </p>
                </div>

                <div className="mono" style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.92rem', lineHeight: 1.9, marginBottom: '16px' }}>
                  <div><strong>SI</strong> = (P × T × R) / 100</div>
                  <div><strong>Total Amount (A)</strong> = P + SI = P(1 + RT/100)</div>
                  <div style={{ color: '#38bdf8', marginTop: '6px' }}>
                    <strong>Shortcut (Times):</strong> If sum becomes <em>n</em> times in T years → Interest = (n − 1)P.
                  </div>
                </div>

                <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.86rem', color: 'var(--text-muted)' }}>
                  <strong>Example (Q2):</strong> Doubles (2×) in 7 years → +1P in 7 yrs. To become 4× (+3P), it takes <strong>3 × 7 = 21 years</strong>!
                </div>
              </motion.div>
            )}

            {/* 2. COMPOUND INTEREST */}
            {activeSection === 'ci' && (
              <motion.div key="ci" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-amber">Interest on Interest</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>2. Compound Interest (CI) Cascade</h3>
                  <p className="card-subtitle">
                    Each year&apos;s Amount becomes the Principal for the next year (e.g., ₹100 at 10% p.a.).
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px', marginBottom: '20px' }}>
                  {[
                    { yr: 'Year 1', p: '₹100', i: '+₹10', a: '₹110' },
                    { yr: 'Year 2', p: '₹110', i: '+₹11', a: '₹121' },
                    { yr: 'Year 3', p: '₹121', i: '+₹12.1', a: '₹133.1' }
                  ].map((step) => (
                    <div key={step.yr} style={{ background: 'var(--surface-2)', padding: '12px', borderRadius: 'var(--cal-radius-md)', textAlign: 'center', border: '1px solid var(--border-color)' }}>
                      <div style={{ fontWeight: 800, color: 'var(--accent-amber)', fontSize: '0.85rem' }}>{step.yr}</div>
                      <div className="mono" style={{ fontSize: '0.82rem', marginTop: '4px' }}>P = {step.p}</div>
                      <div className="mono" style={{ fontSize: '0.82rem', color: '#10b981' }}>I = {step.i}</div>
                      <div className="mono" style={{ fontSize: '0.9rem', fontWeight: 800, marginTop: '2px' }}>A = {step.a}</div>
                    </div>
                  ))}
                </div>

                <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-lg)' }}>
                  <InterestGrowthSVG principal={1000} rate={10} years={5} />
                </div>
              </motion.div>
            )}

            {/* 3. COMPOUNDING FREQUENCY */}
            {activeSection === 'freq' && (
              <motion.div key="freq" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-green">Rate &amp; Time Scaling</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>3. Annual, Half-Yearly &amp; Quarterly Compounding</h3>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  {[
                    { id: 'annual', label: 'Annually' },
                    { id: 'half', label: 'Half-Yearly' },
                    { id: 'quarter', label: 'Quarterly' }
                  ].map((m) => (
                    <button key={m.id} className={compMode === m.id ? 'btn-primary' : 'btn-secondary'} onClick={() => setCompMode(m.id)} style={{ padding: '7px 14px', fontSize: '0.84rem' }}>
                      {m.label}
                    </button>
                  ))}
                </div>

                <div className="mono" style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.92rem', lineHeight: 1.8 }}>
                  {compMode === 'annual' && (
                    <>
                      <div>Rate = R% • Periods = n</div>
                      <div style={{ color: '#10b981', fontWeight: 800 }}>Amount = P × (1 + R / 100)ⁿ</div>
                    </>
                  )}
                  {compMode === 'half' && (
                    <>
                      <div>Rate = (R/2)% • Periods = 2n</div>
                      <div style={{ color: '#38bdf8', fontWeight: 800 }}>Amount = P × (1 + (R/2) / 100)²ⁿ</div>
                    </>
                  )}
                  {compMode === 'quarter' && (
                    <>
                      <div>Rate = (R/4)% • Periods = 4n</div>
                      <div style={{ color: '#f59e0b', fontWeight: 800 }}>Amount = P × (1 + (R/4) / 100)⁴ⁿ</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                        Example (Q24): 20% p.a. for 9 months quarterly → R = 5%, periods = 3 → 16000 × (1.05)³ = ₹18,522.
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            )}

            {/* 4. SI VS CI DIFFERENCE */}
            {activeSection === 'diff' && (
              <motion.div key="diff" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-indigo">Direct Formulas</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>4. Difference Between CI &amp; SI Shortcuts</h3>
                </div>

                <div className="mono" style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.88rem' }}>
                  <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid #38bdf8' }}>
                    <strong>For 2 Years:</strong> CI − SI = P × (R / 100)²
                  </div>
                  <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid #f59e0b' }}>
                    <strong>For 3 Years:</strong> CI − SI = P × [ (R / 100)³ + 3(R / 100)² ]
                  </div>
                  <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid #10b981' }}>
                    <strong>Doubling in CI:</strong> If sum becomes 2× in T years → becomes 2ᵏ times in (k × T) years! (e.g. 8× = 2³ in 3T yrs).
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5. POPULATION */}
            {activeSection === 'pop' && (
              <motion.div key="pop" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-amber">Applications</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>5. Population Growth &amp; Present Worth</h3>
                </div>

                <div className="mono" style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.88rem' }}>
                  <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)' }}>
                    <strong>Population after n years:</strong> P × (1 + R/100)ⁿ
                  </div>
                  <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)' }}>
                    <strong>Population n years ago:</strong> P / (1 + R/100)ⁿ
                  </div>
                  <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)' }}>
                    <strong>Present Worth of ₹A due in n years:</strong> A / (1 + R/100)ⁿ
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
