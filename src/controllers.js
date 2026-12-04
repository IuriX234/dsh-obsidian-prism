// Pure DOM & Canvas micro-controllers with lazy vendor loading, FPS governance, and zero-leak teardown.

function getFrameIntervalMs(targetFps, perfMode) {
  if (perfMode === 'performance') return 1000 / 45;
  if (targetFps === '60') return 1000 / 60;
  if (targetFps === '120') return 1000 / 120;
  if (targetFps === '180') return 1000 / 180;
  return 0;
}

function detectWallpaperPlugin() {
  if (typeof document === 'undefined' || !document.body) return false;
  try {
    const cs = getComputedStyle(document.body);
    const mat = cs.getPropertyValue('--wallpaper-mat');
    if (mat && mat.trim() !== '') return true;
    const bgImg = cs.backgroundImage || '';
    if (bgImg && bgImg !== 'none' && /url\(/i.test(bgImg)) return true;
  } catch { /* ignore */ }
  return false;
}

function startWindowSleepMonitor() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {};
  const root = document.documentElement;
  const sync = (blurred) => {
    const sleep = Boolean(document.hidden || blurred);
    if (sleep) root.setAttribute('data-ag-cs-win-blur', '1');
    else root.removeAttribute('data-ag-cs-win-blur');
  };
  let blurred = typeof document.hasFocus === 'function' ? !document.hasFocus() : false;
  sync(blurred);
  const onBlur = () => { blurred = true; sync(true); };
  const onFocus = () => { blurred = false; sync(false); };
  const onVis = () => sync(blurred);
  window.addEventListener('blur', onBlur, { passive: true });
  window.addEventListener('focus', onFocus, { passive: true });
  document.addEventListener('visibilitychange', onVis, { passive: true });
  return () => {
    window.removeEventListener('blur', onBlur);
    window.removeEventListener('focus', onFocus);
    document.removeEventListener('visibilitychange', onVis);
    root.removeAttribute('data-ag-cs-win-blur');
  };
}

