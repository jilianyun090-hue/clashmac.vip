const fs = require('fs');
const path = require('path');

const PROXY_DIR = path.join(__dirname, '../source/docs/proxy');

const NEW_MENUS_ITEMS = `<div class="menus_items"><div class="menus_item"><a class="site-page" href="/"><i class="fa-fw fas fa-home"></i><span> 首页</span></a></div><div class="menus_item"><a class="site-page" href="/2026/02/20/airport-recommendations/"><i class="fa-fw fas fa-plane"></i><span> 机场推荐总榜</span></a></div><div class="menus_item"><span class="site-page group"><span> 机场专题</span><i class="fas fa-chevron-down"></i></span><ul class="menus_item_child"><li><a class="site-page child" href="/airport-budget/"><i class="fa-fw fas fa-tags"></i><span> 便宜机场</span></a></li><li><a class="site-page child" href="/airport-stable/"><i class="fa-fw fas fa-shield-halved"></i><span> 稳定机场</span></a></li><li><a class="site-page child" href="/airport-streaming/"><i class="fa-fw fas fa-play-circle"></i><span> 流媒体机场</span></a></li><li><a class="site-page child" href="/airport-ai/"><i class="fa-fw fas fa-robot"></i><span> AI机场</span></a></li><li><a class="site-page child" href="/2026/08/25/vpn-ladder-recommendation-2026/"><i class="fa-fw fas fa-rocket"></i><span> 梯子推荐</span></a></li></ul></div><div class="menus_item"><a class="site-page" href="/2026/03/29/software/"><i class="fa-fw fas fa-download"></i><span> 软件下载教程</span></a></div><div class="menus_item"><a class="site-page" href="/categories/%E7%A7%91%E5%AD%A6%E4%B8%8A%E7%BD%91%E7%9F%A5%E8%AF%86%E5%BA%93/"><i class="fa-fw fas fa-book"></i><span> 科学上网知识库</span></a></div><div class="menus_item"><a class="site-page" href="/categories/AI%E5%B7%A5%E5%85%B7/"><i class="fa-fw fas fa-microchip"></i><span> AI工具</span></a></div><div class="menus_item"><a class="site-page" href="/categories/%E6%B5%81%E5%AA%92%E4%BD%93%E4%B8%93%E5%8C%BA/"><i class="fa-fw fas fa-film"></i><span> 流媒体专区</span></a></div></div>`;

const NEW_ADS_WRAP = `<div class="card-widget ads-wrap"><div class="card-widget card-ad" style="order: 0; padding: 20px 15px;"><div class="item-headline"><i class="fas fa-plane"></i><span> 机场推荐</span></div><div class="card-ad-content" style="display: flex; flex-direction: column; gap: 10px;"><a href="https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="https://i.ibb.co/5XvXTMxR/photo-2025-12-14-16-40-25.jpg" alt="极连云机场Logo" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #8e82fe; margin-bottom: 2px;">极连云特惠专线</div><div style="font-size: 13px; color: #666;">全场 <span style="color: #1a7b4c; font-weight: bold;">8折: JLY888</span></div><div style="font-size: 13px; color: #666;">3年付享 <span style="color: #1a7b4c; font-weight: bold;">48折</span></div></div></a><a href="https://gnt001.gntvipaff.cc/#/?code=j1ufpE44" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="https://i.ibb.co/Gv8rp8rk/photo-2026-04-15-13-24-38.jpg" alt="光年梯机场Logo" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #f39c12; margin-bottom: 2px;">光年梯</div><div style="font-size: 13px; color: #666;">IEPL专线 高速稳定</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #e67e22; font-weight: bold;">7.5元</span></div></div></a><a href="https://ddd.jichang.best/#/register?code=o4I4kToe" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="https://i.ibb.co/DHLgNf1d/Gemini-Generated-Image-7oufv07oufv07ouf-1.png" alt="瞬云机场Logo" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #1565c0; margin-bottom: 2px;">瞬云机场</div><div style="font-size: 13px; color: #666;">ANYCAST高速节点 低延迟</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #0d47a1; font-weight: bold;">8.25元</span></div></div></a><a href="https://super.yuntujc.cc/#/register?code=qPHQtI9a" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="https://i.ibb.co/1Gt7M65h/yuntu-1-3.png" alt="云图机场Logo" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #0288d1; margin-bottom: 2px;">云图</div><div style="font-size: 13px; color: #666;">金融级专线 稳定高速</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #0277bd; font-weight: bold;">25元</span></div></div></a><a href="https://216.236.63.115/#/register?code=BIGc8qrQ" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="/img/jinyun_logo.png" alt="锦云机场Logo" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #d4af37; margin-bottom: 2px;">锦云</div><div style="font-size: 13px; color: #666;">公网中转与直连 灵活特惠</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #c5a028; font-weight: bold;">6元</span></div></div></a><a href="https://www.bianjiecloud.com/r/6UQDZT" target="_blank" rel="noopener noreferrer nofollow sponsored" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="/img/bianjieyun_logo.png" alt="边界云机场Logo" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #27ae60; margin-bottom: 2px;">边界云</div><div style="font-size: 13px; color: #666;">优质IEPL企业专线 高速稳定</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #218838; font-weight: bold;">12.33元</span></div></div></a></div></div></div>`;

