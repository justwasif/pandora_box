import React from 'react';

/**
 * Text / number input. Dark field, blue focus ring. Optional `suffix`
 * (e.g. unit "mm") rendered inside the field on the right.
 */
export function Input({ suffix = '', size = 'md', style = {}, wrapStyle = {}, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const h = size === 'sm' ? 34 : 40;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        height: h,
        background: 'var(--bg-primary)',
        border: '1px solid ' + (focus ? 'var(--accent-blue)' : 'var(--border-default)'),
        borderRadius: 'var(--radius-sm)',
        padding: '0 12px',
        transition: 'border-color var(--dur-fast) var(--ease-out)',
        boxShadow: focus ? 'var(--accent-blue-faint) 0 0 0 3px' : 'none',
        ...wrapStyle,
      }}
    >
      <input
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          flex: 1,
          minWidth: 0,
          background: 'transparent',
          border: 'none',
          outline: 'none',
          color: 'var(--text-primary)',
          fontFamily: 'var(--font-ui)',
          fontSize: 'var(--fs-body)',
          ...style,
        }}
        {...rest}
      />
      {suffix && (
        <span style={{ color: 'var(--text-secondary)', fontSize: 'var(--fs-secondary)', marginLeft: 8, flex: 'none' }}>
          {suffix}
        </span>
      )}
    </div>
  );
}
