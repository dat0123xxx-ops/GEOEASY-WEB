/** Semantic references resolved by the active palette in theme.css. */
export const DESIGN_TOKENS = {
  color: {
    background: 'var(--color-bg)', surface: 'var(--color-surface)',
    heading: 'var(--color-heading)', text: 'var(--color-text)', muted: 'var(--color-muted)',
    primary: 'var(--color-primary)', primaryHover: 'var(--color-primary-hover)',
    onPrimary: 'var(--color-on-primary)', action: 'var(--color-action)',
    onAction: 'var(--color-on-action)', accentLime: 'var(--color-accent-lime)',
    onAccent: 'var(--color-on-accent)', border: 'var(--color-border)', focus: 'var(--color-focus)',
  },
  typography: {
    fontFamily: 'var(--ge-font-family)', caption: 'var(--ge-text-caption)',
    small: 'var(--ge-text-small)', body: 'var(--ge-text-body)', lead: 'var(--ge-text-lead)',
    lineHeight: 'var(--ge-line-body)',
  },
  radius: {
    card: 'var(--ge-radius-card)', feature: 'var(--ge-radius-feature)',
    nested: 'var(--ge-radius-panel)', button: 'var(--ge-radius-pill)',
  },
  spacing: {
    small: 'var(--ge-space-2)', medium: 'var(--ge-space-4)',
    large: 'var(--ge-space-6)', card: 'var(--ge-card-padding)',
  },
  touchTarget: { minSize: 'var(--ge-touch-target)' },
} as const;

export const GEOEASY_FROSTED_GLASS_TOKENS = {
  blur: 'var(--ge-glass-blur)', background: 'var(--ge-glass-bg)',
  backgroundHover: 'var(--ge-glass-bg-hover)', border: 'var(--ge-glass-border)',
  shadow: 'var(--ge-glass-shadow)', shadowHover: 'var(--ge-glass-shadow-hover)',
  radius: DESIGN_TOKENS.radius,
} as const;
