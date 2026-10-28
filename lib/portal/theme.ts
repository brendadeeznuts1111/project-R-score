/**
 * Portal theme tokens — loaded via Bun's jsonc loader.
 * Design-system SSOT: palette + semantic + type + space + motion.
 *
 * @see https://bun.com/docs/bundler/loaders#jsonc
 * @see https://bun.com/docs/bundler#content-types
 * @see public/portal/theme.jsonc
 */
// Bun resolves .jsonc with the jsonc loader (comments stripped).
import themeJson from '../../public/portal/theme.jsonc';

/** Neutral grey scale (subset of Primer-style 50…900). */
export type PortalThemeNeutral = {
  50: string;
  100: string;
  200: string;
  300: string;
  500: string;
  700: string;
  900: string;
};

/**
 * Flat scheme palette — stable keys for color-kernel + existing boards.
 * Nested `neutral` is additive (does not replace bg/surface).
 */
export type PortalThemePalette = {
  bg: string;
  background: string;
  surface: string;
  surfaceDefault: string;
  surfaceHover: string;
  border: string;
  borderDefault: string;
  text: string;
  foreground: string;
  textDim: string;
  textMuted: string;
  accent: string;
  primary: string;
  accentGlow: string;
  green: string;
  yellow: string;
  orange: string;
  red: string;
  maroon: string;
  gradientSubtle: string;
  neutral: PortalThemeNeutral;
};

export type PortalThemeTones = {
  ok: string;
  warn: string;
  old: string;
  bad: string;
  info: string;
  skip: string;
  onStrong: string;
};

export type PortalThemeSemantic = {
  status: {
    fresh: string;
    stale: string;
    old: string;
    critical: string;
  };
  badge: {
    default: string;
    hover: string;
    active: string;
  };
  link: {
    default: string;
    visited: string;
    hover: string;
  };
  group: {
    registry: string;
    ops: string;
    harness: string;
    secrets: string;
    other: string;
  };
  vertical: {
    sportsbook: string;
    crypto: string;
    pph: string;
    sweepstakes: string;
  };
  tier: {
    retail: string;
    vip: string;
    sharp: string;
  };
  pattern: {
    bettor: {
      sharp: string;
    };
  };
};

export type PortalThemeLayers = {
  canvas: string;
  card: string;
  elevated: string;
  inverse: string;
  border: string;
};

export type PortalThemeIdentityColor = {
  border: string;
  text: string;
  bg: string;
};

export type PortalThemeIdentity = {
  venue: Record<
    'polymarket' | 'pinnacle' | 'betfair' | 'kalshi' | 'unknown',
    PortalThemeIdentityColor
  >;
  subsystem: Record<
    | 'packageManager'
    | 'networking'
    | 'bundler'
    | 'sqlite'
    | 'serve'
    | 'ffi'
    | 'streams'
    | 'xml'
    | 'redis'
    | 's3'
    | 'sql'
    | 'test'
    | 'build'
    | 'bundle'
    | 'spawn'
    | 'listen'
    | 'udp'
    | 'cron'
    | 'terminal'
    | 'webview'
    | 'image'
    | 'markdown',
    string
  >;
};

/**
 * Collision-resistant role aliases for the Bun 1.4 release surface.
 * These are projections of the shared kernel, never an independent palette.
 */
export type PortalThemeBun14Namespace = {
  canvas: string;
  surface: string;
  surfaceHover: string;
  surfaceActive: string;
  border: string;
  text: string;
  textMuted: string;
  textOnStrong: string;
  accent: string;
  accentHover: string;
  accentSoft: string;
  success: string;
  warning: string;
  danger: string;
  info: string;
  focusRing: string;
};

export type PortalThemeNamespaces = {
  bun14: PortalThemeBun14Namespace;
  bun?: PortalThemeBun14Namespace;
};

export type PortalThemeTypography = {
  fontSizes: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
  };
  fontWeights: {
    normal: number;
    medium: number;
    semibold: number;
    bold: number;
  };
  lineHeights: {
    tight: number;
    normal: number;
    relaxed: number;
  };
};

