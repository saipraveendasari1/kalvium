import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FolderPlus, 
  Layers, 
  Sparkles, 
  BookOpen, 
  Cpu, 
  Terminal, 
  Code2, 
  CheckCircle2, 
  Plus, 
  ArrowRight,
  FileCode,
  Compass
} from 'lucide-react';

export default function OthersSection({ onSwitchToDevOps }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const placeholderModules = [
    {
      id: 'module-1',
      title: 'Module 1: Practical & Labs',
      badge: 'Ready for Setup',
      icon: Terminal,
      color: '#3b82f6',
      description: 'Ready to receive custom lab instructions, commands, step-by-step guides, and screenshots.',
      tag: 'Lab Exercises'
    },
    {
      id: 'module-2',
      title: 'Module 2: Code & Automation',
      badge: 'Ready for Setup',
      icon: Code2,
      color: '#8b5cf6',
      description: 'Ready to embed scripts, test runners, configuration files, and code execution examples.',
      tag: 'Scripts & Code'
    },
    {
      id: 'module-3',
      title: 'Module 3: Tools & Environment',
      badge: 'Ready for Setup',
      icon: Cpu,
      color: '#10b981',
      description: 'Setup guides, software dependencies, Docker, Kubernetes, or cloud infrastructure steps.',
      tag: 'Infrastructure'
    },
    {
      id: 'module-4',
      title: 'Module 4: Reference & Cheat Sheet',
      badge: 'Ready for Setup',
      icon: BookOpen,
      color: '#f59e0b',
      description: 'Command cheatsheets, viva questions, troubleshooting tips, and interview notes.',
      tag: 'Documentation'
    }
  ];

  return (
    <div style={{ paddingBottom: '60px' }}>
      {/* Hero Banner for Others */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.12) 0%, rgba(59, 130, 246, 0.08) 50%, rgba(16, 185, 129, 0.08) 100%)',
          border: '1.5px solid rgba(139, 92, 246, 0.3)',
          borderRadius: 'var(--radius-lg)',
          padding: '36px 32px',
          marginBottom: '32px',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-md)',
          backdropFilter: 'blur(16px)'
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '6px',
            height: '100%',
            background: 'linear-gradient(180deg, #8b5cf6 0%, #3b82f6 100%)'
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(139, 92, 246, 0.2)',
              border: '1px solid rgba(139, 92, 246, 0.4)',
              color: '#c084fc',
              fontSize: '12px',
              fontWeight: 800,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px'
            }}
          >
            <Sparkles size={13} color="#c084fc" />
            Subject: Others
          </span>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid rgba(16, 185, 129, 0.35)',
              color: '#34d399',
              fontSize: '12px',
              fontWeight: 700
            }}
          >
            Partition Active
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(28px, 4vw, 38px)',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            marginBottom: '12px'
          }}
        >
          Others / Additional Subjects{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #a78bfa 0%, #38bdf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Workspace
          </span>
        </h1>

        <p
          style={{
            fontSize: '15px',
            color: 'var(--text-muted)',
            maxWidth: '750px',
            lineHeight: 1.6,
            marginBottom: '22px'
          }}
        >
          This subject is partitioned and ready to be customized. Whatever topics, syllabus, lab exercises, 
          or code examples you provide will be structured directly into this section.
        </p>

        {/* Quick Info & Action Bar */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-medium)',
              padding: '8px 18px',
              borderRadius: 'var(--radius-full)',
              fontSize: '13px',
              fontWeight: 600
            }}
          >
            <CheckCircle2 size={16} color="#10b981" />
            <span>Status: Ready for your input</span>
          </div>

          <button
            onClick={onSwitchToDevOps}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-main)',
              padding: '8px 18px',
              borderRadius: 'var(--radius-full)',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
          >
            <span>Switch back to DevOps</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </motion.div>

      {/* Instructions Waiting Callout */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          background: 'var(--bg-card)',
          border: '1px solid rgba(59, 130, 246, 0.3)',
          borderRadius: 'var(--radius-md)',
          padding: '24px 28px',
          marginBottom: '32px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '18px',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#fff',
            flexShrink: 0,
            boxShadow: '0 4px 14px rgba(139, 92, 246, 0.4)'
          }}
        >
          <Compass size={22} />
        </div>
        <div>
          <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '6px' }}>
            Awaiting Your Content Instructions
          </h3>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            Share the details of what you'd like to include here! For example:
          </p>
          <ul
            style={{
              margin: '10px 0 0 18px',
              fontSize: '13.5px',
              color: 'var(--text-main)',
              lineHeight: 1.7
            }}
          >
            <li><strong>Subject Name & Topics:</strong> e.g., Cloud Computing, Linux Administration, Docker & Containers, or Python.</li>
            <li><strong>Lab Exercises:</strong> Step-by-step practical guides, commands, test cases, and outputs.</li>
            <li><strong>Simulators & Interactivity:</strong> Code playgrounds, terminal mockups, or custom checklists.</li>
          </ul>
        </div>
      </motion.div>

      {/* Modular Structure Preview */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '18px' }}>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: 800 }}>Available Subject Slots</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-dim)' }}>
              These slots will be populated immediately according to your instructions.
            </p>
          </div>
          <span
            style={{
              padding: '4px 12px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--text-muted)'
            }}
          >
            4 Slots Ready
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '18px'
          }}
        >
          {placeholderModules.map((mod, idx) => {
            const Icon = mod.icon;
            return (
              <motion.div
                key={mod.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * idx }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                style={{
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-medium)',
                  borderRadius: 'var(--radius-md)',
                  padding: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        background: `${mod.color}18`,
                        border: `1px solid ${mod.color}40`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: mod.color
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '3px 8px',
                        borderRadius: '6px',
                        background: 'rgba(255, 255, 255, 0.06)',
                        color: 'var(--text-dim)'
                      }}
                    >
                      {mod.tag}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '8px' }}>
                    {mod.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                    {mod.description}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '12px',
                    borderTop: '1px dashed var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '12px',
                    color: 'var(--text-dim)'
                  }}
                >
                  <span>Awaiting instructions</span>
                  <div
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: '#38bdf8'
                    }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