const logoNameMap = {
    'clash-meta-for-android': 'Clash Meta for Android',
    'clashmi': 'Clash Mi',
    'clash-party': 'Clash Party',
    'clash-verge-rev': 'Clash Verge Rev',
    'egern': 'Egern',
    'flclash': 'FlClash',
    'nekobox': 'NekoBox',
    'qx': 'Quantumult X',
    'shadowrocket': 'Shadowrocket',
    'v2rayn': 'v2rayN'
};

const docMetaMap = {
    'clash-meta-for-android': {
        desc: 'Clash Meta for Android（CMFA）图文使用教程与官方下载：详解安卓端订阅链接导入、Mihomo内核规则分流、节点切换与常见连不上排查，兼容主流机场推荐套餐与多种加密代理协议，并附权限与后台保活设置说明，助你稳定开启手机科学上网。',
        downloadUrl: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
        title: 'Clash Meta for Android 使用教程'
    },
    'clash-mi': {
        desc: 'Clash Mi 使用教程与官方下载指南：基于 Mihomo（Clash Meta）核心的轻量代理客户端，图文讲解剪贴板导入机场订阅、规则与全局代理模式开启、节点测速切换，以及 Windows、macOS、iOS 与安卓常见连不上网故障排查步骤，助新手快速上手。',
        downloadUrl: 'https://github.com/KaringX/clashmi/releases',
        title: 'Clash Mi 使用教程'
    },
    'clash-party': {
        desc: 'Clash Party（Mihomo Party）使用教程与客户端下载：基于 Mihomo 内核的跨平台桌面代理工具，支持 Windows 与 macOS 导入机场订阅、节点测速与智能分流配置，详解 TUN 虚拟网卡开启、系统代理设置及常见连接报错排查步骤，兼顾稳定性与易用性。',
        downloadUrl: 'https://github.com/mihomo-party-org/clash-party/releases',
        title: 'Clash Party 使用教程'
    },
    'clash-verge-rev': {
        desc: 'Clash Verge Rev 图文使用教程与官方下载：Windows 与 macOS 首选开源 Mihomo 代理客户端，详解机场订阅导入、TUN 虚拟网卡模式开启、节点测速切换、DNS 防泄漏设置及机场梯子连接常见故障排查步骤，安全无广告，助你实现稳定高速科学上网。',
        downloadUrl: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
        title: 'Clash Verge Rev 使用教程'
    },
    'egern': {
        desc: 'Egern 使用教程与 iOS 下载说明：iPhone 与 iPad 现代化高性能代理工具，图文讲解 App Store 下载方法、如何导入机场订阅链接、配置规则分流与策略组节点切换，搭配稳定 IEPL 专线机场实现流畅科学上网与 4K 流媒体解锁，兼具简洁界面与低功耗。',
        downloadUrl: 'https://apps.apple.com/us/app/egern/id1616105820',
        title: 'Egern 使用教程'
    },
    'flclash': {
        desc: 'FlClash 使用教程与全平台客户端下载：基于 Mihomo（Clash Meta）内核与 Material You 界面的开源无广告梯子客户端，详解订阅链接导入、TUN 模式与代理开启、节点测速切换及跨平台多端同步配置与常见报错排查方法，兼顾桌面与手机体验。',
        downloadUrl: 'https://github.com/chen08209/FlClash/releases',
        title: 'FlClash 使用教程'
    },
    'nekobox': {
        desc: 'NekoBox for Android 是什么及图文使用教程：基于 sing-box 内核的安卓多协议代理客户端，支持 VLESS、Trojan、Hysteria2 与 TUIC 协议，详解 GitHub 官方下载、机场订阅导入、节点延迟测速与路由分流设置及常见连不上排查方法。',
        downloadUrl: 'https://github.com/MatsuriDayo/NekoBoxForAndroid/releases',
        title: 'NekoBox 使用教程'
    },
    'quantumult-x': {
        desc: 'Quantumult X（圈X）使用教程与 iOS 下载说明：详解 iPhone、iPad 与 macOS 如何获取安装包、添加机场订阅链接、配置策略组节点测速与重写分流规则，助你稳定连接高质量专线机场并流畅解锁 Netflix 等流媒体与海外 AI 服务。',
        downloadUrl: 'https://apps.apple.com/us/app/quantumult-x/id1443988620',
        title: 'Quantumult X 使用教程'
    },
    'shadowrocket': {
        desc: 'Shadowrocket（小火箭）是什么及完整图文教程：iOS 经典代理客户端 App Store 美区下载说明，手把手教你导入机场订阅链接、测试节点延迟并切换线路、配置规则与全局代理分流及常见连不上排查，轻松上手苹果手机梯子工具，兼顾流媒体解锁与日常低功耗。',
        downloadUrl: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
        title: 'Shadowrocket 使用教程'
    },
    'v2rayn': {
        desc: 'v2rayN 使用教程与 Windows 官方下载：支持 VMess、VLESS、Trojan、Shadowsocks 与 Hysteria2 协议，图文讲解添加机场订阅、批量更新节点、启用系统代理或 TUN 路由模式设置完整步骤，以及常见连接失败故障排查方法。',
        downloadUrl: 'https://github.com/2dust/v2rayN/releases',
        title: 'v2rayN 使用教程'
    }
};

