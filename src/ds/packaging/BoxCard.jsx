import React from 'react';

/**
 * Box-type selection card — image fills the top, name + description below,
 * optional "Popular" badge and an arrow action button. Supports a selected
 * (blue glow) state and a disabled (dimmed, not-allowed) state.
 */
export function BoxCard({
  name,
  description,
  image = '',
  badge = '',
  selected = false,
  disabled = false,
  onClick,
  style = {},
}) {
  const [hover, setHover] = React.useState(false);
  const lift = hover && !disabled;

  return (
    <div
      onClick={disabled ? undefined : onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        background: selected ? 'var(--bg-selected)' : 'var(--bg-card)',
        border: '1px solid ' + (selected ? 'var(--accent-blue)' : (lift ? 'var(--border-strong)' : 'var(--border-default)')),
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        boxShadow: selected ? 'var(--glow-blue-sm)' : (lift ? 'var(--shadow-card)' : 'none'),
        transform: lift ? 'translateY(-2px)' : 'none',
        transition: 'var(--transition-base)',
        ...style,
      }}
    >
      {badge && (
        <span style={{ position: 'absolute', top: 16, right: 16, zIndex: 2 }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', background: 'var(--accent-blue)', color: '#fff',
            fontSize: 11, fontWeight: 'var(--fw-medium)', padding: '3px 10px', borderRadius: 'var(--radius-pill)',
          }}>{badge}</span>
        </span>
      )}

      <div style={{
        height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'radial-gradient(120% 100% at 50% 0%, #131b2e 0%, #0c1220 100%)', overflow: 'hidden',
      }}>
        {image
          ? <img src={image} alt={name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <span style={{ color: 'var(--text-muted)', fontSize: 13 }}>No preview</span>}
      </div>

      <div style={{ padding: 16, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <div style={{ fontSize: 'var(--fs-card-title)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)', marginBottom: 6 }}>{name}</div>
          <div style={{ fontSize: 'var(--fs-secondary)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-snug)', maxWidth: 240 }}>{description}</div>
        </div>
        <span style={{
          flex: 'none', width: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          background: 'var(--border-default)', borderRadius: 'var(--radius-sm)', color: 'var(--text-primary)',
        }}>
          <svg viewBox="0 0 24 24" width="16" height="16" style={{ stroke: 'currentColor', strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }}>
            <path d="M7 17 17 7" /><path d="M9 7h8v8" />
          </svg>
        </span>
      </div>
    </div>
  );
}
