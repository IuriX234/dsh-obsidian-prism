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

  function SliderRow({ label, desc, value, min, max, step, unit, onChange }) {
    return h(
      'div',
      { className: 'op-row' },
      h('div', { className: 'op-row-copy' }, h('div', { className: 'op-row-label' }, label), desc ? h('div', { className: 'op-row-desc' }, desc) : null),
      h(
        'div',
        { className: 'op-slider-wrap' },
        h('input', {
          type: 'range',
          className: 'op-range',
          min,
          max,
          step,
          value,
          'aria-label': label,
          onChange: (e) => onChange(Number(e.target.value)),
        }),
        h('span', { className: 'op-val-badge' }, `${value}${unit || ''}`)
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
    const grads = getRainbowGradients(s.rainbowVibrancy, s.rainbowStrength, pal.dark, pal.light);
    const previewHeadGrad = snap.dark ? grads.darkHeading : grads.lightHeading;
    const previewProseGrad = snap.dark ? grads.darkProse : grads.lightProse;
    const showRainbowHead = s.enabled && s.rainbowMode !== 'off';
    const showRainbowBody = s.enabled && (s.rainbowMode === 'flow' || s.rainbowMode === 'static');
    const secCls = s.enabled ? 'op-section' : 'op-section dimmed';
    const cssDirty = cssDraft !== s.userCss;

    const patch = (key, val) => runtime.patch({ [key]: val });

    const presetCards = [
      ['daylightCrystal', t('preset.daylightCrystal'), t('preset.daylightCrystalDesc'), 'linear-gradient(90deg, #2563EB, #5CC6FC, #9B72CB)'],
      ['codexSilk',       t('preset.codexSilk'),       t('preset.codexSilkDesc'),       'linear-gradient(90deg, #EACD61, #69C3FF, #3CEC85, #B78AFF)'],
      ['obsidianNeon',    t('preset.obsidianNeon'),    t('preset.obsidianNeonDesc'),    'linear-gradient(90deg, #38BDF8, #818CF8, #EC4899, #F59E0B)'],
      ['warmAlabaster',   t('preset.warmAlabaster'),   t('preset.warmAlabasterDesc'),   'linear-gradient(90deg, #D97757, #E5A93B, #C25934)'],
      ['performanceEco',  t('preset.performanceEco'),  t('preset.performanceEcoDesc'),  'linear-gradient(90deg, #64748B, #3B82F6, #10B981)'],
    ];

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
            ? { background: activePal.layer1, color: activePal.fg, borderColor: activePal.border2 }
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
        h(
          'div',
          {
            style: showRainbowHead
              ? {
                  fontSize: '15px',
                  fontWeight: 700,
                  marginBottom: '5px',
                  backgroundImage: previewHeadGrad,
                  backgroundSize: s.rainbowMode === 'flow' || s.rainbowMode === 'headings' ? '200% 100%' : '100% 100%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }
              : { fontSize: '15px', fontWeight: 700, marginBottom: '5px', color: s.enabled && s.palette !== 'host' ? activePal.primary : undefined },
          },
          t('preview.heading')
        ),
        h(
          'div',
          {
            style: showRainbowBody
              ? {
                  fontSize: '12.5px',
                  lineHeight: 1.55,
                  backgroundImage: previewProseGrad,
                  backgroundSize: s.rainbowMode === 'flow' ? '200% 100%' : '100% 100%',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }
              : { fontSize: '12.5px', lineHeight: 1.55, opacity: 0.86 },
          },
          t('preview.body')
        )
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
        h('div', { style: { fontSize: '12px', fontWeight: 600, marginTop: '4px', opacity: 0.86 } }, t('preset.title')),
        h(
          'div',
          { className: 'op-preset-grid' },
          ...presetCards.map(([key, title, desc, swatch]) =>
            h(
              'button',
              {
                key,
                type: 'button',
                className: 'op-preset-card',
                'data-active': String(matchesPreset(s, PRESETS[key])),
                onClick: () => runtime.patch(PRESETS[key]),
              },
              h('span', { className: 'op-preset-swatch', style: { background: swatch } }),
              h('span', { className: 'op-preset-name' }, title),
              h('span', { className: 'op-preset-desc' }, desc)
            )
          )
        )
      ),

      // Section 1: Theme Colors & Safe Frosted Glass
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
            { value: 'codexDusk', label: t('opt.palette.codexDusk') },
            { value: 'tokyoNight', label: t('opt.palette.tokyoNight') },
            { value: 'catppuccinMocha', label: t('opt.palette.catppuccinMocha') },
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
        }),
        h(ToggleRow, { label: t('field.frostedGlass'), desc: t('field.frostedGlassDesc'), checked: s.frostedGlass, onChange: (v) => patch('frostedGlass', v) }),
        s.frostedGlass
          ? [
              h(SliderRow, { key: 'gb', label: t('field.glassBlur'), desc: t('field.glassBlurDesc'), value: s.glassBlur, min: 4, max: 40, step: 1, unit: 'px', onChange: (v) => patch('glassBlur', v) }),
              h(SliderRow, { key: 'go', label: t('field.glassOpacity'), desc: t('field.glassOpacityDesc'), value: s.glassOpacity, min: 40, max: 96, step: 2, unit: '%', onChange: (v) => patch('glassOpacity', v) }),
            ]
          : null
      ),

      // Section 2: Native Widgets & Pixel Companions
      h(
        'div',
        { className: secCls },
        h('h3', { className: 'op-section-title' }, t('section.widgets')),
        h('p', { className: 'op-section-desc' }, t('section.widgetsDesc')),
        h(ToggleRow, { label: t('field.telemetryVial'), desc: t('field.telemetryVialDesc'), checked: s.telemetryVial, onChange: (v) => patch('telemetryVial', v) }),
        h(SegmentRow, {
          label: t('field.effortSliderMode'),
          desc: t('field.effortSliderModeDesc'),
          value: s.effortSliderMode,
          options: [
            { value: 'menu', label: t('opt.effort.menu') },
            { value: 'inline', label: t('opt.effort.inline') },
            { value: 'off', label: t('opt.effort.off') },
          ],
          onChange: (v) => patch('effortSliderMode', v),
        }),
        h(ToggleRow, { label: t('field.periodicPicker'), desc: t('field.periodicPickerDesc'), checked: s.periodicPicker, onChange: (v) => patch('periodicPicker', v) }),
        h(ToggleRow, { label: t('field.modelGlyphs'), desc: t('field.modelGlyphsDesc'), checked: s.modelGlyphs, onChange: (v) => patch('modelGlyphs', v) }),
        h(SegmentRow, {
          label: t('field.petStage'),
          desc: t('field.petStageDesc'),
          value: s.petStage,
          options: [
            { value: 'aboveComposer', label: t('opt.petStage.above') },
            { value: 'off', label: t('opt.petStage.off') },
          ],
          onChange: (v) => patch('petStage', v),
        }),
        s.petStage !== 'off'
          ? [
              h(ToggleRow, { key: 'pc', label: t('field.petClaude'), desc: t('field.petClaudeDesc'), checked: s.petClaude, onChange: (v) => patch('petClaude', v) }),
              h(ToggleRow, { key: 'pg', label: t('field.petGemini'), desc: t('field.petGeminiDesc'), checked: s.petGemini, onChange: (v) => patch('petGemini', v) }),
              h(ToggleRow, { key: 'px', label: t('field.petCodex'), desc: t('field.petCodexDesc'), checked: s.petCodex, onChange: (v) => patch('petCodex', v) }),
              h(ToggleRow, { key: 'pd', label: t('field.petDeepSeek'), desc: t('field.petDeepSeekDesc'), checked: s.petDeepSeek, onChange: (v) => patch('petDeepSeek', v) }),
              h(ToggleRow, { key: 'pm', label: t('field.petMiniPile'), desc: t('field.petMiniPileDesc'), checked: s.petMiniPile, onChange: (v) => patch('petMiniPile', v) }),
            ]
          : null
      ),

      // Section 3: Optical Rendering, DSH Chrome & Streaming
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
        h(ToggleRow, { label: t('field.velvetStream'), desc: t('field.velvetStreamDesc'), checked: s.velvetStream, onChange: (v) => patch('velvetStream', v) }),
        h(ToggleRow, { label: t('field.streamCursor'), desc: t('field.streamCursorDesc'), checked: s.streamCursor, onChange: (v) => patch('streamCursor', v) }),
        h(ToggleRow, { label: t('field.smoothCaret'), desc: t('field.smoothCaretDesc'), checked: s.smoothCaret, onChange: (v) => patch('smoothCaret', v) }),
        h(ToggleRow, { label: t('field.sidebarRestyle'), desc: t('field.sidebarRestyleDesc'), checked: s.sidebarRestyle, onChange: (v) => patch('sidebarRestyle', v) }),
        h(ToggleRow, { label: t('field.sidebarCompact'), desc: t('field.sidebarCompactDesc'), checked: s.sidebarCompact, onChange: (v) => patch('sidebarCompact', v) }),
        h(ToggleRow, { label: t('field.codeGlow'), desc: t('field.codeGlowDesc'), checked: s.codeGlow, onChange: (v) => patch('codeGlow', v) }),
        h(ToggleRow, { label: t('field.codeFold'), desc: t('field.codeFoldDesc'), checked: s.codeFold, onChange: (v) => patch('codeFold', v) })
      ),

      // Section 4: Optional OKLCH Rainbow Typography
      h(
        'div',
        { className: secCls },
        h('h3', { className: 'op-section-title' }, t('section.rainbow')),
        h('p', { className: 'op-section-desc' }, t('section.rainbowDesc')),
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
        }),
        s.rainbowMode !== 'off'
          ? [
              h(SegmentRow, {
                key: 'rv',
                label: t('field.rainbowVibrancy'),
                desc: t('field.rainbowVibrancyDesc'),
                value: s.rainbowVibrancy,
                options: [
                  { value: 'pastel', label: t('opt.vibrancy.pastel') },
                  { value: 'balanced', label: t('opt.vibrancy.balanced') },
                  { value: 'vivid', label: t('opt.vibrancy.vivid') },
                ],
                onChange: (v) => patch('rainbowVibrancy', v),
              }),
              h(SliderRow, { key: 'rs', label: t('field.rainbowStrength'), desc: t('field.rainbowStrengthDesc'), value: s.rainbowStrength, min: 20, max: 100, step: 5, unit: '%', onChange: (v) => patch('rainbowStrength', v) }),
              h(ToggleRow, { key: 'tg', label: t('field.textGlow'), desc: t('field.textGlowDesc'), checked: s.textGlow, onChange: (v) => patch('textGlow', v) }),
            ]
          : null
      ),

      // Section 5: Spring Physics, Typography & Performance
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

      // Section 6: Custom CSS
      h(
        'div',
        { className: secCls },
        h('h3', { className: 'op-section-title' }, t('section.css')),
        h('p', { className: 'op-section-desc' }, t('section.cssDesc')),
        h('textarea', {
          className: 'op-textarea',
          value: cssDraft,
          maxLength: 64 * 1024,
          spellCheck: false,
          placeholder: t('css.placeholder'),
          'aria-label': t('section.css'),
          onChange: (e) => setCssDraft(e.target.value.slice(0, 64 * 1024)),
          onKeyDown: (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
              e.preventDefault();
              patch('userCss', cssDraft);
            }
          },
        }),
        h(
          'div',
          { style: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginTop: '4px' } },
          h('span', { style: { fontSize: '11px', opacity: 0.68 } }, cssDirty ? t('css.unsaved') : `${cssDraft.length} / 65536`),
          h(
            'div',
            { style: { display: 'flex', gap: '8px' } },
            h('button', { type: 'button', className: 'op-s-btn', onClick: () => { setCssDraft(''); patch('userCss', ''); } }, t('actions.clearCss')),
            h('button', { type: 'button', className: 'op-s-btn op-s-btn-primary', onClick: () => patch('userCss', cssDraft) }, t('actions.applyCss'))
          )
        )
      ),

      h('div', { className: 'op-credits' }, t('credits.text'))
    );
  };
}