function escapeHtmlAttr(value) {
    return value
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function processFile(filepath) {
    console.log(`Processing ${filepath}...`);
    let content = fs.readFileSync(filepath, 'utf8');
    const slug = path.basename(path.dirname(filepath));
    const metaInfo = docMetaMap[slug];

    // 1. Sync Navigation Menu
    content = content.replace(
        /<div class="menus_items">[\s\S]*?<\/div><\/div><\/div><div class="page" id="body-wrap">/,
        NEW_MENUS_ITEMS + '</div></div></div><div class="page" id="body-wrap">'
    );
    content = content.replace(
        /<div id="menus"><div class="menus_items">[\s\S]*?<\/div><div id="toggle-menu">/,
        `<div id="menus">${NEW_MENUS_ITEMS}<div id="toggle-menu">`
    );

    // Sync nav site title with main site
    content = content.replace(
        /<span class="site-name">2026 科学上网知识库<\/span>/g,
        '<span class="site-name">ClashMac | 机场推荐、梯子推荐与VPN指南</span>'
    );

    // 2. Replace the Ads widget
    content = content.replace(
        /<div class="card-widget ads-wrap">[\s\S]*?<\/div>\s*<\/div>\s*<\/div><\/main>/,
        NEW_ADS_WRAP + '</div></div></main>'
    );

    // 3. Replace dead external i.theojs.cn logos with verified local /img/logo/ files
    content = content.replace(/https:\/\/i\.theojs\.cn\/logo\/([^"'\s)]+)/gi, '/img/logo/$1');
    content = content.replace(/<img src="\/img\/logo\/([^"]+)\.(webp|svg|png)"([^>]*)>/gi, (match, name, ext, rest) => {
        if (match.toLowerCase().includes('alt=')) return match;
        const key = name.toLowerCase();
        const altText = logoNameMap[key] || name;
        return `<img src="/img/logo/${name}.${ext}" alt="${altText} Logo"${rest}>`;
    });

    // 4. Canonical URLs, og:url, og:site_name, clean meta descriptions, and self-referencing hreflang
    content = content.replace(/<link rel="canonical" href="https:\/\/clashmac\.vip\/docs\/proxy\/([^/]+)\/index\.html">/gi, '<link rel="canonical" href="https://clashmac.vip/docs/proxy/$1/">');
    content = content.replace(/<meta property="og:url" content="https:\/\/clashmac\.vip\/docs\/proxy\/([^/]+)\/index\.html">/gi, '<meta property="og:url" content="https://clashmac.vip/docs/proxy/$1/">');
    content = content.replace(/<meta property="og:site_name" content="[^"]*">/i, '<meta property="og:site_name" content="ClashMac | 机场推荐、梯子推荐与VPN指南">');
    content = content.replace(/<meta property="article:tag" content="[^"]*">\s*/i, '');

    if (metaInfo) {
        const safeDesc = escapeHtmlAttr(metaInfo.desc);
        content = content.replace(/<title>[\s\S]*?<\/title>/i, `<title>${metaInfo.title} - ClashMac</title>`);
        content = content.replace(/<meta name="description" content="[^"]*">/i, `<meta name="description" content="${safeDesc}">`);
        content = content.replace(/<meta property="og:description" content="[^"]*">/i, `<meta property="og:description" content="${safeDesc}">`);
    }

    if (!/<meta name="robots"/i.test(content)) {
        content = content.replace(
            /(<meta name="theme-color" content="[^"]*">)/i,
            '$1<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">'
        );
    }

    const canonicalUrl = `https://clashmac.vip/docs/proxy/${slug}/`;
    content = content.replace(
        /(?:<link rel="alternate" hreflang="(?:zh-CN|x-default)" href="[^"]*"\s*\/?>\s*)+/gi,
        `<link rel="alternate" hreflang="zh-CN" href="${canonicalUrl}" />\n<link rel="alternate" hreflang="x-default" href="${canonicalUrl}" />\n`
    );

    // Ensure visible H1 (single H1 per page)
    content = content.replace(/<h1 class="title-seo">[^<]*<\/h1>/i, '');
    content = content.replace(/<div class="page-title">([^<]*)<\/div>/i, '<h1 class="page-title">$1</h1>');

    const nowIso = new Date(Date.now() + 8 * 3600 * 1000).toISOString().replace(/\.\d{3}Z$/, '+08:00');
    content = content.replace(
        /(<meta[^>]+property="article:modified_time"[^>]+content=")[^"]*(")/gi,
        `$1${nowIso}$2`
    );

    // Replace stale JSON-LD with clean TechArticle + BreadcrumbList
    content = content.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/gi, '');
    const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/i);
    const descriptionMatch = content.match(/<meta name="description" content="([^"]*)">/i);
    const canonicalMatch = content.match(/<link rel="canonical" href="([^"]+)">/i);
    if (titleMatch && descriptionMatch && canonicalMatch) {
        const headline = titleMatch[1].trim();
        const techArticle = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline,
            description: descriptionMatch[1].trim(),
            dateModified: nowIso,
            url: canonicalMatch[1],
            mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': canonicalMatch[1]
            },
            inLanguage: 'zh-CN',
            author: {
                '@type': 'Person',
                name: 'August',
                url: 'https://clashmac.vip/about/'
            },
            publisher: {
                '@type': 'Organization',
                name: 'ClashMac',
                url: 'https://clashmac.vip/',
                logo: {
                    '@type': 'ImageObject',
                    url: 'https://clashmac.vip/img/butterfly-icon.png'
                }
            }
        });
        const breadcrumb = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
                {
                    '@type': 'ListItem',
                    position: 1,
                    name: 'ClashMac',
                    item: 'https://clashmac.vip/'
                },
                {
                    '@type': 'ListItem',
                    position: 2,
                    name: '软件下载教程',
                    item: 'https://clashmac.vip/2026/03/29/software/'
                },
                {
                    '@type': 'ListItem',
                    position: 3,
                    name: metaInfo ? metaInfo.title : headline
                }
            ]
        });
        content = content.replace(
            /(<link rel="shortcut icon")/i,
            `<script type="application/ld+json">${techArticle}</script><script type="application/ld+json">${breadcrumb}</script>$1`
        );
    }

    // 5. Clean internal links pointing to index.html under docs/proxy/ and fix missing favicon.png 404
    content = content.replace(/href="\/docs\/proxy\/([^/]+)\/index\.html"/gi, 'href="/docs/proxy/$1/"');
    content = content.replace(/href="\/img\/favicon\.png"/gi, 'href="/img/favicon.ico"');

    // 6. Fix broken markdown download blocks into clean clickable software cards
    const brokenDownloadPattern = /<p>\[<img([^>]+)>\s*([^<]+)<\/p>\s*<p>([\s\S]*?)<\/p>\s*<p>\]\(<a[^>]*href="([^"]+)"[^>]*>[\s\S]*?<\/a>\)<\/p>/gi;
    content = content.replace(brokenDownloadPattern, (match, imgAttrs, name, desc, href) => {
        const cleanName = name.trim();
        const cleanDesc = desc.trim();
        return `<div style="padding:15px; background:#f8f9fa; border:1px solid #e9ecef; border-radius:8px; display:flex; align-items:center; justify-content:space-between; gap:15px; flex-wrap:wrap; margin-bottom: 20px;"><div style="display:flex; align-items:center; flex:1; min-width:220px;"><img${imgAttrs} style="width:40px; height:40px; margin-right:15px; border-radius:8px; flex-shrink:0;"><div><strong>${cleanName}</strong><br><span style="font-size:13px; color:#666;">${cleanDesc}</span></div></div><a href="${href}" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding:8px 16px; background:#2196f3; color:#fff; border-radius:6px; text-decoration:none; font-size:14px; font-weight:500;">官方下载</a></div>`;
    });

    // Also restore download button on already-converted card (e.g. clash-verge-rev) if missing download link
    if (metaInfo && metaInfo.downloadUrl && !content.includes(metaInfo.downloadUrl)) {
        content = content.replace(
            /<div style="padding:15px; background:#f8f9fa; border-radius:8px; display:flex; align-items:center; margin-bottom: 20px;">(<img[^>]+>)<div><strong>([^<]+)<\/strong><br><span[^>]*>([\s\S]*?)<\/span><\/div><\/div>/i,
            `<div style="padding:15px; background:#f8f9fa; border:1px solid #e9ecef; border-radius:8px; display:flex; align-items:center; justify-content:space-between; gap:15px; flex-wrap:wrap; margin-bottom: 20px;"><div style="display:flex; align-items:center; flex:1; min-width:220px;">$1<div><strong>$2</strong><br><span style="font-size:13px; color:#666;">$3</span></div></div><a href="${metaInfo.downloadUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block; padding:8px 16px; background:#2196f3; color:#fff; border-radius:6px; text-decoration:none; font-size:14px; font-weight:500;">官方下载</a></div>`
        );
    }

    // Remove legacy /serve/antiwall patterns if any remain
    const softwarePattern = /<p>\[<img src="([^"]+)">(.*?)<\/p>\s*<p>(.*?)<\/p>\s*<p>\]\(&#x2F;serve&#x2F;antiwall&#x2F;.*?\)<\/p>/g;
    content = content.replace(softwarePattern, (match, p1, p2, p3) => {
        return `<div style="padding:15px; background:#f8f9fa; border-radius:8px; display:flex; align-items:center; margin-bottom: 20px;"><img src="${p1}" alt="${p2} Logo" style="width:40px; height:40px; margin-right:15px; border-radius:8px;"><div><strong>${p2}</strong><br><span style="font-size:13px; color:#666;">${p3}</span></div></div>`;
    });

    // 7. Fix broken links for Airport Summary
    const airportPattern = /<p>\[优质机场汇总<\/p>\s*<p>(.*?)<\/p>\s*<p>立即购买<\/p>\s*<p>\]\(&#x2F;serve&#x2F;airport&#x2F;summary\)<\/p>/g;
    content = content.replace(airportPattern, (match, p1) => {
        return `<div style="padding:15px; background:#e8f4fd; border-left:4px solid #2196f3; border-radius:4px; margin-bottom: 20px;"><strong>🚀 优质机场汇总</strong><br><span style="font-size:14px; color:#555;">${p1}</span><br><br><a href="/2026/02/20/airport-recommendations/" style="display:inline-block; padding:8px 15px; background:#2196f3; color:#fff; border-radius:4px; text-decoration:none;">立即购买</a></div>`;
    });

    // 8. Clean any residual stray broken format blocks & no-referrer meta in body
    content = content.replace(/<p>\]\(&#x2F;serve.*?\)<\/p>/g, '');
    content = content.replace(/<meta name="referrer" content="no-referrer"\s*\/?>\s*/gi, '');

    // 9. Sync Footer Custom Text (Friend Links) without escaped quotes
    const NEW_FOOTER_TEXT = `<div class="footer_custom_text"><div style="margin-bottom: 10px;">友情链接：<a href="https://clash-jichang.com" target="_blank" style="margin: 0 10px; color: inherit; text-decoration: none;">道一博客</a> | <a href="https://jichang365.com" target="_blank" style="margin: 0 10px; color: inherit; text-decoration: none;">云轨导航</a> | <a href="https://jichang-go.com" target="_blank" style="margin: 0 10px; color: inherit; text-decoration: none;">纸飞机日记</a> | <a href="https://vpnstuijian.net" target="_blank" style="margin: 0 10px; color: inherit; text-decoration: none;">VPN推荐</a> | <a href="https://yzrztop.com" target="_blank" style="margin: 0 10px; color: inherit; text-decoration: none;">椰汁网络日志</a> | <a href="https://vpnstuijian.com" target="_blank" style="margin: 0 10px; color: inherit; text-decoration: none;">机场速递</a> | <a href="https://nodehub168.com/" target="_blank" style="margin: 0 10px; color: inherit; text-decoration: none;">云梯指南</a></div>&copy; 2026 August | <a href="/about/">关于我们</a> | <a href="https://t.me/JIAN6688" target="_blank">联系我们</a></div>`;
    content = content.replace(/<div class="footer_custom_text">[\s\S]*?<\/div><\/div><\/footer>/, NEW_FOOTER_TEXT + '</div></footer>');

    fs.writeFileSync(filepath, content, 'utf8');
}

function traverseDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            traverseDir(fullPath);
        } else if (fullPath.endsWith('index.html')) {
            processFile(fullPath);
        }
    }
}

