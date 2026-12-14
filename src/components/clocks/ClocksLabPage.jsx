import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, Zap, Play, Pause, RotateCcw } from 'lucide-react';
import AnimatedClockSVG from './AnimatedClockSVG';

export default function ClocksLabPage() {
  // Faulty clock simulator
  const [overtakeInterval, setOvertakeInterval] = useState(64);
  const trueInterval = 720 / 11; // 65.4545...
  const diffPerInterval = trueInterval - overtakeInterval; // positive = gain, negative = loss
  const perDayMinutes = Math.abs(diffPerInterval) * (1440 / overtakeInterval);
  const isGain = diffPerInterval > 0;

  // Interactive elapsed true minutes (0 .. 1440 = 24 hours), starts at 720 (12 hours) so difference is immediately visible!
  const [elapsedMinutes, setElapsedMinutes] = useState(720);
  const [racing, setRacing] = useState(false);

  // Striking clock simulator
  const [strokes1, setStrokes1] = useState(4);
  const [time1, setTime1] = useState(12);
  const [strokes2, setStrokes2] = useState(8);
  const intervalTime = strokes1 > 1 ? time1 / (strokes1 - 1) : 0;
  const totalTime2 = intervalTime * Math.max(0, strokes2 - 1);

  useEffect(() => {
    if (!racing) return;
    const t = setInterval(() => {
      setElapsedMinutes((p) => (p >= 1440 ? 0 : p + 12));
    }, 80);
    return () => clearInterval(t);
  }, [racing]);

  const formatClockTime = (totalMins) => {
    const rounded = Math.round(totalMins);
    const wrapped = ((rounded % 720) + 720) % 720;
    const h = Math.floor(wrapped / 60) || 12;
    const m = wrapped % 60;
    return `${h}:${String(m).padStart(2, '0')}`;
  };

  const trueClockTotalMin = elapsedMinutes;
  const faultyClockTotalMin = elapsedMinutes * (trueInterval / overtakeInterval);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Faulty Clock Lab */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card">
        <div className="card-header">
          <span className="badge badge-amber">Interactive Faulty Clock Lab</span>
          <h3 className="card-title" style={{ marginTop: '8px' }}>
            <Zap size={20} color="#f59e0b" />
            <span>Overtake Interval Simulator (Gain / Loss per Day)</span>
          </h3>
          <p className="card-subtitle">
            In a correct clock, the minute hand overtakes the hour hand every <strong>65 5/11 min (720/11 min)</strong>. Adjust the overtake interval or scrub elapsed hours below to watch the faulty clock drift!
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
          {[64, 65, 66, 68].map((val) => (
            <button
              key={val}
              className={overtakeInterval === val ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setOvertakeInterval(val)}
              style={{ padding: '7px 14px', fontSize: '0.84rem' }}
            >
              Overtakes every {val} min
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
              <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', marginBottom: '6px' }}>
                <span>Overtake Interval (T)</span>
                <span className="mono" style={{ color: 'var(--accent-indigo)' }}>{overtakeInterval} min</span>
              </label>
              <input
                type="range"
                min="60"
                max="70"
                step="1"
                value={overtakeInterval}
                onChange={(e) => setOvertakeInterval(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#6366f1' }}
              />

              <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.9rem', marginTop: '14px', marginBottom: '6px' }}>
                <span>Elapsed True Time</span>
                <span className="mono" style={{ color: '#38bdf8' }}>{(elapsedMinutes / 60).toFixed(1)} hrs</span>
              </label>
              <input
                type="range"
                min="0"
                max="1440"
                step="15"
                value={elapsedMinutes}
                onChange={(e) => {
                  setRacing(false);
                  setElapsedMinutes(Number(e.target.value));
                }}
                style={{ width: '100%', accentColor: '#38bdf8' }}
              />
            </div>

            <div className="mono" style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', border: '1px solid var(--border-color)', fontSize: '0.85rem', lineHeight: 1.7 }}>
              <div>True Interval = 720/11 ≈ 65.45 min</div>
              <div>Faulty Interval = {overtakeInterval} min</div>
              <div style={{ marginTop: '8px', fontSize: '1.05rem', fontWeight: 800, color: isGain ? 'var(--accent-green-bright)' : 'var(--accent-red)' }}>
                Clock {isGain ? 'GAINS' : 'LOSES'} {perDayMinutes.toFixed(2)} min / day
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button className="btn-primary" onClick={() => setRacing(!racing)} style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                {racing ? <Pause size={15} /> : <Play size={15} />}
                <span>{racing ? 'Pause Race' : 'Race Clocks (24h)'}</span>
              </button>
              <button
                className="btn-secondary"
                onClick={() => {
                  setRacing(false);
                  setElapsedMinutes(0);
                }}
                style={{ padding: '8px 16px', fontSize: '0.85rem' }}
              >
                <RotateCcw size={15} />
                <span>Reset 12:00</span>
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '16px', background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
            <AnimatedClockSVG
              hours={Math.floor(trueClockTotalMin / 60)}
              minutes={trueClockTotalMin % 60}
              size={165}
              label={`Correct: ${formatClockTime(trueClockTotalMin)}`}
            />
            <AnimatedClockSVG
              hours={Math.floor(faultyClockTotalMin / 60)}
              minutes={faultyClockTotalMin % 60}
              size={165}
              label={`Faulty (${isGain ? 'Fast' : 'Slow'}): ${formatClockTime(faultyClockTotalMin)}`}
            />
          </div>
        </div>
      </motion.div>

      {/* Striking Clock Lab */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="glass-card">
        <div className="card-header">
          <span className="badge badge-indigo">Interval Calculator</span>
          <h3 className="card-title" style={{ marginTop: '8px' }}>
            <Bell size={20} color="#818cf8" />
            <span>Striking Clock Interval Simulator</span>
          </h3>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', alignItems: 'center' }}>
          <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)' }}>
            <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginBottom: '6px' }}>
              <span>Given Strikes:</span>
              <span className="mono">{strokes1}</span>
            </label>
            <input type="range" min="2" max="12" value={strokes1} onChange={(e) => setStrokes1(Number(e.target.value))} style={{ width: '100%' }} />

            <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '12px', marginBottom: '6px' }}>
              <span>Time Taken (sec):</span>
              <span className="mono">{time1}s</span>
            </label>
            <input type="range" min="4" max="60" value={time1} onChange={(e) => setTime1(Number(e.target.value))} style={{ width: '100%' }} />

            <label style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: '0.88rem', marginTop: '12px', marginBottom: '6px' }}>
              <span>Target Strikes:</span>
              <span className="mono">{strokes2}</span>
            </label>
            <input type="range" min="2" max="12" value={strokes2} onChange={(e) => setStrokes2(Number(e.target.value))} style={{ width: '100%' }} />
          </div>

          <div className="mono" style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-md)', border: '1px solid var(--border-color)', fontSize: '0.88rem', lineHeight: 1.8 }}>
            <div>{strokes1} strikes → ({strokes1} − 1) = <strong>{strokes1 - 1} intervals</strong></div>
            <div>1 interval = {time1} / {strokes1 - 1} = <strong>{intervalTime.toFixed(2)} sec</strong></div>
            <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px dashed var(--border-color)', color: 'var(--accent-green-bright)', fontWeight: 800, fontSize: '1.05rem' }}>
              {strokes2} strikes ({strokes2 - 1} intervals) = {totalTime2.toFixed(2)} sec
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
