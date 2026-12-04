// 1:1 Obsidian Prism Optical Theme Tokens, DSH theme.overrideTokens(), Runtime CSS & Plugin UI Chrome CSS.

const DARK_PALETTES = Object.freeze({
  obsidian: Object.freeze({
    base: '#0B0B0E',
    content: '#0E0E11',
    sidebar: '#09090B',
    layer1: '#141418',
    layer2: '#1C1C22',
    layer3: '#202534',
    overlay: '#17181E',
    card: '#141418',
    bubble: 'rgba(255, 255, 255, 0.055)',
    border1: 'rgba(218, 228, 255, 0.055)',
    border2: 'rgba(218, 228, 255, 0.095)',
    border3: 'rgba(218, 228, 255, 0.14)',
    fg: '#F2F2F5',
    fgSecondary: '#C4C4CE',
    fgMuted: '#8A8A98',
    placeholder: '#626270',
    primary: '#669DF6',
    link: '#8AB4F8',
    error: '#E5534B',
    warn: '#F2B84B',
    success: '#50A37B',
    specular: 'rgba(255, 255, 255, 0.10)',
    rippleInk: '#92949C',
    rippleWave: '#D6DAE4',
    vialTone: 'cobalt',
    shadow: '0 1px 2px rgba(0,0,0,0.44), 0 12px 32px -8px rgba(0,0,0,0.62)',
    cardShadow: 'inset 0 1px 0 rgba(255,255,255,0.09), 0 8px 24px -8px rgba(0,0,0,0.58)',
  }),
  warm: Object.freeze({
    base: '#141413',
    content: '#141413',
    sidebar: '#10100F',
    layer1: '#1B1A18',
    layer2: '#22201D',
    layer3: '#2B2723',
    overlay: '#191816',
    card: '#1B1A18',
    bubble: 'rgba(245, 240, 230, 0.06)',
    border1: 'rgba(245, 240, 230, 0.06)',
    border2: 'rgba(245, 240, 230, 0.10)',
    border3: 'rgba(245, 240, 230, 0.15)',
    fg: '#F2EFE9',
    fgSecondary: '#CEC8BC',
    fgMuted: '#A39E93',
    placeholder: '#6E6A61',
    primary: '#D97757',
    link: '#E59377',
    error: '#E5534B',
    warn: '#E5A93B',
    success: '#56A87E',
    specular: 'rgba(255, 248, 236, 0.08)',
    rippleInk: '#B4AEA2',
    rippleWave: '#D97757',
    vialTone: 'amber',
    shadow: '0 1px 2px rgba(0,0,0,0.44), 0 12px 30px -8px rgba(0,0,0,0.58)',
    cardShadow: 'inset 0 1px 0 rgba(255,248,236,0.08), 0 10px 28px -8px rgba(0,0,0,0.52)',
  }),
});

const LIGHT_PALETTES = Object.freeze({
  crystal: Object.freeze({
    base: '#F4F7FB',
    content: '#F4F7FB',
    sidebar: '#E8EEF6',
    layer1: '#FFFFFF',
    layer2: '#E9EFF8',
    layer3: '#EDF3FB',
    overlay: '#F8FBFF',
    card: '#FFFFFF',
    bubble: '#EAF1FB',
    border1: 'rgba(15, 23, 42, 0.085)',
    border2: 'rgba(15, 23, 42, 0.135)',
    border3: 'rgba(15, 23, 42, 0.18)',
    fg: '#0F172A',
    fgSecondary: '#334155',
    fgMuted: '#4B5B73',
    placeholder: '#596880',
    primary: '#2563EB',
    link: '#1D4ED8',
    error: '#DC2626',
    warn: '#D97706',
    success: '#059669',
    specular: 'rgba(255, 255, 255, 0.94)',
    rippleInk: '#556682',
    rippleWave: '#2563EB',
    vialTone: 'cobalt',
    shadow: '0 1px 3px rgba(15,23,42,0.06), 0 14px 32px -10px rgba(30,58,138,0.14)',
    cardShadow: 'inset 0 1px 0 rgba(255,255,255,0.94), 0 1px 3px rgba(15,23,42,0.06), 0 10px 28px -6px rgba(30,58,138,0.10)',
  }),
  alabaster: Object.freeze({
    base: '#F6F4EE',
    content: '#F6F4EE',
    sidebar: '#EBE6DC',
    layer1: '#FFFFFF',
    layer2: '#EFECE3',
    layer3: '#F1EEE6',
    overlay: '#FDFBF7',
    card: '#FFFFFF',
    bubble: '#EFECE2',
    border1: 'rgba(42, 32, 20, 0.09)',
    border2: 'rgba(42, 32, 20, 0.14)',
    border3: 'rgba(42, 32, 20, 0.20)',
    fg: '#1C1814',
    fgSecondary: '#3F3830',
    fgMuted: '#574F45',
    placeholder: '#645B50',
    primary: '#C25934',
    link: '#B54D28',
    error: '#DC2626',
    warn: '#D97706',
    success: '#15803D',
    specular: 'rgba(255, 255, 255, 0.92)',
    rippleInk: '#665C4E',
    rippleWave: '#C25934',
    vialTone: 'amber',
    shadow: '0 1px 3px rgba(42,32,20,0.06), 0 14px 30px -10px rgba(68,52,32,0.13)',
    cardShadow: 'inset 0 1px 0 rgba(255,255,255,0.92), 0 1px 3px rgba(42,32,20,0.06), 0 10px 26px -6px rgba(68,52,32,0.10)',
  }),
});

