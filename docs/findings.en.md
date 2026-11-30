# Findings and Evidence Index

**Project:** MYBJ Suspense Countdown Archive  
**Capture date:** 2026-11-30 (Asia/Shanghai)  
**Scope:** public static HTML/CSS/JS, public image URLs, public HTTP metadata  
**Not included:** game client, account data, private APIs, directory scans

> The full official source is not mirrored here; filenames refer to the original capture. See `archive/01_source/source_index.tsv` for URLs and hashes.

---

## 0. Evidence grades

| Grade | Meaning |
|---|---|
| A | Directly verifiable in this repository |
| B | Strong technical inference, but no raw headers/access logs |
| C | Indirect records; not a fact |
| D | Redacted or removed for third-party/privacy reasons |

---

## 1. Four-stage structure (A)

In `pc_index.js` and `m_index.js`:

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

The HTML contains four `.popup-stage` blocks with nine messages each, 36 total.

**Files:**

- `archive/01_source/excerpts/countdown-config.js` (time constants)
- `archive/01_source/excerpts/countdown-reset.js` (target switch)
- `archive/01_source/excerpts/stage-dom.html` (DOM sample)

**Note:** The comments call stages 3–4 “green”, but the actual art is white-haired Ego with cyan/white and purple/white palettes. Treat “green” as an internal codename.

---

## 2. The older countdown jumped back at 12-01 (A; fixed 11-30 16:53)

> This section describes the version before 2026-11-30 16:53 CST. See [`hotfix-2026-11-30.md`](hotfix-2026-11-30.md).

The initial target is `containerSwitchTime`; only after it is reached does the code switch to the CMS final end time:

```js
var targetTime = serverTimeAtLoad < containerSwitchTimestamp
    ? containerSwitchTimestamp
    : finalTargetTime;

if (targetTime === containerSwitchTimestamp && currentServerTime >= containerSwitchTimestamp) {
    targetTime = finalTargetTime;
}
var remainingSeconds = Math.max(0, Math.ceil((targetTime - currentServerTime) / 1000));
```

Visible result:

```text
11-29 10:00       48:00:00
11-30 10:00       24:00:00
12-01 09:59:59    00:00:01
12-01 10:00:00    47:00:00
12-02 10:00:00    23:00:00
12-03 09:00:00    00:00:00 → redirect
```

**Assessment:** The old behavior was certain; the intent was not. The 2026-11-30 16:53 CST update fixed `targetTime` to the final end time and removed the reset.

---

## 3. CMS ends one hour earlier than the comment (A)

`archive/01_source/excerpts/cms-config.js`:

```json
"custom": "{\"be4bc58e-345e-4f84-84f9-3f63ff626e5b\":\"2026-12-03  09:00:00\",\"01efb8ef-dc0f-4f0b-a312-e9d56da5b7db\":\"https://mybj.qq.com\"}"
```

- Main JS comment: 12-03 10:00
- CMS `custom`: 12-03 09:00
- If production loads this CMS script, the effective end is **09:00**
- Stage 4 is therefore **23 hours**, not 24

**Note:** The CMS `timestamp` (11-17 10:18) is config generation time, not the event end. `start_time:0`, `end_time:0`, and `is_forever:1` are not event times.

---

## 4. Desktop stage 3/4 assets are missing (B+)

- `bg3.jpg` and `bg4.jpg`: 1,475-byte HTML shells, not JPEGs.
- `c44ddc6189e737a2.mp4` and `9b07a2db359581ae.mp4`: 1,475-byte HTML shells, not videos.
- Both MP4 `Last-Modified` values share the same second as the root page (11-29 09:10:46), consistent with an error fallback.

**Limitation:** This repository does not preserve raw HTTP status lines or headers, so this is a strong inference, not a standalone “404” proof.

---

## 5. Mobile backgrounds are complete, but there are no videos (A)

- `m/bg.jpg`–`m/bg4.jpg` are normal JPEGs.
- `m_index.html` contains no `<video>` elements.
- `videoElements.length` is 0 in `m_index.js`, and the code allows it.

**Conclusion:** “Mobile is complete” applies only to backgrounds; the mobile page never had a video layer.

---

## 6. Deployment timeline (A/B)

