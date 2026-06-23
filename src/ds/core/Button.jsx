import React from 'react';

/**
 * PackQ primary action button.
 * Variants: primary (blue), secondary (outlined), ghost (text), danger.
 * Sizes: sm | md | lg. Optional leading/trailing icon (pass SVG/element).
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { height: 32, padding: '0 12px', fontSize: 13 },
    md: { height: 40, padding: '0 16px', fontSize: 14 },
    lg: { height: 44, padding: '0 20px', fontSize: 14 },
  };

  const variants = {
    primary: {
      background: 'var(--accent-blue)',
      color: 'var(--text-on-accent)',
      border: '1px solid var(--accent-blue)',
    },
    secondary: {
      background: 'var(--bg-card)',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-default)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--text-secondary)',
      border: '1px solid transparent',
    },
    danger: {
      background: 'transparent',
      color: 'var(--status-danger)',
      border: '1px solid rgba(239,68,68,0.4)',
    },
  };

  const [hover, setHover] = React.useState(false);
  const v = variants[variant] || variants.primary;
  const hoverStyle = !disabled && hover ? (
    variant === 'primary'
      ? { background: 'var(--accent-blue-hover)', borderColor: 'var(--accent-blue-hover)' }
      : variant === 'secondary'
      ? { background: 'var(--bg-card-hover)', borderColor: 'var(--border-strong)' }
      : variant === 'danger'
      ? { background: 'rgba(239,68,68,0.10)' }
      : { background: 'var(--accent-blue-faint)', color: 'var(--text-primary)' }
  ) : {};

  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        width: fullWidth ? '100%' : 'auto',
        fontFamily: 'var(--font-ui)',
        fontWeight: 'var(--fw-medium)',
        borderRadius: 'var(--radius-sm)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.45 : 1,
        whiteSpace: 'nowrap',
        transition: 'var(--transition-base)',
        ...sizes[size],
        ...v,
        ...hoverStyle,
        ...style,
      }}
      {...rest}
    >
      {iconLeft && <span style={{ display: 'inline-flex', width: 16, height: 16 }}>{iconLeft}</span>}
      {children}
      {iconRight && <span style={{ display: 'inline-flex', width: 16, height: 16 }}>{iconRight}</span>}
    </button>
  );
}
