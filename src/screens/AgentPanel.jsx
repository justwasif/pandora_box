// PackQ AI agent panel — shared by the 3D editor and the dieline designer.
// Exposes AgentPanel, ParticleOrb, ThinkingDots, GlowCube.

function ThinkingDots() {
  return (
    <span style={{ display: 'inline-flex', gap: 4, marginLeft: 6, verticalAlign: 'middle' }}>
      {[0, 1, 2].map((i) => (
        <span key={i} style={{
          width: 5, height: 5, borderRadius: '50%', background: 'var(--text-secondary)',
          animation: `pq-dot 1.4s ${i * 0.2}s infinite ease-in-out`,
        }} />
      ))}
    </span>
  );
}

function ParticleOrb({ size = 180 }) {
  const dots = Array.from({ length: 60 });
  return (
    <div style={{ position: 'relative', width: size, height: size, margin: '8px auto' }}>
      {dots.map((_, i) => {
        const ring = i % 3;            // 3 orbit radii
        const r = 40 + ring * 22;
        const dur = 3 + ring * 1.2;
        const delay = -(i / dots.length) * dur;
        const tilt = ring * 22 - 22;
        return (
          <span key={i} style={{
            position: 'absolute', top: '50%', left: '50%', width: 3.5, height: 3.5, borderRadius: '50%',
            background: i % 4 === 0 ? '#bfdbfe' : 'var(--accent-blue-light)',
            boxShadow: '0 0 6px var(--accent-blue-light)',
            transformOrigin: '0 0',
            animation: `pq-orbit-${ring} ${dur}s ${delay}s linear infinite`,
            ['--r']: r + 'px', ['--tilt']: tilt + 'deg',
          }} />
        );
      })}
      <div style={{
        position: 'absolute', inset: 0, margin: 'auto', width: 6, height: 6, borderRadius: '50%',
        background: '#dbeafe', boxShadow: '0 0 24px 6px var(--accent-blue-glow)',
      }} />
    </div>
  );
}

function GlowCube({ size = 150 }) {
  return (
    <div style={{ width: size, height: size, margin: '10px auto', position: 'relative', perspective: 600 }}>
      <div style={{
        position: 'absolute', inset: '22%', border: '1.5px solid var(--accent-blue-light)', borderRadius: 6,
        boxShadow: '0 0 32px var(--accent-blue-glow), inset 0 0 18px var(--accent-blue-glow)',
        transform: 'rotateX(-20deg) rotateY(28deg)', animation: 'pq-cube 6s linear infinite',
      }} />
      <div style={{
        position: 'absolute', inset: '34%', border: '1px solid #93c5fd', borderRadius: 4, opacity: 0.6,
        transform: 'rotateX(-20deg) rotateY(28deg) translateZ(20px)', animation: 'pq-cube 6s linear infinite',
      }} />
    </div>
  );
}

function AgentPanel({ children, onClose, placeholder = 'Ask anything about packaging design…', showHelp = false, value, onChange, onSubmit, highlight = false }) {
  const { IconButton } = window.PackQDesignSystem_f54bd0;
  const I = window.PQIcons;
  return (
    <aside style={{
      width: 'var(--agent-panel-width)', flex: 'none', height: '100%',
      background: 'var(--bg-secondary)', borderLeft: '1px solid var(--border-default)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 18px 16px', borderBottom: '1px solid var(--border-subtle)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src="/assets/logo/packq-mark.svg" width="22" height="22" alt="" />
          <span style={{ fontSize: 16, fontWeight: 600 }}>PackQ AI</span>
          <window.PackQDesignSystem_f54bd0.Badge tone="beta" size="sm">BETA</window.PackQDesignSystem_f54bd0.Badge>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {showHelp
            ? <IconButton variant="ghost" size={34} label="Help"><I.Help size={17} /></IconButton>
            : <IconButton variant="ghost" size={34} label="New chat"><I.Refresh size={17} /></IconButton>}
          {onClose && <IconButton variant="ghost" size={34} label="Close" onClick={onClose}><I.X size={17} /></IconButton>}
        </div>
      </div>

      {/* messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '22px 18px', display: 'flex', flexDirection: 'column', gap: 22 }}>
        {children}
      </div>

      {/* input */}
      <div style={{ padding: '0 18px 14px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10, padding: '6px 6px 6px 16px',
          background: 'var(--bg-primary)', border: '1px solid ' + (highlight ? 'var(--accent-blue)' : 'var(--border-default)'), borderRadius: 'var(--radius-md)',
          boxShadow: highlight ? 'var(--glow-blue-md)' : 'none',
        }}>
          <input placeholder={placeholder} value={value} onChange={onChange ? (e) => onChange(e.target.value) : undefined}
            onKeyDown={(e) => e.key === 'Enter' && onSubmit && onSubmit()} style={{
            flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text-primary)', fontFamily: 'var(--font-ui)', fontSize: 14, height: 38,
          }} />
          <button onClick={onSubmit} style={{
            flex: 'none', width: 38, height: 38, borderRadius: '50%', border: 'none',
            background: 'var(--accent-blue)', color: '#fff', display: 'inline-flex',
            alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
          }}><I.Send size={17} /></button>
        </div>
        <p style={{ fontSize: 11, color: 'var(--text-muted)', textAlign: 'center', marginTop: 10 }}>AI can make mistakes. Check important info.</p>
      </div>
    </aside>
  );
}

Object.assign(window, { AgentPanel, ParticleOrb, ThinkingDots, GlowCube });
