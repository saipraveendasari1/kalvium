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
  Search,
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
import {
  NumbersVisualizer,
  TimeWorkVisualizer,
  SpeedDistanceVisualizer,
  AlligationVisualizer,
  VennSyllogismVisualizer,
  ProgressionsVisualizer,
  CubesDiceVisualizer,
  CountingFiguresVisualizer,
  PnCProbabilityVisualizer,
  TrigGeometryVisualizer,
  QuadraticLogVisualizer
} from './aptitude/ExtendedVisualizers';
import { EXTRA_APTITUDE_TOPICS } from '../data/aptitudeTopicsConfig';
import { EXTENDED_APTITUDE_CATALOG } from '../data/extendedAptitudeCatalog';

const EXT_VISUALIZERS = {
  numbers: NumbersVisualizer,
  timework: TimeWorkVisualizer,
  speed: SpeedDistanceVisualizer,
  alligation: AlligationVisualizer,
  venn: VennSyllogismVisualizer,
  progressions: ProgressionsVisualizer,
  cubes: CubesDiceVisualizer,
  counting: CountingFiguresVisualizer,
  pnc: PnCProbabilityVisualizer,
  trig: TrigGeometryVisualizer,
  quadratic: QuadraticLogVisualizer
};

export default function OthersSection({ onSwitchToDevOps }) {
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const coreTopics = [
    {
      id: 'calendars',
      title: 'Calendars',
      category: 'Quantitative',
      tag: 'Session 07 • Quantitative Aptitude',
      icon: Calendar,
      color: '#6366f1',
      description: 'Odd days, leap year rules, century codes, date & modulo solvers, Mod 7 & 4 lab, and 25+ practice questions.',
      features: ['Lecture Notes', 'Date & Modulo Solver', 'Practice Test', 'Mod 7 & 4 Lab']
    },
    {
      id: 'clocks',
      title: 'Clocks',
      category: 'Quantitative',
      tag: 'Quantitative Aptitude • Animated',
      icon: Clock,
      color: '#0ea5e9',
      description: 'Animated SVG clocks for hand speeds, angle & reflex formulas, mirror images, 0°/90°/180° positions, and faulty clocks.',
      features: ['Animated Lecture', 'Angle & Mirror Solver', '20 Questions', 'Faulty Clock Lab']
    },
    {
      id: 'directions',
      title: 'Direction Sense',
      category: 'Logical Reasoning',
      tag: 'Quantitative Aptitude • Interactive',
      icon: Compass,
      color: '#10b981',
      description: 'Interactive 8-direction compass, 2D path tracer with Pythagoras, morning/evening shadow simulator, and 20 questions.',
      features: ['Interactive Compass', '2D Path Tracer Lab', 'Sun & Shadow Rule', '20 Questions']
    },
    {
      id: 'blood-relations',
      title: 'Blood Relations',
      category: 'Logical Reasoning',
      tag: 'Quantitative Aptitude • Family Trees',
      icon: Users,
      color: '#ec4899',
      description: 'Animated Square (Male) & Circle (Female) family trees with married bonds, sibling levels, and custom tree builder.',
      features: ['□/○ Tree Notation', 'Family Tree Builder', 'Pointing Decoder', '20 Questions']
    },
    {
      id: 'interest',
      title: 'Simple & Compound Interest',
      category: 'Quantitative',
      tag: 'Session 09 • Quantitative Aptitude',
      icon: TrendingUp,
      color: '#f59e0b',
      description: 'Animated SI vs CI growth charts, annual/half-yearly/quarterly compounding, and 2-year/3-year difference shortcuts.',
      features: ['Growth Charts', 'SI vs CI Calculator', 'Difference Shortcuts', '27 Questions']
    },
    {
      id: 'odd-man-out',
      title: 'Odd Man Out',
      category: 'Puzzles & Non-Verbal',
      tag: 'Session 05 • Classification',
      icon: Sparkles,
      color: '#f43f5e',
      description: 'Number series, primes, squares/cubes, letter place-value differences, opposite pairs, and semantic groups.',
      features: ['Pattern Analyzer', 'Prime/Cube Rules', '21 Questions']
    },
    {
      id: 'profit-loss',
      title: 'Profit, Loss & Discount',
      category: 'Quantitative',
      tag: 'Session 06 • Commercial Math',
      icon: BadgePercent,
      color: '#10b981',
      description: 'CP, MP, SP, false weights, same-SP profit/loss traps, successive discounts, and partnership shares.',
      features: ['CP→MP→SP Lab', 'False Weight Trap', '18 Questions']
    },
    {
      id: 'equations-ages',
      title: 'Simple Equations & Ages',
      category: 'Quantitative',
      tag: 'Session 01 • Algebra & Ages',
      icon: Scale,
      color: '#6366f1',
      description: 'Word-to-equation balancing, 2-digit numbers, heads & legs, and interactive past/present/future age timelines.',
      features: ['Age Timeline Lab', 'Balancing Method', '18 Questions']
    },
    {
      id: 'ratio-proportion',
      title: 'Ratio, Proportion & Variation',
      category: 'Quantitative',
      tag: 'Session 03 • Proportions',
      icon: Divide,
      color: '#0ea5e9',
      description: 'Combined ratios (a:b:c), mean/third/fourth proportionals, mixtures, and direct/inverse variation.',
      features: ['Ratio Combiner', 'Variation Rules', '18 Questions']
    },
    {
      id: 'percentages',
      title: 'Percentages',
      category: 'Quantitative',
      tag: 'Session 04 • Core Arithmetic',
      icon: Percent,
      color: '#8b5cf6',
      description: 'Fraction-to-% shortcuts, successive % change, consumption reduction, Venn pass/fail, and elections.',
      features: ['Successive % Lab', 'Fraction Table', '16 Questions']
    },
    {
      id: 'coding-decoding',
      title: 'Coding & Decoding',
      category: 'Logical Reasoning',
      tag: 'Session 05 • Logical Reasoning',
      icon: Binary,
      color: '#f59e0b',
      description: 'A=1..Z=26 place values, Opposite Pairs (sum=27), letter shifts, reversals, and sentence coding.',
      features: ['Live Cipher Lab', 'Opposite Pairs', '17 Questions']
    }
  ];

  const extendedTopics = EXTENDED_APTITUDE_CATALOG.map((item) => ({
    ...item,
    icon: BookOpen
  }));

  const mapMainGroup = (cat) => {
    if (cat === 'Quantitative' || cat === 'Geometry & Higher Math') return 'Quantitative Aptitude';
    if (cat === 'Verbal & Critical') return 'Verbal & Critical Reasoning';
    return 'Logical Reasoning';
  };

  const topics = [...coreTopics, ...extendedTopics].map((t) => ({
    ...t,
    mainGroup: mapMainGroup(t.category)
  }));

  const categories = ['All', 'Quantitative Aptitude', 'Logical Reasoning', 'Verbal & Critical Reasoning'];

  const filteredTopics = topics.filter((t) => {
    const matchCat = selectedCategory === 'All' || t.mainGroup === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch = !q || t.title.toLowerCase().includes(q) || t.description.toLowerCase().includes(q) || t.tag.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const sectionsToRender = ['Quantitative Aptitude', 'Logical Reasoning', 'Verbal & Critical Reasoning']
    .map((groupName) => ({
      groupName,
      items: filteredTopics.filter((t) => t.mainGroup === groupName)
    }))
    .filter((sec) => sec.items.length > 0);

  const activeTopicObj = topics.find((t) => t.id === selectedTopic);
  const extMatch = EXTENDED_APTITUDE_CATALOG.find((t) => t.id === selectedTopic);

  if (selectedTopic && activeTopicObj) {
    const ActiveIcon = activeTopicObj.icon;
    return (
      <div style={{ paddingBottom: '60px' }}>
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
              <span>Aptitude ({topics.length} Topics)</span>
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

        {extMatch && (
          <AptitudeTopicModule
            title={extMatch.title}
            subtitle={extMatch.description}
            badgeText={extMatch.badgeText}
            accentGradient={extMatch.accentGradient}
            icon={activeTopicObj.icon}
            lectureSections={extMatch.lectureSections}
            visualizer={extMatch.visualizerKey ? EXT_VISUALIZERS[extMatch.visualizerKey] : null}
            questions={extMatch.questions}
          />
        )}
      </div>
    );
  }

  return (
    <div style={{ paddingBottom: '60px' }}>
      {/* Hero Banner */}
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

        <h1 style={{ fontSize: 'clamp(26px, 4vw, 36px)', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: '10px' }}>
          Aptitude{' '}
          <span style={{ background: 'linear-gradient(135deg, #a78bfa 0%, #38bdf8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Topics &amp; Practice
          </span>
        </h1>

        <p style={{ fontSize: '15px', color: 'var(--text-muted)', maxWidth: '750px', lineHeight: 1.6, marginBottom: '20px' }}>
          Explore all {topics.length} Quantitative Aptitude, Logical Reasoning, Verbal, Geometry, and Puzzle topics with animated visualizers and practice tests.
        </p>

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
      </motion.div>

      {/* Search & Category Filter */}
      <div
        style={{
          background: 'var(--bg-card)',
          border: '1px solid var(--border-medium)',
          borderRadius: 'var(--radius-lg)',
          padding: '24px',
          boxShadow: 'var(--shadow-sm)'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BookOpen size={18} color="#8b5cf6" />
            <h2 style={{ fontSize: '18px', fontWeight: 800, margin: 0 }}>Aptitude Topics ({filteredTopics.length})</h2>
          </div>

          <div style={{ position: 'relative', minWidth: '240px', flex: '0 1 320px' }}>
            <Search size={15} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics (e.g. Venn, Clocks, Cubes)..."
              style={{
                width: '100%',
                padding: '8px 12px 8px 34px',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-medium)',
                background: 'var(--bg-surface)',
                color: 'var(--text-main)',
                fontSize: '13px',
                outline: 'none'
              }}
            />
          </div>
        </div>

        {/* Category Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px', paddingBottom: '14px', borderBottom: '1px solid var(--border-subtle)' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                padding: '6px 14px',
                borderRadius: 'var(--radius-full)',
                border: selectedCategory === cat ? '1.5px solid #8b5cf6' : '1px solid var(--border-medium)',
                background: selectedCategory === cat ? 'rgba(139, 92, 246, 0.2)' : 'var(--bg-surface)',
                color: selectedCategory === cat ? 'var(--text-main)' : 'var(--text-muted)',
                fontSize: '12.5px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          {sectionsToRender.map((sec) => (
            <div key={sec.groupName}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '16px',
                  paddingBottom: '10px',
                  borderBottom: '1px dashed var(--border-medium)'
                }}
              >
                <h3 style={{ fontSize: '16px', fontWeight: 800, margin: 0, color: 'var(--text-main)' }}>
                  {sec.groupName}
                </h3>
                <span
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(139, 92, 246, 0.14)',
                    color: '#a78bfa'
                  }}
                >
                  {sec.items.length} Topics
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: '18px' }}>
                {sec.items.map((topic) => {
                  const TopicIcon = topic.icon;
                  return (
                    <motion.div
                      key={topic.id}
                      whileHover={{ y: -4, transition: { duration: 0.2 } }}
                      onClick={() => setSelectedTopic(topic.id)}
                      style={{
                        background: 'var(--bg-surface-elevated)',
                        border: `1.5px solid ${topic.color}45`,
                        borderRadius: 'var(--radius-md)',
                        padding: '20px',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: '14px',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', gap: '10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div
                              style={{
                                width: '38px',
                                height: '38px',
                                borderRadius: '10px',
                                background: `${topic.color}22`,
                                border: `1px solid ${topic.color}50`,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: topic.color,
                                flexShrink: 0
                              }}
                            >
                              <TopicIcon size={20} />
                            </div>
                            <h3 style={{ fontSize: '17px', fontWeight: 800, margin: 0 }}>{topic.title}</h3>
                          </div>
                        </div>

                        <span
                          style={{
                            display: 'inline-block',
                            fontSize: '10.5px',
                            fontWeight: 700,
                            padding: '2px 9px',
                            borderRadius: 'var(--radius-full)',
                            background: `${topic.color}18`,
                            color: topic.color,
                            marginBottom: '10px'
                          }}
                        >
                          {topic.tag}
                        </span>

                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5, marginBottom: '12px' }}>
                          {topic.description}
                        </p>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {topic.features.map((feat) => (
                            <span
                              key={feat}
                              style={{
                                fontSize: '11px',
                                fontWeight: 600,
                                padding: '2px 8px',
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
                          paddingTop: '10px',
                          borderTop: '1px dashed var(--border-subtle)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          fontSize: '12.5px',
                          fontWeight: 700,
                          color: topic.color
                        }}
                      >
                        <span>Open {topic.title}</span>
                        <ArrowRight size={14} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
