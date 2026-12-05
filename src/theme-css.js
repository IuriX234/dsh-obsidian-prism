// Unified Optical Theme Tokens, Dual-Mode Safe Frosted Glass, DSH 0.2.2-rc.5 Surrounding Chrome, and Plugin UI CSS.

const DARK_PALETTES = Object.freeze({
  obsidian: Object.freeze({
    base: '#0B0B0E',
    sidebar: '#08080C',
    layer1: '#13141B',
    layer2: '#1A1C26',
    layer3: '#222636',
    overlay: '#161822',
    codeBg: '#090B12',
    codeBanner: '#101420',
    border1: 'rgba(218, 228, 255, 0.065)',
    border2: 'rgba(218, 228, 255, 0.115)',
    border3: 'rgba(218, 228, 255, 0.165)',
    border4: 'rgba(218, 228, 255, 0.22)',
    fg: '#F2F3F8',
    fgSecondary: '#B8BFD4',
    fgMuted: '#7E86A0',
    primary: '#669DF6',
    accent2: '#B78AFF',
    accent3: '#5CC6FC',
    link: '#8AB4F8',
    error: '#F46888',
    warn: '#F2C96B',
    success: '#38DBA0',
    specular: 'rgba(255, 255, 255, 0.10)',
    aurora1: 'rgba(92, 198, 252, 0.085)',
    aurora2: 'rgba(183, 138, 255, 0.080)',
    rippleInkRgb: [146, 158, 184],
    rippleWaveRgb: [196, 224, 255],
    vialTone: 'cobalt',
    spectrum: 'default',
    shiki: { kw: '#C77DFF', fn: '#5CC6FC', param: '#F4A261', const: '#7AA2F7', str: '#4ADEA8', strExpr: '#5EEAD4', comment: '#687299', punct: '#9DA7C7', link: '#F472B6' },
    shadow: '0 2px 4px rgba(0,0,0,0.44), 0 18px 46px -10px rgba(0,0,0,0.68)',
    cardShadow: 'inset 0 1px 0 rgba(255,255,255,0.10), 0 14px 36px -10px rgba(0,0,0,0.62)',
  }),
  warm: Object.freeze({
    base: '#141413',
    sidebar: '#10100F',
    layer1: '#1B1A18',
    layer2: '#23211E',
    layer3: '#2C2824',
    overlay: '#191816',
    codeBg: '#100F0E',
    codeBanner: '#181614',
    border1: 'rgba(245, 240, 230, 0.068)',
    border2: 'rgba(245, 240, 230, 0.115)',
    border3: 'rgba(245, 240, 230, 0.17)',
    border4: 'rgba(245, 240, 230, 0.23)',
    fg: '#F2EFE9',
    fgSecondary: '#CBC5B8',
    fgMuted: '#999286',
    primary: '#D97757',
    accent2: '#E5A93B',
    accent3: '#E59377',
    link: '#E59377',
    error: '#E56B6F',
    warn: '#E5A93B',
    success: '#56B881',
    specular: 'rgba(255, 248, 236, 0.085)',
    aurora1: 'rgba(217, 119, 87, 0.075)',
    aurora2: 'rgba(229, 169, 59, 0.065)',
    rippleInkRgb: [176, 168, 154],
    rippleWaveRgb: [232, 152, 120],
    vialTone: 'amber',
    spectrum: 'default',
    shiki: { kw: '#E59377', fn: '#F2C96B', param: '#E5A93B', const: '#D97757', str: '#8CD790', strExpr: '#67C5B8', comment: '#7A746A', punct: '#AEA69A', link: '#F4978E' },
    shadow: '0 2px 4px rgba(0,0,0,0.44), 0 18px 42px -10px rgba(0,0,0,0.62)',
    cardShadow: 'inset 0 1px 0 rgba(255,248,236,0.085), 0 12px 32px -10px rgba(0,0,0,0.56)',
  }),
  codexDusk: Object.freeze({
    base: '#0E121B',
    sidebar: '#0A0D15',
    layer1: '#151B29',
    layer2: '#1C2436',
    layer3: '#242F47',
    overlay: '#1D2538',
    codeBg: '#0B0F18',
    codeBanner: '#121826',
    border1: 'rgba(148, 168, 204, 0.075)',
    border2: 'rgba(148, 168, 204, 0.135)',
    border3: 'rgba(148, 168, 204, 0.19)',
    border4: 'rgba(148, 168, 204, 0.25)',
    fg: '#E6ECF8',
    fgSecondary: '#9BA6C0',
    fgMuted: '#707B96',
    primary: '#69C3FF',
    accent2: '#EACD61',
    accent3: '#B78AFF',
    link: '#69C3FF',
    error: '#F06A7E',
    warn: '#EACD61',
    success: '#3CEC85',
    specular: 'rgba(220, 236, 255, 0.10)',
    aurora1: 'rgba(183, 138, 255, 0.085)',
    aurora2: 'rgba(105, 195, 255, 0.075)',
    rippleInkRgb: [142, 160, 192],
    rippleWaveRgb: [148, 214, 255],
    vialTone: 'cobalt',
    spectrum: 'default',
    shiki: { kw: '#EACD61', fn: '#69C3FF', param: '#F38CEC', const: '#FF955C', str: '#3CEC85', strExpr: '#22ECDB', comment: '#5E7299', punct: '#8F9BB3', link: '#FF738A' },
    shadow: '0 2px 4px rgba(0,0,0,0.46), 0 18px 46px -10px rgba(4,6,18,0.68)',
    cardShadow: 'inset 0 1px 0 rgba(255,255,255,0.10), 0 14px 36px -10px rgba(4,6,18,0.62)',
  }),
  tokyoNight: Object.freeze({
    base: '#141621',
    sidebar: '#0F101A',
    layer1: '#1B1E2E',
    layer2: '#22263A',
    layer3: '#2A2E47',
    overlay: '#212438',
    codeBg: '#0E1019',
    codeBanner: '#161826',
    border1: 'rgba(169, 177, 214, 0.08)',
    border2: 'rgba(169, 177, 214, 0.14)',
    border3: 'rgba(169, 177, 214, 0.20)',
    border4: 'rgba(169, 177, 214, 0.25)',
    fg: '#D5DDF9',
    fgSecondary: '#8E97BD',
    fgMuted: '#666E91',
    primary: '#7AA2F7',
    accent2: '#BB9AF7',
    accent3: '#7DCFFF',
    link: '#7AA2F7',
    error: '#F7768E',
    warn: '#E0AF68',
    success: '#9ECE6A',
    specular: 'rgba(218, 228, 255, 0.10)',
    aurora1: 'rgba(187, 154, 247, 0.08)',
    aurora2: 'rgba(122, 162, 247, 0.07)',
    rippleInkRgb: [142, 151, 189],
    rippleWaveRgb: [164, 198, 255],
    vialTone: 'iris',
    spectrum: 'iris',
    shiki: { kw: '#BB9AF7', fn: '#7AA2F7', param: '#E0AF68', const: '#FF9E64', str: '#9ECE6A', strExpr: '#73DACA', comment: '#565F89', punct: '#89DDFF', link: '#F7768E' },
    shadow: '0 2px 4px rgba(0,0,0,0.44), 0 18px 46px -10px rgba(6,8,18,0.66)',
    cardShadow: 'inset 0 1px 0 rgba(255,255,255,0.10), 0 14px 36px -10px rgba(6,8,18,0.60)',
  }),
  catppuccinMocha: Object.freeze({
    base: '#181825',
    sidebar: '#11111B',
    layer1: '#202032',
    layer2: '#28283F',
    layer3: '#32324D',
    overlay: '#27273D',
    codeBg: '#11111B',
    codeBanner: '#191928',
    border1: 'rgba(205, 214, 244, 0.08)',
    border2: 'rgba(205, 214, 244, 0.14)',
    border3: 'rgba(205, 214, 244, 0.20)',
    border4: 'rgba(205, 214, 244, 0.26)',
    fg: '#DCE3FA',
    fgSecondary: '#A6ADC8',
    fgMuted: '#7F849C',
    primary: '#89B4FA',
    accent2: '#CBA6F7',
    accent3: '#F5C2E7',
    link: '#89B4FA',
    error: '#F38BA8',
    warn: '#F9E2AF',
    success: '#A6E3A1',
    specular: 'rgba(235, 240, 255, 0.10)',
    aurora1: 'rgba(203, 166, 247, 0.08)',
    aurora2: 'rgba(137, 180, 250, 0.07)',
    rippleInkRgb: [166, 173, 200],
    rippleWaveRgb: [203, 166, 247],
    vialTone: 'iris',
    spectrum: 'iris',
    shiki: { kw: '#CBA6F7', fn: '#89B4FA', param: '#EBA0AC', const: '#FAB387', str: '#A6E3A1', strExpr: '#94E2D5', comment: '#7F849C', punct: '#9399B2', link: '#F5C2E7' },
    shadow: '0 2px 4px rgba(0,0,0,0.42), 0 18px 46px -10px rgba(8,8,16,0.64)',
    cardShadow: 'inset 0 1px 0 rgba(255,255,255,0.10), 0 14px 36px -10px rgba(8,8,16,0.58)',
  }),
});

const LIGHT_PALETTES = Object.freeze({
  crystal: Object.freeze({
    base: '#F4F7FB',
    sidebar: '#E8EEF6',
    layer1: '#FFFFFF',
    layer2: '#EDF2F9',
    layer3: '#E4ECF6',
    overlay: '#F8FBFF',
    codeBg: '#F1F5FB',
    codeBanner: '#E6EEF8',
    border1: 'rgba(15, 23, 42, 0.085)',
    border2: 'rgba(15, 23, 42, 0.135)',
    border3: 'rgba(15, 23, 42, 0.185)',
    border4: 'rgba(15, 23, 42, 0.24)',
    fg: '#0F172A',
    fgSecondary: '#334155',
    fgMuted: '#5B6B82',
    primary: '#2563EB',
    accent2: '#7C3AED',
    accent3: '#0284C7',
    link: '#1D4ED8',
    error: '#DC2626',
    warn: '#D97706',
    success: '#059669',
    specular: 'rgba(255, 255, 255, 0.94)',
    aurora1: 'rgba(37, 99, 235, 0.055)',
    aurora2: 'rgba(124, 58, 237, 0.048)',
    rippleInkRgb: [96, 114, 142],
    rippleWaveRgb: [37, 99, 235],
    vialTone: 'cobalt',
    shiki: { kw: '#B4235A', fn: '#1D4ED8', param: '#9A6700', const: '#B45309', str: '#15803D', strExpr: '#0F766E', comment: '#64748B', punct: '#475569', link: '#6D28D9' },
    shadow: '0 1px 3px rgba(15,23,42,0.06), 0 14px 34px -8px rgba(30,58,138,0.15)',
    cardShadow: 'inset 0 1px 0 rgba(255,255,255,0.96), 0 1px 3px rgba(15,23,42,0.06), 0 10px 28px -8px rgba(30,58,138,0.11)',
  }),
  alabaster: Object.freeze({
    base: '#F6F4EE',
    sidebar: '#ECE7DD',
    layer1: '#FFFFFF',
    layer2: '#F1EDE4',
    layer3: '#E7E2D7',
    overlay: '#FDFBF7',
    codeBg: '#F3EFE6',
    codeBanner: '#EAE4D8',
    border1: 'rgba(42, 32, 20, 0.09)',
    border2: 'rgba(42, 32, 20, 0.14)',
    border3: 'rgba(42, 32, 20, 0.20)',
    border4: 'rgba(42, 32, 20, 0.26)',
    fg: '#1C1814',
    fgSecondary: '#3F3830',
    fgMuted: '#645B50',
    primary: '#C25934',
    accent2: '#9A3412',
    accent3: '#D97706',
    link: '#B54D28',
    error: '#DC2626',
    warn: '#B45309',
    success: '#15803D',
    specular: 'rgba(255, 255, 255, 0.92)',
    aurora1: 'rgba(194, 89, 52, 0.055)',
    aurora2: 'rgba(217, 119, 6, 0.045)',
    rippleInkRgb: [112, 102, 88],
    rippleWaveRgb: [194, 89, 52],
    vialTone: 'amber',
    shiki: { kw: '#9F2B56', fn: '#1F5FBF', param: '#8A5200', const: '#A04F00', str: '#2D6A2E', strExpr: '#0F766E', comment: '#78716C', punct: '#57534E', link: '#9A3412' },
    shadow: '0 1px 3px rgba(42,32,20,0.06), 0 14px 32px -8px rgba(68,52,32,0.14)',
    cardShadow: 'inset 0 1px 0 rgba(255,255,255,0.94), 0 1px 3px rgba(42,32,20,0.06), 0 10px 26px -8px rgba(68,52,32,0.10)',
  }),
});

