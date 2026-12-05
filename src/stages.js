// WebGL2 Horizon Aurora + Interactive Matrix Ripple Backdrop, Hero 3D Crystal Mark, Pixel Companions Stage, and Camp Model Glyphs.

const BRAND_SVG_PATHS = Object.freeze({
  gemini:   'M12 2L14.8 9.2L22 12L14.8 14.8L12 22L9.2 14.8L2 12L9.2 9.2L12 2Z',
  claude:   'M12 2.5L13.7 8.4L19.4 6.2L15.6 11.1L21.5 13L15.4 14.4L17.9 19.9L12.6 16.3L9.3 21.5L9.4 15.3L3.5 16.3L8.2 12.2L3.5 7.9L9.4 9.1L12 2.5Z',
  openai:   'M12 3a4.5 4.5 0 0 1 4.1 2.65A4.5 4.5 0 0 1 20.5 12a4.5 4.5 0 0 1-2.4 3.98A4.5 4.5 0 0 1 12 21a4.5 4.5 0 0 1-4.1-2.65A4.5 4.5 0 0 1 3.5 12a4.5 4.5 0 0 1 2.4-3.98A4.5 4.5 0 0 1 12 3Zm0 4.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z',
  deepseek: 'M4.5 13.5C4.5 9.2 8.2 6 12.8 6c3.8 0 6.7 2.2 7.2 5.4.3 2-.9 4.3-3.1 5.4-1.7.9-3.9 1.1-5.8.7-1.6-.3-2.9.8-4.4 1.3-.5.2-1-.2-.8-.7.5-1.1.7-1.9.1-2.5-.9-.6-1.5-1.3-1.5-2.1Zm9.6-1.9a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2Z',
});

function HeroPrismBeamSvg() {
  return h(
    'div',
    { className: 'op-hero-prism-wrap', 'aria-hidden': 'true' },
    h(
      'svg',
      { className: 'op-hero-prism-svg', viewBox: '0 0 880 320', fill: 'none', xmlns: 'http://www.w3.org/2000/svg' },
      h(
        'defs',
        null,
        h('linearGradient', { id: 'op-beam-in', x1: '0', y1: '170', x2: '370', y2: '155', gradientUnits: 'userSpaceOnUse' },
          h('stop', { offset: '0%', stopColor: '#FFFFFF', stopOpacity: 0 }),
          h('stop', { offset: '70%', stopColor: '#93C5FD', stopOpacity: 0.35 }),
          h('stop', { offset: '100%', stopColor: '#FFFFFF', stopOpacity: 0.72 })
        ),
        h('linearGradient', { id: 'op-beam-out1', x1: '470', y1: '150', x2: '880', y2: '90', gradientUnits: 'userSpaceOnUse' },
          h('stop', { offset: '0%', stopColor: '#5CC6FC', stopOpacity: 0.52 }),
          h('stop', { offset: '100%', stopColor: '#5CC6FC', stopOpacity: 0 })
        ),
        h('linearGradient', { id: 'op-beam-out2', x1: '475', y1: '160', x2: '880', y2: '162', gradientUnits: 'userSpaceOnUse' },
          h('stop', { offset: '0%', stopColor: '#B78AFF', stopOpacity: 0.48 }),
          h('stop', { offset: '100%', stopColor: '#B78AFF', stopOpacity: 0 })
        ),
        h('linearGradient', { id: 'op-beam-out3', x1: '470', y1: '170', x2: '880', y2: '235', gradientUnits: 'userSpaceOnUse' },
          h('stop', { offset: '0%', stopColor: '#F59E0B', stopOpacity: 0.42 }),
          h('stop', { offset: '100%', stopColor: '#EA4335', stopOpacity: 0 })
        )
      ),
      h('path', { d: 'M0 174 L392 156', stroke: 'url(#op-beam-in)', strokeWidth: 2 }),
      h('path', { d: 'M468 152 L880 86', stroke: 'url(#op-beam-out1)', strokeWidth: 16, strokeOpacity: 0.34 }),
      h('path', { d: 'M472 160 L880 162', stroke: 'url(#op-beam-out2)', strokeWidth: 16, strokeOpacity: 0.32 }),
      h('path', { d: 'M468 168 L880 238', stroke: 'url(#op-beam-out3)', strokeWidth: 16, strokeOpacity: 0.28 }),
      h('polygon', { points: '430,88 370,214 490,214', fill: 'none', stroke: '#93C5FD', strokeOpacity: 0.24, strokeWidth: 1.2 })
    )
  );
}