export type PortalThemeLayout = {
  /** Legacy single radius (boards still use --radius). */
  radius: string;
  max: string;
  padInline: string;
  padBlock: string;
  fontHero: string;
  fontMetric: string;
  maxWidth: string;
  sidebarWidth: string;
  headerHeight: string;
  gap: string;
  spacing: Record<
    '0' | '1' | '2' | '3' | '4' | '6' | '8' | '12' | '16' | '24' | '32' | '48' | '64',
    string
  >;
  radii: {
    none: string;
    sm: string;
    md: string;
    lg: string;
    full: string;
  };
  shadows: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
};

export type PortalThemeBreakpoints = {
  sm: string;
  md: string;
  lg: string;
  xl: string;
};

export type PortalThemeAnimation = {
  duration: {
    fast: string;
    normal: string;
    slow: string;
  };
  easing: {
    ease: string;
    easeIn: string;
    easeOut: string;
    easeInOut: string;
  };
};

export type PortalCardPalette = {
  bg: string;
  border: string;
  textMain: string;
  textDim: string;
  textInv: string;
  healthOk: string;
  healthWarn: string;
  healthBad: string;
  accent: string;
  accentHover: string;
  skeletonBg: string;
  errorBg: string;
  errorBorder: string;
};

export type PortalThemeColors = {
  background: { canvas: string; card: string; elevated: string; inverse: string };
  text: { primary: string; muted: string; onStrong: string };
  border: { default: string };
  accent: { default: string; hover: string; soft: string };
  status: { success: string; warning: string; danger: string; info: string };
};

export type ThemeSourceType = 'jsonc' | 'css' | 'utilities' | 'xml' | 'rss' | 'integrated';

export type ThemeSource = {
  type: ThemeSourceType;
  path: string;
};

export type ThemeArtifactType =
  'tokens' | 'utilities' | 'xml' | 'rss' | 'demo' | 'scan' | 'integrated';

export type ThemeArtifact = {
  type: ThemeArtifactType;
  path: string;
  generated: boolean;
};

export type PortalTheme = {
  version: string;
  colorSchemeDefault: 'dark' | 'light';
  dark: PortalThemePalette;
  light: PortalThemePalette;
  card: PortalCardPalette;
  fonts: {
    sans: string;
    brand: string;
    mono: string;
  };
  brand: {
    name: 'FactoryWager';
    accent: string;
    wordmark: string;
  };
  tones: PortalThemeTones;
  semantic: PortalThemeSemantic;
  layers: PortalThemeLayers;
  identity: PortalThemeIdentity;
  colors?: PortalThemeColors;
  namespaces: PortalThemeNamespaces;
  typography: PortalThemeTypography;
  layout: PortalThemeLayout;
  breakpoints: PortalThemeBreakpoints;
  animation: PortalThemeAnimation;
};

export const portalTheme = themeJson as PortalTheme;

/** Flat palette keys → CSS custom properties (excludes nested neutral). */
export const FLAT_PALETTE_TO_CSS: Record<Exclude<keyof PortalThemePalette, 'neutral'>, string> = {
  bg: '--bg',
  background: '--background',
  surface: '--surface',
  surfaceDefault: '--surface-default',
  surfaceHover: '--surface-hover',
  border: '--border',
  borderDefault: '--border-default',
  text: '--text',
  foreground: '--foreground',
  textDim: '--text-dim',
  textMuted: '--text-muted',
  accent: '--accent',
  primary: '--primary',
  accentGlow: '--accent-glow',
  green: '--green',
  yellow: '--yellow',
  orange: '--orange',
  red: '--red',
  maroon: '--maroon',
  gradientSubtle: '--gradient-subtle',
};

const NEUTRAL_STEPS = ['50', '100', '200', '300', '500', '700', '900'] as const;

function indentLine(indent: string, line: string): string {
  return `${indent}${line}`;
}

