import React from 'react';

/**
 * Dark select / dropdown trigger with chevron. Pass `options` (array of
 * strings or {label,value}) for a native select, or use as a styled trigger.
 */
export function Select({ options = [], value, defaultValue, onChange, style = {}, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const opts = options.map((o) => (typeof o === 'string' ? { label: o, value: o } : o));
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        height: 40,
        background: 'var(--bg-primary)',
        border: '1px solid ' + (focus ? 'var(--accent-blue)' : 'var(--border-default)'),
        borderRadius: 'var(--radius-sm)',
        padding: '0 12px',
        transition: 'border-color var(--dur-fast) var(--ease-out)',
        ...style,
      }}
    >
      <select
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          appearance: 'none',
          WebkitAppearance: 'none',
          flex: 1,
          background: 'transparent',
          border: 'none',
          outline: 'none',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-ui)',
          fontSize: 'var(--fs-body)',
          cursor: 'pointer',
          paddingRight: 18,
        }}
        {...rest}
      >
        {opts.map((o) => (
          <option key={o.value} value={o.value} style={{ background: 'var(--bg-elevated)' }}>{o.label}</option>
        ))}
      </select>
      <svg viewBox="0 0 24 24" width="16" height="16" style={{ position: 'absolute', right: 12, pointerEvents: 'none', stroke: 'var(--text-secondary)', strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }}>
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
