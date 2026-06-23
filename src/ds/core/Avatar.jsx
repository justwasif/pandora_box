import React from 'react';

/**
 * Circular avatar with initials fallback. Used in the sidebar user row.
 * Pass `src` for an image, otherwise renders `initials` on a blue tint.
 */
export function Avatar({ src = '', initials = '', size = 36, style = {}, ...rest }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flex: 'none',
        borderRadius: 'var(--radius-circle)',
        overflow: 'hidden',
        background: 'var(--accent-blue-faint)',
        color: 'var(--accent-blue-light)',
        fontFamily: 'var(--font-ui)',
        fontWeight: 'var(--fw-semibold)',
        fontSize: Math.round(size * 0.36),
        border: '1px solid var(--border-default)',
        ...style,
      }}
      {...rest}
    >
      {src
        ? <img src={src} alt={initials} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : initials}
    </span>
  );
}
