/**
 * Linkoo Design Tokens (Tailwind class reference)
 * CSS 변수 원본: src/styles/tokens.css
 */

export const colors = {
  brand: 'bg-brand text-brand-foreground',
  brandMuted: 'bg-brand-muted text-brand',
  success: 'bg-success text-success-foreground',
  successMuted: 'bg-success-muted text-success',
  warning: 'bg-warning text-warning-foreground',
  warningMuted: 'bg-warning-muted text-warning',
  info: 'bg-info text-info-foreground',
  infoMuted: 'bg-info-muted text-info',
  surface: 'bg-surface',
  surfaceRaised: 'bg-surface-raised',
  muted: 'bg-muted text-muted-foreground',
  destructive: 'bg-destructive text-white',
} as const

export const typography = {
  display: 'text-display',
  titleLg: 'text-title-lg',
  titleMd: 'text-title-md',
  bodyLg: 'text-body-lg',
  bodyMd: 'text-body-md',
  bodySm: 'text-body-sm',
  caption: 'text-caption',
  overline: 'text-overline',
} as const

export const spacing = {
  pageX: 'px-page-x',
  pageY: 'py-page-y',
  sectionGap: 'gap-section-gap',
  stackGap: 'gap-stack-gap',
  inlineGap: 'gap-inline-gap',
  0: 'p-0',
  1: 'p-1',
  2: 'p-2',
  3: 'p-3',
  4: 'p-4',
  5: 'p-5',
  6: 'p-6',
  8: 'p-8',
  10: 'p-10',
  12: 'p-12',
  16: 'p-16',
} as const

export const radius = {
  xs: 'rounded-xs',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  full: 'rounded-full',
} as const

export const shadow = {
  xs: 'shadow-elevation-xs',
  sm: 'shadow-elevation-sm',
  md: 'shadow-elevation-md',
  lg: 'shadow-elevation-lg',
  xl: 'shadow-elevation-xl',
  brand: 'shadow-elevation-brand',
} as const

export const componentSize = {
  navHeight: 'h-nav',
  headerHeight: 'h-header',
  inputHeight: 'h-input',
  inputHeightSm: 'h-input-sm',
  buttonHeight: 'h-button',
  buttonHeightSm: 'h-button-sm',
  buttonHeightLg: 'h-button-lg',
} as const

export const designTokens = {
  colors,
  typography,
  spacing,
  radius,
  shadow,
  componentSize,
} as const
