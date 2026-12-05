<div align="center">
  <img src="icon.svg" width="84" height="84" alt="Obsidian Prism DSH Logo" />
  <h1>Obsidian Prism v2 for DeepSeek Harness (<code>dsh-obsidian-prism</code>)</h1>
  <p><strong>融合原版黑曜棱镜与 DSH 深度适配的成熟旗舰版 · 日光水晶 & 暖玉浅色 · 五套深色方案 · 双模纯色安全毛玻璃 · WebGL2 极光与棱镜折射条 · 五级水墨流式淡入 · 24 节点物理水波试管 · Codex 菜单星空推理滑条 · 2D 元素周期表选模 · 四只像素桌宠</strong></p>
</div>

---

## ✨ v2.0 融合优势（原版 Obsidian Prism × 社区版 DSH 深度适配）

1. **彻底根治浅色模式黑底缺陷，深浅双模皆一等公民**
   - **纯色级联安全毛玻璃**：严格遵循 DSH CSS 契约，保证 `--dsw-specific-menu` 与 `--dsw-menu-surface-fill` 始终为纯 `<color>` 值（绝不注入非法/双编码 SVG `url(...)`），确保浅色与深色下的 **任务卡（`TodoPanel`）、队列面板（`QueueDock`）、设置弹窗（`[data-shortcut-modal="settings"]`）与全部下拉菜单** 清透高可读、零黑底。
   - **双浅色 + 五深色 + 原生透传**：完整保留原版 **Daylight Crystal（日光水晶 `#F4F7FB`）** 与 **Warm Alabaster（暖玉羊皮纸 `#F6F4EE`）** 浅色体系；深色同时提供 **Obsidian / Warm Charcoal / Codex 星夜 / 东京夜谱 / 摩卡丝绒 / Host Native** 与全套明暗 Shiki 代码语法配色。
   - **默认克制 + 1 键切换**：默认关闭花哨正文彩虹字，保持原版高定可读性；设置页内置 5 套一键场景预设（含 Codex 星夜、霓虹极光、暖玉羊皮纸、60FPS 省电模式），并支持按需开启 OKLCH 柔光彩虹字（自动避开代码块、数学公式、思考块与链接）。
2. **全套 DSH `0.2.2-rc.5` 真实 DOM 全域铬件精修**
   - **左侧会话树**：精确匹配 `[role="tree"] [role="treeitem"][data-row-key^="session:"]`，选中会话垂直发光灯条、运行中会话彩虹灯条与声呐扫光。
   - **全域光学细节**：顶栏毛玻璃与流光底线、活动标签彩虹下划线、右栏 Dockkit 卡片与浮动面板、文件树搜索槽、激光拖拽分隔条、用户消息气泡发送焦散扫光、思考块色带、发光发送键与旋转棱镜停止环。
   - **顶栏集成代码块折叠**：超过 28 行的代码块在 Banner 右侧嵌入磨砂「折叠 / 展开」胶囊，流式输出完成后自动启用。
3. **6 大原版与社区核心引擎按需懒加载**
   - **`crystal-prism-core`**：原版日光水晶输入框顶部 WebGL2 光学折射条与指针微光。
   - **`ripple-core`**：采用 DSH `display: contents` + `z-index: -1` 堆叠契约的 WebGL2 地平线极光 + 交互字符矩阵波纹 + 三棱镜光束。
   - **`vial-core`**：精确贴合 DSH `22px` 底部栏高度的遥测胶囊（`tok/s`、累计 Token、缓存命中率、迷你水柱）+ 双栏物理水波上下文试管弹窗（模型信息、TTFT/TPS、System/Messages/Tools 液层悬停联动、缓存命中进度条）。
   - **`dual-mascot-rig`**：精准贴合输入框顶边且位于 `TodoPanel` 下方的四只像素伙伴舞台（Claude 小蟹 / Gemini 紫猫 / Codex 白龙 / DeepSeek 鲸鱼，支持单独开关、可选迷你蟹、拖拽甩抛、叠高塔、受光联动、打字互动与弹窗自动避让）。
   - **`codex-effort-slider` + 内联双模式 + 2D 元素周期表选模 (`Alt+M`)**：默认直接在原生模型菜单的「推理等级」行注入 Codex 星空变色滑条并为模型按钮加彩环（零额外占位），也可切换为输入框内联一键胶囊；配合原生 2D 元素周期表模型控制台，一键筛选阵营并切换模型与推理强度。
   - **`motion-engine` + Velvet Stream + Smooth Caret**：4 档阻尼弹簧微交互、原生 `CSS.highlights` 五级水墨流式淡入、IME 安全的流体平滑光标、FPS 上限治理、窗口失焦自动休眠与 `@local/dsh-wallpaper` 壁纸透光自动兼容。

---

## 📦 安装方式

### DeepSeek Harness Desktop（桌面端）
使用 DSH 桌面端自带 CLI（Windows 默认路径位于安装目录 `resources\runtime\cli\bin\dsh.cmd`）：
```powershell
& "D:\Program Files\DSH\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add github:IuriX234/dsh-obsidian-prism
```

### DSH Web CLI
```bash
dsh plugin --profile web add github:IuriX234/dsh-obsidian-prism
```

安装完成后，请**完全退出并重新启动 DeepSeek Harness**，随后在 **设置 → Obsidian Prism** 中即可实时预览与微调全部选项。

---

## 🛠 开发与测试

本项目零第三方 npm 运行时依赖，只需 Node.js：
```bash
npm run build   # 从 vendor/* 与 src/* 编译生成 client.js
npm run check   # 语法检查 index.js 与 client.js
npm test        # 运行 Mock DSH 环境全链路自动化测试（含浅色毛玻璃安全契约校验）
```

---

## 🙏 开源致谢与许可

本项目采用 **GNU General Public License v3.0 (`GPL-3.0-only`)** 开源许可，详见 [LICENSE](./LICENSE)、[NOTICE](./NOTICE) 与 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
- 核心光学与物理引擎源自 [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism)（GPL-3.0-only）。
- 模型菜单星空推理滑条源自 [Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)（MIT）。
- DSH 全域 DOM 适配与部分动效思路参考自 [cssn12333/dsh-antigravity-prism](https://github.com/cssn12333/dsh-antigravity-prism)（GPL-3.0-only）。
