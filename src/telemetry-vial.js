// Live DSH Telemetry HUD (22px Compact Dock Pills) & Rich Two-Column 24-Node Shallow-Water Physical Context Vial.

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
  if (/gpt|openai|\bo1\b|\bo3\b|\bo4\b|codex/.test(s)) return 'gpt';
  return 'deepseek';
}

function resolveActiveModelName(dirState) {
  const cur = dirState?.current;
  if (!cur) return '';
  if (Array.isArray(dirState?.groups)) {
    for (const g of dirState.groups) {
      if (g.id !== cur.provider) continue;
      for (const m of g.models || []) {
        if (m.id === cur.model) return m.name || m.id;
      }
    }
  }
  return cur.model || '';
}

function deriveWindowStats(nodes) {
  const out = { turns: 0, steps: 0, llmMs: 0, toolMs: 0, ttftMs: 0, ttftSteps: 0, decodeMs: 0, decodeTokens: 0 };
  if (!Array.isArray(nodes)) return out;
  for (const n of nodes) {
    if (!n || typeof n !== 'object') continue;
    if (n.role === 'user') out.turns += 1;
    if (n.stats) {
      out.steps += 1;
      out.llmMs += Number(n.stats.llmMs || 0);
      out.toolMs += Number(n.stats.toolMs || 0);
      if (n.stats.ttftMs > 0) { out.ttftMs += Number(n.stats.ttftMs); out.ttftSteps += 1; }
      if (n.stats.decodeMs > 0 && n.stats.outputTokens > 0) {
        out.decodeMs += Number(n.stats.decodeMs);
        out.decodeTokens += Number(n.stats.outputTokens);
      }
    }
  }
  return out;
}

function PortaledPopover({ open, anchorRef, onClose, widthPx, ariaLabel, padded, children }) {
  const panelRef = React.useRef(null);
  const [pos, setPos] = React.useState(null);

  React.useLayoutEffect(() => {
    if (!open || !anchorRef.current) { setPos(null); return; }
    const updatePos = () => {
      const r = anchorRef.current?.getBoundingClientRect();
      if (!r) return;
      const vw = window.innerWidth || 1280;
      const w = Math.min(widthPx || 300, vw - 24);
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
      className: padded ? 'op-popover op-popover-pad' : 'op-popover',
      style: { left: `${pos.left}px`, bottom: `${pos.bottom}px`, width: `${pos.width}px` },
    },
    children
  );
  return ReactDOM && typeof ReactDOM.createPortal === 'function' && document.body
    ? ReactDOM.createPortal(node, document.body)
    : node;
}

function PhysicalWaterVialCanvas({ fill, maxTokens, ratios, streaming, isDark, camp, accentTone, hoveredSlice, tip }) {
  const cvRef = React.useRef(null);
  const instRef = React.useRef(null);
  const stateRef = React.useRef({});

  stateRef.current = {
    isDark,
    camp,
    accentTone,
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
    try { instRef.current?.wake?.(); } catch { /* ignore */ }
  }, [fill, isDark, hoveredSlice, streaming, camp, accentTone]);

  return h('canvas', {
    ref: cvRef,
    width: 96,
    height: 210,
    title: tip,
    style: { width: '96px', height: '210px', display: 'block', cursor: 'pointer' },
    onPointerEnter: () => { try { instRef.current?.agitate?.(1.2); } catch { /* ignore */ } },
    onClick: () => {
      try {
        instRef.current?.agitate?.(2.1);
        instRef.current?.spawnDroplet?.();
      } catch { /* ignore */ }
    },
  });
}

