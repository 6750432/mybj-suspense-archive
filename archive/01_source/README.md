# 源码索引与关键片段 / Source index and excerpts

**本目录不镜像完整官方源码。**  
**This directory does not mirror the full official source.**

只保留：

- `MANIFEST.txt`：原始抓取的 10 个主文件 + 合并文件的 MD5 清单；
- `source_index.tsv`：每个主文件的原始 URL、字节数、MD5、用途；并追加 2026-11-30 16:53 hotfix 后的 PC/移动端 JS 哈希；
- `excerpts/`：为复核关键机制而保留的短片段（倒计时回跳、CMS 配置、弹窗点击、时间回退、分享文案）。

Only the hash manifest, URL/size/MD5 index, and short excerpts for the key mechanisms are retained. Full HTML/CSS/JS files are not included.

## 为什么不镜像全文 / Why no full mirror

- 官方源码版权归腾讯及相应权利人所有；
- 本仓库用于技术研究与评论，不需要复制完整文件；
- 关键结论可以用短片段 + 哈希 + 原始 URL 复核；
- 需要全文的开发者可自行从公开 URL 获取，并自行确认使用范围。

- Official source remains © Tencent and respective rights holders.
- This repository is for research/commentary; a full copy is unnecessary.
- Key claims can be checked with short excerpts + hashes + original URLs.
- Developers who need the full files can fetch them from the public URLs and check the applicable terms.

## 注意 / Notes

- `MANIFEST.txt` 只能证明原始包内文件一致，不能独立证明与线上字节一致。
- `svr_time.js` 是遗留/烟雾弹文件；HTML 中实际已注释，不参与页面时间。
- `cmsslot.js` 是 CMS 注入配置，不是主 JS 的一部分。
- MD5 only proves consistency within the original capture, not byte equality with production.
- `svr_time.js` is a legacy/decoy file; it is commented out in the HTML.
- `cmsslot.js` is CMS-injected config, not part of the main JS.

## 文件 / Files

| 文件 | 作用 |
|---|---|
| `MANIFEST.txt` | 原始抓取 MD5 清单 |
| `source_index.tsv` | URL / bytes / MD5 / 用途 |
| `excerpts/countdown-config.js` | 四阶段时间常量 |
| `excerpts/countdown-reset.js` | 12-01 目标切换与 47h 回跳 |
| `excerpts/cms-config.js` | CMS `custom` 结束时间 |
| `excerpts/popup-click.js` | 点击弹窗、无关闭绑定 |
| `excerpts/time-fallback.js` | 接口失败回退本地时间 |
| `excerpts/share-config.js` | 分享文案剧透 |
| `excerpts/stage-dom.html` | 弹窗 DOM 结构示例 |
