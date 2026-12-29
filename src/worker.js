// 羊毛路子验证站 API — Cloudflare Workers + D1
import seed from "../seed.json";
import { esc, jsonLd, leadJsonLd, leadCardsHTML, leadPageHTML, statusLabel, SITE, SITE_DESC } from "./seo.js";

const today = () => new Date().toISOString().slice(0, 10);

/* 把服务端渲染的福利内容 + JSON-LD 注入首页 HTML，保证爬虫可抓 */
function injectHome(html, leads, stats, origin = ""){
  const ld = `<script type="application/ld+json">${jsonLd(leads, origin)}</script>`;
  const faqLd = `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      { "@type": "Question", "name": "AI 福利社是什么？",
        "acceptedAnswer": { "@type": "Answer", "text": "AI 福利社收集免费的 AI 工具、会员、额度和限时福利，由社区投稿并通过投票验证是否可行。" } },
      { "@type": "Question", "name": "如何判断一条福利是否可信？",
        "acceptedAnswer": { "@type": "Answer", "text": "每条福利会显示「待验证 / 有人验证可行 / 多人验证可行 / 失效或风险」状态，以及可行、失效、举报的票数。" } },
      { "@type": "Question", "name": "投稿有什么要求？",
        "acceptedAnswer": { "@type": "Answer", "text": "投稿需要标题、品类和来源链接。索要密码、验证码、私钥或先交钱的投稿会被自动拦截。" } },
      { "@type": "Question", "name": "福利的资格和有效期以什么为准？",
        "acceptedAnswer": { "@type": "Answer", "text": "本站只收集线索，不保证真实。资格、地区、有效期以官方为准。" } }
    ]
  })}</script>`;
  const noscriptBlock = `<noscript><div class="layout" style="display:block">
    <h1>${SITE} · 免费 AI 福利</h1>
    <p>${SITE_DESC}</p>
    <p>共 ${stats.total} 条福利，已验证可行 ${stats.verified} 条，待验证 ${stats.pending} 条。</p>
    ${leadCardsHTML(leads, 20)}
  </div></noscript>`;
  // 在 </head> 前注入 JSON-LD
  let out = html.replace("</head>", `${ld}${faqLd}</head>`);
  // 相对 URL 改绝对（canonical / og:url）
  if (origin){
    out = out.replace('<link rel="canonical" href="/">', `<link rel="canonical" href="${origin}/">`);
    out = out.replace('<meta property="og:url" content="/">', `<meta property="og:url" content="${origin}/">`);
  }
  // 在 body 末尾注入可抓取内容
  out = out.replace("</body>", `${noscriptBlock}</body>`);
  return out;
}

const CATEGORIES = ["AI会员","云服务","VPS","软件","金融U卡","Crypto","其他"];
// 防骗拦截：索要密码/验证码/私钥/先交钱
const SCAM = /(密码|验证码|私钥|助记词|先交钱|先付款|保证金|刷单|返利|垫付|password|private\s*key|seed\s*phrase)/i;
const CARD = /(绑卡|信用卡|自动续费|credit\s*card)/i;

const json = (data, status=200) => new Response(JSON.stringify(data),
  {status, headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const err = (msg, status=400) => json({ok:false,error:msg}, status);
const s = (v,max=2000) => String(v??"").trim().slice(0,max);

/* 频率限制（isolate 内计数，尽力而为；防刷票主要靠服务端 voter 身份） */
const hits = new Map();
function rateLimited(req, bucket, max, windowMs){
  const ip = req.headers.get("cf-connecting-ip") || "unknown";
  const key = bucket + ":" + ip, now = Date.now();
  const arr = (hits.get(key) || []).filter(ts => now - ts < windowMs);
  if(arr.length >= max) return true;
  arr.push(now); hits.set(key, arr);
  if(hits.size > 5000) hits.clear();
  return false;
}
async function serverVoter(req){
  const ip = req.headers.get("cf-connecting-ip") || "";
  const ua = req.headers.get("user-agent") || "";
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip + "|" + ua));
  return "s" + [...new Uint8Array(buf)].slice(0, 12).map(b => b.toString(16).padStart(2, "0")).join("");
}
function statusOf(l){
  if(l.riskCount>=2 || (l.invalidCount>=3 && l.invalidCount>l.feasibleCount)) return "risk";
  if(l.feasibleCount>=3) return "verified";
  if(l.feasibleCount>=1) return "some";
  return "pending";
}

