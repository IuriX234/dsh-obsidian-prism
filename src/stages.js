// Hero WebGL2 Horizon Aurora + Interactive Matrix Ripple, Hero 3D Crystal Mark, Pixel Companions Stage, and Camp Model Glyphs.

const BRAND_SVG_PATHS = Object.freeze({
  gemini:   'M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z',
  claude:   'M12 2.5L13.7 8.4L19.4 6.2L15.6 11.1L21.5 13L15.4 14.4L17.9 19.9L12.6 16.3L9.3 21.5L9.4 15.3L3.5 16.3L8.2 12.2L3.5 7.9L9.4 9.1L12 2.5Z',
  openai:   'M12 3a4.5 4.5 0 0 1 4.1 2.65A4.5 4.5 0 0 1 20.5 12a4.5 4.5 0 0 1-2.4 3.98A4.5 4.5 0 0 1 12 21a4.5 4.5 0 0 1-4.1-2.65A4.5 4.5 0 0 1 3.5 12a4.5 4.5 0 0 1 2.4-3.98A4.5 4.5 0 0 1 12 3Zm0 4.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z',
  deepseek: 'M4.5 13.5C4.5 9.2 8.2 6 12.8 6c3.8 0 6.7 2.2 7.2 5.4.3 2-.9 4.3-3.1 5.4-1.7.9-3.9 1.1-5.8.7-1.6-.3-2.9.8-4.4 1.3-.5.2-1-.2-.8-.7.5-1.1.7-1.9.1-2.5-.9-.6-1.5-1.3-1.5-2.1Zm9.6-1.9a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2Z',
});

