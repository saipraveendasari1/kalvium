import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  ChevronRight,
  RotateCw,
  RotateCcw,
  Sun,
  Moon,
  ArrowUpRight,
  Play,
  Pause
} from 'lucide-react';
import AnimatedCompassSVG from './AnimatedCompassSVG';

const DIR_NAMES = {
  0: 'North',
  45: 'North-East',
  90: 'East',
  135: 'South-East',
  180: 'South',
  225: 'South-West',
  270: 'West',
  315: 'North-West'
};

export default function DirectionsLecturePage({ onOpenSolver }) {
  const [activeSection, setActiveSection] = useState('compass');

  // Section 1: Interactive Compass Turns
  const [compassAngle, setCompassAngle] = useState(0);

  // Section 3: Shadow visualizer
  const [timeOfDay, setTimeOfDay] = useState('morning'); // 'morning' | 'evening'
  const [facing, setFacing] = useState('North'); // 'North' | 'South' | 'East' | 'West'

  // Section 4: Dial rotation
  const [dialRot, setDialRot] = useState(0);

  // Section 5: Monkey climb animation
  const [monkeyHour, setMonkeyHour] = useState(0);
  const [monkeyPlaying, setMonkeyPlaying] = useState(false);

  useEffect(() => {
    if (!monkeyPlaying || activeSection !== 'monkey') return;
    const t = setInterval(() => {
      setMonkeyHour((h) => {
        if (h >= 10) {
          setMonkeyPlaying(false);
          return 10;
        }
        return h + 1;
      });
    }, 650);
    return () => clearInterval(t);
  }, [monkeyPlaying, activeSection]);

  const sections = [
    { id: 'compass', label: '1. 8 Directions & Turns' },
    { id: 'pythagoras', label: '2. Path Tracing & Pythagoras' },
    { id: 'shadow', label: '3. Sun & Shadow Rule' },
    { id: 'rotation', label: '4. Dial Rotation & Coded Rules' },
    { id: 'monkey', label: '5. Monkey Climbing Problem' }
  ];

  const normAngle = ((compassAngle % 360) + 360) % 360;
  const currentDirName = DIR_NAMES[normAngle] || `${normAngle}°`;

  // Shadow side logic
  const getShadowSide = () => {
    const shadowDir = timeOfDay === 'morning' ? 'West' : 'East';
    if (facing === 'North') return shadowDir === 'West' ? 'Left' : 'Right';
    if (facing === 'South') return shadowDir === 'West' ? 'Right' : 'Left';
    if (facing === 'East') return shadowDir === 'West' ? 'Behind' : 'In Front';
    return shadowDir === 'West' ? 'In Front' : 'Behind';
  };

  // Monkey height calculation
  const monkeyHeight = monkeyHour === 10 ? 120 : monkeyHour * 10;

  return (
    <div>
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{
          background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.14), rgba(59, 130, 246, 0.12))',
          borderColor: 'rgba(16, 185, 129, 0.32)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="badge badge-green" style={{ marginBottom: '8px' }}>
              8 Directions • Pythagoras • Shadows • Rotations
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '6px' }}>
              Direction Sense: Visual Theory &amp; Shortcuts
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '750px' }}>
              Master turns, shortest-distance triangles, morning/evening shadow rules, compass rotations, and coded directions interactively.
            </p>
          </div>

          <button className="btn-primary" onClick={onOpenSolver}>
            <span>Open Path Tracer</span>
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
                  background: activeSection === s.id ? 'linear-gradient(135deg, #10b981, #059669)' : 'transparent',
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
            {/* 1. COMPASS */}
            {activeSection === 'compass' && (
              <motion.div key="compass" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-green">Core Foundation</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>1. 8-Direction Compass &amp; Turn Rules</h3>
                  <p className="card-subtitle">
                    <strong>Right turn</strong> = +90° Clockwise. <strong>Left turn</strong> = −90° Anticlockwise. Click any direction or turn button below!
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
                    <AnimatedCompassSVG
                      angle={compassAngle}
                      size={210}
                      onSelectAngle={(deg) => setCompassAngle(deg)}
                      label={`Facing: ${currentDirName} (${normAngle}°)`}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <button className="btn-primary" onClick={() => setCompassAngle((a) => a + 90)} style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
                        <RotateCw size={15} /> Right Turn (+90°)
                      </button>
                      <button className="btn-secondary" onClick={() => setCompassAngle((a) => a - 90)} style={{ padding: '8px 14px', fontSize: '0.84rem' }}>
                        <RotateCcw size={15} /> Left Turn (−90°)
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      <button className="btn-secondary" onClick={() => setCompassAngle((a) => a + 45)} style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
                        +45° CW
                      </button>
                      <button className="btn-secondary" onClick={() => setCompassAngle((a) => a - 45)} style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
                        −45° CCW
                      </button>
                      <button className="btn-secondary" onClick={() => setCompassAngle((a) => a + 180)} style={{ padding: '7px 12px', fontSize: '0.82rem' }}>
                        180° U-Turn
                      </button>
                    </div>

                    <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                      <strong style={{ color: 'var(--text-main)' }}>Pro Tip:</strong> Cancel opposite turns! 1 Right + 1 Left = 0° net turn. 4 Right turns = 360° (same direction).
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. PYTHAGORAS */}
            {activeSection === 'pythagoras' && (
              <motion.div key="pythagoras" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-indigo">Shortest Distance</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>2. Path Tracing &amp; Pythagorean Triples</h3>
                  <p className="card-subtitle">
                    Combine all North/South movements into Δy, and East/West movements into Δx. Shortest distance = √(Δx² + Δy²).
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', alignItems: 'center' }}>
                  <div style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-lg)', display: 'flex', justifyContent: 'center' }}>
                    <svg width="220" height="180" viewBox="0 0 220 180">
                      <line x1="30" y1="145" x2="170" y2="145" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
                      <line x1="170" y1="145" x2="170" y2="35" stroke="#818cf8" strokeWidth="3.5" strokeLinecap="round" />
                      <motion.line
                        x1="30"
                        y1="145"
                        x2="170"
                        y2="35"
                        stroke="#10b981"
                        strokeWidth="3.5"
                        strokeDasharray="6 4"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 1.5 }}
                      />
                      <circle cx="30" cy="145" r="5" fill="#f59e0b" />
                      <circle cx="170" cy="35" r="5" fill="#10b981" />
                      <text x="95" y="164" fill="var(--text-main)" fontSize="11" fontWeight="700">Δx = 16 km</text>
                      <text x="176" y="95" fill="var(--text-main)" fontSize="11" fontWeight="700">Δy = 12</text>
                      <text x="72" y="80" fill="#10b981" fontSize="12" fontWeight="800">H = 20 km</text>
                    </svg>
                  </div>

                  <div className="mono" style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.85rem', lineHeight: 1.8 }}>
                    <div style={{ fontWeight: 800, color: 'var(--accent-indigo)', marginBottom: '6px' }}>Common Exam Triples:</div>
                    <div>• (3, 4, 5) → 30, 40, 50</div>
                    <div>• (5, 12, 13) → 5, 12, 13</div>
                    <div>• (6, 8, 10) → 12, 16, 20</div>
                    <div>• (15, 20, 25) → √(225+400) = 25</div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 3. SHADOW */}
            {activeSection === 'shadow' && (
              <motion.div key="shadow" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-amber">Sun &amp; Shadow Rule</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>3. Morning vs Evening Shadow Simulator</h3>
                  <p className="card-subtitle">
                    <strong>Morning (Sunrise):</strong> Sun is in the East → Shadows ALWAYS fall <strong>West</strong>.{' '}
                    <strong>Evening (Sunset):</strong> Sun is in the West → Shadows ALWAYS fall <strong>East</strong>.
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  <button className={timeOfDay === 'morning' ? 'btn-primary' : 'btn-secondary'} onClick={() => setTimeOfDay('morning')} style={{ padding: '7px 14px', fontSize: '0.84rem' }}>
                    <Sun size={15} /> Morning (Sun in East)
                  </button>
                  <button className={timeOfDay === 'evening' ? 'btn-primary' : 'btn-secondary'} onClick={() => setTimeOfDay('evening')} style={{ padding: '7px 14px', fontSize: '0.84rem' }}>
                    <Moon size={15} /> Evening (Sun in West)
                  </button>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '18px' }}>
                  {['North', 'South', 'East', 'West'].map((f) => (
                    <button key={f} className={facing === f ? 'btn-primary' : 'btn-secondary'} onClick={() => setFacing(f)} style={{ padding: '6px 12px', fontSize: '0.82rem' }}>
                      Facing {f}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
                  <div style={{ fontSize: '0.95rem', lineHeight: 1.8 }}>
                    <div>Time: <strong>{timeOfDay === 'morning' ? 'Morning (Sun East)' : 'Evening (Sun West)'}</strong></div>
                    <div>Shadow Falls Towards: <strong style={{ color: 'var(--accent-amber)' }}>{timeOfDay === 'morning' ? 'WEST' : 'EAST'}</strong></div>
                    <div>Person Facing: <strong>{facing}</strong></div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#10b981', marginTop: '6px' }}>
                      Shadow is to the person&apos;s: {getShadowSide()}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 4. ROTATION */}
            {activeSection === 'rotation' && (
              <motion.div key="rotation" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-indigo">Dial Shift</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>4. Compass / Clock Rotation &amp; Coded Rules</h3>
                  <p className="card-subtitle">
                    Rotate the compass dial below to see how all 8 labels shift together by the exact same angle!
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  {[0, 45, 90, 135, -135].map((r) => (
                    <button key={r} className={dialRot === r ? 'btn-primary' : 'btn-secondary'} onClick={() => setDialRot(r)} style={{ padding: '7px 14px', fontSize: '0.82rem' }}>
                      Shift {r > 0 ? `+${r}°` : `${r}°`}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', alignItems: 'center' }}>
                  <div style={{ display: 'flex', justifyContent: 'center', background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
                    <AnimatedCompassSVG angle={0} dialRotation={dialRot} size={200} label={`Dial Shifted: ${dialRot}°`} />
                  </div>
                  <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.86rem', lineHeight: 1.7 }}>
                    <strong>Coded South-Facing Rule:</strong>
                    <p style={{ color: 'var(--text-muted)', marginTop: '6px' }}>
                      When all persons face <strong>South</strong>, their <strong>Right = West</strong> and their <strong>Left = East</strong> (opposite of North-facing!).
                    </p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5. MONKEY */}
            {activeSection === 'monkey' && (
              <motion.div key="monkey" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-amber">Classic Puzzle</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>5. Monkey Climbing a 120 ft Pole</h3>
                  <p className="card-subtitle">
                    Climbs +30 ft, slips −20 ft → Net +10 ft/hr. On the final jump from 90 ft, it reaches 120 ft and touches the flag before slipping!
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
                  <button className="btn-primary" onClick={() => { if (monkeyHour >= 10) setMonkeyHour(0); setMonkeyPlaying(!monkeyPlaying); }}>
                    {monkeyPlaying ? <Pause size={15} /> : <Play size={15} />}
                    <span>{monkeyPlaying ? 'Pause' : 'Animate Climb'}</span>
                  </button>
                  <button className="btn-secondary" onClick={() => { setMonkeyPlaying(false); setMonkeyHour(0); }}>
                    Reset (8:00 AM)
                  </button>
                </div>

                <div style={{ background: 'var(--surface-2)', padding: '18px', borderRadius: 'var(--cal-radius-lg)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontWeight: 700 }}>
                    <span>Hour {monkeyHour} ({8 + monkeyHour <= 12 ? `${8 + monkeyHour}:00 AM` : `${8 + monkeyHour - 12}:00 PM`})</span>
                    <span className="mono" style={{ color: monkeyHeight >= 120 ? '#10b981' : 'var(--accent-indigo)' }}>
                      Height: {monkeyHeight} ft / 120 ft {monkeyHeight >= 120 ? '🏁 FLAG TOUCHED!' : ''}
                    </span>
                  </div>
                  <div style={{ height: '16px', background: 'var(--surface-1)', borderRadius: '999px', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
                    <motion.div
                      animate={{ width: `${(monkeyHeight / 120) * 100}%` }}
                      style={{ height: '100%', background: 'linear-gradient(90deg, #10b981, #38bdf8)' }}
                    />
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