/* ─── Daylight Crystal Prism Bar Controller (vendor/crystal-prism-core.js) ─── */
function startCrystalPrismBarController(runtime) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {};
  const crystalCore = loadVendor('crystal');
  if (!crystalCore || typeof crystalCore.mountCrystalPrismBar !== 'function') return () => {};

  const mounted = new Map();
  let rafId = 0;
  let lastTick = 0;
  let disposed = false;

  const isReduced = () => {
    const s = runtime.getSnapshot().settings;
    if (s.motionLevel === 'off') return true;
    if (s.ignoreReducedMotion) return false;
    try { return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches); } catch { return false; }
  };

  const scan = () => {
    if (disposed) return;
    const cards = document.querySelectorAll('[data-composer-card]');
    const alive = new Set();
    cards.forEach((card) => {
      alive.add(card);
      if (mounted.has(card)) return;
      const cv = document.createElement('canvas');
      cv.className = 'op-crystal-bar-cv';
      cv.setAttribute('aria-hidden', 'true');
      card.appendChild(cv);
      const inst = crystalCore.mountCrystalPrismBar(cv, {
        reduceMotion: isReduced(),
        getState: () => {
          const snap = runtime.getSnapshot();
          const st = snap.settings;
          const amb = Math.max(0, Math.min(1, Number(st.ambientIntensity || 100) / 100));
          return {
            isDark: snap.dark,
            prismStrength: st.darkAuraStyle === 'neon' ? 1.15 : 1,
            accentTone: st.accentTone,
            ambientIntensity: amb,
            hideLock: true,
            fillRatio: -1,
          };
        },
      });
      if (inst) {
        try { inst.wake?.(); } catch { /* ignore */ }
        mounted.set(card, { cv, inst });
      } else cv.remove();
    });
    for (const [card, entry] of [...mounted.entries()]) {
      if (!alive.has(card) || !card.isConnected) {
        try { entry.inst.dispose(); } catch { /* ignore */ }
        try { entry.cv.remove(); } catch { /* ignore */ }
        mounted.delete(card);
      }
    }
  };

  const onPointerMove = (e) => {
    for (const { inst } of mounted.values()) {
      try { inst.setPointerClient?.(e.clientX, e.clientY); } catch { /* ignore */ }
    }
  };

  const tick = (now) => {
    if (disposed) return;
    rafId = requestAnimationFrame(tick);
    if (document.hidden) return;
    const st = runtime.getSnapshot().settings;
    const minDt = getFrameIntervalMs(st.targetFps, st.performanceMode);
    if (minDt > 0 && now - lastTick < minDt - 1) return;
    const dt = lastTick ? Math.min(0.1, (now - lastTick) / 1000) : 0.016;
    lastTick = now;
    for (const { inst } of mounted.values()) {
      try { inst.step?.(dt); } catch { /* ignore */ }
    }
  };

  scan();
  const mo = new MutationObserver(() => scan());
  mo.observe(document.body, { childList: true, subtree: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  rafId = requestAnimationFrame(tick);

  return () => {
    disposed = true;
    if (rafId) cancelAnimationFrame(rafId);
    mo.disconnect();
    window.removeEventListener('pointermove', onPointerMove);
    for (const { cv, inst } of mounted.values()) {
      try { inst.dispose(); } catch { /* ignore */ }
      try { cv.remove(); } catch { /* ignore */ }
    }
    mounted.clear();
  };
}

/* ─── Composer Card Pointer-Tracking Spectral Rim (also feeds Mascot rim-light) ─── */
function startComposerRimController(runtime) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {};
  let disposed = false;
  let px = -9999;
  let py = -9999;
  let raf = 0;
  let lastDraw = 0;
  const canvases = new WeakMap();

  const ensureCanvas = (card) => {
    let cv = canvases.get(card);
    if (cv && cv.isConnected) return cv;
    cv = document.createElement('canvas');
    cv.className = 'op-composer-rim-cv';
    cv.setAttribute('aria-hidden', 'true');
    card.appendChild(cv);
    canvases.set(card, cv);
    return cv;
  };

  const drawAll = (now) => {
    raf = 0;
    if (disposed || document.hidden) return;
    const snap = runtime.getSnapshot();
    const st = snap.settings;
    const minDt = getFrameIntervalMs(st.targetFps, st.performanceMode);
    if (minDt > 0 && now - lastDraw < minDt - 1) {
      raf = requestAnimationFrame(drawAll);
      return;
    }
    lastDraw = now;
    const amb = Math.max(0, Math.min(1, Number(st.ambientIntensity || 100) / 100));
    const cards = document.querySelectorAll('[data-composer-card]');
    let primaryRim = null;

    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      if (rect.width < 40 || rect.height < 24) return;
      const cv = ensureCanvas(card);
      const dpr = Math.min(window.devicePixelRatio || 1, st.performanceMode === 'performance' ? 1 : 2);
      const w = Math.round((rect.width + 2) * dpr);
      const h = Math.round((rect.height + 2) * dpr);
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
      }
      const ctx = cv.getContext('2d');
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width + 2, rect.height + 2);

      const lx = px - rect.left + 1;
      const ly = py - rect.top + 1;
      const dx = Math.max(0, Math.max(-lx, lx - rect.width));
      const dy = Math.max(0, Math.max(-ly, ly - rect.height));
      const dist = Math.hypot(dx, dy);
      const prox = Math.max(0, 1 - dist / 220);
      if (prox <= 0.01 || amb <= 0.01) return;

      const cs = getComputedStyle(card);
      const rad = parseFloat(cs.borderRadius) || 18;
      const g = ctx.createRadialGradient(lx, ly, 4, lx, ly, 190);
      if (snap.dark) {
        g.addColorStop(0, `rgba(147, 197, 253, ${(0.78 * prox * amb).toFixed(3)})`);
        g.addColorStop(0.35, `rgba(167, 139, 250, ${(0.44 * prox * amb).toFixed(3)})`);
        g.addColorStop(0.7, `rgba(56, 189, 248, ${(0.18 * prox * amb).toFixed(3)})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
      } else {
        g.addColorStop(0, `rgba(37, 99, 235, ${(0.56 * prox * amb).toFixed(3)})`);
        g.addColorStop(0.4, `rgba(124, 58, 237, ${(0.28 * prox * amb).toFixed(3)})`);
        g.addColorStop(1, 'rgba(37, 99, 235, 0)');
      }
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(1, 1, rect.width, rect.height, rad);
      } else {
        ctx.rect(1, 1, rect.width, rect.height);
      }
      ctx.stroke();

      if (!primaryRim) {
        primaryRim = { x: lx, y: ly, width: rect.width, proximity: prox, dark: snap.dark };
      }
    });

    runtime.publishRimState(primaryRim);
  };

  const schedule = () => {
    if (!disposed && !raf) raf = requestAnimationFrame(drawAll);
  };

  const onMove = (e) => {
    px = e.clientX;
    py = e.clientY;
    schedule();
  };
  const onLeave = () => {
    px = -9999;
    py = -9999;
    schedule();
  };

  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerleave', onLeave, { passive: true });
  return () => {
    disposed = true;
    if (raf) cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerleave', onLeave);
    document.querySelectorAll('.op-composer-rim-cv').forEach((n) => n.remove());
    runtime.publishRimState(null);
  };
}

/* ─── Conic Liftoff Shockwave on Submit ─── */
function startLiftoffController(runtime) {
  if (typeof document === 'undefined') return () => {};
  const fire = (x, y) => {
    runtime.triggerLiftoff();
    const ring = document.createElement('div');
    ring.className = 'op-liftoff-pulse';
    ring.style.left = `${Math.round(x)}px`;
    ring.style.top = `${Math.round(y)}px`;
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 680);
  };

  const onClick = (e) => {
    const btn = e.target?.closest?.('[data-composer-card] button[type="submit"], [data-composer-card] button[aria-label*="Send"], [data-composer-card] button[aria-label*="发送"]');
    if (!btn || btn.disabled) return;
    const r = btn.getBoundingClientRect();
    fire(r.left + r.width / 2, r.top + r.height / 2);
  };

  const onKeyDown = (e) => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
    const card = e.target?.closest?.('[data-composer-card]');
    if (!card) return;
    const btn = card.querySelector('button[type="submit"], button[aria-label*="Send"], button[aria-label*="发送"]');
    if (!btn || btn.disabled) return;
    const r = btn.getBoundingClientRect();
    fire(r.left + r.width / 2, r.top + r.height / 2);
  };

  document.addEventListener('click', onClick, true);
  document.addEventListener('keydown', onKeyDown, true);
  return () => {
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('keydown', onKeyDown, true);
    document.querySelectorAll('.op-liftoff-pulse').forEach((n) => n.remove());
  };
}

/* ─── Fluid Smooth Caret for DSH Composer Editor ─── */
function startSmoothCaretController() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {};
  const caret = document.createElement('div');
  caret.className = 'op-smooth-caret';
  caret.setAttribute('aria-hidden', 'true');
  document.body.appendChild(caret);

  let activeEl = null;
  let typingTimer = null;
  let raf = 0;
  let mirrorDiv = null;

  const hide = () => {
    caret.setAttribute('data-visible', '0');
    if (activeEl) {
      activeEl.removeAttribute('data-op-smooth-caret-active');
      activeEl = null;
    }
  };

  const measureTextarea = (ta) => {
    if (!mirrorDiv) {
      mirrorDiv = document.createElement('div');
      mirrorDiv.style.cssText = 'position:fixed;left:-9999px;top:-9999px;visibility:hidden;white-space:pre-wrap;word-wrap:break-word;overflow-wrap:break-word;pointer-events:none;';
      document.body.appendChild(mirrorDiv);
    }
    const cs = getComputedStyle(ta);
    const props = ['fontFamily', 'fontSize', 'fontWeight', 'lineHeight', 'letterSpacing', 'paddingTop', 'paddingRight', 'paddingBottom', 'paddingLeft', 'borderTopWidth', 'borderLeftWidth', 'boxSizing', 'textTransform', 'tabSize'];
    for (const p of props) mirrorDiv.style[p] = cs[p];
    mirrorDiv.style.width = `${ta.clientWidth}px`;
    const pos = ta.selectionEnd ?? 0;
    const before = ta.value.slice(0, pos);
    mirrorDiv.textContent = before;
    const span = document.createElement('span');
    span.textContent = ta.value.slice(pos, pos + 1) || '\u200b';
    mirrorDiv.appendChild(span);
    const rect = ta.getBoundingClientRect();
    const x = rect.left + span.offsetLeft - ta.scrollLeft;
    const y = rect.top + span.offsetTop - ta.scrollTop;
    const lh = parseFloat(cs.lineHeight) || (parseFloat(cs.fontSize) || 14) * 1.4;
    return { x, y, h: Math.max(15, Math.min(28, lh)) };
  };

  const measureContentEditable = (el) => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || !sel.isCollapsed) return null;
    const range = sel.getRangeAt(0).cloneRange();
    if (!el.contains(range.startContainer)) return null;
    const rects = range.getClientRects();
    let r = rects.length > 0 ? rects[0] : range.getBoundingClientRect();
    if (!r || (r.width === 0 && r.height === 0)) {
      const box = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      const pl = parseFloat(cs.paddingLeft) || 0;
      const pt = parseFloat(cs.paddingTop) || 0;
      const lh = parseFloat(cs.lineHeight) || 20;
      return { x: box.left + pl, y: box.top + pt, h: Math.max(15, Math.min(28, lh)) };
    }
    return { x: r.left, y: r.top, h: Math.max(15, Math.min(28, r.height || 18)) };
  };

  const update = (isTyping) => {
    raf = 0;
    const el = document.activeElement;
    const inComposer = el && el.closest?.('[data-composer-card]');
    if (!inComposer) { hide(); return; }
    // Respect DSH Lexical IME composition and selected command chips
    if (el.hasAttribute?.('data-composer-composing') || el.hasAttribute?.('data-composer-chip-selected')) {
      hide();
      return;
    }
    const isTa = el.tagName === 'TEXTAREA';
    const isCe = el.getAttribute?.('contenteditable') === 'true';
    if (!isTa && !isCe) { hide(); return; }
    if (isTa && el.selectionStart !== el.selectionEnd) { hide(); return; }

    const pt = isTa ? measureTextarea(el) : measureContentEditable(el);
    if (!pt) { hide(); return; }

    const bounds = el.getBoundingClientRect();
    if (pt.y < bounds.top - 4 || pt.y > bounds.bottom + 4) { hide(); return; }

    if (activeEl && activeEl !== el) activeEl.removeAttribute('data-op-smooth-caret-active');
    activeEl = el;
    el.setAttribute('data-op-smooth-caret-active', '1');
    caret.style.transform = `translate3d(${Math.round(pt.x)}px, ${Math.round(pt.y)}px, 0)`;
    caret.style.height = `${Math.round(pt.h)}px`;
    caret.setAttribute('data-visible', '1');
    if (isTyping) {
      caret.setAttribute('data-typing', '1');
      if (typingTimer) clearTimeout(typingTimer);
      typingTimer = setTimeout(() => caret.removeAttribute('data-typing'), 360);
    }
  };

  const queue = (typing) => {
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => update(typing));
  };

  const onInput = () => queue(true);
  const onSel = () => queue(false);
  const onFocusOut = () => hide();

  document.addEventListener('input', onInput, true);
  document.addEventListener('keyup', onSel, true);
  document.addEventListener('pointerup', onSel, true);
  document.addEventListener('selectionchange', onSel, true);
  document.addEventListener('focusout', onFocusOut, true);
  window.addEventListener('scroll', onSel, true);

  return () => {
    if (raf) cancelAnimationFrame(raf);
    if (typingTimer) clearTimeout(typingTimer);
    document.removeEventListener('input', onInput, true);
    document.removeEventListener('keyup', onSel, true);
    document.removeEventListener('pointerup', onSel, true);
    document.removeEventListener('selectionchange', onSel, true);
    document.removeEventListener('focusout', onFocusOut, true);
    window.removeEventListener('scroll', onSel, true);
    hide();
    caret.remove();
    if (mirrorDiv) mirrorDiv.remove();
  };
}

/* ─── 4-Tier Damped-Spring Motion Binder (vendor/motion-engine.js) ─── */
function startMotionEngineController(runtime) {
  if (typeof document === 'undefined') return () => {};
  const motion = loadVendor('motion');
  if (!motion || typeof motion.bindMicroInteractions !== 'function') return () => {};
  const binding = motion.bindMicroInteractions(document, {
    motionTier: () => runtime.getSnapshot().settings.motionLevel,
    reducedMotion: () => {
      const s = runtime.getSnapshot().settings;
      if (s.motionLevel === 'off') return true;
      if (s.ignoreReducedMotion) return false;
      try { return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches); } catch { return false; }
    },
  });
  return () => {
    try { binding?.unbind?.(); } catch { /* ignore */ }
  };
}

/* ─── Fluent Pointer Reveal on Sidebar & Buttons ─── */
function startPointerReveal() {
  if (typeof document === 'undefined') return () => {};
  const SEL = '[data-sidebar-scrollport] button, .op-tel-pill, .op-preset-card';
  let current = null;
  const onMove = (e) => {
    const el = e.target?.closest?.(SEL) || null;
    if (current && current !== el) {
      current.removeAttribute('data-op-reveal-host');
      current = null;
    }
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--op-rx', `${Math.round(e.clientX - r.left)}px`);
    el.style.setProperty('--op-ry', `${Math.round(e.clientY - r.top)}px`);
    if (current !== el) {
      el.setAttribute('data-op-reveal-host', '1');
      current = el;
    }
  };
  const onLeave = () => {
    if (current) {
      current.removeAttribute('data-op-reveal-host');
      current = null;
    }
  };
  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', onLeave, { passive: true });
  return () => {
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerleave', onLeave);
    onLeave();
  };
}

/* ─── Long Code Block Auto-Fold ─── */
function startCodeFoldController(runtime, t) {
  if (typeof document === 'undefined') return () => {};
  const LINE_THRESHOLD = 26;
  const processed = new WeakSet();

  const scan = () => {
    const pres = document.querySelectorAll('[data-chat-flow] pre');
    pres.forEach((pre) => {
      if (processed.has(pre)) return;
      const text = pre.textContent || '';
      const lines = text.split('\n').length;
      if (lines <= LINE_THRESHOLD) return;
      processed.add(pre);
      pre.classList.add('op-code-folded');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'op-code-fold-btn';
      let folded = true;
      const syncLabel = () => {
        btn.textContent = folded
          ? t('code.expand').replace('{n}', String(lines - 14))
          : t('code.collapse');
      };
      syncLabel();
      btn.addEventListener('click', () => {
        folded = !folded;
        pre.classList.toggle('op-code-folded', folded);
        syncLabel();
      });
      pre.insertAdjacentElement('afterend', btn);
    });
  };

  let timer = null;
  const schedule = () => {
    if (timer) return;
    timer = setTimeout(() => { timer = null; scan(); }, 240);
  };

  scan();
  const mo = new MutationObserver(schedule);
  mo.observe(document.body, { childList: true, subtree: true });
  return () => {
    if (timer) clearTimeout(timer);
    mo.disconnect();
    document.querySelectorAll('.op-code-folded').forEach((n) => n.classList.remove('op-code-folded'));
    document.querySelectorAll('.op-code-fold-btn').forEach((n) => n.remove());
  };
}
