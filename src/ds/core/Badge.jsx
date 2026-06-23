import React from 'react';

/**
 * Small pill label. tone: blue (Popular), beta (BETA badge), success,
 * danger, neutral. size: sm | md.
 */
export function Badge({ children, tone = 'blue', size = 'md', style = {}, ...rest }) {
  const tones = {
    blue:    { background: 'var(--accent-blue)', color: '#fff', border: 'none' },
    beta:    { background: 'var(--accent-blue-faint)', color: 'var(--accent-blue-light)', border: '1px solid var(--accent-blue-soft)' },
    success: { background: 'rgba(34,197,94,0.14)', color: 'var(--status-success)', border: '1px solid rgba(34,197,94,0.3)' },
    danger:  { background: 'rgba(239,68,68,0.14)', color: 'var(--status-danger)', border: '1px solid rgba(239,68,68,0.3)' },
    neutral: { background: 'var(--bg-card-hover)', color: 'var(--text-secondary)', border: '1px solid var(--border-default)' },
    gold:    { background: 'rgba(201,168,76,0.14)', color: 'var(--gold)', border: '1px solid rgba(201,168,76,0.35)' },
  };
  const sizes = {
    sm: { fontSize: 10, padding: '2px 7px', letterSpacing: '0.06em' },
    md: { fontSize: 11, padding: '3px 10px', letterSpacing: '0.04em' },
  };
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        fontFamily: 'var(--font-ui)',
        fontWeight: 'var(--fw-medium)',
        borderRadius: 'var(--radius-pill)',
        lineHeight: 1.4,
        whiteSpace: 'nowrap',
        ...sizes[size],
        ...tones[tone],
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
