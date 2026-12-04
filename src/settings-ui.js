// Bilingual Live-Preview Settings UI (mounted in both settings.section and plugins.bundle.config).

function PrismNavIcon() {
  return h(
    'svg',
    {
      width: 16,
      height: 16,
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      strokeWidth: 1.8,
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      'aria-hidden': 'true',
    },
    h('polygon', { points: '12 3 3.5 18.5 20.5 18.5' }),
    h('line', { x1: '2', y1: '10.5', x2: '8.5', y2: '12.5' }),
    h('line', { x1: '15.5', y1: '12.5', x2: '22', y2: '9.5' }),
    h('line', { x1: '16.5', y1: '14.5', x2: '22', y2: '14.5' }),
    h('line', { x1: '17.5', y1: '16.5', x2: '22', y2: '19' })
  );
}

function createSettingsSection(ctx, runtime) {
  const t = createTranslator(ctx);

  function SwitchControl({ checked, label, onToggle }) {
    return h(
      'button',
      {
        type: 'button',
        role: 'switch',
        className: 'op-switch',
        'aria-checked': String(Boolean(checked)),
        'aria-label': label,
        onClick: onToggle,
      },
      h('span', { className: 'op-switch-thumb', 'aria-hidden': 'true' })
    );
  }

  function ToggleRow({ label, desc, checked, onChange }) {
    return h(
      'div',
      { className: 'op-row' },
      h('div', { className: 'op-row-copy' }, h('div', { className: 'op-row-label' }, label), desc ? h('div', { className: 'op-row-desc' }, desc) : null),
      h(SwitchControl, { checked, label, onToggle: () => onChange(!checked) })
    );
  }

  function SegmentRow({ label, desc, value, options, onChange }) {
    return h(
      'div',
      { className: 'op-row' },
      h('div', { className: 'op-row-copy' }, h('div', { className: 'op-row-label' }, label), desc ? h('div', { className: 'op-row-desc' }, desc) : null),
      h(
        'div',
        { className: 'op-segments', role: 'radiogroup', 'aria-label': label },
        ...options.map((opt) =>
          h(
            'button',
            {
              key: opt.value,
              type: 'button',
              role: 'radio',
              className: 'op-segment',
              'aria-checked': String(value === opt.value),
              onClick: () => onChange(opt.value),
            },
            opt.label
          )
        )
      )
    );
  }

  return function ObsidianPrismSettings() {
    const snap = useStore(runtime);
    const s = snap.settings;
    const [cssDraft, setCssDraft] = React.useState(() => s.userCss);

    React.useEffect(() => { setCssDraft(s.userCss); }, [s.userCss]);

    const statusLabel = snap.saveState === 'saving'
      ? t('status.saving')
      : snap.saveState === 'saved'
        ? t('status.saved')
        : snap.saveState === 'error'
          ? t('status.error')
          : snap.saveState === 'local'
            ? t('status.local')
            : t('status.live');

    const pal = resolvePalettes(s);
    const activePal = snap.dark ? pal.dark : pal.light;
    const secCls = s.enabled ? 'op-section' : 'op-section dimmed';
    const cssDirty = cssDraft !== s.userCss;

    const patch = (key, val) => runtime.patch({ [key]: val });

    return h(
      'div',
      { className: 'op-settings' },
      // Header
      h(
        'div',
        { className: 'op-s-header' },
        h(
          'div',
          { style: { flex: '1 1 320px' } },
          h('h2', { className: 'op-s-title' }, t('header.title')),
          h('p', { className: 'op-s-sub' }, t('header.subtitle'))
        ),
        h(
          'div',
          { className: 'op-s-actions' },
          h('span', { className: 'op-s-pill', 'data-state': snap.saveState, role: 'status' }, statusLabel),
          snap.saveState === 'error'
            ? h('button', { type: 'button', className: 'op-s-btn', onClick: () => runtime.retryPersist() }, t('status.retry'))
            : null,
          h('button', { type: 'button', className: 'op-s-btn', onClick: () => runtime.resetAll() }, t('actions.resetAll'))
        )
      ),

      // Live Preview Card
      h(
        'div',
        {
          className: 'op-preview-card',
          style: s.enabled && s.palette !== 'host'
            ? {
                background: activePal.layer1,
                color: activePal.fg,
                borderColor: activePal.border2,
              }
            : undefined,
        },
        h(
          'div',
          { className: 'op-preview-top' },
          h('span', null, s.enabled ? t('preview.label') : t('preview.disabled')),
          h(
            'div',
            { className: 'op-preview-chips' },
            h('span', { className: 'op-preview-chip' }, snap.dark ? t('preview.chipDark') : t('preview.chipLight')),
            snap.wallpaperActive ? h('span', { className: 'op-preview-chip' }, t('preview.chipWallpaper')) : null
          )
        ),
        h('div', { style: { fontSize: '15px', fontWeight: 700, marginBottom: '4px', color: s.enabled && s.palette !== 'host' ? activePal.primary : undefined } }, t('preview.heading')),
        h('div', { style: { fontSize: '12.5px', lineHeight: 1.55, opacity: 0.85 } }, t('preview.body'))
      ),

      // Master Enable + Quick Presets
      h(
        'div',
        { className: 'op-section' },
        h(ToggleRow, {
          label: t('field.enabled'),
          desc: t('field.enabledDesc'),
          checked: s.enabled,
          onChange: (v) => patch('enabled', v),
        }),
        h('div', { style: { fontSize: '12px', fontWeight: 600, marginTop: '4px', opacity: 0.85 } }, t('preset.title')),
        h(
          'div',
          { className: 'op-preset-grid' },
          ...[
            ['daylightCrystal', t('preset.daylightCrystal'), t('preset.daylightCrystalDesc')],
            ['obsidianNeon', t('preset.obsidianNeon'), t('preset.obsidianNeonDesc')],
            ['warmAlabaster', t('preset.warmAlabaster'), t('preset.warmAlabasterDesc')],
            ['performanceEco', t('preset.performanceEco'), t('preset.performanceEcoDesc')],
          ].map(([key, title, desc]) =>
            h(
              'button',
              {
                key,
                type: 'button',
                className: 'op-preset-card',
                'data-active': String(matchesPreset(s, PRESETS[key])),
                onClick: () => runtime.patch(PRESETS[key]),
              },
              h('span', { className: 'op-preset-name' }, title),
              h('span', { className: 'op-preset-desc' }, desc)
            )
          )
        )
      ),

      // Section 1: Theme & Color System
      h(
        'div',
        { className: secCls },
        h('h3', { className: 'op-section-title' }, t('section.appearance')),
        h('p', { className: 'op-section-desc' }, t('section.appearanceDesc')),
        h(SegmentRow, {
          label: t('field.palette'),
          desc: t('field.paletteDesc'),
          value: s.palette,
          options: [
            { value: 'obsidian', label: t('opt.palette.obsidian') },
            { value: 'warm', label: t('opt.palette.warm') },
            { value: 'host', label: t('opt.palette.host') },
          ],
          onChange: (v) => patch('palette', v),
        }),
        h(SegmentRow, {
          label: t('field.lightPreset'),
          desc: t('field.lightPresetDesc'),
          value: s.lightPreset,
          options: [
            { value: 'crystal', label: t('opt.lightPreset.crystal') },
            { value: 'alabaster', label: t('opt.lightPreset.alabaster') },
          ],
          onChange: (v) => patch('lightPreset', v),
        }),
        h(SegmentRow, {
          label: t('field.darkAuraStyle'),
          desc: t('field.darkAuraStyleDesc'),
          value: s.darkAuraStyle,
          options: [
            { value: 'prism', label: t('opt.darkAura.prism') },
            { value: 'neon', label: t('opt.darkAura.neon') },
          ],
          onChange: (v) => patch('darkAuraStyle', v),
        }),
        h(SegmentRow, {
          label: t('field.accentTone'),
          desc: t('field.accentToneDesc'),
          value: s.accentTone,
          options: [
            { value: 'follow', label: t('opt.accent.follow') },
            { value: 'cobalt', label: t('opt.accent.cobalt') },
            { value: 'iris', label: t('opt.accent.iris') },
            { value: 'amber', label: t('opt.accent.amber') },
            { value: 'mono', label: t('opt.accent.mono') },
          ],
          onChange: (v) => patch('accentTone', v),
        }),
        h(SegmentRow, {
          label: t('field.cornerStyle'),
          desc: t('field.cornerStyleDesc'),
          value: s.cornerStyle,
          options: [
            { value: 'sharp', label: t('opt.corner.sharp') },
            { value: 'balanced', label: t('opt.corner.balanced') },
            { value: 'soft', label: t('opt.corner.soft') },
          ],
          onChange: (v) => patch('cornerStyle', v),
        }),
        h(SegmentRow, {
          label: t('field.wallpaperCompat'),
          desc: t('field.wallpaperCompatDesc'),
          value: s.wallpaperCompat,
          options: [
            { value: 'auto', label: t('opt.auto') },
            { value: 'on', label: t('opt.on') },
            { value: 'off', label: t('opt.off') },
          ],
          onChange: (v) => patch('wallpaperCompat', v),
        })
      ),

      // Section 2: Optical Rendering, Composer & Motion
      h(
        'div',
        { className: secCls },
        h('h3', { className: 'op-section-title' }, t('section.optics')),
        h('p', { className: 'op-section-desc' }, t('section.opticsDesc')),
        h(ToggleRow, { label: t('field.crystalPrismBar'), desc: t('field.crystalPrismBarDesc'), checked: s.crystalPrismBar, onChange: (v) => patch('crystalPrismBar', v) }),
        h(ToggleRow, { label: t('field.homeAurora'), desc: t('field.homeAuroraDesc'), checked: s.homeAurora, onChange: (v) => patch('homeAurora', v) }),
        h(ToggleRow, { label: t('field.homeRipple'), desc: t('field.homeRippleDesc'), checked: s.homeRipple, onChange: (v) => patch('homeRipple', v) }),
        h(SegmentRow, {
          label: t('field.convAura'),
          desc: t('field.convAuraDesc'),
          value: s.convAura,
          options: [
            { value: 'off', label: t('opt.convAura.off') },
            { value: 'subtle', label: t('opt.convAura.subtle') },
            { value: 'balanced', label: t('opt.convAura.balanced') },
          ],
          onChange: (v) => patch('convAura', v),
        }),
        h(ToggleRow, { label: t('field.composerRestyle'), desc: t('field.composerRestyleDesc'), checked: s.composerRestyle, onChange: (v) => patch('composerRestyle', v) }),
        h(ToggleRow, { label: t('field.composerRim'), desc: t('field.composerRimDesc'), checked: s.composerRim, onChange: (v) => patch('composerRim', v) }),
        h(ToggleRow, { label: t('field.spectralLiftoff'), desc: t('field.spectralLiftoffDesc'), checked: s.spectralLiftoff, onChange: (v) => patch('spectralLiftoff', v) }),
        h(ToggleRow, { label: t('field.smoothCaret'), desc: t('field.smoothCaretDesc'), checked: s.smoothCaret, onChange: (v) => patch('smoothCaret', v) }),
        h(ToggleRow, { label: t('field.sidebarRestyle'), desc: t('field.sidebarRestyleDesc'), checked: s.sidebarRestyle, onChange: (v) => patch('sidebarRestyle', v) }),
        h(ToggleRow, { label: t('field.sidebarCompact'), desc: t('field.sidebarCompactDesc'), checked: s.sidebarCompact, onChange: (v) => patch('sidebarCompact', v) }),
        h(ToggleRow, { label: t('field.codeFold'), desc: t('field.codeFoldDesc'), checked: s.codeFold, onChange: (v) => patch('codeFold', v) }),
        h(SegmentRow, {
          label: t('field.rainbowMode'),
          desc: t('field.rainbowModeDesc'),
          value: s.rainbowMode,
          options: [
            { value: 'off', label: t('opt.rainbow.off') },
            { value: 'headings', label: t('opt.rainbow.headings') },
            { value: 'static', label: t('opt.rainbow.static') },
            { value: 'flow', label: t('opt.rainbow.flow') },
          ],
          onChange: (v) => patch('rainbowMode', v),
        })
      ),

      // Section 3: Native Widgets & Pixel Companions
      h(
        'div',
        { className: secCls },
        h('h3', { className: 'op-section-title' }, t('section.widgets')),
        h('p', { className: 'op-section-desc' }, t('section.widgetsDesc')),
        h(ToggleRow, { label: t('field.telemetryVial'), desc: t('field.telemetryVialDesc'), checked: s.telemetryVial, onChange: (v) => patch('telemetryVial', v) }),
        h(ToggleRow, { label: t('field.effortSlider'), desc: t('field.effortSliderDesc'), checked: s.effortSlider, onChange: (v) => patch('effortSlider', v) }),
        h(ToggleRow, { label: t('field.periodicPicker'), desc: t('field.periodicPickerDesc'), checked: s.periodicPicker, onChange: (v) => patch('periodicPicker', v) }),
        h(ToggleRow, { label: t('field.modelGlyphs'), desc: t('field.modelGlyphsDesc'), checked: s.modelGlyphs, onChange: (v) => patch('modelGlyphs', v) }),
        h(SegmentRow, {
          label: t('field.mascot'),
          desc: t('field.mascotDesc'),
          value: s.mascot,
          options: [
            { value: 'quad', label: t('opt.mascot.quad') },
            { value: 'quad-minis', label: t('opt.mascot.quad-minis') },
            { value: 'crab', label: t('opt.mascot.crab') },
            { value: 'minis', label: t('opt.mascot.minis') },
            { value: 'off', label: t('opt.mascot.off') },
          ],
          onChange: (v) => patch('mascot', v),
        })
      ),

      // Section 4: Spring Physics, Typography & Performance
      h(
        'div',
        { className: secCls },
        h('h3', { className: 'op-section-title' }, t('section.perf')),
        h('p', { className: 'op-section-desc' }, t('section.perfDesc')),
        h(SegmentRow, {
          label: t('field.motionLevel'),
          desc: t('field.motionLevelDesc'),
          value: s.motionLevel,
          options: [
            { value: 'off', label: t('opt.motion.off') },
            { value: 'subtle', label: t('opt.motion.subtle') },
            { value: 'standard', label: t('opt.motion.standard') },
            { value: 'ultra', label: t('opt.motion.ultra') },
          ],
          onChange: (v) => patch('motionLevel', v),
        }),
        h(SegmentRow, {
          label: t('field.performanceMode'),
          desc: t('field.performanceModeDesc'),
          value: s.performanceMode,
          options: [
            { value: 'performance', label: t('opt.perf.performance') },
            { value: 'balanced', label: t('opt.perf.balanced') },
            { value: 'quality', label: t('opt.perf.quality') },
          ],
          onChange: (v) => patch('performanceMode', v),
        }),
        h(SegmentRow, {
          label: t('field.targetFps'),
          desc: t('field.targetFpsDesc'),
          value: s.targetFps,
          options: [
            { value: '60', label: '60' },
            { value: '120', label: '120' },
            { value: '180', label: '180' },
            { value: 'native', label: t('opt.fps.native') },
          ],
          onChange: (v) => patch('targetFps', v),
        }),
        h(SegmentRow, {
          label: t('field.ambientIntensity'),
          desc: t('field.ambientIntensityDesc'),
          value: s.ambientIntensity,
          options: [
            { value: '0', label: '0%' },
            { value: '35', label: '35%' },
            { value: '70', label: '70%' },
            { value: '100', label: '100%' },
          ],
          onChange: (v) => patch('ambientIntensity', v),
        }),
        h(ToggleRow, { label: t('field.ignoreReducedMotion'), desc: t('field.ignoreReducedMotionDesc'), checked: s.ignoreReducedMotion, onChange: (v) => patch('ignoreReducedMotion', v) }),
        h(SegmentRow, {
          label: t('field.chatFont'),
          desc: t('field.chatFontDesc'),
          value: s.chatFont,
          options: [
            { value: 'default', label: t('opt.font.default') },
            { value: 'system-sans', label: t('opt.font.system-sans') },
            { value: 'inter', label: t('opt.font.inter') },
            { value: 'harmony', label: t('opt.font.harmony') },
            { value: 'noto-sans', label: t('opt.font.noto-sans') },
          ],
          onChange: (v) => patch('chatFont', v),
        }),
        h(SegmentRow, {
          label: t('field.codeFont'),
          desc: t('field.codeFontDesc'),
          value: s.codeFont,
          options: [
            { value: 'default', label: t('opt.code.default') },
            { value: 'jetbrains', label: t('opt.code.jetbrains') },
            { value: 'cascadia', label: t('opt.code.cascadia') },
            { value: 'sfmono', label: t('opt.code.sfmono') },
          ],
          onChange: (v) => patch('codeFont', v),
        }),
        h(ToggleRow, { label: t('field.codeLigatures'), desc: t('field.codeLigaturesDesc'), checked: s.codeLigatures, onChange: (v) => patch('codeLigatures', v) })
      ),

      // Section 5: Custom User CSS
      h(
        'div',
        { className: secCls },
        h('h3', { className: 'op-section-title' }, t('section.css')),
        h('p', { className: 'op-section-desc' }, t('section.cssDesc')),
        h('textarea', {
          className: 'op-css-textarea',
          placeholder: t('css.placeholder'),
          value: cssDraft,
          onChange: (e) => setCssDraft(e.target.value),
        }),
        h(
          'div',
          { style: { display: 'flex', gap: '8px', justifyContent: 'flex-end' } },
          h('button', { type: 'button', className: 'op-s-btn', onClick: () => { setCssDraft(''); patch('userCss', ''); } }, t('actions.clearCss')),
          h('button', { type: 'button', className: 'op-s-btn', disabled: !cssDirty, style: cssDirty ? { borderColor: 'var(--op-primary, #2563EB)', color: 'var(--op-primary, #2563EB)' } : { opacity: 0.5 }, onClick: () => patch('userCss', cssDraft) }, t('actions.applyCss'))
        )
      ),

      h('div', { className: 'op-credits' }, t('credits.text'))
    );
  };
}
