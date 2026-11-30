# 本地倒计时复现 / Local countdown demo

**不是官方源码镜像，也不包含官方美术；演示的是已修复前的回跳。**  
**Not a mirror of the official source, no official art; it demonstrates the pre-fix reset.**

这是一个独立的最小复现：只用原生 HTML/CSS/JS 复现 **2026-11-30 16:53 之前**的 12-01 倒计时回跳、Id → Ego 切换和“关不掉的错误弹窗”。  
A minimal independent reproduction using only vanilla HTML/CSS/JS. It reproduces the **pre-16:53** 12-01 countdown reset, the Id → Ego switch, and the “error popups that cannot be closed” behavior.

## 启动 / Run

```bash
cd demo
./run.sh
```

打开 / Open:

```text
http://127.0.0.1:8765/?t=2026-12-01T09%3A59%3A56%2B08%3A00
```

约 4 秒后，页面从 `00:00:0x` 跳到 `47:00:00`，同时 Id 切到 Ego。左上角“重播”可重复观看。  
After about four seconds, the page jumps from `00:00:0x` to `47:00:00` and switches from Id to Ego. Use “Replay” to watch again.

## 直接看 47 档 / Jump straight to 47

```text
http://127.0.0.1:8765/?t=2026-12-01T10%3A00%3A01%2B08%3A00
```

## 实现说明 / Implementation notes

- 纯 HTML/CSS/JS，无框架、无外部脚本；
- 背景是 CSS 渐变与扫描线，不是官方角色图；
- 计时逻辑是独立重写的最小模型，不是官方 JS 的复制；
- 时间源由 `?t=` 参数模拟，便于观察回跳；
- 点击页面会生成随机错误弹窗；关闭按钮故意没有绑定处理，点击它反而会再弹一个；
- 弹窗最多 9 个，6 秒自动消失。

- Vanilla HTML/CSS/JS, no framework or external scripts.
- Backgrounds are CSS gradients and scanlines, not official character art.
- The timer is a small independent model, not a copy of the official JS.
- The `?t=` parameter simulates the clock so the reset can be observed.
- Clicking the page spawns random error popups; the close button intentionally has no handler, so clicking it spawns another.
- At most nine popups; each auto-removes after six seconds.

## 目录 / Layout

```text
demo/
├── site/
│   ├── index.html
│   ├── demo.css
│   └── demo.js
└── run.sh
```
