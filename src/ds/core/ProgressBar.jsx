import React from 'react';

/**
 * Thin progress bar. Used for the plan-usage meter in the sidebar.
 * `value` is 0–100. Optional `label` and `caption` rows above the track.
 */
export function ProgressBar({ value = 0, height = 6, style = {}, ...rest }) {
  const pct = Math.max(0, Math.min(100, value));
  return (
    <div
      style={{
        width: '100%',
        height,
        borderRadius: 'var(--radius-pill)',
        background: 'var(--bg-card)',
        overflow: 'hidden',
        ...style,
      }}
      {...rest}
    >
      <div
        style={{
          width: pct + '%',
          height: '100%',
          borderRadius: 'var(--radius-pill)',
          background: 'var(--accent-blue)',
          transition: 'width var(--dur-slow) var(--ease-out)',
        }}
      />
    </div>
  );
}
