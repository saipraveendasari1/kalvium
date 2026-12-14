import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Globe, 
  BookOpen, 
  Cog, 
  ChevronDown, 
  ChevronUp, 
  Search, 
  Terminal, 
  ArrowRight, 
  Sparkles,
  Layers,
  Brain,
  Menu,
  X
} from 'lucide-react';

export default function MySubjectsLanding({
  onSelectSubject,
  onOpenDevOpsLab,
  onSelectOthers,
  onToggleSidebarMobile
}) {
  const [selectedSemester, setSelectedSemester] = useState('Semester 5');
  const [selectedSquad, setSelectedSquad] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Collapsible section state for Semester 5
  const [collapsedSections, setCollapsedSections] = useState({
    sem5: false
  });

  const toggleSection = (semKey) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [semKey]: !prev[semKey]
    }));
  };

  const semestersData = [
    {
      key: 'sem5',
      title: 'Semester 5',
      subjects: [
        {
          id: 'devops',
          title: 'DevOps',
          icon: Cog,
          iconColor: '#f43f5e',
          iconBg: 'rgba(244, 63, 94, 0.12)',
          description:
            'Introduces the practices and tools used to streamline software development, testing, deployment, and operations. Complete hands-on Jenkins CI/CD practical labs, parameterized builds, and pipeline simulator.',
          tag: '5 Labs Active',
          isDevOps: true,
          badge: 'Practical Lab Available'
        },
        {
          id: 'others',
          title: 'Aptitude',
          icon: Brain,
          iconColor: '#8b5cf6',
          iconBg: 'rgba(139, 92, 246, 0.12)',
          description:
            'Quantitative Aptitude & Logical Reasoning topics including Calendars, Clocks, Direction Sense, and Blood Relations with animated visuals, solvers, and practice tests.',
          tag: '4 Topics Active',
          isDevOps: false,
          isOthers: true,
          badge: 'Topics Available'
        }
      ]
    }
  ];

  // Filter logic
  const filteredSemesters = semestersData
    .map((sem) => {
      // Semester filter
      if (selectedSemester !== 'All') {
        if (selectedSemester === 'Semester 5' && sem.key !== 'sem5') return null;
      }

      // Search filter
      const matchingSubjects = sem.subjects.filter((sub) => {
        if (!searchQuery.trim()) return true;
        const q = searchQuery.toLowerCase();
        return (
          sub.title.toLowerCase().includes(q) ||
          sub.description.toLowerCase().includes(q)
        );
      });

      return {
        ...sem,
        subjects: matchingSubjects
      };
    })
    .filter(Boolean);

  return (
    <div className="my-subjects-container" style={{ padding: '24px 36px 60px', maxWidth: '1200px', margin: '0 auto' }}>
      {/* Top Header Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '16px',
          paddingBottom: '24px',
          borderBottom: '1px solid var(--border-medium)',
          marginBottom: '32px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          {/* Mobile hamburger menu toggle */}
          <button
            onClick={onToggleSidebarMobile}
            className="mobile-sidebar-toggle"
            style={{
              display: 'none',
              background: 'none',
              border: '1px solid var(--border-medium)',
              borderRadius: '8px',
              padding: '6px',
              cursor: 'pointer',
              color: 'var(--text-main)'
            }}
          >
            <Menu size={20} />
          </button>

          <h1
            style={{
              fontSize: '28px',
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: 'var(--text-main)',
              margin: 0
            }}
          >
            My Subjects
          </h1>
        </div>

        {/* Filter Controls on Right */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          {/* Semester Selector */}
          <div style={{ position: 'relative' }}>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              style={{
                appearance: 'none',
                WebkitAppearance: 'none',
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-medium)',
                color: 'var(--text-main)',
                padding: '8px 32px 8px 14px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                outline: 'none',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <option value="Semester 5">Semester 5</option>
              <option value="All">All Semesters</option>
            </select>
            <ChevronDown
              size={14}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                pointerEvents: 'none',
                color: 'var(--text-muted)'
              }}
            />
          </div>

          {/* Squad Selector */}
          <div style={{ position: 'relative' }}>
            <select
              value={selectedSquad}
              onChange={(e) => setSelectedSquad(e.target.value)}
              style={{
                appearance: 'none',
                WebkitAppearance: 'none',
                background: 'var(--bg-surface-elevated)',
                border: '1px solid var(--border-medium)',
                color: 'var(--text-main)',
                padding: '8px 32px 8px 14px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                outline: 'none',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              <option value="All">All Squads</option>
              <option value="Squad A">Squad A</option>
              <option value="Squad B">Squad B</option>
            </select>
            <ChevronDown
              size={14}
              style={{
                position: 'absolute',
                right: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                pointerEvents: 'none',
                color: 'var(--text-muted)'
              }}
            />
          </div>

          {/* Search Bar / Button */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-medium)',
              borderRadius: '8px',
              padding: '4px 10px',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <Search size={15} color="var(--text-muted)" style={{ marginRight: '6px' }} />
            <input
              type="text"
              placeholder="Search subjects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none',
                background: 'transparent',
                outline: 'none',
                fontSize: '13px',
                color: 'var(--text-main)',
                width: '140px'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--text-muted)',
                  padding: '2px'
                }}
              >
                <X size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Semesters & Subject Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {filteredSemesters.map((sem, sIdx) => {
          const isCollapsed = collapsedSections[sem.key];

          return (
            <div key={sem.key}>
              {/* Semester Header with Collapse Toggle */}
              <div
                onClick={() => toggleSection(sem.key)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '6px 0 16px',
                  cursor: 'pointer',
                  userSelect: 'none'
                }}
              >
                <h2
                  style={{
                    fontSize: '18px',
                    fontWeight: 700,
                    color: 'var(--text-main)',
                    letterSpacing: '-0.01em'
                  }}
                >
                  {sem.title}
                </h2>

                <button
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '4px'
                  }}
                >
                  {isCollapsed ? <ChevronDown size={18} /> : <ChevronUp size={18} />}
                </button>
              </div>

              {/* Cards Grid */}
              <AnimatePresence>
                {!isCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                      gap: '24px',
                      marginBottom: sIdx < filteredSemesters.length - 1 ? '36px' : '0'
                    }}
                  >
                    {sem.subjects.map((sub) => {
                      const Icon = sub.icon;

                      return (
                        <motion.div
                          key={sub.id}
                          whileHover={{ y: -3, transition: { duration: 0.2 } }}
                          onClick={() => {
                            if (sub.isDevOps) {
                              onOpenDevOpsLab();
                            } else if (sub.isOthers || sub.id === 'others') {
                              if (onSelectOthers) {
                                onSelectOthers();
                              } else {
                                onSelectSubject(sub);
                              }
                            } else {
                              onSelectSubject(sub);
                            }
                          }}
                          style={{
                            backgroundColor: 'var(--bg-card)',
                            border: sub.isDevOps 
                              ? '1.5px solid rgba(244, 63, 94, 0.45)' 
                              : sub.isOthers
                              ? '1.5px solid rgba(139, 92, 246, 0.45)'
                              : '1px solid var(--border-medium)',
                            borderRadius: '16px',
                            padding: '24px',
                            cursor: 'pointer',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            minHeight: '220px',
                            boxShadow: sub.isDevOps 
                              ? '0 4px 20px rgba(244, 63, 94, 0.12)' 
                              : sub.isOthers
                              ? '0 4px 20px rgba(139, 92, 246, 0.12)'
                              : 'var(--shadow-sm)',
                            position: 'relative',
                            transition: 'border-color 0.2s, box-shadow 0.2s'
                          }}
                        >
                          {/* Top Area: Icon and Badge */}
                          <div>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                              <div
                                style={{
                                  width: '42px',
                                  height: '42px',
                                  borderRadius: '50%',
                                  backgroundColor: sub.iconBg,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: sub.iconColor
                                }}
                              >
                                <Icon size={22} strokeWidth={2.2} />
                              </div>

                              {sub.badge && (
                                <span
                                  style={{
                                    fontSize: '11px',
                                    fontWeight: 800,
                                    padding: '3px 10px',
                                    borderRadius: '9999px',
                                    background: sub.isDevOps
                                      ? 'rgba(244, 63, 94, 0.12)'
                                      : 'rgba(139, 92, 246, 0.12)',
                                    color: sub.isDevOps ? '#e11d48' : '#8b5cf6',
                                    border: sub.isDevOps
                                      ? '1px solid rgba(244, 63, 94, 0.3)'
                                      : '1px solid rgba(139, 92, 246, 0.3)'
                                  }}
                                >
                                  {sub.badge}
                                </span>
                              )}
                            </div>

                            {/* Title */}
                            <h3
                              style={{
                                fontSize: '17px',
                                fontWeight: 800,
                                color: 'var(--text-main)',
                                marginBottom: '8px',
                                letterSpacing: '-0.01em'
                              }}
                            >
                              {sub.title}
                            </h3>

                            {/* Description */}
                            <p
                              style={{
                                fontSize: '13px',
                                color: 'var(--text-muted)',
                                lineHeight: 1.55,
                                marginBottom: '16px',
                                display: '-webkit-box',
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden'
                              }}
                            >
                              {sub.description}
                            </p>
                          </div>

                          {/* Bottom Area: Tag & Quick Action */}
                          <div
                            style={{
                              paddingTop: '14px',
                              borderTop: '1px dotted var(--border-medium)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between'
                            }}
                          >
                            <span
                              style={{
                                fontSize: '12px',
                                fontWeight: 700,
                                padding: '3px 10px',
                                borderRadius: '6px',
                                backgroundColor: 'var(--bg-surface)',
                                color: 'var(--text-dim)',
                                border: '1px solid var(--border-subtle)'
                              }}
                            >
                              {sub.tag}
                            </span>

                            {sub.isDevOps ? (
                              <span
                                style={{
                                  fontSize: '12.5px',
                                  fontWeight: 800,
                                  color: '#e11d48',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px'
                                }}
                              >
                                <span>Launch Jenkins Lab</span>
                                <ArrowRight size={14} />
                              </span>
                            ) : sub.isOthers ? (
                              <span
                                style={{
                                  fontSize: '12.5px',
                                  fontWeight: 800,
                                  color: '#8b5cf6',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px'
                                }}
                              >
                                <span>Open Workspace</span>
                                <ArrowRight size={14} />
                              </span>
                            ) : (
                              <span
                                style={{
                                  fontSize: '12px',
                                  fontWeight: 600,
                                  color: 'var(--text-dim)',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: '4px'
                                }}
                              >
                                <span>View Subject</span>
                                <ArrowRight size={13} />
                              </span>
                            )}
                          </div>
                        </motion.div>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Dotted separator between semesters */}
              {sIdx < filteredSemesters.length - 1 && (
                <div
                  style={{
                    borderBottom: '1px dashed var(--border-medium)',
                    margin: '8px 0 24px'
                  }}
                />
              )}
            </div>
          );
        })}

        {filteredSemesters.length === 0 && (
          <div
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              background: 'var(--bg-card)',
              borderRadius: '16px',
              border: '1px solid var(--border-medium)'
            }}
          >
            <Layers size={36} color="var(--text-dim)" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '18px', fontWeight: 800, marginBottom: '6px' }}>No Subjects Found</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
              No subjects matched your filter criteria. Try clearing the search or changing the semester.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
