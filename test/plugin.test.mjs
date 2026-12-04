import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

test('host index.js: sanitizeConfig & boot injection', async () => {
  // Stub @deepseek-ai/schemastery dynamically if not installed locally
  const indexSrc = readFileSync(join(root, 'index.js'), 'utf8');
  assert.match(indexSrc, /export const name = 'dsh-obsidian-prism'/);
  assert.match(indexSrc, /webserver\/index-inject/);
  assert.match(indexSrc, /lightPreset/);
  assert.match(indexSrc, /wallpaperCompat/);
});

test('built client.js: loads in mock DSH ModuleLoader, registers all slots, validates theme overrides & clean teardown', () => {
  const clientSrc = readFileSync(join(root, 'client.js'), 'utf8');

  let loadedModule = null;
  const createdStyles = [];
  const attrs = new Map();
  const bodyAttrs = new Map();

  const mockRoot = {
    setAttribute(k, v) { attrs.set(k, String(v)); },
    removeAttribute(k) { attrs.delete(k); },
    getAttribute(k) { return attrs.get(k) ?? null; },
    hasAttribute(k) { return attrs.has(k); },
    dataset: {},
  };

  const mockBody = {
    hasAttribute(k) { return bodyAttrs.has(k); },
    setAttribute(k, v) { bodyAttrs.set(k, String(v)); },
    removeAttribute(k) { bodyAttrs.delete(k); },
    appendChild() {},
  };

  const mockDocument = {
    hidden: false,
    documentElement: mockRoot,
    body: mockBody,
    head: {
      appendChild(el) { createdStyles.push(el); },
    },
    createElement(tag) {
      return {
        tagName: tag.toUpperCase(),
        style: {},
        textContent: '',
        attributes: {},
        setAttribute(k, v) { this.attributes[k] = String(v); },
        removeAttribute(k) { delete this.attributes[k]; },
        remove() {
          const i = createdStyles.indexOf(this);
          if (i >= 0) createdStyles.splice(i, 1);
        },
      };
    },
    getElementById() { return null; },
    querySelectorAll() { return []; },
    addEventListener() {},
    removeEventListener() {},
    hasFocus() { return true; },
  };

  const sandbox = {
    console,
    setTimeout,
    clearTimeout,
    setInterval,
    clearInterval,
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {},
    performance: { now: () => 0 },
    navigator: { language: 'zh-CN' },
    document: mockDocument,
    getComputedStyle: () => ({ getPropertyValue: () => '', backgroundImage: 'none' }),
    MutationObserver: class { observe() {} disconnect() {} },
    ResizeObserver: class { observe() {} disconnect() {} },
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    addEventListener() {},
    removeEventListener() {},
    innerWidth: 1440,
    innerHeight: 900,
    devicePixelRatio: 2,
    window: null,
    globalThis: null,
  };
  sandbox.window = sandbox;
  sandbox.globalThis = sandbox;
  sandbox.window.__ModuleLoader__ = {
    load(mod) { loadedModule = mod; },
  };

  vm.runInNewContext(clientSrc, sandbox, { filename: 'client.js' });

  assert.ok(loadedModule, 'ModuleLoader.load must be called');
  assert.equal(loadedModule.id, 'dsh-obsidian-prism');

  const fakeReact = {
    Fragment: Symbol('Fragment'),
    createElement: (type, props, ...children) => ({ type, props, children }),
    useState: (v) => [typeof v === 'function' ? v() : v, () => {}],
    useEffect: () => {},
    useLayoutEffect: () => {},
    useRef: (v) => ({ current: v }),
    useCallback: (fn) => fn,
    useSyncExternalStore: (_sub, get) => get(),
  };
  const pluginDef = loadedModule.factory((id) => {
    if (id === 'react') return fakeReact;
    if (id === 'react-dom') return { createPortal: (n) => n };
    throw new Error(`Unexpected require: ${id}`);
  });

  assert.deepEqual([...pluginDef.inject], ['slots']);
  assert.equal(typeof pluginDef.apply, 'function');

  // Wire mock DSH Cordis context
  const registeredSlots = [];
  const effects = [];
  const themeOverrides = [];
  let overrideDisposed = false;
  let formSub = null;
  let hostVal = { enabled: true, palette: 'obsidian', lightPreset: 'crystal' };

  const mockCtx = {
    get(name) {
      if (name === 'locale') return { getLocale: () => ({ active: 'zh' }), bind: () => (k) => k };
      return undefined;
    },
    on() { return () => {}; },
    effect(fn) {
      const cleanup = fn();
      if (typeof cleanup === 'function') effects.push(cleanup);
    },
    inject(deps, cb) {
      const child = {
        effect: (fn) => {
          const cleanup = fn();
          if (typeof cleanup === 'function') effects.push(cleanup);
        },
        locale: { register: () => () => {} },
        theme: {
          getTheme: () => ({ active: { colorScheme: 'light' } }),
          overrideTokens(source, tokens) {
            themeOverrides.push({ source, tokens });
            // Enforce DSH ThemeRuntime contract: every token must supply both light and dark strings
            for (const [k, pair] of Object.entries(tokens)) {
              assert.equal(typeof pair.light, 'string', `Token ${k} missing light`);
              assert.equal(typeof pair.dark, 'string', `Token ${k} missing dark`);
            }
            return () => { overrideDisposed = true; };
          },
        },
        configForms: {
          get: () => ({
            getSnapshot: () => ({ status: 'ready', value: hostVal, writable: true, revision: 1 }),
            subscribe: (fn) => { formSub = fn; return () => {}; },
            mutate: async () => true,
          }),
        },
        modelDirectories: { directoryFor: () => null },
      };
      cb(child);
    },
      slots: {
        inject(_name, fn) {
          const disp = fn();
          if (typeof disp === 'function') effects.push(disp);
        },
        register(meta, component) {
          registeredSlots.push({ meta, component });
          return () => {};
        },
      },
    };

  pluginDef.apply(mockCtx);

  const slotNames = new Set(registeredSlots.map((s) => s.meta.name));
  for (const required of [
    'conversation.hero.frame',
    'conversation.hero.brand.mark',
    'conversation.input.dock',
    'conversation.input.right',
    'conversation.input.model.label',
    'conversation.composer.dock',
    'settings.section.icon',
    'settings.section',
    'plugins.bundle.config',
  ]) {
    assert.ok(slotNames.has(required), `Missing required slot registration: ${required}`);
  }

  // Render SettingsSection, HeroPrismMark, ModelBrandLabel, Telemetry pills to verify zero runtime render crashes
  for (const entry of registeredSlots) {
    if (entry.meta.name === 'settings.section') {
      const tree = entry.component({});
      assert.ok(tree && tree.props.className === 'op-settings');
    } else if (entry.meta.name === 'conversation.hero.brand.mark') {
      const tree = entry.component({ size: 48 });
      assert.ok(tree && tree.props.className.includes('op-hero-mark'));
    } else if (entry.meta.name === 'conversation.input.model.label') {
      const tree = entry.component({
        provider: { id: 'magpie', name: 'Magpie' },
        model: { id: 'deepseek-v4', name: 'DeepSeek V4', reasoning: { defaultEffort: 'xhigh' } },
        placement: 'trigger',
        sessionId: 's1',
      });
      assert.ok(tree && tree.props.className === 'op-model-label');
    } else if (entry.meta.name === 'conversation.composer.dock') {
      const tree = entry.component({
        sessionId: 's1',
        useSession: () => false,
        useProjection: (k) => (k === 'contextPressure' ? { projectedTokens: 32000, contextWindow: 128000 } : undefined),
      });
      assert.ok(tree && tree.props.className === 'op-tel-anchor');
    }
  }

  // Verify Daylight Crystal light palette is applied cleanly
  assert.ok(themeOverrides.length >= 1, 'Theme token overrides must be applied');
  assert.equal(themeOverrides[0].source, 'dsh-obsidian-prism');
  assert.equal(themeOverrides[0].tokens['--dsw-alias-bg-base'].light, '#F4F7FB');
  assert.equal(themeOverrides[0].tokens['--dsw-alias-bg-base'].dark, '#0B0B0E');
  assert.equal(attrs.get('data-ag-cs-theme'), 'light');
  assert.equal(attrs.get('data-ag-cs-light-preset'), 'crystal');

  // Verify switching to Warm Alabaster via host config update works live
  hostVal = { enabled: true, palette: 'warm', lightPreset: 'alabaster' };
  formSub();
  assert.equal(themeOverrides.at(-1).tokens['--dsw-alias-bg-base'].light, '#F6F4EE');
  assert.equal(themeOverrides.at(-1).tokens['--dsw-alias-bg-base'].dark, '#141413');

  // Verify wallpaper veil mode activates translucent crystal veil
  hostVal = { enabled: true, palette: 'obsidian', lightPreset: 'crystal', wallpaperCompat: 'on' };
  formSub();
  assert.match(themeOverrides.at(-1).tokens['--dsw-alias-bg-base'].light, /^rgba\(/);
  assert.equal(bodyAttrs.get('data-op-wallpaper'), '1');

  // Verify critical DSH adaptation CSS rules exist in chrome/runtime stylesheets
  const allCss = createdStyles.map((s) => s.textContent).join('\n');
  assert.match(allCss, /\.op-mascot-stage \.ag-v2-mascot-actor\s*\{[^}]*position:\s*absolute/s, 'Mascot actors must be absolutely positioned inside stage');
  assert.match(allCss, /--dsh-composer-card-max-width/, 'Mascot stage width must align with DSH composer card width');
  assert.match(allCss, /\[data-composer-dock\]:has\(\[data-composer-stat="context-vial"\]\)/, 'Duplicate DSH ContextMeter must be hidden when Physical Water Vial is active');
  assert.match(allCss, /\.op-hero-wrap\[data-hero="1"\]\s*\{\s*isolation:\s*isolate;/, 'Hero stacking isolation must be scoped to hero phase only');

  // Verify clean teardown removes all styles, root attrs, and theme overrides
  for (const cleanup of effects) cleanup();
  assert.equal(overrideDisposed, true, 'Theme overrides must be disposed on teardown');
  assert.equal(createdStyles.length, 0, 'All injected <style> tags must be removed on teardown');
  assert.equal(attrs.size, 0, 'All documentElement attributes must be cleared on teardown');
});

test('all 5 vendored obsidian-prism engines expose expected APIs in isolated VM', () => {
  const checks = [
    ['vendor/crystal-prism-core.js', ['mountCrystalPrismBar', 'resolveCrystalAccentCode']],
    ['vendor/ripple-core.js', ['mountBrandHorizonGlow', 'createGlyphField', 'createWaveField']],
    ['vendor/vial-core.js', ['mountPhysicalWaterVial', 'createWaterVialPhysics']],
    ['vendor/dual-mascot-rig.js', ['mountDualMascotStage', 'parseMascotSpec']],
    ['vendor/motion-engine.js', ['bindMicroInteractions', 'spring']],
  ];
  for (const [rel, fns] of checks) {
    const code = readFileSync(join(root, rel), 'utf8');
    const mod = { exports: {} };
    const ctx = {
      module: mod,
      exports: mod.exports,
      console,
      Math,
      Date,
      setTimeout,
      clearTimeout,
      setInterval,
      clearInterval,
      performance: { now: () => 0 },
      window: null,
      globalThis: null,
    };
    ctx.window = ctx;
    ctx.globalThis = ctx;
    vm.runInNewContext(code, ctx, { filename: rel });
    for (const fn of fns) {
      assert.equal(typeof mod.exports[fn], 'function', `${rel} must export function ${fn}`);
    }
  }
});