const CARD_TO_CSS: Record<keyof PortalCardPalette, string> = {
  bg: '--portal-card-bg',
  border: '--portal-card-border',
  textMain: '--portal-text-main',
  textDim: '--portal-text-dim',
  textInv: '--portal-text-inv',
  healthOk: '--portal-health-ok',
  healthWarn: '--portal-health-warn',
  healthBad: '--portal-health-bad',
  accent: '--portal-accent',
  accentHover: '--portal-accent-hover',
  skeletonBg: '--portal-skeleton-bg',
  errorBg: '--portal-error-bg',
  errorBorder: '--portal-error-border',
};

export const BUN14_NAMESPACE_TO_CSS: Record<keyof PortalThemeBun14Namespace, string> = {
  canvas: '--fw-bun-14-color-canvas',
  surface: '--fw-bun-14-color-surface',
  surfaceHover: '--fw-bun-14-color-surface-hover',
  surfaceActive: '--fw-bun-14-color-surface-active',
  border: '--fw-bun-14-color-border',
  text: '--fw-bun-14-color-text',
  textMuted: '--fw-bun-14-color-text-muted',
  textOnStrong: '--fw-bun-14-color-text-on-strong',
  accent: '--fw-bun-14-color-accent',
  accentHover: '--fw-bun-14-color-accent-hover',
  accentSoft: '--fw-bun-14-color-accent-soft',
  success: '--fw-bun-14-color-success',
  warning: '--fw-bun-14-color-warning',
  danger: '--fw-bun-14-color-danger',
  info: '--fw-bun-14-color-info',
  focusRing: '--fw-bun-14-color-focus-ring',
};
function paletteBlock(palette: PortalThemePalette, indent = '  '): string {
  const flat = (Object.keys(FLAT_PALETTE_TO_CSS) as Array<keyof typeof FLAT_PALETTE_TO_CSS>)
    .map(k => indentLine(indent, `${FLAT_PALETTE_TO_CSS[k]}: ${palette[k]};`))
    .join('\n');
  const neutrals = NEUTRAL_STEPS.map(step =>
    indentLine(indent, `--neutral-${step}: ${palette.neutral[step]};`)
  ).join('\n');
  return `${flat}\n${neutrals}`;
}

function mapEntries(
  record: Record<string, string | number>,
  toCss: (key: string) => string,
  indent = '  '
): string {
  return Object.entries(record)
    .map(([k, v]) => indentLine(indent, `${toCss(k)}: ${v};`))
    .join('\n');
}

/** Emit CSS custom properties from theme.jsonc (dark :root + light override). */
function cardBlock(card: PortalCardPalette, indent = '  '): string {
  return (Object.keys(CARD_TO_CSS) as Array<keyof PortalCardPalette>)
    .map(k => `${indent}${CARD_TO_CSS[k]}: ${card[k]};`)
    .join('\n');
}

function bun14NamespaceBlock(namespace: PortalThemeBun14Namespace, indent = '  '): string {
  return (Object.keys(BUN14_NAMESPACE_TO_CSS) as Array<keyof PortalThemeBun14Namespace>)
    .map(k => `${indent}${BUN14_NAMESPACE_TO_CSS[k]}: ${namespace[k]};`)
    .join('\n');
}

const VENUE_CSS_PREFIX: Record<keyof PortalThemeIdentity['venue'], string> = {
  polymarket: 'poly',
  pinnacle: 'pinnacle',
  betfair: 'betfair',
  kalshi: 'kalshi',
  unknown: 'unknown',
};

const SUBSYSTEM_CSS_NAME: Record<keyof PortalThemeIdentity['subsystem'], string> = {
  packageManager: 'package-manager',
  networking: 'networking',
  bundler: 'bundler',
  sqlite: 'sqlite',
  serve: 'serve',
  ffi: 'ffi',
  streams: 'streams',
  xml: 'xml',
  redis: 'redis',
  s3: 's3',
  sql: 'sql',
  test: 'test',
  build: 'build',
  bundle: 'bundle',
  spawn: 'spawn',
  listen: 'listen',
  udp: 'udp',
  cron: 'cron',
  terminal: 'terminal',
  webview: 'webview',
  image: 'image',
  markdown: 'markdown',
};

