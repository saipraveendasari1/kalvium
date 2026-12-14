import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable animated SVG analog clock with optional angle sector shading and mirror mode.
 */
export default function AnimatedClockSVG({
  hours = 3,
  minutes = 0,
  size = 220,
  showAngleArc = false,
  showReflexArc = false,
  mirrored = false,
  label = ''
}) {
  const cx = 110;
  const cy = 110;
  const r = 92;

  // Compute angles in degrees (0 = 12 o'clock, clockwise)
  const h12 = ((hours % 12) + 12) % 12;
  const minAngle = minutes * 6;
  const hourAngle = h12 * 30 + minutes * 0.5;

  // Helper to convert clock angle (0 = top, clockwise) to SVG coordinates
  const polarToCartesian = (deg, radius) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad)
    };
  };

  // Build SVG arc path between hourAngle and minAngle
  const buildArcPath = (startDeg, endDeg, radius, useReflex = false) => {
    let diff = ((endDeg - startDeg) % 360 + 360) % 360;
    let a1 = startDeg;
    let a2 = endDeg;

    if (!useReflex && diff > 180) {
      a1 = endDeg;
      a2 = startDeg;
      diff = 360 - diff;
    } else if (useReflex && diff < 180) {
      a1 = endDeg;
      a2 = startDeg;
      diff = 360 - diff;
    }

    if (diff < 0.5 || diff > 359.5) return '';

    const p1 = polarToCartesian(a1, radius);
    const p2 = polarToCartesian(a2, radius);
    const largeArc = diff > 180 ? 1 : 0;

    return `M ${cx} ${cy} L ${p1.x} ${p1.y} A ${radius} ${radius} 0 ${largeArc} 1 ${p2.x} ${p2.y} Z`;
  };

  const arcPath = showAngleArc ? buildArcPath(hourAngle, minAngle, 48, showReflexArc) : '';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 220 220"
        style={{
          overflow: 'visible',
          transform: mirrored ? 'scaleX(-1)' : 'none',
          filter: 'drop-shadow(0 8px 20px rgba(0, 0, 0, 0.25))'
        }}
      >
        <defs>
          <radialGradient id="clockFaceGrad" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="var(--surface-1)" />
            <stop offset="100%" stopColor="var(--surface-2)" />
          </radialGradient>
          <linearGradient id="hourHandGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="100%" stopColor="#4f46e5" />
          </linearGradient>
          <linearGradient id="minHandGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
        </defs>

        {/* Outer Ring */}
        <circle
          cx={cx}
          cy={cy}
          r={r + 6}
          fill="none"
          stroke="rgba(99, 102, 241, 0.35)"
          strokeWidth="3"
        />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="url(#clockFaceGrad)"
          stroke="var(--border-color)"
          strokeWidth="2"
        />

        {/* Angle Sector Shading */}
        {arcPath && (
          <motion.path
            d={arcPath}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            fill={showReflexArc ? 'rgba(245, 158, 11, 0.22)' : 'rgba(99, 102, 241, 0.25)'}
            stroke={showReflexArc ? '#f59e0b' : '#818cf8'}
            strokeWidth="1.5"
          />
        )}

        {/* 60 Minute Ticks */}
        {Array.from({ length: 60 }).map((_, i) => {
          const isHour = i % 5 === 0;
          const pOuter = polarToCartesian(i * 6, r - 4);
          const pInner = polarToCartesian(i * 6, isHour ? r - 13 : r - 8);
          return (
            <line
              key={i}
              x1={pOuter.x}
              y1={pOuter.y}
              x2={pInner.x}
              y2={pInner.y}
              stroke={isHour ? 'var(--text-main)' : 'var(--text-dim)'}
              strokeWidth={isHour ? 2.2 : 1}
              strokeLinecap="round"
              opacity={isHour ? 0.85 : 0.45}
            />
          );
        })}

        {/* Hour Numbers 1..12 */}
        {Array.from({ length: 12 }).map((_, idx) => {
          const num = idx + 1;
          const pos = polarToCartesian(num * 30, r - 23);
          return (
            <text
              key={num}
              x={pos.x}
              y={pos.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="var(--text-main)"
              fontSize="12"
              fontWeight="700"
              style={{
                fontFamily: 'JetBrains Mono, monospace',
                transform: mirrored ? 'scaleX(-1)' : 'none',
                transformOrigin: `${pos.x}px ${pos.y}px`
              }}
            >
              {num}
            </text>
          );
        })}

        {/* Hour Hand */}
        <motion.g
          animate={{ rotate: hourAngle }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          <line
            x1={cx}
            y1={cy + 8}
            x2={cx}
            y2={cy - 50}
            stroke="#4f46e5"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Minute Hand */}
        <motion.g
          animate={{ rotate: minAngle }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
          style={{ transformOrigin: `${cx}px ${cy}px` }}
        >
          <line
            x1={cx}
            y1={cy + 12}
            x2={cx}
            y2={cy - 74}
            stroke="#0ea5e9"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Center Pivot */}
        <circle cx={cx} cy={cy} r="6" fill="#6366f1" stroke="#ffffff" strokeWidth="2" />
      </svg>

      {label && (
        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>
          {label}
        </span>
      )}
    </div>
  );
}
