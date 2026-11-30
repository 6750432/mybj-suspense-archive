# BGM 命名说明 / BGM naming notes

**本仓库不包含音频文件，只记录公开 URL 与元数据。**  
**No audio binaries are included; only public URLs and metadata.**

## 已知 BGM / Known BGM

| 文件 | 用途 | 大小 | 时长 | 上传时间 |
|---|---|---:|---:|---|
| `GR_Rush_Lobby_Team_Music_110BPM.mp3` | container 1 / 阶段①② | 2,815,724 B | 140.7s | 2026-11-20 20:28:25 CST |
| `GR_Rush_BGM_Ambience_DingGeShiYu_78BPM.mp3` | container 2 / Ego 阶段③④ | 2,937,068 B | 122.3s | 2026-11-20 20:02:06 CST |

另有弹窗音效 `audio.wav`（PC）/ `audio.mp3`（移动端），不是 BGM。

## `DingGeShiYu` 是什么 / What is `DingGeShiYu`

它是音频文件的**中文工作名拼音**，不是加密字符串。最可能的对应是：

- **定格时序**（`dìng gé shí xù`）——冻结时间线 / 定格时间顺序；
- 也可能是 **定格时域**（`dìng gé shí yù`）——时间域上的定格；
- 单凭无调拼音不能唯一还原汉字，官方也没有在页面文案里给出中文曲名。

`DingGeShiYu` 是第二套容器的氛围 BGM，从 **12-01 10:00** 开始播放，正好是 Id → Ego、旧版倒计时回跳/新版连续倒计时的切换点。  
从语义上看，“定格时序”与时间线、循环、校正的叙事很贴，但**文件名不能单独证明这是官方剧情线索**。

It is the pinyin of a Chinese working title, most likely **定格时序** (“freeze the timeline/sequence”), possibly **定格时域** (“freeze in the time domain”). The unmarked pinyin is ambiguous, and no official Chinese title is exposed.

It is the ambient track for container 2, starting at 12-01 10:00 — the Id → Ego and countdown-switch point. The semantic fit with the time-loop/correction narrative is interesting, but the filename alone is not proof of an intentional lore clue.

## 命名结构 / Naming pattern

```text
GR_Rush_Lobby_Team_Music_110BPM.mp3
GR_Rush_BGM_Ambience_DingGeShiYu_78BPM.mp3
```

- `GR_Rush`：项目/代号前缀；`Rush` 与官网关键词“命运扳机RUSH”一致，`GR` 的具体含义未公开；
- `Lobby_Team_Music`：大厅组队音乐；
- `BGM_Ambience`：氛围 BGM；
- `DingGeShiYu`：中文工作名拼音；
- `110BPM` / `78BPM`：曲速。

这种 ASCII 命名在游戏音频、中间件和 CDN 中很常见，主要避免中文文件名在工具链里出现编码问题，不等于“藏了暗号”。

## 元数据 / Metadata

两个 MP3 的 ID3 只有编码器标签，没有标题、艺术家或注释字段；没有发现可读的中文曲名。

The MP3 ID3 tags only contain an encoder field; no title, artist, or comment metadata.