async function listLeads(db){
  const {results} = await db.prepare(`
    SELECT l.*,
      SUM(CASE WHEN v.kind='feasible' THEN 1 ELSE 0 END) AS feasibleCount,
      SUM(CASE WHEN v.kind='invalid'  THEN 1 ELSE 0 END) AS invalidCount,
      SUM(CASE WHEN v.kind='risk'     THEN 1 ELSE 0 END) AS riskCount,
      MAX(v.created_at) AS lastVerifiedAt
    FROM leads l LEFT JOIN votes v ON v.lead_id=l.id
    GROUP BY l.id ORDER BY l.id DESC LIMIT 200`).all();
  const {results:comments} = await db.prepare(
    `SELECT * FROM comments ORDER BY id DESC LIMIT 500`).all();
  const byLead = {};
  for(const c of comments){ (byLead[c.lead_id] ??= []).push(c); }
  const leads = results.map(l=>{
    const lead = {
      id:l.id, title:l.title, category:l.category, sourceUrl:l.source_url,
      freeContent:l.free_content, eligibility:l.eligibility, deadline:l.deadline,
      steps:l.steps, notes:l.notes, submitter:l.submitter,
      needsCard:!!l.needs_card, createdAt:l.created_at,
      feasibleCount:l.feasibleCount||0, invalidCount:l.invalidCount||0,
      riskCount:l.riskCount||0, lastVerifiedAt:l.lastVerifiedAt,
      comments:(byLead[l.id]||[]).reverse().map(c=>({
        id:c.id,nickname:c.nickname,result:c.result,body:c.body,createdAt:c.created_at}))
    };
    lead.status = statusOf(lead);
    return lead;
  });
  const stats = { total:leads.length,
    verified:leads.filter(l=>l.status==="verified"||l.status==="some").length,
    pending:leads.filter(l=>l.status==="pending").length,
    risk:leads.filter(l=>l.status==="risk").length };
  return {ok:true, leads, stats};
}

function validateLead(b){
  const title=s(b.title,120), category=s(b.category,20), sourceUrl=s(b.sourceUrl,500);
  if(!title) return "标题不能为空";
  if(!CATEGORIES.includes(category)) return "品类不合法";
  let u; try{ u=new URL(sourceUrl); }catch{ return "来源链接格式不正确"; }
  if(!/^https?:$/.test(u.protocol)) return "来源链接须为 http/https";
  const all=[title,b.freeContent,b.eligibility,b.steps,b.notes].join(" ");
  if(SCAM.test(all)) return "疑似骗局已被拦截：索要密码/验证码/私钥或先交钱的路子不予上墙";
  return null;
}

async function insertLead(db,b){
  const needsCard = b.needsCard || CARD.test([b.eligibility,b.notes,b.freeContent].join(" ")) ? 1:0;
  const r = await db.prepare(`INSERT INTO leads
    (title,category,source_url,free_content,eligibility,deadline,steps,notes,submitter,needs_card,created_at)
    VALUES (?,?,?,?,?,?,?,?,?,?,COALESCE(?,datetime('now')))`)
    .bind(s(b.title,120),s(b.category,20),s(b.sourceUrl,500),s(b.freeContent,500),
      s(b.eligibility,300), s(b.deadline,60)||null, s(b.steps,2000), s(b.notes,1000),
      s(b.submitter,40)||"匿名", needsCard, b.createdAt||null).run();
  return r.meta.last_row_id;
}