| Time (UTC+8) | Event | Evidence |
|---|---|---|
| 11-19 17:10 | Stage 1–2 videos uploaded | Last-Modified |
| 11-27 11:20 | Batch asset upload | Last-Modified |
| 11-29 09:10 | Root page Last-Modified | HTTP metadata |
| 11-29 10:00 | Countdown start | Source constant |
| 11-29 10:05 | Main JS upload | Last-Modified |
| 11-29 10:12 | PC/mobile HTML upload | Last-Modified |

**A:** File update times are later than the countdown start.  
**B:** There is a roughly 12-minute window where the page body may not have been deployed.  
**Not proven:** “The first visitors saw a blank page.” That requires access logs or CDN deployment records.

---

## 7. Batch upload count (correction)

The original package said “21 files”:

> 6 images + 2 audio + 8 UI PNGs + 4 small images + m.css = 21

`timestamps.tsv` actually supports **25**:

> 6 large images + 2 audio + 8 UI PNGs + 8 small images + m.css = 25

The original package undercounted four small images. The infographic’s “2 PNGs” is also inaccurate.

---

## 8. Request chain and time source (correction)

- `m_index.html` comments out `_svr_time/cn/time.js`.
- The same page loads `footer.min.js`.
- The actual server time comes from:

```text
POST https://minigame.guangzi.qq.com/starweb/c3vbty4rqv_gt
```

So “a seven-request chain including `_svr_time`” is inaccurate. `svr_time.js` is a legacy/decoy file whose hard-coded time is **2026-11-25 16:58:04**; it is not active.

---

## 9. Countdown boundary (correction)

The original infographic claimed:

> `remainingSeconds === 0` may be skipped due to timer throttling; the boundary is fragile.

The code is:

```js
var remainingSeconds = Math.max(0, Math.ceil((targetTime - currentServerTime) / 1000));
```

Even if a throttled tick jumps past the target, the result is clamped to 0; the next tick still hits the redirect condition. The claim is false.

---

## 10. The close button (A)

- `.closed` has no click handler.
- The only listener is `pageWrapper.addEventListener("click", showRandomPopup)`.
- Clicking the close icon bubbles and spawns another popup.
- Red stages auto-close after 10 seconds; green stages after 2 seconds.
- At most nine popups at once.

This is an intentional “error dialogs cannot be closed” interaction, not a normal close button.

---

## 11. Time-lock bypass (A)

`fetchServerTime()` falls back to `Date.now()` when the request fails, and all stage checks are client-side. Block the time endpoint and change the system clock to see later stages early.

This is not a serious security issue for a promo, but “server time” is not a hard lock.

---

## 12. Share-copy spoilers (A)

Mobile share config:

- Red-stage title: “我来引导，我来接管，我来延续”  
  → this is stage 2, message 10.
- Green-stage title: “我来交还，我来纠正，我来守护”  
  → a variant of stage 4, message 28; the original says “终止”, the share copy says “纠正”.

The share images `share-red.png` / `share-green.png` were not captured in the original package.

---

## 13. Unverified / redacted material (C/D)

The original package’s third-party domain section (RDAP/CT history, “domain changed hands”, “former cross-border e-commerce domain”) has been removed from the core findings and redacted:

- Domain → `[redacted-third-party-domain]`
- Registrar contacts, email, phone, nameservers, and internal SANs removed
- Only registration/expiration/last-changed dates and high-level certificate counts retained

Reasons:

1. RDAP `last changed` does not prove a registrant change.
2. Certificate SANs can show historical subdomain use but cannot prove ownership change by themselves.
3. The original package had no page snapshot or content hash for the third-party domain, so the “mirror” claim cannot be verified.

See [`redaction.md`](redaction.md).

---

## 14. Method limitations

- Static files only; no browser network log, raw HTTP headers, or WARC.
- `Last-Modified` is not the same as deployment time.
- Comments may have been edited during curation; MD5 only proves internal consistency, not byte equality with production.
- No access logs, so “what the first visitors saw” cannot be proven.
- No official confirmation; all intent claims are inferences.

---

## 15. Quick verification checklist

- [x] Before removing the mirror, MD5s of all 10 primary source files were checked against `MANIFEST.txt`
- [x] Four stages × nine messages = 36
- [x] CMS end time is 2026-12-03 09:00:00
- [x] Countdown jumps back at 12-01 10:00
- [x] Desktop `bg3/bg4` are HTML shells
- [x] Mobile page has no `<video>`
- [x] `.closed` has no click handler
- [x] Time request falls back to local time
- [x] Third-party domain data redacted
