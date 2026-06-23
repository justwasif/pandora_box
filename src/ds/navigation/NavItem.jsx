import React from 'react';

/**
 * Sidebar navigation item — icon + label, with an active treatment
 * (blue left border + faint blue fill + blue text).
 */
export function NavItem({ children, icon = null, active = false, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 13,
        width: '100%',
        height: 44,
        padding: '0 16px',
        border: 'none',
        borderLeft: '3px solid ' + (active ? 'var(--accent-blue)' : 'transparent'),
        background: active ? 'var(--accent-blue-faint)' : (hover ? 'var(--bg-card)' : 'transparent'),
        color: active ? 'var(--accent-blue-light)' : (hover ? 'var(--text-primary)' : 'var(--text-secondary)'),
        fontFamily: 'var(--font-ui)',
        fontSize: 'var(--fs-body)',
        fontWeight: active ? 'var(--fw-medium)' : 'var(--fw-regular)',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'var(--transition-base)',
        ...style,
      }}
      {...rest}
    >
      {icon && (
        <span style={{ display: 'inline-flex', width: 18, height: 18, flex: 'none' }}>{icon}</span>
      )}
      {children}
    </button>
  );
}
