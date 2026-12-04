import Schema from '@deepseek-ai/schemastery';

export const name = 'dsh-obsidian-prism';

const BOOT_GLOBAL = '__DSH_OBSIDIAN_PRISM_BOOT__';

export const Config = Schema.object({
  enabled: Schema.boolean().default(true).volatile(),
  palette: Schema.union(['obsidian', 'warm', 'host']).default('obsidian').volatile(),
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

  homeAurora: Schema.boolean().default(true).volatile(),
  homeRipple: Schema.boolean().default(true).volatile(),
  convAura: Schema.union(['off', 'subtle', 'balanced']).default('subtle').volatile(),
  crystalPrismBar: Schema.boolean().default(true).volatile(),
  composerRestyle: Schema.boolean().default(true).volatile(),
  composerRim: Schema.boolean().default(true).volatile(),
  spectralLiftoff: Schema.boolean().default(true).volatile(),
  smoothCaret: Schema.boolean().default(true).volatile(),
  sidebarRestyle: Schema.boolean().default(true).volatile(),
  sidebarCompact: Schema.boolean().default(false).volatile(),
  codeFold: Schema.boolean().default(true).volatile(),
  rainbowMode: Schema.union(['off', 'headings', 'static', 'flow']).default('off').volatile(),

  telemetryVial: Schema.boolean().default(true).volatile(),
  effortSlider: Schema.boolean().default(true).volatile(),
  periodicPicker: Schema.boolean().default(true).volatile(),
  modelGlyphs: Schema.boolean().default(true).volatile(),
  mascot: Schema.union(['quad', 'quad-minis', 'crab', 'minis', 'off']).default('quad').volatile(),

  chatFont: Schema.union(['default', 'system-sans', 'inter', 'harmony', 'noto-sans']).default('default').volatile(),
  codeFont: Schema.union(['default', 'jetbrains', 'cascadia', 'sfmono']).default('default').volatile(),
  codeLigatures: Schema.boolean().default(false).volatile(),
  userCss: Schema.string().default('').volatile(),
});

const ENUMS = {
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
  const dark = snap.palette === 'warm' ? '#141413' : '#0B0B0E';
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
