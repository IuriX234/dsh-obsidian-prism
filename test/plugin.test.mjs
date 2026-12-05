import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

test('host index.js: exports valid DSH plugin name, schema keys & zero-FOUC boot injection', () => {
  const indexSrc = readFileSync(join(root, 'index.js'), 'utf8');
  assert.match(indexSrc, /export const name = 'dsh-obsidian-prism'/);
  assert.match(indexSrc, /webserver\/index-inject/);
  for (const key of [
    'lightPreset',
    'wallpaperCompat',
    'frostedGlass',
    'glassBlur',
    'glassOpacity',
    'velvetStream',
    'effortSliderMode',
    'petStage',
    'petClaude',
    'petGemini',
    'petCodex',
    'petDeepSeek',
    'codexDusk',
    'tokyoNight',
    'catppuccinMocha',
  ]) {
    assert.ok(indexSrc.includes(key), `Missing config key in index.js: ${key}`);
  }
});

test('built client.js: loads in mock DSH ModuleLoader, enforces Light-Mode safety contract, registers all slots & tears down cleanly', () => {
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
    addEventListener() {},
    removeEventListener() {},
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
    querySelector(sel) {
      const m = /\[data-plugin-css="([^"]+)"\]/.exec(String(sel || ''));
      if (m) {
        return createdStyles.find((s) => s.attributes['data-plugin-css'] === m[1]) || null;
      }
      return null;
    },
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
    useMemo: (fn) => fn(),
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

  const registeredSlots = [];
  const effects = [];
  const themeOverrides = [];
  let overrideDisposed = false;
  let formSub = null;
  let hostVal = { enabled: true, palette: 'obsidian', lightPreset: 'crystal' };

  const slotsApi = {
    inject(_name, fn) {
      const disp = fn();
      if (typeof disp === 'function') effects.push(disp);
    },
    register(meta, component) {
      registeredSlots.push({ meta, component });
      return () => {};
    },
  };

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
    inject(_deps, cb) {
      const child = {
        slots: slotsApi,
        effect: (fn) => {
          const cleanup = fn();
          if (typeof cleanup === 'function') effects.push(cleanup);
        },
        locale: { register: () => () => {} },
        theme: {
          getTheme: () => ({ active: { colorScheme: 'light' } }),
          overrideTokens(source, tokens) {
            themeOverrides.push({ source, tokens });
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
    slots: slotsApi,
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

  const slotIds = new Set(registeredSlots.map((s) => s.meta.id).filter(Boolean));
  assert.ok(slotIds.has('obsidian-prism-codex-effort-menu'), 'Codex menu effort bridge must be registered');
  assert.ok(slotIds.has('obsidian-prism-effort-inline'), 'Inline effort slider must be registered');
  assert.ok(slotIds.has('obsidian-prism-periodic'), '2D periodic model picker must be registered');

  // Render key slot components to verify zero render crashes
  for (const entry of registeredSlots) {
    if (entry.meta.name === 'settings.section') {
      const tree = entry.component({});
      assert.ok(tree && tree.props.className === 'op-settings');
    } else if (entry.meta.name === 'conversation.hero.frame') {
      const tree = entry.component({ hero: true, children: 'body' });
      assert.ok(tree && tree.props.className === 'op-hero-layer');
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
        useChat: () => [],
        useProjection: (k) => (k === 'contextPressure' ? { projectedTokens: 32000, contextWindow: 128000 } : undefined),
      });
      assert.ok(tree && tree.props.className === 'op-tel-anchor');
    } else if (entry.meta.id === 'obsidian-prism-codex-effort-menu') {
      // Trigger lazy loading of vendor/codex-effort-slider.js without throwing
      const tree = entry.component({ sessionId: 's1' });
      assert.ok(tree !== undefined);
    }
  }

  // Verify Daylight Crystal light palette & live palette switching
  assert.ok(themeOverrides.length >= 1, 'Theme token overrides must be applied');
  assert.equal(themeOverrides[0].source, 'dsh-obsidian-prism');
  assert.equal(themeOverrides[0].tokens['--dsw-alias-bg-base'].light, '#F4F7FB');
  assert.equal(themeOverrides[0].tokens['--dsw-alias-bg-base'].dark, '#0B0B0E');

  hostVal = { enabled: true, palette: 'codexDusk', lightPreset: 'crystal' };
  formSub();
  assert.equal(themeOverrides.at(-1).tokens['--dsw-alias-bg-base'].dark, '#0E121B');
  assert.equal(themeOverrides.at(-1).tokens['--dsw-alias-bg-base'].light, '#F4F7FB');

  hostVal = { enabled: true, palette: 'warm', lightPreset: 'alabaster' };
  formSub();
  assert.equal(themeOverrides.at(-1).tokens['--dsw-alias-bg-base'].light, '#F6F4EE');
  assert.equal(themeOverrides.at(-1).tokens['--dsw-alias-bg-base'].dark, '#141413');

  hostVal = { enabled: true, palette: 'obsidian', lightPreset: 'crystal', wallpaperCompat: 'on' };
  formSub();
  assert.match(themeOverrides.at(-1).tokens['--dsw-alias-bg-base'].light, /^rgba\(/);
  assert.equal(bodyAttrs.get('data-op-wallpaper'), '1');

  // ── CRITICAL LIGHT-MODE SAFETY & DSH ADAPTATION ASSERTIONS ──
  const allCss = createdStyles.map((s) => s.textContent).join('\n');

  // 1. --dsw-specific-menu MUST strictly be a pure CSS <color> (NEVER url()/data:image/linear-gradient)
  //    to guarantee TodoPanel, QueueDock, MenuView & Settings dialog NEVER turn pitch-black in Light Mode!
  const menuVarMatches = [...allCss.matchAll(/--dsw-(?:specific-menu|menu-surface-fill)\s*:\s*([^;]+);/g)];
  assert.ok(menuVarMatches.length >= 4, 'Both light and dark --dsw-specific-menu / --dsw-menu-surface-fill tokens must be defined');
  for (const [, val] of menuVarMatches) {
    assert.doesNotMatch(val, /url\(|data:image|linear-gradient|%23|%2523/i, `Forbidden non-color value in DSH menu variable: ${val}`);
  }
  assert.doesNotMatch(allCss, /feTurbulence|%2523/i, 'Broken SVG noise filter must never appear in stylesheets');

  // 2. Settings dialog must have explicit styles for BOTH dark and light modes
  assert.match(allCss, /body\[data-ds-dark-theme\][^\{]*\[data-shortcut-modal="settings"\]/, 'Settings dialog dark rule missing');
  assert.match(allCss, /body:not\(\[data-ds-dark-theme\]\)[^\{]*\[data-shortcut-modal="settings"\]/, 'Settings dialog light rule missing');

  // 3. Mascot stage geometry & flush placement below TodoPanel
  assert.match(allCss, /\.op-mascot-dock-wrap\s*\{[^}]*height:\s*36px[^}]*margin:\s*0 auto -6px/s, 'Mascot wrap height/margin must keep TodoPanel above mascots');
  assert.match(allCss, /\.op-mascot-dock-wrap \.ag-v2-mascot-actor\s*\{[^}]*position:\s*absolute/s, 'Mascot actors must be absolutely positioned');
  assert.match(allCss, /--dsh-composer-card-max-width/, 'Mascot stage width must align with DSH composer card width');

  // 4. Real DSH 0.2.2-rc.5 sidebar tree, Velvet Stream highlights, and duplicate ContextMeter suppression
  assert.match(allCss, /\[role="tree"\] \[role="treeitem"\]\[data-row-key\^="session:"\]\[aria-selected="true"\]/, 'Real DSH sidebar session tree selector missing');
  assert.match(allCss, /:has\(\[data-state="ongoing"\]\)/, 'Real DSH running session selector missing');
  assert.match(allCss, /::highlight\(op-stream-f0\)/, 'Velvet Stream CSS highlight missing');
  assert.match(allCss, /\[data-composer-dock\]:has\(\[data-composer-stat="context-vial"\]\)/, 'Duplicate DSH ContextMeter suppression missing');

  // 5. Verify clean zero-leak teardown
  for (const fn of effects.reverse()) fn();
  assert.equal(createdStyles.length, 0, 'All injected <style> tags must be removed on dispose');
  assert.equal(overrideDisposed, true, 'Theme overrides must be disposed on unload');
  assert.equal(attrs.has('data-ag-cs-style'), false, 'Root style attribute must be cleared on dispose');
  assert.equal(bodyAttrs.has('data-op-wallpaper'), false, 'Wallpaper attribute must be cleared on dispose');
});

test('all 6 vendored engines pass lazy syntax & runtime factory verification', () => {
  const vendors = [
    ['vendor/crystal-prism-core.js', 'mountCrystalPrismBar'],
    ['vendor/ripple-core.js', 'mountBrandHorizonGlow'],
    ['vendor/vial-core.js', 'mountPhysicalWaterVial'],
    ['vendor/dual-mascot-rig.js', 'mountDualMascotStage'],
    ['vendor/motion-engine.js', 'bindMicroInteractions'],
  ];
  for (const [rel, expectedExport] of vendors) {
    const code = readFileSync(join(root, rel), 'utf8');
    const mod = { exports: {} };
    const ctx = {
      module: mod,
      exports: mod.exports,
      console,
      setTimeout,
      clearTimeout,
      requestAnimationFrame: () => 0,
      cancelAnimationFrame: () => {},
      performance: { now: () => 0 },
      matchMedia: () => ({ matches: false }),
      devicePixelRatio: 1,
      document: { documentElement: { dataset: {} }, createElement: () => ({ getContext: () => null }) },
    };
    ctx.window = ctx;
    ctx.globalThis = ctx;
    vm.runInNewContext(code, ctx, { filename: rel });
    assert.equal(typeof mod.exports[expectedExport], 'function', `${rel} must export ${expectedExport}`);
  }

  // Verify codex-effort-slider.js registers cleanly via __ModuleLoader__.load
  const cesCode = readFileSync(join(root, 'vendor/codex-effort-slider.js'), 'utf8');
  let cesReg = null;
  const cesCtx = {
    console,
    window: null,
    globalThis: null,
  };
  cesCtx.window = cesCtx;
  cesCtx.globalThis = cesCtx;
  cesCtx.window.__ModuleLoader__ = { load(reg) { cesReg = reg; } };
  vm.runInNewContext(cesCode, cesCtx, { filename: 'vendor/codex-effort-slider.js' });
  assert.ok(cesReg && typeof cesReg.factory === 'function', 'codex-effort-slider.js must register a factory');
});
