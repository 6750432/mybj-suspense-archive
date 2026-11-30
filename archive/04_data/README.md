# 数据 / Data

| 文件 | 内容 |
|---|---|
| `timestamps.tsv` | 官方静态资源的 Last-Modified、北京时间、大小、URL；第三方域名行已替换为 `[redacted-third-party-domain]` |
| `ct_log_redacted.txt` | 第三方域名证书透明度日志；域名、内部 SAN、注册商信息已脱敏 |
| `rdap_summary.json` | 第三方域名 RDAP 摘要；联系人、注册商、NS 已删除 |

## 脱敏 / Redaction

- 原始 RDAP 响应、联系人邮箱/电话、注册商、NS、内部 SAN 不收录；
- 第三方域名统一替换为 `[redacted-third-party-domain]`；
- 未核实的“域名易主/电商公司旧域名”推断不作为结论；
- 官方 `mybj.qq.com` 资源 URL 保留，因为它们是研究对象。

- Raw RDAP contacts, email/phone, registrar, nameservers, and internal SANs are omitted.
- The third-party domain is replaced with `[redacted-third-party-domain]`.
- Unverified ownership-change claims are not presented as findings.

详见 / See [`docs/redaction.md`](../../docs/redaction.md).
