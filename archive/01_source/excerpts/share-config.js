/* m_index.js — stage-dependent share copy (source lines ~675–692)
   Short excerpt for research/commentary. Full file is NOT mirrored.
   Original: https://mybj.qq.com/act/suspence/js/index_m.js
*/

    function getShareConfig() {
        var currentServerTime = serverTimeAtLoad + (window.performance.now() - startTime);
        if (currentServerTime < containerSwitchTimestamp) {
            // 红色阶段
            return {
                shareTitle: '我来引导，我来接管，我来延续',
                shareDesc: '《命运扳机》官方网站',
                shareImgUrl: 'https://mybj.qq.com/act/suspence/ossweb-img/m/share-red.png'
            };
        } else {
            // 绿色阶段
            return {
                shareTitle: '我来交还，我来纠正，我来守护',
                shareDesc: '《命运扳机》官方网站',
                shareImgUrl: 'https://mybj.qq.com/act/suspence/ossweb-img/m/share-green.png'
            };
        }
    }
