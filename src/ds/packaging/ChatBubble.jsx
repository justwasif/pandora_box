import React from 'react';

/**
 * Chat message bubble for the PackQ AI panel.
 * role 'user' — right-aligned dark-blue bubble with timestamp.
 * role 'ai'   — left-aligned block with PackQ avatar, name + timestamp header.
 */
export function ChatBubble({ role = 'ai', author = '', time = '', children, style = {} }) {
  if (role === 'user') {
    return (
      <div style={{ display: 'flex', justifyContent: 'flex-end', ...style }}>
        <div style={{
          maxWidth: '85%',
          background: 'var(--bg-selected)',
          border: '1px solid var(--border-selected)',
          borderRadius: '12px 12px 4px 12px',
          padding: '12px 14px',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 6 }}>
            <span style={{ fontSize: 'var(--fs-secondary)', fontWeight: 'var(--fw-medium)', color: 'var(--text-primary)' }}>{author || 'You'}</span>
            {time && <span style={{ fontSize: 'var(--fs-small)', color: 'var(--text-secondary)' }}>{time}</span>}
          </div>
          <div style={{ fontSize: 'var(--fs-body)', color: 'var(--text-primary)', lineHeight: 'var(--lh-snug)' }}>{children}</div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: 12, ...style }}>
      <span style={{
        flex: 'none', width: 34, height: 34, borderRadius: 'var(--radius-sm)',
        background: 'var(--accent-blue-faint)', border: '1px solid var(--accent-blue-soft)',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <svg viewBox="0 0 24 24" width="18" height="18" style={{ stroke: 'var(--accent-blue-light)', strokeWidth: 2, fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }}>
          <path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M3 8l9 5 9-5" />
        </svg>
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <span style={{ fontSize: 'var(--fs-secondary)', fontWeight: 'var(--fw-semibold)', color: 'var(--text-primary)' }}>{author || 'PackQ AI'}</span>
          {time && <span style={{ fontSize: 'var(--fs-small)', color: 'var(--text-secondary)' }}>{time}</span>}
        </div>
        <div style={{ fontSize: 'var(--fs-body)', color: 'var(--text-secondary)', lineHeight: 'var(--lh-normal)' }}>{children}</div>
      </div>
    </div>
  );
}
