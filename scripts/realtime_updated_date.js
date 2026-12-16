'use strict';

/**
 * Keep every article and page's `updated` date and inline "最后更新 / 最近整理时间"
 * synchronized with the real-time build date (UTC+8 Asia/Shanghai) whenever Hexo generates.
 */
hexo.extend.filter.register('before_post_render', function (data) {
    if (!data || data.type === 'tags' || data.noindex === true) {
        return data;
    }

    const nowMs = Date.now();
    const cnNow = new Date(nowMs + 8 * 3600 * 1000);
    const y = cnNow.getUTCFullYear();
    const m = cnNow.getUTCMonth() + 1;
    const d = cnNow.getUTCDate();

    // Pass a plain Date so Hexo's SchemaTypeMoment applies config.timezone once without double-shifting _d.
    data.updated = new Date(nowMs);

    if (typeof data.content === 'string' && data.content.length > 0) {
        const zhDatePadded = `${y}年${String(m).padStart(2, '0')}月${String(d).padStart(2, '0')}日`;
        data.content = data.content
            .replace(/(\*\*(?:本文)?最后更新(?:时间)?[：:]?\*\*[：:]?\s*)\d{4}年\d{1,2}月\d{1,2}日/g, `$1${zhDatePadded}`)
            .replace(/(\*\*(?:本文)?最后更新(?:时间)?[：:]\s*)\d{4}年\d{1,2}月\d{1,2}日(\*\*)/g, `$1${zhDatePadded}$2`)
            .replace(/(\*\*(?:本文)?(?:最后|最近)(?:整理|核验)(?:时间)?[：:]?\*\*[：:]?\s*)\d{4}年\d{1,2}月\d{1,2}日/g, `$1${zhDatePadded}`)
            .replace(/(\*\*(?:本文)?(?:最后|最近)(?:整理|核验)(?:时间)?[：:]\s*)\d{4}年\d{1,2}月\d{1,2}日(\*\*)/g, `$1${zhDatePadded}$2`);
    }

    return data;
}, 5);
