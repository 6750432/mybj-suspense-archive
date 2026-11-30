/* pc_index.js — click binding and close helper (short excerpt)
   Short excerpt for research/commentary. Full file is NOT mirrored.
   Original: https://mybj.qq.com/act/suspence/js/index.js
*/
function showRandomPopup() {
    while (visiblePopupOrder.length >= 9) {
        var oldest = visiblePopupOrder.shift();
        closePopup(oldest);
    }
    // ... queue, clone, audio, position, auto-close ...
}

// .closed has no click handler; every click bubbles to this listener.
pageWrapper.addEventListener("click", showRandomPopup);
