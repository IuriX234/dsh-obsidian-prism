// Live DSH Telemetry HUD & Lazy-Loaded 24-Node Shallow-Water Physical Context Vial (vendor/vial-core.js).

function formatCompactCount(n) {
  const v = Number(n) || 0;
  if (v >= 1e6) return `${(v / 1e6).toFixed(2)}M`;
  if (v >= 1e3) return `${(v / 1e3).toFixed(1)}K`;
  return String(Math.round(v));
}

function formatWindowShort(n) {
  const v = Number(n) || 0;
  if (v >= 1e6) return `${Math.round(v / 1e5) / 10}M`;
  if (v >= 1e3) return `${Math.round(v / 1e3)}K`;
  return String(v);
}

function formatExact(n) {
  return (Number(n) || 0).toLocaleString();
}

function formatDur(ms) {
  const v = Number(ms) || 0;
  if (v >= 1000) return `${(v / 1000).toFixed(2)}s`;
  return `${Math.round(v)}ms`;
}

function formatCachePct(cacheRead, billedIn) {
  if (!billedIn || billedIn <= 0) return null;
  return Math.min(100, Math.round((cacheRead / billedIn) * 100));
}

function detectModelCamp(modelId, providerId) {
  const s = `${modelId || ''} ${providerId || ''}`.toLowerCase();
  if (/deepseek|dsh|magpie.*deepseek/.test(s)) return 'deepseek';
  if (/claude|anthropic/.test(s)) return 'claude';
  if (/gemini|gemma|google/.test(s)) return 'gemini';
  if (/gpt|openai|o1|o3|o4|codex/.test(s)) return 'gpt';
  return 'deepseek';
}

function PortaledPopover({ open, anchorRef, onClose, widthPx, ariaLabel, children }) {
  const panelRef = React.useRef(null);
  const [pos, setPos] = React.useState(null);

  React.useLayoutEffect(() => {
    if (!open || !anchorRef.current) { setPos(null); return; }
    const updatePos = () => {
      const r = anchorRef.current?.getBoundingClientRect();
      if (!r) return;
      const vw = window.innerWidth || 1280;
      const w = widthPx || 300;
      const left = Math.max(12, Math.min(vw - w - 12, r.left + r.width / 2 - w / 2));
      const bottom = Math.max(12, (window.innerHeight || 720) - r.top + 8);
      setPos({ left, bottom, width: w });
    };
    updatePos();
    window.addEventListener('resize', updatePos, { passive: true });
    window.addEventListener('scroll', updatePos, true);
    return () => {
      window.removeEventListener('resize', updatePos);
      window.removeEventListener('scroll', updatePos, true);
    };
  }, [open, anchorRef, widthPx]);

  React.useEffect(() => {
    if (!open) return;
    const onDown = (e) => {
      if (panelRef.current?.contains(e.target) || anchorRef.current?.contains(e.target)) return;
      onClose();
    };
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('pointerdown', onDown, true);
    document.addEventListener('keydown', onKey, true);
    return () => {
      document.removeEventListener('pointerdown', onDown, true);
      document.removeEventListener('keydown', onKey, true);
    };
  }, [open, anchorRef, onClose]);

  if (!open || !pos) return null;
  const node = h(
    'div',
    {
      ref: panelRef,
      role: 'dialog',
      'aria-label': ariaLabel,
      className: 'op-popover',
      style: { left: `${pos.left}px`, bottom: `${pos.bottom}px`, width: `${pos.width}px` },
    },
    children
  );
  return ReactDOM && typeof ReactDOM.createPortal === 'function' && document.body
    ? ReactDOM.createPortal(node, document.body)
    : node;
}

