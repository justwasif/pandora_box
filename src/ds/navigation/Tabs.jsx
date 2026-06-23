import React from 'react';

/**
 * Tab strip. variant 'pill' (filter tabs — active tab is a blue pill) or
 * 'underline' (panel tabs — Material/Inside/Finish, blue underline).
 * Controlled via `value` + `onChange(value)`.
 */
export function Tabs({ tabs = [], value, defaultValue, onChange, variant = 'underline', style = {} }) {
  const items = tabs.map((t) => (typeof t === 'string' ? { label: t, value: t } : t));
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue ?? items[0]?.value);
  const active = isControlled ? value : internal;

  const select = (v) => {
    if (!isControlled) setInternal(v);
    onChange && onChange(v);
  };

  if (variant === 'pill') {
    return (
      <div style={{ display: 'flex', gap: 8, ...style }}>
        {items.map((t) => {
          const on = t.value === active;
          return (
            <button
              key={t.value}
              type="button"
              onClick={() => select(t.value)}
              style={{
                height: 38,
                padding: '0 18px',
                borderRadius: 'var(--radius-pill)',
                border: 'none',
                background: on ? 'var(--accent-blue)' : 'transparent',
                color: on ? '#fff' : 'var(--text-secondary)',
                fontFamily: 'var(--font-ui)',
                fontSize: 'var(--fs-body)',
                fontWeight: 'var(--fw-medium)',
                cursor: 'pointer',
                transition: 'var(--transition-base)',
              }}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', gap: 4, borderBottom: '1px solid var(--border-default)', ...style }}>
      {items.map((t) => {
        const on = t.value === active;
        return (
          <button
            key={t.value}
            type="button"
            onClick={() => select(t.value)}
            style={{
              height: 40,
              padding: '0 14px',
              border: 'none',
              borderBottom: '2px solid ' + (on ? 'var(--accent-blue)' : 'transparent'),
              marginBottom: -1,
              background: 'transparent',
              color: on ? 'var(--text-primary)' : 'var(--text-secondary)',
              fontFamily: 'var(--font-ui)',
              fontSize: 'var(--fs-body)',
              fontWeight: 'var(--fw-medium)',
              cursor: 'pointer',
              transition: 'var(--transition-base)',
            }}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
