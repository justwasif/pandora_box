import React from 'react';

/**
 * Circular material/colour swatch. Shows a blue selection ring when active.
 * Pass `color` (any CSS colour) and optional `title`.
 */
export function ColorSwatch({ color = '#fff', selected = false, size = 44, title = '', onClick, style = {} }) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      style={{
        width: size,
        height: size,
        flex: 'none',
        borderRadius: 'var(--radius-circle)',
        background: color,
        cursor: 'pointer',
        padding: 0,
        border: '2px solid ' + (selected ? 'var(--accent-blue)' : 'transparent'),
        boxShadow: selected
          ? '0 0 0 2px var(--bg-secondary) inset, 0 0 0 1px var(--border-default)'
          : '0 0 0 1px var(--border-default)',
        outline: selected ? '2px solid var(--accent-blue)' : 'none',
        outlineOffset: 2,
        transition: 'var(--transition-base)',
        ...style,
      }}
    />
  );
}
