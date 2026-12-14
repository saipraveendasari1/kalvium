import React from 'react';

const DIRS = [
  { label: 'N', full: 'North', deg: 0 },
  { label: 'NE', full: 'North-East', deg: 45 },
  { label: 'E', full: 'East', deg: 90 },
  { label: 'SE', full: 'South-East', deg: 135 },
  { label: 'S', full: 'South', deg: 180 },
  { label: 'SW', full: 'South-West', deg: 225 },
  { label: 'W', full: 'West', deg: 270 },
  { label: 'NW', full: 'North-West', deg: 315 }
];

export default function AnimatedCompassSVG({
  angle = 0,
  dialRotation = 0,
  size = 220,
  onSelectAngle = null,
  label = ''
}) {
  const cx = 110;
  const cy = 110;
  const r = 82;

  const polar = (deg, radius) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad)
    };
  };

  const tip = polar(angle, 60);
  const tail = polar(angle + 180, 20);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 220 220"
        style={{
          overflow: 'visible',
          filter: 'drop-shadow(0 8px 20px rgba(0, 0, 0, 0.22))'
        }}
      >
        {/* Outer Ring */}
        <circle cx={cx} cy={cy} r={r + 12} fill="none" stroke="rgba(16, 185, 129, 0.3)" strokeWidth="2.5" />
        <circle cx={cx} cy={cy} r={r} fill="var(--surface-1)" stroke="var(--border-color)" strokeWidth="2" />

        {/* Crosshairs */}
        {DIRS.map((d) => {
          const p = polar(d.deg + dialRotation, r - 18);
          const isCardinal = d.deg % 90 === 0;
          return (
            <line
              key={d.label}
              x1={cx}
              y1={cy}
              x2={p.x}
              y2={p.y}
              stroke={isCardinal ? 'var(--text-dim)' : 'var(--border-color)'}
              strokeWidth={isCardinal ? 1.8 : 1}
              strokeDasharray={isCardinal ? 'none' : '4 3'}
              opacity={0.55}
            />
          );
        })}

        {/* Direction Labels */}
        {DIRS.map((d) => {
          const pos = polar(d.deg + dialRotation, r + 2);
          const isCardinal = d.deg % 90 === 0;
          const normAngle = ((angle % 360) + 360) % 360;
          const isActive = Math.abs(normAngle - ((d.deg + dialRotation) % 360 + 360) % 360) < 5;

          return (
            <g
              key={d.label}
              onClick={() => onSelectAngle && onSelectAngle(d.deg)}
              style={{ cursor: onSelectAngle ? 'pointer' : 'default' }}
            >
              <circle
                cx={pos.x}
                cy={pos.y}
                r={isCardinal ? 13 : 11}
                fill={isActive ? '#10b981' : 'var(--surface-2)'}
                stroke={isActive ? '#34d399' : 'var(--border-color)'}
                strokeWidth="1.5"
              />
              <text
                x={pos.x}
                y={pos.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill={isActive ? '#ffffff' : 'var(--text-main)'}
                fontSize={isCardinal ? '10.5' : '9'}
                fontWeight="800"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {d.label}
              </text>
            </g>
          );
        })}

        {/* Compass Needle */}
        <line
          x1={cx}
          y1={cy}
          x2={tip.x}
          y2={tip.y}
          stroke="#ef4444"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <line
          x1={cx}
          y1={cy}
          x2={tail.x}
          y2={tail.y}
          stroke="#64748b"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Center Pivot */}
        <circle cx={cx} cy={cy} r="6" fill="#10b981" stroke="#ffffff" strokeWidth="2" />
      </svg>

      {label && (
        <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--text-muted)' }}>
          {label}
        </span>
      )}
    </div>
  );
}
