import React from 'react';

/**
 * Number field flanked by minus / plus steppers — the dimension control
 * used throughout the 3D editor (Length, Width, Height, Thickness).
 * Controlled via `value` + `onChange(next)`, or uncontrolled with `defaultValue`.
 */
export function NumberStepper({
  value,
  defaultValue = 0,
  min = 0,
  max = 9999,
  step = 1,
  suffix = '',
  onChange,
  style = {},
}) {
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue);
  const val = isControlled ? value : internal;

  const set = (next) => {
    const clamped = Math.max(min, Math.min(max, next));
    if (!isControlled) setInternal(clamped);
    onChange && onChange(clamped);
  };

  const stepBtn = {
    width: 34,
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'transparent',
    border: 'none',
    borderLeft: '1px solid var(--border-default)',
    color: 'var(--text-secondary)',
    cursor: 'pointer',
    fontSize: 16,
    fontFamily: 'var(--font-ui)',
  };

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        height: 40,
        background: 'var(--bg-primary)',
        border: '1px solid var(--border-default)',
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        ...style,
      }}
    >
      <input
        value={val}
        onChange={(e) => set(Number(e.target.value) || 0)}
        inputMode="numeric"
        style={{
          flex: 1,
          minWidth: 0,
          background: 'transparent',
          border: 'none',
          outline: 'none',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-ui)',
          fontSize: 'var(--fs-body)',
          padding: '0 12px',
        }}
      />
      {suffix && (
        <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-secondary)', paddingRight: 8 }}>{suffix}</span>
      )}
      <button type="button" aria-label="Decrease" style={stepBtn} onClick={() => set(val - step)}>−</button>
      <button type="button" aria-label="Increase" style={stepBtn} onClick={() => set(val + step)}>+</button>
    </div>
  );
}
