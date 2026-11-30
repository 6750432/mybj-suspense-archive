# 《命运扳机》悬念站倒计时档案

**公开源码索引、倒计时复核与本地复现**

非官方、非商业，仅用于技术研究与评论。

[English](README.en.md) · [仓库首页](README.md) · [证据与结论](docs/findings.zh-CN.md) · [Hotfix](docs/hotfix-2026-11-30.md) · [BGM 说明](docs/audio-notes.md) · [Demo](demo/README.md)

---

## 1. 对象与范围

- 对象：`https://mybj.qq.com/act/suspence/` 及其公开静态资源
- 抓取时间：2026-11-30（Asia/Shanghai）
- 内容：PC/移动端源码索引与关键片段、素材 URL 索引、时间戳整理、本地 demo
- 不包含：客户端安装包、解包产物、登录数据、非公开接口、目录扫描结果

本项目只处理公开可访问的静态页面与公开元数据。它不是漏洞报告，也不代表官方立场。

---

## 2. 四阶段时间线

| 阶段 | 时间（北京时间） | 源码注释名 | 实际画面 |
|---|---|---|---|
| ① | 11-29 10:00 — 11-30 09:59 | 红色模糊 | 红发 Id + 故障模糊 |
| ② | 11-30 10:00 — 12-01 09:59 | 红色清晰 | 红发 Id + 清晰 |
| ③ | 12-01 10:00 — 12-02 09:59 | 绿色模糊 | 白发 Ego + 故障 |
| ④ | 12-02 10:00 — 12-03 09:00 | 绿色清晰 | 白发 Ego + 清晰 |

说明：

- 代码注释把后两阶段叫“绿色”，但实际素材是白发 Ego、青白/紫白配色；  
  “绿色”更像内部阶段代号，不建议按字面理解。
- 第四阶段只有 23 小时：CMS 结束时间是 `2026-12-03 09:00:00`，不是注释里的 10:00。
- 最终跳转地址为 `https://mybj.qq.com`。

---

## 3. 旧版倒计时为什么会回跳（已于 11-30 16:53 修复）

> 本节描述 **2026-11-30 16:53 CST 之前**的版本。更新记录见 [hotfix 文档](docs/hotfix-2026-11-30.md)。

`pc_index.js` 的初始目标并不是最终结束时间：

```js
var targetTime = serverTimeAtLoad < containerSwitchTimestamp
    ? containerSwitchTimestamp   // 12-01 10:00
    : finalTargetTime;           // 12-03 09:00
```

到 12-01 10:00 时，先切换目标，再计算剩余时间：

```js
if (targetTime === containerSwitchTimestamp && currentServerTime >= containerSwitchTimestamp) {
    targetTime = finalTargetTime;
}
var remainingSeconds = Math.max(0, Math.ceil((targetTime - currentServerTime) / 1000));
```

因此实际显示为：

```text
11-29 10:00       48:00:00
11-30 10:00       24:00:00
12-01 09:59:59    00:00:01
12-01 10:00:00    47:00:00   ← 数字回跳
12-02 10:00:00    23:00:00
12-03 09:00:00    00:00:00 → 跳转
```

它不会在 12-01 走到 0 再重启，而是在 `00:00:01` 的下一 tick 直接跳到 47 小时。  
2026-11-30 16:53 的更新已把 `targetTime` 固定为最终结束时间，这个回跳已消失；现在官网是到 12-03 09:00 的连续倒计时。

---

## 4. 36 段未来剧情全部提前下发

`pc_index.html` / `m_index.html` 里各有 4 个 `.popup-stage`，每个 9 条文案，共 36 条：

- “即将前往‘完美的未来’”
- “变量即错误”
- “变量即可能”
- “先觉者，我需要你的力量”
- “我将阻止这一切”

未到时间的阶段只由 CSS 隐藏：

```css
.popup-stage { display: none; }
.pop { display: none; }
```

所以时间锁只是显示锁，不是服务端权限。打开开发者工具即可读完整个剧本。

---

## 5. “关闭”按钮是假的

`.closed` 只有样式，没有点击处理。唯一的点击逻辑是：

```js
pageWrapper.addEventListener("click", showRandomPopup);
```

点击关闭图标时，事件冒泡到 `.pageWrapper`，结果是再弹一个随机错误弹窗。

- 红色阶段：10 秒自动关闭；
- 绿色阶段：2 秒自动关闭；
- 最多同时 9 个，超过就关闭最早的一个；
- 弹窗位置和顺序都是随机。

这是有意的“错误弹窗关不掉”交互，不是普通关闭按钮。

---

## 6. 时间锁可以被本地时间绕过

`fetchServerTime()` 在接口失败时回退到本地时间：

```js
var fallback = function () {
    var localTime = String(Date.now());
    console.warn("接口时间获取失败，使用本地时间兜底：", localTime);
    return localTime;
};
```