function PhysicalWaterVialCanvas({ fill, maxTokens, ratios, streaming, isDark, camp, hoveredSlice, tip }) {
  const cvRef = React.useRef(null);
  const instRef = React.useRef(null);
  const stateRef = React.useRef({});

  stateRef.current = {
    isDark,
    camp,
    critical: fill >= 0.85,
    fill,
    maxTokens: maxTokens > 0 ? maxTokens : 128000,
    ratios,
    hoveredSlice,
    streaming,
  };

  React.useEffect(() => {
    const cv = cvRef.current;
    if (!cv) return;
    const vialCore = loadVendor('vial');
    if (!vialCore || typeof vialCore.mountPhysicalWaterVial !== 'function') return;
    const inst = vialCore.mountPhysicalWaterVial(cv, {
      fill,
      maxTokens: maxTokens > 0 ? maxTokens : 128000,
      isDark,
      streaming,
      getState: () => stateRef.current,
    });
    instRef.current = inst;
    let raf = 0;
    let last = performance.now();
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      try { inst?.step?.(dt); } catch { /* ignore */ }
    };
    raf = requestAnimationFrame(loop);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      try { inst?.dispose?.(); } catch { /* ignore */ }
      instRef.current = null;
    };
  }, []);

  React.useEffect(() => {
    try { instRef.current?.setLevel?.(fill); } catch { /* ignore */ }
    try { instRef.current?.setTheme?.(isDark); } catch { /* ignore */ }
  }, [fill, isDark]);

  return h(
    'div',
    {
      className: 'op-vial-canvas-wrap',
      title: tip,
      onPointerEnter: () => { try { instRef.current?.agitate?.(1.3); } catch { /* ignore */ } },
      onClick: () => { try { instRef.current?.agitate?.(2.2); } catch { /* ignore */ } },
    },
    h('canvas', { ref: cvRef, width: 96, height: 220, style: { width: '96px', height: '220px', display: 'block' } })
  );
}