const ACCENT_MAP = Object.freeze({
  cobalt: Object.freeze({
    dark: { primary: '#669DF6', link: '#8AB4F8', p0: '#3B82F6', p1: '#60A5FA', p2: '#38BDF8', p3: '#93C5FD', bar: 'linear-gradient(#5CC6FC,#3186FF)', glow: 'rgba(92,198,252,0.45)', caret: '#7CE2FF' },
    light: { primary: '#2563EB', link: '#1D4ED8', p0: '#2563EB', p1: '#3B82F6', p2: '#0284C7', p3: '#60A5FA', bar: 'linear-gradient(#2563EB,#4F46E5)', glow: 'rgba(37,99,235,0.35)', caret: '#2563EB' },
  }),
  iris: Object.freeze({
    dark: { primary: '#A58AF8', link: '#BBA6FF', p0: '#8B5CF6', p1: '#A78BFA', p2: '#C084FC', p3: '#DDD6FE', bar: 'linear-gradient(#C4B5FD,#8B5CF6)', glow: 'rgba(165,138,248,0.45)', caret: '#C4B5FD' },
    light: { primary: '#7C3AED', link: '#6D28D9', p0: '#7C3AED', p1: '#8B5CF6', p2: '#9333EA', p3: '#A78BFA', bar: 'linear-gradient(#8B5CF6,#6D28D9)', glow: 'rgba(124,58,237,0.34)', caret: '#7C3AED' },
  }),
  amber: Object.freeze({
    dark: { primary: '#F2B84B', link: '#F6CB75', p0: '#F59E0B', p1: '#FBBF24', p2: '#EA580C', p3: '#FDE68A', bar: 'linear-gradient(#FDE68A,#F59E0B)', glow: 'rgba(242,184,75,0.42)', caret: '#FCD34D' },
    light: { primary: '#D97706', link: '#B45309', p0: '#D97706', p1: '#F59E0B', p2: '#EA580C', p3: '#B45309', bar: 'linear-gradient(#F59E0B,#B45309)', glow: 'rgba(217,119,6,0.34)', caret: '#D97706' },
  }),
  mono: Object.freeze({
    dark: { primary: '#D4D7E0', link: '#E2E5EE', p0: '#E2E8F0', p1: '#94A3B8', p2: '#CBD5E1', p3: '#F8FAFC', bar: 'linear-gradient(#F2F4F8,#9BA3B4)', glow: 'rgba(212,215,224,0.30)', caret: '#E5E7EB' },
    light: { primary: '#334155', link: '#1E293B', p0: '#334155', p1: '#64748B', p2: '#475569', p3: '#0F172A', bar: 'linear-gradient(#475569,#0F172A)', glow: 'rgba(51,65,85,0.24)', caret: '#334155' },
  }),
});

const CORNER_RADII = Object.freeze({
  sharp: Object.freeze({ sm: '4px', md: '6px', lg: '10px', xl: '13px', composer: '14px' }),
  balanced: Object.freeze({ sm: '6px', md: '9px', lg: '13px', xl: '16px', composer: '18px' }),
  soft: Object.freeze({ sm: '8px', md: '12px', lg: '16px', xl: '20px', composer: '22px' }),
});

const CHAT_FONTS = Object.freeze({
  default: '',
  'system-sans': "system-ui, -apple-system, 'Segoe UI Variable', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei UI', sans-serif",
  inter: "'Inter', 'Segoe UI Variable', 'PingFang SC', 'Noto Sans SC', 'Microsoft YaHei UI', system-ui, sans-serif",
  harmony: "'HarmonyOS Sans SC', 'HarmonyOS Sans', 'PingFang SC', 'Microsoft YaHei UI', system-ui, sans-serif",
  'noto-sans': "'Noto Sans SC', 'Source Han Sans SC', 'PingFang SC', 'Microsoft YaHei UI', system-ui, sans-serif",
});

const CODE_FONTS = Object.freeze({
  default: '',
  jetbrains: "'JetBrains Mono', 'Cascadia Code', 'Fira Code', Consolas, ui-monospace, monospace",
  cascadia: "'Cascadia Code', 'Cascadia Mono', 'Fira Code', Consolas, ui-monospace, monospace",
  sfmono: "'SF Mono', SFMono-Regular, Menlo, Monaco, Consolas, ui-monospace, monospace",
});

function resolvePalettes(cfg) {
  const darkKey = cfg.palette === 'warm' ? 'warm' : 'obsidian';
  const lightKey = cfg.palette === 'warm' || cfg.lightPreset === 'alabaster' ? 'alabaster' : 'crystal';
  const d = DARK_PALETTES[darkKey];
  const l = LIGHT_PALETTES[lightKey];
  const acc = cfg.accentTone !== 'follow' ? ACCENT_MAP[cfg.accentTone] : null;
  return {
    darkKey,
    lightKey,
    dark: acc ? { ...d, primary: acc.dark.primary, link: acc.dark.link, accent: acc.dark } : { ...d, accent: null },
    light: acc ? { ...l, primary: acc.light.primary, link: acc.light.link, accent: acc.light } : { ...l, accent: null },
  };
}

function buildDshTokenOverrides(cfg, wallpaperActive) {
  if (!cfg.enabled || cfg.palette === 'host') return null;
  const { dark: d, light: l } = resolvePalettes(cfg);
  const darkBase = wallpaperActive ? 'rgba(11, 11, 14, 0.56)' : d.base;
  const lightBase = wallpaperActive ? 'rgba(244, 247, 251, 0.52)' : l.base;
  const darkSidebar = wallpaperActive ? 'rgba(9, 9, 11, 0.64)' : d.sidebar;
  const lightSidebar = wallpaperActive ? 'rgba(232, 238, 246, 0.60)' : l.sidebar;
  const darkLayer1 = wallpaperActive ? 'rgba(20, 20, 24, 0.78)' : d.layer1;
  const lightLayer1 = wallpaperActive ? 'rgba(255, 255, 255, 0.78)' : l.layer1;

  return {
    '--dsw-alias-bg-base': { light: lightBase, dark: darkBase },
    '--dsw-alias-bg-layer-1': { light: lightLayer1, dark: darkLayer1 },
    '--dsw-alias-bg-layer-2': { light: l.layer2, dark: d.layer2 },
    '--dsw-alias-bg-layer-3': { light: l.layer3, dark: d.layer3 },
    '--dsw-alias-bg-overlay': { light: l.overlay, dark: d.overlay },
    '--dsw-alias-border-l1': { light: l.border1, dark: d.border1 },
    '--dsw-alias-border-l2': { light: l.border2, dark: d.border2 },
    '--dsw-alias-border-l3': { light: l.border3, dark: d.border3 },
    '--dsw-alias-brand-primary': { light: l.primary, dark: d.primary },
    '--dsw-alias-link': { light: l.link, dark: d.link },
    '--dsw-alias-label-primary': { light: l.fg, dark: d.fg },
    '--dsw-alias-label-secondary': { light: l.fgSecondary, dark: d.fgSecondary },
    '--dsw-alias-label-tertiary': { light: l.fgMuted, dark: d.fgMuted },
    '--dsw-alias-state-error-primary': { light: l.error, dark: d.error },
    '--dsw-alias-state-warn-primary': { light: l.warn, dark: d.warn },
    '--dsw-alias-state-success-primary': { light: l.success, dark: d.success },
    '--dsw-specific-sidebar-fill': { light: lightSidebar, dark: darkSidebar },
  };
}

