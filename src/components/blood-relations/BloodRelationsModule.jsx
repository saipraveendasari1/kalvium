import React, { useState } from 'react';
import { BookOpen, GitBranch, CheckSquare, Users } from 'lucide-react';
import BloodRelationsLecturePage from './BloodRelationsLecturePage';
import BloodRelationsBuilderPage from './BloodRelationsBuilderPage';
import BloodRelationsTestPage from './BloodRelationsTestPage';
import '../calendars/calendars.css';

export default function BloodRelationsModule() {
  const [activeTab, setActiveTab] = useState('lecture'); // 'lecture' | 'builder' | 'tests'

  return (
    <div className="calendars-module">
      <header className="navbar">
        <div className="nav-brand">
          <div className="brand-badge" style={{ background: 'linear-gradient(135deg, #ec4899, #8b5cf6)' }}>
            <Users size={24} />
          </div>
          <div className="brand-text">
            <h1>Aptitude Blood Relations Master</h1>
            <p>Quantitative Aptitude &amp; Reasoning • □ Male, ○ Female, Couples, Siblings &amp; Generations</p>
          </div>
        </div>

        <nav className="nav-links">
          <button className={`nav-tab-btn ${activeTab === 'lecture' ? 'active' : ''}`} onClick={() => setActiveTab('lecture')}>
            <BookOpen size={18} />
            <span>Lecture &amp; Tree Rules</span>
          </button>

          <button className={`nav-tab-btn ${activeTab === 'builder' ? 'active' : ''}`} onClick={() => setActiveTab('builder')}>
            <GitBranch size={18} />
            <span>Family Tree Builder</span>
          </button>

          <button className={`nav-tab-btn ${activeTab === 'tests' ? 'active' : ''}`} onClick={() => setActiveTab('tests')}>
            <CheckSquare size={18} />
            <span>Practice Test (20 Qs)</span>
          </button>
        </nav>
      </header>

      <div>
        {activeTab === 'lecture' && <BloodRelationsLecturePage onOpenBuilder={() => setActiveTab('builder')} />}
        {activeTab === 'builder' && <BloodRelationsBuilderPage />}
        {activeTab === 'tests' && <BloodRelationsTestPage />}
      </div>
    </div>
  );
}
