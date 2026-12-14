import React from 'react';
import { motion } from 'framer-motion';

/**
 * Renders an animated SVG Family Tree using the exact notation:
 * - Male = Square
 * - Female = Circle
 * - Unknown = Dashed Box (?)
 * - Married = Joined together with double line (=)
 * - Siblings = Same horizontal level connected by a line
 * - Parent / Child = Upper / Lower level connected vertically
 */
export default function AnimatedFamilyTreeSVG({
  nodes = [], // [{ id, label, gender: 'M'|'F'|'?', x, y, highlight?: boolean, sub?: string }]
  marriages = [], // [[id1, id2]]
  siblingLinks = [], // [[id1, id2, ...]] (same level horizontal bar)
  parentChildLinks = [], // [{ parents: [id1, id2?], children: [c1, c2, ...] }]
  width = 460,
  height = 280,
  onNodeClick = null
}) {
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <div style={{ width: '100%', overflowX: 'auto', display: 'flex', justifyContent: 'center' }}>
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{ maxWidth: '100%', height: 'auto', overflow: 'visible' }}
      >
        {/* 1. Married Couple Bonds (Double horizontal line + badge) */}
        {marriages.map(([idA, idB], idx) => {
          const a = nodeMap[idA];
          const b = nodeMap[idB];
          if (!a || !b) return null;
          const midX = (a.x + b.x) / 2;
          const midY = (a.y + b.y) / 2;
          return (
            <g key={`m-${idx}`}>
              <motion.line
                x1={a.x}
                y1={a.y - 3}
                x2={b.x}
                y2={b.y - 3}
                stroke="#f43f5e"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4 }}
              />
              <motion.line
                x1={a.x}
                y1={a.y + 3}
                x2={b.x}
                y2={b.y + 3}
                stroke="#f43f5e"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4 }}
              />
              <circle cx={midX} cy={midY} r="9" fill="var(--surface-1)" stroke="#f43f5e" strokeWidth="1.5" />
              <text x={midX} y={midY + 0.5} textAnchor="middle" dominantBaseline="central" fontSize="9" fill="#f43f5e" fontWeight="800">
                ♥
              </text>
            </g>
          );
        })}

        {/* 2. Sibling Horizontal Lines (same level) */}
        {siblingLinks.map((group, idx) => {
          const pts = group.map((id) => nodeMap[id]).filter(Boolean);
          if (pts.length < 2) return null;
          const sorted = [...pts].sort((a, b) => a.x - b.x);
          const first = sorted[0];
          const last = sorted[sorted.length - 1];
          const barY = first.y - 34;

          return (
            <g key={`s-${idx}`}>
              <motion.line
                x1={first.x}
                y1={barY}
                x2={last.x}
                y2={barY}
                stroke="#818cf8"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.4 }}
              />
              {sorted.map((p) => (
                <line
                  key={`sd-${p.id}`}
                  x1={p.x}
                  y1={barY}
                  x2={p.x}
                  y2={p.y - 22}
                  stroke="#818cf8"
                  strokeWidth="2.2"
                />
              ))}
            </g>
          );
        })}

        {/* 3. Parent -> Child Vertical Connections */}
        {parentChildLinks.map((rel, idx) => {
          const parents = (rel.parents || []).map((id) => nodeMap[id]).filter(Boolean);
          const children = (rel.children || []).map((id) => nodeMap[id]).filter(Boolean);
          if (parents.length === 0 || children.length === 0) return null;

          const parentX = parents.reduce((s, p) => s + p.x, 0) / parents.length;
          const parentY = Math.max(...parents.map((p) => p.y));
          const childTopY = Math.min(...children.map((c) => c.y)) - 34;
          const midY = (parentY + childTopY) / 2;

          const xs = children.map((c) => c.x);
          const minX = Math.min(...xs);
          const maxX = Math.max(...xs);

          return (
            <g key={`pc-${idx}`}>
              {/* Drop from parent(s) */}
              <motion.line
                x1={parentX}
                y1={parents.length === 2 ? parentY + 9 : parentY + 22}
                x2={parentX}
                y2={childTopY}
                stroke="#10b981"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45 }}
              />
              {/* Horizontal bar above children if multiple */}
              {children.length > 1 && (
                <motion.line
                  x1={Math.min(minX, parentX)}
                  y1={childTopY}
                  x2={Math.max(maxX, parentX)}
                  y2={childTopY}
                  stroke="#10b981"
                  strokeWidth="2.5"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.45 }}
                />
              )}
              {/* Drop to each child */}
              {children.map((c) => (
                <line
                  key={`c-${c.id}`}
                  x1={c.x}
                  y1={childTopY}
                  x2={c.x}
                  y2={c.y - 22}
                  stroke="#10b981"
                  strokeWidth="2.2"
                />
              ))}
            </g>
          );
        })}

        {/* 4. Person Nodes: Male = Square, Female = Circle, Unknown = Dashed Box */}
        {nodes.map((n, idx) => {
          const isMale = n.gender === 'M';
          const isFemale = n.gender === 'F';
          const color = isMale ? '#3b82f6' : isFemale ? '#ec4899' : '#f59e0b';
          const bg = isMale
            ? 'rgba(59, 130, 246, 0.16)'
            : isFemale
            ? 'rgba(236, 72, 153, 0.16)'
            : 'rgba(245, 158, 11, 0.16)';

          return (
            <motion.g
              key={n.id}
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              onClick={() => onNodeClick && onNodeClick(n)}
              style={{ cursor: onNodeClick ? 'pointer' : 'default' }}
            >
              {n.highlight && (
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="29"
                  fill="none"
                  stroke="#10b981"
                  strokeWidth="2.5"
                  strokeDasharray="4 3"
                />
              )}

              {isMale && (
                <rect
                  x={n.x - 21}
                  y={n.y - 21}
                  width="42"
                  height="42"
                  rx="6"
                  fill={bg}
                  stroke={color}
                  strokeWidth={n.highlight ? '3' : '2.5'}
                />
              )}

              {isFemale && (
                <circle
                  cx={n.x}
                  cy={n.y}
                  r="21"
                  fill={bg}
                  stroke={color}
                  strokeWidth={n.highlight ? '3' : '2.5'}
                />
              )}

              {!isMale && !isFemale && (
                <rect
                  x={n.x - 20}
                  y={n.y - 20}
                  width="40"
                  height="40"
                  rx="10"
                  fill={bg}
                  stroke={color}
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                />
              )}

              <text
                x={n.x}
                y={n.y}
                textAnchor="middle"
                dominantBaseline="central"
                fill="var(--text-main)"
                fontSize="13.5"
                fontWeight="800"
                style={{ fontFamily: 'JetBrains Mono, monospace' }}
              >
                {n.label}
              </text>

              {n.sub && (
                <text
                  x={n.x}
                  y={n.y + 32}
                  textAnchor="middle"
                  fill="var(--text-muted)"
                  fontSize="10"
                  fontWeight="700"
                >
                  {n.sub}
                </text>
              )}
            </motion.g>
          );
        })}
      </svg>
    </div>
  );
}
