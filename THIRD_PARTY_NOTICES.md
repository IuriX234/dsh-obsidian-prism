# Third-Party Open Source Notices

`dsh-obsidian-prism` is licensed under **GPL-3.0-only** and cleanly incorporates / adapts the following open-source components:

## 1. Vendored Engines (`vendor/`)

### 1.1 `RMvdesi/obsidian-prism`
- **Repository**: https://github.com/RMvdesi/obsidian-prism
- **License**: `GPL-3.0-only`
- **Scope**:
  - `vendor/crystal-prism-core.js` — WebGL2/2D Daylight Crystal prism refraction & proximity glint renderer
  - `vendor/ripple-core.js` — WebGL2 Horizon Ionized Aurora & interactive glyph matrix wavefield
  - `vendor/vial-core.js` — 24-node shallow-water physical glass context vial
  - `vendor/dual-mascot-rig.js` — 4 pixel AI companions (Claude Crab, Gemini Cat, Codex White Dragon, DeepSeek Deepy Whale) + habitat props, mini pile & drag/throw/stack physics
  - `vendor/motion-engine.js` — 4-tier damped-spring physics micro-interaction engine
  - Authentic color palette tokens for Obsidian Dark, Daylight Crystal Light, Warm Charcoal, Warm Alabaster, and 5 accent tones (`follow`/`cobalt`/`iris`/`amber`/`mono`).

### 1.2 `Microqian2th/dsh-codex-effort-slider`
- **Repository**: https://github.com/Microqian2th/dsh-codex-effort-slider
- **License**: `MIT`
- **Scope**: `vendor/codex-effort-slider.js` integrated as an optional lazy-loaded menu effort slider gated by the `effortSliderMode: 'menu'` setting.

```text
MIT License

Copyright (c) 2026 Microqian2th

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## 2. DSH Community Adaptation & Upstream Credits

### 2.1 `cssn12333/dsh-antigravity-prism`
- **Repository**: https://github.com/cssn12333/dsh-antigravity-prism
- **License**: `GPL-3.0-only`
- **Scope**: DSH `0.2.2-rc.5` surrounding chrome selector patterns (sidebar session tree light-bars/sonar, dockkit panels, user bubble caustic sweep, banner-integrated long code fold pill, 5-stage `CSS.highlights` Velvet Stream fade, and Codex/Tokyo/Catppuccin dark palette presets), rewritten with dual-mode light-safe pure-color `--dsw-specific-menu` tokens and integrated with original `obsidian-prism` Daylight Crystal & Crystal Prism Bar engines.

### 2.2 `0DNANCY/agy-claude-style`
- **Repository**: https://github.com/0DNANCY/agy-claude-style
- **License**: `MIT`
- **Scope**: Foundational palette tokens, spring physics foundation, WebGL2 horizon/glyph wavefield, and pixel mascot foundation inherited via Obsidian Prism.

### 2.3 `wp3171216237/dsh-TUI`
- **Repository**: https://github.com/wp3171216237/dsh-TUI
- **License**: `MIT` (`Copyright (c) 2026 chimney (@wp3171216237)`)
- **Scope**: Visual silhouette, cobalt-blue + white-belly palette, and water-spout concept for the Deepy pixel whale companion inside `vendor/dual-mascot-rig.js`.
