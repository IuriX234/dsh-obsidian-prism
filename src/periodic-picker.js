// 100% Native 2D Periodic Table Model Picker Console wired directly to DSH modelDirectories (Alt+M + toolbar trigger).

const CAMP_META = Object.freeze({
  deepseek: Object.freeze({ sym: 'Ds', label: 'DeepSeek', accentDark: '#60A5FA', accentLight: '#1D4ED8' }),
  gemini:   Object.freeze({ sym: 'Gm', label: 'Gemini',   accentDark: '#7DD3FC', accentLight: '#2563EB' }),
  claude:   Object.freeze({ sym: 'Cl', label: 'Claude',   accentDark: '#F0A37E', accentLight: '#C25934' }),
  gpt:      Object.freeze({ sym: 'Gp', label: 'OpenAI',   accentDark: '#34D399', accentLight: '#059669' }),
  qwen:     Object.freeze({ sym: 'Qw', label: 'Qwen',     accentDark: '#C4B5FD', accentLight: '#7C3AED' }),
  kimi:     Object.freeze({ sym: 'Km', label: 'Kimi',     accentDark: '#FBBF24', accentLight: '#D97706' }),
  other:    Object.freeze({ sym: 'Ai', label: 'Other',    accentDark: '#94A3B8', accentLight: '#475569' }),
});

function classifyElementCamp(model, provider) {
  const s = `${model?.id || ''} ${model?.name || ''} ${provider?.id || ''} ${provider?.name || ''}`.toLowerCase();
  if (/deepseek|v3|v4|r1/.test(s)) return 'deepseek';
  if (/gemini|gemma|google/.test(s)) return 'gemini';
  if (/claude|sonnet|opus|haiku|anthropic/.test(s)) return 'claude';
  if (/gpt|openai|codex|\bo1\b|\bo3\b|\bo4\b/.test(s)) return 'gpt';
  if (/qwen|qwq/.test(s)) return 'qwen';
  if (/kimi|moonshot/.test(s)) return 'kimi';
  return 'other';
}

function elementSymbol(model, camp) {
  const base = CAMP_META[camp]?.sym || 'Ai';
  const id = String(model?.id || model?.name || '').toLowerCase();
  if (/opus/.test(id)) return 'Op';
  if (/sonnet/.test(id)) return 'Sn';
  if (/haiku/.test(id)) return 'Hk';
  if (/flash/.test(id)) return 'Fl';
  if (/pro/.test(id)) return 'Pr';
  if (/r1/.test(id)) return 'R1';
  if (/v4/.test(id)) return 'V4';
  if (/v3/.test(id)) return 'V3';
  if (/codex/.test(id)) return 'Cx';
  return base;
}

function PeriodicIconSvg() {
  return h(
    'svg',
    { width: 15, height: 15, viewBox: '0 0 20 20', fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, 'aria-hidden': 'true' },
    h('rect', { x: 2.5, y: 3, width: 4.2, height: 4.2, rx: 1 }),
    h('rect', { x: 13.3, y: 3, width: 4.2, height: 4.2, rx: 1 }),
    h('rect', { x: 2.5, y: 8.4, width: 4.2, height: 4.2, rx: 1 }),
    h('rect', { x: 7.9, y: 8.4, width: 4.2, height: 4.2, rx: 1 }),
    h('rect', { x: 13.3, y: 8.4, width: 4.2, height: 4.2, rx: 1 }),
    h('rect', { x: 2.5, y: 13.8, width: 4.2, height: 4.2, rx: 1 }),
    h('rect', { x: 7.9, y: 13.8, width: 4.2, height: 4.2, rx: 1 }),
    h('rect', { x: 13.3, y: 13.8, width: 4.2, height: 4.2, rx: 1 })
  );
}

