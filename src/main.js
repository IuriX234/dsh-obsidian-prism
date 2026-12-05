// PrismRuntime store & DSH Cordis client entry point (v2.0).

function createStyleSlot(ctx, key) {
  if (typeof document === 'undefined' || !document.head) {
    return { set() {}, clear() {} };
  }
  const tag = document.createElement('style');
  tag.setAttribute('data-dsh-obsidian-prism', key);
  document.head.appendChild(tag);
  ctx.effect(() => () => { tag.remove(); }, `obsidian-prism: ${key} style`);
  let prev = '';
  return {
    set(css) {
      const next = String(css || '');
      if (next === prev) return;
      prev = next;
      tag.textContent = next;
    },
    clear() {
      if (prev === '') return;
      prev = '';
      tag.textContent = '';
    },
  };
}

function createTranslator(ctx) {
  return function t(key) {
    try {
      const loc = ctx.get?.('locale');
      if (loc && typeof loc.bind === 'function') {
        const res = loc.bind(LOCALE_NS)(key);
        if (res && res !== key) return res;
      }
      const active = loc?.getLocale?.()?.active || '';
      if (String(active).toLowerCase().startsWith('zh')) {
        return LOCALE_ZH[key] || LOCALE_EN[key] || key;
      }
    } catch { /* ignore */ }
    if (typeof navigator !== 'undefined' && String(navigator.language || '').toLowerCase().startsWith('zh')) {
      return LOCALE_ZH[key] || LOCALE_EN[key] || key;
    }
    return LOCALE_EN[key] || LOCALE_ZH[key] || key;
  };
}

function useStore(store) {
  return React.useSyncExternalStore(store.subscribe, store.getSnapshot, store.getSnapshot);
}

function useModelDirectoryState(runtime, sessionId) {
  const dir = runtime.getModelDirectory(sessionId);
  const subscribe = React.useCallback(
    (fn) => (dir && dir.store && typeof dir.store.subscribe === 'function' ? dir.store.subscribe(fn) : () => {}),
    [dir]
  );
  const getSnap = React.useCallback(
    () => (dir && dir.store && typeof dir.store.getSnapshot === 'function' ? dir.store.getSnapshot() : null),
    [dir]
  );
  return React.useSyncExternalStore(subscribe, getSnap, getSnap);
}

class PrismRuntime {
  constructor(ctx, themeSlot, userSlot, t) {
    this.ctx = ctx;
    this.themeSlot = themeSlot;
    this.userSlot = userSlot;
    this.t = t;
    this.theme = undefined;
    this.configForms = undefined;
    this.modelDirectories = undefined;
    this.form = undefined;
    this.formUnsubscribe = null;
    this.tokenOverrideDispose = null;
    this.tokenOverrideSig = null;

    this.disposers = {
      sleep: null,
      crystalBar: null,
      composerRim: null,
      liftoff: null,
      velvetStream: null,
      smoothCaret: null,
      motion: null,
      pointerReveal: null,
      codeFold: null,
    };

    this.listeners = new Set();
    this.rimListeners = new Set();
    this.liftoffListeners = new Set();
    this.runningSessions = new Map();
    this.cleanups = [];
    this.disposed = false;
    this.flushTimer = null;
    this.flushing = false;
    this.draftVersion = 0;
    this.saveState = 'local';
    this.lastRimState = null;
    this.revision = 0;

    const boot = typeof globalThis !== 'undefined' ? globalThis[BOOT_GLOBAL] : undefined;
    this.settings = normalizeSettings(boot);
    this.lastPersisted = this.settings;
    this.wallpaperActive = this.computeWallpaperActive();
    this.updateSnapshot();

    this.disposers.sleep = startWindowSleepMonitor();
    this.applyVisuals();

    this.cleanups.push(
      ctx.on('theme/change', () => {
        this.wallpaperActive = this.computeWallpaperActive();
        this.syncDocAttrs();
        this.publish();
      }),
      ctx.on('locale/change', () => this.publish())
    );
  }

  computeWallpaperActive() {
    if (!this.settings.enabled) return false;
    if (this.settings.wallpaperCompat === 'on') return true;
    if (this.settings.wallpaperCompat === 'off') return false;
    return detectWallpaperPlugin();
  }