function identityBlock(identity: PortalThemeIdentity, indent = '  '): string {
  const venues = (Object.keys(identity.venue) as Array<keyof PortalThemeIdentity['venue']>)
    .flatMap(venue => {
      const prefix = VENUE_CSS_PREFIX[venue];
      const value = identity.venue[venue];
      return [
        `${indent}--venue-${prefix}-border: ${value.border};`,
        `${indent}--venue-${prefix}-text: ${value.text};`,
        `${indent}--venue-${prefix}-bg: ${value.bg};`,
      ];
    })
    .join('\n');
  const subsystems = (
    Object.keys(identity.subsystem) as Array<keyof PortalThemeIdentity['subsystem']>
  )
    .map(key => `${indent}--subsystem-${SUBSYSTEM_CSS_NAME[key]}: ${identity.subsystem[key]};`)
    .join('\n');
  return `${venues}\n${subsystems}`;
}

export function renderThemeTokensCss(theme: PortalTheme = portalTheme): string {
  const {
    brand,
    fonts,
    layout,
    tones,
    semantic,
    layers,
    identity,
    typography,
    breakpoints,
    animation,
    dark,
    light,
    card,
  } = theme;

  const rootBody = [
    paletteBlock(dark),
    cardBlock(card),
    // Legacy board chrome
    `  --radius: ${layout.radius};`,
    `  --font-sans: ${fonts.sans};`,
    `  --font-brand: ${fonts.brand};`,
    `  --font-mono: ${fonts.mono};`,
    '  --font: var(--font-sans);',
    `  --brand-accent: ${brand.accent};`,
    `  --brand-wordmark: ${brand.wordmark};`,
    // Tones + soft fills
    `  --tone-ok: ${tones.ok};`,
    `  --tone-warn: ${tones.warn};`,
    `  --tone-old: ${tones.old};`,
    `  --tone-bad: ${tones.bad};`,
    `  --tone-info: ${tones.info};`,
    `  --tone-skip: ${tones.skip};`,
    `  --tone-on-strong: ${tones.onStrong};`,
    '  --tone-ok-bg: color-mix(in srgb, var(--tone-ok) 14%, transparent);',
    '  --tone-warn-bg: color-mix(in srgb, var(--tone-warn) 14%, transparent);',
    '  --tone-old-bg: color-mix(in srgb, var(--tone-old) 14%, transparent);',
    '  --tone-bad-bg: color-mix(in srgb, var(--tone-bad) 14%, transparent);',
    '  --tone-info-bg: color-mix(in srgb, var(--tone-info) 14%, transparent);',
    '  --tone-skip-bg: color-mix(in srgb, var(--tone-skip) 12%, transparent);',
    '  --glow-accent: 0 0 20px var(--accent-glow);',
    // Layers
    `  --bg-canvas: ${layers.canvas};`,
    `  --bg-card: ${layers.card};`,
    `  --bg-elevated: ${layers.elevated};`,
    `  --bg-inverse: ${layers.inverse};`,
    `  --layer-border: ${layers.border};`,
    // Non-status venue and subsystem identities
    identityBlock(identity),
    // Semantic status (bake age · pills · freshness)
    `  --status-fresh: ${semantic.status.fresh};`,
    `  --status-stale: ${semantic.status.stale};`,
    `  --status-old: ${semantic.status.old};`,
    `  --status-critical: ${semantic.status.critical};`,
    '  --status-fresh-bg: var(--tone-ok-bg);',
    '  --status-stale-bg: var(--tone-warn-bg);',
    '  --status-old-bg: var(--tone-old-bg);',
    '  --status-critical-bg: var(--tone-bad-bg);',
    // Badge / link / group
    `  --badge-default: ${semantic.badge.default};`,
    `  --badge-hover: ${semantic.badge.hover};`,
    `  --badge-active: ${semantic.badge.active};`,
    `  --link-default: ${semantic.link.default};`,
    `  --link-visited: ${semantic.link.visited};`,
    `  --link-hover: ${semantic.link.hover};`,
    `  --group-registry: ${semantic.group.registry};`,
    `  --group-ops: ${semantic.group.ops};`,
    `  --group-harness: ${semantic.group.harness};`,
    `  --group-secrets: ${semantic.group.secrets};`,
    `  --group-other: ${semantic.group.other};`,
    // Operator verticals (chips · badges) + profile tiers — closed palette aliases
    `  --vertical-sportsbook: ${semantic.vertical.sportsbook};`,
    `  --vertical-crypto: ${semantic.vertical.crypto};`,
    `  --vertical-pph: ${semantic.vertical.pph};`,
    `  --vertical-sweepstakes: ${semantic.vertical.sweepstakes};`,
    `  --tier-retail: ${semantic.tier.retail};`,
    `  --tier-vip: ${semantic.tier.vip};`,
    `  --tier-sharp: ${semantic.tier.sharp};`,
    // Typography
    mapEntries(typography.fontSizes, k => `--text-${k}`),
    mapEntries(
      Object.fromEntries(Object.entries(typography.fontWeights).map(([k, v]) => [k, String(v)])),
      k => `--font-weight-${k}`
    ),
    mapEntries(
      Object.fromEntries(Object.entries(typography.lineHeights).map(([k, v]) => [k, String(v)])),
      k => `--leading-${k}`
    ),
    // Layout shell + scales
    `  --layout-max: ${layout.max};`,
    `  --layout-max-width: ${layout.maxWidth};`,
    `  --layout-sidebar: ${layout.sidebarWidth};`,
    `  --layout-header: ${layout.headerHeight};`,
    `  --layout-gap: ${layout.gap};`,
    `  --pad-inline: ${layout.padInline};`,
    `  --pad-block: ${layout.padBlock};`,
    `  --font-hero: ${layout.fontHero};`,
    `  --font-metric: ${layout.fontMetric};`,
    mapEntries(layout.spacing, k => `--space-${k}`),
    mapEntries(layout.radii, k => `--radius-${k}`),
    mapEntries(layout.shadows, k => `--shadow-${k}`),
    // Breakpoints (for container queries / JS; media needs raw values)
    mapEntries(breakpoints, k => `--bp-${k}`),
    // Motion
    mapEntries(animation.duration, k => `--duration-${k}`),
    // ease → --ease-default; easeIn → --ease-in (key already starts with "ease")
    mapEntries(animation.easing, k => (k === 'ease' ? '--ease-default' : `--${kebab(k)}`)),
  ]
    .filter(Boolean)
    .join('\n');

  return [
    '/* GENERATED — do not edit. Source: public/portal/theme.jsonc */',
    '/* bun run portal:theme:sync */',
    '/* @see https://bun.com/docs/bundler/loaders#jsonc */',
    '',
    ':root {',
    `  color-scheme: ${theme.colorSchemeDefault};`,
    rootBody,
    '}',
    '',
    "html[data-theme='light'] {",
    '  color-scheme: light;',
    paletteBlock(light),
    '}',
    '',
  ].join('\n');
}

/** Emit the Bun 1.4 namespace separately so shared chrome does not duplicate it per route. */
export function renderBun14NamespaceCss(theme: PortalTheme = portalTheme): string {
  return [
    '/* GENERATED — do not edit. Source: public/portal/theme.jsonc#namespaces.bun14 */',
    '/* bun run portal:theme:sync */',
    '/* Route-scoped projection of the shared FactoryWager color kernel. */',
    '',
    '.bun-board {',
    bun14NamespaceBlock(theme.namespaces.bun14),
    '}',
    '',
  ].join('\n');
}

/** camelCase → kebab-case for CSS var suffixes (easeIn → ease-in). */
function kebab(s: string): string {
  return s.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`);
}
