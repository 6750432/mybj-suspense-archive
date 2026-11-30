# 官方素材索引 / Official asset index

**本目录不包含官方美术资源文件。**  
**This directory does not contain official art binaries.**

`asset_index.tsv` 只记录公开 URL、抓取时间、大小和状态，方便开发者自行从官网获取。  
`asset_index.tsv` lists public URLs, capture metadata, sizes, and status so developers can fetch assets themselves.

## 为什么不收录 / Why no binaries

- 官方图片、UI、音频、视频和字体版权归腾讯及相应权利人所有；
- 本仓库只保留公开 URL 与可复核的元数据，不二次分发美术资源；
- 素材 URL 可能随官网更新失效；
- `bg3.jpg`、`bg4.jpg` 以及两个 MP4 返回 1,475B HTML 壳页，并非真实媒体文件。

- Official images, UI, audio, video, and fonts remain © Tencent and respective rights holders.
- This repository keeps public URLs and metadata, not redistributed art.
- URLs may change or disappear.
- `bg3.jpg`, `bg4.jpg`, and both MP4 URLs returned 1,475-byte HTML shells, not media.

## 自行获取 / Fetch locally

从仓库根目录运行 / From the repository root:

```bash
./scripts/fetch_official_assets.sh
```

默认下载到被 `.gitignore` 忽略的 `local_assets/`，不会进入仓库。  
By default, files go to `local_assets/`, which is git-ignored.

请自行确认使用范围与授权；不要将下载结果提交到本仓库。  
Check the applicable rights and do not commit downloaded files to this repository.