  isDarkTheme() {
    if (this.theme && typeof this.theme.getTheme === 'function') {
      const scheme = this.theme.getTheme()?.active?.colorScheme;
      if (scheme === 'dark' || scheme === 'light') return scheme === 'dark';
    }
    if (typeof document !== 'undefined' && document.body) {
      return document.body.hasAttribute('data-ds-dark-theme');
    }
    return false;
  }

  setSessionRunning(sessionId, running) {
    if (!sessionId) return;
    const prev = Boolean(this.runningSessions.get(sessionId));
    const next = Boolean(running);
    if (prev === next) return;
    if (next) this.runningSessions.set(sessionId, true);
    else this.runningSessions.delete(sessionId);
    if (typeof document !== 'undefined') {
      const any = this.isAnySessionRunning();
      document.querySelectorAll('[data-composer-card]').forEach((card) => {
        if (any) card.setAttribute('data-op-running', '1');
        else card.removeAttribute('data-op-running');
      });
    }
    this.publish();
  }

  isAnySessionRunning() {
    for (const v of this.runningSessions.values()) if (v) return true;
    return false;
  }

  publishRimState(rim) {
    this.lastRimState = rim;
    for (const fn of [...this.rimListeners]) {
      try { fn(rim); } catch { /* ignore */ }
    }
  }

  subscribeRim(fn) {
    this.rimListeners.add(fn);
    if (this.lastRimState) {
      try { fn(this.lastRimState); } catch { /* ignore */ }
    }
    return () => { this.rimListeners.delete(fn); };
  }

  triggerLiftoff() {
    for (const fn of [...this.liftoffListeners]) {
      try { fn(); } catch { /* ignore */ }
    }
  }

  subscribeLiftoff(fn) {
    this.liftoffListeners.add(fn);
    return () => { this.liftoffListeners.delete(fn); };
  }

  syncDocAttrs() {
    if (typeof document === 'undefined' || !document.documentElement) return;
    const root = document.documentElement;
    const body = document.body;
    const s = this.settings;
    const bootStyle = document.getElementById('dsh-obsidian-prism-boot');
    if (bootStyle) bootStyle.remove();

    if (!s.enabled) {
      for (const a of ['data-ag-cs-style', 'data-ag-cs-theme', 'data-ag-cs-palette', 'data-ag-cs-light-preset', 'data-ag-cs-accent', 'data-ag-cs-motion', 'data-ag-cs-perf-mode', 'data-ag-cs-ignore-rm', 'data-ag-cs-ambient']) {
        root.removeAttribute(a);
      }
      if (body) body.removeAttribute('data-op-wallpaper');
      return;
    }

    const dark = this.isDarkTheme();
    root.setAttribute('data-ag-cs-style', '1');
    root.setAttribute('data-ag-cs-theme', dark ? 'dark' : 'light');
    root.setAttribute('data-ag-cs-palette', s.palette);
    root.setAttribute('data-ag-cs-light-preset', s.lightPreset);
    root.setAttribute('data-ag-cs-accent', s.accentTone);
    root.setAttribute('data-ag-cs-motion', s.motionLevel);
    root.setAttribute('data-ag-cs-perf-mode', s.performanceMode);
    root.setAttribute('data-ag-cs-ambient', String(Number(s.ambientIntensity || 100) / 100));
    if (s.ignoreReducedMotion) root.setAttribute('data-ag-cs-ignore-rm', '1');
    else root.removeAttribute('data-ag-cs-ignore-rm');

    if (body) {
      if (this.wallpaperActive) body.setAttribute('data-op-wallpaper', '1');
      else body.removeAttribute('data-op-wallpaper');
    }
  }

  syncController(key, want, factory) {
    const cur = this.disposers[key];
    if (want && !cur) {
      this.disposers[key] = factory();
    } else if (!want && cur) {
      try { cur(); } catch { /* ignore */ }
      this.disposers[key] = null;
    }
  }

