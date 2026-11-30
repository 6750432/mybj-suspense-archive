/* pc_index.js — target switch and remaining seconds (source lines ~444–452)
   Short excerpt for research/commentary. Full file is NOT mirrored.
   Original: https://mybj.qq.com/act/suspence/js/index.js
*/
function updateCountdown() {
    var currentServerTime = serverTimeAtLoad + (window.performance.now() - startTime);

    if (targetTime === containerSwitchTimestamp && currentServerTime >= containerSwitchTimestamp) {
        targetTime = finalTargetTime;
    }

    var remainingSeconds = Math.max(0, Math.ceil((targetTime - currentServerTime) / 1000));
    // ... digits, progress, popup stage and redirect follow ...
}
