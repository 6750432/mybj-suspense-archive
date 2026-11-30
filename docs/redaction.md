# 脱敏与素材策略 / Redaction and Asset Policy

## 1. 个人与机器信息 / Personal and machine data

已移除或替换 / Removed or replaced:

- 个人署名、助手署名、对话参与者信息 / personal and assistant signatures, conversation participants
- 本机绝对路径、用户名、主机名 / absolute local paths, usernames, hostnames
- 与本项目无关的账号、社交平台、联系方式 / unrelated accounts, social handles, contact details
- API key、Cookie、Token、密码等凭据 / API keys, cookies, tokens, passwords

检查结果 / Result:

- 源码与数据中未发现 API key、Cookie、Token 或密码；
- 未包含登录后数据、账号数据或非公开接口响应。
- No API keys, cookies, tokens, or passwords were found in the source/data.
- No authenticated data, account data, or private API responses are included.

## 2. 第三方域名 / Third-party domain

原资料包包含一个第三方域名的 RDAP 与证书透明度记录。该部分已从核心结论移出并脱敏。

The original package contained RDAP and certificate-transparency records for a third-party domain. That section has been removed from the core findings and redacted.

处理 / What was done:

- 域名 → `[redacted-third-party-domain]`
- 注册商名称、联系人、邮箱、电话 → 删除
- 权威 NS → 删除
- 内部/历史 SAN（具体名称已删除）→ 删除
- 仅保留注册日期、到期日期、最后变更日期、证书数量级摘要
- 删除“域名易主”“跨境电商旧域名”“镜像站”等未核实判断

- Domain → `[redacted-third-party-domain]`
- Registrar name, contacts, email, phone → removed
- Authoritative nameservers → removed
- Internal/historical SANs (names removed) → removed
- Only registration, expiration, last-changed dates, and high-level certificate counts retained
- Unverified claims about ownership change, a former cross-border e-commerce business, or a “mirror site” removed

原因 / Why:

1. RDAP `last changed` 不等于注册人变更 / does not prove a registrant change;
2. CT SAN 只能证明历史子域名用途 / only shows historical subdomain use;
3. 原包没有第三方域名的页面快照或内容哈希 / no page snapshot or content hash was preserved;
4. 公开传播未经核实的公司/域名关联可能造成误导 / publishing unverified company-domain associations may mislead.

## 3. 美术与媒体资源 / Art and media assets

**本仓库不包含官方美术资源文件。**  
**This repository contains no official art binaries.**

- `archive/02_assets/` 只有 `asset_index.tsv` 和说明；没有 JPG/PNG/MP4/MP3/字体文件。
- 带官方角色立绘/截图的 4 张信息图已移除。
- `demo/site/` 使用自行生成的 CSS 渐变/扫描线背景、文字和 UI 占位，不含官方图片或音频。
- 官方素材需开发者自行从公开 URL 获取；`scripts/fetch_official_assets.sh` 只是下载辅助，默认写入被 git 忽略的 `local_assets/`。

- `archive/02_assets/` contains only `asset_index.tsv` and documentation; no JPG/PNG/MP4/MP3/font binaries.
- Four infographics containing official character art/screenshots were removed.
- `demo/site/` uses original CSS gradient/scanline backgrounds, text, and UI placeholders; no official images or audio.
- Developers must fetch official assets themselves from public URLs. `scripts/fetch_official_assets.sh` is a convenience; it writes to git-ignored `local_assets/` by default.

## 4. 源码 / Source code

`archive/01_source/` 只保留原始 MD5/URL 索引和短片段，不镜像完整公开源码。片段版权归腾讯及相应权利人所有，不包含在本仓库的 CC BY-NC 4.0 许可中。

`archive/01_source/` retains only the original MD5/URL index and short excerpts; it does not mirror the full public source. Excerpts remain © Tencent and respective rights holders and are not covered by this repository's CC BY-NC 4.0 license.

If the rights holder objects, open an issue and the relevant files will be removed.

## 5. 未脱敏的内容 / Retained data

以下内容保留，因为它们是研究对象或公开技术标识 / Retained because they are the research subject or public technical identifiers:

- 官方域名 `mybj.qq.com` 与官方静态资源 URL / official domain and public asset URLs
- 公开埋点 ID（如 `dataGid`, `tdmId`）/ public analytics IDs
- 公开源码中的函数名、注释、时间常量 / function names, comments, and time constants in public source
- 资源 URL 索引中的 Last-Modified、大小、状态 / Last-Modified, sizes, and status in the asset index

## 6. 联系与下架 / Contact and takedown

请通过 GitHub issue 说明具体文件与理由。  
Please use a GitHub issue and identify the specific file and reason.
