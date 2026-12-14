import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Plus, RotateCcw, Users } from 'lucide-react';
import AnimatedFamilyTreeSVG from './AnimatedFamilyTreeSVG';

const PRESETS = [
  {
    id: 'q1',
    title: 'Q1: D, M, B, K, T',
    answer: 'B to T = Cannot be determined (B gender unknown)',
    nodes: [
      { id: 'K', label: 'K', gender: 'M', x: 160, y: 45, sub: 'Father □' },
      { id: 'T', label: 'T', gender: 'F', x: 280, y: 45, sub: 'Mother ○', highlight: true },
      { id: 'D', label: 'D', gender: 'M', x: 110, y: 150, sub: 'Bro □' },
      { id: 'M', label: 'M', gender: 'M', x: 220, y: 150, sub: 'Bro □' },
      { id: 'B', label: 'B', gender: '?', x: 330, y: 150, sub: '?', highlight: true }
    ],
    marriages: [['K', 'T']],
    siblingLinks: [],
    parentChildLinks: [{ parents: ['K', 'T'], children: ['D', 'M', 'B'] }]
  },
  {
    id: 'q2',
    title: 'Q2: A, B, X, Y',
    answer: 'Y is Brother-in-law of B',
    nodes: [
      { id: 'Y', label: 'Y', gender: 'M', x: 100, y: 100, sub: 'Bro □', highlight: true },
      { id: 'X', label: 'X', gender: 'M', x: 195, y: 100, sub: 'Bro □' },
      { id: 'A', label: 'A', gender: '?', x: 290, y: 100, sub: 'Spouse' },
      { id: 'B', label: 'B', gender: '?', x: 390, y: 100, sub: 'Spouse', highlight: true }
    ],
    marriages: [['A', 'B']],
    siblingLinks: [['Y', 'X', 'A']],
    parentChildLinks: []
  },
  {
    id: 'q3',
    title: 'Q3: B, P, Q, D, E',
    answer: 'B is Son of D',
    nodes: [
      { id: 'D', label: 'D', gender: 'M', x: 160, y: 45, sub: 'Father □', highlight: true },
      { id: 'E', label: 'E', gender: 'F', x: 280, y: 45, sub: 'Mother ○' },
      { id: 'B', label: 'B', gender: 'M', x: 160, y: 135, sub: 'Husband □', highlight: true },
      { id: 'P', label: 'P', gender: 'F', x: 280, y: 135, sub: 'Wife ○' },
      { id: 'Q', label: 'Q', gender: 'M', x: 220, y: 225, sub: 'Grandson □' }
    ],
    marriages: [['D', 'E'], ['B', 'P']],
    siblingLinks: [],
    parentChildLinks: [
      { parents: ['D', 'E'], children: ['B'] },
      { parents: ['B', 'P'], children: ['Q'] }
    ]
  },
  {
    id: 'q4',
    title: 'Q4: B, D, M, N',
    answer: 'B is Niece of N',
    nodes: [
      { id: 'N', label: 'N', gender: 'F', x: 140, y: 55, sub: 'Sister ○', highlight: true },
      { id: 'M', label: 'M', gender: 'M', x: 270, y: 55, sub: 'Father □' },
      { id: 'B', label: 'B', gender: 'F', x: 215, y: 165, sub: 'Sister ○', highlight: true },
      { id: 'D', label: 'D', gender: '?', x: 325, y: 165, sub: 'Sibling ?' }
    ],
    marriages: [],
    siblingLinks: [['N', 'M']],
    parentChildLinks: [{ parents: ['M'], children: ['B', 'D'] }]
  }
];

