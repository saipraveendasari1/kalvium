import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigation, Plus, Trash2, RotateCcw } from 'lucide-react';

export default function DirectionsSolverPage() {
  const [steps, setSteps] = useState([
    { dir: 'W', dist: 10 },
    { dir: 'N', dist: 12 },
    { dir: 'W', dist: 6 }
  ]);
  const [newDir, setNewDir] = useState('E');
  const [newDist, setNewDist] = useState(5);

  const presets = [
    { name: 'Q6 (20 km)', steps: [{ dir: 'W', dist: 10 }, { dir: 'N', dist: 12 }, { dir: 'W', dist: 6 }] },
    { name: 'Q7 (25 km NE)', steps: [{ dir: 'E', dist: 5 }, { dir: 'N', dist: 20 }, { dir: 'E', dist: 11 }, { dir: 'S', dist: 5 }, { dir: 'E', dist: 4 }] },
    { name: 'Q8 (50 m NE)', steps: [{ dir: 'E', dist: 50 }, { dir: 'S', dist: 10 }, { dir: 'W', dist: 20 }, { dir: 'N', dist: 50 }] },
    { name: 'Q5 (2 m West)', steps: [{ dir: 'S', dist: 10 }, { dir: 'W', dist: 12 }, { dir: 'N', dist: 10 }, { dir: 'E', dist: 10 }] }
  ];

  // Compute coordinates
  const points = [{ x: 0, y: 0 }];
  let curX = 0;
  let curY = 0;
  steps.forEach((s) => {
    if (s.dir === 'E') curX += s.dist;
    if (s.dir === 'W') curX -= s.dist;
    if (s.dir === 'N') curY += s.dist;
    if (s.dir === 'S') curY -= s.dist;
    points.push({ x: curX, y: curY });
  });

  const displacement = Math.sqrt(curX * curX + curY * curY);
  const getDirectionName = (dx, dy) => {
    if (dx === 0 && dy === 0) return 'At Origin';
    const ns = dy > 0 ? 'North' : dy < 0 ? 'South' : '';
    const ew = dx > 0 ? 'East' : dx < 0 ? 'West' : '';
    if (ns && ew) return `${ns}-${ew}`;
    return ns || ew;
  };

  // Scale points to fit 260x220 SVG viewport
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const spanX = Math.max(1, maxX - minX);
  const spanY = Math.max(1, maxY - minY);
  const scale = Math.min(180 / spanX, 140 / spanY);

  const toSvg = (p) => ({
    sx: 40 + (p.x - minX) * scale + (180 - spanX * scale) / 2,
    sy: 180 - ((p.y - minY) * scale + (140 - spanY * scale) / 2)
  });

  const svgPoints = points.map(toSvg);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card">
      <div className="card-header">
        <span className="badge badge-green">Interactive Path Tracer</span>
        <h3 className="card-title" style={{ marginTop: '8px' }}>
          <Navigation size={20} color="#10b981" />
          <span>2D Path &amp; Shortest Distance Visualizer</span>
        </h3>
        <p className="card-subtitle">
          Add steps or load a question preset to watch the path and resultant shortest-distance vector update live.
        </p>
      </div>

      {/* Presets */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
        {presets.map((p) => (
          <button key={p.name} className="btn-secondary" onClick={() => setSteps(p.steps)} style={{ padding: '6px 12px', fontSize: '0.82rem' }}>
            {p.name}
          </button>
        ))}
        <button className="btn-secondary" onClick={() => setSteps([])} style={{ padding: '6px 12px', fontSize: '0.82rem' }}>
          <RotateCcw size={14} /> Clear
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', alignItems: 'start' }}>
        {/* Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', background: 'var(--surface-2)', padding: '12px', borderRadius: 'var(--cal-radius-md)' }}>
            <select
              value={newDir}
              onChange={(e) => setNewDir(e.target.value)}
              style={{ background: 'var(--surface-1)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '6px 10px', fontWeight: 700 }}
            >
              <option value="N">North</option>
              <option value="S">South</option>
              <option value="E">East</option>
              <option value="W">West</option>
            </select>
            <input
              type="number"
              min="1"
              max="200"
              value={newDist}
              onChange={(e) => setNewDist(Math.max(1, Number(e.target.value)))}
              style={{ width: '75px', background: 'var(--surface-1)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '6px 10px', fontWeight: 700 }}
            />
            <button className="btn-primary" onClick={() => setSteps([...steps, { dir: newDir, dist: newDist }])} style={{ padding: '6px 14px', fontSize: '0.84rem' }}>
              <Plus size={15} /> Add
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '190px', overflowY: 'auto' }}>
            {steps.map((s, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-2)', padding: '8px 12px', borderRadius: '8px', fontSize: '0.85rem' }}>
                <span className="mono">
                  {idx + 1}. Move <strong>{s.dist}</strong> units <strong>{s.dir}</strong>
                </span>
                <button
                  onClick={() => setSteps(steps.filter((_, i) => i !== idx))}
                  style={{ background: 'none', border: 'none', color: 'var(--accent-red)', cursor: 'pointer' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          <div className="mono" style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', border: '1px solid var(--border-color)', fontSize: '0.85rem', lineHeight: 1.7 }}>
            <div>Net Δx (East/West): {curX} • Net Δy (North/South): {curY}</div>
            <div style={{ color: '#10b981', fontWeight: 800, fontSize: '1.05rem' }}>
              Shortest Distance = {displacement.toFixed(2)} ({getDirectionName(curX, curY)})
            </div>
          </div>
        </div>

        {/* SVG Grid */}
        <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-lg)', display: 'flex', justifyContent: 'center' }}>
          <svg width="260" height="220" viewBox="0 0 260 220">
            {svgPoints.slice(0, -1).map((pt, i) => {
              const next = svgPoints[i + 1];
              return (
                <line
                  key={i}
                  x1={pt.sx}
                  y1={pt.sy}
                  x2={next.sx}
                  y2={next.sy}
                  stroke="#38bdf8"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              );
            })}
            {svgPoints.length > 1 && (
              <line
                x1={svgPoints[0].sx}
                y1={svgPoints[0].sy}
                x2={svgPoints[svgPoints.length - 1].sx}
                y2={svgPoints[svgPoints.length - 1].sy}
                stroke="#10b981"
                strokeWidth="2.5"
                strokeDasharray="5 4"
              />
            )}
            <circle cx={svgPoints[0].sx} cy={svgPoints[0].sy} r="6" fill="#f59e0b" />
            <circle cx={svgPoints[svgPoints.length - 1].sx} cy={svgPoints[svgPoints.length - 1].sy} r="6" fill="#10b981" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}
