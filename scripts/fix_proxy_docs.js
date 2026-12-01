const fs = require('fs');
const path = require('path');

const PROXY_DIR = path.join(__dirname, '../source/docs/proxy');

const NEW_MENUS_ITEMS = `<div class="menus_items"><div class="menus_item"><a class="site-page" href="/"><i class="fa-fw fas fa-home"></i><span> 首页</span></a></div><div class="menus_item"><a class="site-page" href="/2026/02/20/airport-recommendations/"><i class="fa-fw fas fa-plane"></i><span> 机场推荐导航</span></a></div><div class="menus_item"><a class="site-page" href="/2026/03/29/software/"><i class="fa-fw fas fa-download"></i><span> 软件下载教程</span></a></div><div class="menus_item"><a class="site-page" href="/categories/科学上网知识库/"><i class="fa-fw fas fa-book"></i><span> 科学上网知识库</span></a></div><div class="menus_item"><a class="site-page" href="/categories/AI%E5%B7%A5%E5%85%B7/"><i class="fa-fw fas fa-robot"></i><span> AI工具</span></a></div><div class="menus_item"><a class="site-page" href="/categories/流媒体专区/"><i class="fa-fw fas fa-play-circle"></i><span> 流媒体专区</span></a></div></div>`;

const NEW_ADS_WRAP = `<div class="card-widget ads-wrap"><div class="card-widget card-ad" style="order: 0; padding: 20px 15px;"><div class="item-headline"><i class="fas fa-plane"></i><span> 机场推荐</span></div><div class="card-ad-content" style="display: flex; flex-direction: column; gap: 10px;"><a href="https://haozevpn02.jlyvipaff.com/#/?code=6aTAi9bW" target="_blank" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="https://jichangdaohang.cc/zb_users/upload/2025/12/20251215221131176580789158628.jpg" alt="极连云特惠专线" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #8e82fe; margin-bottom: 2px;">极连云特惠专线</div><div style="font-size: 13px; color: #666;">全场 <span style="color: #1a7b4c; font-weight: bold;">8折: JLY888</span></div><div style="font-size: 13px; color: #666;">3年付享 <span style="color: #1a7b4c; font-weight: bold;">48折</span></div></div></a><a href="https://gnt001.gntvipaff.cc/#/?code=j1ufpE44" target="_blank" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="https://i.ibb.co/Gv8rp8rk/photo-2026-04-15-13-24-38.jpg" alt="光年梯" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #f39c12; margin-bottom: 2px;">光年梯</div><div style="font-size: 13px; color: #666;">IEPL专线 高速稳定</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #e67e22; font-weight: bold;">7.5元</span></div></div></a><a href="https://ddd.jichang.best/#/register?code=o4I4kToe" target="_blank" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="https://i.ibb.co/DHLgNf1d/Gemini-Generated-Image-7oufv07oufv07ouf-1.png" alt="瞬云机场" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #1565c0; margin-bottom: 2px;">瞬云机场</div><div style="font-size: 13px; color: #666;">ANYCAST高速节点 低延迟</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #0d47a1; font-weight: bold;">8.25元</span></div></div></a><a href="https://super.yuntujc.cc/#/register?code=qPHQtI9a" target="_blank" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="https://i.ibb.co/1Gt7M65h/yuntu-1-3.png" alt="云图" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #0288d1; margin-bottom: 2px;">云图</div><div style="font-size: 13px; color: #666;">金融级专线 稳定高速</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #0277bd; font-weight: bold;">25元</span></div></div></a><a href="https://216.236.63.115/#/register?code=BIGc8qrQ" target="_blank" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="/img/jinyun_logo.png" alt="锦云" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #d4af37; margin-bottom: 2px;">锦云</div><div style="font-size: 13px; color: #666;">公网中转与直连 灵活特惠</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #c5a028; font-weight: bold;">6元</span></div></div></a><a href="https://www.bianjiecloud.com/r/6UQDZT" target="_blank" style="display: flex; align-items: center; padding: 10px 0; text-decoration: none; transition: opacity 0.3s;" onmouseover="this.style.opacity='0.8'" onmouseout="this.style.opacity='1'"><img src="/img/bianjieyun_logo.png" alt="边界云" style="width: 45px; height: 45px; border-radius: 8px; margin-right: 10px; object-fit: cover; flex-shrink: 0;"><div style="display: flex; flex-direction: column; justify-content: center; line-height: 1.4;"><div style="font-size: 15px; font-weight: bold; color: #27ae60; margin-bottom: 2px;">边界云</div><div style="font-size: 13px; color: #666;">优质IEPL企业专线 高速稳定</div><div style="font-size: 13px; color: #666;">月付最低 <span style="color: #218838; font-weight: bold;">12.33元</span></div></div></a></div></div></div>`;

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

