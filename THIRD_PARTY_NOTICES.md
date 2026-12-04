# Third-Party Notices

`dsh-obsidian-prism` is licensed under **GPL-3.0-only** and cleanly incorporates / adapts the following open-source components:

## 1. Vendored Engines (`vendor/`)

### 1.1 `RMvdesi/obsidian-prism` (`v1.0.8`)
- **Repository**: https://github.com/RMvdesi/obsidian-prism
- **License**: `GPL-3.0-only`
- **Scope**:
  - `vendor/crystal-prism-core.js` — WebGL2/2D Daylight Crystal prism refraction & proximity glint renderer
  - `vendor/ripple-core.js` — WebGL2 Horizon Ionized Aurora & interactive glyph matrix wavefield
  - `vendor/vial-core.js` — 24-node shallow-water physical glass context vial
  - `vendor/dual-mascot-rig.js` — 4 pixel AI companions (Claude Crab, Gemini Cat, Codex White Dragon, DeepSeek Deepy Whale) + mini companions & drag/throw/stack physics
  - `vendor/motion-engine.js` — 4-tier damped-spring physics micro-interaction engine
  - Color palette tokens for Obsidian Dark, Daylight Crystal Light, Warm Charcoal, Warm Alabaster, and 5 accent tones (`follow`/`cobalt`/`iris`/`amber`/`mono`).

## 2. Upstream Credits Inherited via Obsidian Prism

### 2.1 `0DNANCY/agy-claude-style`
- **Repository**: https://github.com/0DNANCY/agy-claude-style
- **License**: `MIT`
- **Scope**: Foundational palette tokens, spring physics foundation, WebGL2 horizon/glyph wavefield, and pixel mascot foundation.

### 2.2 `wp3171216237/dsh-TUI`
- **Repository**: https://github.com/wp3171216237/dsh-TUI
- **License**: `MIT` (`Copyright (c) 2026 chimney (@wp3171216237)`)
- **Scope**: Visual silhouette, cobalt-blue + white-belly palette, and water-spout concept for the Deepy pixel whale companion inside `vendor/dual-mascot-rig.js`.

### 2.3 `Microqian2th/dsh-codex-effort-slider`
- **Repository**: https://github.com/Microqian2th/dsh-codex-effort-slider
- **License**: `MIT`
- **Scope**: Visual & interaction inspiration for our clean-room native DSH starfield reasoning effort slider (`src/effort-slider.js`).
