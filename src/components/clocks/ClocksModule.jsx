import React, { useState } from 'react';
import { BookOpen, Calculator, CheckSquare, Zap, Clock } from 'lucide-react';
import ClocksLecturePage from './ClocksLecturePage';
import ClocksSolverPage from './ClocksSolverPage';
import ClocksTestPage from './ClocksTestPage';
import ClocksLabPage from './ClocksLabPage';
import '../calendars/calendars.css';

export default function ClocksModule() {
  const [activeTab, setActiveTab] = useState('lecture'); // 'lecture' | 'solver' | 'tests' | 'lab'

  return (
    <div className="calendars-module">
      {/* Module Top Header & Tabs */}
      <header className="navbar">
        <div className="nav-brand">
          <div className="brand-badge" style={{ background: 'linear-gradient(135deg, #0ea5e9, #6366f1)' }}>
            <Clock size={24} />
          </div>
          <div className="brand-text">
            <h1>Aptitude Clocks Master</h1>
            <p>Quantitative Aptitude &amp; Reasoning • Animated Clocks, Angles, Mirrors &amp; Faulty Clocks</p>
          </div>
        </div>

        <nav className="nav-links">
          <button
            className={`nav-tab-btn ${activeTab === 'lecture' ? 'active' : ''}`}
            onClick={() => setActiveTab('lecture')}
          >
            <BookOpen size={18} />
            <span>Lecture &amp; Animations</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'solver' ? 'active' : ''}`}
            onClick={() => setActiveTab('solver')}
          >
            <Calculator size={18} />
            <span>Angle &amp; Mirror Solver</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'tests' ? 'active' : ''}`}
            onClick={() => setActiveTab('tests')}
          >
            <CheckSquare size={18} />
            <span>Practice Test (20 Qs)</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'lab' ? 'active' : ''}`}
            onClick={() => setActiveTab('lab')}
          >
            <Zap size={18} />
            <span>Faulty &amp; Striking Lab</span>
          </button>
        </nav>
      </header>

      {/* Main Pages */}
      <div>
        {activeTab === 'lecture' && (
          <ClocksLecturePage onOpenSolver={() => setActiveTab('solver')} />
        )}
        {activeTab === 'solver' && <ClocksSolverPage />}
        {activeTab === 'tests' && <ClocksTestPage />}
        {activeTab === 'lab' && <ClocksLabPage />}
      </div>
    </div>
  );
}
