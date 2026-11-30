<div align="center">

# 《命运扳机》悬念站倒计时档案

### MYBJ Suspense Countdown Archive

**公开源码索引 · 倒计时复核 · 本地复现**

**Public source index · countdown review · local demo**

非官方 · 非商业 · 仅用于技术研究与评论

Unofficial · non-commercial · research and commentary only

[中文完整版](README.zh-CN.md) · [English](README.en.md) · [Findings 中文](docs/findings.zh-CN.md) · [Findings English](docs/findings.en.md) · [Hotfix](docs/hotfix-2026-11-30.md) · [Demo](demo/README.md) · [Redaction](docs/redaction.md) · [Audio notes](docs/audio-notes.md)

</div>

---

## 这是什么 / What this is

这是对 `https://mybj.qq.com/act/suspence/` 公开静态页面的一次可复核整理：PC/移动端源码索引与关键片段、素材 URL 索引、时间线整理、以及一个本地可运行的倒计时复现。所有结论都尽量区分“源码事实”“强推断”和“未核实”。

A reproducible study of the public static page at `https://mybj.qq.com/act/suspence/`: desktop/mobile source index and excerpts, an asset URL index, timeline notes, and a runnable local countdown demo. Claims are labelled as source facts, strong inferences, or unverified.

> 本项目与腾讯、《命运扳机》官方无关。不是漏洞报告，不包含客户端解包、登录数据或非公开接口。
>
> This project is not affiliated with Tencent or the game. It is not a vulnerability report and contains no client unpacking, account data, or private APIs.

---

## 五个核心发现 / Five key findings

### 1. 旧版倒计时会在 12-01 回跳，16:53 已修复

The older countdown reset at 12-01 10:00; it was fixed at 16:53.

**2026-11-30 16:53 CST 之前**，主 JS 先把目标设为 `containerSwitchTime`（12-01 10:00），到点后才切换为 CMS 的最终结束时间（12-03 09:00）。旧版会看到：

```text
12-01 09:59:59   00:00:01
12-01 10:00:00   47:00:00  ← 目标切换，数字回跳
12-02 10:00:00   23:00:00
12-03 09:00:00   00:00:00 → 跳转
```

2026-11-30 16:53 的更新已把目标固定为最终结束时间，回跳消失；现在打开官网应看到到 12-03 09:00 的连续倒计时。详见 [hotfix 记录](docs/hotfix-2026-11-30.md)。

The hotfix removed this behavior; the target is now fixed to the final end time. See the [hotfix note](docs/hotfix-2026-11-30.md).

### 2. 36 段未来剧情，一开始就全部在 HTML 里

All 36 future-stage messages are present in the initial HTML.

4 个 `.popup-stage` × 9 条文案，全部由 CSS `display:none` 隐藏；时间锁只控制显示，不是服务端权限。打开开发者工具即可读到完整剧本。

Four `.popup-stage` blocks × 9 messages each are hidden only by CSS. The time lock is presentational, not a server-side gate.

### 3. “关闭”按钮是假的

The close button does not close anything.

`.closed` 没有绑定 click；点击事件统一落在 `.pageWrapper` 上，触发 `showRandomPopup()`。点关闭图标会冒泡到外层，反而再弹一个。红色阶段 10 秒自动关，绿色阶段 2 秒，最多同时 9 个。

`.closed` has no click handler. Clicks bubble to `.pageWrapper`, which calls `showRandomPopup()`. Clicking the close icon spawns another popup. Red-stage popups auto-close after 10s; green-stage after 2s; max 9 at once.

### 4. 时间锁可以被本地时间绕过

The client-side time lock can be bypassed with the local clock.

`fetchServerTime()` 在接口失败时回退到 `Date.now()`；所有阶段判断都在客户端。屏蔽时间接口、把系统时间改到 12-02，再刷新页面，就能直接看到后面的阶段。

`fetchServerTime()` falls back to `Date.now()` on failure, and all stage gating is client-side. Block the time endpoint, set the system clock to 12-02, reload, and later stages become visible.

### 5. PC 端第三、四阶段素材缺失，移动端也没有视频

PC stage 3/4 assets are missing; mobile has no videos at all.

- PC：`bg3.jpg`、`bg4.jpg` 和两个 MP4 都是 1,475B 的 HTML 壳页；
- 移动端：4 张背景齐全，但 `m.html` 里没有任何 `<video>`；
- CMS 结束时间是 09:00，比注释里的 10:00 早一小时，第四阶段实际只有 23 小时。

