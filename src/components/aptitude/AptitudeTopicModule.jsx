import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  Compass,
  Sparkles,
  CheckSquare,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Award,
  Filter
} from 'lucide-react';
import '../calendars/calendars.css';

export default function AptitudeTopicModule({
  title,
  subtitle,
  badgeText,
  accentGradient = 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  icon: Icon,
  introduction = null,
  lectureSections = [],
  visualizer: VisualizerComponent = null,
  questions = []
}) {
  const [activeTab, setActiveTab] = useState('intro'); // 'intro' | 'lecture' | 'lab' | 'tests'
  const [activeSection, setActiveSection] = useState(lectureSections[0]?.id || 's1');

  // Test state
  const [testState, setTestState] = useState('setup');
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [testQuestions, setTestQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showInstantFeedback, setShowInstantFeedback] = useState(true);

  const topics = ['All', ...Array.from(new Set(questions.map((q) => q.topic)))];

  const startTest = () => {
    const pool = selectedTopic === 'All' ? questions : questions.filter((q) => q.topic === selectedTopic);
    setTestQuestions(pool);
    setCurrentIndex(0);
    setAnswers({});
    setTestState('running');
  };

  const finishTest = () => {
    setTestState('results');
    const score = testQuestions.reduce((acc, q) => (answers[q.id] === q.answerIndex ? acc + 1 : acc), 0);
    if (testQuestions.length > 0 && score / testQuestions.length >= 0.7) {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
  };

  const currentSecObj = lectureSections.find((s) => s.id === activeSection) || lectureSections[0];

  return (
    <div className="calendars-module">
      <header className="navbar">
        <div className="nav-brand">
          <div className="brand-badge" style={{ background: accentGradient }}>
            {Icon && <Icon size={24} />}
          </div>
          <div className="brand-text">
            <h1>{title}</h1>
            <p>{subtitle}</p>
          </div>
        </div>

        <nav className="nav-links">
          <button className={`nav-tab-btn ${activeTab === 'intro' ? 'active' : ''}`} onClick={() => setActiveTab('intro')}>
            <Compass size={18} />
            <span>Concept Introduction</span>
          </button>

          <button className={`nav-tab-btn ${activeTab === 'lecture' ? 'active' : ''}`} onClick={() => setActiveTab('lecture')}>
            <BookOpen size={18} />
            <span>Lecture &amp; Shortcuts</span>
          </button>

          {VisualizerComponent && (
            <button className={`nav-tab-btn ${activeTab === 'lab' ? 'active' : ''}`} onClick={() => setActiveTab('lab')}>
              <Sparkles size={18} />
              <span>Interactive Lab</span>
            </button>
          )}

          <button className={`nav-tab-btn ${activeTab === 'tests' ? 'active' : ''}`} onClick={() => setActiveTab('tests')}>
            <CheckSquare size={18} />
            <span>Practice Test ({questions.length} Qs)</span>
          </button>
        </nav>
      </header>

      {/* CONCEPT INTRODUCTION TAB */}
      {activeTab === 'intro' && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-card" style={{ background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(16, 185, 129, 0.08))' }}>
            <div className="badge badge-indigo" style={{ marginBottom: '10px' }}>Concept Introduction</div>
            <h2 style={{ fontSize: '1.55rem', fontWeight: 800, marginBottom: '10px' }}>What is {title}?</h2>
            <p style={{ fontSize: '0.96rem', color: 'var(--text-main)', lineHeight: 1.7, maxWidth: '820px' }}>
              {introduction?.overview || `${title} is a core placement & competitive exam topic. ${subtitle}. Mastering the underlying pattern and shortcut formulas allows you to solve questions accurately in under 30 seconds.`}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' }}>
            <div className="glass-card" style={{ marginBottom: 0 }}>
              <span className="badge badge-green">Step 1 • Identify</span>
              <h4 style={{ fontWeight: 800, margin: '10px 0 6px' }}>Spot the Question Type</h4>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Read the given values and identify which formula or visual rule from {title} applies before calculating.
              </p>
            </div>
            <div className="glass-card" style={{ marginBottom: 0 }}>
              <span className="badge badge-amber">Step 2 • Visualize</span>
              <h4 style={{ fontWeight: 800, margin: '10px 0 6px' }}>Use Shortcuts &amp; Labs</h4>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                {VisualizerComponent
                  ? 'Use the Interactive Lab tab to see how changing inputs affects the result in real time.'
                  : 'Break the problem into small, structured steps using the Lecture & Shortcuts tab.'}
              </p>
            </div>
            <div className="glass-card" style={{ marginBottom: 0 }}>
              <span className="badge badge-indigo">Step 3 • Practice</span>
              <h4 style={{ fontWeight: 800, margin: '10px 0 6px' }}>Test Yourself ({questions.length} Qs)</h4>
              <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
                Practice all {questions.length} exam-style questions with instant feedback and step-by-step explanations.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={() => setActiveTab('lecture')}>
              <span>Go to Lecture &amp; Shortcuts</span>
              <ChevronRight size={17} />
            </button>
            {VisualizerComponent && (
              <button className="btn-secondary" onClick={() => setActiveTab('lab')}>
                <Sparkles size={16} />
                <span>Open Interactive Lab</span>
              </button>
            )}
            <button className="btn-secondary" onClick={() => setActiveTab('tests')}>
              <CheckSquare size={16} />
              <span>Start Practice Test</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* LECTURE TAB */}
      {activeTab === 'lecture' && (
        <div>
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="glass-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <div>
                <div className="badge badge-indigo" style={{ marginBottom: '8px' }}>{badgeText}</div>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 800, marginBottom: '4px' }}>{title} — Key Formulas &amp; Tricks</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{subtitle}</p>
              </div>
              {VisualizerComponent && (
                <button className="btn-primary" onClick={() => setActiveTab('lab')}>
                  <span>Try Interactive Lab</span>
                  <ChevronRight size={18} />
                </button>
              )}
            </div>
          </motion.div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '24px', alignItems: 'start' }}>
            <div className="glass-card" style={{ padding: '16px', maxWidth: '320px', width: '100%' }}>
              <div style={{ fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.8px', color: 'var(--text-muted)', fontWeight: 800, marginBottom: '12px', paddingLeft: '8px' }}>
                Lesson Modules
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {lectureSections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSection(s.id)}
                    style={{
                      background: activeSection === s.id ? accentGradient : 'transparent',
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

            <div style={{ gridColumn: 'span 2', minWidth: 0 }}>
              <AnimatePresence mode="wait">
                {currentSecObj && (
                  <motion.div
                    key={currentSecObj.id}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    className="glass-card"
                  >
                    <div className="card-header">
                      <span className="badge badge-amber">{currentSecObj.badge}</span>
                      <h3 className="card-title" style={{ marginTop: '8px' }}>{currentSecObj.title}</h3>
                      <p className="card-subtitle">{currentSecObj.summary}</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {currentSecObj.points.map((pt, i) => (
                        <div key={i} className="mono" style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', borderLeft: '4px solid var(--accent-indigo)', fontSize: '0.86rem', lineHeight: 1.7 }}>
                          <strong>{pt.heading}:</strong> {pt.detail}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}

      {/* INTERACTIVE LAB TAB */}
      {activeTab === 'lab' && VisualizerComponent && <VisualizerComponent />}

      {/* PRACTICE TEST TAB */}
      {activeTab === 'tests' && (
        <div>
          {testState === 'setup' && (
            <div className="glass-card" style={{ maxWidth: '760px', margin: '0 auto' }}>
              <div className="card-header">
                <span className="badge badge-indigo">{questions.length} Exam Questions</span>
                <h3 className="card-title" style={{ marginTop: '8px' }}>{title} Practice Test</h3>
                <p className="card-subtitle">Practice all questions from your slides with instant step-by-step explanations.</p>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <Filter size={14} /> <span>Filter by Topic:</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {topics.map((t) => (
                    <button key={t} className={selectedTopic === t ? 'btn-primary' : 'btn-secondary'} onClick={() => setSelectedTopic(t)} style={{ padding: '7px 14px', fontSize: '0.84rem' }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '22px', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>
                <input type="checkbox" checked={showInstantFeedback} onChange={(e) => setShowInstantFeedback(e.target.checked)} />
                <span>Show instant explanation after selecting an option</span>
              </label>

              <button className="btn-primary" onClick={startTest}>
                <Sparkles size={16} />
                <span>
                  Start Practice Test ({selectedTopic === 'All' ? questions.length : questions.filter((q) => q.topic === selectedTopic).length} Questions)
                </span>
              </button>
            </div>
          )}

          {testState === 'results' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="glass-card" style={{ textAlign: 'center' }}>
                <Award size={44} color="#f59e0b" style={{ margin: '0 auto 10px' }} />
                <h2 style={{ fontSize: '1.7rem', fontWeight: 800 }}>
                  Score: {testQuestions.reduce((acc, q) => (answers[q.id] === q.answerIndex ? acc + 1 : acc), 0)} / {testQuestions.length} (
                  {Math.round((testQuestions.reduce((acc, q) => (answers[q.id] === q.answerIndex ? acc + 1 : acc), 0) / testQuestions.length) * 100)}%)
                </h2>
                <p style={{ color: 'var(--text-muted)', margin: '8px 0 18px' }}>Review every question and explanation below.</p>
                <button className="btn-primary" onClick={() => setTestState('setup')}>
                  <RotateCcw size={16} /> <span>Retake Test</span>
                </button>
              </div>

              {testQuestions.map((q, idx) => {
                const userAns = answers[q.id];
                const isCorrect = userAns === q.answerIndex;
                return (
                  <div key={q.id} className="glass-card" style={{ borderColor: isCorrect ? 'rgba(63, 185, 80, 0.4)' : 'rgba(248, 81, 73, 0.4)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <span className="badge badge-indigo">{q.topic}</span>
                      {isCorrect ? (
                        <span style={{ color: 'var(--accent-green-bright)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}>
                          <CheckCircle2 size={16} /> Correct
                        </span>
                      ) : (
                        <span style={{ color: 'var(--accent-red)', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '0.85rem' }}>
                          <XCircle size={16} /> Incorrect
                        </span>
                      )}
                    </div>
                    <div style={{ fontWeight: 700, marginBottom: '10px' }}>Q{idx + 1}. {q.question}</div>
                    <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                      Your Answer: <strong>{userAns !== undefined ? q.options[userAns] : 'Not answered'}</strong> • Correct:{' '}
                      <strong style={{ color: 'var(--accent-green-bright)' }}>{q.options[q.answerIndex]}</strong>
                    </div>
                    <div className="mono" style={{ background: 'var(--surface-2)', padding: '12px', borderRadius: 'var(--cal-radius-sm)', fontSize: '0.82rem' }}>
                      {q.explanation}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {testState === 'running' && testQuestions[currentIndex] && (() => {
            const q = testQuestions[currentIndex];
            const chosen = answers[q.id];
            const hasAnswered = chosen !== undefined;
            return (
              <div className="glass-card" style={{ maxWidth: '820px', margin: '0 auto' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                  <span className="badge badge-indigo">Question {currentIndex + 1} of {testQuestions.length} • {q.topic}</span>
                  <button className="btn-secondary" onClick={finishTest} style={{ padding: '6px 14px', fontSize: '0.82rem' }}>Finish &amp; View Score</button>
                </div>

                <h3 style={{ fontSize: '1.12rem', fontWeight: 700, marginBottom: '18px', lineHeight: 1.5 }}>{q.question}</h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '18px' }}>
                  {q.options.map((opt, idx) => {
                    const isSelected = chosen === idx;
                    const isCorrect = idx === q.answerIndex;
                    let border = '1px solid var(--border-color)';
                    let bg = 'var(--surface-2)';

                    if (showInstantFeedback && hasAnswered) {
                      if (isCorrect) { border = '1.5px solid var(--accent-green-bright)'; bg = 'rgba(63, 185, 80, 0.14)'; }
                      else if (isSelected) { border = '1.5px solid var(--accent-red)'; bg = 'rgba(248, 81, 73, 0.14)'; }
                    } else if (isSelected) {
                      border = '1.5px solid var(--accent-indigo)';
                      bg = 'rgba(99, 102, 241, 0.16)';
                    }

                    return (
                      <button
                        key={idx}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: idx }))}
                        style={{ background: bg, border, color: 'var(--text-main)', padding: '14px 16px', borderRadius: 'var(--cal-radius-md)', textAlign: 'left', fontWeight: 600, fontSize: '0.92rem', cursor: 'pointer' }}
                      >
                        {String.fromCharCode(65 + idx)}. {opt}
                      </button>
                    );
                  })}
                </div>

                {showInstantFeedback && hasAnswered && (
                  <div className="mono" style={{ background: 'var(--surface-2)', padding: '14px', borderRadius: 'var(--cal-radius-md)', borderLeft: `4px solid ${chosen === q.answerIndex ? 'var(--accent-green-bright)' : 'var(--accent-amber)'}`, fontSize: '0.84rem', marginBottom: '18px' }}>
                    <strong>Explanation:</strong> {q.explanation}
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <button className="btn-secondary" disabled={currentIndex === 0} onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))} style={{ opacity: currentIndex === 0 ? 0.5 : 1 }}>
                    <ChevronLeft size={16} /> <span>Previous</span>
                  </button>
                  {currentIndex < testQuestions.length - 1 ? (
                    <button className="btn-primary" onClick={() => setCurrentIndex((i) => i + 1)}>
                      <span>Next</span> <ChevronRight size={16} />
                    </button>
                  ) : (
                    <button className="btn-primary" onClick={finishTest}>
                      <span>Submit Test</span> <CheckCircle2 size={16} />
                    </button>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