  syncThemeOverrides() {
    if (!this.theme || typeof this.theme.overrideTokens !== 'function') return;
    const overrides = buildDshTokenOverrides(this.settings, this.wallpaperActive);
    const sig = overrides ? JSON.stringify(overrides) : null;
    if (sig === this.tokenOverrideSig) return;
    if (this.tokenOverrideDispose) {
      try { this.tokenOverrideDispose(); } catch { /* ignore */ }
      this.tokenOverrideDispose = null;
    }
    this.tokenOverrideSig = sig;
    if (overrides) {
      try {
        this.tokenOverrideDispose = this.theme.overrideTokens(PLUGIN_ID, overrides);
      } catch {
        this.tokenOverrideDispose = null;
      }
    }
  }

  applyVisuals() {
    if (this.disposed) return;
    const s = this.settings;
    this.wallpaperActive = this.computeWallpaperActive();
    this.syncDocAttrs();
    this.syncThemeOverrides();

    this.themeSlot.set(buildRuntimeCss(s, this.wallpaperActive));
    if (s.enabled && s.userCss.trim() !== '') this.userSlot.set(s.userCss);
    else this.userSlot.clear();

    this.syncController('crystalBar', s.enabled && s.crystalPrismBar && s.ambientIntensity !== '0', () => startCrystalPrismBarController(this));
    this.syncController('composerRim', s.enabled && s.composerRim && s.ambientIntensity !== '0', () => startComposerRimController(this));
    this.syncController('liftoff', s.enabled && s.spectralLiftoff, () => startLiftoffController(this));
    this.syncController('velvetStream', s.enabled && s.velvetStream && s.motionLevel !== 'off', () => startVelvetStreamController(this));
    this.syncController('smoothCaret', s.enabled && s.smoothCaret && s.motionLevel !== 'off', () => startSmoothCaretController());
    this.syncController('motion', s.enabled && s.motionLevel !== 'off', () => startMotionEngineController(this));
    this.syncController('pointerReveal', s.enabled && s.composerRestyle, () => startPointerReveal());
    this.syncController('codeFold', s.enabled && s.codeFold, () => startCodeFoldController(this, this.t));
  }

  attachTheme(theme) {
    if (this.disposed) return () => {};
    this.theme = theme;
    this.applyVisuals();
    this.publish();
    return () => {
      if (this.theme === theme) this.theme = undefined;
      if (this.tokenOverrideDispose) {
        try { this.tokenOverrideDispose(); } catch { /* ignore */ }
        this.tokenOverrideDispose = null;
        this.tokenOverrideSig = null;
      }
      this.publish();
    };
  }

  attachConfigForms(configForms) {
    if (this.disposed) return () => {};
    this.configForms = configForms;
    const form = configForms.get(PLUGIN_ID);
    this.form = form;
    if (this.formUnsubscribe) {
      this.formUnsubscribe();
      this.formUnsubscribe = null;
    }
    if (form) {
      this.saveState = 'idle';
      this.formUnsubscribe = form.subscribe(() => this.adoptFromHost());
      this.adoptFromHost();
    }
    this.publish();
    return () => {
      if (this.formUnsubscribe) {
        this.formUnsubscribe();
        this.formUnsubscribe = null;
      }
      if (this.form === form) {
        this.form = undefined;
        this.configForms = undefined;
        this.saveState = 'local';
      }
      this.publish();
    };
  }

  adoptFromHost() {
    if (!this.form || this.flushing || this.flushTimer) return;
    const snap = this.form.getSnapshot?.();
    if (!snap || snap.status !== 'ready' || !snap.value) return;
    const next = normalizeSettings(snap.value);
    this.lastPersisted = next;
    if (!sameSettings(this.settings, next)) {
      this.settings = next;
      this.applyVisuals();
      this.publish();
    }
  }

  patch(partial) {
    if (this.disposed || !partial || typeof partial !== 'object') return;
    const next = normalizeSettings({ ...this.settings, ...partial });
    if (sameSettings(this.settings, next)) return;
    this.settings = next;
    this.draftVersion += 1;
    this.applyVisuals();
    this.schedulePersist();
    this.publish();
  }

  resetAll() {
    this.patch({ ...DEFAULTS });
  }