export default {
  async fetch(req, env){
    const url = new URL(req.url);
    const p = url.pathname;
    const db = env.DB;
    // ---------- SEO / GEO 路由 ----------
    if(p === "/robots.txt"){
      return new Response(
        `User-agent: *\nAllow: /\nSitemap: ${url.origin}/sitemap.xml\n`,
        {headers:{ "content-type":"text/plain; charset=utf-8" }});
    }
    if(p === "/llms.txt"){
      const data = await listLeads(db);
      const lines = [
        `# ${SITE}`,
        `> ${SITE_DESC}`,
        "",
        "## 数据说明",
        "- 每条福利由社区投稿，投票验证可行性（可行 / 已失效 / 举报）",
        "- 资格、地区、有效期以官方为准；索要密码/验证码/私钥或先交钱的投稿会被拦截",
        `- 当前收录 ${data.leads.length} 条，其中已验证可行 ${data.stats.verified} 条`,
        "",
        "## 福利列表",
        ...data.leads.slice(0, 200).map(l => `- [${l.title}](${url.origin}/lead/${l.id}) — ${statusLabel(l.status)} · ${l.category} · 可行 ${l.feasibleCount}`),
      ];
      return new Response(lines.join("\n"), {headers:{ "content-type":"text/plain; charset=utf-8" }});
    }
    if(p === "/sitemap.xml"){
      const data = await listLeads(db);
      const urls = [{ loc:`${url.origin}/`, lastmod: today() },
        ...data.leads.map(l => ({ loc:`${url.origin}/lead/${l.id}`, lastmod: (l.lastVerifiedAt || l.createdAt || today()).slice(0,10) }))];
      const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${esc(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`).join("\n")}
</urlset>`;
      return new Response(xml, {headers:{ "content-type":"application/xml; charset=utf-8" }});
    }
    // 独立详情页（服务端渲染，可被收录）
    let leadMatch = p.match(/^\/lead\/(\d+)\/?$/);
    if(leadMatch && req.method === "GET"){
      const data = await listLeads(db);
      const lead = data.leads.find(l => l.id === +leadMatch[1]);
      if(!lead) return new Response("没有找到这条福利", {status:404, headers:{"content-type":"text/html; charset=utf-8"}});
      return new Response(leadPageHTML(lead, data.leads, url.origin), {
        headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=60"}});
    }
    // 首页：注入服务端渲染的内容到 HTML
    if((p === "/" || p === "/index.html") && req.method === "GET"){
      const asset = await env.ASSETS.fetch(req);
      const html = await asset.text();
      const data = await listLeads(db);
      const injected = injectHome(html, data.leads, data.stats, url.origin);
      return new Response(injected, {
        headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=30"}});
    }

    if(!p.startsWith("/api/")) return env.ASSETS.fetch(req);
    try{
      if(p==="/api/leads" && req.method==="GET") return json(await listLeads(db));

      if(p==="/api/leads" && req.method==="POST"){
        if(rateLimited(req, "post", 5, 3600e3)) return err("投稿太频繁，请稍后再试", 429);
        const b = await req.json().catch(()=>null);
        if(!b) return err("请求体不是 JSON");
        const bad = validateLead(b); if(bad) return err(bad);
        const id = await insertLead(db,b);
        return json({ok:true,id},201);
      }

      if(p==="/api/seed" && req.method==="POST"){
        const row = await db.prepare("SELECT COUNT(*) AS n FROM leads").first();
        if(row.n>0) return json({ok:true,seeded:0,message:"库非空，跳过导入"});
        let n=0;
        for(const item of seed){ await insertLead(db,item); n++; }
        return json({ok:true,seeded:n});
      }

      const m = p.match(/^\/api\/leads\/(\d+)\/(vote|comments)$/);
      if(m && req.method==="POST"){
        const id=+m[1], b=await req.json().catch(()=>({}));
        const exists = await db.prepare("SELECT id FROM leads WHERE id=?").bind(id).first();
        if(!exists) return err("路子不存在",404);
        if(m[2]==="vote"){
          if(rateLimited(req, "vote", 60, 3600e3)) return err("投票太频繁，请稍后再试", 429);
          const kind=s(b.kind,10);
          if(!["feasible","invalid","risk"].includes(kind)) return err("投票类型不合法");
          const voter = await serverVoter(req); // 服务端身份，清缓存/改参数刷不了票
          await db.prepare(`INSERT INTO votes(lead_id,voter,kind) VALUES(?,?,?)
            ON CONFLICT(lead_id,voter) DO UPDATE SET kind=excluded.kind, created_at=datetime('now')`)
            .bind(id,voter,kind).run();
          return json({ok:true});
        }else{
          if(rateLimited(req, "comment", 20, 3600e3)) return err("留言太频繁，请稍后再试", 429);
          const body=s(b.body,500);
          if(!body) return err("留言不能为空");
          if(SCAM.test(body)) return err("留言含敏感索要内容，已拦截");
          const r=await db.prepare("INSERT INTO comments(lead_id,nickname,result,body) VALUES(?,?,?,?)")
            .bind(id,s(b.nickname,40)||"匿名",s(b.result,20),body).run();
          return json({ok:true,id:r.meta.last_row_id},201);
        }
      }
      return err("接口不存在",404);
    }catch(e){
      return err("服务器错误："+(e.message||e),500);
    }
  }
};
