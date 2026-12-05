// Pure DOM, Canvas & CSS.highlights micro-controllers with lazy vendor loading, FPS governance, and zero-leak teardown.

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

/* ─── High-DPI Pointer-Tracking Composer Prism Rim (feeds Mascot rim-light) ─── */
function startComposerRimController(runtime) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {};
  let disposed = false;
  let px = -9999;
  let py = -9999;
  let ptrActive = false;
  let idleTimer = null;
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
      if (amb <= 0.01) return;

      const focused = card.matches(':focus-within');
      const running = snap.anyRunning;
      let gx = rect.width * 0.5;
      let gy = 0;
      let prox = 0;

      if (ptrActive) {
        const lx = px - rect.left + 1;
        const ly = py - rect.top + 1;
        const dx = Math.max(0, Math.max(-lx, lx - rect.width));
        const dy = Math.max(0, Math.max(-ly, ly - rect.height));
        const dist = Math.hypot(dx, dy);
        prox = Math.max(0, 1 - dist / 240);
        gx = Math.max(0, Math.min(rect.width, lx));
        gy = Math.max(0, Math.min(rect.height, ly));
      } else if (running || focused) {
        gx = rect.width * (0.5 + 0.36 * Math.sin(now * 0.0014));
        gy = 0;
        prox = running ? 0.85 : 0.42;
      }

      if (prox <= 0.01) return;

      const cs = getComputedStyle(card);
      const rad = parseFloat(cs.borderRadius) || 18;
      const g = ctx.createRadialGradient(gx, gy, 4, gx, gy, 210);
      if (snap.dark) {
        g.addColorStop(0, `rgba(255, 255, 255, ${(0.86 * prox * amb).toFixed(3)})`);
        g.addColorStop(0.24, `rgba(92, 198, 252, ${(0.72 * prox * amb).toFixed(3)})`);
        g.addColorStop(0.54, `rgba(167, 139, 250, ${(0.44 * prox * amb).toFixed(3)})`);
        g.addColorStop(0.82, `rgba(234, 67, 53, ${(0.20 * prox * amb).toFixed(3)})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
      } else {
        g.addColorStop(0, `rgba(37, 99, 235, ${(0.60 * prox * amb).toFixed(3)})`);
        g.addColorStop(0.42, `rgba(124, 58, 237, ${(0.30 * prox * amb).toFixed(3)})`);
        g.addColorStop(0.75, `rgba(2, 132, 199, ${(0.16 * prox * amb).toFixed(3)})`);
        g.addColorStop(1, 'rgba(37, 99, 235, 0)');
      }
      ctx.strokeStyle = g;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      if (typeof ctx.roundRect === 'function') {
        ctx.roundRect(1, 1, rect.width, rect.height, rad);
      } else {
        ctx.rect(1, 1, rect.width, rect.height);
      }
      ctx.stroke();

      if (!primaryRim) {
        primaryRim = { x: gx, y: gy, width: rect.width, proximity: prox, dark: snap.dark };
      }
    });

    runtime.publishRimState(primaryRim);
    if (snap.anyRunning && !document.hidden && cards.length > 0) {
      schedule();
    }
  };

  const schedule = () => {
    if (!disposed && !raf) raf = requestAnimationFrame(drawAll);
  };

  const onMove = (e) => {
    px = e.clientX;
    py = e.clientY;
    ptrActive = true;
    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { ptrActive = false; schedule(); }, 2200);
    schedule();
  };
  const onLeave = () => {
    ptrActive = false;
    px = -9999;
    py = -9999;
    schedule();
  };
  const onFocus = () => schedule();
  const unsub = runtime.subscribe(() => schedule());

  window.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('pointerleave', onLeave, { passive: true });
  document.addEventListener('focusin', onFocus, { passive: true });
  document.addEventListener('focusout', onFocus, { passive: true });
  schedule();

  return () => {
    disposed = true;
    unsub();
    if (raf) cancelAnimationFrame(raf);
    if (idleTimer) clearTimeout(idleTimer);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('focusin', onFocus);
    document.removeEventListener('focusout', onFocus);
    document.querySelectorAll('.op-composer-rim-cv').forEach((n) => n.remove());
    runtime.publishRimState(null);
  };
}

/* ─── Conic Liftoff Shockwave + User Message Bubble Caustic Sweep ─── */
function startLiftoffController(runtime) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {};
  let disposed = false;
  let veil = null;
  let mo = null;
  let lastBubble = null;
  let lastSendAt = 0;
  const timers = new Set();

  const isReduced = () => {
    const s = runtime.getSnapshot().settings;
    if (s.motionLevel === 'off') return true;
    if (s.ignoreReducedMotion) return false;
    try { return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches); } catch { return false; }
  };

  const spawnRingAtCard = (card) => {
    if (disposed || isReduced() || !card || !document.body) return;
    const rect = card.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 12) return;
    if (!veil || !veil.isConnected) {
      veil = document.createElement('div');
      veil.className = 'op-liftoff-veil';
      veil.setAttribute('aria-hidden', 'true');
      document.body.appendChild(veil);
    }
    const ring = document.createElement('div');
    ring.className = 'op-liftoff-ring';
    ring.style.left = `${Math.round(rect.left + rect.width * 0.5)}px`;
    ring.style.top = `${Math.round(rect.top + 8)}px`;
    veil.appendChild(ring);
    const tid = setTimeout(() => {
      timers.delete(tid);
      try { ring.remove(); } catch { /* ignore */ }
    }, 580);
    timers.add(tid);
  };

  const fireSend = (card) => {
    lastSendAt = Date.now();
    spawnRingAtCard(card);
    runtime.triggerLiftoff();
  };

  const onClick = (e) => {
    const btn = e.target?.closest?.('[data-composer-card] button');
    if (!btn || btn.disabled || btn.hasAttribute('aria-haspopup')) return;
    if (btn.querySelector('svg[viewBox="0 0 16 16"] > rect')) return;
    const card = btn.closest('[data-composer-card]');
    if (card) fireSend(card);
  };

  const onKeyDown = (e) => {
    if (e.key !== 'Enter' || e.shiftKey || e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
    const card = e.target?.closest?.('[data-composer-card]');
    if (!card || !e.target?.closest?.('[contenteditable="true"], textarea')) return;
    const text = (e.target.textContent || e.target.value || '').trim();
    if (text) fireSend(card);
  };

  if (typeof MutationObserver === 'function' && document.body) {
    mo = new MutationObserver(() => {
      if (disposed || isReduced()) return;
      if (Date.now() - lastSendAt > 2400) return;
      const bubbles = document.querySelectorAll('[data-chat-flow-kind="user"] [data-message-bubble]');
      const newest = bubbles.length > 0 ? bubbles[bubbles.length - 1] : null;
      if (newest && newest !== lastBubble && !newest.hasAttribute('data-op-caustic')) {
        lastBubble = newest;
        newest.setAttribute('data-op-caustic', '1');
        const tid = setTimeout(() => {
          timers.delete(tid);
          try { newest.removeAttribute('data-op-caustic'); } catch { /* ignore */ }
        }, 950);
        timers.add(tid);
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  document.addEventListener('click', onClick, true);
  document.addEventListener('keydown', onKeyDown, true);
  return () => {
    disposed = true;
    document.removeEventListener('click', onClick, true);
    document.removeEventListener('keydown', onKeyDown, true);
    try { mo?.disconnect(); } catch { /* ignore */ }
    for (const t of timers) clearTimeout(t);
    timers.clear();
    try { veil?.remove(); } catch { /* ignore */ }
  };
}

/* ─── Five-Stage Velvet Ink-Fade Streaming (Native CSS.highlights) ─── */
function startVelvetStreamController(runtime) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {};
  if (typeof CSS === 'undefined' || !CSS.highlights || typeof Highlight !== 'function') return () => {};

  let disposed = false;
  let mo = null;
  let raf = 0;
  let lastPaint = 0;
  const STAGES = 5;
  const DURATION_MS = 320;
  const STEP_MS = 56;
  const MAX_RANGES = 48;
  const hlNames = [0, 1, 2, 3, 4].map((i) => `op-stream-f${i}`);
  const buckets = hlNames.map(() => new Highlight());
  const seenLen = new WeakMap();
  const entries = [];

  const isReduced = () => {
    const s = runtime.getSnapshot().settings;
    if (s.motionLevel === 'off') return true;
    if (s.ignoreReducedMotion) return false;
    try { return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches); } catch { return false; }
  };

  const clearAll = () => {
    entries.length = 0;
    for (let i = 0; i < STAGES; i++) {
      buckets[i].clear();
      try { CSS.highlights.delete(hlNames[i]); } catch { /* ignore */ }
    }
  };

  const ensureRegistered = () => {
    for (let i = 0; i < STAGES; i++) {
      if (!CSS.highlights.has(hlNames[i])) CSS.highlights.set(hlNames[i], buckets[i]);
    }
  };

  const scanTextNodes = () => {
    const s = runtime.getSnapshot().settings;
    if (!s.enabled || !s.velvetStream || isReduced()) {
      clearAll();
      return;
    }
    const proseSolid = s.rainbowMode === 'off' || s.rainbowMode === 'headings';
    const roots = proseSolid
      ? document.querySelectorAll('[data-chat-flow-kind="assistant-step"] [data-streaming="true"]')
      : document.querySelectorAll('[data-chat-flow-kind="assistant-step"] [data-streaming="true"] [data-variant="think"]');
    if (!roots || roots.length === 0) return;

    const now = performance.now();
    for (const root of roots) {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (!node.data || !node.parentElement) continue;
        if (node.parentElement.closest('pre, code, script, style, svg')) continue;
        const len = node.data.length;
        const prev = seenLen.get(node);
        if (prev === undefined) {
          seenLen.set(node, len);
          if (len > 0 && entries.length < MAX_RANGES) entries.push({ node, start: 0, end: len, at: now });
        } else if (len > prev) {
          seenLen.set(node, len);
          if (entries.length < MAX_RANGES) entries.push({ node, start: prev, end: len, at: now });
        }
      }
    }
  };

  const tick = (now) => {
    raf = 0;
    if (disposed || document.hidden) return;
    if (now - lastPaint < STEP_MS && entries.length > 0) {
      raf = requestAnimationFrame(tick);
      return;
    }
    lastPaint = now;
    for (let i = 0; i < STAGES; i++) buckets[i].clear();
    let writeIdx = 0;
    for (let i = 0; i < entries.length; i++) {
      const item = entries[i];
      if (!item.node.isConnected) continue;
      const age = now - item.at;
      if (age >= DURATION_MS) continue;
      const stage = Math.min(STAGES - 1, Math.floor((age / DURATION_MS) * STAGES));
      const maxLen = item.node.data.length;
      if (item.start >= maxLen) continue;
      try {
        const r = document.createRange();
        r.setStart(item.node, item.start);
        r.setEnd(item.node, Math.min(item.end, maxLen));
        buckets[stage].add(r);
        entries[writeIdx++] = item;
      } catch { /* ignore */ }
    }
    entries.length = writeIdx;
    if (writeIdx > 0) {
      ensureRegistered();
      raf = requestAnimationFrame(tick);
    } else {
      for (let i = 0; i < STAGES; i++) {
        try { CSS.highlights.delete(hlNames[i]); } catch { /* ignore */ }
      }
    }
  };

  const schedule = () => {
    if (disposed || raf) return;
    scanTextNodes();
    if (entries.length > 0) raf = requestAnimationFrame(tick);
  };

  if (typeof MutationObserver === 'function' && document.body) {
    mo = new MutationObserver(() => schedule());
    mo.observe(document.body, { childList: true, characterData: true, subtree: true });
  }
  const unsub = runtime.subscribe(() => schedule());

  return () => {
    disposed = true;
    unsub();
    if (raf) cancelAnimationFrame(raf);
    try { mo?.disconnect(); } catch { /* ignore */ }
    clearAll();
  };
}

/* ─── Fluid Smooth Caret for DSH Composer Editor (IME & Command Chip Safe) ─── */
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
    mirrorDiv.textContent = ta.value.slice(0, pos);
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
    const r = rects.length > 0 ? rects[0] : range.getBoundingClientRect();
    if (!r || (r.width === 0 && r.height === 0)) {
      const box = el.getBoundingClientRect();
      const cs = getComputedStyle(el);
      return {
        x: box.left + (parseFloat(cs.paddingLeft) || 0),
        y: box.top + (parseFloat(cs.paddingTop) || 0),
        h: Math.max(15, Math.min(28, parseFloat(cs.lineHeight) || 20)),
      };
    }
    return { x: r.left, y: r.top, h: Math.max(15, Math.min(28, r.height || 18)) };
  };

  const update = (isTyping) => {
    raf = 0;
    const el = document.activeElement;
    if (!el || !el.closest?.('[data-composer-card]')) { hide(); return; }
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

/* ─── Fluent Pointer-Follow Reveal Across Menus, Trees, Dockkit & Cards ─── */
function startPointerReveal() {
  if (typeof document === 'undefined') return () => {};
  const SEL = [
    '[role="menu"] [role="menuitem"]',
    '[role="menu"] [role="menuitemradio"]',
    '[role="menu"] [role="menuitemcheckbox"]',
    '[role="listbox"] [role="option"]',
    '[role="tree"] [role="treeitem"]',
    '[data-sidebar-scrollport] nav button',
    '[data-slot="sidebar.settings"] button',
    '[data-dockkit-strip] [role="tab"]',
    '[data-sidebar-right-guide-entry]',
    '[data-files-row]',
    '[data-files-navigator-row]',
    '.op-preset-card',
  ].join(', ');

  let current = null;
  const clearCurrent = () => {
    if (current) {
      current.removeAttribute('data-op-reveal');
      current.style.removeProperty('--op-rx');
      current.style.removeProperty('--op-ry');
      current = null;
    }
  };
  const onMove = (e) => {
    const el = e.target?.closest?.(SEL) || null;
    if (current && current !== el) clearCurrent();
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--op-rx', `${Math.round(e.clientX - r.left)}px`);
    el.style.setProperty('--op-ry', `${Math.round(e.clientY - r.top)}px`);
    if (current !== el) {
      el.setAttribute('data-op-reveal', '1');
      current = el;
    }
  };
  document.addEventListener('pointermove', onMove, { passive: true });
  document.addEventListener('pointerleave', clearCurrent, { passive: true });
  return () => {
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerleave', clearCurrent);
    clearCurrent();
  };
}

/* ─── Banner-Integrated Long Code Block Fold Pill (DSH-Native) ─── */
function startCodeFoldController(runtime, t) {
  if (typeof document === 'undefined' || typeof window === 'undefined') return () => {};
  let disposed = false;
  let mo = null;
  let raf = 0;
  const MIN_LINES = 28;

  const syncAll = () => {
    raf = 0;
    if (disposed) return;
    const s = runtime.getSnapshot().settings;
    const active = s.enabled && s.codeFold;

    const banners = document.querySelectorAll('[data-code-block-banner]');
    for (const banner of banners) {
      const wrap = banner.parentElement;
      const content = wrap?.parentElement?.querySelector?.('[data-code-block-content]') || wrap?.querySelector?.('[data-code-block-content]');
      const container = content?.parentElement;
      const pre = content?.querySelector?.('pre');
      const actions = banner.lastElementChild;
      const existingBtn = banner.querySelector('.op-code-fold-btn');

      if (!active || !container || !pre || !actions || banner.closest('[data-streaming="true"]')) {
        if (existingBtn) existingBtn.remove();
        if (container) container.removeAttribute('data-op-code-folded');
        continue;
      }

      const lineNodes = pre.querySelectorAll('.line').length;
      const lineCount = lineNodes > 0 ? lineNodes : (pre.textContent || '').split('\n').length;
      if (lineCount < MIN_LINES) {
        if (existingBtn) existingBtn.remove();
        container.removeAttribute('data-op-code-folded');
        continue;
      }

      const folded = container.getAttribute('data-op-code-folded') === '1';
      const label = (folded ? t('code.expand') : t('code.fold')).replace('{n}', String(lineCount));

      if (existingBtn) {
        if (existingBtn.textContent !== label) existingBtn.textContent = label;
        existingBtn.setAttribute('aria-expanded', String(!folded));
      } else {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'op-code-fold-btn';
        btn.textContent = label;
        btn.setAttribute('aria-expanded', String(!folded));
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const isNow = container.getAttribute('data-op-code-folded') === '1';
          if (isNow) {
            container.removeAttribute('data-op-code-folded');
            btn.textContent = t('code.fold').replace('{n}', String(lineCount));
            btn.setAttribute('aria-expanded', 'true');
          } else {
            container.setAttribute('data-op-code-folded', '1');
            btn.textContent = t('code.expand').replace('{n}', String(lineCount));
            btn.setAttribute('aria-expanded', 'false');
          }
        });
        actions.insertBefore(btn, actions.firstChild);
      }
    }
  };

  const schedule = () => {
    if (disposed || raf) return;
    raf = requestAnimationFrame(syncAll);
  };

  if (typeof MutationObserver === 'function' && document.body) {
    mo = new MutationObserver(() => schedule());
    mo.observe(document.body, { childList: true, subtree: true });
  }
  const unsub = runtime.subscribe(() => schedule());
  schedule();

  return () => {
    disposed = true;
    unsub();
    if (raf) cancelAnimationFrame(raf);
    try { mo?.disconnect(); } catch { /* ignore */ }
    document.querySelectorAll('.op-code-fold-btn').forEach((b) => b.remove());
    document.querySelectorAll('[data-op-code-folded]').forEach((el) => el.removeAttribute('data-op-code-folded'));
  };
}
