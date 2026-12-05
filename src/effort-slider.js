// Native Inline DSH Starfield Reasoning Effort Slider (active when effortSliderMode === 'inline').
// Note: When effortSliderMode === 'menu' (default), main.js loads vendor/codex-effort-slider.js directly inside DSH's native Model Menu.

function resolveActiveCatalogModel(dirState) {
  const cur = dirState?.current;
  if (!cur || !Array.isArray(dirState?.groups)) return null;
  for (const g of dirState.groups) {
    if (g.id !== cur.provider) continue;
    for (const m of g.models || []) {
      if (m.id === cur.model) return { provider: g, model: m };
    }
  }
  return null;
}

function normalizeEffortItems(model) {
  const raw = model?.reasoning?.efforts;
  if (!Array.isArray(raw) || raw.length === 0) return [];
  return raw.map((item) => {
    if (typeof item === 'string') return { id: item, name: item };
    return { id: String(item.id), name: String(item.name || item.id), description: item.description };
  });
}

function tierOfEffort(id, index, total) {
  const s = String(id || '').toLowerCase();
  if (/off|none|disable|minimal/.test(s)) return 0;
  if (/low|fast|lite/.test(s)) return 1;
  if (/xhigh|max|ultra|extra/.test(s)) return 3;
  if (/high/.test(s)) return 2;
  if (total <= 1) return 2;
  const ratio = index / (total - 1);
  if (ratio <= 0.25) return 0;
  if (ratio <= 0.55) return 1;
  if (ratio <= 0.85) return 2;
  return 3;
}

function shortEffortLabel(item) {
  const id = String(item.id || '').toLowerCase();
  if (id === 'off' || id === 'none') return 'Off';
  if (id === 'minimal') return 'Min';
  if (id === 'low') return 'Low';
  if (id === 'medium' || id === 'med') return 'Med';
  if (id === 'high') return 'High';
  if (id === 'xhigh' || id === 'extra_high') return 'XHigh';
  if (id === 'max') return 'Max';
  return item.name.length <= 6 ? item.name : item.id.slice(0, 5);
}

function createNativeEffortSlider(ctx, runtime) {
  const t = createTranslator(ctx);

  return function NativeEffortSlider({ sessionId, useSession }) {
    const snap = useStore(runtime);
    const running = typeof useSession === 'function' ? Boolean(useSession((s) => s?.running)) : false;
    const dirState = useModelDirectoryState(runtime, sessionId);
    const [busy, setBusy] = React.useState(false);

    const activeMode = snap.settings.enabled && snap.settings.effortSliderMode === 'inline';

    React.useEffect(() => {
      if (!activeMode) return;
      const dir = runtime.getModelDirectory(sessionId);
      const emptyGroups = !dirState?.groups || dirState.groups.length === 0;
      if (dir && emptyGroups && dirState?.status !== 'loading') {
        try { dir.load?.().catch(() => {}); } catch { /* ignore */ }
      }
    }, [sessionId, activeMode, dirState?.status, dirState?.groups?.length]);

    if (!activeMode) return null;

    const resolved = resolveActiveCatalogModel(dirState);
    const efforts = normalizeEffortItems(resolved?.model);
    if (!resolved || efforts.length < 2) return null;

    const activeEffort = dirState?.current?.reasoningEffort ?? resolved.model?.reasoning?.defaultEffort ?? efforts[0].id;

    const pickEffort = async (effortId) => {
      if (busy || running || effortId === activeEffort) return;
      const dir = runtime.getModelDirectory(sessionId);
      if (!dir || typeof dir.select !== 'function') return;
      setBusy(true);
      try {
        await dir.select({
          provider: resolved.provider.id,
          model: resolved.model.id,
          reasoningEffort: effortId,
        });
      } catch {
        /* Host surfaces toast on failure */
      } finally {
        setBusy(false);
      }
    };

    return h(
      'div',
      {
        className: 'op-effort-wrap',
        title: t('effort.title'),
        style: busy || running ? { opacity: 0.65, pointerEvents: 'none' } : undefined,
      },
      h(
        'div',
        { className: 'op-effort-track', role: 'radiogroup', 'aria-label': t('effort.label') },
        ...efforts.map((item, idx) => {
          const active = item.id === activeEffort;
          const tier = tierOfEffort(item.id, idx, efforts.length);
          return h(
            'button',
            {
              key: item.id,
              type: 'button',
              role: 'radio',
              className: 'op-effort-step',
              'aria-checked': String(active),
              'data-active': String(active),
              'data-tier': String(tier),
              title: item.description || `${item.name} (${item.id})`,
              onClick: () => pickEffort(item.id),
            },
            shortEffortLabel(item)
          );
        })
      )
    );
  };
}
