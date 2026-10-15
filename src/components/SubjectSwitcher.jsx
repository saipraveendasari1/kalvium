import React from 'react';
import { motion } from 'framer-motion';
import { Terminal, Layers, Sparkles } from 'lucide-react';

export default function SubjectSwitcher({ activeSubject, setActiveSubject }) {
  const subjects = [
    {
      id: 'devops',
      title: 'DevOps',
      subtitle: 'Jenkins Labs, CI/CD & Pipeline Simulator',
      badge: '5 Labs Active',
      icon: Terminal,
      activeColor: '#3b82f6',
      activeGradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
      glow: '0 4px 20px rgba(59, 130, 246, 0.4)'
    },
    {
      id: 'others',
      title: 'Others',
      subtitle: 'Additional Subjects, Modules & Custom Labs',
      badge: 'Ready for Input',
      icon: Layers,
      activeColor: '#8b5cf6',
      activeGradient: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
      glow: '0 4px 20px rgba(139, 92, 246, 0.4)'
    }
  ];

  return (
    <div style={{ margin: '16px 0 24px' }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '8px'
        }}
      >
        <div
          style={{
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            color: 'var(--text-dim)',
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <Sparkles size={12} color="#38bdf8" />
          <span>Select Subject</span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '12px',
            width: '100%',
            maxWidth: '680px',
            padding: '6px',
            background: 'var(--bg-card)',
            borderRadius: 'var(--radius-lg)',
            border: '1.5px solid var(--border-medium)',
            boxShadow: 'var(--shadow-md)',
            backdropFilter: 'blur(16px)'
          }}
        >
          {subjects.map((subject) => {
            const Icon = subject.icon;
            const isActive = activeSubject === subject.id;

            return (
              <motion.button
                key={subject.id}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                onClick={() => {
                  setActiveSubject(subject.id);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '14px',
                  padding: '12px 18px',
                  borderRadius: 'var(--radius-md)',
                  border: isActive ? `1.5px solid ${subject.activeColor}` : '1.5px solid transparent',
                  background: isActive ? subject.activeGradient : 'transparent',
                  color: isActive ? '#ffffff' : 'var(--text-main)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.25s ease',
                  boxShadow: isActive ? subject.glow : 'none'
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: isActive ? 'rgba(255, 255, 255, 0.22)' : 'rgba(255, 255, 255, 0.05)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0
                  }}
                >
                  <Icon size={20} strokeWidth={2.5} color={isActive ? '#ffffff' : 'var(--text-muted)'} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                    <span style={{ fontSize: '15px', fontWeight: 800 }}>{subject.title}</span>
                    <span
                      style={{
                        fontSize: '10px',
                        fontWeight: 800,
                        padding: '2px 7px',
                        borderRadius: 'var(--radius-full)',
                        background: isActive ? 'rgba(255, 255, 255, 0.25)' : 'rgba(255, 255, 255, 0.08)',
                        color: isActive ? '#ffffff' : 'var(--text-dim)'
                      }}
                    >
                      {subject.badge}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: '11.5px',
                      color: isActive ? 'rgba(255, 255, 255, 0.85)' : 'var(--text-dim)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis'
                    }}
                  >
                    {subject.subtitle}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