export default function BloodRelationsBuilderPage() {
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0]);

  // Custom sandbox tree
  const [customNodes, setCustomNodes] = useState([
    { id: 'A', label: 'A', gender: 'M', level: 0 },
    { id: 'B', label: 'B', gender: 'F', level: 0 },
    { id: 'C', label: 'C', gender: 'M', level: 1 }
  ]);
  const [customMarriages, setCustomMarriages] = useState([['A', 'B']]);
  const [customSiblings, setCustomSiblings] = useState([]);
  const [customPC, setCustomPC] = useState([{ parents: ['A', 'B'], children: ['C'] }]);

  const [newName, setNewName] = useState('D');
  const [newGender, setNewGender] = useState('F');
  const [relType, setRelType] = useState('child'); // 'spouse' | 'sibling' | 'child'
  const [anchorId, setAnchorId] = useState('A');

  const addPerson = () => {
    const clean = newName.trim().toUpperCase().slice(0, 4) || `P${customNodes.length + 1}`;
    if (customNodes.some((n) => n.id === clean)) return;
    const anchor = customNodes.find((n) => n.id === anchorId) || customNodes[0];

    let level = anchor.level;
    if (relType === 'child') level = anchor.level + 1;

    setCustomNodes((prev) => [...prev, { id: clean, label: clean, gender: newGender, level }]);

    if (relType === 'spouse') {
      setCustomMarriages((prev) => [...prev, [anchor.id, clean]]);
    } else if (relType === 'sibling') {
      setCustomSiblings((prev) => [...prev, [anchor.id, clean]]);
    } else if (relType === 'child') {
      setCustomPC((prev) => [...prev, { parents: [anchor.id], children: [clean] }]);
    }
    setNewName(String.fromCharCode(65 + ((customNodes.length + 1) % 26)));
  };

  // Layout custom nodes by level
  const layoutNodes = (() => {
    const byLevel = {};
    customNodes.forEach((n) => {
      if (!byLevel[n.level]) byLevel[n.level] = [];
      byLevel[n.level].push(n);
    });
    const positioned = [];
    Object.keys(byLevel)
      .sort((a, b) => Number(a) - Number(b))
      .forEach((lvlKey, rowIdx) => {
        const list = byLevel[lvlKey];
        const spacing = 95;
        const startX = 230 - ((list.length - 1) * spacing) / 2;
        list.forEach((n, i) => {
          positioned.push({
            ...n,
            x: startX + i * spacing,
            y: 50 + rowIdx * 95
          });
        });
      });
    return positioned;
  })();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Question Tree Visualizer */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card">
        <div className="card-header">
          <span className="badge badge-indigo">Question Tree Visualizer</span>
          <h3 className="card-title" style={{ marginTop: '8px' }}>
            <GitBranch size={20} color="#818cf8" />
            <span>See Questions Drawn as Square / Circle Family Trees</span>
          </h3>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              className={selectedPreset.id === p.id ? 'btn-primary' : 'btn-secondary'}
              onClick={() => setSelectedPreset(p)}
              style={{ padding: '7px 14px', fontSize: '0.84rem' }}
            >
              {p.title}
            </button>
          ))}
        </div>

        <div style={{ background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
          <AnimatedFamilyTreeSVG
            width={460}
            height={265}
            nodes={selectedPreset.nodes}
            marriages={selectedPreset.marriages}
            siblingLinks={selectedPreset.siblingLinks}
            parentChildLinks={selectedPreset.parentChildLinks}
          />
          <div style={{ textAlign: 'center', marginTop: '10px', fontWeight: 800, color: '#10b981', fontSize: '0.95rem' }}>
            {selectedPreset.answer}
          </div>
        </div>
      </motion.div>

      {/* Custom Family Tree Sandbox */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="glass-card">
        <div className="card-header">
          <span className="badge badge-green">Interactive Sandbox</span>
          <h3 className="card-title" style={{ marginTop: '8px' }}>
            <Users size={20} color="#10b981" />
            <span>Build Your Own Family Tree</span>
          </h3>
          <p className="card-subtitle">
            Add Males (□), Females (○), or Unknown (?) and connect them as Spouse, Sibling, or Child.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center', background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', marginBottom: '18px' }}>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Name"
            style={{ width: '70px', background: 'var(--surface-1)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '7px 10px', fontWeight: 700 }}
          />
          <select
            value={newGender}
            onChange={(e) => setNewGender(e.target.value)}
            style={{ background: 'var(--surface-1)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '7px 10px', fontWeight: 700 }}
          >
            <option value="M">Male (□)</option>
            <option value="F">Female (○)</option>
            <option value="?">Unknown (?)</option>
          </select>
          <select
            value={relType}
            onChange={(e) => setRelType(e.target.value)}
            style={{ background: 'var(--surface-1)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '7px 10px', fontWeight: 700 }}
          >
            <option value="spouse">Married to</option>
            <option value="sibling">Sibling of</option>
            <option value="child">Child of</option>
          </select>
          <select
            value={anchorId}
            onChange={(e) => setAnchorId(e.target.value)}
            style={{ background: 'var(--surface-1)', color: 'var(--text-main)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '7px 10px', fontWeight: 700 }}
          >
            {customNodes.map((n) => (
              <option key={n.id} value={n.id}>{n.label}</option>
            ))}
          </select>
          <button className="btn-primary" onClick={addPerson} style={{ padding: '7px 14px', fontSize: '0.84rem' }}>
            <Plus size={15} /> Add
          </button>
          <button
            className="btn-secondary"
            onClick={() => {
              setCustomNodes([
                { id: 'A', label: 'A', gender: 'M', level: 0 },
                { id: 'B', label: 'B', gender: 'F', level: 0 },
                { id: 'C', label: 'C', gender: 'M', level: 1 }
              ]);
              setCustomMarriages([['A', 'B']]);
              setCustomSiblings([]);
              setCustomPC([{ parents: ['A', 'B'], children: ['C'] }]);
              setAnchorId('A');
            }}
            style={{ padding: '7px 12px', fontSize: '0.84rem' }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>

        <div style={{ background: 'var(--surface-2)', padding: '20px', borderRadius: 'var(--cal-radius-lg)' }}>
          <AnimatedFamilyTreeSVG
            width={460}
            height={280}
            nodes={layoutNodes}
            marriages={customMarriages}
            siblingLinks={customSiblings}
            parentChildLinks={customPC}
          />
        </div>
      </motion.div>
    </div>
  );
}