function createTelemetryPills(ctx, runtime) {
  const t = createTranslator(ctx);

  function PrismActivityPill({ sessionId, useChat, useProjection, useSession }) {
    useStore(runtime);
    const running = typeof useSession === 'function' ? Boolean(useSession((s) => s?.running)) : false;
    React.useEffect(() => {
      runtime.setSessionRunning(sessionId, running);
      return () => runtime.setSessionRunning(sessionId, false);
    }, [sessionId, running]);

    const settledNodes = typeof useChat === 'function' ? useChat((s) => s?.legacy?.nodes) : undefined;
    const projected = typeof useProjection === 'function' ? useProjection('sessionStats') : undefined;
    const stats = React.useMemo(() => projected ?? deriveWindowStats(settledNodes), [projected, settledNodes]);
    const [open, setOpen] = React.useState(false);
    const anchorRef = React.useRef(null);

    const tps = stats.decodeMs > 0 && stats.decodeTokens > 0
      ? `${(stats.decodeTokens / (stats.decodeMs / 1000)).toFixed(1)} tok/s`
      : null;

    const label = running
      ? (tps ? `${tps} · ${t('telemetry.streaming')}` : t('telemetry.streaming'))
      : stats.steps > 0
        ? (tps || `${stats.turns}${t('telemetry.turns')}/${stats.steps}${t('telemetry.steps')}`)
        : t('telemetry.ready');

    const hasDetails = stats.steps > 0 || stats.llmMs > 0 || stats.toolMs > 0 || tps !== null;

    return h(
      'span',
      { ref: anchorRef, className: 'op-tel-anchor', 'data-composer-stat': 'activity' },
      h(
        'button',
        {
          type: 'button',
          className: 'op-tel-pill',
          'aria-haspopup': hasDetails ? 'dialog' : undefined,
          'aria-expanded': hasDetails ? String(open) : undefined,
          onClick: () => { if (hasDetails) setOpen((v) => !v); },
        },
        h('span', { className: running ? 'op-tel-dot running' : 'op-tel-dot', 'aria-hidden': 'true' }),
        h('span', null, label),
        stats.steps > 0 && tps
          ? h('span', { style: { opacity: 0.7 } }, `· ${stats.turns}${t('telemetry.turns')}/${stats.steps}${t('telemetry.steps')}`)
          : null
      ),
      h(
        PortaledPopover,
        { open: open && hasDetails, anchorRef, onClose: () => setOpen(false), widthPx: 276, ariaLabel: t('telemetry.speedTitle'), padded: true },
        h('div', { className: 'op-pop-head' }, h('span', null, t('telemetry.speedTitle')), h('span', { style: { opacity: 0.72 } }, `${stats.turns}${t('telemetry.turns')} · ${stats.steps}${t('telemetry.steps')}`)),
        h(
          'dl',
          { className: 'op-pop-dl' },
          tps ? [h('dt', { key: 'a' }, t('telemetry.avgSpeed')), h('dd', { key: 'b' }, tps)] : null,
          stats.ttftSteps > 0 ? [h('dt', { key: 'c' }, t('telemetry.ttft')), h('dd', { key: 'd' }, formatDur(stats.ttftMs / stats.ttftSteps))] : null,
          stats.llmMs > 0 ? [h('dt', { key: 'e' }, t('telemetry.llmTime')), h('dd', { key: 'f' }, formatDur(stats.llmMs))] : null,
          stats.toolMs > 0 ? [h('dt', { key: 'g' }, t('telemetry.toolTime')), h('dd', { key: 'h' }, formatDur(stats.toolMs))] : null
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
        { type: 'button', className: 'op-tel-pill', 'aria-haspopup': 'dialog', 'aria-expanded': String(open), onClick: () => setOpen((v) => !v) },
        h('span', { style: { color: 'var(--op-primary, #2563EB)' }, 'aria-hidden': 'true' }, '◈'),
        h('span', null, `${formatCompactCount(total)} tok`),
        cachePct !== null ? h('span', { style: { opacity: 0.72 } }, `· ${cachePct}% ${t('telemetry.cache')}`) : null
      ),
      h(
        PortaledPopover,
        { open, anchorRef, onClose: () => setOpen(false), widthPx: 276, ariaLabel: t('telemetry.usageTitle'), padded: true },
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

  function PrismContextVialPill({ sessionId, useChat, useProjection, useSession }) {
    const snap = useStore(runtime);
    const running = typeof useSession === 'function' ? Boolean(useSession((s) => s?.running)) : false;
    const pressure = typeof useProjection === 'function' ? useProjection('contextPressure') : undefined;
    const breakdown = typeof useProjection === 'function' ? useProjection('contextBreakdown') : undefined;
    const usage = typeof useProjection === 'function' ? useProjection('tokenUsage') : undefined;
    const projectedStats = typeof useProjection === 'function' ? useProjection('sessionStats') : undefined;
    const settledNodes = typeof useChat === 'function' ? useChat((s) => s?.legacy?.nodes) : undefined;
    const stats = React.useMemo(() => projectedStats ?? deriveWindowStats(settledNodes), [projectedStats, settledNodes]);
    const dirState = useModelDirectoryState(runtime, sessionId);

    const [open, setOpen] = React.useState(false);
    const [hoveredSlice, setHoveredSlice] = React.useState(-1);
    const anchorRef = React.useRef(null);

    const maxTokens = pressure?.contextWindow && pressure.contextWindow > 0 ? pressure.contextWindow : 128000;
    const sysT = breakdown?.systemTokens ?? 0;
    const msgT = breakdown?.messageTokens ?? 0;
    const toolT = breakdown?.toolsTokens ?? 0;
    const used = pressure?.projectedTokens ?? pressure?.pressureTokens ?? (sysT + msgT + toolT);
    const fill = maxTokens > 0 ? Math.max(0, Math.min(1, used / maxTokens)) : 0;
    const pct = Math.round(fill * 100);
    const pctExact = `${(fill * 100).toFixed(1)}%`;

    const ratios = maxTokens > 0 ? [sysT / maxTokens, msgT / maxTokens, toolT / maxTokens] : [0, 0, 0];
    const fillCls = pct >= 85 ? 'op-mini-vial-fill crit' : pct >= 65 ? 'op-mini-vial-fill warn' : 'op-mini-vial-fill';

    const activeModelName = resolveActiveModelName(dirState) || 'Active Model';
    const camp = detectModelCamp(dirState?.current?.model, dirState?.current?.provider);
    const pal = resolvePalettes(snap.settings);
    const vialTone = snap.dark ? pal.dark.vialTone : pal.light.vialTone;

    const tpsNum = stats.decodeMs > 0 && stats.decodeTokens > 0
      ? (stats.decodeTokens / (stats.decodeMs / 1000)).toFixed(1)
      : null;
    const ttftText = stats.ttftSteps > 0 ? formatDur(stats.ttftMs / stats.ttftSteps) : '—';

    const uncached = usage?.uncachedInputTokens ?? 0;
    const cacheRead = usage?.cacheReadTokens ?? 0;
    const cacheWrite = usage?.cacheWriteTokens ?? 0;
    const output = usage?.outputTokens ?? 0;
    const billedIn = uncached + cacheRead + cacheWrite;
    const cachePctStr = formatCachePct(cacheRead, billedIn);
    const cachePctNum = billedIn > 0 ? Math.min(100, Math.round((cacheRead / billedIn) * 100)) : 0;

    const slices = [
      { idx: 0, label: t('vial.system'), value: sysT, color: '#60A5FA' },
      { idx: 1, label: t('vial.messages'), value: msgT, color: '#38BDF8' },
      { idx: 2, label: t('vial.tools'), value: toolT, color: '#A78BFA' },
    ];

    return h(
      'span',
      { ref: anchorRef, className: 'op-tel-anchor', 'data-composer-stat': 'context-vial' },
      h(
        'button',
        {
          type: 'button',
          className: 'op-tel-pill',
          'aria-haspopup': 'dialog',
          'aria-expanded': String(open),
          title: `${t('vial.title')} (${formatCompactCount(used)} / ${formatWindowShort(maxTokens)})`,
          onClick: () => setOpen((v) => !v),
        },
        h(
          'span',
          { className: 'op-mini-vial', 'aria-hidden': 'true' },
          h('span', { className: fillCls, style: { height: `${Math.max(10, pct)}%` } }),
          h('span', { className: 'op-mini-vial-glare' })
        ),
        h('span', null, `${pct}%`)
      ),
      h(
        PortaledPopover,
        { open, anchorRef, onClose: () => { setOpen(false); setHoveredSlice(-1); }, widthPx: 412, ariaLabel: t('vial.title'), padded: false },
        h(
          'div',
          { className: 'op-vial-shell' },
          h(
            'div',
            { className: 'op-vial-left' },
            h('div', { className: 'op-vial-left-top' }, h('span', { className: 'op-vial-max' }, formatWindowShort(maxTokens)), h('span', { className: 'op-vial-pct' }, pctExact)),
            h(PhysicalWaterVialCanvas, {
              fill,
              maxTokens,
              ratios,
              streaming: running,
              isDark: snap.dark,
              camp,
              accentTone: vialTone,
              hoveredSlice,
              tip: t('vial.tip'),
            }),
            h('div', { className: 'op-vial-status', 'data-streaming': String(running) }, running ? t('vial.streaming') : t('vial.idle'))
          ),
          h(
            'div',
            { className: 'op-vial-right' },
            h(
              'div',
              { className: 'op-vial-model-card' },
              h('div', { className: 'op-vial-model-top' }, h('span', { className: 'op-vial-model-name', title: activeModelName }, activeModelName), h('span', { className: 'op-vial-badge-live' }, t('vial.badge'))),
              h('div', { className: 'op-vial-model-metrics' }, h('span', null, `TTFT ${ttftText}`), h('span', null, tpsNum ? `TPS ${tpsNum} tok/s` : 'TPS —'))
            ),
            h('div', { className: 'op-vial-spec-head' }, h('span', { className: 'op-vial-spec-title' }, t('vial.spectrum')), h('span', { className: 'op-vial-spec-nums' }, `${formatCompactCount(used)} / ${formatWindowShort(maxTokens)}`)),
            h(
              'div',
              null,
              ...slices.map((row) =>
                h(
                  'div',
                  {
                    key: row.idx,
                    className: 'op-vial-row',
                    onMouseEnter: () => setHoveredSlice(row.idx),
                    onMouseLeave: () => setHoveredSlice(-1),
                  },
                  h('span', { style: { display: 'inline-flex', alignItems: 'center', gap: '7px' } }, h('span', { className: 'op-vial-swatch', style: { background: row.color } }), row.label),
                  h('span', { style: { fontVariantNumeric: 'tabular-nums', fontWeight: 600 } }, formatCompactCount(row.value))
                )
              )
            ),
            h(
              'div',
              { className: 'op-vial-cache-box' },
              h('div', { className: 'op-vial-cache-meta' }, h('span', null, t('telemetry.cacheHit')), h('span', { style: { fontWeight: 600 } }, cachePctStr !== null ? `${cachePctStr}%` : '—')),
              h('div', { className: 'op-vial-cache-bar' }, h('div', { className: 'op-vial-cache-fill', style: { width: `${cachePctNum}%` } })),
              h('div', { className: 'op-vial-cache-meta' }, h('span', null, `${t('telemetry.cacheRead')} ${formatCompactCount(cacheRead)}`), h('span', null, `${t('telemetry.output')} ${formatCompactCount(output)}`)),
              h('span', { className: 'op-vial-hint' }, t('vial.tip'))
            )
          )
        )
      )
    );
  }

  return { PrismActivityPill, PrismUsagePill, PrismContextVialPill };
}
