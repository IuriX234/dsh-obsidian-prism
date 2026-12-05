// Shared client config defaults, curated scene presets, and strict normalization.

const PLUGIN_ID = 'dsh-obsidian-prism';
const BOOT_GLOBAL = '__DSH_OBSIDIAN_PRISM_BOOT__';
const LOCALE_NS = 'dsh-obsidian-prism';

const ENUMS = Object.freeze({
  palette: ['obsidian', 'warm', 'codexDusk', 'tokyoNight', 'catppuccinMocha', 'host'],
  lightPreset: ['crystal', 'alabaster'],
  darkAuraStyle: ['prism', 'neon'],
  accentTone: ['follow', 'cobalt', 'iris', 'amber', 'mono'],
  cornerStyle: ['sharp', 'balanced', 'soft'],
  wallpaperCompat: ['auto', 'on', 'off'],
  motionLevel: ['off', 'subtle', 'standard', 'ultra'],
  performanceMode: ['balanced', 'performance', 'quality'],
  targetFps: ['60', '120', '180', 'native'],
  ambientIntensity: ['0', '35', '70', '100'],
  convAura: ['off', 'subtle', 'balanced'],
  rainbowMode: ['off', 'headings', 'static', 'flow'],
  rainbowVibrancy: ['pastel', 'balanced', 'vivid'],
  effortSliderMode: ['menu', 'inline', 'off'],
  petStage: ['aboveComposer', 'off'],
  chatFont: ['default', 'system-sans', 'inter', 'harmony', 'noto-sans'],
  codeFont: ['default', 'jetbrains', 'cascadia', 'sfmono'],
});

const RANGES = Object.freeze({
  glassBlur: [4, 40, 1],
  glassOpacity: [40, 96, 2],
  rainbowStrength: [20, 100, 5],
});

const DEFAULTS = Object.freeze({
  enabled: true,
  palette: 'obsidian',
  lightPreset: 'crystal',
  darkAuraStyle: 'prism',
  accentTone: 'follow',
  cornerStyle: 'balanced',
  wallpaperCompat: 'auto',

  motionLevel: 'ultra',
  performanceMode: 'balanced',
  targetFps: '120',
  ignoreReducedMotion: false,
  ambientIntensity: '100',

  frostedGlass: true,
  glassBlur: 20,
  glassOpacity: 82,

  homeAurora: true,
  homeRipple: true,
  convAura: 'subtle',
  crystalPrismBar: true,
  composerRestyle: true,
  composerRim: true,
  spectralLiftoff: true,
  velvetStream: true,
  streamCursor: true,
  smoothCaret: true,
  sidebarRestyle: true,
  sidebarCompact: false,
  codeGlow: true,
  codeFold: true,

  rainbowMode: 'off',
  rainbowVibrancy: 'balanced',
  rainbowStrength: 55,
  textGlow: false,

  telemetryVial: true,
  effortSliderMode: 'menu',
  periodicPicker: true,
  modelGlyphs: true,

  petStage: 'aboveComposer',
  petClaude: true,
  petGemini: true,
  petCodex: true,
  petDeepSeek: true,
  petMiniPile: false,

  chatFont: 'default',
  codeFont: 'default',
  codeLigatures: false,
  userCss: '',
});

