import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, 
  HelpCircle, 
  Check, 
  Copy, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Code, 
  ArrowRight,
  ExternalLink,
  Laptop
} from 'lucide-react';

export default function PythonPathHelper() {
  const [selectedOs, setSelectedOs] = useState('windows'); // 'windows' | 'linux'
  const [activeMode, setActiveMode] = useState('find'); // 'find' | 'ready'
  const [windowsPath, setWindowsPath] = useState('python');
  const [linuxPath, setLinuxPath] = useState('/usr/bin/python3');
  const [copiedCmd, setCopiedCmd] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  // Terminal commands to discover path
  const findCmdWindows = 'where python';
  const findCmdLinux = 'which python3';

  // Dynamic scripts for Jenkins build step
  const windowsScript = `@echo off
echo [STEP 1] Checking Python Runtime...
${windowsPath} --version

echo [STEP 2] Checking Syntax and Compilation...
${windowsPath} -m compileall sample-app

echo [STEP 3] Running Automated Unit Tests...
cd sample-app
${windowsPath} -m unittest test_app.py`;

  const linuxScript = `echo "[STEP 1] Checking Python Runtime..."
${linuxPath} --version

echo "[STEP 2] Checking Syntax and Compilation..."
${linuxPath} -m compileall sample-app

echo "[STEP 3] Running Automated Unit Tests..."
cd sample-app
${linuxPath} -m unittest test_app.py`;

  const currentCmd = selectedOs === 'windows' ? findCmdWindows : findCmdLinux;
  const currentScript = selectedOs === 'windows' ? windowsScript : linuxScript;

  const handleCopyCmd = () => {
    navigator.clipboard.writeText(currentCmd);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const handleCopyScript = () => {
    navigator.clipboard.writeText(currentScript);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const windowsPresets = ['python', 'py', 'C:\\Python312\\python.exe', 'python3'];
  const linuxPresets = ['/usr/bin/python3', 'python3', '/usr/local/bin/python3', '/opt/homebrew/bin/python3'];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      style={{
        margin: '28px 0 32px',
        padding: '26px 28px',
        borderRadius: 'var(--radius-lg)',
        backgroundColor: 'var(--bg-card)',
        border: selectedOs === 'windows' 
          ? '1.5px solid rgba(59, 130, 246, 0.45)' 
          : '1.5px solid rgba(16, 185, 129, 0.45)',
        boxShadow: 'var(--shadow-md)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'border-color 0.3s ease'
      }}
    >
      {/* Top Accent Ribbon */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: selectedOs === 'windows'
            ? 'linear-gradient(90deg, #3b82f6 0%, #0ea5e9 50%, #6366f1 100%)'
            : 'linear-gradient(90deg, #10b981 0%, #06b6d4 50%, #3b82f6 100%)'
        }}
      />

      {/* Header and OS Switcher */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
          flexWrap: 'wrap',
          marginBottom: '22px'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div
            style={{
              width: '46px',
              height: '46px',
              borderRadius: '12px',
              background: selectedOs === 'windows'
                ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
                : 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '22px',
              boxShadow: selectedOs === 'windows'
                ? '0 4px 16px rgba(59, 130, 246, 0.35)'
                : '0 4px 16px rgba(16, 185, 129, 0.35)',
              flexShrink: 0
            }}
          >
            {selectedOs === 'windows' ? '🪟' : '🐧'}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span
                style={{
                  fontSize: '11px',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  background: selectedOs === 'windows' ? 'rgba(59, 130, 246, 0.12)' : 'rgba(16, 185, 129, 0.12)',
                  color: selectedOs === 'windows' ? '#2563eb' : '#059669',
                  border: selectedOs === 'windows' ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid rgba(16, 185, 129, 0.3)'
                }}
              >
                {selectedOs === 'windows' ? 'Windows OS Guide' : 'Linux & macOS Guide'}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>
                Build Step Command Helper
              </span>
            </div>

            <h3 style={{ fontSize: '20px', fontWeight: 800, margin: 0, color: 'var(--text-main)', letterSpacing: '-0.01em' }}>
              {selectedOs === 'windows' ? (
                <span>
                  Configure Python on Windows in Jenkins (
                  <code style={{ color: '#2563eb' }}>Execute Windows batch command</code>)
                </span>
              ) : (
                <span>
                  Configure Python on Linux in Jenkins (
                  <code style={{ color: '#059669' }}>Execute shell</code>)
                </span>
              )}
            </h3>
          </div>
        </div>

        {/* OS Selector Tabs */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            backgroundColor: 'var(--bg-surface)',
            border: '1.5px solid var(--border-medium)',
            padding: '4px',
            borderRadius: 'var(--radius-full)',
            gap: '4px'
          }}
        >
          <button
            onClick={() => setSelectedOs('windows')}
            style={{
              padding: '7px 16px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: selectedOs === 'windows'
                ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
                : 'transparent',
              color: selectedOs === 'windows' ? '#ffffff' : 'var(--text-main)',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease',
              boxShadow: selectedOs === 'windows' ? '0 2px 10px rgba(59, 130, 246, 0.3)' : 'none'
            }}
          >
            <span>🪟 Windows</span>
          </button>

          <button
            onClick={() => setSelectedOs('linux')}
            style={{
              padding: '7px 16px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: selectedOs === 'linux'
                ? 'linear-gradient(135deg, #10b981 0%, #047857 100%)'
                : 'transparent',
              color: selectedOs === 'linux' ? '#ffffff' : 'var(--text-main)',
              fontSize: '13px',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              transition: 'all 0.2s ease',
              boxShadow: selectedOs === 'linux' ? '0 2px 10px rgba(16, 185, 129, 0.3)' : 'none'
            }}
          >
            <span>🐧 Linux / macOS</span>
          </button>
        </div>
      </div>

      {/* Mode Toggle (Find path vs Ready script) */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '20px',
          borderBottom: '1px solid var(--border-subtle)',
          paddingBottom: '14px'
        }}
      >
        <button
          onClick={() => setActiveMode('find')}
          style={{
            padding: '6px 14px',
            borderRadius: '8px',
            border: activeMode === 'find' ? '1.5px solid var(--primary)' : '1px solid var(--border-subtle)',
            background: activeMode === 'find' ? 'rgba(59, 130, 246, 0.1)' : 'var(--bg-surface)',
            color: activeMode === 'find' ? 'var(--primary)' : 'var(--text-muted)',
            fontSize: '12.5px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          🔍 Step 1: Find Python in Terminal ({selectedOs === 'windows' ? 'where python' : 'which python3'})
        </button>

        <button
          onClick={() => setActiveMode('ready')}
          style={{
            padding: '6px 14px',
            borderRadius: '8px',
            border: activeMode === 'ready' ? '1.5px solid #10b981' : '1px solid var(--border-subtle)',
            background: activeMode === 'ready' ? 'rgba(16, 185, 129, 0.1)' : 'var(--bg-surface)',
            color: activeMode === 'ready' ? '#10b981' : 'var(--text-muted)',
            fontSize: '12.5px',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          ⚡ Step 2: Jenkins Build Step Code
        </button>
      </div>

      {/* OS Specific Content */}
      {selectedOs === 'windows' ? (
        /* Windows Section */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-main)', lineHeight: 1.6, margin: 0 }}>
            On Windows machines, Jenkins executes batch scripts using <strong>Command Prompt</strong>. If Python is installed in your system PATH, you can run{' '}
            <code style={{ color: '#2563eb', fontWeight: 700 }}>python</code> directly. To check where Python is located on your PC, run this command in your local Command Prompt (cmd) or PowerShell:
          </p>

          {/* Terminal Command Box for Windows */}
          <div
            style={{
              background: '#090d16',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 14px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                fontSize: '12px',
                color: '#94a3b8'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Terminal size={14} color="#38bdf8" />
                <span>Run in Windows CMD or PowerShell:</span>
              </div>
              <button
                onClick={handleCopyCmd}
                style={{
                  background: copiedCmd ? '#10b981' : 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  color: '#ffffff',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                {copiedCmd ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedCmd ? 'Copied Command!' : 'Copy Command'}</span>
              </button>
            </div>

            <div style={{ padding: '12px 18px', fontFamily: 'var(--font-mono)', fontSize: '14px', color: '#38bdf8' }}>
              C:\&gt; where python
            </div>

            <div
              style={{
                padding: '8px 18px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12.5px',
                color: '#94a3b8',
                borderTop: '1px dashed rgba(255, 255, 255, 0.08)'
              }}
            >
              <span style={{ color: '#64748b' }}>Typical output: </span>
              <strong style={{ color: '#34d399' }}>C:\Users\SAI PRAVEEN\AppData\Local\Programs\Python\Python312\python.exe</strong>
            </div>
          </div>

          {/* Interactive Path Selector & Script Generator */}
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: '18px 20px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-medium)'
            }}
          >
            <label
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 700,
                color: 'var(--text-main)',
                marginBottom: '8px'
              }}
            >
              Windows Python Command or Path in Jenkins:
            </label>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
              <input
                type="text"
                value={windowsPath}
                onChange={(e) => setWindowsPath(e.target.value)}
                placeholder="e.g. python, py, or C:\Python312\python.exe"
                style={{
                  flex: 1,
                  minWidth: '240px',
                  padding: '9px 14px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--bg-card)',
                  border: '1.5px solid var(--border-medium)',
                  color: 'var(--text-main)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13.5px',
                  outline: 'none'
                }}
              />

              <button
                onClick={handleCopyScript}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  borderRadius: 'var(--radius-sm)',
                  background: copiedScript ? '#10b981' : 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(59, 130, 246, 0.35)',
                  transition: 'background 0.2s ease'
                }}
              >
                {copiedScript ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedScript ? 'Copied Windows Script! ✓' : 'Copy Windows Batch Code'}</span>
              </button>
            </div>

            {/* Quick Presets for Windows */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Common Windows options:</span>
              {windowsPresets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setWindowsPath(preset)}
                  style={{
                    backgroundColor: windowsPath === preset ? 'rgba(59, 130, 246, 0.15)' : 'var(--bg-card)',
                    border: windowsPath === preset ? '1.5px solid #3b82f6' : '1px solid var(--border-subtle)',
                    color: windowsPath === preset ? '#2563eb' : 'var(--text-muted)',
                    padding: '3px 10px',
                    borderRadius: '4px',
                    fontSize: '11.5px',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer'
                  }}
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Script Preview Box for Windows */}
            <div
              style={{
                background: '#090d16',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '14px 18px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12.5px',
                color: '#e2e8f0',
                lineHeight: 1.6,
                overflowX: 'auto'
              }}
            >
              <div style={{ color: '#64748b', marginBottom: '6px' }}>
                :: Paste into Jenkins 'Execute Windows batch command' step:
              </div>
              <div style={{ color: '#94a3b8' }}>@echo off</div>
              <div>echo [STEP 1] Checking Python Runtime...</div>
              <div style={{ color: '#38bdf8' }}>{windowsPath} --version</div>
              <div style={{ marginTop: '6px' }}>echo [STEP 2] Checking Syntax and Compilation...</div>
              <div style={{ color: '#38bdf8' }}>{windowsPath} -m compileall sample-app</div>
              <div style={{ marginTop: '6px' }}>echo [STEP 3] Running Automated Unit Tests...</div>
              <div>cd sample-app</div>
              <div style={{ color: '#38bdf8' }}>{windowsPath} -m unittest test_app.py</div>
            </div>
          </div>

          {/* Windows Troubleshooting Alert */}
          <div
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(59, 130, 246, 0.08)',
              border: '1px solid rgba(59, 130, 246, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '12.5px',
              color: 'var(--text-main)'
            }}
          >
            <AlertTriangle size={16} color="#3b82f6" style={{ flexShrink: 0 }} />
            <span>
              <strong>Windows Pro-Tip:</strong> If Jenkins reports <code style={{ color: '#ef4444' }}>'python' is not recognized</code>, 
              either use the Python Launcher <code style={{ color: '#2563eb' }}>py</code>, or paste your full path from <code style={{ color: '#2563eb' }}>where python</code> in quotes, e.g. <code style={{ color: '#2563eb' }}>"C:\Python312\python.exe"</code>.
            </span>
          </div>
        </div>
      ) : (
        /* Linux / macOS Section */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <p style={{ fontSize: '14px', color: 'var(--text-main)', lineHeight: 1.6, margin: 0 }}>
            On Linux systems (Ubuntu, Debian, Fedora, Arch, WSL), Python is installed as{' '}
            <strong style={{ color: '#059669' }}>python3</strong>. In Jenkins, add an <strong>Execute shell</strong> build step. If you need your exact path, run this in your terminal:
          </p>

          {/* Terminal Command Box for Linux */}
          <div
            style={{
              background: '#090d16',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 14px',
                background: 'rgba(255, 255, 255, 0.05)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
                fontSize: '12px',
                color: '#94a3b8'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Terminal size={14} color="#34d399" />
                <span>Run in Linux / macOS terminal:</span>
              </div>
              <button
                onClick={handleCopyCmd}
                style={{
                  background: copiedCmd ? '#10b981' : 'rgba(255, 255, 255, 0.1)',
                  border: 'none',
                  color: '#ffffff',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontSize: '11.5px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px'
                }}
              >
                {copiedCmd ? <Check size={12} /> : <Copy size={12} />}
                <span>{copiedCmd ? 'Copied Command!' : 'Copy Command'}</span>
              </button>
            </div>

            <div style={{ padding: '12px 18px', fontFamily: 'var(--font-mono)', fontSize: '14px', color: '#34d399' }}>
              $ which python3
            </div>

            <div
              style={{
                padding: '8px 18px 12px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12.5px',
                color: '#94a3b8',
                borderTop: '1px dashed rgba(255, 255, 255, 0.08)'
              }}
            >
              <span style={{ color: '#64748b' }}>Typical output: </span>
              <strong style={{ color: '#38bdf8' }}>/usr/bin/python3</strong>
            </div>
          </div>

          {/* Interactive Path Customizer for Linux */}
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: '18px 20px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-medium)'
            }}
          >
            <label
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 700,
                color: 'var(--text-main)',
                marginBottom: '8px'
              }}
            >
              Linux / macOS Python 3 Command or Path in Jenkins:
            </label>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '12px' }}>
              <input
                type="text"
                value={linuxPath}
                onChange={(e) => setLinuxPath(e.target.value)}
                placeholder="e.g. /usr/bin/python3 or python3"
                style={{
                  flex: 1,
                  minWidth: '240px',
                  padding: '9px 14px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--bg-card)',
                  border: '1.5px solid var(--border-medium)',
                  color: 'var(--text-main)',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '13.5px',
                  outline: 'none'
                }}
              />

              <button
                onClick={handleCopyScript}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 18px',
                  borderRadius: 'var(--radius-sm)',
                  background: copiedScript ? '#10b981' : 'linear-gradient(135deg, #10b981 0%, #047857 100%)',
                  border: 'none',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '13px',
                  cursor: 'pointer',
                  boxShadow: '0 4px 14px rgba(16, 185, 129, 0.35)',
                  transition: 'background 0.2s ease'
                }}
              >
                {copiedScript ? <Check size={15} /> : <Copy size={15} />}
                <span>{copiedScript ? 'Copied Shell Script! ✓' : 'Copy Linux Shell Code'}</span>
              </button>
            </div>

            {/* Quick Presets for Linux */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '14px' }}>
              <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Common Linux paths:</span>
              {linuxPresets.map((preset) => (
                <button
                  key={preset}
                  onClick={() => setLinuxPath(preset)}
                  style={{
                    backgroundColor: linuxPath === preset ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-card)',
                    border: linuxPath === preset ? '1.5px solid #10b981' : '1px solid var(--border-subtle)',
                    color: linuxPath === preset ? '#059669' : 'var(--text-muted)',
                    padding: '3px 10px',
                    borderRadius: '4px',
                    fontSize: '11.5px',
                    fontFamily: 'var(--font-mono)',
                    cursor: 'pointer'
                  }}
                >
                  {preset}
                </button>
              ))}
            </div>

            {/* Script Preview Box for Linux */}
            <div
              style={{
                background: '#090d16',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                padding: '14px 18px',
                fontFamily: 'var(--font-mono)',
                fontSize: '12.5px',
                color: '#e2e8f0',
                lineHeight: 1.6,
                overflowX: 'auto'
              }}
            >
              <div style={{ color: '#64748b', marginBottom: '6px' }}>
                # Paste into Jenkins 'Execute shell' step:
              </div>
              <div>echo "[STEP 1] Checking Python Runtime..."</div>
              <div style={{ color: '#34d399' }}>{linuxPath} --version</div>
              <div style={{ marginTop: '6px' }}>echo "[STEP 2] Checking Syntax and Compilation..."</div>
              <div style={{ color: '#34d399' }}>{linuxPath} -m compileall sample-app</div>
              <div style={{ marginTop: '6px' }}>echo "[STEP 3] Running Automated Unit Tests..."</div>
              <div>cd sample-app</div>
              <div style={{ color: '#34d399' }}>{linuxPath} -m unittest test_app.py</div>
            </div>
          </div>

          {/* Linux Troubleshooting Alert */}
          <div
            style={{
              padding: '12px 16px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(16, 185, 129, 0.08)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: '12.5px',
              color: 'var(--text-main)'
            }}
          >
            <AlertTriangle size={16} color="#10b981" style={{ flexShrink: 0 }} />
            <span>
              <strong>Linux Pro-Tip:</strong> If <code style={{ color: '#059669' }}>which python3</code> returns nothing, install Python 3 via:{' '}
              <code style={{ color: '#059669', fontWeight: 700 }}>sudo apt update && sudo apt install -y python3</code>
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