function truncateHtmlAttribute(value, maxLength = 155) {
    const normalized = value.replace(/\s+/g, ' ').trim();
    const tokens = normalized.match(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);|./giu) || [];
    return tokens.slice(0, maxLength).join('');
}

function processFile(filepath) {
    console.log(`Processing ${filepath}...`);
    let content = fs.readFileSync(filepath, 'utf8');

    // 1. Sync Navigation Menu
    // Sidebar
    content = content.replace(
        /<div class="menus_items">[\s\S]*?<\/div><\/div><\/div><div class="page" id="body-wrap">/,
        NEW_MENUS_ITEMS + '</div></div></div><div class="page" id="body-wrap">'
    );
    
    // Top Menu
    content = content.replace(
        /<div id="menus"><div class="menus_items">[\s\S]*?<\/div><div id="toggle-menu">/,
        `<div id="menus">${NEW_MENUS_ITEMS}<div id="toggle-menu">`
    );

    // 2. Replace the Ads widget
    content = content.replace(
        /<div class="card-widget ads-wrap">[\s\S]*?<\/div>\s*<\/div>\s*<\/div><\/main>/,
        NEW_ADS_WRAP + '</div></div></main>'
    );

    // 3. Add Alt attribute to Software Logo image
    content = content.replace(/<img src="https:\/\/i\.theojs\.cn\/logo\/([^"]+)\.(webp|svg|png)"([^>]*)>/gi, (match, name, ext, rest) => {
        if (match.toLowerCase().includes('alt=')) return match;
        const key = name.toLowerCase();
        const altText = logoNameMap[key] || name;
        return `<img src="https://i.theojs.cn/logo/${name}.${ext}" alt="${altText} Logo"${rest}>`;
    });

    // 4. Canonical URLs and og:url cleanup (remove trailing index.html)
    content = content.replace(/<link rel="canonical" href="https:\/\/clashmac\.vip\/docs\/proxy\/([^/]+)\/index\.html">/gi, '<link rel="canonical" href="https://clashmac.vip/docs/proxy/$1/">');
    content = content.replace(/<meta property="og:url" content="https:\/\/clashmac\.vip\/docs\/proxy\/([^/]+)\/index\.html">/gi, '<meta property="og:url" content="https://clashmac.vip/docs/proxy/$1/">');

    // Keep static documentation metadata aligned with the Hexo pages.
    content = content.replace(/<meta name="description" content="([^"]*)">/i, (match, description) => {
        return `<meta name="description" content="${truncateHtmlAttribute(description)}">`;
    });

    if (!/<meta name="robots"/i.test(content)) {
        content = content.replace(
            /(<meta name="theme-color" content="[^"]*">)/i,
            '$1<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">'
        );
    }

    // Replace stale empty JSON-LD with a valid TechArticle entity.
    content = content.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/i, '');
    const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/i);
    const descriptionMatch = content.match(/<meta name="description" content="([^"]*)">/i);
    const canonicalMatch = content.match(/<link rel="canonical" href="([^"]+)">/i);
    if (titleMatch && descriptionMatch && canonicalMatch) {
        const structuredData = JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TechArticle',
            headline: titleMatch[1].trim(),
            description: descriptionMatch[1].trim(),
            url: canonicalMatch[1],
            mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': canonicalMatch[1]
            },
            inLanguage: 'zh-CN',
            author: {
                '@type': 'Person',
                name: 'August'
            },
            publisher: {
                '@type': 'Organization',
                name: '机场推荐与梯子VPN推荐',
                url: 'https://clashmac.vip/'
            }
        });
        content = content.replace(
            /(<link rel="shortcut icon")/i,
            `<script type="application/ld+json">${structuredData}</script>$1`
        );
    }

    // 5. Clean internal links pointing to index.html under docs/proxy/
    content = content.replace(/href="\/docs\/proxy\/([^/]+)\/index\.html"/gi, 'href="/docs/proxy/$1/"');

    // 6. Fix inner broken links for software itself
    const softwarePattern = /<p>\[<img src="([^"]+)">(.*?)<\/p>\s*<p>(.*?)<\/p>\s*<p>\]\(&#x2F;serve&#x2F;antiwall&#x2F;.*?\)<\/p>/g;
    content = content.replace(softwarePattern, (match, p1, p2, p3) => {
        return `<div style="padding:15px; background:#f8f9fa; border-radius:8px; display:flex; align-items:center; margin-bottom: 20px;"><img src="${p1}" alt="${p2} Logo" style="width:40px; height:40px; margin-right:15px; border-radius:8px;"><div><strong>${p2}</strong><br><span style="font-size:13px; color:#666;">${p3}</span></div></div>`;
    });

    // 7. Fix broken links for Airport Summary
    const airportPattern = /<p>\[优质机场汇总<\/p>\s*<p>(.*?)<\/p>\s*<p>立即购买<\/p>\s*<p>\]\(&#x2F;serve&#x2F;airport&#x2F;summary\)<\/p>/g;
    content = content.replace(airportPattern, (match, p1) => {
        return `<div style="padding:15px; background:#e8f4fd; border-left:4px solid #2196f3; border-radius:4px; margin-bottom: 20px;"><strong>🚀 优质机场汇总</strong><br><span style="font-size:14px; color:#555;">${p1}</span><br><br><a href="/2026/02/20/airport-recommendations/" style="display:inline-block; padding:8px 15px; background:#2196f3; color:#fff; border-radius:4px; text-decoration:none;">立即购买</a></div>`;
    });

    // 8. Clean any residual stray broken format blocks
    content = content.replace(/<p>\]\(&#x2F;serve.*?\)<\/p>/g, '');

    // 9. Sync Footer Custom Text (Friend Links)
    const NEW_FOOTER_TEXT = `<div class="footer_custom_text"><div style=\\"margin-bottom: 10px;\\">友情链接：<a href=\\"https://clash-jichang.com\\" target=\\"_blank\\" style=\\"margin: 0 10px; color: inherit; text-decoration: none;\\">道一博客</a> | <a href=\\"https://jichang365.com\\" target=\\"_blank\\" style=\\"margin: 0 10px; color: inherit; text-decoration: none;\\">云轨导航</a> | <a href=\\"https://jichang-go.com\\" target=\\"_blank\\" style=\\"margin: 0 10px; color: inherit; text-decoration: none;\\">纸飞机日记</a> | <a href=\\"https://vpnstuijian.net\\" target=\\"_blank\\" style=\\"margin: 0 10px; color: inherit; text-decoration: none;\\">VPN推荐</a> | <a href=\\"https://yzrztop.com\\" target=\\"_blank\\" style=\\"margin: 0 10px; color: inherit; text-decoration: none;\\">椰汁网络日志</a> | <a href=\\"https://vpnstuijian.com\\" target=\\"_blank\\" style=\\"margin: 0 10px; color: inherit; text-decoration: none;\\">机场速递</a> | <a href=\\"https://nodehub168.com/\\" target=\\"_blank\\" style=\\"margin: 0 10px; color: inherit; text-decoration: none;\\">云梯指南</a></div>&copy; 2026 August | <a href=\\"/about/\\">关于我们</a> | <a href=\\"https://t.me/JIAN6688\\" target=\\"_blank\\">商务合作</a></div>`;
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

            // vercel.json is deployment configuration, not an indexable HTML page.
            sitemapContent = sitemapContent.replace(
                /\s*<url>\s*<loc>https:\/\/clashmac\.vip\/vercel\.json<\/loc>[\s\S]*?<\/url>/gi,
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
