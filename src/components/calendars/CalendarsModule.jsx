import React, { useState } from 'react';
import { BookOpen, Calculator, CheckSquare, Sparkles, Calendar } from 'lucide-react';
import LecturePage from './LecturePage';
import CalculationPage from './CalculationPage';
import TestPage from './TestPage';
import ModuloPlayground from './ModuloPlayground';
import './calendars.css';

export default function CalendarsModule() {
  const [activeTab, setActiveTab] = useState('lecture'); // 'lecture' | 'calculation' | 'tests' | 'modulo'

  return (
    <div className="calendars-module">
      {/* Module Top Header & Tabs */}
      <header className="navbar">
        <div className="nav-brand">
          <div className="brand-badge">
            <Calendar size={24} />
          </div>
          <div className="brand-text">
            <h1>Aptitude Calendar Master</h1>
            <p>Quantitative Aptitude &amp; Reasoning • Calendar Concepts, Modulo &amp; Exams</p>
          </div>
        </div>

        <nav className="nav-links">
          <button
            className={`nav-tab-btn ${activeTab === 'lecture' ? 'active' : ''}`}
            onClick={() => setActiveTab('lecture')}
          >
            <BookOpen size={18} />
            <span>Lecture Notes</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'calculation' ? 'active' : ''}`}
            onClick={() => setActiveTab('calculation')}
          >
            <Calculator size={18} />
            <span>Date &amp; Modulo Solver</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'tests' ? 'active' : ''}`}
            onClick={() => setActiveTab('tests')}
          >
            <CheckSquare size={18} />
            <span>Practice Test &amp; Mistakes</span>
          </button>

          <button
            className={`nav-tab-btn ${activeTab === 'modulo' ? 'active' : ''}`}
            onClick={() => setActiveTab('modulo')}
          >
            <Sparkles size={18} />
            <span>Mod 7 &amp; 4 Lab</span>
          </button>
        </nav>
      </header>

      {/* Main Pages */}
      <div>
        {activeTab === 'lecture' && (
          <LecturePage onOpenCalculator={() => setActiveTab('calculation')} />
        )}

        {activeTab === 'calculation' && <CalculationPage />}

        {activeTab === 'tests' && <TestPage />}

        {activeTab === 'modulo' && <ModuloPlayground />}
      </div>
    </div>
  );
}
