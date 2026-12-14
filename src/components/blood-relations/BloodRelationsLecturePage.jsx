import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, ChevronRight, Sparkles, GitBranch, MessageSquareQuote, HelpCircle } from 'lucide-react';
import AnimatedFamilyTreeSVG from './AnimatedFamilyTreeSVG';

export default function BloodRelationsLecturePage({ onOpenBuilder }) {
  const [activeSection, setActiveSection] = useState('notation');
  const [puzzleStep, setPuzzleStep] = useState(3);
  const [selectedGenNode, setSelectedGenNode] = useState('Self');

  const sections = [
    { id: 'notation', label: '1. Square / Circle Tree Notation' },
    { id: 'generations', label: '2. 3-Generation Relation Map' },
    { id: 'puzzle', label: '3. Step-by-Step Puzzle (6 Members)' },
    { id: 'pointing', label: '4. Pointing / "Only Son" Decoder' },
    { id: 'counting', label: '5. Counting & Gender Traps' }
  ];

  const genRelations = {
    GP_M: 'Grandfather (Male □, 2 levels up)',
    GP_F: 'Grandmother (Female ○, 2 levels up)',
    Dad: 'Father (Male □, 1 level up)',
    Mom: 'Mother (Female ○, 1 level up)',
    Uncle: 'Uncle / Father\'s Brother (Male □, same level as Father)',
    Self: 'You / Reference Person (Center)',
    Sis: 'Sister (Female ○, same level connected by horizontal line)',
    Son: 'Son (Male □, 1 level down)'
  };

  return (
    <div>
      {/* Top Banner */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
        style={{
          background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.14), rgba(59, 130, 246, 0.12))',
          borderColor: 'rgba(236, 72, 153, 0.32)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <div className="badge badge-indigo" style={{ marginBottom: '8px' }}>
              □ Male • ○ Female • ♥ Married • — Siblings • │ Parent/Child
            </div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '6px' }}>
              Blood Relations: Family Tree Method
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', maxWidth: '750px' }}>
              Solve any blood relation puzzle in seconds using visual Family Trees: Squares for Males, Circles for Females, couples joined together, siblings on the same level, and parents/children connected vertically.
            </p>
          </div>

          <button className="btn-primary" onClick={onOpenBuilder}>
            <span>Open Tree Builder</span>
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
                  background: activeSection === s.id ? 'linear-gradient(135deg, #ec4899, #8b5cf6)' : 'transparent',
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
            {/* 1. NOTATION KEY */}
            {activeSection === 'notation' && (
              <motion.div key="notation" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-indigo">Your Visual Rulebook</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>1. Standard Family Tree Symbols</h3>
                  <p className="card-subtitle">
                    Every complex word problem becomes crystal clear once you draw it with these 5 simple rules.
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '12px', marginBottom: '20px' }}>
                  <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid #3b82f6' }}>
                    <strong style={{ color: '#3b82f6' }}>□ Square = Male</strong>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>Father, Son, Brother, Husband, Uncle, Grandfather</p>
                  </div>
                  <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid #ec4899' }}>
                    <strong style={{ color: '#ec4899' }}>○ Circle = Female</strong>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>Mother, Daughter, Sister, Wife, Aunt, Grandmother</p>
                  </div>
                  <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid #f43f5e' }}>
                    <strong style={{ color: '#f43f5e' }}>□ ♥ ○ = Married Couple</strong>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>Marked together on the same level with a double bond</p>
                  </div>
                  <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid #10b981' }}>
                    <strong style={{ color: '#10b981' }}>— Siblings / │ Parent-Child</strong>
                    <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '4px' }}>Siblings stay at the same level; parents sit above children</p>
                  </div>
                </div>

                <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-lg)' }}>
                  <AnimatedFamilyTreeSVG
                    width={420}
                    height={200}
                    nodes={[
                      { id: 'K', label: 'K', gender: 'M', x: 150, y: 50, sub: 'Father □' },
                      { id: 'T', label: 'T', gender: 'F', x: 270, y: 50, sub: 'Mother ○' },
                      { id: 'D', label: 'D', gender: 'M', x: 110, y: 150, sub: 'Brother □' },
                      { id: 'M', label: 'M', gender: 'M', x: 210, y: 150, sub: 'Brother □' },
                      { id: 'B', label: 'B', gender: '?', x: 310, y: 150, sub: 'Unknown ?', highlight: true }
                    ]}
                    marriages={[['K', 'T']]}
                    parentChildLinks={[{ parents: ['K', 'T'], children: ['D', 'M', 'B'] }]}
                  />
                  <div style={{ textAlign: 'center', fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: '6px' }}>
                    Example (Q1): K (□) &amp; T (○) are married. D (□), M (□), and B (?) are siblings below them. Since B&apos;s gender is unknown → <strong>Cannot be determined</strong>!
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. GENERATIONS */}
            {activeSection === 'generations' && (
              <motion.div key="generations" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-green">Interactive Map</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>2. 3-Generation Family Tree</h3>
                  <p className="card-subtitle">Click any Square or Circle below to see its exact relationship to Self.</p>
                </div>

                <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-lg)' }}>
                  <AnimatedFamilyTreeSVG
                    width={460}
                    height={310}
                    onNodeClick={(n) => setSelectedGenNode(n.id)}
                    nodes={[
                      { id: 'GP_M', label: 'GF', gender: 'M', x: 170, y: 40, highlight: selectedGenNode === 'GP_M' },
                      { id: 'GP_F', label: 'GM', gender: 'F', x: 290, y: 40, highlight: selectedGenNode === 'GP_F' },
                      { id: 'Uncle', label: 'Unc', gender: 'M', x: 90, y: 135, highlight: selectedGenNode === 'Uncle' },
                      { id: 'Dad', label: 'Dad', gender: 'M', x: 210, y: 135, highlight: selectedGenNode === 'Dad' },
                      { id: 'Mom', label: 'Mom', gender: 'F', x: 330, y: 135, highlight: selectedGenNode === 'Mom' },
                      { id: 'Self', label: 'You', gender: 'M', x: 210, y: 225, highlight: selectedGenNode === 'Self' },
                      { id: 'Sis', label: 'Sis', gender: 'F', x: 320, y: 225, highlight: selectedGenNode === 'Sis' },
                      { id: 'Son', label: 'Son', gender: 'M', x: 210, y: 285, highlight: selectedGenNode === 'Son' }
                    ]}
                    marriages={[['GP_M', 'GP_F'], ['Dad', 'Mom']]}
                    parentChildLinks={[
                      { parents: ['GP_M', 'GP_F'], children: ['Uncle', 'Dad'] },
                      { parents: ['Dad', 'Mom'], children: ['Self', 'Sis'] },
                      { parents: ['Self'], children: ['Son'] }
                    ]}
                  />
                  <div style={{ textAlign: 'center', marginTop: '10px', fontWeight: 700, color: '#10b981' }}>
                    Selected: {genRelations[selectedGenNode]}
                  </div>
                </div>
              </motion.div>
            )}

            {/* 3. PUZZLE WALKTHROUGH */}
            {activeSection === 'puzzle' && (
              <motion.div key="puzzle" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-amber">Q10–Q13 Walkthrough</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>3. Building the 6-Person Family Tree Step by Step</h3>
                  <p className="card-subtitle">
                    &ldquo;P is grandmother of M &amp; mother of N. R is granddaughter of Q. O is wife of N &amp; mother of R.&rdquo;
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '16px' }}>
                  {[1, 2, 3].map((st) => (
                    <button key={st} className={puzzleStep === st ? 'btn-primary' : 'btn-secondary'} onClick={() => setPuzzleStep(st)} style={{ padding: '7px 14px', fontSize: '0.84rem' }}>
                      Step {st}
                    </button>
                  ))}
                </div>

                <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-lg)' }}>
                  <AnimatedFamilyTreeSVG
                    width={420}
                    height={250}
                    nodes={[
                      { id: 'P', label: 'P', gender: 'F', x: 150, y: 45, sub: 'Grandmother ○' },
                      ...(puzzleStep >= 2 ? [{ id: 'Q', label: 'Q', gender: 'M', x: 270, y: 45, sub: 'Grandfather □' }] : []),
                      { id: 'N', label: 'N', gender: 'M', x: 150, y: 135, sub: 'Father □' },
                      ...(puzzleStep >= 2 ? [{ id: 'O', label: 'O', gender: 'F', x: 270, y: 135, sub: 'Mother ○' }] : []),
                      ...(puzzleStep >= 3
                        ? [
                            { id: 'M', label: 'M', gender: '?', x: 150, y: 220, sub: 'Gender ?' },
                            { id: 'R', label: 'R', gender: 'F', x: 270, y: 220, sub: 'Daughter ○' }
                          ]
                        : [])
                    ]}
                    marriages={[...(puzzleStep >= 2 ? [['P', 'Q'], ['N', 'O']] : [])]}
                    parentChildLinks={[
                      { parents: puzzleStep >= 2 ? ['P', 'Q'] : ['P'], children: ['N'] },
                      ...(puzzleStep >= 3 ? [{ parents: ['N', 'O'], children: ['M', 'R'] }] : [])
                    ]}
                  />
                </div>
              </motion.div>
            )}

            {/* 4. POINTING DECODER */}
            {activeSection === 'pointing' && (
              <motion.div key="pointing" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-indigo">Backwards Trick</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>4. Pointing Questions: Break from &ldquo;My / Your&rdquo;</h3>
                  <p className="card-subtitle">
                    Always start decoding from the word <strong>MY</strong> or <strong>YOUR</strong> and work backwards step by step!
                  </p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)' }}>
                    <strong>Example (Q14 — Devika):</strong> &ldquo;Sister of the son of the <em>wife of my husband</em>.&rdquo;
                    <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--accent-green-bright)', marginTop: '6px' }}>
                      1. Wife of my husband = Devika (○) → 2. Son of Devika = Devika&apos;s Son (□) → 3. Sister of Son = Devika&apos;s Daughter (○)!
                    </div>
                  </div>
                  <div style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)' }}>
                    <strong>Example (Q16 — Man):</strong> &ldquo;Her husband is the <em>only son of my mother</em>.&rdquo;
                    <div className="mono" style={{ fontSize: '0.84rem', color: 'var(--accent-green-bright)', marginTop: '6px' }}>
                      1. Only son of my mother = The Man himself (□) → 2. Her husband = The Man → Lady is his Wife (○)!
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 5. COUNTING */}
            {activeSection === 'counting' && (
              <motion.div key="counting" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} className="glass-card">
                <div className="card-header">
                  <span className="badge badge-red">Common Traps</span>
                  <h3 className="card-title" style={{ marginTop: '8px' }}>5. Counting Members &amp; Unknown Gender Traps</h3>
                  <p className="card-subtitle">
                    Never assume gender from a name (e.g., &ldquo;B&rdquo;, &ldquo;M&rdquo;, &ldquo;Sunny&rdquo;) unless explicitly stated!
                  </p>
                </div>

                <div style={{ background: 'var(--surface-2)', padding: '16px', borderRadius: 'var(--cal-radius-md)', fontSize: '0.88rem', lineHeight: 1.7 }}>
                  <strong>Q19 Family Count:</strong> Husband (□) + Wife (○) + 3 Sons (3 □) + 3 Wives (3 ○) + 2 Daughters (2 ○)
                  <div className="mono" style={{ color: '#ec4899', fontWeight: 800, marginTop: '6px' }}>
                    Total Females (Circles ○) = 1 + 3 + 2 = 6 Females!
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