// Execute pre-render fix
traverseDir(PROXY_DIR);
console.log('Static docs pre-render fix completed.');

if (typeof hexo !== 'undefined') {
    hexo.extend.filter.register('after_generate', function() {
        console.log('[Sitemap Injector] after_generate hook called.');
    });

    hexo.on('exit', function() {
        console.log('[Sitemap Injector] hexo exit detected. Running final sitemap update...');
        const sitemapPath = path.join(hexo.public_dir, 'sitemap.xml');
        if (fs.existsSync(sitemapPath)) {
            let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
            const originalSitemap = sitemapContent;

            // Deployment configs, AI discovery text files, and noindex tags cloud are excluded from sitemap.
            sitemapContent = sitemapContent.replace(
                /\s*<url>\s*<loc>https:\/\/clashmac\.vip\/(?:vercel\.json|llms(?:-full)?\.txt|robots\.txt|tags\/?)<\/loc>[\s\S]*?<\/url>/gi,
                ''
            );

            const extraDirs = [
                'docs/proxy/clash-meta-for-android',
                'docs/proxy/clash-mi',
                'docs/proxy/clash-party',
                'docs/proxy/clash-verge-rev',
                'docs/proxy/egern',
                'docs/proxy/flclash',
                'docs/proxy/nekobox',
                'docs/proxy/quantumult-x',
                'docs/proxy/shadowrocket',
                'docs/proxy/v2rayn'
            ];

            let xmlToInject = '';
            for (const dir of extraDirs) {
                const prettyUrl = `https://clashmac.vip/${dir}/`;
                if (sitemapContent.includes(`<loc>${prettyUrl}</loc>`) || sitemapContent.includes(`<loc>https://clashmac.vip/${dir}/index.html</loc>`)) {
                    continue;
                }

                const htmlFile = path.join(hexo.source_dir, dir, 'index.html');
                let lastmod = new Date().toISOString().split('T')[0];
                if (fs.existsSync(htmlFile)) {
                    lastmod = fs.statSync(htmlFile).mtime.toISOString().split('T')[0];
                }

                xmlToInject += `  <url>\n    <loc>${prettyUrl}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.6</priority>\n  </url>\n`;
            }

            if (xmlToInject) {
                sitemapContent = sitemapContent.replace('</urlset>', xmlToInject + '</urlset>');
            }

            if (sitemapContent !== originalSitemap) {
                fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
            }

            if (xmlToInject) {
                console.log('[Sitemap Injector] Updated extra paths in sitemap.xml');
            } else {
                console.log('[Sitemap Injector] Extra paths already present or nothing to inject.');
            }
        } else {
            console.log('[Sitemap Injector] sitemap.xml not found on disk at exit.');
        }
    });
}
