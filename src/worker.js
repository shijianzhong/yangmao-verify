// 羊毛路子验证站 API — Cloudflare Workers + D1
import seed from "../seed.json";

const CATEGORIES = ["AI会员","云服务","VPS","软件","金融U卡","Crypto","其他"];
// 防骗拦截：索要密码/验证码/私钥/先交钱
const SCAM = /(密码|验证码|私钥|助记词|先交钱|先付款|保证金|刷单|返利|垫付|password|private\s*key|seed\s*phrase)/i;
const CARD = /(绑卡|信用卡|自动续费|credit\s*card)/i;

const json = (data, status=200) => new Response(JSON.stringify(data),
  {status, headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store"}});
const err = (msg, status=400) => json({ok:false,error:msg}, status);
const s = (v,max=2000) => String(v??"").trim().slice(0,max);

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
    GROUP BY l.id ORDER BY l.id DESC`).all();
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
    if(!p.startsWith("/api/")) return env.ASSETS.fetch(req);
    const db = env.DB;
    try{
      if(p==="/api/leads" && req.method==="GET") return json(await listLeads(db));

      if(p==="/api/leads" && req.method==="POST"){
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
          const kind=s(b.kind,10);
          if(!["feasible","invalid","risk"].includes(kind)) return err("投票类型不合法");
          const voter=s(b.voter,80)||"anon";
          await db.prepare(`INSERT INTO votes(lead_id,voter,kind) VALUES(?,?,?)
            ON CONFLICT(lead_id,voter) DO UPDATE SET kind=excluded.kind, created_at=datetime('now')`)
            .bind(id,voter,kind).run();
          return json({ok:true});
        }else{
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
