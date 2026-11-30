/* pc_index.js — local-time fallback (source lines ~8–12, 44–48)
   Short excerpt for research/commentary. Full file is NOT mirrored.
   Original: https://mybj.qq.com/act/suspence/js/index.js
*/

        var fallback = function () {
            var localTime = String(Date.now());
            console.warn("接口时间获取失败，使用本地时间兜底：", localTime);
            return localTime;
        };
    // ...
        } catch (error) {
            // 捕获网络异常、响应解析异常等错误，并统一使用本地时间兜底。
            console.error("请求异常：", error);
            return fallback();
        }
