import React from 'react';

/**
 * Segmented control — a carded group of mutually exclusive options with the
 * active segment filled blue. Used for Wireframe / Shaded / Realistic and
 * Custom / Presets. Each option may carry an icon.
 */
export function SegmentedControl({ options = [], value, defaultValue, onChange, style = {} }) {
  const items = options.map((o) => (typeof o === 'string' ? { label: o, value: o } : o));
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const active = isControlled ? value : internal;

  const select = (v) => {
    if (!isControlled) setInternal(v);
    onChange && onChange(v);
  };

  return (
    <div
      style={{
        display: 'inline-flex',
        padding: 4,
        gap: 4,
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-sm)',
        ...style,
      }}
    >
      {items.map((o) => {
        const on = o.value === active;
        return (
          <button
            key={o.value}
            type="button"
            onClick={() => select(o.value)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 7,
              flex: 1,
              height: 32,
              padding: '0 14px',
              border: 'none',
              borderRadius: 'var(--radius-xs)',
              background: on ? 'var(--accent-blue)' : 'transparent',
              color: on ? '#fff' : 'var(--text-secondary)',
              fontFamily: 'var(--font-ui)',
              fontSize: 'var(--fs-secondary)',
              fontWeight: 'var(--fw-medium)',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              transition: 'var(--transition-base)',
            }}
          >
            {o.icon && <span style={{ display: 'inline-flex', width: 15, height: 15 }}>{o.icon}</span>}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
