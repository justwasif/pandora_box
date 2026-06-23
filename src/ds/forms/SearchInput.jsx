import React from 'react';

/**
 * Search field with leading magnifier icon. Used in the topbar ("Search box
 * types…") and the elements library ("Search 10,000+ elements").
 */
export function SearchInput({ placeholder = 'Search…', size = 'md', style = {}, wrapStyle = {}, ...rest }) {
  const [focus, setFocus] = React.useState(false);
  const h = size === 'sm' ? 36 : 44;
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        height: h,
        background: 'var(--bg-card)',
        border: '1px solid ' + (focus ? 'var(--accent-blue)' : 'var(--border-default)'),
        borderRadius: 'var(--radius-sm)',
        padding: '0 14px',
        transition: 'border-color var(--dur-fast) var(--ease-out)',
        ...wrapStyle,
      }}
    >
      <svg viewBox="0 0 24 24" width="17" height="17" style={{ flex: 'none', stroke: 'var(--text-secondary)', strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }}>
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.3-4.3" />
      </svg>
      <input
        placeholder={placeholder}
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
    </div>
  );
}