- PC: `bg3.jpg`, `bg4.jpg`, and both MP4 URLs return a 1,475-byte HTML shell.
- Mobile: all four backgrounds exist, but `m.html` contains no `<video>` elements.
- CMS ends at 09:00, one hour earlier than the code comment; stage 4 is 23 hours long.

---

## 证据分级 / Evidence grades

| 级别 / Grade | 含义 / Meaning | 例子 / Example |
|---|---|---|
| A · 源码事实 | 可直接在包内源码/文件中复核 | 时间常量、CMS 字段、HTML 文案 |
| B · 强推断 | 有明确技术证据，但缺少原始响应头/访问日志 | PC 素材 404 壳页、视频未上传 |
| C · 弱推断 | 只有间接记录，不能当事实 | 第三方域名历史、所有权变化 |
| D · 已脱敏/移出 | 涉及第三方或不适合公开 | 原始 RDAP 联系人、内部 SAN |

本项目不再把 C 级推断写成结论；第三方域名相关内容已脱敏并从核心结论中移出。
C-grade inferences are no longer presented as conclusions; third-party domain material has been redacted and removed from the core findings.

---

## 仓库结构 / Repository layout

```text
.
├── archive/
│   ├── 01_source/          # hash manifest, URL/MD5 index, short excerpts
│   ├── 02_assets/          # asset URL index only; no official art binaries
│   ├── 03_infographics/    # 5 text/source-only visual files, 4 distinct visuals
│   └── 04_data/            # sanitized timeline + redacted CT/RDAP summaries
├── demo/
│   ├── site/               # runnable local demo
│   └── README.md
├── docs/
│   ├── findings.zh-CN.md
│   ├── findings.en.md
│   └── redaction.md
├── NOTICE.md
└── README.md
```

---

## 本地 Demo / Local demo

```bash
cd demo
./run.sh
```

然后打开 / Then open:

```text
http://127.0.0.1:8765/?t=2026-12-01T09%3A59%3A56%2B08%3A00
```

约 4 秒后，页面会从 `00:00:0x` 跳到 `47:00:00`，同时 Id 切到 Ego。左上角“重播”可重复观看。

After about 4 seconds, the page jumps from `00:00:0x` to `47:00:00` and switches from Id to Ego. Use “Replay” to watch again.

Demo 说明 / Demo notes:

- 独立的最小复现，不是官方源码镜像；复现的是 **2026-11-30 16:53 之前**的回跳行为。
- 纯 CSS 占位美术，无官方图片/视频/音频。
- 原包没有视频/音频文件；官方素材请按 URL 索引自行获取。

- A minimal independent reproduction, not a mirror of the official source; it reproduces the **pre-16:53** reset behavior.
- Pure-CSS placeholder art; no official images/video/audio.
- The original package has no video/audio files; fetch official assets via the URL index if needed.

---

## 脱敏与权利 / Redaction and rights

- 已移除个人/助手署名、本机路径和无关身份信息；
- 第三方域名替换为 `[redacted-third-party-domain]`；
- 原始 RDAP 联系人、注册商、NS、内部 SAN 已删除或替换；
- 未核实的“域名易主/电商公司旧域名”推断不再作为结论；
- 官方源码、图片、音频/视频引用和游戏素材版权归腾讯及相应权利人所有，**不包含在本仓库的文档许可中**。

- Personal/assistant signatures, local paths, and unrelated identifiers removed.
- Third-party domain replaced with `[redacted-third-party-domain]`.
- Raw RDAP contacts, registrar, nameservers, and internal SANs removed or replaced.
- Unverified ownership-change claims are no longer presented as findings.
- Official source excerpts, images, audio/video references, and game assets remain © Tencent and respective rights holders; they are **not** covered by this repository’s documentation license.

详见 / See [NOTICE.md](NOTICE.md) and [docs/redaction.md](docs/redaction.md).

---

## 引用 / Citation

```text
《命运扳机》悬念站倒计时档案 / MYBJ Suspense Countdown Archive
https://github.com/6750432/mybj-suspense-archive
Accessed: 2026-11-30
```

如果官方或权利人提出异议，请开 issue，内容会及时下架。
If a rights holder objects, please open an issue; content will be removed promptly.