const PRESETS = Object.freeze({
  daylightCrystal: Object.freeze({
    enabled: true,
    palette: 'obsidian',
    lightPreset: 'crystal',
    darkAuraStyle: 'prism',
    accentTone: 'follow',
    cornerStyle: 'balanced',
    motionLevel: 'ultra',
    performanceMode: 'balanced',
    ambientIntensity: '100',
    frostedGlass: true,
    glassBlur: 20,
    glassOpacity: 82,
    homeAurora: true,
    homeRipple: true,
    convAura: 'subtle',
    crystalPrismBar: true,
    composerRestyle: true,
    composerRim: true,
    spectralLiftoff: true,
    velvetStream: true,
    streamCursor: true,
    smoothCaret: true,
    sidebarRestyle: true,
    codeGlow: true,
    codeFold: true,
    rainbowMode: 'off',
    textGlow: false,
    telemetryVial: true,
    effortSliderMode: 'menu',
    periodicPicker: true,
    modelGlyphs: true,
    petStage: 'aboveComposer',
    petClaude: true,
    petGemini: true,
    petCodex: true,
    petDeepSeek: true,
    petMiniPile: false,
  }),
  codexSilk: Object.freeze({
    enabled: true,
    palette: 'codexDusk',
    lightPreset: 'crystal',
    darkAuraStyle: 'prism',
    accentTone: 'follow',
    cornerStyle: 'balanced',
    motionLevel: 'ultra',
    performanceMode: 'balanced',
    ambientIntensity: '100',
    frostedGlass: true,
    glassBlur: 22,
    glassOpacity: 80,
    homeAurora: true,
    homeRipple: true,
    convAura: 'balanced',
    crystalPrismBar: true,
    composerRestyle: true,
    composerRim: true,
    spectralLiftoff: true,
    velvetStream: true,
    streamCursor: true,
    smoothCaret: true,
    sidebarRestyle: true,
    codeGlow: true,
    codeFold: true,
    rainbowMode: 'headings',
    rainbowVibrancy: 'balanced',
    rainbowStrength: 60,
    textGlow: true,
    telemetryVial: true,
    effortSliderMode: 'menu',
    periodicPicker: true,
    modelGlyphs: true,
    petStage: 'aboveComposer',
    petClaude: true,
    petGemini: true,
    petCodex: true,
    petDeepSeek: true,
    petMiniPile: false,
  }),
  obsidianNeon: Object.freeze({
    enabled: true,
    palette: 'obsidian',
    lightPreset: 'crystal',
    darkAuraStyle: 'neon',
    accentTone: 'iris',
    cornerStyle: 'balanced',
    motionLevel: 'ultra',
    performanceMode: 'quality',
    ambientIntensity: '100',
    frostedGlass: true,
    glassBlur: 24,
    glassOpacity: 78,
    homeAurora: true,
    homeRipple: true,
    convAura: 'balanced',
    crystalPrismBar: true,
    composerRestyle: true,
    composerRim: true,
    spectralLiftoff: true,
    velvetStream: true,
    streamCursor: true,
    smoothCaret: true,
    sidebarRestyle: true,
    codeGlow: true,
    codeFold: true,
    rainbowMode: 'flow',
    rainbowVibrancy: 'balanced',
    rainbowStrength: 55,
    textGlow: true,
    telemetryVial: true,
    effortSliderMode: 'menu',
    periodicPicker: true,
    modelGlyphs: true,
    petStage: 'aboveComposer',
    petClaude: true,
    petGemini: true,
    petCodex: true,
    petDeepSeek: true,
    petMiniPile: true,
  }),
  warmAlabaster: Object.freeze({
    enabled: true,
    palette: 'warm',
    lightPreset: 'alabaster',
    darkAuraStyle: 'prism',
    accentTone: 'follow',
    cornerStyle: 'soft',
    motionLevel: 'standard',
    performanceMode: 'balanced',
    ambientIntensity: '70',
    frostedGlass: true,
    glassBlur: 18,
    glassOpacity: 86,
    homeAurora: true,
    homeRipple: true,
    convAura: 'subtle',
    crystalPrismBar: true,
    composerRestyle: true,
    composerRim: true,
    spectralLiftoff: true,
    velvetStream: true,
    streamCursor: true,
    smoothCaret: true,
    sidebarRestyle: true,
    codeGlow: false,
    codeFold: true,
    rainbowMode: 'off',
    textGlow: false,
    telemetryVial: true,
    effortSliderMode: 'menu',
    periodicPicker: true,
    modelGlyphs: true,
    petStage: 'aboveComposer',
    petClaude: true,
    petGemini: true,
    petCodex: false,
    petDeepSeek: false,
    petMiniPile: false,
  }),
  performanceEco: Object.freeze({
    enabled: true,
    palette: 'obsidian',
    lightPreset: 'crystal',
    darkAuraStyle: 'prism',
    accentTone: 'follow',
    cornerStyle: 'balanced',
    motionLevel: 'subtle',
    performanceMode: 'performance',
    targetFps: '60',
    ambientIntensity: '35',
    frostedGlass: true,
    glassBlur: 12,
    glassOpacity: 90,
    homeAurora: false,
    homeRipple: false,
    convAura: 'off',
    crystalPrismBar: false,
    composerRestyle: true,
    composerRim: false,
    spectralLiftoff: false,
    velvetStream: false,
    streamCursor: true,
    smoothCaret: false,
    sidebarRestyle: true,
    codeGlow: false,
    codeFold: true,
    rainbowMode: 'off',
    textGlow: false,
    telemetryVial: true,
    effortSliderMode: 'menu',
    periodicPicker: true,
    modelGlyphs: true,
    petStage: 'off',
  }),
});

function normalizeSettings(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  const out = {};
  for (const [key, fallback] of Object.entries(DEFAULTS)) {
    const val = s[key];
    if (key === 'userCss') {
      out[key] = typeof val === 'string' ? val.slice(0, 64 * 1024) : '';
    } else if (typeof fallback === 'boolean') {
      out[key] = val !== undefined ? Boolean(val) : fallback;
    } else if (RANGES[key]) {
      const [min, max, step] = RANGES[key];
      const n = Number(val);
      if (Number.isFinite(n)) {
        const clamped = Math.min(max, Math.max(min, n));
        out[key] = Math.min(max, Math.max(min, min + Math.round((clamped - min) / step) * step));
      } else {
        out[key] = fallback;
      }
    } else if (ENUMS[key]) {
      const str = val !== undefined && val !== null ? String(val) : '';
      out[key] = ENUMS[key].includes(str) ? str : fallback;
    } else {
      out[key] = val !== undefined ? val : fallback;
    }
  }
  return out;
}

function sameSettings(a, b) {
  if (a === b) return true;
  if (!a || !b) return false;
  for (const key of Object.keys(DEFAULTS)) {
    if (a[key] !== b[key]) return false;
  }
  return true;
}

function matchesPreset(settings, preset) {
  for (const [k, v] of Object.entries(preset)) {
    if (settings[k] !== v) return false;
  }
  return true;
}
