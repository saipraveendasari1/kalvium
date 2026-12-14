import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import {
  CheckSquare,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronRight,
  ChevronLeft,
  Award,
  Sparkles,
  Filter
} from 'lucide-react';
import clockQuestions from '../../data/clockQuestions.json';

export default function ClocksTestPage() {
  const [testState, setTestState] = useState('setup'); // 'setup' | 'running' | 'results'
  const [selectedTopic, setSelectedTopic] = useState('All');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showInstantFeedback, setShowInstantFeedback] = useState(true);

  const topics = ['All', 'Mirror Image', 'Angle', 'Reflex Angle', 'Special Positions', 'Striking Clock', 'Faulty Clock'];

  const startTest = () => {
    const pool = selectedTopic === 'All'
      ? clockQuestions
      : clockQuestions.filter((q) => q.topic === selectedTopic);
    setQuestions(pool);
    setCurrentIndex(0);
    setAnswers({});
    setTestState('running');
  };

  const handleSelectOption = (qId, optIndex) => {
    setAnswers((prev) => ({ ...prev, [qId]: optIndex }));
  };

  const finishTest = () => {
    setTestState('results');
    const score = questions.reduce((acc, q) => (answers[q.id] === q.answerIndex ? acc + 1 : acc), 0);
    if (questions.length > 0 && score / questions.length >= 0.7) {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
  };

  if (testState === 'setup') {
    return (
      <div className="glass-card" style={{ maxWidth: '760px', margin: '0 auto' }}>
        <div className="card-header">
          <span className="badge badge-indigo">20 Exam Questions</span>
          <h3 className="card-title" style={{ marginTop: '8px' }}>
            <CheckSquare size={22} color="#818cf8" />
            <span>Clocks Practice Test &amp; Step-by-Step Solutions</span>
          </h3>
          <p className="card-subtitle">
            Practice all 20 questions from the Clocks lesson, or filter by a specific concept.
          </p>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Filter size={14} />
            <span>Filter by Topic:</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {topics.map((t) => (
              <button
                key={t}
                className={selectedTopic === t ? 'btn-primary' : 'btn-secondary'}
                onClick={() => setSelectedTopic(t)}
                style={{ padding: '7px 14px', fontSize: '0.84rem' }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '22px', fontSize: '0.88rem', fontWeight: 600, cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={showInstantFeedback}
            onChange={(e) => setShowInstantFeedback(e.target.checked)}
          />
          <span>Show instant explanation after selecting an option</span>
        </label>

        <button className="btn-primary" onClick={startTest}>
          <Sparkles size={16} />
          <span>
            Start Practice Test (
            {selectedTopic === 'All'
              ? clockQuestions.length
              : clockQuestions.filter((q) => q.topic === selectedTopic).length}{' '}
            Questions)
          </span>
        </button>
      </div>
    );
  }

  if (testState === 'results') {
    const score = questions.reduce((acc, q) => (answers[q.id] === q.answerIndex ? acc + 1 : acc), 0);
    const pct = Math.round((score / questions.length) * 100);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div className="glass-card" style={{ textAlign: 'center' }}>
          <Award size={44} color="#f59e0b" style={{ margin: '0 auto 10px' }} />
          <h2 style={{ fontSize: '1.7rem', fontWeight: 800 }}>
            Score: {score} / {questions.length} ({pct}%)
          </h2>
          <p style={{ color: 'var(--text-muted)', margin: '8px 0 18px' }}>
            Review every question and step-by-step solution below.
          </p>
          <button className="btn-primary" onClick={() => setTestState('setup')}>
            <RotateCcw size={16} />
            <span>Retake Test</span>
          </button>
        </div>

        {questions.map((q, idx) => {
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
              <div style={{ fontWeight: 700, marginBottom: '10px' }}>
                Q{idx + 1}. {q.question}
              </div>
              <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                Your Answer: <strong>{userAns !== undefined ? q.options[userAns] : 'Not answered'}</strong> • Correct Answer:{' '}
                <strong style={{ color: 'var(--accent-green-bright)' }}>{q.options[q.answerIndex]}</strong>
              </div>
              <div className="mono" style={{ background: 'var(--surface-2)', padding: '12px', borderRadius: 'var(--cal-radius-sm)', fontSize: '0.82rem' }}>
                {q.explanation}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  const q = questions[currentIndex];
  const chosen = answers[q.id];
  const hasAnswered = chosen !== undefined;

  return (
    <div className="glass-card" style={{ maxWidth: '820px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
        <span className="badge badge-indigo">
          Question {currentIndex + 1} of {questions.length} • {q.topic}
        </span>
        <button className="btn-secondary" onClick={finishTest} style={{ padding: '6px 14px', fontSize: '0.82rem' }}>
          Finish &amp; View Score
        </button>
      </div>

      <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '18px', lineHeight: 1.5 }}>
        {q.question}
      </h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px', marginBottom: '18px' }}>
        {q.options.map((opt, idx) => {
          const isSelected = chosen === idx;
          const isCorrect = idx === q.answerIndex;
          let border = '1px solid var(--border-color)';
          let bg = 'var(--surface-2)';

          if (showInstantFeedback && hasAnswered) {
            if (isCorrect) {
              border = '1.5px solid var(--accent-green-bright)';
              bg = 'rgba(63, 185, 80, 0.14)';
            } else if (isSelected) {
              border = '1.5px solid var(--accent-red)';
              bg = 'rgba(248, 81, 73, 0.14)';
            }
          } else if (isSelected) {
            border = '1.5px solid var(--accent-indigo)';
            bg = 'rgba(99, 102, 241, 0.16)';
          }

          return (
            <button
              key={idx}
              onClick={() => handleSelectOption(q.id, idx)}
              style={{
                background: bg,
                border,
                color: 'var(--text-main)',
                padding: '14px 16px',
                borderRadius: 'var(--cal-radius-md)',
                textAlign: 'left',
                fontWeight: 600,
                fontSize: '0.92rem',
                cursor: 'pointer'
              }}
            >
              {String.fromCharCode(65 + idx)}. {opt}
            </button>
          );
        })}
      </div>

      {showInstantFeedback && hasAnswered && (
        <div
          className="mono"
          style={{
            background: 'var(--surface-2)',
            padding: '14px',
            borderRadius: 'var(--cal-radius-md)',
            borderLeft: `4px solid ${chosen === q.answerIndex ? 'var(--accent-green-bright)' : 'var(--accent-amber)'}`,
            fontSize: '0.84rem',
            marginBottom: '18px'
          }}
        >
          <strong>Explanation:</strong> {q.explanation}
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          className="btn-secondary"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          style={{ opacity: currentIndex === 0 ? 0.5 : 1 }}
        >
          <ChevronLeft size={16} />
          <span>Previous</span>
        </button>

        {currentIndex < questions.length - 1 ? (
          <button className="btn-primary" onClick={() => setCurrentIndex((i) => i + 1)}>
            <span>Next</span>
            <ChevronRight size={16} />
          </button>
        ) : (
          <button className="btn-primary" onClick={finishTest}>
            <span>Submit Test</span>
            <CheckCircle2 size={16} />
          </button>
        )}
      </div>
    </div>
  );
}