function createBackdropStage(runtime) {
  return function HeroBackdropWrapper({ hero, children }) {
    const snap = useStore(runtime);
    const st = snap.settings;
    const wrapRef = React.useRef(null);
    const glowRef = React.useRef(null);
    const glyphRef = React.useRef(null);
    const burstRef = React.useRef(null);
    const prevRunningRef = React.useRef(false);

    const showHeroAurora = st.enabled && Boolean(hero) && st.homeAurora && st.ambientIntensity !== '0';
    const showHeroRipple = st.enabled && Boolean(hero) && st.homeRipple && st.ambientIntensity !== '0';
    const showConvAura = st.enabled && !hero && st.convAura !== 'off' && st.ambientIntensity !== '0';
    const wantCanvas = showHeroAurora || showHeroRipple || showConvAura;

    React.useEffect(() => {
      if (snap.anyRunning && !prevRunningRef.current) {
        burstRef.current?.('liftoff');
      } else if (!snap.anyRunning && prevRunningRef.current) {
        burstRef.current?.('complete');
      }
      prevRunningRef.current = snap.anyRunning;
    }, [snap.anyRunning]);

    React.useEffect(() => {
      if (!wantCanvas || !wrapRef.current) return;
      const rippleCore = loadVendor('ripple');
      if (!rippleCore) return;

      const wrapEl = wrapRef.current;
      const containerEl = wrapEl.closest('[data-conversation-content]') || wrapEl.parentElement;
      if (!containerEl) return;

      let disposed = false;
      let rafId = 0;
      let lastFrame = 0;
      let horizon = null;
      let waveField = null;
      let glyphField = null;
      let gridCols = 0;
      let gridRows = 0;
      let lastPos = null;
      let auraPtr = { x: 0, y: 0, active: false, lastAt: 0 };

      const cw = rippleCore.RIPPLE?.cellWidth || 16;
      const ch = rippleCore.RIPPLE?.cellHeight || 22;

      const isReduced = () => {
        const cur = runtime.getSnapshot().settings;
        if (cur.motionLevel === 'off') return true;
        if (cur.ignoreReducedMotion) return false;
        try { return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches); } catch { return false; }
      };

      const isIgnorableClick = (target) => {
        if (!target || typeof target.closest !== 'function') return false;
        const role = target.closest('[role]')?.getAttribute?.('role') || '';
        if (/^(?:button|textbox|menu|listbox|menuitem|tab|switch|dialog)$/.test(role)) return true;
        return Boolean(target.closest('button, a, input, textarea, select, label, [contenteditable="true"], [data-composer-card], [data-code-block-content], [data-message-bubble]'));
      };

      const rebuildSize = () => {
        if (disposed) return;
        const w = Math.max(0, Math.round(containerEl.clientWidth || wrapEl.clientWidth || 0));
        const hPx = Math.max(0, Math.round(containerEl.clientHeight || wrapEl.clientHeight || 0));
        if (w <= 0 || hPx <= 0) return;

        const curSt = runtime.getSnapshot().settings;
        const dpr = Math.min(window.devicePixelRatio || 1, curSt.performanceMode === 'performance' ? 1 : 1.5);

        if ((showHeroAurora || showConvAura) && glowRef.current && typeof rippleCore.mountBrandHorizonGlow === 'function') {
          const gDpr = Math.min(dpr, 1.25);
          if (!horizon) {
            horizon = rippleCore.mountBrandHorizonGlow(glowRef.current, {
              width: w,
              height: hPx,
              dpr: gDpr,
              reach: showConvAura ? (curSt.convAura === 'balanced' ? 0.56 : 0.38) : 0.72,
              prism: curSt.darkAuraStyle === 'neon' ? 1.0 : 0.80,
              speed: curSt.motionLevel === 'off' ? 0 : 1,
            });
          } else {
            horizon.resize(w, hPx, gDpr);
          }
        }

        if (showHeroRipple && glyphRef.current && typeof rippleCore.createGlyphField === 'function' && typeof rippleCore.createWaveField === 'function') {
          const nextCols = Math.max(8, Math.ceil(w / cw));
          const nextRows = Math.max(6, Math.ceil(hPx / ch));
          const pw = Math.round(nextCols * cw * dpr);
          const ph = Math.round(nextRows * ch * dpr);
          if (!waveField || nextCols !== gridCols || nextRows !== gridRows || glyphRef.current.width !== pw || glyphRef.current.height !== ph) {
            gridCols = nextCols;
            gridRows = nextRows;
            glyphRef.current.width = pw;
            glyphRef.current.height = ph;
            glyphRef.current.style.width = `${gridCols * cw}px`;
            glyphRef.current.style.height = `${gridRows * ch}px`;
            waveField = rippleCore.createWaveField(gridCols, gridRows);
            if (!glyphField) {
              glyphField = rippleCore.createGlyphField(glyphRef.current, gridCols, gridRows, waveField, { dpr });
            } else {
              glyphField.resize(gridCols, gridRows, waveField, dpr);
            }
          }
        }
      };

      burstRef.current = (kind) => {
        if (!glyphField) return;
        try {
          if (kind === 'liftoff') glyphField.triggerLiftoffBurst?.(0.5, 0.72);
          else if (kind === 'complete') glyphField.triggerTideSwell?.();
        } catch { /* ignore */ }
      };

      rebuildSize();
      const ro = typeof ResizeObserver === 'function' ? new ResizeObserver(() => rebuildSize()) : null;
      ro?.observe(containerEl);

      const onPointerMove = (e) => {
        const prismWrap = wrapEl.querySelector('.op-hero-prism-wrap');
        if (prismWrap && !isReduced()) {
          const wr = wrapEl.getBoundingClientRect();
          if (wr.width > 0 && wr.height > 0) {
            const nx = ((e.clientX - wr.left) / wr.width - 0.5) * 2;
            const ny = ((e.clientY - wr.top) / wr.height - 0.5) * 2;
            prismWrap.style.setProperty('--op-hx', nx.toFixed(3));
            prismWrap.style.setProperty('--op-hy', ny.toFixed(3));
          }
        }
        if (isReduced() || !showHeroRipple || !glyphRef.current || !waveField) return;
        const rect = glyphRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
          auraPtr.active = false;
          lastPos = null;
          return;
        }
        const now = performance.now();
        if (lastPos) {
          const dist = Math.hypot(x - lastPos.x, y - lastPos.y);
          const dt = Math.max(0.006, (now - lastPos.t) / 1000);
          const speed = dist / dt;
          if (speed > 260 && dist > 18) {
            try { waveField.skimmer?.(Math.floor(x / cw), Math.floor(y / ch), Math.min(1, (speed - 260) / 1600)); } catch { /* ignore */ }
          }
        }
        lastPos = { x, y, t: now };
        auraPtr = { x, y, active: true, lastAt: now };
      };

      const onPointerLeave = () => {
        auraPtr.active = false;
        lastPos = null;
      };

      const onPointerDown = (e) => {
        if (e.button !== 0 || isReduced() || !showHeroRipple || !glyphRef.current || !waveField) return;
        if (isIgnorableClick(e.target)) return;
        const rect = glyphRef.current.getBoundingClientRect();
        const col = Math.floor((e.clientX - rect.left) / cw);
        const row = Math.floor((e.clientY - rect.top) / ch);
        if (col >= 0 && row >= 0 && col < gridCols && row < gridRows) {
          try {
            waveField.disturb?.(col, row, { amplitudeScale: 1.15, radiusScale: 1.08, duration: 0.42 });
            glyphField?.invalidate?.();
          } catch { /* ignore */ }
        }
      };

      const unsubLiftoff = runtime.subscribeLiftoff(() => burstRef.current?.('liftoff'));
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.documentElement?.addEventListener('mouseleave', onPointerLeave, { passive: true });
      if (showHeroRipple) window.addEventListener('pointerdown', onPointerDown, { passive: true });

      const draw = (now) => {
        if (disposed) return;
        rafId = requestAnimationFrame(draw);
        if (document.hidden) return;
        const curSnap = runtime.getSnapshot();
        const curSt = curSnap.settings;
        const minDt = getFrameIntervalMs(curSt.targetFps, curSt.performanceMode);
        if (minDt > 0 && now - lastFrame < minDt - 1) return;
        const still = isReduced();
        const dtSec = still ? 0 : (lastFrame ? Math.min(0.05, Math.max(0.004, (now - lastFrame) / 1000)) : 0.016);
        lastFrame = now;

        const ambBase = Math.max(0, Math.min(1, Number(curSt.ambientIntensity || 100) / 100));
        const wpMul = curSnap.wallpaperActive ? 0.52 : 1.0;
        const convMul = showConvAura ? (curSt.convAura === 'balanced' ? 0.56 : 0.34) : 1.0;
        const amb = ambBase * wpMul * convMul;
        const pal = resolvePalettes(curSt);
        const activePal = curSnap.dark ? pal.dark : pal.light;

        if (horizon) {
          try {
            horizon.draw(now, {
              dark: curSnap.dark,
              still,
              ambientIntensity: amb,
              reach: showConvAura ? (curSt.convAura === 'balanced' ? 0.56 : 0.38) : 0.72,
              prism: curSt.darkAuraStyle === 'neon' ? 1.0 : 0.80,
              surge: curSnap.anyRunning ? 0.45 : 0,
              spectrum: curSt.accentTone === 'mono' ? 'mono' : (curSt.darkAuraStyle === 'neon' ? 'neon' : (pal.dark.spectrum || 'default')),
            });
          } catch { /* ignore */ }
        }

        if (glyphField && waveField) {
          try {
            waveField.advance?.(dtSec, 12);
            let auraStrength = 0;
            if (auraPtr.active) {
              const age = now - auraPtr.lastAt;
              if (age >= 1200) auraPtr.active = false;
              else auraStrength = (age <= 700 ? 1 : (1200 - age) / 500) * ambBase;
            }
            glyphField.draw?.(now, {
              dark: curSnap.dark,
              spectrum: curSt.accentTone === 'mono' ? 'mono' : (pal.dark.spectrum || 'default'),
              ink: activePal.rippleInkRgb,
              wave: activePal.rippleWaveRgb,
              fontFamily: 'ui-monospace, Consolas, monospace',
              ambientIntensity: Math.min(1, 0.5 + 0.5 * ambBase) * wpMul,
              alphaScale: 0.92,
              nebulaLiftScale: 0.92,
              auraLiftScale: 0.90,
              prismStrength: (curSt.darkAuraStyle === 'neon' ? 1.15 : 0.92) * ambBase,
              aura: auraStrength > 0.01
                ? { x: auraPtr.x, y: auraPtr.y, radius: 230, strength: auraStrength, active: true }
                : { x: 0, y: 0, radius: 220, strength: 0, active: false },
              auraPhase: now * 0.00055,
            }, still);
          } catch { /* ignore */ }
        }
      };

      rafId = requestAnimationFrame(draw);

      return () => {
        disposed = true;
        burstRef.current = null;
        if (rafId) cancelAnimationFrame(rafId);
        ro?.disconnect();
        unsubLiftoff();
        window.removeEventListener('pointermove', onPointerMove);
        document.documentElement?.removeEventListener('mouseleave', onPointerLeave);
        window.removeEventListener('pointerdown', onPointerDown);
        try { horizon?.dispose?.(); } catch { /* ignore */ }
        try { glyphField?.dispose?.(); } catch { /* ignore */ }
      };
    }, [wantCanvas, showHeroAurora, showHeroRipple, showConvAura]);

    return h(
      'div',
      { className: 'op-hero-layer' },
      wantCanvas
        ? h(
            'div',
            { ref: wrapRef, className: 'op-stage-backdrop', 'aria-hidden': 'true' },
            (showHeroAurora || showConvAura) ? h('canvas', { ref: glowRef, className: 'op-horizon-canvas' }) : null,
            showHeroRipple ? h('canvas', { ref: glyphRef, className: 'op-matrix-canvas' }) : null,
            showHeroAurora && hero ? h(HeroPrismBeamSvg) : null
          )
        : null,
      children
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
  function MascotDockInner({ sessionId, useSession, s }) {
    const hostRef = React.useRef(null);
    const rigRef = React.useRef(null);
    const prevRunningRef = React.useRef(false);

    const running = typeof useSession === 'function' ? Boolean(useSession((st) => st?.running)) : false;
    React.useEffect(() => {
      runtime.setSessionRunning(sessionId, running);
      return () => runtime.setSessionRunning(sessionId, false);
    }, [sessionId, running]);

    const dirState = useModelDirectoryState(runtime, sessionId);
    const camp = detectModelCamp(dirState?.current?.model, dirState?.current?.provider);

    const mascotSpec = React.useMemo(() => {
      const api = loadVendor('mascot');
      if (api && typeof api.encodeMascotSpec === 'function') {
        return api.encodeMascotSpec({
          c: s.petClaude ? 1 : 0,
          k: s.petGemini ? 1 : 0,
          d: s.petCodex ? 1 : 0,
          w: s.petDeepSeek ? 1 : 0,
          minis: Boolean(s.petMiniPile),
        });
      }
      return 'quad';
    }, [s.petClaude, s.petGemini, s.petCodex, s.petDeepSeek, s.petMiniPile]);

    React.useEffect(() => {
      const el = hostRef.current;
      const mascotApi = loadVendor('mascot');
      if (!el || !mascotApi || typeof mascotApi.mountDualMascotStage !== 'function') return;
      if (mascotSpec === 'off') return;

      const rig = mascotApi.mountDualMascotStage(el, {
        camp,
        mascot: mascotSpec,
        quadEnabled: Boolean(s.petCodex || s.petDeepSeek),
        miniPileEnabled: Boolean(s.petMiniPile),
        streaming: running,
        reducedMotion: s.motionLevel === 'off',
        leftReserveWidth: 16,
        rightReserveWidth: 16,
      });
      rigRef.current = rig;

      const unsubRim = runtime.subscribeRim((rim) => {
        try {
          if (rim && rim.proximity > 0.02) {
            rigRef.current?.setRimLight?.({ active: true, localX: rim.x, strength: rim.proximity, toneKey: 'default', dark: rim.dark });
          } else {
            rigRef.current?.setRimLight?.(null);
          }
        } catch { /* ignore */ }
      });

      // Yield into peek mode whenever any DSH popup menu / listbox / periodic modal opens
      let lastYield = 'none';
      const syncMenuYield = () => {
        const hasOpenMenu = Boolean(document.querySelector('[role="menu"], [role="listbox"], .op-modal-backdrop'));
        const nextYield = hasOpenMenu ? 'peek' : 'none';
        if (nextYield === lastYield) return;
        lastYield = nextYield;
        try { rigRef.current?.setState?.({ yieldMode: nextYield }); } catch { /* ignore */ }
      };
      const mo = new MutationObserver(syncMenuYield);
      if (document.body) mo.observe(document.body, { childList: true, subtree: true });

      const onComposerInput = (e) => {
        if (!e.target?.closest?.('[data-composer-card]')) return;
        const txt = typeof e.target.value === 'string' ? e.target.value : (e.target.textContent || '');
        try { rigRef.current?.onUserType?.(txt); } catch { /* ignore */ }
      };
      document.addEventListener('input', onComposerInput, true);

      return () => {
        unsubRim();
        mo.disconnect();
        document.removeEventListener('input', onComposerInput, true);
        rigRef.current = null;
        try { rig?.dispose?.(); } catch { /* ignore */ }
        while (el.firstChild) el.removeChild(el.firstChild);
      };
    }, []);

    React.useEffect(() => {
      const rig = rigRef.current;
      if (!rig) return;
      try {
        rig.setState({
          camp,
          mascot: mascotSpec,
          miniPileEnabled: Boolean(s.petMiniPile),
          streaming: running,
          reducedMotion: s.motionLevel === 'off',
          leftReserveWidth: 16,
          rightReserveWidth: 16,
        });
        if (prevRunningRef.current && !running && typeof rig.notify === 'function') {
          rig.notify('streamDone', { error: false });
        }
      } catch { /* ignore */ }
      prevRunningRef.current = running;
    }, [camp, mascotSpec, s.petMiniPile, running, s.motionLevel]);

    if (mascotSpec === 'off') return null;

    return h(
      'div',
      {
        className: 'op-mascot-dock-wrap',
        'data-minis': s.petMiniPile ? '1' : '0',
        'aria-hidden': 'true',
      },
      h('div', { ref: hostRef, className: 'ag-cs-dual-stage' })
    );
  }

  return function MascotDockStage(props) {
    const snap = useStore(runtime);
    const s = snap.settings;
    if (!s.enabled || s.petStage === 'off') return null;
    if (!s.petClaude && !s.petGemini && !s.petCodex && !s.petDeepSeek && !s.petMiniPile) return null;
    return h(MascotDockInner, { ...props, s });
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
    const tier = isXHigh ? 'xhigh' : isHigh ? 'high' : 'std';

    const badgeRaw = model?.badge?.text;
    const badgeText = typeof badgeRaw === 'string'
      ? badgeRaw
      : (badgeRaw && typeof badgeRaw === 'object' ? (badgeRaw[snap.locale] || badgeRaw.en || badgeRaw.zh || '') : '');

    return h(
      'span',
      { className: 'op-model-label' },
      h(
        'span',
        { className: 'op-model-glyph', 'data-brand': brand, 'data-tier': tier, 'aria-hidden': 'true' },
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