function createTelemetryPills(ctx, runtime) {
  const t = createTranslator(ctx);

  function PrismActivityPill({ sessionId, useProjection, useSession }) {
    useStore(runtime);
    const running = typeof useSession === 'function' ? Boolean(useSession((s) => s?.running)) : false;
    React.useEffect(() => {
      runtime.setSessionRunning(sessionId, running);
      return () => runtime.setSessionRunning(sessionId, false);
    }, [sessionId, running]);

    const stats = typeof useProjection === 'function' ? useProjection('sessionStats') : undefined;
    const [open, setOpen] = React.useState(false);
    const anchorRef = React.useRef(null);

    const decodeMs = stats?.decodeMs ?? 0;
    const decodeTokens = stats?.decodeTokens ?? 0;
    const turns = stats?.turns ?? 0;
    const steps = stats?.steps ?? 0;
    const tps = decodeMs > 0 && decodeTokens > 0 ? `${(decodeTokens / (decodeMs / 1000)).toFixed(1)} tok/s` : null;

    const label = running
      ? (tps ? `${tps} · ${t('telemetry.streaming')}` : t('telemetry.streaming'))
      : steps > 0
        ? (tps || `${turns}${t('telemetry.turns')}/${steps}${t('telemetry.steps')}`)
        : t('telemetry.ready');

    const hasDetails = steps > 0 || (stats?.llmMs ?? 0) > 0 || tps !== null;

    return h(
      'span',
      { ref: anchorRef, className: 'op-tel-anchor', 'data-composer-stat': 'activity' },
      h(
        'button',
        {
          type: 'button',
          className: 'op-tel-pill',
          'aria-expanded': hasDetails ? String(open) : undefined,
          onClick: () => { if (hasDetails) setOpen((v) => !v); },
        },
        h('span', { className: running ? 'op-tel-dot running' : 'op-tel-dot' }),
        h('span', null, label),
        steps > 0 && tps ? h('span', { style: { opacity: 0.68 } }, `· ${turns}${t('telemetry.turns')}/${steps}${t('telemetry.steps')}`) : null
      ),
      h(
        PortaledPopover,
        { open: open && hasDetails, anchorRef, onClose: () => setOpen(false), widthPx: 270, ariaLabel: t('telemetry.speedTitle') },
        h('div', { className: 'op-pop-head' }, h('span', null, t('telemetry.speedTitle')), h('span', { style: { opacity: 0.72 } }, `${turns}${t('telemetry.turns')} · ${steps}${t('telemetry.steps')}`)),
        h(
          'dl',
          { className: 'op-pop-dl' },
          tps ? [h('dt', { key: 'a' }, t('telemetry.avgSpeed')), h('dd', { key: 'b' }, tps)] : null,
          (stats?.ttftSteps ?? 0) > 0 ? [h('dt', { key: 'c' }, t('telemetry.ttft')), h('dd', { key: 'd' }, formatDur(stats.ttftMs / stats.ttftSteps))] : null,
          (stats?.llmMs ?? 0) > 0 ? [h('dt', { key: 'e' }, t('telemetry.llmTime')), h('dd', { key: 'f' }, formatDur(stats.llmMs))] : null,
          (stats?.toolMs ?? 0) > 0 ? [h('dt', { key: 'g' }, t('telemetry.toolTime')), h('dd', { key: 'h' }, formatDur(stats.toolMs))] : null
        )
      )
    );
  }

  function PrismUsagePill({ useProjection }) {
    useStore(runtime);
    const usage = typeof useProjection === 'function' ? useProjection('tokenUsage') : undefined;
    const [open, setOpen] = React.useState(false);
    const anchorRef = React.useRef(null);

    const uncached = usage?.uncachedInputTokens ?? 0;
    const cacheRead = usage?.cacheReadTokens ?? 0;
    const cacheWrite = usage?.cacheWriteTokens ?? 0;
    const output = usage?.outputTokens ?? 0;
    const billedIn = uncached + cacheRead + cacheWrite;
    const total = billedIn + output;
    const cachePct = formatCachePct(cacheRead, billedIn);

    return h(
      'span',
      { ref: anchorRef, className: 'op-tel-anchor', 'data-composer-stat': 'usage' },
      h(
        'button',
        { type: 'button', className: 'op-tel-pill', 'aria-expanded': String(open), onClick: () => setOpen((v) => !v) },
        h('span', { style: { color: 'var(--op-primary, #2563EB)' } }, '◈'),
        h('span', null, `${formatCompactCount(total)} tok`),
        cachePct !== null ? h('span', { style: { opacity: 0.7 } }, `· ${cachePct}% ${t('telemetry.cache')}`) : null
      ),
      h(
        PortaledPopover,
        { open, anchorRef, onClose: () => setOpen(false), widthPx: 270, ariaLabel: t('telemetry.usageTitle') },
        h('div', { className: 'op-pop-head' }, h('span', null, t('telemetry.usageTitle')), h('span', { style: { opacity: 0.72 } }, `${formatExact(total)} tok`)),
        h(
          'dl',
          { className: 'op-pop-dl' },
          cachePct !== null ? [h('dt', { key: 'a' }, t('telemetry.cacheHit')), h('dd', { key: 'b' }, `${cachePct}%`)] : null,
          h('dt', null, t('telemetry.uncachedIn')), h('dd', null, formatExact(uncached)),
          h('dt', null, t('telemetry.cacheRead')), h('dd', null, formatExact(cacheRead)),
          cacheWrite > 0 ? [h('dt', { key: 'c' }, t('telemetry.cacheWrite')), h('dd', { key: 'd' }, formatExact(cacheWrite))] : null,
          h('dt', null, t('telemetry.output')), h('dd', null, formatExact(output))
        )
      )
    );
  }

  function PrismContextVialPill({ sessionId, useProjection, useSession }) {
    const snap = useStore(runtime);
    const running = typeof useSession === 'function' ? Boolean(useSession((s) => s?.running)) : false;
    const pressure = typeof useProjection === 'function' ? useProjection('contextPressure') : undefined;
    const breakdown = typeof useProjection === 'function' ? useProjection('contextBreakdown') : undefined;
    const dirState = useModelDirectoryState(runtime, sessionId);

    const [open, setOpen] = React.useState(false);
    const [hoveredSlice, setHoveredSlice] = React.useState(-1);
    const anchorRef = React.useRef(null);

    const used = pressure?.projectedTokens ?? pressure?.pressureTokens ?? 0;
    const maxTokens = pressure?.contextWindow ?? 128000;
    const fill = maxTokens > 0 ? Math.max(0, Math.min(1, used / maxTokens)) : 0;
    const pct = Math.round(fill * 100);
    const camp = detectModelCamp(dirState?.current?.model, dirState?.current?.provider);

    const sysT = breakdown?.systemTokens ?? 0;
    const msgT = breakdown?.messageTokens ?? 0;
    const toolT = breakdown?.toolsTokens ?? 0;
    const sumB = sysT + msgT + toolT;
    const ratios = sumB > 0 ? [sysT / sumB, msgT / sumB, toolT / sumB] : [0.2, 0.65, 0.15];
    const fillCls = pct >= 85 ? 'op-mini-vial-fill crit' : pct >= 65 ? 'op-mini-vial-fill warn' : 'op-mini-vial-fill';

    return h(
      'span',
      { ref: anchorRef, className: 'op-tel-anchor', 'data-composer-stat': 'context-vial' },
      h(
        'button',
        { type: 'button', className: 'op-tel-pill', 'aria-expanded': String(open), onClick: () => setOpen((v) => !v) },
        h('span', { className: 'op-mini-vial', 'aria-hidden': 'true' }, h('span', { className: fillCls, style: { height: `${Math.max(8, pct)}%` } })),
        h('span', null, `${pct}%`),
        h('span', { style: { opacity: 0.68 } }, `/ ${formatWindowShort(maxTokens)}`)
      ),
      h(
        PortaledPopover,
        { open, anchorRef, onClose: () => setOpen(false), widthPx: 336, ariaLabel: t('vial.title') },
        h(
          'div',
          { className: 'op-pop-head' },
          h('span', null, t('vial.title')),
          h('span', { style: { fontSize: '10.5px', color: 'var(--op-primary, #2563EB)' } }, running ? t('vial.streaming') : `${pct}% · ${t('vial.badge')}`)
        ),
        h(
          'div',
          { className: 'op-vial-grid' },
          h(PhysicalWaterVialCanvas, {
            fill,
            maxTokens,
            ratios,
            streaming: running,
            isDark: snap.dark,
            camp,
            hoveredSlice,
            tip: t('vial.tip'),
          }),
          h(
            'div',
            { style: { display: 'flex', flexDirection: 'column', gap: '4px' } },
            h('div', { style: { fontSize: '18px', fontWeight: 700, fontVariantNumeric: 'tabular-nums', marginBottom: '2px' } }, `${formatCompactCount(used)} / ${formatWindowShort(maxTokens)}`),
            h('div', { className: 'op-vial-row', onMouseEnter: () => setHoveredSlice(0), onMouseLeave: () => setHoveredSlice(-1) },
              h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } }, h('span', { className: 'op-vial-swatch', style: { background: '#60A5FA' } }), t('vial.system')),
              h('span', { style: { fontVariantNumeric: 'tabular-nums', fontWeight: 500 } }, formatCompactCount(sysT))
            ),
            h('div', { className: 'op-vial-row', onMouseEnter: () => setHoveredSlice(1), onMouseLeave: () => setHoveredSlice(-1) },
              h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } }, h('span', { className: 'op-vial-swatch', style: { background: '#A78BFA' } }), t('vial.messages')),
              h('span', { style: { fontVariantNumeric: 'tabular-nums', fontWeight: 500 } }, formatCompactCount(msgT))
            ),
            h('div', { className: 'op-vial-row', onMouseEnter: () => setHoveredSlice(2), onMouseLeave: () => setHoveredSlice(-1) },
              h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '6px' } }, h('span', { className: 'op-vial-swatch', style: { background: '#34D399' } }), t('vial.tools')),
              h('span', { style: { fontVariantNumeric: 'tabular-nums', fontWeight: 500 } }, formatCompactCount(toolT))
            ),
            h('div', { className: 'op-vial-row', style: { opacity: 0.72, marginTop: '4px', borderTop: '1px solid var(--dsw-alias-border-l1)', paddingTop: '6px' } },
              h('span', null, t('vial.remaining')),
              h('span', { style: { fontVariantNumeric: 'tabular-nums' } }, formatCompactCount(Math.max(0, maxTokens - used)))
            ),
            h('div', { style: { fontSize: '10.5px', opacity: 0.6, marginTop: '4px' } }, t('vial.tip'))
          )
        )
      )
    );
  }

  return { PrismActivityPill, PrismUsagePill, PrismContextVialPill };
}
