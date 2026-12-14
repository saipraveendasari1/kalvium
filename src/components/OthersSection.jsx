import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Brain,
  Calendar,
  Clock,
  Compass,
  Users,
  TrendingUp,
  BadgePercent,
  Scale,
  Divide,
  Percent,
  Binary,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import CalendarsModule from './calendars/CalendarsModule';
import ClocksModule from './clocks/ClocksModule';
import DirectionsModule from './directions/DirectionsModule';
import BloodRelationsModule from './blood-relations/BloodRelationsModule';
import InterestModule from './interest/InterestModule';
import AptitudeTopicModule from './aptitude/AptitudeTopicModule';
import {
  OddManOutVisualizer,
  ProfitLossVisualizer,
  EquationsAgesVisualizer,
  RatioProportionVisualizer,
  PercentagesVisualizer,
  CodingDecodingVisualizer
} from './aptitude/TopicVisualizers';
import { EXTRA_APTITUDE_TOPICS } from '../data/aptitudeTopicsConfig';

export default function OthersSection({ onSwitchToDevOps }) {
  const [selectedTopic, setSelectedTopic] = useState(null); // null | 'calendars'

  const topics = [
    {
      id: 'calendars',
      title: 'Calendars',
      tag: 'Session 07 • Quantitative Aptitude',
      icon: Calendar,
      color: '#6366f1',
      description:
        'Master odd days, leap year rules, century codes, date & modulo solvers, Mod 7 & 4 playground, and 25+ exam-style practice questions.',
      features: ['Lecture Notes', 'Date & Modulo Solver', 'Practice Test & Mistakes', 'Mod 7 & 4 Lab']
    },
    {
      id: 'clocks',
      title: 'Clocks',
      tag: 'Quantitative Aptitude • Animated',
      icon: Clock,
      color: '#0ea5e9',
      description:
        'Interactive animated SVG clocks for hand speeds, angle & reflex angle formulas, mirror images, 0°/90°/180° positions, striking intervals, and faulty clocks.',
      features: ['Animated Lecture', 'Angle & Mirror Solver', 'Practice Test (20 Qs)', 'Faulty & Striking Lab']
    },
    {
      id: 'directions',
      title: 'Direction Sense',
      tag: 'Quantitative Aptitude • Interactive',
      icon: Compass,
      color: '#10b981',
      description:
        'Interactive 8-direction compass, 2D path tracer with Pythagoras, morning/evening shadow simulator, dial rotations, and 20 exam questions.',
      features: ['Interactive Compass', '2D Path Tracer Lab', 'Sun & Shadow Rule', 'Practice Test (20 Qs)']
    },
    {
      id: 'blood-relations',
      title: 'Blood Relations',
      tag: 'Quantitative Aptitude • Family Trees',
      icon: Users,
      color: '#ec4899',
      description:
        'Animated Square (Male) & Circle (Female) family trees with married bonds, sibling levels, generation ladders, custom tree builder, and 20 exam questions.',
      features: ['□/○ Tree Notation', 'Family Tree Builder', 'Pointing Decoder', 'Practice Test (20 Qs)']
    },
    {
      id: 'interest',
      title: 'Simple & Compound Interest',
      tag: 'Session 09 • Quantitative Aptitude',
      icon: TrendingUp,
      color: '#f59e0b',
      description:
        'Animated SI vs CI growth charts, annual/half-yearly/quarterly compounding, 2-year & 3-year difference shortcuts, and 27 exam questions.',
      features: ['Growth Charts', 'SI vs CI Calculator', 'Difference Shortcuts', 'Practice Test (27 Qs)']
    },
    {
      id: 'odd-man-out',
      title: 'Odd Man Out',
      tag: 'Session 05 • Classification',
      icon: Sparkles,
      color: '#f43f5e',
      description: 'Number series, primes, squares/cubes, letter place-value differences, opposite pairs, and semantic groups.',
      features: ['Pattern Analyzer', 'Prime/Cube Rules', '21 Questions']
    },
    {
      id: 'profit-loss',
      title: 'Profit, Loss & Discount',
      tag: 'Session 06 • Commercial Math',
      icon: BadgePercent,
      color: '#10b981',
      description: 'CP, MP, SP, false weights, same-SP profit/loss traps, successive discounts, and partnership shares.',
      features: ['CP→MP→SP Lab', 'False Weight Trap', '18 Questions']
    },
    {
      id: 'equations-ages',
      title: 'Simple Equations & Ages',
      tag: 'Session 01 • Algebra & Ages',
      icon: Scale,
      color: '#6366f1',
      description: 'Word-to-equation balancing, 2-digit numbers, heads & legs, and interactive past/present/future age timelines.',
      features: ['Age Timeline Lab', 'Balancing Method', '18 Questions']
    },
    {
      id: 'ratio-proportion',
      title: 'Ratio, Proportion & Variation',
      tag: 'Session 03 • Proportions',
      icon: Divide,
      color: '#0ea5e9',
      description: 'Combined ratios (a:b:c), mean/third/fourth proportionals, mixtures, and direct/inverse variation.',
      features: ['Ratio Combiner', 'Variation Rules', '18 Questions']
    },
    {
      id: 'percentages',
      title: 'Percentages',
      tag: 'Session 04 • Core Arithmetic',
      icon: Percent,
      color: '#8b5cf6',
      description: 'Fraction-to-% shortcuts, successive % change, consumption reduction, Venn pass/fail, and elections.',
      features: ['Successive % Lab', 'Fraction Table', '16 Questions']
    },
    {
      id: 'coding-decoding',
      title: 'Coding & Decoding',
      tag: 'Session 05 • Logical Reasoning',
      icon: Binary,
      color: '#f59e0b',
      description: 'A=1..Z=26 place values, Opposite Pairs (sum=27), letter shifts, reversals, and sentence coding.',
      features: ['Live Cipher Lab', 'Opposite Pairs', '17 Questions']
    }
  ];

  const activeTopicObj = topics.find((t) => t.id === selectedTopic);

  // If a topic (Calendars or Clocks) is open, render it with a breadcrumb back to Aptitude Topics
  if (selectedTopic && activeTopicObj) {
    const ActiveIcon = activeTopicObj.icon;
    return (
      <div style={{ paddingBottom: '60px' }}>
        {/* Breadcrumb & Back Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '20px',
            padding: '12px 18px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-medium)',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', fontSize: '13.5px' }}>
            <button
              onClick={() => setSelectedTopic(null)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'none',
                border: 'none',
                color: '#8b5cf6',
                fontWeight: 700,
                cursor: 'pointer',
                padding: 0
              }}
            >
              <ArrowLeft size={15} />
              <span>Aptitude</span>
            </button>
            <ChevronRight size={14} color="var(--text-dim)" />
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-main)', fontWeight: 800 }}>
              <ActiveIcon size={14} color={activeTopicObj.color} />
              <span>{activeTopicObj.title}</span>
            </span>
          </div>

          <button
            onClick={onSwitchToDevOps}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-main)',
              padding: '6px 14px',
              borderRadius: 'var(--radius-full)',
              fontSize: '12.5px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <span>Switch to DevOps</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {selectedTopic === 'calendars' && <CalendarsModule />}
        {selectedTopic === 'clocks' && <ClocksModule />}
        {selectedTopic === 'directions' && <DirectionsModule />}
        {selectedTopic === 'blood-relations' && <BloodRelationsModule />}
        {selectedTopic === 'interest' && <InterestModule />}
        {EXTRA_APTITUDE_TOPICS[selectedTopic] && (() => {
          const cfg = EXTRA_APTITUDE_TOPICS[selectedTopic];
          const visMap = {
            'odd-man-out': OddManOutVisualizer,
            'profit-loss': ProfitLossVisualizer,
            'equations-ages': EquationsAgesVisualizer,
            'ratio-proportion': RatioProportionVisualizer,
            'percentages': PercentagesVisualizer,
            'coding-decoding': CodingDecodingVisualizer
          };
          return (
            <AptitudeTopicModule
              title={cfg.title}
              subtitle={cfg.subtitle}
              badgeText={cfg.badgeText}
              accentGradient={cfg.accentGradient}
              icon={activeTopicObj.icon}
              lectureSections={cfg.lectureSections}
              visualizer={visMap[selectedTopic]}
              questions={cfg.questions}
            />
          );
        })()}
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '60px' }}>
      {/* Hero Banner for Aptitude */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        style={{
          background:
            'linear-gradient(135deg, rgba(139, 92, 246, 0.12) 0%, rgba(59, 130, 246, 0.08) 50%, rgba(16, 185, 129, 0.08) 100%)',
          border: '1.5px solid rgba(139, 92, 246, 0.3)',
          borderRadius: 'var(--radius-lg)',
          padding: '32px 28px',
          marginBottom: '28px',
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

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px', flexWrap: 'wrap' }}>
          <div
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '12px',
              background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: '0 4px 14px rgba(139, 92, 246, 0.4)'
            }}
          >
            <Brain size={22} />
          </div>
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
            Subject: Aptitude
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
            {topics.length} Topics Active
          </span>
        </div>

        <h1
          style={{
            fontSize: 'clamp(26px, 4vw, 36px)',
            fontWeight: 900,
            letterSpacing: '-0.02em',
            marginBottom: '10px'
          }}
        >
          Aptitude{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #a78bfa 0%, #38bdf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Topics &amp; Practice
          </span>
        </h1>

        <p
          style={{
            fontSize: '15px',
            color: 'var(--text-muted)',
            maxWidth: '750px',
            lineHeight: 1.6,
            marginBottom: '20px'
          }}
        >
          Select a topic below to access lecture notes, interactive solvers, modulo labs, and timed practice tests.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
          <button
            onClick={onSwitchToDevOps}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-main)',
              padding: '9px 18px',
              borderRadius: 'var(--radius-full)',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer'
            }}
          >
            <span>Switch back to DevOps</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </motion.div>

      {/* Topics Section */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          padding: '24px',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '20px',
            paddingBottom: '14px',
            borderBottom: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BookOpen size={18} color="#8b5cf6" />
            <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>Aptitude Topics</h2>
          </div>
          <span style={{ fontSize: '12px', color: 'var(--text-dim)', fontWeight: 600 }}>
            Click a topic to launch
          </span>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '18px'
          }}
        >
          {topics.map((topic) => {
            const TopicIcon = topic.icon;
            return (
              <motion.div
                key={topic.id}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                onClick={() => setSelectedTopic(topic.id)}
                style={{
                  background: 'var(--bg-surface-elevated)',
                  border: '1.5px solid rgba(99, 102, 241, 0.35)',
                  borderRadius: 'var(--radius-md)',
                  padding: '22px',
                  cursor: 'pointer',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '16px',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div>
                  {/* Icon followed by topic name */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '11px',
                          background: `${topic.color}22`,
                          border: `1px solid ${topic.color}50`,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: topic.color,
                          flexShrink: 0
                        }}
                      >
                        <TopicIcon size={22} />
                      </div>
                      <h3 style={{ fontSize: '19px', fontWeight: 800, margin: 0 }}>
                        {topic.title}
                      </h3>
                    </div>

                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '3px 10px',
                        borderRadius: 'var(--radius-full)',
                        background: 'rgba(99, 102, 241, 0.15)',
                        color: '#818cf8',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {topic.tag}
                    </span>
                  </div>

                  <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: '14px' }}>
                    {topic.description}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {topic.features.map((feat) => (
                      <span
                        key={feat}
                        style={{
                          fontSize: '11px',
                          fontWeight: 600,
                          padding: '3px 9px',
                          borderRadius: '6px',
                          background: 'var(--bg-card)',
                          border: '1px solid var(--border-medium)',
                          color: 'var(--text-main)'
                        }}
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    paddingTop: '12px',
                    borderTop: '1px dashed var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '13px',
                    fontWeight: 700,
                    color: '#818cf8'
                  }}
                >
                  <span>Open {topic.title}</span>
                  <ArrowRight size={15} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