  schedulePersist() {
    if (!this.form) {
      this.saveState = 'local';
      return;
    }
    const snap = this.form.getSnapshot?.();
    if (snap && snap.writable === false) {
      this.saveState = 'local';
      return;
    }
    this.saveState = 'saving';
    if (this.flushTimer) clearTimeout(this.flushTimer);
    this.flushTimer = setTimeout(() => {
      this.flushTimer = null;
      this.flushPersist();
    }, 180);
  }

  async flushPersist() {
    if (this.disposed || !this.form || this.flushing) return;
    const target = this.settings;
    const ver = this.draftVersion;
    const ops = [];
    for (const key of Object.keys(DEFAULTS)) {
      if (target[key] !== this.lastPersisted[key]) {
        ops.push({ op: 'set', path: [key], value: target[key] });
      }
    }
    if (ops.length === 0) {
      this.saveState = 'saved';
      this.publish();
      return;
    }
    this.flushing = true;
    this.saveState = 'saving';
    this.publish();
    try {
      const ok = typeof this.form.mutate === 'function' ? await this.form.mutate(ops) : false;
      if (this.disposed) return;
      if (ok) {
        this.lastPersisted = target;
        this.saveState = 'saved';
      } else {
        this.saveState = 'error';
      }
    } catch {
      if (!this.disposed) this.saveState = 'error';
    } finally {
      this.flushing = false;
      if (!this.disposed) {
        if (this.draftVersion !== ver) this.schedulePersist();
        this.publish();
      }
    }
  }

  retryPersist() {
    this.lastPersisted = {};
    this.flushPersist();
  }

  attachModelDirectories(modelDirectories) {
    if (this.disposed) return () => {};
    this.modelDirectories = modelDirectories;
    this.publish();
    return () => {
      if (this.modelDirectories === modelDirectories) this.modelDirectories = undefined;
      this.publish();
    };
  }

  getModelDirectory(sessionId) {
    if (!this.modelDirectories || sessionId === undefined) return undefined;
    try { return this.modelDirectories.directoryFor(sessionId); } catch { return undefined; }
  }

  subscribe = (fn) => {
    this.listeners.add(fn);
    return () => { this.listeners.delete(fn); };
  };

  getSnapshot = () => this.snapshot;

  updateSnapshot() {
    const loc = this.ctx.get?.('locale')?.getLocale?.();
    this.snapshot = Object.freeze({
      settings: this.settings,
      saveState: this.saveState,
      locale: loc?.active || 'en',
      dark: this.isDarkTheme(),
      wallpaperActive: this.wallpaperActive,
      anyRunning: this.isAnySessionRunning(),
      revision: this.revision,
    });
  }

  publish() {
    this.revision += 1;
    this.updateSnapshot();
    for (const fn of [...this.listeners]) {
      try { fn(); } catch { /* ignore */ }
    }
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    if (this.flushTimer) { clearTimeout(this.flushTimer); this.flushTimer = null; }
    if (this.formUnsubscribe) { this.formUnsubscribe(); this.formUnsubscribe = null; }
    if (this.tokenOverrideDispose) {
      try { this.tokenOverrideDispose(); } catch { /* ignore */ }
      this.tokenOverrideDispose = null;
    }
    for (const k of Object.keys(this.disposers)) {
      if (this.disposers[k]) {
        try { this.disposers[k](); } catch { /* ignore */ }
        this.disposers[k] = null;
      }
    }
    for (const fn of this.cleanups.splice(0)) {
      try { fn(); } catch { /* ignore */ }
    }
    this.settings = { ...this.settings, enabled: false };
    this.syncDocAttrs();
    this.themeSlot.clear();
    this.userSlot.clear();
    this.listeners.clear();
    this.rimListeners.clear();
    this.liftoffListeners.clear();
  }
}

