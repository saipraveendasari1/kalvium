import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon, Terminal, Server, Layers, Sparkles } from 'lucide-react';

export default function Header({
  theme,
  toggleTheme,
  activeTab,
  setActiveTab,
  completedSteps,
  totalSteps,
  activeSubject = 'devops',
  setActiveSubject = () => {}
}) {
  const progressPercent = Math.round((completedSteps.size / totalSteps) * 100);

  const navItems = [
    { id: 'lab1', label: 'Lab 1' },
    { id: 'lab2', label: 'Lab 2' },
    { id: 'lab3', label: 'Lab 3' },
    { id: 'lab4', label: 'Lab 4' },
    { id: 'lab5', label: 'Lab 5' },
    { id: 'simulator', label: 'Simulator' }
  ];

  return (
    <motion.header
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        backgroundColor: theme === 'dark' ? 'rgba(8, 12, 22, 0.85)' : 'rgba(244, 246, 251, 0.85)',
        borderBottom: '1px solid var(--border-medium)',
        transition: 'background-color 0.3s ease'
      }}
    >
      <div
        className="content-wrapper"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '12px 24px',
          gap: '16px'
        }}
      >
        {/* Brand */}
        <motion.div
          whileHover={{ scale: 1.02 }}
          style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
          onClick={() => {
            if (activeSubject === 'devops') {
              setActiveTab('lab1');
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: activeSubject === 'devops' 
                ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' 
                : 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: activeSubject === 'devops' 
                ? '0 4px 18px rgba(59, 130, 246, 0.45)' 
                : '0 4px 18px rgba(139, 92, 246, 0.45)',
              color: '#ffffff',
              transition: 'background 0.3s ease'
            }}
          >
            {activeSubject === 'devops' ? <Terminal size={20} strokeWidth={2.5} /> : <Layers size={20} strokeWidth={2.5} />}
          </div>
          <div>
            <div style={{ fontSize: '17px', fontWeight: 800, letterSpacing: '-0.02em', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>{activeSubject === 'devops' ? 'DevOps Lab' : 'Others Subject'}</span>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '2px 8px',
                  borderRadius: '9999px',
                  background: activeSubject === 'devops' ? 'rgba(59, 130, 246, 0.15)' : 'rgba(139, 92, 246, 0.15)',
                  color: activeSubject === 'devops' ? 'var(--primary)' : '#a78bfa',
                  border: '1px solid var(--border-accent)'
                }}
              >
                {activeSubject === 'devops' ? 'v2.580.1' : 'Workspace'}
              </span>
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-dim)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Server size={12} />
              <span>{activeSubject === 'devops' ? 'Jenkins • localhost:8000' : 'Subject Hub • Ready'}</span>
            </div>
          </div>
        </motion.div>

        {/* Center: Subject Switcher & Lab Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          {/* Top-level Subject Switcher Pills in Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              background: 'var(--bg-card)',
              padding: '3px',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border-medium)',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <button
              onClick={() => setActiveSubject('devops')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: activeSubject === 'devops' 
                  ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' 
                  : 'transparent',
                color: activeSubject === 'devops' ? '#ffffff' : 'var(--text-muted)',
                fontWeight: activeSubject === 'devops' ? 800 : 600,
                fontSize: '12.5px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: activeSubject === 'devops' ? '0 2px 10px rgba(59, 130, 246, 0.4)' : 'none'
              }}
            >
              <Terminal size={14} />
              <span>DevOps</span>
            </button>

            <button
              onClick={() => setActiveSubject('others')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: 'none',
                background: activeSubject === 'others' 
                  ? 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)' 
                  : 'transparent',
                color: activeSubject === 'others' ? '#ffffff' : 'var(--text-muted)',
                fontWeight: activeSubject === 'others' ? 800 : 600,
                fontSize: '12.5px',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                boxShadow: activeSubject === 'others' ? '0 2px 10px rgba(139, 92, 246, 0.4)' : 'none'
              }}
            >
              <Layers size={14} />
              <span>Others</span>
            </button>
          </div>

          {/* Quick Nav Links (When DevOps is active) */}
          {activeSubject === 'devops' && (
            <div
              className="header-nav-links"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                background: 'var(--bg-card)',
                padding: '4px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-subtle)'
              }}
            >
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setActiveTab(item.id);
                      const el = document.getElementById(item.id);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      padding: '6px 12px',
                      borderRadius: 'var(--radius-full)',
                      background: isActive ? 'var(--primary-gradient)' : 'transparent',
                      border: 'none',
                      color: isActive ? '#ffffff' : 'var(--text-muted)',
                      fontSize: '12px',
                      fontWeight: isActive ? 800 : 600,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                      boxShadow: isActive ? '0 2px 10px rgba(59, 130, 246, 0.4)' : 'none'
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Section */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Progress Indicator */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              fontSize: '12.5px',
              fontWeight: 700
            }}
          >
            <span style={{ color: progressPercent === 100 ? '#10b981' : 'var(--primary)' }}>
              {progressPercent}%
            </span>
            <span style={{ color: 'var(--text-dim)' }}>Done</span>
          </div>

          {/* Theme Toggle Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            style={{
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-main)',
              padding: '8px 14px',
              borderRadius: 'var(--radius-full)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '13px',
              fontWeight: 600,
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <motion.div
              initial={false}
              animate={{ rotate: theme === 'dark' ? 0 : 180 }}
              transition={{ duration: 0.4 }}
              style={{ display: 'flex', alignItems: 'center' }}
            >
              {theme === 'dark' ? <Moon size={16} color="#60a5fa" /> : <Sun size={16} color="#f59e0b" />}
            </motion.div>
            <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
          </motion.button>
        </div>
      </div>
    </motion.header>
  );
}
