import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Terminal, HelpCircle, CheckCircle2, ExternalLink } from 'lucide-react';

export default function FloatingChatWidget({ onOpenDevOpsLab }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Action Button (Red circle at bottom right, matching screenshot) */}
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Support & Help Assistant"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '46px',
          height: '46px',
          borderRadius: '50%',
          backgroundColor: '#ef4444',
          color: '#ffffff',
          border: 'none',
          boxShadow: '0 4px 18px rgba(239, 68, 68, 0.45)',
          cursor: 'pointer',
          zIndex: 100,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
            >
              <X size={20} />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
            >
              <MessageSquare size={20} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Floating Help Modal / Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              bottom: '80px',
              right: '24px',
              width: '320px',
              backgroundColor: 'var(--bg-surface-elevated)',
              border: '1px solid var(--border-medium)',
              borderRadius: '16px',
              boxShadow: 'var(--shadow-lg)',
              zIndex: 100,
              overflow: 'hidden'
            }}
          >
            {/* Header */}
            <div
              style={{
                backgroundColor: '#ef4444',
                color: '#ffffff',
                padding: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <HelpCircle size={18} />
                <span style={{ fontWeight: 800, fontSize: '14px' }}>Kalvium Student Help</span>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#ffffff',
                  cursor: 'pointer',
                  padding: '2px'
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Content */}
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '12.5px'
                }}
              >
                <strong style={{ display: 'block', color: 'var(--text-main)', marginBottom: '4px' }}>
                  🔑 Local Jenkins Access:
                </strong>
                <span style={{ color: 'var(--text-muted)' }}>
                  Server is running on <code style={{ color: '#ef4444' }}>http://localhost:8000</code>. Log in as user <strong style={{ color: '#f59e0b' }}>sai</strong>.
                </span>
              </div>

              <div
                style={{
                  padding: '10px 12px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  fontSize: '12.5px'
                }}
              >
                <strong style={{ display: 'block', color: 'var(--text-main)', marginBottom: '4px' }}>
                  🐧 Linux Python 3 Path:
                </strong>
                <span style={{ color: 'var(--text-muted)' }}>
                  Run <code style={{ color: '#38bdf8' }}>which python3</code> in your terminal and paste into the build step.
                </span>
              </div>

              <button
                onClick={() => {
                  setIsOpen(false);
                  onOpenDevOpsLab();
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '10px',
                  borderRadius: '8px',
                  backgroundColor: '#ef4444',
                  color: '#ffffff',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  marginTop: '4px'
                }}
              >
                <Terminal size={15} />
                <span>Go to DevOps Practical Lab</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