所有阶段判断都在客户端。屏蔽时间接口、把系统时间改到 12-02，再刷新页面，就能直接看到后面的阶段；改到 12-03 09:00 之后，会触发跳转。

对宣传页来说这不是严重安全问题，但“服务器时间”不是硬锁。

---

## 7. 素材与部署

> 本仓库只保留素材 URL 索引，不包含官方图片/视频/音频文件。
> This repository keeps only the asset URL index, not official image/video/audio binaries.

### PC 端

- `bg3.jpg`、`bg4.jpg`：1,475B HTML 壳页，不是 JPEG；
- `c44ddc6189e737a2.mp4`、`9b07a2db359581ae.mp4`：1,475B HTML 壳页，不是视频；
- 结果：PC 第三、四阶段背景和视频都缺失。

### 移动端

- 4 张背景 `m/bg.jpg`–`m/bg4.jpg` 齐全；
- `m.html` 没有任何 `<video>` 元素；
- 因此“移动端齐全”只在背景图层面成立。

### 时间线

| 北京时间 | 事件 | 证据等级 |
|---|---|---|
| 11-19 17:10 | 阶段①②视频上传 | A |
| 11-27 11:20 | 批量素材上传；PC `bg3/bg4` 不在其中 | A |
| 11-29 09:10 | 官网根页 Last-Modified | A |
| 11-29 10:00 | 倒计时常量起点 | A |
| 11-29 10:05 | `index.js` / `index_m.js` Last-Modified | A |
| 11-29 10:12 | `index.html` / `m.html` Last-Modified | A |

“首批访客看到空页”是从 Last-Modified 推出来的，不是访问日志证明；应标为 B 级推断。

---

## 8. 证据分级

| 级别 | 含义 | 例子 |
|---|---|---|
| A · 源码事实 | 包内可直接复核 | 时间常量、CMS 字段、HTML 文案 |
| B · 强推断 | 有技术证据，但缺原始响应头/访问日志 | 素材 404、视频未上传、空窗 |
| C · 弱推断 | 只有间接记录 | 第三方域名历史、所有权变化 |
| D · 已脱敏 | 不适合公开 | RDAP 联系人、内部 SAN |

本项目只把 A/B 写进核心结论；C 级内容已移出或脱敏。

---

## 9. 仓库结构

```text
archive/
  01_source/          原始 MD5 清单 + URL/大小/MD5 索引 + 短片段；不镜像全文
  02_assets/          素材 URL 索引；不包含官方美术文件
  03_infographics/    5 个纯文字/源码型信息图文件，4 组不同内容
  04_data/            脱敏后的时间线、CT 摘要、RDAP 摘要
demo/
  site/               本地可运行复现
docs/
  findings.zh-CN.md
  findings.en.md
  redaction.md
```

---

## 10. 本地 Demo

```bash
cd demo
./run.sh
```

打开：

```text
http://127.0.0.1:8765/?t=2026-12-01T09%3A59%3A56%2B08%3A00
```

约 4 秒后，页面从 `00:00:0x` 跳到 `47:00:00`，同时 Id 切到 Ego。左上角“重播”可重复观看。

Demo 的定位：

- 独立的最小复现，不是官方源码镜像；
- 复现的是 **2026-11-30 16:53 之前**的 12-01 回跳、Id/Ego 切换和错误弹窗行为；
- 纯 CSS 占位美术，无官方图片/视频/音频；
- 完整官方源码请按 `source_index.tsv` 的 URL 自行获取。

---

## 11. 脱敏说明

已处理：

- 移除个人/助手署名、本机路径、无关身份信息；
- 第三方域名替换为 `[redacted-third-party-domain]`；
- 原始 RDAP 联系人、注册商、NS、内部 SAN 删除或替换；
- 未核实的“域名易主/电商公司旧域名”推断不再作为结论；
- 不包含任何 API key、Cookie、账号数据。

未处理：

- 官方域名 `mybj.qq.com` 与官方静态资源 URL 仍保留，因为它们是研究对象；
- 源码中的公开埋点 ID 保留，作为原始证据的一部分。

详见 [docs/redaction.md](docs/redaction.md)。

---

## 12. 版权与免责声明

- 官方源码、图片、音频/视频引用、游戏素材和商标版权归腾讯及相应权利人所有。
- 本仓库的原始分析文字和整理工作按 CC BY-NC 4.0 共享；**该许可不覆盖官方素材或衍生源码**。
- 本项目与腾讯、《命运扳机》官方无关，不代表官方确认。
- 若权利人提出异议，请开 issue，内容会及时下架。

详见 [NOTICE.md](NOTICE.md)。

---

## 13. 引用

```text
《命运扳机》悬念站倒计时档案 / MYBJ Suspense Countdown Archive
https://github.com/6750432/mybj-suspense-archive
Accessed: 2026-11-30
```