function createBackdropStage(runtime) {
  return function HeroBackdropWrapper({ hero, children }) {
    const snap = useStore(runtime);
    const st = snap.settings;
    const hostRef = React.useRef(null);
    const glowRef = React.useRef(null);
    const glyphRef = React.useRef(null);

    const showHeroAurora = st.enabled && Boolean(hero) && st.homeAurora && st.ambientIntensity !== '0';
    const showHeroRipple = st.enabled && Boolean(hero) && st.homeRipple && st.ambientIntensity !== '0';
    const showConvAura = st.enabled && !hero && st.convAura !== 'off' && st.ambientIntensity !== '0';
    const wantCanvas = showHeroAurora || showHeroRipple || showConvAura;

    React.useEffect(() => {
      if (!wantCanvas || !hostRef.current) return;
      const rippleCore = loadVendor('ripple');
      if (!rippleCore) return;

      let disposed = false;
      let rafId = 0;
      let lastFrame = 0;
      let horizon = null;
      let waveField = null;
      let glyphField = null;
      const host = hostRef.current;

      let gridCols = 0;
      let gridRows = 0;
      let lastPtrX = 0;
      let lastPtrY = 0;
      let lastPtrT = 0;

      const init = () => {
        if (disposed) return;
        const rect = host.getBoundingClientRect();
        const w = Math.max(1, Math.round(rect.width));
        const hPx = Math.max(1, Math.round(rect.height));
        const curSnap = runtime.getSnapshot();
        const curSt = curSnap.settings;
        const dpr = Math.min(window.devicePixelRatio || 1, curSt.performanceMode === 'performance' ? 1 : 1.75);

        if ((showHeroAurora || showConvAura) && glowRef.current && typeof rippleCore.mountBrandHorizonGlow === 'function') {
          if (!horizon) {
            horizon = rippleCore.mountBrandHorizonGlow(glowRef.current, {
              width: w,
              height: hPx,
              dpr,
              reach: showConvAura ? (curSt.convAura === 'balanced' ? 0.58 : 0.40) : 0.72,
              prism: curSt.darkAuraStyle === 'neon' ? 1.0 : 0.78,
              speed: curSt.motionLevel === 'off' ? 0 : 1,
            });
          } else {
            horizon.resize(w, hPx, dpr);
          }
        }

        if (showHeroRipple && glyphRef.current && typeof rippleCore.createGlyphField === 'function' && typeof rippleCore.createWaveField === 'function') {
          const cw = rippleCore.RIPPLE?.cellWidth || 16;
          const ch = rippleCore.RIPPLE?.cellHeight || 22;
          const cols = Math.max(8, Math.floor(w / cw));
          const rows = Math.max(6, Math.floor(hPx / ch));
          if (cols !== gridCols || rows !== gridRows || !waveField || !glyphField) {
            gridCols = cols;
            gridRows = rows;
            waveField = rippleCore.createWaveField(cols, rows);
            if (glyphField && typeof glyphField.resize === 'function') {
              glyphField.resize(cols, rows, waveField, dpr);
            } else {
              glyphField = rippleCore.createGlyphField(glyphRef.current, cols, rows, waveField, { dpr });
            }
          }
        }
      };

      init();
      const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => init()) : null;
      ro?.observe(host);

      const onPointerMove = (e) => {
        if (!waveField || !showHeroRipple || gridCols <= 0 || gridRows <= 0) return;
        const rect = host.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
          const now = performance.now();
          const dt = Math.max(8, now - lastPtrT);
          const speed = Math.min(1, Math.hypot(x - lastPtrX, y - lastPtrY) / (dt * 1.1));
          lastPtrX = x; lastPtrY = y; lastPtrT = now;
          const col = (x / Math.max(1, rect.width)) * gridCols;
          const row = (y / Math.max(1, rect.height)) * gridRows;
          try { waveField.skimmer?.(col, row, speed); } catch { /* ignore */ }
        }
      };

      const onPointerDown = (e) => {
        if (!waveField || !showHeroRipple || gridCols <= 0 || gridRows <= 0) return;
        if (e.target?.closest?.('button, input, textarea, a, [role="button"]')) return;
        const rect = host.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (x >= 0 && y >= 0 && x <= rect.width && y <= rect.height) {
          const col = (x / Math.max(1, rect.width)) * gridCols;
          const row = (y / Math.max(1, rect.height)) * gridRows;
          try { waveField.disturb?.(col, row, { amplitudeScale: 1.2, radiusScale: 1.3 }); } catch { /* ignore */ }
        }
      };

      const unsubLiftoff = runtime.subscribeLiftoff(() => {
        if (glyphField && typeof glyphField.triggerLiftoffBurst === 'function') {
          try { glyphField.triggerLiftoffBurst(0.5, 0.72); } catch { /* ignore */ }
        }
      });

      if (showHeroRipple) {
        window.addEventListener('pointermove', onPointerMove, { passive: true });
        window.addEventListener('pointerdown', onPointerDown, { passive: true });
      }

      const draw = (now) => {
        if (disposed) return;
        rafId = requestAnimationFrame(draw);
        if (document.hidden) return;
        const curSnap = runtime.getSnapshot();
        const curSt = curSnap.settings;
        const minDt = getFrameIntervalMs(curSt.targetFps, curSt.performanceMode);
        if (minDt > 0 && now - lastFrame < minDt - 1) return;
        const dtSec = lastFrame ? Math.min(0.08, Math.max(0.001, (now - lastFrame) / 1000)) : 0.016;
        lastFrame = now;

        const ambBase = Math.max(0, Math.min(1, Number(curSt.ambientIntensity || 100) / 100));
        const wpMul = curSnap.wallpaperActive ? 0.52 : 1.0;
        const convMul = showConvAura ? (curSt.convAura === 'balanced' ? 0.56 : 0.34) : 1.0;
        const amb = ambBase * wpMul * convMul;

        if (horizon) {
          try {
            horizon.draw(now, {
              dark: curSnap.dark,
              ambientIntensity: amb,
              prism: curSt.darkAuraStyle === 'neon' ? 1.0 : 0.78,
              surge: curSnap.anyRunning ? 0.45 : 0,
              spectrum: curSt.accentTone === 'mono' ? 'mono' : curSt.darkAuraStyle === 'neon' ? 'neon' : 'default',
            });
          } catch { /* ignore */ }
        }
        if (glyphField && waveField) {
          try {
            waveField.advance?.(dtSec);
            const pal = resolvePalettes(curSt);
            const activePal = curSnap.dark ? pal.dark : pal.light;
            glyphField.draw?.(now, {
              dark: curSnap.dark,
              ink: activePal.rippleInk,
              wave: activePal.rippleWave,
              ambientIntensity: ambBase * wpMul,
              prismStrength: curSt.darkAuraStyle === 'neon' ? 1.15 : 0.9,
            });
          } catch { /* ignore */ }
        }
      };
      rafId = requestAnimationFrame(draw);

      return () => {
        disposed = true;
        if (rafId) cancelAnimationFrame(rafId);
        ro?.disconnect();
        unsubLiftoff();
        window.removeEventListener('pointermove', onPointerMove);
        window.removeEventListener('pointerdown', onPointerDown);
        try { horizon?.dispose?.(); } catch { /* ignore */ }
        try { glyphField?.dispose?.(); } catch { /* ignore */ }
      };
    }, [wantCanvas, showHeroAurora, showHeroRipple, showConvAura]);

    return h(
      'div',
      { className: 'op-hero-wrap', 'data-hero': hero ? '1' : '0' },
      wantCanvas
        ? h(
            'div',
            { ref: hostRef, className: showConvAura ? 'op-conv-aura' : 'op-hero-backdrop', 'aria-hidden': 'true' },
            (showHeroAurora || showConvAura) ? h('canvas', { ref: glowRef }) : null,
            showHeroRipple ? h('canvas', { ref: glyphRef }) : null
          )
        : null,
      h('div', { className: 'op-hero-content' }, children)
    );
  };
}

