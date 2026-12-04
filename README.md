<div align="center">
  <img src="icon.svg" width="84" height="84" alt="Obsidian Prism DSH Logo" />
  <h1>Obsidian Prism for DeepSeek Harness (<code>dsh-obsidian-prism</code>)</h1>
  <p><strong>黑曜棱镜 1:1 DSH 原生复刻版 · 日光水晶 & 暖玉浅色 · 黑曜深色 · WebGL2 极光与棱镜折射条 · 24 节点物理水波试管 · 4 像素桌宠 · 原生推理滑条 · 2D 元素周期表模型选择器</strong></p>
</div>

---

## ✨ 相比原版与现有移植版的优势

1. **完整 1:1 还原原版美学（深色与浅色同等精雕）**
   - **浅色模式一等公民**：完整移植原版 **Daylight Crystal（日光水晶 `#F4F7FB` + 蓝宝石高光）** 与 **Warm Alabaster（暖玉羊皮纸 `#F6F4EE` + 陶土红）** 两套日间预设，并挂载原版 `crystal-prism-core.js` WebGL2 棱镜折射条与指针星芒。
   - **克制的黑曜与暖炭暗色**：精确复用原版 `obsidian`（`#0B0B0E`）与 `warm`（`#141413`）色阶、Prism / Neon 双暗色光晕、5 套强调色（`follow / cobalt / iris / amber / mono`）与 3 档圆角几何。
   - 默认关闭花哨彩虹字（保持原版高定克制质感），需要时可在设置中按需开启 `headings / static / flow`。
2. **100% DSH 原生 API 接入，零脆弱 DOM 模拟点击**
   - **24 节点物理水波上下文试管**：直连 DSH 官方 `useProjection('contextPressure' | 'contextBreakdown' | 'tokenUsage' | 'sessionStats')`，动态读取真实上下文窗口与 System / Conversation / Tools 分项占用。
   - **原生星空推理强度滑条（Effort Slider）**：直连 `ctx.modelDirectories.directoryFor(sessionId).select(...)`，自动适配当前模型支持的全部推理档位。
   - **2D 元素周期表模型选择器（`Alt+M`）**：直连 DSH 官方 `modelDirectories`，按阵营（DeepSeek / Gemini / Claude / OpenAI / Qwen / Kimi）以元素周期表矩阵展示并一键切换模型与推理档位。
3. **按需懒加载 + 性能治理 + 本地壁纸自动兼容**
   - 5 个 vendored 引擎（`crystal-prism-core`、`ripple-core`、`vial-core`、`dual-mascot-rig`、`motion-engine`）全部采用**按需懒加载**，关闭即刻释放显存与监听。
   - 内置 `performanceMode`（性能/均衡/画质）、`targetFps`（60/120/180/native）帧率上限、`ambientIntensity` 光强与**窗口失焦/标签隐藏自动休眠**。
   - **原生兼容 `@local/dsh-wallpaper`**：自动识别壁纸插件并将底色切换为通透水晶薄纱，避免遮挡自定义壁纸。

---

## 📦 安装方式

### DeepSeek Harness Desktop（桌面端）
使用 DSH 桌面端自带 CLI（Windows 默认在安装目录 `resources\runtime\cli\bin\dsh.cmd`）：
```powershell
& "D:\Program Files\DSH\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add github:IuriX234/dsh-obsidian-prism
```

### DSH Web CLI
```bash
dsh plugin --profile web add github:IuriX234/dsh-obsidian-prism
```

安装完成后，请**完全退出并重新启动 DeepSeek Harness**，随后在 **设置 → Obsidian Prism** 中即可实时预览与调整全部选项。

---

## 🛠 开发与测试

本项目零第三方 npm 运行时依赖，只需 Node.js：
```bash
npm run build   # 从 vendor/* 与 src/* 编译生成 client.js
npm run check   # 语法检查 index.js 与 client.js
npm test        # 运行 Mock DSH 环境全链路自动化测试
```

---

## 🙏 开源致谢与许可

本项目采用 **GNU General Public License v3.0 (`GPL-3.0-only`)** 开源许可，详见 [LICENSE](./LICENSE)、[NOTICE](./NOTICE) 与 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。核心视觉与物理引擎移植自 [RMvdesi/obsidian-prism](https://github.com/RMvdesi/obsidian-prism)。
