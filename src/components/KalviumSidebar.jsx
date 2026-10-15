import React from 'react';
import { motion } from 'framer-motion';
import { 
  BookOpen, 
  Layers, 
  Library, 
  Terminal, 
  ChevronRight, 
  Sparkles,
  Sun,
  Moon,
  ExternalLink,
  GraduationCap,
  X
} from 'lucide-react';

export default function KalviumSidebar({
  currentView,
  setCurrentView,
  theme,
  toggleTheme,
  isOpen,
  setIsOpen
}) {
  const menuItems = [
    {
      id: 'all-modules',
      label: 'All Modules',
      icon: Layers,
      view: 'modules',
      badge: 'Sem 5'
    },
    {
      type: 'header',
      label: 'Courseware'
    },
    {
      id: 'my-subjects',
      label: 'My Subjects',
      icon: BookOpen,
      view: 'landing'
    },
    {
      id: 'subjects-library',
      label: 'Subjects Library',
      icon: Library,
      view: 'library'
    },
    {
      type: 'header',
      label: 'Practical Labs'
    },
    {
      id: 'devops-lab',
      label: 'DevOps Jenkins Lab',
      icon: Terminal,
      view: 'devops-lab',
      badge: 'Live Lab',
      badgeColor: '#10b981'
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            zIndex: 90,
            backdropFilter: 'blur(4px)'
          }}
          className="sidebar-backdrop"
        />
      )}

      <aside
        style={{
          width: '240px',
          backgroundColor: '#121214',
          color: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          borderRight: '1px solid #27272a',
          zIndex: 95,
          flexShrink: 0,
          height: '100vh',
          position: 'sticky',
          top: 0,
          transition: 'transform 0.3s ease'
        }}
        className={`kalvium-sidebar ${isOpen ? 'open' : ''}`}
      >
        {/* Top Section */}
        <div>
          {/* Kalvium Brand Header */}
          <div
            style={{
              padding: '20px 20px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid rgba(255, 255, 255, 0.08)'
            }}
          >
            <div
              onClick={() => setCurrentView('landing')}
              style={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer'
              }}
            >
              <img
                src="/kalvium-logo.png"
                alt="Kalvium"
                style={{
                  height: '28px',
                  width: 'auto',
                  objectFit: 'contain'
                }}
              />
            </div>

            {/* Mobile close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="sidebar-close-btn"
              style={{
                background: 'none',
                border: 'none',
                color: '#a1a1aa',
                cursor: 'pointer',
                display: 'none',
                padding: '4px'
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Navigation Links */}
          <div style={{ padding: '16px 10px', display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {menuItems.map((item, idx) => {
              if (item.type === 'header') {
                return (
                  <div
                    key={idx}
                    style={{
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                      color: '#71717a',
                      fontWeight: 700,
                      padding: '14px 12px 6px',
                      userSelect: 'none'
                    }}
                  >
                    {item.label}
                  </div>
                );
              }

              const Icon = item.icon;
              const isActive = currentView === item.view;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentView(item.view);
                    if (window.innerWidth < 1024) setIsOpen(false);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    width: '100%',
                    padding: '9px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    backgroundColor: isActive ? '#27272a' : 'transparent',
                    color: isActive ? '#ffffff' : '#a1a1aa',
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '13.5px',
                    cursor: 'pointer',
                    transition: 'all 0.18s ease',
                    textAlign: 'left'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)';
                      e.currentTarget.style.color = '#ffffff';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.color = '#a1a1aa';
                    }
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <Icon size={16} strokeWidth={isActive ? 2.5 : 2} color={isActive ? '#ffffff' : '#a1a1aa'} />
                    <span>{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      style={{
                        fontSize: '10.5px',
                        fontWeight: 700,
                        padding: '2px 7px',
                        borderRadius: '9999px',
                        backgroundColor: item.badgeColor ? `${item.badgeColor}22` : 'rgba(255, 255, 255, 0.1)',
                        color: item.badgeColor || '#a1a1aa',
                        border: item.badgeColor ? `1px solid ${item.badgeColor}44` : 'none'
                      }}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Profile Section (No email collection / No login wall) */}
        <div style={{ padding: '14px', borderTop: '1px solid rgba(255, 255, 255, 0.08)' }}>
          {/* Theme switcher toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '6px 10px',
              marginBottom: '10px',
              borderRadius: '6px',
              background: 'rgba(255, 255, 255, 0.03)'
            }}
          >
            <span style={{ fontSize: '12px', color: '#71717a', fontWeight: 600 }}>Theme</span>
            <button
              onClick={toggleTheme}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '9999px',
                border: '1px solid #3f3f46',
                background: '#18181b',
                color: '#f4f4f5',
                fontSize: '12px',
                cursor: 'pointer'
              }}
            >
              {theme === 'dark' ? <Moon size={12} color="#60a5fa" /> : <Sun size={12} color="#f59e0b" />}
              <span>{theme === 'dark' ? 'Dark' : 'Light'}</span>
            </button>
          </div>

          {/* Student Profile Card (Matching Screenshot) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: 'rgba(255, 255, 255, 0.04)'
            }}
          >
            {/* Initials Avatar "SP" */}
            <div
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                backgroundColor: '#3f3f46',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '12px',
                fontWeight: 800,
                flexShrink: 0
              }}
            >
              SP
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                Dasari Sai Praveen
              </div>
              <div
                style={{
                  fontSize: '11px',
                  color: '#71717a',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis'
                }}
              >
                Student • Free Access
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
