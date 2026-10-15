import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Layers, CheckCircle2, Clock, Calendar, Sparkles } from 'lucide-react';

export default function SubjectDetailView({ subject, onBackToLanding }) {
  if (!subject) return null;

  const sampleModules = [
    { title: 'Unit 1: Foundations & Core Architecture', lessons: '12 Lessons', status: 'Completed' },
    { title: 'Unit 2: Implementation & Practical Exercises', lessons: '18 Lessons', status: 'In Progress' },
    { title: 'Unit 3: Advanced Optimization & Industry Standards', lessons: '16 Lessons', status: 'Upcoming' }
  ];

  return (
    <div style={{ padding: '24px 36px 60px', maxWidth: '1100px', margin: '0 auto' }}>
      {/* Back button */}
      <button
        onClick={onBackToLanding}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          background: 'none',
          border: 'none',
          color: '#ef4444',
          fontSize: '14px',
          fontWeight: 700,
          cursor: 'pointer',
          marginBottom: '20px',
          padding: '4px 0'
        }}
      >
        <ArrowLeft size={16} />
        <span>Back to My Subjects</span>
      </button>

      {/* Subject Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          backgroundColor: 'var(--bg-card)',
          borderRadius: '16px',
          border: '1px solid var(--border-medium)',
          padding: '32px',
          marginBottom: '32px',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: subject.iconBg || 'rgba(59, 130, 246, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: subject.iconColor || '#3b82f6'
            }}
          >
            <BookOpen size={24} />
          </div>
          <div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                textTransform: 'uppercase',
                padding: '2px 8px',
                borderRadius: '6px',
                backgroundColor: 'rgba(0,0,0,0.06)',
                color: 'var(--text-dim)'
              }}
            >
              Courseware
            </span>
            <h1 style={{ fontSize: '26px', fontWeight: 800, margin: '4px 0 0', color: 'var(--text-main)' }}>
              {subject.title}
            </h1>
          </div>
        </div>

        <p style={{ fontSize: '15px', color: 'var(--text-muted)', lineHeight: 1.6, maxWidth: '800px' }}>
          {subject.description}
        </p>

        <div style={{ display: 'flex', gap: '16px', marginTop: '20px', flexWrap: 'wrap' }}>
          <div
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              fontSize: '12.5px',
              fontWeight: 600,
              color: 'var(--text-main)'
            }}
          >
            📊 {subject.tag} Total Lessons
          </div>
          <div
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              fontSize: '12.5px',
              fontWeight: 600,
              color: 'var(--text-main)'
            }}
          >
            🎯 Active Curriculum
          </div>
        </div>
      </motion.div>

      {/* Units / Modules */}
      <div>
        <h2 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '18px', color: 'var(--text-main)' }}>
          Curriculum Modules
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {sampleModules.map((mod, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: 'var(--bg-card)',
                borderRadius: '12px',
                border: '1px solid var(--border-medium)',
                padding: '18px 22px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Layers size={18} color="var(--text-muted)" />
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-main)' }}>
                    {mod.title}
                  </div>
                  <div style={{ fontSize: '12.5px', color: 'var(--text-dim)' }}>{mod.lessons}</div>
                </div>
              </div>

              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: '9999px',
                  backgroundColor: mod.status === 'Completed' ? 'rgba(16, 185, 129, 0.12)' : 'rgba(59, 130, 246, 0.12)',
                  color: mod.status === 'Completed' ? '#10b981' : '#3b82f6'
                }}
              >
                {mod.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