function buildRuntimeCss(cfg, wallpaperActive) {
  if (!cfg.enabled) return '';
  const { dark: d, light: l, lightKey } = resolvePalettes(cfg);
  const r = CORNER_RADII[cfg.cornerStyle] || CORNER_RADII.balanced;
  const ambMul = Math.max(0, Math.min(1, Number(cfg.ambientIntensity || 100) / 100));
  const darkAura = cfg.darkAuraStyle === 'neon'
    ? { p0: '#38BDF8', p1: '#818CF8', p2: '#EC4899', p3: '#F59E0B' }
    : { p0: '#4285F4', p1: '#9B72CB', p2: '#EA4335', p3: '#FBBC04' };
  const dAcc = d.accent || {
    p0: darkAura.p0, p1: darkAura.p1, p2: darkAura.p2, p3: darkAura.p3,
    bar: cfg.palette === 'warm' ? 'linear-gradient(#F0A37E,#D97757)' : 'linear-gradient(#5CC6FC,#3186FF)',
    glow: cfg.palette === 'warm' ? 'rgba(217,119,87,0.45)' : 'rgba(92,198,252,0.48)',
    caret: cfg.palette === 'warm' ? '#F0A37E' : '#7CE2FF',
  };
  const lAcc = l.accent || {
    p0: lightKey === 'alabaster' ? '#C25934' : '#2563EB',
    p1: lightKey === 'alabaster' ? '#EA580C' : '#7C3AED',
    p2: lightKey === 'alabaster' ? '#D97706' : '#0284C7',
    p3: lightKey === 'alabaster' ? '#9A3412' : '#4F46E5',
    bar: lightKey === 'alabaster' ? 'linear-gradient(#D97757,#B54D28)' : 'linear-gradient(#2563EB,#4F46E5)',
    glow: lightKey === 'alabaster' ? 'rgba(194,89,52,0.36)' : 'rgba(37,99,235,0.36)',
    caret: lightKey === 'alabaster' ? '#C25934' : '#2563EB',
  };

  const parts = [];

  parts.push(`
@property --op-prism-angle {
  syntax: '<angle>';
  initial-value: 0deg;
  inherits: false;
}
@keyframes op-prism-spin { to { --op-prism-angle: 360deg; } }
@keyframes op-prism-flow { 0% { background-position: 0% 50%; } 100% { background-position: 200% 50%; } }
@keyframes op-liftoff-ring {
  0% { opacity: 0; transform: translate3d(0, 4px, 0) scale(0.32); }
  22% { opacity: 0.92; }
  100% { opacity: 0; transform: translate3d(0, -18px, 0) scale(2.35); }
}
@keyframes op-sonar-sweep {
  0% { transform: translateX(-115%); opacity: 0; }
  25% { opacity: 0.9; }
  75% { opacity: 0.65; }
  100% { transform: translateX(135%); opacity: 0; }
}
@keyframes op-glass-pullup {
  from { opacity: 0; transform: translateY(7px) scale(0.98); }
}
@keyframes op-caret-blink {
  0%, 45%, 100% { opacity: 1; }
  72% { opacity: 0.16; }
}

:root {
  --ag-ease-out: cubic-bezier(.16, 1, .3, 1);
  --ag-ease-spring: cubic-bezier(.34, 1.4, .64, 1);
  --ag-ambient-mul: ${ambMul};
  --op-r-sm: ${r.sm};
  --op-r-md: ${r.md};
  --op-r-lg: ${r.lg};
  --op-r-xl: ${r.xl};
  --op-r-composer: ${r.composer};
}

:root body[data-ds-dark-theme] {
  --ag-prism-cobalt: ${dAcc.p0};
  --ag-prism-iris: ${dAcc.p1};
  --ag-prism-coral: ${dAcc.p2};
  --ag-prism-amber: ${dAcc.p3};
  --ag-cs-ripple-ink: ${d.rippleInk};
  --ag-cs-ripple-wave: ${d.rippleWave};
  --op-primary: ${d.primary};
  --op-link: ${d.link};
  --op-specular: ${d.specular};
  --op-sidebar-bar: ${dAcc.bar};
  --op-sidebar-glow: ${dAcc.glow};
  --op-caret: ${dAcc.caret};
  --op-card-shadow: ${d.cardShadow};
  --op-pop-shadow: ${d.shadow};
  --op-bubble-bg: ${d.bubble};
  --op-reveal: rgba(255, 255, 255, 0.068);
  --op-glass-bg: ${wallpaperActive ? 'rgba(18, 20, 28, 0.72)' : 'rgba(20, 20, 24, 0.88)'};
  --op-menu-bg: rgba(15, 16, 22, 0.92);
  --op-menu-sheen: linear-gradient(180deg, rgba(182, 206, 255, 0.06), rgba(255,255,255,0.015) 26%, transparent 56%);
}

:root body:not([data-ds-dark-theme]) {
  --ag-prism-cobalt: ${lAcc.p0};
  --ag-prism-iris: ${lAcc.p1};
  --ag-prism-coral: ${lAcc.p2};
  --ag-prism-amber: ${lAcc.p3};
  --ag-cs-ripple-ink: ${l.rippleInk};
  --ag-cs-ripple-wave: ${l.rippleWave};
  --op-primary: ${l.primary};
  --op-link: ${l.link};
  --op-specular: ${l.specular};
  --op-sidebar-bar: ${lAcc.bar};
  --op-sidebar-glow: ${lAcc.glow};
  --op-caret: ${lAcc.caret};
  --op-card-shadow: ${l.cardShadow};
  --op-pop-shadow: ${l.shadow};
  --op-bubble-bg: ${l.bubble};
  --op-reveal: rgba(15, 23, 42, 0.048);
  --op-glass-bg: ${wallpaperActive ? 'rgba(255, 255, 255, 0.72)' : 'rgba(255, 255, 255, 0.90)'};
  --op-menu-bg: ${lightKey === 'alabaster' ? 'rgba(253, 251, 247, 0.96)' : 'rgba(252, 253, 255, 0.96)'};
  --op-menu-sheen: linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(241, 246, 255, 0.35) 34%, transparent 62%);
}
`);

  if (cfg.palette !== 'host' && !wallpaperActive) {
    parts.push(`
body[data-ds-dark-theme] {
  background-color: ${d.base};
  color: ${d.fg};
}
body:not([data-ds-dark-theme]) {
  background-color: ${l.base};
  color: ${l.fg};
}
`);
  } else if (wallpaperActive) {
    parts.push(`
body[data-op-wallpaper="1"] [data-conversation-region],
body[data-op-wallpaper="1"] [data-conversation-content],
body[data-op-wallpaper="1"] [data-conversation-scroll] {
  background-color: transparent !important;
}
body[data-op-wallpaper="1"] [data-sidebar-scrollport] {
  backdrop-filter: blur(14px) saturate(135%);
}
`);
  }

  // Soften DSH active composerSeat opaque band when bottom conversation aura or wallpaper is active
  if (cfg.convAura !== 'off' || wallpaperActive) {
    parts.push(`
[data-composer-seat] {
  background: linear-gradient(
    180deg,
    transparent 0px,
    color-mix(in srgb, var(--dsw-alias-bg-base) ${wallpaperActive ? '34%' : '76%'}, transparent) 40px
  ) !important;
}
`);
  }

  // Hide DSH's redundant built-in ContextMeter when our Physical Water Vial is active in the composer dock
  if (cfg.telemetryVial) {
    parts.push(`
[data-composer-dock]:has([data-composer-stat="context-vial"]) > span[style*="--dsh-context-"] {
  display: none !important;
}
`);
  }

  // Composer & Card Optical Facets
  if (cfg.composerRestyle) {
    parts.push(`
[data-composer-card] {
  position: relative;
  border-radius: var(--op-r-composer) !important;
  background: var(--op-glass-bg) !important;
  backdrop-filter: blur(18px) saturate(145%);
  -webkit-backdrop-filter: blur(18px) saturate(145%);
  box-shadow: var(--op-card-shadow) !important;
  border-color: var(--dsw-alias-border-l2) !important;
  transition: border-color 0.16s var(--ag-ease-out), box-shadow 0.2s var(--ag-ease-out) !important;
}
[data-composer-card]:focus-within {
  border-color: color-mix(in srgb, var(--op-primary) 42%, var(--dsw-alias-border-l2)) !important;
  box-shadow: var(--op-card-shadow), 0 0 0 1px color-mix(in srgb, var(--op-primary) 26%, transparent) !important;
}
[data-message-bubble] {
  border-radius: var(--op-r-xl) !important;
  background-color: var(--op-bubble-bg) !important;
  border: 1px solid var(--dsw-alias-border-l1) !important;
  box-shadow: inset 0 1px 0 var(--op-specular) !important;
}
body:not([data-ds-dark-theme]) [data-message-bubble] {
  background-image: linear-gradient(176deg, rgba(255,255,255,0.62), transparent 58%);
}
[role="menu"],
[role="listbox"],
[role="dialog"]:not(.op-modal-card) {
  border-radius: var(--op-r-lg) !important;
  background-color: var(--op-menu-bg) !important;
  background-image: var(--op-menu-sheen) !important;
  backdrop-filter: blur(18px) saturate(150%);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  box-shadow: var(--op-pop-shadow) !important;
  animation: op-glass-pullup 0.17s var(--ag-ease-out);
}
[data-code-block-banner] {
  border-top-left-radius: var(--op-r-md) !important;
  border-top-right-radius: var(--op-r-md) !important;
  border-bottom: 1px solid var(--dsw-alias-border-l1) !important;
}
[data-step-process] {
  border-radius: var(--op-r-md) !important;
}
::selection {
  background: color-mix(in srgb, var(--op-primary) 24%, transparent);
}
`);
  }

  // Sidebar optical indicator bar + sonar sweep + compact density
  if (cfg.sidebarRestyle) {
    parts.push(`
[data-sidebar-scrollport] nav button,
[data-sidebar-scrollport] [role="listitem"] button {
  position: relative;
  border-radius: var(--op-r-md) !important;
  transition: background-color 0.14s var(--ag-ease-out), color 0.14s var(--ag-ease-out) !important;
}
[data-sidebar-scrollport] button[aria-current="page"]::before,
[data-sidebar-scrollport] [data-active="true"]::before,
[data-sidebar-scrollport] [data-selected="true"]::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 22%;
  bottom: 22%;
  width: 3px;
  border-radius: 999px;
  background: var(--op-sidebar-bar);
  box-shadow: 0 0 8px var(--op-sidebar-glow);
  pointer-events: none;
}
[data-sidebar-scrollport] [data-status="running"]::after,
[data-sidebar-scrollport] [data-chat-running="true"]::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(90deg, transparent, color-mix(in srgb, var(--op-primary) 16%, transparent) 50%, transparent);
  animation: op-sonar-sweep 2.4s ease-in-out infinite;
  pointer-events: none;
}
`);
  }

  if (cfg.sidebarCompact) {
    parts.push(`
[data-sidebar-scrollport] nav button,
[data-sidebar-scrollport] [role="listitem"] button {
  padding-top: 4px !important;
  padding-bottom: 4px !important;
  min-height: 28px !important;
}
`);
  }

  // Spectral liftoff & generating stop ring
  if (cfg.spectralLiftoff) {
    parts.push(`
[data-composer-card] button[data-sending="true"],
[data-composer-card][data-op-running="1"] button[aria-label*="Stop"],
[data-composer-card][data-op-running="1"] button[aria-label*="停止"] {
  position: relative;
  isolation: isolate;
}
[data-composer-card][data-op-running="1"] button[aria-label*="Stop"]::before,
[data-composer-card][data-op-running="1"] button[aria-label*="停止"]::before {
  content: '';
  position: absolute;
  inset: -2.5px;
  border-radius: 999px;
  padding: 2px;
  background: conic-gradient(from var(--op-prism-angle), var(--ag-prism-cobalt), var(--ag-prism-iris), var(--ag-prism-coral), var(--ag-prism-amber), var(--ag-prism-cobalt));
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: op-prism-spin 2.2s linear infinite;
  pointer-events: none;
}
.op-liftoff-pulse {
  position: fixed;
  width: 34px;
  height: 34px;
  margin-left: -17px;
  margin-top: -17px;
  border-radius: 999px;
  pointer-events: none;
  z-index: 9998;
  border: 2px solid transparent;
  background: conic-gradient(var(--ag-prism-cobalt), var(--ag-prism-iris), var(--ag-prism-coral), var(--ag-prism-amber), var(--ag-prism-cobalt)) border-box;
  -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  animation: op-liftoff-ring 0.62s var(--ag-ease-out) forwards;
}
`);
  }

  // Smooth caret
  if (cfg.smoothCaret) {
    parts.push(`
[data-op-smooth-caret-active="1"] {
  caret-color: transparent !important;
}
.op-smooth-caret {
  position: fixed;
  top: 0;
  left: 0;
  width: 2px;
  border-radius: 999px;
  background: var(--op-caret);
  box-shadow: 0 0 8px var(--op-sidebar-glow);
  pointer-events: none;
  z-index: 9995;
  opacity: 0;
  transition: transform 0.085s cubic-bezier(.22, 1, .36, 1), height 0.085s ease, opacity 0.12s ease;
  will-change: transform;
}
.op-smooth-caret[data-visible="1"] {
  opacity: 1;
  animation: op-caret-blink 1.05s ease-in-out infinite;
}
.op-smooth-caret[data-typing="1"] {
  animation: none !important;
  opacity: 1 !important;
}
`);
  }

  // Optional Rainbow Typography (off by default to preserve authentic Obsidian Prism)
  if (cfg.rainbowMode && cfg.rainbowMode !== 'off') {
    const isFlow = cfg.rainbowMode === 'flow';
    const applyProse = cfg.rainbowMode === 'flow' || cfg.rainbowMode === 'static';
    parts.push(`
body[data-ds-dark-theme] [data-chat-flow] :is(h1, h2, h3) {
  background-image: linear-gradient(120deg, #93C5FD, #C4B5FD, #F9A8D4, #FDBA74, #67E8F9, #93C5FD);
  background-size: ${isFlow ? '200% 100%' : '100% 100%'};
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  ${isFlow ? 'animation: op-prism-flow 12s linear infinite;' : ''}
}
body:not([data-ds-dark-theme]) [data-chat-flow] :is(h1, h2, h3) {
  background-image: linear-gradient(120deg, #1D4ED8, #6D28D9, #BE185D, #B45309, #0369A1, #1D4ED8);
  background-size: ${isFlow ? '200% 100%' : '100% 100%'};
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  ${isFlow ? 'animation: op-prism-flow 12s linear infinite;' : ''}
}
`);
    if (applyProse) {
      parts.push(`
body[data-ds-dark-theme] [data-chat-flow] :is(p, li):not(:has(code, a)) {
  background-image: linear-gradient(120deg, color-mix(in oklab, #93C5FD 46%, #F2F2F5), color-mix(in oklab, #C4B5FD 46%, #F2F2F5), color-mix(in oklab, #67E8F9 46%, #F2F2F5), color-mix(in oklab, #93C5FD 46%, #F2F2F5));
  background-size: ${isFlow ? '200% 100%' : '100% 100%'};
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  ${isFlow ? 'animation: op-prism-flow 14s linear infinite;' : ''}
}
body:not([data-ds-dark-theme]) [data-chat-flow] :is(p, li):not(:has(code, a)) {
  background-image: linear-gradient(120deg, color-mix(in oklab, #1D4ED8 42%, #0F172A), color-mix(in oklab, #6D28D9 42%, #0F172A), color-mix(in oklab, #0369A1 42%, #0F172A), color-mix(in oklab, #1D4ED8 42%, #0F172A));
  background-size: ${isFlow ? '200% 100%' : '100% 100%'};
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  ${isFlow ? 'animation: op-prism-flow 14s linear infinite;' : ''}
}
`);
    }
  }

  // Fonts & Ligatures
  const chatStack = CHAT_FONTS[cfg.chatFont] || '';
  if (chatStack) {
    parts.push(`
body, [data-chat-flow], [data-composer-input] {
  font-family: ${chatStack} !important;
}
`);
  }
  const codeStack = CODE_FONTS[cfg.codeFont] || (cfg.codeLigatures ? CODE_FONTS.jetbrains : '');
  if (codeStack || cfg.codeLigatures) {
    parts.push(`
pre, code, kbd, [data-code-block-banner] {
  ${codeStack ? `font-family: ${codeStack} !important;` : ''}
  font-variant-ligatures: ${cfg.codeLigatures ? 'contextual common-ligatures' : 'none'} !important;
  font-feature-settings: ${cfg.codeLigatures ? '"calt" 1, "liga" 1' : '"calt" 0, "liga" 0'} !important;
}
`);
  }

  // Pointer reveal hover highlight
  parts.push(`
[data-op-reveal-host="1"] {
  background-image: radial-gradient(160px circle at var(--op-rx, -200px) var(--op-ry, -200px), var(--op-reveal), transparent 72%) !important;
}
/* Clean slim scrollbars */
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 32%, transparent);
  border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 56%, transparent);
}
`);

  return parts.join('\n');
}

