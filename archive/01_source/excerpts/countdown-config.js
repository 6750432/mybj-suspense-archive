/* pc_index.js — countdown constants (source lines ~50–66)
   Short excerpt for research/commentary. Full file is NOT mirrored.
   Original: https://mybj.qq.com/act/suspence/js/index.js
*/

    // 时间点配置，其中服务器时间通过上面方法获取，结束时间跟跳转url通过js脚本获取
    // 11-29 10:00:00 - 11-30 09:59:59   红色模糊
    // 11-30 10:00:00 - 12-01 09:59:59   红色清晰
    // 12-01 10:00:00 - 12-02 09:59:59   绿色模糊
    // 12-02 10:00:00 - 12-03 09:59:59   绿色清晰
    // 12-03 10:00:00  跳转配置的链接

    // 目前定义的正式时间，测试时可以修改时间查看不同阶段样式
    var countdownStartTime = "2026-11-29 10:00:00";   // 倒计时和第一套弹窗样式的开始时间。
    var containerSwitchTime = "2026-12-01 10:00:00";  // 红色容器切换为绿色容器以及弹窗阶段切换的时间点。
    // 四个弹窗阶段的起始时间，数组下标与页面中的 popup-stage 元素一一对应。
    var popupStageStartTimes = [
        countdownStartTime,
        "2026-11-30 10:00:00",
        containerSwitchTime,
        "2026-12-02 10:00:00"
    ];
