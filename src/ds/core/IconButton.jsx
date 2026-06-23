import React from 'react';

/**
 * Square icon-only button — topbar controls (undo/redo, notifications),
 * close/refresh on panels, the dieline tool rail.
 * Variants: default (carded) | ghost (transparent) | active (blue).
 */
export function IconButton({
  children,
  variant = 'default',
  size = 36,
  active = false,
  label = '',
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const isActive = active || variant === 'active';

  const base = {
    default: { background: 'var(--bg-card)', border: '1px solid var(--border-default)', color: 'var(--text-secondary)' },
    ghost:   { background: 'transparent', border: '1px solid transparent', color: 'var(--text-secondary)' },
    active:  { background: 'var(--accent-blue)', border: '1px solid var(--accent-blue)', color: 'var(--text-on-accent)' },
  }[isActive ? 'active' : variant];

  const hoverStyle = hover && !isActive
    ? { background: 'var(--bg-card-hover)', borderColor: 'var(--border-strong)', color: 'var(--text-primary)' }
    : hover && isActive
    ? { background: 'var(--accent-blue-hover)', borderColor: 'var(--accent-blue-hover)' }
    : {};

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flex: 'none',
        borderRadius: 'var(--radius-sm)',
        cursor: 'pointer',
        transition: 'var(--transition-base)',
        ...base,
        ...hoverStyle,
        ...style,
      }}
      {...rest}
    >
      <span style={{ display: 'inline-flex', width: Math.round(size * 0.46), height: Math.round(size * 0.46) }}>
        {children}
      </span>
    </button>
  );
}
