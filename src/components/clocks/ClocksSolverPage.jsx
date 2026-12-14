import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, FlipHorizontal, Compass, Sparkles } from 'lucide-react';
import AnimatedClockSVG from './AnimatedClockSVG';

export default function ClocksSolverPage() {
  const [hours, setHours] = useState(4);
  const [minutes, setMinutes] = useState(20);
  const [showReflex, setShowReflex] = useState(false);

  // Special time finder state
  const [intervalHour, setIntervalHour] = useState(6);
  const [targetType, setTargetType] = useState('coincide'); // 'coincide' | 'opposite' | 'right'

  // Angle calculations
  const rawDiff = Math.abs(30 * hours - 5.5 * minutes);
  const interiorAngle = Math.min(rawDiff, 360 - rawDiff);
  const reflexAngle = 360 - interiorAngle;

  // Mirror calculation (11:60 - H:M)
  const totalMin = (hours % 12) * 60 + minutes;
  const mirrorMinTotal = (12 * 60 - totalMin) % (12 * 60);
  const mirrorH = Math.floor(mirrorMinTotal / 60) || 12;
  const mirrorM = mirrorMinTotal % 60;

  // Special position exact time calculation
  const computeSpecialTimes = (h, type) => {
    const baseSpaces = (h % 12) * 5;
    const toMixed = (num, den = 11) => {
      const whole = Math.floor(num / den);
      const rem = num % den;
      return rem === 0 ? `${whole} min` : `${whole} ${rem}/${den} min`;
    };

    if (type === 'coincide') {
      const spaces = baseSpaces;
      return [{ label: `${h}:${toMixed(spaces * 12)}`, exactMin: (spaces * 12) / 11, formula: `${spaces} × 12/11 = ${spaces * 12}/11` }];
    }
    if (type === 'opposite') {
      const spaces = (baseSpaces + 30) % 60;
      return [{ label: `${h}:${toMixed(spaces * 12)}`, exactMin: (spaces * 12) / 11, formula: `${spaces} × 12/11 = ${spaces * 12}/11` }];
    }
    // right angle (two times unless edge case)
    const s1 = (baseSpaces - 15 + 60) % 60;
    const s2 = (baseSpaces + 15) % 60;
    const results = [];
    if (s1 * 12 < 660) {
      results.push({ label: `${h}:${toMixed(s1 * 12)}`, exactMin: (s1 * 12) / 11, formula: `${s1} × 12/11 = ${s1 * 12}/11` });
    }
    if (s2 * 12 < 660 && s2 !== s1) {
      results.push({ label: `${h}:${toMixed(s2 * 12)}`, exactMin: (s2 * 12) / 11, formula: `${s2} × 12/11 = ${s2 * 12}/11` });
    }
    return results;
  };

  const specialResults = computeSpecialTimes(intervalHour, targetType);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Angle & Mirror Live Solver */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card">
        <div className="card-header">
          <span className="badge badge-indigo">Interactive Angle &amp; Mirror Solver</span>
          <h3 className="card-title" style={{ marginTop: '8px' }}>
            <Calculator size={20} color="#818cf8" />
            <span>Live Clock Angle &amp; Mirror Calculator</span>
          </h3>
          <p className="card-subtitle">
            Slide the hours and minutes or pick a preset from the lesson to watch the clock hands and angle sector animate in real time.
          </p>
        </div>

        {/* Presets */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
          {[
            { h: 4, m: 20, r: false },
            { h: 8, m: 30, r: false },
            { h: 10, m: 25, r: true },
            { h: 6, m: 20, r: false },
            { h: 3, m: 40, r: false },
            { h: 7, m: 15, r: false }
          ].map((p) => (
            <button
              key={`${p.h}:${p.m}`}
              className={hours === p.h && minutes === p.m ? 'btn-primary' : 'btn-secondary'}
              onClick={() => {
                setHours(p.h);
                setMinutes(p.m);
                setShowReflex(p.r);
              }}
              style={{ padding: '6px 12px', fontSize: '0.82rem' }}
            >
              {p.h}:{String(p.m).padStart(2, '0')}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', alignItems: 'center' }}>
          {/* Controls + Formula */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
              <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', marginBottom: '6px' }}>
                <span>Hours (H)</span>
                <span className="mono" style={{ color: 'var(--accent-indigo)' }}>{hours}</span>
              </label>
              <input
                type="range"
                min="1"
                max="12"
                value={hours}
                onChange={(e) => setHours(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#6366f1' }}
              />

              <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', marginTop: '14px', marginBottom: '6px' }}>
                <span>Minutes (M)</span>
                <span className="mono" style={{ color: '#38bdf8' }}>{String(minutes).padStart(2, '0')}</span>
              </label>
              <input
                type="range"
                min="0"
                max="59"
                value={minutes}
                onChange={(e) => setMinutes(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#38bdf8' }}
              />

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '14px', cursor: 'pointer', fontSize: '0.86rem', fontWeight: 600 }}>
                <input
                  type="checkbox"
                  checked={showReflex}
                  onChange={(e) => setShowReflex(e.target.checked)}
                />
                <span>Highlight Reflex Angle (&gt; 180°)</span>
              </label>
            </div>

            <div className="mono" style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', border: '1px solid var(--border-color)', fontSize: '0.86rem', lineHeight: 1.7 }}>
              <div style={{ color: 'var(--text-muted)' }}>|30({hours}) − 5.5({minutes})| = |{30 * hours} − {5.5 * minutes}| = {rawDiff}°</div>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--accent-green-bright)', marginTop: '6px' }}>
                Interior Angle: {interiorAngle}°
              </div>
              <div style={{ fontSize: '1rem', fontWeight: 800, color: 'var(--accent-amber)' }}>
                Reflex Angle: {reflexAngle}°
              </div>
              <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px dashed var(--border-color)', display: 'flex', alignItems: 'center', gap: '6px', color: '#818cf8', fontWeight: 700 }}>
                <FlipHorizontal size={15} />
                <span>Mirror Time (11:60 − {hours}:{String(minutes).padStart(2, '0')}): {mirrorH}:{String(mirrorM).padStart(2, '0')}</span>
              </div>
            </div>
          </div>

          {/* Animated Real & Mirror Clocks */}
          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '16px', background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
            <AnimatedClockSVG
              hours={hours}
              minutes={minutes}
              size={195}
              showAngleArc={true}
              showReflexArc={showReflex}
              label={`Time: ${hours}:${String(minutes).padStart(2, '0')}`}
            />
            <AnimatedClockSVG
              hours={hours}
              minutes={minutes}
              size={165}
              mirrored={true}
              label={`Mirror: ${mirrorH}:${String(mirrorM).padStart(2, '0')}`}
            />
          </div>
        </div>
      </motion.div>

      {/* Special Position Exact Time Finder */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="glass-card">
        <div className="card-header">
          <span className="badge badge-green">12/11 Ratio Solver</span>
          <h3 className="card-title" style={{ marginTop: '8px' }}>
            <Compass size={20} color="#34d399" />
            <span>When Do Hands Coincide, Oppose, or Form 90°?</span>
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>Select Hour Interval:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((h) => (
                  <button
                    key={h}
                    className={intervalHour === h ? 'btn-primary' : 'btn-secondary'}
                    onClick={() => setIntervalHour(h)}
                    style={{ padding: '5px 10px', fontSize: '0.8rem' }}
                  >
                    {h}–{h === 12 ? 1 : h + 1}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '0.84rem', fontWeight: 700, marginBottom: '6px' }}>Target Position:</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {[
                  { id: 'coincide', label: 'Coincide (0°)' },
                  { id: 'opposite', label: 'Opposite (180°)' },
                  { id: 'right', label: 'Right Angle (90°)' }
                ].map((t) => (
                  <button
                    key={t.id}
                    className={targetType === t.id ? 'btn-primary' : 'btn-secondary'}
                    onClick={() => setTargetType(t.id)}
                    style={{ padding: '7px 12px', fontSize: '0.82rem' }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mono" style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.85rem' }}>
              {specialResults.map((r, i) => (
                <div key={i} style={{ marginBottom: i < specialResults.length - 1 ? '8px' : 0 }}>
                  <div style={{ color: 'var(--accent-green-bright)', fontWeight: 800 }}>
                    Result {specialResults.length > 1 ? i + 1 : ''}: {r.label} past {intervalHour}
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>Steps: {r.formula} min</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
            <AnimatedClockSVG
              hours={intervalHour}
              minutes={specialResults[0]?.exactMin || 0}
              size={195}
              showAngleArc={true}
              label={`Animated: ${specialResults[0]?.label || ''}`}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
