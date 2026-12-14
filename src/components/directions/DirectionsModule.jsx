import React, { useState } from 'react';
import { BookOpen, Navigation, CheckSquare, Compass } from 'lucide-react';
import DirectionsLecturePage from './DirectionsLecturePage';
import DirectionsSolverPage from './DirectionsSolverPage';
import DirectionsTestPage from './DirectionsTestPage';
import '../calendars/calendars.css';

export default function DirectionsModule() {
  const [activeTab, setActiveTab] = useState('lecture'); // 'lecture' | 'solver' | 'tests'

  return (
    <div className="calendars-module">
      <header className="navbar">
        <div className="nav-brand">
          <div className="brand-badge" style={{ background: 'linear-gradient(135deg, #10b981, #059669)' }}>
            <Compass size={24} />
          </div>
          <div className="brand-text">
            <h1>Aptitude Direction Sense Master</h1>
            <p>Quantitative Aptitude &amp; Reasoning • Compass, Path Tracing, Shadows &amp; Rotations</p>
          </div>
        </div>

        <nav className="nav-links">
          <button className={`nav-tab-btn ${activeTab === 'lecture' ? 'active' : ''}`} onClick={() => setActiveTab('lecture')}>
            <BookOpen size={18} />
            <span>Lecture &amp; Visuals</span>
          </button>

          <button className={`nav-tab-btn ${activeTab === 'solver' ? 'active' : ''}`} onClick={() => setActiveTab('solver')}>
            <Navigation size={18} />
            <span>Path Tracer Lab</span>
          </button>

          <button className={`nav-tab-btn ${activeTab === 'tests' ? 'active' : ''}`} onClick={() => setActiveTab('tests')}>
            <CheckSquare size={18} />
            <span>Practice Test (20 Qs)</span>
          </button>
        </nav>
      </header>

      <div>
        {activeTab === 'lecture' && <DirectionsLecturePage onOpenSolver={() => setActiveTab('solver')} />}
        {activeTab === 'solver' && <DirectionsSolverPage />}
        {activeTab === 'tests' && <DirectionsTestPage />}
      </div>
    </div>
  );
}
