# MYBJ Suspense Countdown Archive

**Public source index, countdown review, and a runnable local demo**

Unofficial and non-commercial. For technical research and commentary only.

[中文](README.zh-CN.md) · [Home](README.md) · [Findings](docs/findings.en.md) · [Hotfix](docs/hotfix-2026-11-30.md) · [Audio notes](docs/audio-notes.md) · [Demo](demo/README.md)

---

## 1. Scope

- Subject: `https://mybj.qq.com/act/suspence/` and its public static resources
- Capture date: 2026-11-30 (Asia/Shanghai)
- Contents: desktop/mobile source index and excerpts, an asset URL index, timestamp notes, and a local demo
- Not included: game client builds, unpacked client data, account data, private APIs, or directory-scan results

This project only uses publicly accessible static pages and public metadata. It is not a vulnerability report and does not represent the official position.

---

## 2. Four-stage timeline

| Stage | Time (UTC+8) | Comment label | Actual visuals |
|---|---|---|---|
| 1 | 11-29 10:00 — 11-30 09:59 | Red, blurred | Red-haired Id, glitch blur |
| 2 | 11-30 10:00 — 12-01 09:59 | Red, clear | Red-haired Id, clear |
| 3 | 12-01 10:00 — 12-02 09:59 | Green, blurred | White-haired Ego, glitch |
| 4 | 12-02 10:00 — 12-03 09:00 | Green, clear | White-haired Ego, clear |

Notes:

- The comments call stages 3–4 “green”, but the actual art is white-haired Ego with cyan/white and purple/white palettes. “Green” is likely an internal stage codename, not a literal color description.
- Stage 4 is only 23 hours long: the CMS end time is `2026-12-03 09:00:00`, not the `10:00` written in comments.
- The final redirect target is `https://mybj.qq.com`.

---

## 3. Why the older countdown jumped back (fixed at 16:53 on 11-30)

> This section describes the version **before 2026-11-30 16:53 CST**. See the [hotfix note](docs/hotfix-2026-11-30.md).

The initial target in `pc_index.js` is not the final end time:

```js
var targetTime = serverTimeAtLoad < containerSwitchTimestamp
    ? containerSwitchTimestamp   // 12-01 10:00
    : finalTargetTime;           // 12-03 09:00
```

At 12-01 10:00 the code switches the target before computing the remaining time:

```js
if (targetTime === containerSwitchTimestamp && currentServerTime >= containerSwitchTimestamp) {
    targetTime = finalTargetTime;
}
var remainingSeconds = Math.max(0, Math.ceil((targetTime - currentServerTime) / 1000));
```

The visible result is:

```text
11-29 10:00       48:00:00
11-30 10:00       24:00:00
12-01 09:59:59    00:00:01
12-01 10:00:00    47:00:00   <- jumps up
12-02 10:00:00    23:00:00
12-03 09:00:00    00:00:00 -> redirect
```

The 2026-11-30 16:53 CST hotfix fixed `targetTime` to the final end time and removed this reset; the live site now counts continuously to 12-03 09:00.

---

## 4. All 36 future messages ship in the initial HTML

Each of `pc_index.html` and `m_index.html` contains four `.popup-stage` blocks with nine messages each, 36 total:

- “About to enter the ‘perfect future’”
- “Variables are errors”
- “Variables are possibilities”
- “Pioneer, I need your power”
- “I will stop all of this”

Future stages are hidden only with CSS:

```css
.popup-stage { display: none; }
.pop { display: none; }
```

The time lock is presentational, not a server-side gate. The full script is readable in DevTools from day one.

---

## 5. The close button is fake

`.closed` has styling but no click handler. The only click listener is:

```js
pageWrapper.addEventListener("click", showRandomPopup);
```

Clicking the close icon bubbles to `.pageWrapper` and spawns another random error popup.

- Red stages: auto-close after 10 seconds.
- Green stages: auto-close after 2 seconds.
- At most nine popups at once; the oldest is closed when the limit is reached.
- Popup order and position are random.

This is an intentional “error dialogs cannot be closed” interaction, not a normal close button.

---

## 6. The time lock can be bypassed with the local clock

`fetchServerTime()` falls back to local time when the request fails:

```js
var fallback = function () {
    var localTime = String(Date.now());
    console.warn("interface time failed, using local time fallback:", localTime);
    return localTime;
};
```

