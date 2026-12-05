import Schema from '@deepseek-ai/schemastery';

export const name = 'dsh-obsidian-prism';

const BOOT_GLOBAL = '__DSH_OBSIDIAN_PRISM_BOOT__';

export const Config = Schema.object({
  enabled: Schema.boolean().default(true).volatile(),
  palette: Schema.union(['obsidian', 'warm', 'codexDusk', 'tokyoNight', 'catppuccinMocha', 'host']).default('obsidian').volatile(),
  lightPreset: Schema.union(['crystal', 'alabaster']).default('crystal').volatile(),
  darkAuraStyle: Schema.union(['prism', 'neon']).default('prism').volatile(),
  accentTone: Schema.union(['follow', 'cobalt', 'iris', 'amber', 'mono']).default('follow').volatile(),
  cornerStyle: Schema.union(['sharp', 'balanced', 'soft']).default('balanced').volatile(),
  wallpaperCompat: Schema.union(['auto', 'on', 'off']).default('auto').volatile(),

  motionLevel: Schema.union(['off', 'subtle', 'standard', 'ultra']).default('ultra').volatile(),
  performanceMode: Schema.union(['balanced', 'performance', 'quality']).default('balanced').volatile(),
  targetFps: Schema.union(['60', '120', '180', 'native']).default('120').volatile(),
  ignoreReducedMotion: Schema.boolean().default(false).volatile(),
  ambientIntensity: Schema.union(['0', '35', '70', '100']).default('100').volatile(),

  frostedGlass: Schema.boolean().default(true).volatile(),
  glassBlur: Schema.number().min(4).max(40).step(1).default(20).volatile(),
  glassOpacity: Schema.number().min(40).max(96).step(2).default(82).volatile(),

  homeAurora: Schema.boolean().default(true).volatile(),
  homeRipple: Schema.boolean().default(true).volatile(),
  convAura: Schema.union(['off', 'subtle', 'balanced']).default('subtle').volatile(),
  crystalPrismBar: Schema.boolean().default(true).volatile(),
  composerRestyle: Schema.boolean().default(true).volatile(),
  composerRim: Schema.boolean().default(true).volatile(),
  spectralLiftoff: Schema.boolean().default(true).volatile(),
  velvetStream: Schema.boolean().default(true).volatile(),
  streamCursor: Schema.boolean().default(true).volatile(),
  smoothCaret: Schema.boolean().default(true).volatile(),
  sidebarRestyle: Schema.boolean().default(true).volatile(),
  sidebarCompact: Schema.boolean().default(false).volatile(),
  codeGlow: Schema.boolean().default(true).volatile(),
  codeFold: Schema.boolean().default(true).volatile(),

  rainbowMode: Schema.union(['off', 'headings', 'static', 'flow']).default('off').volatile(),
  rainbowVibrancy: Schema.union(['pastel', 'balanced', 'vivid']).default('balanced').volatile(),
  rainbowStrength: Schema.number().min(20).max(100).step(5).default(55).volatile(),
  textGlow: Schema.boolean().default(false).volatile(),

  telemetryVial: Schema.boolean().default(true).volatile(),
  effortSliderMode: Schema.union(['menu', 'inline', 'off']).default('menu').volatile(),
  periodicPicker: Schema.boolean().default(true).volatile(),
  modelGlyphs: Schema.boolean().default(true).volatile(),

  petStage: Schema.union(['aboveComposer', 'off']).default('aboveComposer').volatile(),
  petClaude: Schema.boolean().default(true).volatile(),
  petGemini: Schema.boolean().default(true).volatile(),
  petCodex: Schema.boolean().default(true).volatile(),
  petDeepSeek: Schema.boolean().default(true).volatile(),
  petMiniPile: Schema.boolean().default(false).volatile(),

  chatFont: Schema.union(['default', 'system-sans', 'inter', 'harmony', 'noto-sans']).default('default').volatile(),
  codeFont: Schema.union(['default', 'jetbrains', 'cascadia', 'sfmono']).default('default').volatile(),
  codeLigatures: Schema.boolean().default(false).volatile(),
  userCss: Schema.string().default('').volatile(),
});

const ENUMS = {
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
};

const RANGES = {
  glassBlur: [4, 40, 1],
  glassOpacity: [40, 96, 2],
  rainbowStrength: [20, 100, 5],
};

const DEFAULTS = {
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
};

const DARK_BOOT_BG = {
  obsidian: '#0B0B0E',
  warm: '#141413',
  codexDusk: '#0E121B',
  tokyoNight: '#141621',
  catppuccinMocha: '#181825',
};

function readField(raw, key) {
  if (!raw || typeof raw !== 'object') return undefined;
  const val = raw[key];
  return val && typeof val === 'object' && typeof val.get === 'function' ? val.get() : val;
}

export function sanitizeConfig(raw) {
  const out = {};
  for (const [key, fallback] of Object.entries(DEFAULTS)) {
    const val = readField(raw, key);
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

function serializeBootLiteral(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function resolveBootColors(snap) {
  const dark = DARK_BOOT_BG[snap.palette] || '#0B0B0E';
  const light = snap.palette === 'warm' || snap.lightPreset === 'alabaster' ? '#F6F4EE' : '#F4F7FB';
  return { dark, light };
}

export function apply(ctx, config) {
  ctx.inject(['settings'], (child) => {
    child.effect(() => child.settings.configure({ auto: false }, ctx.fiber));
  });

  ctx.on('webserver/index-inject', (table) => {
    const snap = sanitizeConfig(config);
    table.push({
      kind: 'script',
      placement: 'head',
      text: `globalThis[${JSON.stringify(BOOT_GLOBAL)}]=${serializeBootLiteral(snap)};`,
    });
    if (snap.enabled && snap.palette !== 'host') {
      const { dark, light } = resolveBootColors(snap);
      table.push({
        kind: 'script',
        placement: 'body',
        text: `(()=>{try{const b=document.body;if(!b)return;const d=b.hasAttribute('data-ds-dark-theme');const r=document.documentElement;r.setAttribute('data-ag-cs-style','1');r.setAttribute('data-ag-cs-theme',d?'dark':'light');r.setAttribute('data-ag-cs-palette',${JSON.stringify(snap.palette)});r.setAttribute('data-ag-cs-light-preset',${JSON.stringify(snap.lightPreset)});const s=document.createElement('style');s.id='dsh-obsidian-prism-boot';s.textContent=d?'body[data-ds-dark-theme]:not([data-op-wallpaper="1"]){background-color:${dark}}':'body:not([data-ds-dark-theme]):not([data-op-wallpaper="1"]){background-color:${light}}';document.head.appendChild(s);}catch{}})();`,
      });
    }
  });
}