function createHeroPrismMark(runtime) {
  return function HeroPrismMark({ size, className }) {
    const snap = useStore(runtime);
    const sz = Math.max(28, Number(size) || 44);
    const isLight = !snap.dark;
    return h(
      'span',
      { className: `op-hero-mark ${className || ''}`.trim(), style: { width: `${sz}px`, height: `${sz}px` } },
      h(
        'svg',
        { width: sz, height: sz, viewBox: '0 0 64 64', fill: 'none', 'aria-hidden': 'true' },
        h(
          'defs',
          null,
          h('linearGradient', { id: 'op-hm-l', x1: '12', y1: '10', x2: '34', y2: '52', gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0%', stopColor: isLight ? '#60A5FA' : '#E0F2FE' }),
            h('stop', { offset: '100%', stopColor: isLight ? '#2563EB' : '#3B82F6' })
          ),
          h('linearGradient', { id: 'op-hm-r', x1: '32', y1: '10', x2: '52', y2: '52', gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0%', stopColor: isLight ? '#A78BFA' : '#C4B5FD' }),
            h('stop', { offset: '100%', stopColor: isLight ? '#4F46E5' : '#6366F1' })
          ),
          h('linearGradient', { id: 'op-hm-b', x1: '36', y1: '28', x2: '60', y2: '44', gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0%', stopColor: '#38BDF8' }),
            h('stop', { offset: '50%', stopColor: '#A78BFA' }),
            h('stop', { offset: '100%', stopColor: '#F59E0B' })
          )
        ),
        h('path', { d: 'M6 31 L21 33', stroke: isLight ? '#2563EB' : '#E0F2FE', strokeWidth: 2, strokeLinecap: 'round', strokeOpacity: 0.72 }),
        h('path', { d: 'M42 28 L58 23 M43 33 L59 33 M42 38 L58 44', stroke: 'url(#op-hm-b)', strokeWidth: 2, strokeLinecap: 'round' }),
        h('polygon', { points: '32,10 14,48 32,48', fill: 'url(#op-hm-l)' }),
        h('polygon', { points: '32,10 50,48 32,48', fill: 'url(#op-hm-r)' }),
        h('polygon', { points: '32,10 14,48 50,48', fill: 'none', stroke: isLight ? '#FFFFFF' : '#E0F2FE', strokeOpacity: 0.72, strokeWidth: 1.4, strokeLinejoin: 'round' }),
        h('line', { x1: '32', y1: '10', x2: '32', y2: '48', stroke: '#FFFFFF', strokeOpacity: 0.55, strokeWidth: 1 })
      )
    );
  };
}

function createMascotDockStage(runtime) {
  return function MascotDockStage({ sessionId, useSession }) {
    const snap = useStore(runtime);
    const running = typeof useSession === 'function' ? Boolean(useSession((s) => s?.running)) : false;
    const dirState = useModelDirectoryState(runtime, sessionId);
    const stageRef = React.useRef(null);
    const instRef = React.useRef(null);

    const active = snap.settings.enabled && snap.settings.mascot !== 'off';
    const mascotSpec = snap.settings.mascot;
    const camp = detectModelCamp(dirState?.current?.model, dirState?.current?.provider);

    React.useEffect(() => {
      if (!active || !stageRef.current) return;
      const mascotApi = loadVendor('mascot');
      if (!mascotApi || typeof mascotApi.mountDualMascotStage !== 'function') return;

      const el = stageRef.current;
      const inst = mascotApi.mountDualMascotStage(el, {
        camp,
        streaming: running,
        reducedMotion: snap.settings.motionLevel === 'off',
        mascot: mascotSpec,
        leftReserveWidth: 18,
        rightReserveWidth: 18,
      });
      instRef.current = inst;
      try {
        inst?.setState?.({
          camp,
          streaming: running,
          mascot: mascotSpec,
          reducedMotion: snap.settings.motionLevel === 'off',
          leftReserveWidth: 18,
          rightReserveWidth: 18,
        });
      } catch { /* ignore */ }

      const unsubRim = runtime.subscribeRim((rim) => {
        try {
          if (rim && rim.proximity > 0.02) {
            inst?.setRimLight?.({ active: true, localX: rim.x, strength: rim.proximity, toneKey: 'default', dark: rim.dark });
          } else {
            inst?.setRimLight?.(null);
          }
        } catch { /* ignore */ }
      });

      // Auto-yield into peek mode whenever any DSH popup menu / listbox opens so mascots never block clicks
      let lastYield = 'none';
      const syncMenuYield = () => {
        const hasOpenMenu = Boolean(document.querySelector('[role="menu"], [role="listbox"], .op-modal-backdrop'));
        const nextYield = hasOpenMenu ? 'peek' : 'none';
        if (nextYield === lastYield) return;
        lastYield = nextYield;
        try { inst?.setState?.({ yieldMode: nextYield }); } catch { /* ignore */ }
      };
      const mo = new MutationObserver(syncMenuYield);
      mo.observe(document.body, { childList: true, subtree: true });

      // React gently when typing in DSH's composer
      const onComposerInput = (e) => {
        if (!e.target?.closest?.('[data-composer-card]')) return;
        const txt = typeof e.target.value === 'string' ? e.target.value : (e.target.textContent || '');
        try { inst?.onUserType?.(txt); } catch { /* ignore */ }
      };
      document.addEventListener('input', onComposerInput, true);

      return () => {
        unsubRim();
        mo.disconnect();
        document.removeEventListener('input', onComposerInput, true);
        try { inst?.dispose?.(); } catch { /* ignore */ }
        instRef.current = null;
        while (el.firstChild) el.removeChild(el.firstChild);
      };
    }, [active, mascotSpec]);

    React.useEffect(() => {
      try {
        instRef.current?.setState?.({
          camp,
          streaming: running,
          mascot: mascotSpec,
          reducedMotion: snap.settings.motionLevel === 'off',
          leftReserveWidth: 18,
          rightReserveWidth: 18,
        });
      } catch { /* ignore */ }
    }, [running, camp, mascotSpec, snap.settings.motionLevel]);

    if (!active) return null;
    return h('div', { ref: stageRef, className: 'op-mascot-stage ag-cs-dual-stage', 'data-op-mascot': mascotSpec });
  };
}

function createModelBrandLabel(runtime) {
  return function ModelBrandLabel({ provider, model, placement, sessionId }) {
    const snap = useStore(runtime);
    const dirState = useModelDirectoryState(runtime, sessionId);
    const nameText = model?.name || model?.id || '';
    const camp = detectModelCamp(model?.id || nameText, provider?.id || provider?.name);
    const brand = camp === 'gpt' ? 'openai' : camp;
    const pathD = BRAND_SVG_PATHS[brand] || BRAND_SVG_PATHS.deepseek;

    const eff = String(
      placement === 'trigger' || placement === 'menu'
        ? (dirState?.current?.reasoningEffort || model?.reasoning?.defaultEffort || 'medium')
        : (model?.reasoning?.defaultEffort || 'medium')
    ).toLowerCase();
    const isXHigh = /xhigh|max|extra/.test(eff);
    const isHigh = isXHigh || /high/.test(eff);

    const badgeRaw = model?.badge?.text;
    const badgeText = typeof badgeRaw === 'string'
      ? badgeRaw
      : (badgeRaw && typeof badgeRaw === 'object' ? (badgeRaw[snap.locale] || badgeRaw.en || badgeRaw.zh || '') : '');

    return h(
      'span',
      { className: 'op-model-label' },
      h(
        'span',
        { className: 'op-model-glyph', 'data-brand': brand, 'aria-hidden': 'true' },
        h(
          'svg',
          { width: 15, height: 15, viewBox: '0 0 24 24', fill: 'none' },
          isXHigh ? h('ellipse', { cx: 12, cy: 12, rx: 10.5, ry: 4.3, transform: 'rotate(-26 12 12)', stroke: '#A78BFA', strokeWidth: 1.3, strokeOpacity: 0.9 }) : null,
          h('path', { d: pathD, fill: isXHigh ? '#A78BFA' : 'currentColor', fillOpacity: 0.92 }),
          isHigh ? h('circle', { cx: 12, cy: 12, r: 2, fill: '#FFFFFF', opacity: 0.88 }) : null
        )
      ),
      h('span', { style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, nameText),
      badgeText ? h('span', { className: 'op-model-badge' }, badgeText) : null
    );
  };
}