All stage checks run on the client. Block the time endpoint, set the system clock to 12-02, and reload to see later stages; set it past 12-03 09:00 to trigger the redirect.

This is not a serious security issue for a promotional page, but the “server time” is not a hard lock.

---

## 7. Assets and deployment

> This repository keeps only the asset URL index. It does not contain official image/video/audio binaries.

### Desktop

- `bg3.jpg` and `bg4.jpg` are 1,475-byte HTML shells, not JPEGs.
- `c44ddc6189e737a2.mp4` and `9b07a2db359581ae.mp4` are 1,475-byte HTML shells, not videos.
- As a result, desktop stages 3 and 4 lack both backgrounds and videos.

### Mobile

- Four backgrounds, `m/bg.jpg`–`m/bg4.jpg`, are present.
- `m.html` contains no `<video>` elements at all.
- “Mobile is complete” is true only for background images.

### Timeline

| Time (UTC+8) | Event | Grade |
|---|---|---|
| 11-19 17:10 | Stage 1–2 videos uploaded | A |
| 11-27 11:20 | Batch asset upload; desktop `bg3/bg4` absent | A |
| 11-29 09:10 | Root page Last-Modified | A |
| 11-29 10:00 | Countdown start constant | A |
| 11-29 10:05 | `index.js` / `index_m.js` Last-Modified | A |
| 11-29 10:12 | `index.html` / `m.html` Last-Modified | A |

“The first visitors saw a blank page” is inferred from Last-Modified timestamps, not proven by access logs. It should be graded B.

---

## 8. Evidence grades

| Grade | Meaning | Example |
|---|---|---|
| A · Source fact | Directly verifiable in the package | Time constants, CMS fields, HTML copy |
| B · Strong inference | Technical evidence, but no raw headers/access logs | 404 shells, missing videos, deployment gap |
| C · Weak inference | Indirect records only | Third-party domain history, ownership changes |
| D · Redacted | Not suitable for publication | RDAP contacts, internal SANs |

Only A/B claims are used as core findings. C-grade material has been removed or redacted.

---

## 9. Repository layout

```text
archive/
  01_source/          original MD5 manifest + URL/size/MD5 index + short excerpts; no full mirror
  02_assets/          asset URL index only; no official art binaries
  03_infographics/    5 text/source-only files, 4 distinct visuals
  04_data/            sanitized timeline, CT summary, RDAP summary
demo/
  site/               runnable local reproduction
docs/
  findings.zh-CN.md
  findings.en.md
  redaction.md
```

---

## 10. Local demo

```bash
cd demo
./run.sh
```

Open:

```text
http://127.0.0.1:8765/?t=2026-12-01T09%3A59%3A56%2B08%3A00
```

After about four seconds, the page jumps from `00:00:0x` to `47:00:00` and switches from Id to Ego. Use “Replay” to watch again.

Demo positioning:

- A minimal independent reproduction, not a mirror of the official source.
- Reproduces the **pre-16:53** 12-01 reset, Id/Ego switch, and error-popup behavior.
- Pure-CSS placeholder art; no official images/video/audio.
- Fetch the full official source via the URLs in `source_index.tsv` if needed.

---

## 11. Redaction

Removed or replaced:

- Personal/assistant signatures, local paths, and unrelated identifiers;
- Third-party domain → `[redacted-third-party-domain]`;
- Raw RDAP contacts, registrar, nameservers, and internal SANs;
- Unverified “domain changed hands / former e-commerce domain” claims are no longer findings;
- No API keys, cookies, or account data are included.

Retained:

- The official `mybj.qq.com` domain and official static-asset URLs, because they are the research subject;
- Public analytics IDs in the source, as part of the original evidence.

See [docs/redaction.md](docs/redaction.md).

---

## 12. Rights and disclaimer

- Official source, images, audio/video references, game assets, and trademarks remain © Tencent and respective rights holders.
- Original analysis text and curation in this repository are shared under CC BY-NC 4.0; **that license does not cover official assets or derivative source**.
- This project is not affiliated with Tencent or the game and does not represent official confirmation.
- If a rights holder objects, please open an issue; content will be removed promptly.

See [NOTICE.md](NOTICE.md).

---

## 13. Citation

```text
MYBJ Suspense Countdown Archive / 《命运扳机》悬念站倒计时档案
https://github.com/6750432/mybj-suspense-archive
Accessed: 2026-11-30
```