/* ─── DSH Cordis Client Plugin Export ─── */
return {
  inject: ['slots'],
  apply(ctx) {
    const t = createTranslator(ctx);
    const chromeSlot = createStyleSlot(ctx, 'chrome');
    chromeSlot.set(CHROME_CSS);

    const themeSlot = createStyleSlot(ctx, 'runtime');
    const userSlot = createStyleSlot(ctx, 'user');

    const runtime = new PrismRuntime(ctx, themeSlot, userSlot, t);
    ctx.effect(() => () => runtime.dispose(), 'obsidian-prism: runtime');

    ctx.inject(['locale'], (child) => {
      if (typeof child.locale?.register === 'function') {
        child.effect(
          () => child.locale.register(LOCALE_NS, { zh: LOCALE_ZH, en: LOCALE_EN }),
          'obsidian-prism: locales'
        );
      }
      runtime.publish();
    });

    ctx.inject(['theme'], (child) => {
      child.effect(() => runtime.attachTheme(child.theme), 'obsidian-prism: theme');
    });

    ctx.inject(['configForms'], (child) => {
      child.effect(() => runtime.attachConfigForms(child.configForms), 'obsidian-prism: configForms');
    });

    ctx.inject(['modelDirectories'], (child) => {
      child.effect(() => runtime.attachModelDirectories(child.modelDirectories), 'obsidian-prism: modelDirectories');
    });

    // Optional Codex Menu Starfield Effort Slider (MIT, Microqian2th/dsh-codex-effort-slider)
    // Lazy-loaded when effortSliderMode === 'menu'; upgrades DSH's native Model Menu Effort row + model button prism ring.
    let cachedCodexSlider = undefined;
    const resolveCodexSlider = () => {
      if (cachedCodexSlider !== undefined) return cachedCodexSlider;
      const factory = loadVendor('codexEffort');
      if (typeof factory !== 'function') {
        cachedCodexSlider = null;
        return null;
      }
      try {
        const exp = factory(require);
        cachedCodexSlider = typeof exp?.__internals?.CodexEffortSlider === 'function' ? exp.__internals.CodexEffortSlider : null;
      } catch {
        cachedCodexSlider = null;
      }
      return cachedCodexSlider;
    };

    ctx.effect(() => () => {
      if (typeof document !== 'undefined') {
        const tag = document.querySelector('style[data-plugin-css="dsh-codex-effort-slider"]');
        if (tag) tag.remove();
      }
    }, 'obsidian-prism: codex effort stylesheet cleanup');

    ctx.inject(['sessions', 'modelDirectories', 'remote', 'remote.session'], (effortCtx) => {
      const slotsSvc = effortCtx.slots || ctx.slots;
      if (!slotsSvc || typeof slotsSvc.inject !== 'function') return;
      function GatedCodexEffortSlider(props) {
        const snap = useStore(runtime);
        const want = snap.settings.enabled && snap.settings.effortSliderMode === 'menu';
        React.useEffect(() => {
          if (!want && typeof document !== 'undefined') {
            const tag = document.querySelector?.('style[data-plugin-css="dsh-codex-effort-slider"]');
            if (tag) tag.remove();
          }
        }, [want]);
        if (!want) return null;
        const Comp = resolveCodexSlider();
        if (!Comp) return null;
        return h(Comp, Object.assign({}, props, { __ctx: effortCtx }));
      }
      slotsSvc.inject('conversation.input.right', () =>
        slotsSvc.register(
          {
            name: 'conversation.input.right',
            id: 'obsidian-prism-codex-effort-menu',
            order: 40,
            label: () => t('effort.label'),
            inject: (sessionId) => ({ sessionId }),
          },
          GatedCodexEffortSlider
        )
      );
    });

    const HeroBackdrop = createBackdropStage(runtime);
    const HeroPrismMark = createHeroPrismMark(runtime);
    const MascotDockStage = createMascotDockStage(runtime);
    const ModelBrandLabel = createModelBrandLabel(runtime);
    const NativeEffortSlider = createNativeEffortSlider(ctx, runtime);
    const PeriodicModelPicker = createPeriodicModelPicker(ctx, runtime);
    const { PrismActivityPill, PrismUsagePill, PrismContextVialPill } = createTelemetryPills(ctx, runtime);
    const SettingsSection = createSettingsSection(ctx, runtime);

    // 1. Hero & Conversation WebGL2 Backdrop
    ctx.slots.inject('conversation.hero.frame', () =>
      ctx.slots.register({ name: 'conversation.hero.frame', id: 'obsidian-prism-hero', order: 20 }, HeroBackdrop)
    );

    // 2. Interactive 3D Crystal Brand Mark on Blank Home
    ctx.slots.inject('conversation.hero.brand.mark', () => {
      let disp = null;
      const sync = () => {
        const st = runtime.getSnapshot().settings;
        const want = st.enabled && st.homeAurora;
        if (want && !disp) {
          disp = ctx.slots.register({ name: 'conversation.hero.brand.mark', id: 'obsidian-prism-mark', order: 10 }, HeroPrismMark);
        } else if (!want && disp) {
          try { disp(); } catch { /* ignore */ }
          disp = null;
        }
      };
      sync();
      const unsub = runtime.subscribe(sync);
      return () => { unsub(); if (disp) { try { disp(); } catch { /* ignore */ } } };
    });

    // 3. Pixel Companions Stage above Composer (order: 40 -> cleanly below TodoPanel order: 0 & QueueDock order: 20)
    ctx.slots.inject('conversation.input.dock', () =>
      ctx.slots.register({ name: 'conversation.input.dock', id: 'obsidian-prism-mascots', order: 40 }, MascotDockStage)
    );

    // 4. Inline Effort Slider (optional mode) + 2D Periodic Table Model Picker (Alt+M)
    ctx.slots.inject('conversation.input.right', () => {
      const d1 = ctx.slots.register({ name: 'conversation.input.right', id: 'obsidian-prism-effort-inline', order: 38 }, NativeEffortSlider);
      const d2 = ctx.slots.register({ name: 'conversation.input.right', id: 'obsidian-prism-periodic', order: 39 }, PeriodicModelPicker);
      return () => {
        try { d1?.(); } catch { /* ignore */ }
        try { d2?.(); } catch { /* ignore */ }
      };
    });

    // 5. Camp Crystal Model Star Glyphs
    ctx.slots.inject('conversation.input.model.label', () => {
      let disp = null;
      const sync = () => {
        const st = runtime.getSnapshot().settings;
        const want = st.enabled && st.modelGlyphs;
        if (want && !disp) {
          disp = ctx.slots.register({ name: 'conversation.input.model.label', id: 'obsidian-prism-model-glyph', order: 10 }, ModelBrandLabel);
        } else if (!want && disp) {
          try { disp(); } catch { /* ignore */ }
          disp = null;
        }
      };
      sync();
      const unsub = runtime.subscribe(sync);
      return () => { unsub(); if (disp) { try { disp(); } catch { /* ignore */ } } };
    });

    // 6. Telemetry HUD & 24-Node Shallow-Water Physical Context Vial
    ctx.slots.inject('conversation.composer.dock', () => {
      let disps = [];
      const sync = () => {
        const st = runtime.getSnapshot().settings;
        const want = st.enabled && st.telemetryVial;
        if (want && disps.length === 0) {
          disps = [
            ctx.slots.register({ name: 'conversation.composer.dock', id: 'activity', order: 0, priority: -1 }, PrismActivityPill),
            ctx.slots.register({ name: 'conversation.composer.dock', id: 'usage', order: 1, priority: -1 }, PrismUsagePill),
            ctx.slots.register({ name: 'conversation.composer.dock', id: 'context-vial', order: 2 }, PrismContextVialPill),
          ];
        } else if (!want && disps.length > 0) {
          for (const d of disps.splice(0)) { try { d(); } catch { /* ignore */ } }
        }
      };
      sync();
      const unsub = runtime.subscribe(sync);
      return () => { unsub(); for (const d of disps.splice(0)) { try { d(); } catch { /* ignore */ } } };
    });

    // 7. Settings Section & Plugin Bundle Config Page
    ctx.slots.inject('settings.section.icon', () =>
      ctx.slots.register({ name: 'settings.section.icon', id: PLUGIN_ID }, PrismNavIcon)
    );
    ctx.slots.inject('settings.section', () =>
      ctx.slots.register({ name: 'settings.section', id: PLUGIN_ID, order: 25, label: () => t('nav.title') }, SettingsSection)
    );
    ctx.slots.inject('plugins.bundle.config', () =>
      ctx.slots.register({ name: 'plugins.bundle.config', key: PLUGIN_ID }, SettingsSection)
    );
  },
};
