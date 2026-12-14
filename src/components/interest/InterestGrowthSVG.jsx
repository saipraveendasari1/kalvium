import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated SVG bar chart comparing Simple Interest vs Compound Interest year-by-year.
 */
export default function InterestGrowthSVG({ principal = 1000, rate = 10, years = 4 }) {
  const safeYears = Math.min(Math.max(1, years), 8);
  const data = Array.from({ length: safeYears }).map((_, idx) => {
    const t = idx + 1;
    const si = (principal * rate * t) / 100;
    const ci = principal * (Math.pow(1 + rate / 100, t) - 1);
    return { year: t, si, ci };
  });

  const maxVal = Math.max(1, ...data.map((d) => d.ci));
  const svgW = 420;
  const svgH = 210;
  const chartBottom = 175;
  const chartHeight = 135;
  const groupW = (svgW - 60) / safeYears;
  const barW = Math.min(22, groupW * 0.34);

  return (
    <div style={{ width: '100%', overflowX: 'auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`} style={{ maxWidth: '100%', height: 'auto' }}>
        {/* Baseline */}
        <line x1="30" y1={chartBottom} x2={svgW - 20} y2={chartBottom} stroke="var(--border-color)" strokeWidth="2" />

        {data.map((d, idx) => {
          const cx = 45 + idx * groupW + groupW / 2;
          const siH = Math.max(4, (d.si / maxVal) * chartHeight);
          const ciH = Math.max(4, (d.ci / maxVal) * chartHeight);

          return (
            <g key={d.year}>
              {/* SI Bar */}
              <motion.rect
                x={cx - barW - 2}
                width={barW}
                rx="4"
                fill="#38bdf8"
                initial={{ y: chartBottom, height: 0 }}
                animate={{ y: chartBottom - siH, height: siH }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              />
              {/* CI Bar */}
              <motion.rect
                x={cx + 2}
                width={barW}
                rx="4"
                fill="#f59e0b"
                initial={{ y: chartBottom, height: 0 }}
                animate={{ y: chartBottom - ciH, height: ciH }}
                transition={{ duration: 0.45, delay: idx * 0.05 + 0.05 }}
              />

              {/* Year Label */}
              <text
                x={cx}
                y={chartBottom + 16}
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="11"
                fontWeight="700"
              >
                Yr {d.year}
              </text>

              {/* CI Value */}
              <text
                x={cx + barW / 2 + 2}
                y={chartBottom - ciH - 6}
                textAnchor="middle"
                fill="#f59e0b"
                fontSize="9.5"
                fontWeight="800"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {Math.round(d.ci)}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Legend */}
      <div style={{ display: 'flex', gap: '18px', fontSize: '0.8rem', fontWeight: 700, marginTop: '4px' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#38bdf8' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#38bdf8' }} />
          Simple Interest (Linear)
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#f59e0b' }}>
          <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#f59e0b' }} />
          Compound Interest (Exponential)
        </span>
      </div>
    </div>
  );
}
