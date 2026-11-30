# 结论与证据索引（中文）

**项目**：《命运扳机》悬念站倒计时档案  
**抓取时间**：2026-11-30（Asia/Shanghai）  
**范围**：公开静态 HTML/CSS/JS、公开图片、公开 HTTP 元数据  
**不包含**：客户端、账号数据、非公开接口、目录扫描

> 完整官方源码不在本仓库镜像；文中文件名指原始抓取，复核入口见 `archive/01_source/source_index.tsv`。

---

## 0. 证据分级

| 级别 | 含义 |
|---|---|
| A | 可在本仓库源码/文件中直接复核 |
| B | 有明确技术证据，但缺原始响应头/访问日志 |
| C | 间接记录，不能当事实 |
| D | 因第三方/隐私原因脱敏或移出 |

---

## 1. 四阶段结构（A）

`pc_index.js` 与 `m_index.js` 中：

```js
var countdownStartTime = "2026-11-29 10:00:00";
var containerSwitchTime = "2026-12-01 10:00:00";
var popupStageStartTimes = [
    countdownStartTime,
    "2026-11-30 10:00:00",
    containerSwitchTime,
    "2026-12-02 10:00:00"
];
```

页面 HTML 有 4 个 `.popup-stage`，每个 9 条文案，共 36 条。

**证据文件**：

- `archive/01_source/excerpts/countdown-config.js`（时间常量）
- `archive/01_source/excerpts/countdown-reset.js`（目标切换）
- `archive/01_source/excerpts/stage-dom.html`（DOM 示例）

**说明**：代码注释把后两阶段叫“绿色”，实际素材是白发 Ego、青白/紫白配色；“绿色”应视为内部代号。

---

## 2. 旧版倒计时在 12-01 回跳到 47 小时（A；11-30 16:53 已修复）

> 本节描述 2026-11-30 16:53 CST 之前的版本。更新见 [`hotfix-2026-11-30.md`](hotfix-2026-11-30.md)。

初始目标为 `containerSwitchTime`，到点后才切换为 CMS 的最终结束时间：

```js
var targetTime = serverTimeAtLoad < containerSwitchTimestamp
    ? containerSwitchTimestamp
    : finalTargetTime;

if (targetTime === containerSwitchTimestamp && currentServerTime >= containerSwitchTimestamp) {
    targetTime = finalTargetTime;
}
var remainingSeconds = Math.max(0, Math.ceil((targetTime - currentServerTime) / 1000));
```

实际显示：

```text
11-29 10:00       48:00:00
11-30 10:00       24:00:00
12-01 09:59:59    00:00:01
12-01 10:00:00    47:00:00
12-02 10:00:00    23:00:00
12-03 09:00:00    00:00:00 → redirect
```

**判断**：旧版代码行为确定；动机不确定。2026-11-30 16:53 的更新已固定 `targetTime` 为最终结束时间，回跳消失。

---

## 3. CMS 结束时间比注释早一小时（A）

`archive/01_source/excerpts/cms-config.js`：

```json
"custom": "{\"be4bc58e-345e-4f84-84f9-3f63ff626e5b\":\"2026-12-03  09:00:00\",\"01efb8ef-dc0f-4f0b-a312-e9d56da5b7db\":\"https://mybj.qq.com\"}"
```

- 主 JS 注释：12-03 10:00
- CMS `custom`：12-03 09:00
- 若线上加载的是这份 CMS 脚本，则实际结束时间为 **09:00**
- 第四阶段因此只有 **23 小时**，不是 24 小时

**注意**：CMS 里的 `timestamp`（11-17 10:18）是配置生成时间，不是活动结束时间；`start_time:0`、`end_time:0`、`is_forever:1` 也不是活动时间。

---

## 4. PC 端第三、四阶段素材缺失（B+）

- `bg3.jpg`、`bg4.jpg`：1,475B HTML 壳页，不是 JPEG
- `c44ddc6189e737a2.mp4`、`9b07a2db359581ae.mp4`：1,475B HTML 壳页，不是视频
- 两个 MP4 的 `Last-Modified` 与官网根页同一秒（11-29 09:10:46），符合错误回落特征

**限制**：本仓库没有保存原始 HTTP 状态行和响应头，因此只能标为强推断，不能写“实测 404”作为唯一证据。

---

## 5. 移动端背景齐全，但没有视频（A）

- `m/bg.jpg`–`m/bg4.jpg` 四张背景均为正常 JPEG
- `m_index.html` 中没有任何 `<video>` 元素
- `m_index.js` 的 `videoElements.length` 为 0，代码允许这种情况

**结论**：“移动端齐全”只适用于背景图；移动端从来没有视频层。

---

## 6. 部署时间线（A/B）

