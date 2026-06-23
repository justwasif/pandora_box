import React from 'react';

/**
 * Checkbox with label — the "Show Bleed / Margin / Safe Zone" view toggles.
 * Controlled (`checked` + `onChange`) or uncontrolled (`defaultChecked`).
 */
export function Checkbox({ label = '', checked, defaultChecked = false, onChange, style = {} }) {
  const isControlled = checked !== undefined;
  const [internal, setInternal] = React.useState(defaultChecked);
  const on = isControlled ? checked : internal;

  const toggle = () => {
    const next = !on;
    if (!isControlled) setInternal(next);
    onChange && onChange(next);
  };

  return (
    <label
      onClick={toggle}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        cursor: 'pointer',
        userSelect: 'none',
        fontFamily: 'var(--font-ui)',
        fontSize: 'var(--fs-body)',
        color: 'var(--text-primary)',
        ...style,
      }}
    >
      <span
        style={{
          width: 18,
          height: 18,
          flex: 'none',
          borderRadius: 5,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: on ? 'var(--accent-blue)' : 'var(--bg-primary)',
          border: '1px solid ' + (on ? 'var(--accent-blue)' : 'var(--border-strong)'),
          transition: 'var(--transition-base)',
        }}
      >
        {on && (
          <svg viewBox="0 0 24 24" width="12" height="12" style={{ stroke: '#fff', strokeWidth: 3, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }}>
            <path d="M5 12l5 5L20 7" />
          </svg>
        )}
      </span>
      {label}
    </label>
  );
}