const ACCENT_MAP = Object.freeze({
  cobalt: Object.freeze({
    dark: { primary: '#669DF6', accent2: '#5CC6FC', accent3: '#3B82F6', link: '#8AB4F8', p0: '#3B82F6', p1: '#60A5FA', p2: '#38BDF8', p3: '#93C5FD', bar: 'linear-gradient(180deg,#5CC6FC,#3186FF)', glow: 'rgba(92,198,252,0.45)', caret: '#7CE2FF' },
    light: { primary: '#2563EB', accent2: '#4F46E5', accent3: '#0284C7', link: '#1D4ED8', p0: '#2563EB', p1: '#3B82F6', p2: '#0284C7', p3: '#60A5FA', bar: 'linear-gradient(180deg,#2563EB,#4F46E5)', glow: 'rgba(37,99,235,0.35)', caret: '#2563EB' },
  }),
  iris: Object.freeze({
    dark: { primary: '#A58AF8', accent2: '#C084FC', accent3: '#818CF8', link: '#BBA6FF', p0: '#8B5CF6', p1: '#A78BFA', p2: '#C084FC', p3: '#DDD6FE', bar: 'linear-gradient(180deg,#C4B5FD,#8B5CF6)', glow: 'rgba(165,138,248,0.45)', caret: '#C4B5FD' },
    light: { primary: '#7C3AED', accent2: '#9333EA', accent3: '#4F46E5', link: '#6D28D9', p0: '#7C3AED', p1: '#8B5CF6', p2: '#9333EA', p3: '#A78BFA', bar: 'linear-gradient(180deg,#8B5CF6,#6D28D9)', glow: 'rgba(124,58,237,0.34)', caret: '#7C3AED' },
  }),
  amber: Object.freeze({
    dark: { primary: '#F2B84B', accent2: '#F59E0B', accent3: '#EA580C', link: '#F6CB75', p0: '#F59E0B', p1: '#FBBF24', p2: '#EA580C', p3: '#FDE68A', bar: 'linear-gradient(180deg,#FDE68A,#F59E0B)', glow: 'rgba(242,184,75,0.42)', caret: '#FCD34D' },
    light: { primary: '#D97706', accent2: '#B45309', accent3: '#EA580C', link: '#B45309', p0: '#D97706', p1: '#F59E0B', p2: '#EA580C', p3: '#B45309', bar: 'linear-gradient(180deg,#F59E0B,#B45309)', glow: 'rgba(217,119,6,0.34)', caret: '#D97706' },
  }),
  mono: Object.freeze({
    dark: { primary: '#D4D7E0', accent2: '#94A3B8', accent3: '#CBD5E1', link: '#E2E5EE', p0: '#E2E8F0', p1: '#94A3B8', p2: '#CBD5E1', p3: '#F8FAFC', bar: 'linear-gradient(180deg,#F2F4F8,#9BA3B4)', glow: 'rgba(212,215,224,0.30)', caret: '#E5E7EB' },
    light: { primary: '#334155', accent2: '#475569', accent3: '#64748B', link: '#1E293B', p0: '#334155', p1: '#64748B', p2: '#475569', p3: '#0F172A', bar: 'linear-gradient(180deg,#475569,#0F172A)', glow: 'rgba(51,65,85,0.24)', caret: '#334155' },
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
  const darkKey = DARK_PALETTES[cfg.palette] ? cfg.palette : 'obsidian';
  const lightKey = cfg.palette === 'warm' || cfg.lightPreset === 'alabaster' ? 'alabaster' : 'crystal';
  const d = DARK_PALETTES[darkKey];
  const l = LIGHT_PALETTES[lightKey];
  const acc = cfg.accentTone !== 'follow' ? ACCENT_MAP[cfg.accentTone] : null;
  return {
    darkKey,
    lightKey,
    dark: acc ? { ...d, primary: acc.dark.primary, accent2: acc.dark.accent2, accent3: acc.dark.accent3, link: acc.dark.link, accent: acc.dark } : { ...d, accent: null },
    light: acc ? { ...l, primary: acc.light.primary, accent2: acc.light.accent2, accent3: acc.light.accent3, link: acc.light.link, accent: acc.light } : { ...l, accent: null },
  };
}

function getRainbowGradients(vibrancy, strength, d, l) {
  const darkSets = {
    pastel:   ['#FFD1E8', '#FFE0D1', '#FFF6C8', '#DCFFCA', '#BFF8FF', '#C7E2FF', '#DDD0FF', '#FFD1E8'],
    balanced: ['#F9A8D4', '#FDBA74', '#FDE047', '#86EFAC', '#67E8F9', '#93C5FD', '#C4B5FD', '#F9A8D4'],
    vivid:    ['#F472B6', '#FB923C', '#FACC15', '#34D399', '#22D3EE', '#60A5FA', '#A78BFA', '#F472B6'],
  };
  const lightSets = {
    pastel:   ['#9F2B56', '#9D481B', '#796012', '#3B6F1B', '#116F61', '#1D5B94', '#5841A6', '#862F90', '#9F2B56'],
    balanced: ['#A3214F', '#A8430F', '#806400', '#3F7A12', '#0A7A66', '#16639F', '#5A3FB8', '#8F2C9A', '#A3214F'],
    vivid:    ['#B4235A', '#C2410C', '#9A6700', '#1A7F37', '#0B7568', '#1F5FBF', '#7B3FC4', '#B4235A'],
  };
  const dStops = darkSets[vibrancy] || darkSets.balanced;
  const lStops = lightSets[vibrancy] || lightSets.balanced;
  const headStrength = Math.min(100, strength + 32);
  const mix = (stops, pct, fg) => stops.map((c) => `color-mix(in oklab, ${c} ${pct}%, ${fg})`).join(', ');
  return {
    darkHeading:  `linear-gradient(120deg, ${mix(dStops, headStrength, d.fg)})`,
    lightHeading: `linear-gradient(120deg, ${mix(lStops, headStrength, l.fg)})`,
    darkProse:    `linear-gradient(120deg, ${mix(dStops, strength, `var(--dsw-alias-label-primary, ${d.fg})`)})`,
    lightProse:   `linear-gradient(120deg, ${mix(lStops, strength, `var(--dsw-alias-label-primary, ${l.fg})`)})`,
  };
}

function buildDshTokenOverrides(cfg, wallpaperActive) {
  if (!cfg.enabled || cfg.palette === 'host') return null;
  const { dark: d, light: l } = resolvePalettes(cfg);
  const darkBase = wallpaperActive ? 'rgba(11, 11, 14, 0.56)' : d.base;
  const lightBase = wallpaperActive ? 'rgba(244, 247, 251, 0.52)' : l.base;
  const darkSidebar = wallpaperActive ? 'rgba(9, 9, 12, 0.64)' : d.sidebar;
  const lightSidebar = wallpaperActive ? 'rgba(232, 238, 246, 0.62)' : l.sidebar;
  const darkLayer1 = wallpaperActive ? 'rgba(19, 20, 27, 0.78)' : d.layer1;
  const lightLayer1 = wallpaperActive ? 'rgba(255, 255, 255, 0.80)' : l.layer1;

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
  const blurPx = `${Math.max(4, Math.min(40, Number(cfg.glassBlur) || 20))}px`;
  const opPct = Math.max(40, Math.min(96, Math.round(Number(cfg.glassOpacity) || 82)));
  const lightOpPct = Math.max(76, Math.min(96, opPct + 4));
  const grad = getRainbowGradients(cfg.rainbowVibrancy, cfg.rainbowStrength, d, l);

  const darkAura = cfg.darkAuraStyle === 'neon'
    ? { p0: '#38BDF8', p1: '#818CF8', p2: '#EC4899', p3: '#F59E0B' }
    : { p0: '#4285F4', p1: '#9B72CB', p2: '#EA4335', p3: '#FBBC04' };
  const dAcc = d.accent || {
    p0: darkAura.p0, p1: darkAura.p1, p2: darkAura.p2, p3: darkAura.p3,
    bar: cfg.palette === 'warm' ? 'linear-gradient(180deg,#F0A37E,#D97757)' : `linear-gradient(180deg,${d.accent3},${d.primary})`,
    glow: cfg.palette === 'warm' ? 'rgba(217,119,87,0.45)' : 'rgba(92,198,252,0.48)',
    caret: cfg.palette === 'warm' ? '#F0A37E' : '#7CE2FF',
  };
  const lAcc = l.accent || {
    p0: lightKey === 'alabaster' ? '#C25934' : '#2563EB',
    p1: lightKey === 'alabaster' ? '#EA580C' : '#7C3AED',
    p2: lightKey === 'alabaster' ? '#D97706' : '#0284C7',
    p3: lightKey === 'alabaster' ? '#9A3412' : '#4F46E5',
    bar: lightKey === 'alabaster' ? 'linear-gradient(180deg,#D97757,#B54D28)' : 'linear-gradient(180deg,#2563EB,#4F46E5)',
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
@keyframes op-orbit-spin { to { transform: rotate(360deg); } }
@keyframes op-liftoff-ring {
  0% { opacity: 0; transform: translate3d(0, 4px, 0) scale(0.28); }
  22% { opacity: 0.92; }
  100% { opacity: 0; transform: translate3d(0, -18px, 0) scale(2.4); }
}
@keyframes op-caustic-sweep {
  0% { opacity: 0; transform: translate3d(160%, 0, 0); }
  14% { opacity: 1; }
  82% { opacity: 0.88; }
  100% { opacity: 0; transform: translate3d(0, 0, 0); }
}
@keyframes op-sonar-sweep {
  0% { transform: translateX(-120%); opacity: 0; }
  25% { opacity: 0.92; }
  75% { opacity: 0.68; }
  100% { transform: translateX(140%); opacity: 0; }
}
@keyframes op-glass-pullup {
  from { opacity: 0; transform: translateY(7px) scale(0.978); }
}
@keyframes op-glass-dialog-pop {
  from { opacity: 0; transform: scale(0.97) translateY(5px); }
}
@keyframes op-caret-blink {
  0%, 45%, 100% { opacity: 0.95; transform: scaleY(1); }
  72% { opacity: 0.24; transform: scaleY(0.86); }
}
@keyframes op-hero-beam-pulse {
  0%, 100% { opacity: 0.72; }
  50% { opacity: 1; }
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
  --op-spectrum-h: linear-gradient(90deg, ${d.accent3}, ${d.primary}, ${d.success}, ${d.accent2}, ${d.error}, ${d.accent3});
  --op-spectrum-v: linear-gradient(180deg, ${d.accent3}, ${d.primary}, ${d.success});
}

/* ─── Dark Mode Variables & Shiki Syntax Tokens ─── */
:root:root body[data-ds-dark-theme] {
  --ag-prism-cobalt: ${dAcc.p0};
  --ag-prism-iris: ${dAcc.p1};
  --ag-prism-coral: ${dAcc.p2};
  --ag-prism-amber: ${dAcc.p3};
  --op-primary: ${d.primary};
  --op-accent2: ${d.accent2};
  --op-accent3: ${d.accent3};
  --op-link: ${d.link};
  --op-specular: ${d.specular};
  --op-sidebar-bar: ${dAcc.bar};
  --op-sidebar-glow: ${dAcc.glow};
  --op-caret: ${dAcc.caret};
  --op-card-shadow: ${d.cardShadow};
  --op-pop-shadow: ${d.shadow};
  --op-reveal: rgba(255, 255, 255, 0.075);
  --op-glass-bg: color-mix(in oklab, ${d.layer1} ${wallpaperActive ? '70%' : '80%'}, transparent);
  --op-menu-bg: color-mix(in oklab, ${d.layer2} ${opPct}%, transparent);
  --op-heading-grad: ${grad.darkHeading};
  --op-prose-grad: ${grad.darkProse};
  --op-inline-code-fg: ${d.primary};
  --op-inline-code-bg: color-mix(in oklab, ${d.primary} 11%, ${d.layer1});
  --op-inline-code-border: color-mix(in oklab, ${d.accent3} 28%, transparent);
  ${cfg.palette !== 'host' ? `
  --dsw-alias-markdown-code-block: ${d.codeBg};
  --dsw-alias-markdown-code-block-banner: ${d.codeBanner};
  --dsw-alias-markdown-code-segment-selected: ${d.layer2};
  --dsw-alias-markdown-code-segment-unselected: ${d.codeBg};
  --dsw-alias-markdown-inline-code: color-mix(in oklab, ${d.primary} 11%, ${d.layer1});
  --dsw-alias-settings-card-fill: ${d.layer1};
  --dsw-alias-settings-card-stroke: ${d.border2};
  --dsw-alias-card-fill: ${d.layer1};
  --dsw-alias-card-fill-hover: ${d.layer2};
  --dsw-alias-state-business-primary: ${d.primary};
  --shiki-background: transparent;
  --shiki-foreground: ${d.fg};
  --shiki-token-keyword: ${d.shiki.kw};
  --shiki-token-function: ${d.shiki.fn};
  --shiki-token-parameter: ${d.shiki.param};
  --shiki-token-constant: ${d.shiki.const};
  --shiki-token-string: ${d.shiki.str};
  --shiki-token-string-expression: ${d.shiki.strExpr};
  --shiki-token-comment: ${d.shiki.comment};
  --shiki-token-punctuation: ${d.shiki.punct};
  --shiki-token-link: ${d.shiki.link};
  ` : ''}
  color-scheme: dark;
}

/* ─── Light Mode Variables & Shiki Syntax Tokens (Daylight Crystal / Warm Alabaster) ─── */
:root:root body:not([data-ds-dark-theme]) {
  --ag-prism-cobalt: ${lAcc.p0};
  --ag-prism-iris: ${lAcc.p1};
  --ag-prism-coral: ${lAcc.p2};
  --ag-prism-amber: ${lAcc.p3};
  --op-primary: ${l.primary};
  --op-accent2: ${l.accent2};
  --op-accent3: ${l.accent3};
  --op-link: ${l.link};
  --op-specular: ${l.specular};
  --op-sidebar-bar: ${lAcc.bar};
  --op-sidebar-glow: ${lAcc.glow};
  --op-caret: ${lAcc.caret};
  --op-card-shadow: ${l.cardShadow};
  --op-pop-shadow: ${l.shadow};
  --op-reveal: rgba(15, 23, 42, 0.052);
  --op-glass-bg: color-mix(in oklab, ${l.layer1} ${wallpaperActive ? '74%' : '86%'}, transparent);
  --op-menu-bg: color-mix(in oklab, ${l.overlay} ${lightOpPct}%, transparent);
  --op-heading-grad: ${grad.lightHeading};
  --op-prose-grad: ${grad.lightProse};
  --op-inline-code-fg: ${l.accent2};
  --op-inline-code-bg: color-mix(in oklab, ${l.accent2} 8%, transparent);
  --op-inline-code-border: color-mix(in oklab, ${l.primary} 22%, transparent);
  ${cfg.palette !== 'host' ? `
  --dsw-alias-markdown-code-block: ${l.codeBg};
  --dsw-alias-markdown-code-block-banner: ${l.codeBanner};
  --dsw-alias-markdown-code-segment-selected: ${l.layer1};
  --dsw-alias-markdown-code-segment-unselected: ${l.codeBanner};
  --dsw-alias-markdown-inline-code: color-mix(in oklab, ${l.accent2} 8%, transparent);
  --dsw-alias-settings-card-fill: ${l.layer1};
  --dsw-alias-settings-card-stroke: ${l.border2};
  --dsw-alias-card-fill: ${l.layer1};
  --dsw-alias-card-fill-hover: ${l.layer2};
  --dsw-alias-state-business-primary: ${l.primary};
  --shiki-background: transparent;
  --shiki-foreground: ${l.fg};
  --shiki-token-keyword: ${l.shiki.kw};
  --shiki-token-function: ${l.shiki.fn};
  --shiki-token-parameter: ${l.shiki.param};
  --shiki-token-constant: ${l.shiki.const};
  --shiki-token-string: ${l.shiki.str};
  --shiki-token-string-expression: ${l.shiki.strExpr};
  --shiki-token-comment: ${l.shiki.comment};
  --shiki-token-punctuation: ${l.shiki.punct};
  --shiki-token-link: ${l.shiki.link};
  ` : ''}
  color-scheme: light;
}
`);

  // Base surface + Wallpaper Veil compat
  if (cfg.palette !== 'host' && !wallpaperActive) {
    parts.push(`
:root:root body[data-ds-dark-theme] {
  background-color: ${d.base};
  color: ${d.fg};
}
:root:root body:not([data-ds-dark-theme]) {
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

  // ─── PURE-COLOR SAFE FROSTED GLASS (Fixes community plugin's black TodoPanel / Settings dialog bug!) ───
  // DSH contract requires --dsw-specific-menu & --dsw-menu-surface-fill to be pure CSS <color> values
  // (used inside linear-gradient(transparent, var(--dsw-specific-menu)) in MenuView.module.css AND
  // directly on TodoPanel.module.css / QueueDock.module.css). NEVER put url(...) or SVG noise here!
  if (cfg.frostedGlass) {
    parts.push(`
html:root:root body[data-ds-dark-theme] {
  --dsw-menu-surface-fill: color-mix(in oklab, var(--dsw-alias-bg-layer-2, ${d.layer2}) ${opPct}%, transparent);
  --dsw-specific-menu: var(--dsw-menu-surface-fill);
  --dsw-menu-backdrop-filter: blur(${blurPx}) saturate(155%);
}
html:root:root body:not([data-ds-dark-theme]) {
  --dsw-menu-surface-fill: color-mix(in oklab, var(--dsw-alias-bg-overlay, ${l.overlay}) ${lightOpPct}%, transparent);
  --dsw-specific-menu: var(--dsw-menu-surface-fill);
  --dsw-menu-backdrop-filter: blur(${blurPx}) saturate(145%);
}

:root:root body[data-ds-dark-theme] :is([role="listbox"]:not([data-menu-material] *), [role="menu"]:not([data-menu-material] *), [data-shortcut-modal="settings"]) {
  backdrop-filter: var(--dsw-menu-backdrop-filter);
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter);
  background-color: var(--dsw-specific-menu) !important;
  border: 1px solid ${d.border2} !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 24px 64px -14px rgba(0, 0, 0, 0.72) !important;
}

:root:root body:not([data-ds-dark-theme]) :is([role="listbox"]:not([data-menu-material] *), [role="menu"]:not([data-menu-material] *), [data-shortcut-modal="settings"]) {
  backdrop-filter: var(--dsw-menu-backdrop-filter);
  -webkit-backdrop-filter: var(--dsw-menu-backdrop-filter);
  background-color: var(--dsw-specific-menu) !important;
  border: 1px solid ${l.border2} !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.94), 0 18px 46px -10px rgba(15, 23, 42, 0.18) !important;
}

:where([data-menu-material], [role="listbox"]:not([data-menu-material] *), [role="menu"]:not([data-menu-material] *), .op-popover) {
  animation: op-glass-pullup 200ms var(--ag-ease-out) backwards;
}
:where([data-shortcut-modal="settings"]) {
  animation: op-glass-dialog-pop 220ms var(--ag-ease-out) backwards;
}

@media (prefers-reduced-transparency: reduce) {
  html:root:root body[data-ds-dark-theme] {
    --dsw-menu-backdrop-filter: none;
    --dsw-menu-surface-fill: var(--dsw-alias-bg-layer-2, ${d.layer2});
    --dsw-specific-menu: var(--dsw-alias-bg-layer-2, ${d.layer2});
  }
  html:root:root body:not([data-ds-dark-theme]) {
    --dsw-menu-backdrop-filter: none;
    --dsw-menu-surface-fill: var(--dsw-alias-bg-layer-1, ${l.layer1});
    --dsw-specific-menu: var(--dsw-alias-bg-layer-1, ${l.layer1});
  }
}
`);
  }

  // Conversation stage isolation + layered atmospheric aurora + translucent bottom composer fade
  if (cfg.homeAurora || cfg.homeRipple || cfg.convAura !== 'off' || wallpaperActive) {
    parts.push(`
:root:root body [data-conversation-content] {
  isolation: isolate;
}
:root:root body[data-ds-dark-theme] [data-conversation-content] {
  background-image:
    radial-gradient(640px 360px at 14% 6%, ${d.aurora1}, transparent 72%),
    radial-gradient(580px 340px at 88% 14%, ${d.aurora2}, transparent 74%);
}
:root:root body:not([data-ds-dark-theme]) [data-conversation-content] {
  background-image:
    radial-gradient(620px 360px at 14% 6%, ${l.aurora1}, transparent 72%),
    radial-gradient(560px 340px at 88% 14%, ${l.aurora2}, transparent 74%);
}
:root:root body [data-phase="active"] [data-composer-seat] {
  background: linear-gradient(
    180deg,
    color-mix(in srgb, var(--dsw-alias-bg-base) 0%, transparent) 0px,
    color-mix(in oklab, var(--dsw-alias-bg-base) ${wallpaperActive ? '26%' : '42%'}, transparent) 44px
  );
}
[data-conversation-scroll] {
  -webkit-mask-image: linear-gradient(180deg, transparent 0px, #000 18px, #000 100%);
  mask-image: linear-gradient(180deg, transparent 0px, #000 18px, #000 100%);
}
`);
  }

  // Hide DSH native duplicate ContextMeter when our Physical Water-Vial pill is active
  if (cfg.telemetryVial) {
    parts.push(`
[data-composer-dock]:has([data-composer-stat="context-vial"]) > span:last-child:not([data-composer-stat]),
[data-composer-dock]:has([data-composer-stat="context-vial"]) > span[style*="--dsh-context-"] {
  display: none !important;
}
`);
  }

  // ─── Composer, Bubbles, Header, Right Dockkit, Files & Settings Modal Surrounding Chrome ───
  if (cfg.composerRestyle) {
    parts.push(`
:root:root body[data-ds-dark-theme] [data-composer-card] {
  position: relative;
  border-radius: var(--op-r-composer) !important;
  background-color: var(--op-glass-bg) !important;
  background-image: linear-gradient(172deg, rgba(255, 255, 255, 0.055), rgba(160, 185, 245, 0.015) 40%, rgba(8, 10, 16, 0.24));
  border: 1px solid ${d.border2} !important;
  backdrop-filter: blur(${blurPx}) saturate(160%);
  -webkit-backdrop-filter: blur(${blurPx}) saturate(160%);
  box-shadow: var(--op-card-shadow) !important;
  transition: box-shadow 0.22s var(--ag-ease-out), border-color 0.18s var(--ag-ease-out);
}
:root:root body:not([data-ds-dark-theme]) [data-composer-card] {
  position: relative;
  border-radius: var(--op-r-composer) !important;
  background-color: var(--op-glass-bg) !important;
  background-image: linear-gradient(176deg, rgba(255, 255, 255, 0.96), ${lightKey === 'alabaster' ? 'rgba(246, 242, 232, 0.56)' : 'rgba(241, 246, 255, 0.58)'});
  border: 1px solid ${l.border2} !important;
  backdrop-filter: blur(18px) saturate(150%);
  -webkit-backdrop-filter: blur(18px) saturate(150%);
  box-shadow: var(--op-card-shadow) !important;
  transition: box-shadow 0.22s var(--ag-ease-out), border-color 0.18s var(--ag-ease-out);
}
[data-composer-card]:focus-within {
  border-color: color-mix(in oklab, var(--op-primary) 44%, var(--dsw-alias-border-l2)) !important;
  box-shadow: var(--op-card-shadow), 0 0 0 1px color-mix(in oklab, var(--op-primary) 26%, transparent) !important;
}

/* User Message Bubble (Dark & Light) + Thinking Block Accent */
:root:root body[data-ds-dark-theme] [data-chat-flow-kind="user"] [data-message-bubble] {
  position: relative;
  overflow: hidden;
  border-radius: var(--op-r-xl) !important;
  background-color: color-mix(in oklab, ${d.layer1} 88%, #0B0D14);
  background-image: linear-gradient(176deg, rgba(255, 255, 255, 0.04), transparent 56%);
  border: 1px solid ${d.border1};
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 8px 24px -10px rgba(0, 0, 0, 0.52);
}
:root:root body:not([data-ds-dark-theme]) [data-chat-flow-kind="user"] [data-message-bubble] {
  position: relative;
  overflow: hidden;
  border-radius: var(--op-r-xl) !important;
  background-color: rgba(255, 255, 255, 0.92);
  background-image: linear-gradient(176deg, #FFFFFF, ${lightKey === 'alabaster' ? 'rgba(246,244,238,0.5)' : 'rgba(236,243,254,0.52)'});
  border: 1px solid ${l.border1};
  box-shadow: inset 0 1px 0 #FFFFFF, 0 6px 18px -8px rgba(15, 23, 42, 0.12);
}
[data-chat-flow-kind="assistant-step"] [data-variant="think"] {
  border-left: 1.5px solid color-mix(in srgb, var(--op-primary) 42%, transparent);
  padding-left: 11px;
}

/* Top Conversation Header Glass & Hairline Bevel (Dark & Light) */
:root:root body[data-ds-dark-theme] div:has(> [data-conversation-header-leading]),
:root:root body[data-ds-dark-theme] div:has(+ [data-conversation-content]) {
  background: linear-gradient(180deg, color-mix(in oklab, ${d.layer1} 64%, transparent), color-mix(in oklab, ${d.base} 34%, transparent));
  backdrop-filter: blur(16px) saturate(145%);
  -webkit-backdrop-filter: blur(16px) saturate(145%);
  border-bottom-color: transparent !important;
  position: relative;
}
:root:root body:not([data-ds-dark-theme]) div:has(> [data-conversation-header-leading]),
:root:root body:not([data-ds-dark-theme]) div:has(+ [data-conversation-content]) {
  background: linear-gradient(180deg, color-mix(in oklab, ${l.layer1} 76%, transparent), color-mix(in oklab, ${l.base} 52%, transparent));
  backdrop-filter: blur(14px) saturate(135%);
  -webkit-backdrop-filter: blur(14px) saturate(135%);
  position: relative;
}
:root:root body[data-ds-dark-theme] div:has(> [data-conversation-header-leading])::after,
:root:root body[data-ds-dark-theme] div:has(+ [data-conversation-content])::after {
  content: '';
  position: absolute;
  left: 0; right: 0; bottom: 0; height: 1px;
  pointer-events: none;
  background: linear-gradient(90deg, transparent, rgba(218, 228, 255, 0.11) 18%, color-mix(in oklab, ${d.primary} 34%, transparent) 50%, rgba(218, 228, 255, 0.11) 82%, transparent);
}

/* Active Conversation & Dockkit Tab Spectrum Underline */
[data-conversation-tabs] [role="tab"][aria-selected="true"],
[data-dockkit-strip] [role="tab"][aria-selected="true"] {
  position: relative;
}
[data-conversation-tabs] [role="tab"][aria-selected="true"]::after,
[data-dockkit-strip] [role="tab"][aria-selected="true"]::after {
  content: '';
  position: absolute;
  left: 10px; right: 10px; bottom: 0; height: 2px;
  border-radius: 2px;
  background: var(--op-spectrum-h);
  background-size: 200% 100%;
  animation: op-prism-flow 12s linear infinite;
}

/* Right Sidebar, Dockkit Tabs, Floating Panels, Starter Cards & Files Search (Dark & Light) */
:root:root body[data-ds-dark-theme] [data-rightbar-col],
:root:root body[data-ds-dark-theme] [data-dockkit-host="dock"],
:root:root body[data-ds-dark-theme] [data-dockkit-empty] {
  background-color: ${d.sidebar} !important;
  background-image:
    radial-gradient(280px 220px at 95% 0%, color-mix(in oklab, ${d.accent2} 8%, transparent), transparent 74%),
    radial-gradient(260px 220px at 10% 100%, color-mix(in oklab, ${d.primary} 7.5%, transparent), transparent 76%);
}
:root:root body:not([data-ds-dark-theme]) [data-rightbar-col],
:root:root body:not([data-ds-dark-theme]) [data-dockkit-host="dock"],
:root:root body:not([data-ds-dark-theme]) [data-dockkit-empty] {
  background-image:
    radial-gradient(260px 200px at 95% 0%, ${l.aurora2}, transparent 74%),
    radial-gradient(240px 200px at 10% 100%, ${l.aurora1}, transparent 76%);
}
[data-dockkit-strip] {
  padding-top: 8px;
  padding-bottom: 4px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
[data-dockkit-strip] [role="tab"] {
  border-radius: var(--op-r-md) !important;
  transition: background-color 0.15s ease, box-shadow 0.16s ease, color 0.15s ease;
}
:root:root body[data-ds-dark-theme] [data-dockkit-float] {
  border-radius: var(--op-r-lg) !important;
  backdrop-filter: blur(20px) saturate(155%) !important;
  -webkit-backdrop-filter: blur(20px) saturate(155%) !important;
  border: 1px solid ${d.border2} !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.11), 0 22px 54px -14px rgba(0, 0, 0, 0.72) !important;
}
:root:root body:not([data-ds-dark-theme]) [data-dockkit-float] {
  border-radius: var(--op-r-lg) !important;
  backdrop-filter: blur(18px) saturate(145%) !important;
  -webkit-backdrop-filter: blur(18px) saturate(145%) !important;
  border: 1px solid ${l.border2} !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.94), 0 18px 44px -12px rgba(15, 23, 42, 0.18) !important;
}
:root:root body[data-ds-dark-theme] [data-sidebar-right-guide-entry] {
  background-color: color-mix(in oklab, ${d.layer1} 84%, transparent) !important;
  background-image: linear-gradient(174deg, rgba(255, 255, 255, 0.045), transparent 55%) !important;
  border: 0.5px solid ${d.border2} !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 8px 22px -12px rgba(0, 0, 0, 0.56);
  transition: transform 0.16s var(--ag-ease-out), border-color 0.16s ease, box-shadow 0.18s ease;
}
:root:root body[data-ds-dark-theme] [data-sidebar-right-guide-entry]:hover {
  transform: translateY(-1.5px);
  border-color: color-mix(in oklab, ${d.primary} 44%, ${d.border2}) !important;
}
:root:root body:not([data-ds-dark-theme]) [data-sidebar-right-guide-entry] {
  background-color: rgba(255, 255, 255, 0.90) !important;
  border: 0.5px solid ${l.border2} !important;
  box-shadow: inset 0 1px 0 #FFFFFF, 0 6px 18px -10px rgba(15, 23, 42, 0.12);
  transition: transform 0.16s var(--ag-ease-out), border-color 0.16s ease, box-shadow 0.18s ease;
}
:root:root body:not([data-ds-dark-theme]) [data-sidebar-right-guide-entry]:hover {
  transform: translateY(-1.5px);
  border-color: color-mix(in oklab, ${l.primary} 38%, ${l.border2}) !important;
}
:root:root body[data-ds-dark-theme] [data-files-search] {
  border-radius: var(--op-r-md) !important;
  background: color-mix(in oklab, ${d.sidebar} 70%, #050609) !important;
  border: 0.5px solid ${d.border2} !important;
}
:root:root body:not([data-ds-dark-theme]) [data-files-search] {
  border-radius: var(--op-r-md) !important;
  background: rgba(15, 23, 42, 0.04) !important;
  border: 0.5px solid ${l.border2} !important;
}
[data-files-row], [data-files-navigator-row] {
  border-radius: var(--op-r-sm) !important;
}

/* Laser Width Resize Sash */
[data-width-handle]:hover::after,
[data-width-handle][data-dragging]::after {
  background: linear-gradient(
    to bottom,
    transparent calc(var(--dsh-width-handle-pointer-y, 50%) - 48px),
    var(--op-primary) calc(var(--dsh-width-handle-pointer-y, 50%) - 8px),
    var(--op-accent2) calc(var(--dsh-width-handle-pointer-y, 50%) + 8px),
    transparent calc(var(--dsh-width-handle-pointer-y, 50%) + 48px)
  ) !important;
  box-shadow: 0 0 8px var(--op-sidebar-glow);
}

/* Settings Modal Active Nav Pill (Dark & Light) */
:root:root body[data-ds-dark-theme] [data-shortcut-modal="settings"] [role="tablist"] button[aria-selected="true"],
:root:root body[data-ds-dark-theme] [data-shortcut-modal="settings"] nav button[aria-current="page"] {
  background-color: rgba(255, 255, 255, 0.08) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 0 0 1px rgba(255, 255, 255, 0.08);
}
:root:root body:not([data-ds-dark-theme]) [data-shortcut-modal="settings"] [role="tablist"] button[aria-selected="true"],
:root:root body:not([data-ds-dark-theme]) [data-shortcut-modal="settings"] nav button[aria-current="page"] {
  background-color: color-mix(in oklab, ${l.primary} 11%, #FFFFFF) !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 0 0 1px color-mix(in oklab, ${l.primary} 22%, transparent);
}

[data-code-block-banner] {
  border-top-left-radius: var(--op-r-md) !important;
  border-top-right-radius: var(--op-r-md) !important;
  border-bottom: 1px solid var(--dsw-alias-border-l1) !important;
}
:root:root body[data-ds-dark-theme] ::selection {
  background: color-mix(in oklab, ${d.primary} 32%, transparent);
  color: #FFFFFF;
  -webkit-text-fill-color: #FFFFFF;
}
:root:root body:not([data-ds-dark-theme]) ::selection {
  background: color-mix(in oklab, ${l.primary} 20%, transparent);
  color: ${l.fg};
  -webkit-text-fill-color: ${l.fg};
}
`);
  }

  // ─── Left Sidebar Vertical Light-Bars, Running Sonar & Column Aura (Verified DSH 0.2.2-rc.5 Selectors) ───
  if (cfg.sidebarRestyle) {
    parts.push(`
:root:root body[data-ds-dark-theme] :has(> [data-sidebar-scrollport]) {
  ${cfg.palette !== 'host' && !wallpaperActive ? `background-color: ${d.sidebar} !important;` : ''}
  background-image:
    radial-gradient(240px 180px at 18% 0%, color-mix(in oklab, ${d.primary} 9%, transparent), transparent 72%),
    radial-gradient(220px 200px at 85% 100%, color-mix(in oklab, ${d.accent2} 8%, transparent), transparent 76%);
}
:root:root body:not([data-ds-dark-theme]) :has(> [data-sidebar-scrollport]) {
  background-image:
    radial-gradient(240px 180px at 18% 0%, ${l.aurora1}, transparent 72%),
    radial-gradient(220px 200px at 85% 100%, ${l.aurora2}, transparent 76%);
}

[role="tree"] [role="treeitem"][data-row-key^="session:"][aria-selected="true"],
[role="tree"] [role="treeitem"][data-row-key^="session:"]:has([data-state="ongoing"]) {
  position: relative;
  overflow: hidden;
  border-radius: var(--op-r-md);
}
:root:root body[data-ds-dark-theme] [role="tree"] [role="treeitem"][data-row-key^="session:"][aria-selected="true"]:not([class*="drop"]) {
  background-color: rgba(255, 255, 255, 0.068) !important;
  background-image: radial-gradient(62% 135% at 0% 50%, color-mix(in oklab, ${d.primary} 16%, transparent), transparent 72%) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.13), inset 0 0 0 1px rgba(255, 255, 255, 0.08), 0 2px 10px -4px rgba(0, 0, 0, 0.5);
}
:root:root body:not([data-ds-dark-theme]) [role="tree"] [role="treeitem"][data-row-key^="session:"][aria-selected="true"]:not([class*="drop"]) {
  background-color: rgba(255, 255, 255, 0.90) !important;
  background-image: radial-gradient(62% 135% at 0% 50%, color-mix(in oklab, ${l.primary} 11%, transparent), transparent 72%) !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 0 0 1px ${l.border1}, 0 2px 8px -4px rgba(15, 23, 42, 0.12);
}
[role="tree"] [role="treeitem"][data-row-key^="session:"][aria-selected="true"]:not(:has([data-state="ongoing"])):not([class*="drop"])::after {
  content: '';
  position: absolute;
  left: 4px; top: 6px; bottom: 6px; width: 2.5px;
  border-radius: 999px;
  pointer-events: none;
  background: var(--op-sidebar-bar);
  box-shadow: 0 0 9px var(--op-sidebar-glow);
}
[role="tree"] [role="treeitem"][data-row-key^="session:"]:has([data-state="ongoing"]):not([class*="drop"])::after {
  content: '';
  position: absolute;
  left: 4px; top: 6px; bottom: 6px; width: 2.5px;
  border-radius: 999px;
  pointer-events: none;
  background: linear-gradient(180deg, #FBBC04, #EA4335 20%, #9B72CB 45%, #5CC6FC 72%, #3186FF);
  box-shadow: 0 0 9px var(--op-sidebar-glow);
}
[role="tree"] [role="treeitem"][data-row-key^="session:"]:has([data-state="ongoing"]):not([class*="drop"])::before {
  content: '';
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(90deg, transparent 0%, color-mix(in oklab, var(--op-primary) 16%, transparent) 50%, transparent 100%);
  animation: op-sonar-sweep 2.2s cubic-bezier(0.22, 1, 0.36, 1) infinite;
}
[data-sidebar-scrollport] nav button,
[data-slot="sidebar.settings"] button {
  position: relative;
  border-radius: var(--op-r-md);
  transition: background-color 0.15s ease, color 0.15s ease, box-shadow 0.16s ease, transform 0.12s ease;
}
:root:root body[data-ds-dark-theme] [data-sidebar-scrollport] nav button[aria-current="page"] {
  background-color: rgba(255, 255, 255, 0.068) !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.12), inset 0 0 0 1px rgba(255, 255, 255, 0.08);
  font-weight: 500;
}
:root:root body:not([data-ds-dark-theme]) [data-sidebar-scrollport] nav button[aria-current="page"] {
  background-color: rgba(255, 255, 255, 0.88) !important;
  box-shadow: inset 0 1px 0 #FFFFFF, inset 0 0 0 1px ${l.border1};
  font-weight: 500;
}
[data-sidebar-scrollport] nav button[aria-current="page"]::after {
  content: '';
  position: absolute;
  left: 3px; top: 6px; bottom: 6px; width: 2.5px;
  border-radius: 999px;
  background: var(--op-sidebar-bar);
  box-shadow: 0 0 8px var(--op-sidebar-glow);
}
`);
  }

  if (cfg.sidebarCompact) {
    parts.push(`
[role="tree"] [role="treeitem"][data-row-key^="session:"],
[data-sidebar-scrollport] nav button {
  min-height: 28px !important;
  padding-top: 3px !important;
  padding-bottom: 3px !important;
}
`);
  }

  // ─── Luminous Send Button, Orbiting Conic Prism Stop Button & User Bubble Caustic Sweep ───
  if (cfg.spectralLiftoff) {
    parts.push(`
[data-composer-card] button[aria-busy="false"]:not([aria-haspopup]):not(:disabled):not(:has(> svg[viewBox="0 0 16 16"] > rect)) {
  background-image: linear-gradient(135deg, color-mix(in oklab, var(--op-accent2) 72%, #312E81), color-mix(in oklab, var(--op-primary) 78%, #1D4ED8));
  background-size: 160% 160%;
  color: #FFFFFF;
  animation: op-prism-flow 6s linear infinite;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.35), 0 2px 12px color-mix(in oklab, var(--op-primary) 36%, transparent);
  transition: transform 0.14s var(--ag-ease-spring), box-shadow 0.16s ease;
}
[data-composer-card] button[aria-busy="false"]:not([aria-haspopup]):not(:disabled):not(:has(> svg[viewBox="0 0 16 16"] > rect)):active {
  transform: translateY(-2px) scale(0.92);
}

[data-composer-card] button:has(> svg[viewBox="0 0 16 16"] > rect) {
  position: relative !important;
  overflow: hidden !important;
  background: #12141C !important;
  color: #F4F5F8 !important;
  box-shadow: 0 0 14px -2px color-mix(in oklab, var(--op-primary) 46%, transparent), 0 2px 6px rgba(0, 0, 0, 0.45) !important;
}
:root:root body:not([data-ds-dark-theme]) [data-composer-card] button:has(> svg[viewBox="0 0 16 16"] > rect) {
  background: #FFFFFF !important;
  color: #0F172A !important;
}
[data-composer-card] button:has(> svg[viewBox="0 0 16 16"] > rect)::before {
  content: '';
  position: absolute;
  inset: -40%;
  background: conic-gradient(#4285F4 0deg, #9B72CB 95deg, #EA4335 185deg, #FBBC04 275deg, #34A853 325deg, #4285F4 360deg);
  animation: op-orbit-spin 1.9s linear infinite;
  pointer-events: none;
}
[data-composer-card] button:has(> svg[viewBox="0 0 16 16"] > rect)::after {
  content: '';
  position: absolute;
  inset: 2px;
  border-radius: 999px;
  background: radial-gradient(120% 120% at 50% 0%, #1C2030, #10121A);
  z-index: 1;
  pointer-events: none;
}
:root:root body:not([data-ds-dark-theme]) [data-composer-card] button:has(> svg[viewBox="0 0 16 16"] > rect)::after {
  background: radial-gradient(120% 120% at 50% 0%, #FFFFFF, #EEF3FA);
}
[data-composer-card] button:has(> svg[viewBox="0 0 16 16"] > rect) > svg {
  position: relative;
  z-index: 2;
}

[data-chat-flow-kind="user"] [data-message-bubble][data-op-caustic="1"]::after {
  content: '';
  position: absolute;
  top: 0; bottom: 0; left: 0; width: 42%;
  border-radius: inherit;
  pointer-events: none;
  z-index: 4;
  background:
    linear-gradient(90deg, transparent, #8CE0FFCC 38%, #FFFFFFF5 50%, #FBBC04B3 62%, transparent) 0 0 / 100% 1.5px no-repeat,
    linear-gradient(115deg, transparent 8%, #4285F42E 28%, #9B72CB33 40%, #FFFFFF3D 50%, #EA433529 62%, #FBBC042E 74%, transparent 92%) 0 0 / 100% no-repeat;
  animation: op-caustic-sweep 0.88s cubic-bezier(0.22, 1, 0.36, 1) forwards;
}
`);
  }

  // ─── Velvet Stream 5-Stage CSS Highlights ───
  if (cfg.velvetStream) {
    parts.push(`
:root::highlight(op-stream-f0) { color: color-mix(in srgb, ${d.fg} 20%, transparent); }
:root::highlight(op-stream-f1) { color: color-mix(in srgb, ${d.fg} 44%, transparent); }
:root::highlight(op-stream-f2) { color: color-mix(in srgb, ${d.fg} 68%, transparent); }
:root::highlight(op-stream-f3) { color: color-mix(in srgb, ${d.fg} 86%, transparent); }
:root::highlight(op-stream-f4) { color: color-mix(in srgb, ${d.fg} 96%, transparent); }

:root:root body:not([data-ds-dark-theme])::highlight(op-stream-f0) { color: color-mix(in srgb, ${l.fg} 20%, transparent); }
:root:root body:not([data-ds-dark-theme])::highlight(op-stream-f1) { color: color-mix(in srgb, ${l.fg} 44%, transparent); }
:root:root body:not([data-ds-dark-theme])::highlight(op-stream-f2) { color: color-mix(in srgb, ${l.fg} 68%, transparent); }
:root:root body:not([data-ds-dark-theme])::highlight(op-stream-f3) { color: color-mix(in srgb, ${l.fg} 86%, transparent); }
:root:root body:not([data-ds-dark-theme])::highlight(op-stream-f4) { color: color-mix(in srgb, ${l.fg} 96%, transparent); }
`);
  }

  // ─── Streaming Prism Cursor ───
  if (cfg.streamCursor) {
    parts.push(`
[data-chat-flow-kind="assistant-step"] [data-streaming="true"] > div > div:last-child > p:last-child::after,
[data-chat-flow-kind="assistant-step"] [data-streaming="true"] > div > div:last-child > :is(ul, ol):last-child > li:last-child:not(:has(p))::after,
[data-chat-flow-kind="assistant-step"] [data-streaming="true"] > div > div:last-child > :is(ul, ol):last-child > li:last-child > p:last-child::after {
  content: '';
  display: inline-block;
  width: 2.5px;
  height: 1.05em;
  margin-left: 4px;
  vertical-align: -0.15em;
  border-radius: 2px;
  background: var(--op-spectrum-v);
  box-shadow: 0 0 8px var(--op-sidebar-glow);
  animation: op-caret-blink 0.9s ease-in-out infinite;
}
`);
  }

  // ─── Code Block Prism Rim & Shiki Glow ───
  if (cfg.codeGlow) {
    parts.push(`
:has([data-code-block-banner]):has(> [data-code-block-content]),
[data-diff] {
  border: 1px solid var(--dsw-alias-border-l2);
  border-top: 2px solid transparent;
  background-image:
    linear-gradient(var(--dsw-alias-markdown-code-block), var(--dsw-alias-markdown-code-block)),
    var(--op-spectrum-h);
  background-origin: border-box;
  background-clip: padding-box, border-box;
  background-size: auto, 200% 100%;
  animation: op-prism-flow 12s linear infinite;
  overflow: clip;
}
:root:root body[data-ds-dark-theme] [data-code-block-content] pre.shiki .line > span,
:root:root body[data-ds-dark-theme] [data-diff] pre.shiki .line > span {
  text-shadow: 0 0 calc(7px * var(--ag-ambient-mul, 1)) color-mix(in srgb, currentColor 38%, transparent);
}
`);
  }

  // ─── Smooth Editor Caret ───
  if (cfg.smoothCaret) {
    parts.push(`
[data-op-smooth-caret-active="1"] {
  caret-color: transparent !important;
}
.op-smooth-caret {
  position: fixed;
  top: 0; left: 0;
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

  // ─── Optional OKLCH Soft Rainbow Typography (Off by default for authentic Obsidian Prism restraint) ───
  if (cfg.rainbowMode && cfg.rainbowMode !== 'off') {
    const excl = ':not([data-variant="think"] *):not([data-code-block-content] *):not([data-diff] *)';
    const heads = [1, 2, 3, 4, 5, 6].map((n) => `[data-chat-flow-kind="assistant-step"] h${n}${excl}`).join(',\n');
    const prose = ['p', 'li', 'td', 'th'].map((tag) => `[data-chat-flow-kind="assistant-step"] ${tag}${excl}`).join(',\n');
    const isFlow = cfg.rainbowMode === 'flow';
    const isHeadOnly = cfg.rainbowMode === 'headings';

    parts.push(`
${heads} {
  background-image: var(--op-heading-grad);
  background-size: ${isFlow || isHeadOnly ? '200% 100%' : '100% 100%'};
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  ${isFlow || isHeadOnly ? 'animation: op-prism-flow 12s linear infinite;' : ''}
  ${cfg.textGlow ? 'filter: drop-shadow(0 0 6px var(--op-sidebar-glow));' : ''}
}
`);
    if (isHeadOnly) {
      parts.push(`
[data-chat-flow-kind="assistant-step"] p${excl} > strong,
[data-chat-flow-kind="assistant-step"] li${excl} > strong {
  background-image: var(--op-heading-grad);
  background-size: 200% 100%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: op-prism-flow 12s linear infinite;
}
`);
    } else {
      parts.push(`
${prose} {
  background-image: var(--op-prose-grad);
  background-size: ${isFlow ? '200% 100%' : '100% 100%'};
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  ${isFlow ? 'animation: op-prism-flow 12s linear infinite;' : ''}
}
[data-chat-flow-kind="assistant-step"] li${excl}::marker {
  color: var(--op-primary);
  -webkit-text-fill-color: var(--op-primary);
}
`);
    }
    parts.push(`
[data-chat-flow-kind="assistant-step"] :is([data-code-block-content], [data-code-block-content] *, [data-diff], [data-diff] *, pre, pre *, .katex, .katex *, [data-ref-chip], [data-ref-chip] *, mark, mark *, kbd, kbd *, button, button *, svg, img) {
  -webkit-text-fill-color: currentColor;
  background-clip: border-box;
  -webkit-background-clip: border-box;
  background-image: none;
  animation: none;
  filter: none;
}
[data-chat-flow-kind="assistant-step"] :is(p, li, blockquote, td, th, h1, h2, h3, h4, h5, h6)${excl} a,
[data-chat-flow-kind="assistant-step"] :is(p, li, blockquote, td, th, h1, h2, h3, h4, h5, h6)${excl} a * {
  -webkit-text-fill-color: var(--op-link);
  color: var(--op-link);
  background-image: none;
  animation: none;
}
[data-chat-flow-kind="assistant-step"] code:not(pre code)${excl},
[data-chat-flow-kind="assistant-step"] code:not(pre code)${excl} * {
  -webkit-text-fill-color: var(--op-inline-code-fg);
  color: var(--op-inline-code-fg);
  background-image: none;
  animation: none;
}
[data-chat-flow-kind="assistant-step"] code:not(pre code)${excl} {
  background-color: var(--op-inline-code-bg);
  border: 1px solid var(--op-inline-code-border);
  border-radius: 5px;
  padding: 1px 6px;
}
`);
  }

  // Fonts & Code Ligatures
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

  // Fluent Pointer Reveal & Slim Scrollbars & Reduced Motion
  parts.push(`
[data-op-reveal="1"] {
  background-image: radial-gradient(circle 130px at var(--op-rx, 50%) var(--op-ry, 50%), var(--op-reveal), transparent 100%) !important;
}
::-webkit-scrollbar { width: 6px; height: 6px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb {
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 32%, transparent);
  border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-tertiary) 56%, transparent);
}
@media (prefers-reduced-motion: reduce) {
  html:not([data-ag-cs-ignore-rm="1"]) :is([data-chat-flow-kind="assistant-step"] *, [data-code-block-banner], [data-diff], [role="tree"] [role="treeitem"]::before, [role="tree"] [role="treeitem"]::after, [data-composer-card] button, [data-composer-card] button::before, [data-chat-flow-kind="user"] [data-message-bubble]::after, .op-liftoff-ring, [data-conversation-tabs] [role="tab"]::after, [data-dockkit-strip] [role="tab"]::after, .op-hero-prism-svg) {
    animation: none !important;
    transition: none !important;
  }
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
  z-index: 6;
  opacity: calc(0.95 * var(--ag-ambient-mul, 1));
}
.op-composer-rim-cv {
  position: absolute;
  inset: -1px;
  width: calc(100% + 2px);
  height: calc(100% + 2px);
  box-sizing: border-box;
  border-radius: inherit;
  pointer-events: none;
  z-index: 7;
}

/* ─── Hero & Active Conversation WebGL2 Backdrop (DSH ConversationRoot display:contents Contract) ─── */
.op-hero-layer { display: contents; }
.op-stage-backdrop {
  position: absolute;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  overflow: hidden;
}
.op-horizon-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  z-index: 0;
}
body[data-ds-dark-theme] .op-horizon-canvas {
  mix-blend-mode: screen;
}
.op-matrix-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
  z-index: 1;
}
.op-hero-prism-wrap {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
  perspective: 920px;
}
.op-hero-prism-svg {
  width: min(860px, 112%);
  height: auto;
  opacity: 0.38;
  transform: rotateX(calc(var(--op-hy, 0) * -4deg)) rotateY(calc(var(--op-hx, 0) * 5deg));
  transition: transform 180ms ease-out;
  animation: op-hero-beam-pulse 6s ease-in-out infinite;
}
body:not([data-ds-dark-theme]) .op-hero-prism-svg { opacity: 0.24; }

/* ─── Hero 3D Interactive Crystal Mark ─── */
.op-hero-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border-radius: 12px;
  transition: transform 0.24s cubic-bezier(.34,1.4,.64,1), filter 0.24s ease;
  filter: drop-shadow(0 5px 14px color-mix(in srgb, var(--op-primary, #2563EB) 28%, transparent));
  cursor: default;
}
.op-hero-mark:hover {
  transform: perspective(260px) rotateX(8deg) rotateY(-10deg) scale(1.08);
}

/* ─── Liftoff Shockwave Veil ─── */
.op-liftoff-veil {
  position: fixed;
  inset: 0;
  z-index: 45;
  pointer-events: none;
  overflow: hidden;
}
.op-liftoff-ring {
  position: absolute;
  width: 300px;
  height: 300px;
  margin: -150px 0 0 -150px;
  border-radius: 50%;
  pointer-events: none;
  background: conic-gradient(from 180deg, rgba(66, 133, 244, 0.68), rgba(155, 114, 203, 0.62), rgba(234, 67, 53, 0.54), rgba(251, 188, 4, 0.58), rgba(92, 198, 252, 0.7), rgba(66, 133, 244, 0.68));
  -webkit-mask-image: radial-gradient(closest-side, transparent 60%, rgba(0, 0, 0, 0.95) 78%, rgba(0, 0, 0, 0.38) 90%, transparent);
  mask-image: radial-gradient(closest-side, transparent 60%, rgba(0, 0, 0, 0.95) 78%, rgba(0, 0, 0, 0.38) 90%, transparent);
  animation: op-liftoff-ring 0.54s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* ─── Banner-Integrated Long Code Block Fold Pill ─── */
.op-code-fold-btn {
  appearance: none;
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 8px;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: color-mix(in oklab, var(--dsw-alias-bg-layer-2) 76%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.op-code-fold-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover);
  border-color: var(--op-primary, var(--dsw-alias-border-selected));
  color: var(--dsw-alias-label-primary);
}
[data-op-code-folded="1"] [data-code-block-content] pre {
  max-height: 196px !important;
  overflow: hidden !important;
  -webkit-mask-image: linear-gradient(#000 58%, transparent);
  mask-image: linear-gradient(#000 58%, transparent);
}

/* ─── Pixel Mascot Stage Above DSH Composer (DSH-Proven Flush Alignment Below TodoPanel) ─── */
.op-mascot-dock-wrap {
  position: relative;
  width: calc(100% - 2 * var(--dsh-composer-side-clearance, 16px));
  max-width: var(--dsh-composer-card-max-width, 760px);
  height: 36px;
  margin: 0 auto -6px;
  padding: 0;
  box-sizing: border-box;
  pointer-events: none;
  overflow: visible;
  z-index: 22;
}
.op-mascot-dock-wrap .ag-cs-dual-stage {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  width: auto;
  height: 84px;
  z-index: 22;
  visibility: visible;
  pointer-events: none;
  user-select: none;
  overflow: visible;
}
.op-mascot-dock-wrap .ag-v2-mascot-actor {
  position: absolute;
  inset: auto auto 0 0;
  width: 96px;
  height: 84px;
  pointer-events: auto;
  cursor: grab;
  touch-action: none;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1);
  outline: 0;
}
.op-mascot-dock-wrap .ag-v2-mascot-actor:focus,
.op-mascot-dock-wrap .ag-v2-mascot-actor:focus-visible {
  outline: none !important;
  box-shadow: none !important;
}
.op-mascot-dock-wrap .ag-v2-mascot-actor::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 4px;
  width: 44px;
  height: 8px;
  transform: translateX(-50%);
  border-radius: 999px;
  background: radial-gradient(50% 50% at 50% 50%, rgba(0, 0, 0, 0.42), rgba(0, 0, 0, 0.16) 58%, transparent);
  pointer-events: none;
  z-index: 0;
}
body:not([data-ds-dark-theme]) .op-mascot-dock-wrap .ag-v2-mascot-actor::after {
  background: radial-gradient(50% 50% at 50% 50%, rgba(15, 23, 42, 0.20), rgba(15, 23, 42, 0.07) 58%, transparent);
}
.op-mascot-dock-wrap .ag-v2-mascot-actor:active,
.op-mascot-dock-wrap .ag-v2-mascot-actor[data-direct="1"] {
  transition: none !important;
  will-change: transform;
}
.op-mascot-dock-wrap .ag-v2-mascot-actor:active,
.op-mascot-dock-wrap .ag-v2-mascot-actor[data-dragging="1"] {
  cursor: grabbing !important;
}
.op-mascot-dock-wrap .ag-v2-mascot-canvas {
  position: relative;
  z-index: 1;
  width: 96px;
  height: 84px;
  display: block;
  image-rendering: pixelated;
  pointer-events: none;
}
.op-mascot-dock-wrap[data-minis="0"] .ag-v2-mini-pile {
  display: none !important;
}
.op-mascot-dock-wrap .ag-v2-mini-pile {
  position: absolute;
  left: 16px;
  bottom: 2px;
  height: 32px;
  display: flex;
  align-items: flex-end;
  pointer-events: none;
  z-index: 20;
}
.op-mascot-dock-wrap .ag-v2-mini-crab-canvas {
  position: absolute;
  inset: auto auto 0 0;
  width: 40px;
  height: 32px;
  image-rendering: pixelated;
  pointer-events: auto;
  transition: transform 0.1s linear;
}
.op-mascot-dock-wrap .ag-v2-mini-crab-canvas[data-direct="1"] {
  transition: none !important;
  will-change: transform;
}
.op-mascot-dock-wrap .ag-v2-chroma-fx {
  position: absolute;
  left: 0; bottom: 0;
  pointer-events: none;
  z-index: 42;
  image-rendering: pixelated;
}
.op-mascot-dock-wrap .ag-v2-habitat-prop {
  bottom: 3px !important;
}
.op-mascot-dock-wrap .ag-cs-dual-stage[data-ag-mascot-peek="1"] {
  z-index: 4 !important;
  pointer-events: none !important;
  clip-path: inset(-48px -24px 6px -24px);
}
.op-mascot-dock-wrap .ag-cs-dual-stage[data-ag-mascot-peek="1"] .ag-v2-mascot-actor,
.op-mascot-dock-wrap .ag-cs-dual-stage[data-ag-mascot-peek="1"] .ag-v2-mini-crab-canvas {
  pointer-events: none !important;
  cursor: default !important;
}
.op-mascot-dock-wrap .ag-cs-dual-stage[data-ag-mascot-peek="1"] .ag-v2-mascot-actor::after {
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
  width: 15px;
  height: 15px;
  flex: none;
  color: var(--op-glyph-color, #669DF6);
}
.op-model-glyph[data-brand="gemini"] { --op-glyph-color: #60A5FA; }
.op-model-glyph[data-brand="claude"] { --op-glyph-color: #E08256; }
.op-model-glyph[data-brand="openai"] { --op-glyph-color: #34D399; }
.op-model-glyph[data-brand="deepseek"] { --op-glyph-color: #4D6BFE; }
body:not([data-ds-dark-theme]) .op-model-glyph[data-brand="gemini"] { --op-glyph-color: #2563EB; }
body:not([data-ds-dark-theme]) .op-model-glyph[data-brand="claude"] { --op-glyph-color: #C25934; }
body:not([data-ds-dark-theme]) .op-model-glyph[data-brand="openai"] { --op-glyph-color: #059669; }
body:not([data-ds-dark-theme]) .op-model-glyph[data-brand="deepseek"] { --op-glyph-color: #1D4ED8; }
.op-model-glyph[data-tier="high"] { filter: drop-shadow(0 0 4px color-mix(in srgb, var(--op-glyph-color) 65%, transparent)); }
.op-model-glyph[data-tier="xhigh"] { filter: drop-shadow(0 0 5px rgba(167, 139, 250, 0.65)); }
.op-model-badge {
  font-size: 10px;
  line-height: 14px;
  padding: 0 5px;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  flex: none;
}

/* ─── Telemetry HUD Pills (Exact 22px DSH Dock Fit) & Rich Two-Column Physical Water Vial Popover ─── */
.op-tel-anchor {
  position: relative;
  display: inline-flex;
  min-width: 0;
  font-size: calc(var(--dsh-content-font-size-secondary, 13px) - 1px);
  line-height: calc(20px + var(--dsh-content-font-delta-secondary, 0px));
}
.op-tel-pill {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 1px 9px;
  border-radius: var(--dsw-radius-sm, 6px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: color-mix(in oklab, var(--dsw-alias-bg-layer-1) 74%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-family: inherit;
  font-size: inherit;
  line-height: inherit;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 0.14s ease, border-color 0.14s ease, color 0.14s ease;
}
.op-tel-pill:hover,
.op-tel-pill[aria-expanded="true"] {
  background: var(--dsw-alias-interactive-bg-hover);
  border-color: color-mix(in oklab, var(--op-primary, #2563EB) 45%, var(--dsw-alias-border-l2));
  color: var(--dsw-alias-label-primary);
}
.op-tel-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary, #10B981);
}
.op-tel-dot.running {
  background: var(--op-primary, #3B82F6);
  box-shadow: 0 0 8px var(--op-primary, #3B82F6);
  animation: op-caret-blink 0.85s ease-in-out infinite;
}
.op-mini-vial {
  position: relative;
  display: inline-flex;
  align-items: flex-end;
  width: 10px;
  height: 15px;
  padding: 1.5px;
  box-sizing: border-box;
  border-radius: 5px;
  border: 1px solid color-mix(in oklab, var(--op-primary, #3B82F6) 55%, var(--dsw-alias-border-l3));
  background: rgba(10, 16, 30, 0.32);
  overflow: hidden;
  flex: none;
}
body:not([data-ds-dark-theme]) .op-mini-vial {
  background: rgba(37, 99, 235, 0.08);
}
.op-mini-vial-fill {
  width: 100%;
  min-height: 2px;
  border-radius: 3px;
  background: linear-gradient(180deg, #7DD3FC 0%, #3B82F6 55%, #1D4ED8 100%);
  transition: height 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.op-mini-vial-fill.warn { background: linear-gradient(180deg, #FDE68A, #F59E0B); }
.op-mini-vial-fill.crit { background: linear-gradient(180deg, #FCA5A5, #EF4444); }
.op-mini-vial-glare {
  position: absolute;
  top: 2px; left: 1.5px;
  width: 1.5px; height: 9px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.45);
  pointer-events: none;
}

.op-popover {
  position: fixed;
  z-index: 9996;
  border-radius: 14px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  background-color: var(--op-menu-bg, var(--dsw-alias-bg-layer-1));
  backdrop-filter: blur(22px) saturate(155%);
  -webkit-backdrop-filter: blur(22px) saturate(155%);
  box-shadow: var(--op-pop-shadow, 0 18px 44px rgba(0, 0, 0, 0.32)), inset 0 1px 0 var(--op-specular, rgba(255,255,255,0.12));
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  line-height: 18px;
  overflow: hidden;
}
.op-popover-pad { padding: 12px 14px; }
.op-pop-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
  margin-bottom: 8px;
  padding-bottom: 8px;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.op-pop-dl {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 5px 12px;
  margin: 0;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
}
.op-pop-dl dt { color: var(--dsw-alias-label-secondary); }
.op-pop-dl dd { margin: 0; font-weight: 500; text-align: right; }

.op-vial-shell {
  display: grid;
  grid-template-columns: 118px 1fr;
}
.op-vial-left {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  padding: 12px 10px 10px;
  border-right: 0.5px solid var(--dsw-alias-border-l1);
  background: color-mix(in oklab, var(--dsw-alias-bg-base) 48%, transparent);
}
.op-vial-left-top {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  width: 100%;
  font-variant-numeric: tabular-nums;
}
.op-vial-max { font-size: 11px; font-weight: 600; color: var(--dsw-alias-label-tertiary); }
.op-vial-pct { font-size: 12px; font-weight: 700; color: var(--dsw-alias-label-primary); }
.op-vial-status {
  width: 100%;
  padding-top: 7px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
  text-align: center;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.1em;
  color: var(--dsw-alias-label-tertiary);
}
.op-vial-status[data-streaming="true"] { color: var(--op-primary, #2563EB); }
.op-vial-right { display: flex; flex-direction: column; gap: 9px; padding: 12px 14px; min-width: 0; }
.op-vial-model-card {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 8px 10px;
  border-radius: 9px;
  border: 0.5px solid var(--dsw-alias-border-l1);
  background: color-mix(in oklab, var(--dsw-alias-bg-layer-1) 66%, transparent);
}
.op-vial-model-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; }
.op-vial-model-name { font-size: 12px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.op-vial-badge-live {
  flex: none;
  padding: 1px 6px;
  border-radius: 5px;
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--dsw-alias-state-success-primary);
  background: color-mix(in oklab, var(--dsw-alias-state-success-primary) 14%, transparent);
  border: 0.5px solid color-mix(in oklab, var(--dsw-alias-state-success-primary) 34%, transparent);
}
.op-vial-model-metrics {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-secondary);
}
.op-vial-spec-head { display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 11px; }
.op-vial-spec-title { color: var(--dsw-alias-label-secondary); font-weight: 500; }
.op-vial-spec-nums { font-variant-numeric: tabular-nums; font-weight: 600; }
.op-vial-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 4px 7px;
  border-radius: 7px;
  font-size: 11.5px;
  transition: background-color 0.12s ease;
  cursor: default;
}
.op-vial-row:hover { background: var(--dsw-alias-interactive-bg-hover); }
.op-vial-swatch { width: 7px; height: 7px; border-radius: 3px; flex: none; }
.op-vial-cache-box { display: flex; flex-direction: column; gap: 5px; padding-top: 8px; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.op-vial-cache-bar { width: 100%; height: 4px; border-radius: 999px; background: var(--dsw-alias-bg-layer-3); overflow: hidden; }
.op-vial-cache-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #3B82F6, #8B5CF6); }
.op-vial-cache-meta { display: flex; align-items: center; justify-content: space-between; font-size: 11px; font-variant-numeric: tabular-nums; color: var(--dsw-alias-label-secondary); }
.op-vial-hint { font-size: 10.5px; color: var(--dsw-alias-label-tertiary); }

/* ─── Inline Starfield Effort Slider (Optional Mode) ─── */
.op-effort-wrap {
  display: inline-flex;
  align-items: center;
  flex: none;
  white-space: nowrap;
  gap: 5px;
  height: 26px;
  padding: 0 4px;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l2);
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
.op-effort-step[data-active="true"] { color: #FFFFFF; }
.op-effort-step[data-active="true"][data-tier="0"] { background: linear-gradient(135deg, #64748B, #475569); }
.op-effort-step[data-active="true"][data-tier="1"] { background: linear-gradient(135deg, #38BDF8, #2563EB); box-shadow: 0 0 10px rgba(56, 189, 248, 0.45); }
.op-effort-step[data-active="true"][data-tier="2"] { background: linear-gradient(135deg, #60A5FA, #6366F1); box-shadow: 0 0 12px rgba(99, 102, 241, 0.48); }
.op-effort-step[data-active="true"][data-tier="3"] { background: linear-gradient(135deg, #818CF8, #9333EA, #EC4899); box-shadow: 0 0 14px rgba(147, 51, 234, 0.55); }

/* ─── 2D Periodic Table Model Picker Trigger & Modal ─── */
.op-periodic-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  border: 0.5px solid var(--dsw-alias-border-l2);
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
  background: rgba(6, 8, 14, 0.48);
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
  background-color: var(--op-menu-bg, var(--dsw-alias-bg-layer-1));
  backdrop-filter: blur(24px) saturate(160%);
  -webkit-backdrop-filter: blur(24px) saturate(160%);
  box-shadow: var(--op-pop-shadow, 0 28px 72px rgba(0, 0, 0, 0.42)), inset 0 1px 0 var(--op-specular);
  color: var(--dsw-alias-label-primary);
  overflow: hidden;
  animation: op-glass-dialog-pop 0.18s cubic-bezier(.16,1,.3,1);
}
.op-modal-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 20px 12px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.op-modal-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; padding: 10px 20px; border-bottom: 0.5px solid var(--dsw-alias-border-l1); }
.op-modal-search { flex: 1 1 200px; height: 32px; padding: 0 12px; border-radius: 9px; border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); font-size: 12.5px; outline: none; }
.op-modal-search:focus { border-color: var(--op-primary, #2563EB); }
.op-camp-tab { height: 28px; padding: 0 10px; border-radius: 999px; border: 1px solid var(--dsw-alias-border-l1); background: transparent; color: var(--dsw-alias-label-secondary); font-size: 11.5px; font-weight: 500; cursor: pointer; }
.op-camp-tab[data-active="true"] { background: var(--op-primary, #2563EB); border-color: transparent; color: #FFFFFF; }
.op-periodic-grid { padding: 16px 20px 20px; overflow-y: auto; display: grid; grid-template-columns: repeat(auto-fill, minmax(156px, 1fr)); gap: 10px; }
.op-elem-tile { position: relative; display: flex; flex-direction: column; gap: 4px; padding: 10px 11px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-l1); background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 66%, transparent); text-align: left; cursor: pointer; transition: transform 0.14s cubic-bezier(.16,1,.3,1), border-color 0.14s ease, box-shadow 0.16s ease; }
.op-elem-tile:hover { transform: translateY(-2px); border-color: color-mix(in srgb, var(--tile-accent, var(--op-primary)) 55%, var(--dsw-alias-border-l2)); }
.op-elem-tile[data-selected="true"] { border-color: var(--tile-accent, var(--op-primary)); background: color-mix(in srgb, var(--tile-accent, var(--op-primary)) 12%, var(--dsw-alias-bg-layer-1)); }
.op-elem-top { display: flex; align-items: baseline; justify-content: space-between; gap: 6px; }
.op-elem-sym { font-size: 18px; font-weight: 700; letter-spacing: -0.02em; color: var(--tile-accent, var(--op-primary)); }
.op-elem-num { font-size: 10px; color: var(--dsw-alias-label-tertiary); font-variant-numeric: tabular-nums; }
.op-elem-name { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.op-elem-prov { font-size: 10.5px; color: var(--dsw-alias-label-tertiary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.op-elem-efforts { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 4px; }
.op-elem-eff-pill { font-size: 9.5px; padding: 1px 5px; border-radius: 6px; border: 1px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-secondary); cursor: pointer; }
.op-elem-eff-pill[data-active="true"] { background: var(--tile-accent, var(--op-primary)); border-color: transparent; color: #FFFFFF; }

/* ─── Settings Panel UI ─── */
.op-settings { display: flex; flex-direction: column; gap: 14px; max-width: 780px; padding-bottom: 28px; color: var(--dsw-alias-label-primary); }
.op-s-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.op-s-title { margin: 0; font-size: 18px; font-weight: 700; letter-spacing: -0.01em; }
.op-s-sub { margin: 4px 0 0; font-size: 12px; color: var(--dsw-alias-label-secondary); line-height: 1.5; }
.op-s-actions { display: flex; align-items: center; gap: 8px; flex: none; }
.op-s-pill { font-size: 11px; padding: 3px 9px; border-radius: 999px; border: 0.5px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-secondary); }
.op-s-pill[data-state="saved"] { color: var(--dsw-alias-state-success-primary); }
.op-s-pill[data-state="error"] { color: var(--dsw-alias-state-error-primary); }
.op-s-btn { height: 28px; padding: 0 11px; border-radius: 8px; border: 0.5px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); font-family: inherit; font-size: 12px; font-weight: 500; cursor: pointer; }
.op-s-btn:hover { border-color: var(--op-primary, #2563EB); }
.op-s-btn-primary { background: var(--op-primary, #2563EB); border-color: transparent; color: #FFFFFF; }
.op-preview-card { position: relative; border-radius: 14px; padding: 15px 17px; border: 0.5px solid var(--dsw-alias-border-l2); box-shadow: var(--op-card-shadow); overflow: hidden; }
.op-preview-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 8px; font-size: 11px; color: var(--dsw-alias-label-tertiary); }
.op-preview-chips { display: flex; gap: 6px; flex-wrap: wrap; }
.op-preview-chip { font-size: 10.5px; padding: 2px 8px; border-radius: 999px; background: color-mix(in srgb, var(--op-primary, #2563EB) 14%, transparent); color: var(--op-primary, #2563EB); font-weight: 500; }
.op-preset-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(145px, 1fr)); gap: 9px; }
.op-preset-card { display: flex; flex-direction: column; gap: 5px; padding: 10px 12px; border-radius: 11px; border: 0.5px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); text-align: left; cursor: pointer; transition: border-color 0.14s ease, transform 0.12s ease, box-shadow 0.15s ease; }
.op-preset-card:hover { border-color: color-mix(in srgb, var(--op-primary, #2563EB) 52%, var(--dsw-alias-border-l2)); transform: translateY(-1px); }
.op-preset-card[data-active="true"] { border-color: var(--op-primary, #2563EB); box-shadow: 0 0 0 1px color-mix(in srgb, var(--op-primary, #2563EB) 35%, transparent); }
.op-preset-swatch { width: 100%; height: 5px; border-radius: 999px; }
.op-preset-name { font-size: 12px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.op-preset-desc { font-size: 11px; color: var(--dsw-alias-label-secondary); line-height: 1.4; }
.op-section { border-radius: 14px; border: 0.5px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-settings-card-fill, var(--dsw-alias-bg-layer-1)); padding: 14px 16px; display: flex; flex-direction: column; gap: 8px; }
.op-section.dimmed { opacity: 0.52; pointer-events: none; }
.op-section-title { margin: 0; font-size: 13.5px; font-weight: 600; }
.op-section-desc { margin: -4px 0 4px; font-size: 11.5px; color: var(--dsw-alias-label-secondary); line-height: 1.45; }
.op-row { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px 18px; padding: 8px 0; border-top: 0.5px solid var(--dsw-alias-border-l1); }
.op-row:first-of-type { border-top: 0; padding-top: 2px; }
.op-row-copy { flex: 1 1 220px; min-width: 0; }
.op-row-label { font-size: 12.5px; font-weight: 500; }
.op-row-desc { font-size: 11.5px; color: var(--dsw-alias-label-secondary); margin-top: 2px; line-height: 1.42; }
.op-switch { position: relative; width: 38px; height: 22px; border-radius: 999px; border: 0.5px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); cursor: pointer; flex: none; padding: 0; transition: background-color 0.16s ease, border-color 0.16s ease; }
.op-switch[aria-checked="true"] { background: var(--op-primary, #2563EB); border-color: transparent; }
.op-switch-thumb { position: absolute; top: 2px; left: 2px; width: 16px; height: 16px; border-radius: 999px; background: #FFFFFF; box-shadow: 0 1px 3px rgba(0,0,0,0.28); transition: transform 0.16s cubic-bezier(.34,1.4,.64,1); }
.op-switch[aria-checked="true"] .op-switch-thumb { transform: translateX(16px); }
.op-segments { display: inline-flex; flex-wrap: wrap; gap: 3px; padding: 3px; border-radius: 9px; background: var(--dsw-alias-bg-layer-2); border: 0.5px solid var(--dsw-alias-border-l1); }
.op-segment { height: 24px; padding: 0 9px; border-radius: 6px; border: 0; background: transparent; color: var(--dsw-alias-label-secondary); font-family: inherit; font-size: 11.5px; font-weight: 500; cursor: pointer; transition: background-color 0.14s ease, color 0.14s ease; }
.op-segment[aria-checked="true"] { background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-primary); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12); }
.op-slider-wrap { display: flex; align-items: center; gap: 10px; min-width: 170px; flex: 0 1 230px; }
.op-range { flex: 1; min-width: 96px; accent-color: var(--op-primary, #2563EB); cursor: pointer; }
.op-val-badge { min-width: 42px; text-align: right; font-variant-numeric: tabular-nums; font-size: 11.5px; font-weight: 500; color: var(--dsw-alias-label-secondary); }
.op-textarea { width: 100%; min-height: 88px; padding: 10px 12px; box-sizing: border-box; border-radius: 10px; border: 0.5px solid var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); font-family: var(--ds-font-family-code, monospace); font-size: 12px; line-height: 1.5; resize: vertical; }
.op-credits { font-size: 11px; color: var(--dsw-alias-label-tertiary); text-align: center; padding: 4px 8px; }
`;
