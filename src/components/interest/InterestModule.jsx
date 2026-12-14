import React, { useState } from 'react';
import { BookOpen, Calculator, CheckSquare, TrendingUp } from 'lucide-react';
import InterestLecturePage from './InterestLecturePage';
import InterestSolverPage from './InterestSolverPage';
import InterestTestPage from './InterestTestPage';
import '../calendars/calendars.css';

export default function InterestModule() {
  const [activeTab, setActiveTab] = useState('lecture'); // 'lecture' | 'solver' | 'tests'

  return (
    <div className="calendars-module">
      <header className="navbar">
        <div className="nav-brand">
          <div className="brand-badge" style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}>
            <TrendingUp size={24} />
          </div>
          <div className="brand-text">
            <h1>Simple &amp; Compound Interest Master</h1>
            <p>Session 09 • Quantitative Aptitude • Growth Charts, Compounding &amp; Difference Shortcuts</p>
          </div>
        </div>

        <nav className="nav-links">
          <button className={`nav-tab-btn ${activeTab === 'lecture' ? 'active' : ''}`} onClick={() => setActiveTab('lecture')}>
            <BookOpen size={18} />
            <span>Lecture &amp; Visuals</span>
          </button>

          <button className={`nav-tab-btn ${activeTab === 'solver' ? 'active' : ''}`} onClick={() => setActiveTab('solver')}>
            <Calculator size={18} />
            <span>SI vs CI Calculator</span>
          </button>

          <button className={`nav-tab-btn ${activeTab === 'tests' ? 'active' : ''}`} onClick={() => setActiveTab('tests')}>
            <CheckSquare size={18} />
            <span>Practice Test (27 Qs)</span>
          </button>
        </nav>
      </header>

      <div>
        {activeTab === 'lecture' && <InterestLecturePage onOpenSolver={() => setActiveTab('solver')} />}
        {activeTab === 'solver' && <InterestSolverPage />}
        {activeTab === 'tests' && <InterestTestPage />}
      </div>
    </div>
  );
}
