// Shared client config defaults, presets, and strict normalization.

const PLUGIN_ID = 'dsh-obsidian-prism';
const BOOT_GLOBAL = '__DSH_OBSIDIAN_PRISM_BOOT__';
const LOCALE_NS = 'dsh-obsidian-prism';

const ENUMS = Object.freeze({
  palette: ['obsidian', 'warm', 'host'],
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
  mascot: ['quad', 'quad-minis', 'crab', 'minis', 'off'],
  chatFont: ['default', 'system-sans', 'inter', 'harmony', 'noto-sans'],
  codeFont: ['default', 'jetbrains', 'cascadia', 'sfmono'],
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

  homeAurora: true,
  homeRipple: true,
  convAura: 'subtle',
  crystalPrismBar: true,
  composerRestyle: true,
  composerRim: true,
  spectralLiftoff: true,
  smoothCaret: true,
  sidebarRestyle: true,
  sidebarCompact: false,
  codeFold: true,
  rainbowMode: 'off',

  telemetryVial: true,
  effortSlider: true,
  periodicPicker: true,
  modelGlyphs: true,
  mascot: 'quad',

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
    homeAurora: true,
    homeRipple: true,
    convAura: 'subtle',
    crystalPrismBar: true,
    composerRestyle: true,
    composerRim: true,
    spectralLiftoff: true,
    smoothCaret: true,
    sidebarRestyle: true,
    rainbowMode: 'off',
    telemetryVial: true,
    effortSlider: true,
    periodicPicker: true,
    modelGlyphs: true,
    mascot: 'quad',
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
    homeAurora: true,
    homeRipple: true,
    convAura: 'balanced',
    crystalPrismBar: true,
    composerRestyle: true,
    composerRim: true,
    spectralLiftoff: true,
    smoothCaret: true,
    sidebarRestyle: true,
    rainbowMode: 'headings',
    telemetryVial: true,
    effortSlider: true,
    periodicPicker: true,
    modelGlyphs: true,
    mascot: 'quad-minis',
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
    homeAurora: true,
    homeRipple: true,
    convAura: 'subtle',
    crystalPrismBar: true,
    composerRestyle: true,
    composerRim: true,
    spectralLiftoff: true,
    smoothCaret: true,
    sidebarRestyle: true,
    rainbowMode: 'off',
    telemetryVial: true,
    effortSlider: true,
    periodicPicker: true,
    modelGlyphs: true,
    mascot: 'crab',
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
    homeAurora: false,
    homeRipple: false,
    convAura: 'off',
    crystalPrismBar: false,
    composerRestyle: true,
    composerRim: false,
    spectralLiftoff: false,
    smoothCaret: false,
    sidebarRestyle: true,
    rainbowMode: 'off',
    telemetryVial: true,
    effortSlider: true,
    periodicPicker: true,
    modelGlyphs: true,
    mascot: 'off',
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
