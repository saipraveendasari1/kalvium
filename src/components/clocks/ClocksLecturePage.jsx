import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Clock,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  FlipHorizontal,
  Bell,
  AlertTriangle,
  Compass
} from 'lucide-react';
import AnimatedClockSVG from './AnimatedClockSVG';

export default function ClocksLecturePage({ onOpenSolver }) {
  const [activeSection, setActiveSection] = useState('speeds');

  // Section 1: Live animated hand speeds demo
  const [demoMinutes, setDemoMinutes] = useState(15);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying || activeSection !== 'speeds') return;
    const timer = setInterval(() => {
      setDemoMinutes((prev) => (prev + 1) % 720);
    }, 140);
    return () => clearInterval(timer);
  }, [isPlaying, activeSection]);

  // Section 2: Angle preset
  const [anglePreset, setAnglePreset] = useState({ h: 4, m: 20, label: '4:20', reflex: false });

  // Section 3: Mirror preset
  const [mirrorPreset, setMirrorPreset] = useState({ h: 7, m: 15 });

  // Section 4: Special position preset
  const [specialPreset, setSpecialPreset] = useState({
    title: 'Coincide (0°)',
    h: 6,
    m: 32 + 8 / 11,
    timeText: '6:32 8/11',
    freq12: '11 times',
    freq24: '22 times',
    note: 'Between 11 and 1, hands coincide only once (at 12:00).'
  });

  // Section 5: Striking bell animation
  const [strikeCount, setStrikeCount] = useState(4);
  const [activeStrike, setActiveStrike] = useState(0);

  useEffect(() => {
    if (activeSection !== 'striking') return;
    setActiveStrike(1);
    const timer = setInterval(() => {
      setActiveStrike((prev) => (prev >= strikeCount ? 1 : prev + 1));
    }, 700);
    return () => clearInterval(timer);
  }, [activeSection, strikeCount]);

  const sections = [
    { id: 'speeds', label: '1. Hand Speeds & Relative Motion' },
    { id: 'angles', label: '2. Angle & Reflex Angle Formula' },
    { id: 'mirror', label: '3. Mirror Image Shortcut' },
    { id: 'special', label: '4. Coincide, Opposite & 90°' },
    { id: 'striking', label: '5. Striking Clock Intervals' },
    { id: 'faulty', label: '6. Faulty Clocks (Gain & Loss)' }
  ];

  const demoH = Math.floor(demoMinutes / 60) % 12 || 12;
  const demoM = demoMinutes % 60;

  // Mirror time calculation
  const mirrorTotalMin = 12 * 60 - ((mirrorPreset.h % 12) * 60 + mirrorPreset.m);
  const mH = Math.floor(mirrorTotalMin / 60) % 12 || 12;
  const mM = mirrorTotalMin % 60;

  // Angle calculation for Section 2
  const rawAngle = Math.abs(30 * anglePreset.h - 5.5 * anglePreset.m);
  const interiorAngle = Math.min(rawAngle, 360 - rawAngle);
  const reflexAngle = 360 - interiorAngle;

  return (
    <div>
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{
          background: 'linear-gradient(135deg, rgba(14, 165, 233, 0.14), rgba(99, 102, 241, 0.12))',
          borderColor: 'rgba(56, 189, 248, 0.3)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="badge badge-indigo" style={{ marginBottom: '8px' }}>
              Relative Speed: 5.5° / min • Formula: |30H − 11/2 M|
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '6px' }}>
              Clocks: Visual Theory &amp; Shortcuts
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '750px' }}>
              Understand every clock concept visually with animated hands, mirror reflections, angle sectors, and step-by-step proofs.
            </p>
          </div>

          <button className="btn-primary" onClick={onOpenSolver}>
            <span>Open Interactive Solver</span>
            <ChevronRight size={18} />
          </button>
        </div>
      </motion.div>

      {/* Main Lecture Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', alignItems: 'start' }}>
        {/* Sidebar Index */}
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
                  background: activeSection === s.id ? 'linear-gradient(135deg, var(--accent-indigo), #7c3aed)' : 'transparent',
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

        {/* Content Area */}
        <div style={{ gridColumn: 'span 2', minWidth: 0 }}>
          <AnimatePresence mode="wait">
            {/* SECTION 1: HAND SPEEDS */}
            {activeSection === 'speeds' && (
              <motion.div
                key="speeds"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="glass-card"
              >
                <div className="card-header">
                  <span className="badge badge-indigo">Core Foundation</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>
                    1. How Fast Do Clock Hands Move?
                  </h3>
                  <p className="card-subtitle">
                    A full circle is 360° divided into 60 minute spaces (6° per minute space) and 12 hour spaces (30° per hour).
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '20px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)', border: '1px solid var(--border-color)' }}>
                    <AnimatedClockSVG
                      hours={demoH}
                      minutes={demoM}
                      size={200}
                      showAngleArc={true}
                      label={`Live Time: ${demoH}:${String(demoM).padStart(2, '0')}`}
                    />
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button className="btn-secondary" onClick={() => setIsPlaying(!isPlaying)} style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                        {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                        <span>{isPlaying ? 'Pause' : 'Animate'}</span>
                      </button>
                      <button className="btn-secondary" onClick={() => setDemoMinutes(0)} style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
                        <RotateCcw size={14} />
                        <span>Reset 12:00</span>
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid #38bdf8' }}>
                      <div style={{ fontWeight: 800, color: '#38bdf8', fontSize: '0.95rem' }}>Minute Hand Speed</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Covers 360° in 60 min → <strong className="mono" style={{ color: 'var(--text-main)' }}>6° per minute</strong>
                      </div>
                    </div>

                    <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid #818cf8' }}>
                      <div style={{ fontWeight: 800, color: '#818cf8', fontSize: '0.95rem' }}>Hour Hand Speed</div>
                      <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                        Covers 360° in 12 hrs (720 min) → <strong className="mono" style={{ color: 'var(--text-main)' }}>0.5° per minute</strong>
                      </div>
                    </div>

                    <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '14px', borderRadius: 'var(--cal-radius-md)', border: '1px solid rgba(16, 185, 129, 0.35)' }}>
                      <div style={{ fontWeight: 800, color: 'var(--accent-green-bright)', fontSize: '0.95rem' }}>
                        Relative Speed (Minute vs Hour)
                      </div>
                      <div style={{ fontSize: '0.86rem', color: 'var(--text-main)', marginTop: '4px' }}>
                        6° − 0.5° = <strong className="mono">5.5°/min (11/2° per min)</strong>
                        <br />
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          In 60 min, minute hand gains 55 min spaces over hour hand → ratio <strong>12/11</strong>!
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SECTION 2: ANGLE FORMULA */}
            {activeSection === 'angles' && (
              <motion.div
                key="angles"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="glass-card"
              >
                <div className="card-header">
                  <span className="badge badge-amber">Most Asked Formula</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>
                    2. Angle &amp; Reflex Angle Between Hands
                  </h3>
                  <p className="card-subtitle">
                    Use θ = |30H − (11/2)M| to find the angle in seconds. For Reflex Angle, subtract the interior angle from 360°.
                  </p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                  {[
                    { h: 4, m: 20, label: '4:20 (10°)', reflex: false },
                    { h: 8, m: 30, label: '8:30 (75°)', reflex: false },
                    { h: 6, m: 20, label: '6:20 (70°)', reflex: false },
                    { h: 3, m: 40, label: '3:40 (130°)', reflex: false },
                    { h: 10, m: 25, label: '10:25 Reflex (197.5°)', reflex: true }
                  ].map((p) => (
                    <button
                      key={p.label}
                      className={anglePreset.label === p.label ? 'btn-primary' : 'btn-secondary'}
                      onClick={() => setAnglePreset(p)}
                      style={{ padding: '7px 14px', fontSize: '0.84rem' }}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
                    <AnimatedClockSVG
                      hours={anglePreset.h}
                      minutes={anglePreset.m}
                      size={200}
                      showAngleArc={true}
                      showReflexArc={anglePreset.reflex}
                      label={`${anglePreset.h}:${String(anglePreset.m).padStart(2, '0')} (${anglePreset.reflex ? 'Reflex' : 'Interior'} Angle)`}
                    />
                  </div>

                  <div className="mono" style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-lg)', border: '1px solid var(--border-color)', fontSize: '0.88rem', lineHeight: 1.8 }}>
                    <div style={{ color: 'var(--accent-indigo)', fontWeight: 800, marginBottom: '6px' }}>
                      Formula: θ = |30H − 5.5M|
                    </div>
                    <div>H = {anglePreset.h}, M = {anglePreset.m}</div>
                    <div>= |30({anglePreset.h}) − 5.5({anglePreset.m})|</div>
                    <div>= |{30 * anglePreset.h} − {5.5 * anglePreset.m}|</div>
                    <div>= {rawAngle}°</div>
                    <div style={{ marginTop: '8px', paddingTop: '8px', borderTop: '1px dashed var(--border-color)', color: 'var(--accent-green-bright)', fontWeight: 800 }}>
                      Interior Angle = {interiorAngle}°
                    </div>
                    {anglePreset.reflex && (
                      <div style={{ color: 'var(--accent-amber)', fontWeight: 800 }}>
                        Reflex Angle = 360° − {interiorAngle}° = {reflexAngle}°
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* SECTION 3: MIRROR IMAGE */}
            {activeSection === 'mirror' && (
              <motion.div
                key="mirror"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="glass-card"
              >
                <div className="card-header">
                  <span className="badge badge-indigo">1-Second Shortcut</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>
                    3. Mirror Image of a Clock
                  </h3>
                  <p className="card-subtitle">
                    To find the mirror image of any 12-hour time, simply subtract the time from <strong>11:60</strong> (or <strong>23:60</strong> for 24-hour format).
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
                  {[
                    { h: 7, m: 15 },
                    { h: 3, m: 20 },
                    { h: 9, m: 45 },
                    { h: 11, m: 10 }
                  ].map((p) => (
                    <button
                      key={`${p.h}:${p.m}`}
                      className={mirrorPreset.h === p.h && mirrorPreset.m === p.m ? 'btn-primary' : 'btn-secondary'}
                      onClick={() => setMirrorPreset(p)}
                      style={{ padding: '7px 14px', fontSize: '0.84rem' }}
                    >
                      Real: {p.h}:{String(p.m).padStart(2, '0')}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', flexWrap: 'wrap', gap: '16px', background: 'var(--surface-2)', padding: '24px', borderRadius: 'var(--cal-radius-lg)' }}>
                  <AnimatedClockSVG
                    hours={mirrorPreset.h}
                    minutes={mirrorPreset.m}
                    size={170}
                    label={`Real Clock: ${mirrorPreset.h}:${String(mirrorPreset.m).padStart(2, '0')}`}
                  />

                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                    <FlipHorizontal size={28} color="#818cf8" />
                    <div className="mono" style={{ background: 'var(--surface-1)', padding: '10px 16px', borderRadius: 'var(--cal-radius-md)', border: '1px solid var(--border-color)', textAlign: 'center' }}>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>11:60 − {mirrorPreset.h}:{String(mirrorPreset.m).padStart(2, '0')}</div>
                      <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--accent-green-bright)' }}>
                        = {mH}:{String(mM).padStart(2, '0')}
                      </div>
                    </div>
                  </div>

                  <AnimatedClockSVG
                    hours={mirrorPreset.h}
                    minutes={mirrorPreset.m}
                    size={170}
                    mirrored={true}
                    label={`Mirror Shows: ${mH}:${String(mM).padStart(2, '0')}`}
                  />
                </div>
              </motion.div>
            )}

            {/* SECTION 4: SPECIAL POSITIONS */}
            {activeSection === 'special' && (
              <motion.div
                key="special"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="glass-card"
              >
                <div className="card-header">
                  <span className="badge badge-green">High-Yield Concepts</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>
                    4. Coincide (0°), Opposite (180°) &amp; Right Angle (90°)
                  </h3>
                  <p className="card-subtitle">
                    Click each position below to see the exact frequency in 12 hours / 24 hours and an animated example.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
                  {[
                    {
                      title: 'Coincide (0°)',
                      h: 6,
                      m: 32 + 8 / 11,
                      timeText: '6:32 8/11',
                      freq12: '11 times',
                      freq24: '22 times',
                      note: 'Between 11 and 1, hands coincide only once (at 12:00).'
                    },
                    {
                      title: 'Opposite (180°)',
                      h: 4,
                      m: 54 + 6 / 11,
                      timeText: '4:54 6/11',
                      freq12: '11 times',
                      freq24: '22 times',
                      note: 'Between 5 and 7, hands are opposite only once (at 6:00).'
                    },
                    {
                      title: 'Right Angle (90°)',
                      h: 5,
                      m: 43 + 7 / 11,
                      timeText: '5:43 7/11',
                      freq12: '22 times',
                      freq24: '44 times',
                      note: 'Between 2-4 and 8-10, 90° occurs 3 times instead of 4.'
                    }
                  ].map((item) => (
                    <button
                      key={item.title}
                      className={specialPreset.title === item.title ? 'btn-primary' : 'btn-secondary'}
                      onClick={() => setSpecialPreset(item)}
                      style={{ padding: '7px 14px', fontSize: '0.84rem' }}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
                    <AnimatedClockSVG
                      hours={specialPreset.h}
                      minutes={specialPreset.m}
                      size={195}
                      showAngleArc={true}
                      label={`Example: ${specialPreset.timeText}`}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                      <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', textAlign: 'center' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>In 12 Hours</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-indigo)' }}>{specialPreset.freq12}</div>
                      </div>
                      <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', textAlign: 'center' }}>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>In 24 Hours (1 Day)</div>
                        <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--accent-green-bright)' }}>{specialPreset.freq24}</div>
                      </div>
                    </div>

                    <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '14px', borderRadius: 'var(--cal-radius-md)', border: '1px solid rgba(99, 102, 241, 0.3)', fontSize: '0.86rem' }}>
                      <strong>Why not 12 / 24?</strong>
                      <p style={{ color: 'var(--text-muted)', marginTop: '4px' }}>{specialPreset.note}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SECTION 5: STRIKING CLOCK */}
            {activeSection === 'striking' && (
              <motion.div
                key="striking"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="glass-card"
              >
                <div className="card-header">
                  <span className="badge badge-amber">Classic Trap Question</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>
                    5. Striking Clock Intervals: Count Gaps, Not Strikes!
                  </h3>
                  <p className="card-subtitle">
                    The first strike happens at t = 0. Therefore, <strong>N strikes</strong> have only <strong>(N − 1) time intervals</strong> between them!
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginBottom: '18px' }}>
                  {[4, 6, 8].map((n) => (
                    <button
                      key={n}
                      className={strikeCount === n ? 'btn-primary' : 'btn-secondary'}
                      onClick={() => setStrikeCount(n)}
                      style={{ padding: '7px 14px', fontSize: '0.84rem' }}
                    >
                      {n} O&apos;clock ({n} strikes)
                    </button>
                  ))}
                </div>

                <div style={{ background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
                    {Array.from({ length: strikeCount }).map((_, idx) => {
                      const num = idx + 1;
                      const isLit = activeStrike === num;
                      return (
                        <React.Fragment key={num}>
                          <motion.div
                            animate={{ scale: isLit ? 1.18 : 1 }}
                            style={{
                              width: '40px',
                              height: '40px',
                              borderRadius: '50%',
                              background: isLit ? 'var(--accent-amber)' : 'var(--surface-1)',
                              color: isLit ? '#000' : 'var(--text-main)',
                              border: '1px solid var(--border-color)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 800
                            }}
                          >
                            <Bell size={16} />
                          </motion.div>
                          {num < strikeCount && (
                            <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-indigo)', fontWeight: 700 }}>
                              — Gap {num} —
                            </span>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>

                  <div style={{ textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                    <strong style={{ color: 'var(--text-main)' }}>{strikeCount} strikes</strong> ={' '}
                    <strong style={{ color: 'var(--accent-green-bright)' }}>{strikeCount - 1} intervals</strong>.
                    If 4 strikes take 12s → 12 / 3 = <strong>4s per interval</strong> → 8 strikes (7 intervals) = <strong>28 seconds</strong>!
                  </div>
                </div>
              </motion.div>
            )}

            {/* SECTION 6: FAULTY CLOCKS */}
            {activeSection === 'faulty' && (
              <motion.div
                key="faulty"
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="glass-card"
              >
                <div className="card-header">
                  <span className="badge badge-red">Exam Favorite</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>
                    6. Faulty Clocks (Gaining &amp; Losing Time)
                  </h3>
                  <p className="card-subtitle">
                    In a correct clock, the hands coincide every <strong>65 5/11 minutes (= 720/11 min)</strong>.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
                  <div style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-lg)', borderLeft: '4px solid var(--accent-green-bright)' }}>
                    <h4 style={{ color: 'var(--accent-green-bright)', fontWeight: 800, marginBottom: '8px' }}>
                      Case A: Clock Gains Time
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      If hands coincide in <strong>T &lt; 65 5/11</strong> min (e.g., 64 min):
                    </p>
                    <div className="mono" style={{ marginTop: '10px', padding: '10px', background: 'var(--surface-1)', borderRadius: '8px', fontSize: '0.82rem' }}>
                      Gain/day = (720/11 − T) × (1440 / T)
                    </div>
                  </div>

                  <div style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-lg)', borderLeft: '4px solid var(--accent-red)' }}>
                    <h4 style={{ color: 'var(--accent-red)', fontWeight: 800, marginBottom: '8px' }}>
                      Case B: Clock Loses Time
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                      If hands coincide in <strong>T &gt; 65 5/11</strong> min (e.g., 66 min):
                    </p>
                    <div className="mono" style={{ marginTop: '10px', padding: '10px', background: 'var(--surface-1)', borderRadius: '8px', fontSize: '0.82rem' }}>
                      Loss/day = (T − 720/11) × (1440 / T)
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '16px', background: 'rgba(99, 102, 241, 0.1)', padding: '16px', borderRadius: 'var(--cal-radius-md)', border: '1px solid rgba(99, 102, 241, 0.3)' }}>
                  <strong style={{ color: 'var(--accent-indigo)' }}>Uniform Gain/Loss ("When was it correct?"):</strong>
                  <div className="mono" style={{ fontSize: '0.85rem', marginTop: '6px' }}>
                    Time to become correct = [ Initial Error / (Initial Error + Final Error) ] × Total Hours Elapsed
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
