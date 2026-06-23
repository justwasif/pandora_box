import React from 'react';

/**
 * Tool-rail button — icon stacked above a label. Used in the 3D editor's
 * bottom toolbar (Select / Pan / Rotate / Zoom / Fit View / Measure) and the
 * dieline left rail. Active state turns blue.
 */
export function ToolButton({ children, label = '', active = false, onClick, style = {} }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 5,
        width: 60,
        padding: '8px 4px',
        border: 'none',
        borderRadius: 'var(--radius-sm)',
        background: active ? 'var(--accent-blue)' : (hover ? 'var(--bg-card-hover)' : 'transparent'),
        color: active ? '#fff' : (hover ? 'var(--text-primary)' : 'var(--text-secondary)'),
        cursor: 'pointer',
        transition: 'var(--transition-base)',
        ...style,
      }}
    >
      <span style={{ display: 'inline-flex', width: 18, height: 18 }}>{children}</span>
      <span style={{ fontFamily: 'var(--font-ui)', fontSize: 11, fontWeight: 'var(--fw-medium)' }}>{label}</span>
    </button>
  );
}