const CHROME_CSS = `
/* ─── Crystal Prism Bar & Composer Rim Overlays ─── */
.op-crystal-bar-cv {
  position: absolute;
  left: 22px;
  right: 22px;
  top: -1px;
  height: 6px;
  width: calc(100% - 44px);
  border-radius: 999px;
  pointer-events: none;
  z-index: 4;
  opacity: calc(0.95 * var(--ag-ambient-mul, 1));
}
.op-composer-rim-cv {
  position: absolute;
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  border-radius: inherit;
  pointer-events: none;
  z-index: 3;
}

/* ─── Hero & Conversation Backdrop Stage (Obeys DSH ConversationRoot stacking contract) ─── */
.op-hero-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
}
.op-hero-wrap[data-hero="1"] {
  isolation: isolate;
}
.op-hero-backdrop {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}
.op-hero-backdrop canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}
.op-hero-content {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
}
.op-conv-aura {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 30%;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}
.op-conv-aura canvas {
  width: 100%;
  height: 100%;
  display: block;
}

/* ─── Hero 3D Interactive Crystal Mark ─── */
.op-hero-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  transition: transform 0.22s cubic-bezier(.16,1,.3,1);
  filter: drop-shadow(0 5px 14px color-mix(in srgb, var(--op-primary, #2563EB) 26%, transparent));
  cursor: default;
}
.op-hero-mark:hover {
  transform: perspective(260px) rotateX(8deg) rotateY(-10deg) scale(1.06);
}

/* ─── Pixel Mascot Stage Above DSH Composer (1:1 Obsidian Prism Rig Geometry) ─── */
.op-mascot-stage {
  position: relative;
  box-sizing: border-box;
  width: calc(100% - 2 * var(--dsh-composer-side-clearance, 16px));
  max-width: var(--dsh-composer-card-max-width, 712px);
  height: 46px;
  margin: 0 auto -9px;
  overflow: visible;
  pointer-events: none;
  user-select: none;
  z-index: 22;
}
[data-content-phase="hero"] .op-mascot-stage,
[data-phase="hero"] .op-mascot-stage {
  height: 42px;
  margin-bottom: -11px;
}
.op-mascot-stage .ag-v2-mascot-actor {
  position: absolute;
  inset: auto auto 0 0;
  width: 96px;
  height: 84px;
  pointer-events: auto;
  cursor: grab;
  touch-action: none;
  transition: transform 0.22s cubic-bezier(.22, 1, .36, 1);
  outline: 0;
}
.op-mascot-stage .ag-v2-mascot-actor:focus,
.op-mascot-stage .ag-v2-mascot-actor:focus-visible {
  outline: none !important;
  box-shadow: none !important;
}
.op-mascot-stage .ag-v2-mascot-actor::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 3px;
  width: 44px;
  height: 8px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: radial-gradient(50% 50% at 50% 50%, rgba(0, 0, 0, 0.42), rgba(0, 0, 0, 0.16) 58%, transparent);
  pointer-events: none;
  z-index: 0;
}
body:not([data-ds-dark-theme]) .op-mascot-stage .ag-v2-mascot-actor::after {
  background: radial-gradient(50% 50% at 50% 50%, rgba(15, 23, 42, 0.20), rgba(15, 23, 42, 0.08) 58%, transparent);
}
.op-mascot-stage .ag-v2-mascot-actor:active,
.op-mascot-stage .ag-v2-mascot-actor[data-direct="1"] {
  transition: none !important;
  will-change: transform;
}
.op-mascot-stage .ag-v2-mascot-actor:active,
.op-mascot-stage .ag-v2-mascot-actor[data-dragging="1"] {
  cursor: grabbing !important;
}
.op-mascot-stage .ag-v2-mascot-canvas {
  position: relative;
  z-index: 1;
  width: 96px;
  height: 84px;
  display: block;
  image-rendering: pixelated;
  pointer-events: none;
}
.op-mascot-stage .ag-v2-mini-pile {
  position: absolute;
  left: 16px;
  bottom: 2px;
  height: 32px;
  display: none;
  align-items: flex-end;
  pointer-events: none;
  z-index: 20;
}
.op-mascot-stage .ag-v2-mini-crab-canvas {
  position: absolute;
  inset: auto auto 0 0;
  width: 40px;
  height: 32px;
  image-rendering: pixelated;
  pointer-events: auto;
  transition: transform 0.1s linear;
}
.op-mascot-stage .ag-v2-mini-crab-canvas[data-direct="1"] {
  transition: none !important;
  will-change: transform;
}
.op-mascot-stage .ag-v2-chroma-fx {
  position: absolute;
  left: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 42;
  image-rendering: pixelated;
}
.op-mascot-stage .ag-v2-habitat-prop {
  bottom: 3px !important;
}
.op-mascot-stage[data-ag-mascot-peek="1"] {
  z-index: 4 !important;
  pointer-events: none !important;
  clip-path: inset(-48px -24px 6px -24px);
}
.op-mascot-stage[data-ag-mascot-peek="1"] .ag-v2-mascot-actor,
.op-mascot-stage[data-ag-mascot-peek="1"] .ag-v2-mini-crab-canvas {
  pointer-events: none !important;
  cursor: default !important;
}
.op-mascot-stage[data-ag-mascot-peek="1"] .ag-v2-mascot-actor::after {
  opacity: 0 !important;
}

/* ─── Model Brand Crystal Star Glyphs ─── */
.op-model-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  max-width: 100%;
}
.op-model-glyph {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  flex: none;
}
.op-model-glyph[data-brand="gemini"] { color: #60A5FA; }
.op-model-glyph[data-brand="claude"] { color: #E08256; }
.op-model-glyph[data-brand="openai"] { color: #34D399; }
.op-model-glyph[data-brand="deepseek"] { color: #4D8CFF; }
body:not([data-ds-dark-theme]) .op-model-glyph[data-brand="gemini"] { color: #2563EB; }
body:not([data-ds-dark-theme]) .op-model-glyph[data-brand="claude"] { color: #C25934; }
body:not([data-ds-dark-theme]) .op-model-glyph[data-brand="openai"] { color: #059669; }
body:not([data-ds-dark-theme]) .op-model-glyph[data-brand="deepseek"] { color: #1D4ED8; }
.op-model-badge {
  font-size: 10px;
  line-height: 14px;
  padding: 0 5px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  flex: none;
}

/* ─── Telemetry HUD & Physical Water Vial Popover ─── */
.op-tel-anchor {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.op-tel-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 24px;
  padding: 0 9px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 82%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease, transform 0.12s ease;
}
.op-tel-pill:hover {
  border-color: color-mix(in srgb, var(--op-primary, #2563EB) 38%, var(--dsw-alias-border-l2));
  color: var(--dsw-alias-label-primary);
}
.op-tel-pill:active { transform: scale(0.97); }
.op-tel-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--dsw-alias-state-success-primary, #10B981);
}
.op-tel-dot.running {
  background: var(--op-primary, #3B82F6);
  box-shadow: 0 0 8px var(--op-primary, #3B82F6);
}
.op-mini-vial {
  position: relative;
  width: 9px;
  height: 15px;
  border-radius: 3px 3px 4px 4px;
  border: 1px solid color-mix(in srgb, var(--op-primary, #3B82F6) 45%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 70%, transparent);
  overflow: hidden;
  display: inline-flex;
  align-items: flex-end;
}
.op-mini-vial-fill {
  width: 100%;
  background: linear-gradient(180deg, #60A5FA, var(--op-primary, #2563EB));
  transition: height 0.3s cubic-bezier(.16,1,.3,1);
}
.op-mini-vial-fill.warn { background: linear-gradient(180deg, #FBBF24, #D97706); }
.op-mini-vial-fill.crit { background: linear-gradient(180deg, #F87171, #DC2626); }

.op-popover {
  position: fixed;
  z-index: 9996;
  border-radius: 14px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--op-menu-bg, var(--dsw-alias-bg-layer-1));
  background-image: var(--op-menu-sheen, none);
  backdrop-filter: blur(20px) saturate(155%);
  -webkit-backdrop-filter: blur(20px) saturate(155%);
  box-shadow: var(--op-pop-shadow, 0 18px 42px rgba(0,0,0,0.32));
  padding: 12px 14px;
  color: var(--dsw-alias-label-primary);
  animation: op-glass-pullup 0.16s cubic-bezier(.16,1,.3,1);
}
.op-pop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 10px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.op-pop-dl {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 6px 12px;
  margin: 0;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.op-pop-dl dt { color: var(--dsw-alias-label-secondary); }
.op-pop-dl dd { margin: 0; font-weight: 500; text-align: right; }

.op-vial-grid {
  display: grid;
  grid-template-columns: 98px 1fr;
  gap: 14px;
  align-items: center;
}
.op-vial-canvas-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}
.op-vial-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 5px 7px;
  border-radius: 8px;
  font-size: 11.5px;
  transition: background-color 0.12s ease;
  cursor: default;
}
.op-vial-row:hover {
  background: var(--op-reveal, rgba(128,128,128,0.08));
}
.op-vial-swatch {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  flex: none;
}

/* ─── Native Starfield Effort Slider (Composer Right) ─── */
.op-effort-wrap {
  display: inline-flex;
  align-items: center;
  flex: none;
  white-space: nowrap;
  gap: 5px;
  height: 26px;
  padding: 0 4px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 72%, transparent);
  font-size: 11px;
  user-select: none;
}
.op-effort-track {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  padding: 2px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-bg-base) 76%, transparent);
}
.op-effort-step {
  position: relative;
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 18px;
  height: 18px;
  padding: 0 6px;
  border-radius: 999px;
  cursor: pointer;
  transition: color 0.16s ease, background-color 0.16s ease, box-shadow 0.2s ease, transform 0.12s ease;
}
.op-effort-step:hover { color: var(--dsw-alias-label-primary); }
.op-effort-step:active { transform: scale(0.94); }
.op-effort-step[data-active="true"] {
  color: #FFFFFF;
}
.op-effort-step[data-active="true"][data-tier="0"] {
  background: linear-gradient(135deg, #64748B, #475569);
}
.op-effort-step[data-active="true"][data-tier="1"] {
  background: linear-gradient(135deg, #38BDF8, #2563EB);
  box-shadow: 0 0 10px rgba(56, 189, 248, 0.45);
}
.op-effort-step[data-active="true"][data-tier="2"] {
  background: linear-gradient(135deg, #60A5FA, #6366F1);
  box-shadow: 0 0 12px rgba(99, 102, 241, 0.48);
}
.op-effort-step[data-active="true"][data-tier="3"] {
  background: linear-gradient(135deg, #818CF8, #9333EA, #EC4899);
  box-shadow: 0 0 14px rgba(147, 51, 234, 0.55);
}

/* ─── 2D Periodic Table Model Picker Trigger & Modal ─── */
.op-periodic-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 72%, transparent);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background-color 0.15s ease, transform 0.12s ease;
}
.op-periodic-btn:hover {
  border-color: color-mix(in srgb, var(--op-primary, #2563EB) 45%, var(--dsw-alias-border-l2));
  color: var(--op-primary, #2563EB);
}
.op-periodic-btn:active { transform: scale(0.95); }

.op-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 10020;
  background: rgba(6, 8, 14, 0.52);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}
.op-modal-card {
  width: min(860px, 94vw);
  max-height: min(640px, 86vh);
  display: flex;
  flex-direction: column;
  border-radius: 18px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--op-menu-bg, var(--dsw-alias-bg-layer-1));
  background-image: var(--op-menu-sheen, none);
  box-shadow: 0 28px 72px rgba(0, 0, 0, 0.42), inset 0 1px 0 var(--op-specular);
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  animation: op-glass-pullup 0.18s cubic-bezier(.16,1,.3,1);
}
.op-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px 12px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.op-modal-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border-bottom: 1px solid var(--dsw-alias-border-l1);
}
.op-modal-search {
  flex: 1 1 200px;
  height: 32px;
  padding: 0 12px;
  border-radius: 9px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: 12.5px;
  outline: none;
}
.op-modal-search:focus {
  border-color: var(--op-primary, #2563EB);
}
.op-camp-tab {
  height: 28px;
  padding: 0 10px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
}
.op-camp-tab[data-active="true"] {
  background: var(--op-primary, #2563EB);
  border-color: transparent;
  color: #FFFFFF;
}
.op-periodic-grid {
  padding: 16px 20px 20px;
  overflow-y: auto;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(156px, 1fr));
  gap: 10px;
}
.op-elem-tile {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 11px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 66%, transparent);
  text-align: left;
  cursor: pointer;
  transition: transform 0.14s cubic-bezier(.16,1,.3,1), border-color 0.14s ease, box-shadow 0.16s ease;
}
.op-elem-tile:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--tile-accent, var(--op-primary)) 55%, var(--dsw-alias-border-l2));
  box-shadow: 0 8px 20px -8px color-mix(in srgb, var(--tile-accent, var(--op-primary)) 35%, transparent);
}
.op-elem-tile[data-selected="true"] {
  border-color: var(--tile-accent, var(--op-primary));
  background: color-mix(in srgb, var(--tile-accent, var(--op-primary)) 12%, var(--dsw-alias-bg-layer-1));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--tile-accent, var(--op-primary)) 40%, transparent);
}
.op-elem-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
}
.op-elem-sym {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--tile-accent, var(--op-primary));
}
.op-elem-num {
  font-size: 10px;
  color: var(--dsw-alias-label-tertiary);
  font-variant-numeric: tabular-nums;
}
.op-elem-name {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.op-elem-prov {
  font-size: 10.5px;
  color: var(--dsw-alias-label-tertiary);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.op-elem-efforts {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-top: 4px;
}
.op-elem-eff-pill {
  font-size: 9.5px;
  padding: 1px 5px;
  border-radius: 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
}
.op-elem-eff-pill[data-active="true"] {
  background: var(--tile-accent, var(--op-primary));
  border-color: transparent;
  color: #FFFFFF;
}

/* ─── Long Code Block Fold ─── */
.op-code-folded {
  max-height: 360px !important;
  overflow: hidden !important;
  position: relative !important;
}
.op-code-fold-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 6px 12px;
  border: 0;
  border-top: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 86%, transparent);
  backdrop-filter: blur(8px);
  color: var(--op-primary, #2563EB);
  font-size: 11.5px;
  font-weight: 500;
  cursor: pointer;
}
.op-code-fold-btn:hover {
  background: color-mix(in srgb, var(--op-primary, #2563EB) 10%, var(--dsw-alias-bg-layer-2));
}

/* ─── Settings Panel UI ─── */
.op-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 780px;
  padding-bottom: 32px;
  color: var(--dsw-alias-label-primary);
}
.op-s-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.op-s-title { margin: 0; font-size: 18px; font-weight: 700; letter-spacing: -0.01em; }
.op-s-sub { margin: 4px 0 0; font-size: 12.5px; color: var(--dsw-alias-label-secondary); line-height: 1.5; }
.op-s-actions { display: flex; align-items: center; gap: 8px; flex: none; }
.op-s-pill {
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
}
.op-s-pill[data-state="saved"] { color: var(--dsw-alias-state-success-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 40%, transparent); }
.op-s-pill[data-state="error"] { color: var(--dsw-alias-state-error-primary); border-color: color-mix(in srgb, var(--dsw-alias-state-error-primary) 40%, transparent); }
.op-s-btn {
  height: 28px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
}
.op-s-btn:hover { border-color: var(--op-primary, #2563EB); }

.op-preview-card {
  position: relative;
  border-radius: 14px;
  padding: 16px 18px;
  border: 1px solid var(--dsw-alias-border-l2);
  box-shadow: var(--op-card-shadow);
  overflow: hidden;
}
.op-preview-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 11px;
  color: var(--dsw-alias-label-tertiary);
}
.op-preview-chips { display: flex; gap: 6px; flex-wrap: wrap; }
.op-preview-chip {
  font-size: 10.5px;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--op-primary, #2563EB) 14%, transparent);
  color: var(--op-primary, #2563EB);
  font-weight: 500;
}
.op-preset-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
  gap: 10px;
}
.op-preset-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 11px 12px;
  border-radius: 12px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
  text-align: left;
  cursor: pointer;
  transition: border-color 0.14s ease, transform 0.12s ease, box-shadow 0.15s ease;
}
.op-preset-card:hover { border-color: color-mix(in srgb, var(--op-primary, #2563EB) 50%, var(--dsw-alias-border-l2)); transform: translateY(-1px); }
.op-preset-card[data-active="true"] {
  border-color: var(--op-primary, #2563EB);
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--op-primary, #2563EB) 35%, transparent);
}
.op-preset-name { font-size: 12.5px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.op-preset-desc { font-size: 11px; color: var(--dsw-alias-label-secondary); line-height: 1.4; }

.op-section {
  border-radius: 14px;
  border: 1px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-1) 86%, transparent);
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.op-section.dimmed { opacity: 0.52; pointer-events: none; }
.op-section-title { margin: 0; font-size: 13.5px; font-weight: 600; }
.op-section-desc { margin: -6px 0 4px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); }
.op-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 8px 0;
  border-top: 1px solid var(--dsw-alias-border-l1);
}
.op-row:first-of-type { border-top: 0; padding-top: 2px; }
.op-row-copy { flex: 1 1 auto; min-width: 0; }
.op-row-label { font-size: 12.5px; font-weight: 500; }
.op-row-desc { font-size: 11.5px; color: var(--dsw-alias-label-secondary); margin-top: 2px; line-height: 1.42; }

.op-switch {
  position: relative;
  width: 38px;
  height: 22px;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  cursor: pointer;
  flex: none;
  padding: 0;
  transition: background-color 0.16s ease, border-color 0.16s ease;
}
.op-switch[aria-checked="true"] {
  background: var(--op-primary, #2563EB);
  border-color: transparent;
}
.op-switch-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: #FFFFFF;
  box-shadow: 0 1px 3px rgba(0,0,0,0.28);
  transition: transform 0.16s cubic-bezier(.34,1.4,.64,1);
}
.op-switch[aria-checked="true"] .op-switch-thumb {
  transform: translateX(16px);
}

.op-segments {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 3px;
  padding: 3px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2);
  border: 1px solid var(--dsw-alias-border-l1);
  flex: none;
  max-width: 62%;
}
.op-segment {
  border: 0;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font-size: 11.5px;
  font-weight: 500;
  padding: 4px 9px;
  border-radius: 7px;
  cursor: pointer;
  transition: background-color 0.14s ease, color 0.14s ease;
}
.op-segment[aria-checked="true"] {
  background: var(--dsw-alias-bg-layer-1);
  color: var(--op-primary, #2563EB);
  box-shadow: 0 1px 3px rgba(0,0,0,0.12);
}

.op-css-textarea {
  width: 100%;
  min-height: 110px;
  padding: 10px 12px;
  border-radius: 10px;
  border: 1px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;
  font-size: 12px;
  resize: vertical;
  box-sizing: border-box;
}
.op-credits {
  font-size: 11.5px;
  color: var(--dsw-alias-label-tertiary);
  text-align: center;
  padding-top: 4px;
}
`;
