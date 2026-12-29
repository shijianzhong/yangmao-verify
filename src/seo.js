// 服务端渲染模块：给首页与 /lead/:id 输出可被爬虫抓取的 HTML
// 内容与前端保持一致，只做 SEO/GEO 需要的最小化输出

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const SITE = "AI 福利社";
const SITE_DESC = "收集免费 AI 工具、会员、额度与限时福利，社区投票验证是否可行。看清条件与风险再上车。";

function statusLabel(s){
  return {pending:"待验证", some:"有人验证可行", verified:"多人验证可行", risk:"失效/风险"}[s] || "待验证";
}

/* 结构化数据：List / ItemList，供搜索引擎与 AI 爬虫消费 */
function jsonLd(leads, origin = ""){
  const items = leads.map((l, i) => ({
    "@type": "ListItem",
    "position": i + 1,
    "name": l.title,
    "url": `${origin}/lead/${l.id}`,
    "description": (l.freeContent || "").slice(0, 160),
    "item": {
      "@type": "Product",
      "name": l.title,
      "description": (l.freeContent || "").slice(0, 300),
      "category": l.category,
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "CNY",
        "availability": l.status === "risk" ? "https://schema.org/Discontinued" : "https://schema.org/InStock",
        "url": l.sourceUrl || ""
      }
    }
  }));
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": `${SITE} · 免费 AI 福利列表`,
    "description": SITE_DESC,
    "numberOfItems": leads.length,
    "itemListElement": items
  });
}

/* 单条福利的 JSON-LD */
function leadJsonLd(l, origin = ""){
  return JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Product",
    "name": l.title,
    "description": l.freeContent || l.notes || SITE_DESC,
    "category": l.category,
    "url": `${origin}/lead/${l.id}`,
    "brand": { "@type": "Brand", "name": l.category },
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "CNY",
      "url": l.sourceUrl || "",
      "availability": l.status === "risk" ? "https://schema.org/Discontinued" : "https://schema.org/InStock"
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": l.feasibleCount,
      "reviewCount": l.feasibleCount + l.invalidCount + l.riskCount,
      "bestRating": Math.max(l.feasibleCount, 1),
      "worstRating": 0
    },
    "dateModified": l.lastVerifiedAt || l.createdAt || undefined
  });
}

/* 首页可抓取的内容块：前 N 条福利卡片（纯 HTML，无需 JS） */
function leadCardsHTML(leads, limit = 12){
  return leads.slice(0, limit).map(l => `
    <article class="row">
      <div class="row-main">
        <div class="row-title"><h3><a href="/lead/${l.id}">${esc(l.title)}</a></h3>
          <span class="badge b-${l.status}">${esc(statusLabel(l.status))}</span>
          ${l.needsCard ? '<span class="badge tag">绑卡注意续费</span>' : ""}
        </div>
        <p class="row-desc">${esc(l.freeContent || "")}${l.eligibility ? ` · 资格：${esc(l.eligibility)}` : ""}</p>
        <p class="row-sub"><span class="ok">✅ ${l.feasibleCount} 人说可行</span><span class="rk">⚠️ ${l.riskCount} 人举报</span></p>
      </div>
    </article>`).join("");
}

/* 详情页 HTML：完整 meta + OG + JSON-LD + 正文 */
function leadPageHTML(l, allLeads, origin = ""){
  const title = `${l.title} · ${SITE}`;
  const desc = `${l.freeContent || ""}${l.eligibility ? " 资格：" + l.eligibility : ""}`.slice(0, 160) || SITE_DESC;
  const url = `${origin}/lead/${l.id}`;
  const related = allLeads.filter(x => x.id !== l.id && x.category === l.category).slice(0, 5);
  return `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="article">
<meta property="og:title" content="${esc(l.title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}">
<meta name="twitter:card" content="summary">
<link rel="icon" type="image/png" href="/brand/bloub-dark.png">
<link rel="stylesheet" href="/pc-optimized.css">
<script type="application/ld+json">${leadJsonLd(l, origin)}</script>
</head>
<body>
<header class="topbar"><div class="topbar-in">
  <a class="brand" href="/"><img class="brand-logo" src="/brand/bloub-dark.png" alt="AI 福利社" width="26" height="26"><span>AI 福利社</span></a>
</div></header>
<main class="wrap" style="max-width:860px;margin:0 auto;padding:24px">
  <p><a class="link-btn" href="/">← 返回福利列表</a></p>
  <h1>${esc(l.title)}</h1>
  <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">
    <span class="badge b-${l.status}">${esc(statusLabel(l.status))}</span>
    ${l.needsCard ? '<span class="badge tag">绑卡注意续费</span>' : ""}
  </div>
  <dl class="kv">
    <dt>免费内容</dt><dd>${esc(l.freeContent || "—")}</dd>
    <dt>资格</dt><dd>${esc(l.eligibility || "待补充")}</dd>
    <dt>截止</dt><dd>${esc(l.deadline || "未知")}</dd>
    <dt>来源</dt><dd><a href="${esc(l.sourceUrl)}" target="_blank" rel="noopener">${esc(l.sourceUrl)}</a></dd>
    <dt>投稿者</dt><dd>${esc(l.submitter || "匿名")}</dd>
  </dl>
  ${l.notes ? `<p>${esc(l.notes)}</p>` : ""}
  ${l.steps ? `<h2>操作步骤</h2><p>${esc(l.steps).replace(/\n/g, "<br>")}</p>` : ""}
  <p class="row-sub"><span class="ok">✅ ${l.feasibleCount} 人说可行</span><span>❌ ${l.invalidCount} 人说失效</span><span class="rk">⚠️ ${l.riskCount} 人举报</span></p>
  <p><a class="btn" href="/">查看全部福利与社区验证 →</a></p>
  ${related.length ? `<h2>同类福利</h2>${leadCardsHTML(related, 5)}` : ""}
  <p style="font-size:12px;color:#6b7480">本页内容由社区投稿与投票生成，资格/地区/有效期以官方为准。最后更新：${esc(l.lastVerifiedAt || l.createdAt || "")}</p>
</main>
</body></html>`;
}

export { esc, jsonLd, leadJsonLd, leadCardsHTML, leadPageHTML, statusLabel, SITE, SITE_DESC };