| 北京时间 | 事件 | 证据 |
|---|---|---|
| 11-19 17:10 | 阶段①②视频上传 | Last-Modified |
| 11-27 11:20 | 批量素材上传 | Last-Modified |
| 11-29 09:10 | 官网根页 Last-Modified | HTTP 元数据 |
| 11-29 10:00 | 倒计时起点 | 源码常量 |
| 11-29 10:05 | 主 JS 上传 | Last-Modified |
| 11-29 10:12 | PC/m HTML 上传 | Last-Modified |

**A**：文件更新时间晚于倒计时起点。  
**B**：存在约 12 分钟的页面空窗风险。  
**不可证明**：首批访客必然看到空页；需要访问日志或 CDN 上线记录。

---

## 7. 批量上传数量（更正）

原资料包写“21 个文件”：

> 6 张图 + 2 个音频 + 8 个 UI png + 4 个小图 + m.css = 21

按 `timestamps.tsv` 实际是 **25 个**：

> 6 张大图 + 2 个音频 + 8 个 UI png + 8 个小图 + m.css = 25

原资料包少算了 4 个小图。信息图里的“2 个 png”也不准确。

---

## 8. 请求链与时间源（更正）

- `m_index.html` 第 490 行左右把 `_svr_time/cn/time.js` 注释掉了；
- 同一页面加载了 `footer.min.js`；
- 实际服务器时间走：

```text
POST https://minigame.guangzi.qq.com/starweb/c3vbty4rqv_gt
```

因此“完整请求链 7 条，包含 `_svr_time`”是不准确的。`svr_time.js` 是遗留/烟雾弹文件，内部时间停在 **2026-11-25 16:58:04**，并未生效。

---

## 9. 倒计时边界（更正）

原资料包的信息图称：

> `remainingSeconds === 0` 可能被计时器节流跳过 0，边界很脆。

代码实际是：

```js
var remainingSeconds = Math.max(0, Math.ceil((targetTime - currentServerTime) / 1000));
```

即使后台节流导致一次 tick 跨过目标，结果也会被钳到 0；下一次 tick 仍会命中跳转条件。该结论不成立。

---

## 10. 关闭按钮（A）

- `.closed` 没有点击处理；
- 唯一监听是 `pageWrapper.addEventListener("click", showRandomPopup)`；
- 点击关闭图标会冒泡并再弹一个；
- 红色阶段 10 秒自动关，绿色阶段 2 秒；
- 最多同时 9 个。

这是有意的“错误弹窗关不掉”交互，不是普通 UI。

---

## 11. 时间锁绕过（A）

`fetchServerTime()` 在接口失败时回退到 `Date.now()`，所有阶段判断都在客户端。屏蔽时间接口并修改系统时间，即可提前看到后续阶段。

对宣传页来说不是严重安全问题，但“服务器时间”不是硬锁。

---

## 12. 分享文案的剧透（A）

移动端分享配置：

- 红色阶段标题：“我来引导，我来接管，我来延续”  
  → 这是第二阶段第 10 句；
- 绿色阶段标题：“我来交还，我来纠正，我来守护”  
  → 这是第四阶段第 28 句的变体，原文是“终止”，分享文案写成“纠正”。

分享图 `share-red.png` / `share-green.png` 未被原资料包收录。

---

## 13. 未核实/已脱敏内容（C/D）

原资料包中的第三方域名部分（RDAP/CT 历史、“域名易主”“跨境电商旧域名”）已从核心结论移出，并做了脱敏：

- 原始域名 → `[redacted-third-party-domain]`
- 删除注册商联系人、邮箱、电话、NS、内部 SAN
- 仅保留注册/到期/最后变更日期和证书数量级摘要

原因：

1. RDAP `last changed` 不等于注册人变更；
2. 证书 SAN 只能证明历史子域名用途，不能单独证明所有权变化；
3. 原资料包没有保存第三方域名的页面快照或内容哈希，“镜像站”说法无法复核。

详见 [`redaction.md`](redaction.md)。

---

## 14. 方法限制

- 只有静态文件，没有浏览器网络日志、原始 HTTP 头、WARC；
- `Last-Modified` 不等于上线时间；
- 代码注释可能经过整理，MD5 只能证明包内一致，不能独立证明与线上字节一致；
- 没有访问日志，无法证明“首批访客”看到什么；
- 没有官方确认，所有“是否故意”的判断都是推断。

---

## 15. 快速复核清单

- [x] 删除镜像前，10 个主源码文件的 MD5 已与 `MANIFEST.txt` 核对一致
- [x] 4 个阶段 × 9 条文案 = 36 条
- [x] CMS 结束时间 2026-12-03 09:00:00
- [x] 倒计时在 12-01 10:00 回跳
- [x] PC `bg3/bg4` 为 HTML 壳页
- [x] 移动端无 `<video>`
- [x] `.closed` 无 click handler
- [x] 时间接口失败回退本地时间
- [x] 第三方域名数据已脱敏