function createPeriodicModelPicker(ctx, runtime) {
  const t = createTranslator(ctx);

  return function PeriodicPickerTrigger({ sessionId }) {
    const snap = useStore(runtime);
    const dirState = useModelDirectoryState(runtime, sessionId);
    const [open, setOpen] = React.useState(false);
    const [query, setQuery] = React.useState('');
    const [campFilter, setCampFilter] = React.useState('all');
    const [selecting, setSelecting] = React.useState(false);
    const searchRef = React.useRef(null);

    const enabled = snap.settings.enabled && snap.settings.periodicPicker;

    React.useEffect(() => {
      if (!enabled) { setOpen(false); return; }
      const onKey = (e) => {
        if (e.altKey && !e.ctrlKey && !e.metaKey && (e.key === 'm' || e.key === 'M')) {
          e.preventDefault();
          setOpen((v) => !v);
        } else if (e.key === 'Escape' && open) {
          setOpen(false);
        }
      };
      window.addEventListener('keydown', onKey);
      return () => window.removeEventListener('keydown', onKey);
    }, [enabled, open]);

    React.useEffect(() => {
      if (!open) return;
      const dir = runtime.getModelDirectory(sessionId);
      if (dir && typeof dir.load === 'function') {
        try { dir.load().catch(() => {}); } catch { /* ignore */ }
      }
      setTimeout(() => { try { searchRef.current?.focus(); } catch { /* ignore */ } }, 30);
    }, [open, sessionId]);

    if (!enabled) return null;

    const entries = [];
    const campsPresent = new Set();
    let idx = 1;
    for (const group of dirState?.groups || []) {
      for (const model of group.models || []) {
        const camp = classifyElementCamp(model, group);
        campsPresent.add(camp);
        entries.push({ num: idx++, group, model, camp, sym: elementSymbol(model, camp) });
      }
    }

    const q = query.trim().toLowerCase();
    const filtered = entries.filter((e) => {
      if (campFilter !== 'all' && e.camp !== campFilter) return false;
      if (!q) return true;
      return (
        String(e.model.name || '').toLowerCase().includes(q) ||
        String(e.model.id || '').toLowerCase().includes(q) ||
        String(e.group.name || '').toLowerCase().includes(q) ||
        String(e.group.id || '').toLowerCase().includes(q)
      );
    });

    const handleSelect = async (group, model, effortOverride) => {
      if (selecting) return;
      const dir = runtime.getModelDirectory(sessionId);
      if (!dir || typeof dir.select !== 'function') return;
      const sameRoute = dirState?.current?.provider === group.id && dirState?.current?.model === model.id;
      const effort = effortOverride !== undefined
        ? effortOverride
        : (sameRoute ? dirState?.current?.reasoningEffort : model?.reasoning?.defaultEffort);
      setSelecting(true);
      try {
        const sel = { provider: group.id, model: model.id };
        if (effort !== undefined) sel.reasoningEffort = effort;
        await dir.select(sel);
        setOpen(false);
      } catch {
        /* ignore */
      } finally {
        setSelecting(false);
      }
    };

    const modalNode = open
      ? h(
          'div',
          {
            className: 'op-modal-backdrop',
            onMouseDown: (e) => { if (e.target === e.currentTarget) setOpen(false); },
          },
          h(
            'div',
            { className: 'op-modal-card', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('periodic.title') },
            h(
              'div',
              { className: 'op-modal-head' },
              h(
                'div',
                null,
                h('div', { style: { fontSize: '15px', fontWeight: 700, letterSpacing: '-0.01em' } }, t('periodic.title')),
                h('div', { style: { fontSize: '11.5px', color: 'var(--dsw-alias-label-secondary)', marginTop: '2px' } }, t('periodic.subtitle'))
              ),
              h('button', { type: 'button', className: 'op-s-btn', onClick: () => setOpen(false) }, t('periodic.close'))
            ),
            h(
              'div',
              { className: 'op-modal-tools' },
              h('input', {
                ref: searchRef,
                type: 'search',
                className: 'op-modal-search',
                placeholder: t('periodic.search'),
                value: query,
                onChange: (e) => setQuery(e.target.value),
              }),
              h('button', { type: 'button', className: 'op-camp-tab', 'data-active': String(campFilter === 'all'), onClick: () => setCampFilter('all') }, t('periodic.all')),
              ...Array.from(campsPresent).map((c) =>
                h(
                  'button',
                  {
                    key: c,
                    type: 'button',
                    className: 'op-camp-tab',
                    'data-active': String(campFilter === c),
                    onClick: () => setCampFilter(c),
                  },
                  CAMP_META[c]?.label || c
                )
              )
            ),
            h(
              'div',
              { className: 'op-periodic-grid' },
              dirState?.status === 'loading' && entries.length === 0
                ? h('div', { style: { gridColumn: '1 / -1', textAlign: 'center', padding: '32px', opacity: 0.7 } }, t('periodic.loading'))
                : filtered.length === 0
                  ? h('div', { style: { gridColumn: '1 / -1', textAlign: 'center', padding: '32px', opacity: 0.7 } }, t('periodic.empty'))
                  : filtered.map((e) => {
                      const meta = CAMP_META[e.camp] || CAMP_META.other;
                      const accent = snap.dark ? meta.accentDark : meta.accentLight;
                      const isSel = dirState?.current?.provider === e.group.id && dirState?.current?.model === e.model.id;
                      const efforts = normalizeEffortItems(e.model);
                      const curEff = isSel ? dirState?.current?.reasoningEffort : e.model?.reasoning?.defaultEffort;
                      return h(
                        'div',
                        {
                          key: `${e.group.id}/${e.model.id}`,
                          role: 'button',
                          tabIndex: 0,
                          className: 'op-elem-tile',
                          'data-selected': String(isSel),
                          style: { '--tile-accent': accent },
                          onClick: () => handleSelect(e.group, e.model, undefined),
                          onKeyDown: (ev) => {
                            if (ev.key === 'Enter' || ev.key === ' ') {
                              ev.preventDefault();
                              handleSelect(e.group, e.model, undefined);
                            }
                          },
                        },
                        h(
                          'div',
                          { className: 'op-elem-top' },
                          h('span', { className: 'op-elem-sym' }, e.sym),
                          h('span', { className: 'op-elem-num' }, isSel ? `★ ${t('periodic.active')}` : `#${String(e.num).padStart(2, '0')}`)
                        ),
                        h('div', { className: 'op-elem-name', title: e.model.name }, e.model.name),
                        h('div', { className: 'op-elem-prov', title: `${e.group.name} · ${e.model.id}` }, e.group.name),
                        efforts.length > 0
                          ? h(
                              'div',
                              { className: 'op-elem-efforts' },
                              ...efforts.slice(0, 4).map((ef) =>
                                h(
                                  'button',
                                  {
                                    key: ef.id,
                                    type: 'button',
                                    className: 'op-elem-eff-pill',
                                    'data-active': String(isSel && curEff === ef.id),
                                    onClick: (ev) => {
                                      ev.stopPropagation();
                                      handleSelect(e.group, e.model, ef.id);
                                    },
                                  },
                                  shortEffortLabel(ef)
                                )
                              )
                            )
                          : null
                      );
                    })
            )
          )
        )
      : null;

    return h(
      React.Fragment,
      null,
      h(
        'button',
        {
          type: 'button',
          className: 'op-periodic-btn',
          title: t('periodic.btnTitle'),
          'aria-label': t('periodic.btnTitle'),
          onClick: () => setOpen(true),
        },
        h(PeriodicIconSvg)
      ),
      modalNode && ReactDOM && typeof ReactDOM.createPortal === 'function' && document.body
        ? ReactDOM.createPortal(modalNode, document.body)
        : modalNode
    );
  };
}
