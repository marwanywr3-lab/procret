// PROCRET API — يحفظ الصفحات في D1. ما فيه أي استعلام حر من برا.
const ORIGIN = "https://procret.marwanbarbood.com";
const NAME = /^[a-z0-9][a-z0-9-]{1,29}$/;
const RESERVED = ["edit","admin","api","app","new","index","404","assets","static","login","help","procret","www"];
const MAX = 900_000; // أقصى حجم للصفحة (D1 يسمح بمليون تقريباً للصف)
const MAX_NEW_PER_DAY = 10; // صفحات جديدة لكل عنوان IP

const hash = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))]
  .map(x => x.toString(16).padStart(2, "0")).join("");

export default {
  async fetch(req, env) {
    const headers = { "content-type": "application/json", "access-control-allow-origin": ORIGIN,
      "access-control-allow-methods": "GET,POST,PUT,OPTIONS", "access-control-allow-headers": "content-type,x-edit-key" };
    const reply = (body, status = 200) => new Response(JSON.stringify(body), { status, headers });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
    const m = new URL(req.url).pathname.match(/^\/p\/([^/]+)$/);
    if (!m || !NAME.test(m[1]) || RESERVED.includes(m[1])) return reply({ error: "not found" }, 404);
    const name = m[1];
    await env.DB.prepare("CREATE TABLE IF NOT EXISTS procret_pages (name TEXT PRIMARY KEY, data TEXT NOT NULL, key_hash TEXT NOT NULL, ip_hash TEXT, created INTEGER, updated INTEGER)").run();
    const row = await env.DB.prepare("SELECT data, key_hash FROM procret_pages WHERE name = ?").bind(name).first();

    if (req.method === "GET") return row ? reply({ data: JSON.parse(row.data) }) : reply({ error: "not found" }, 404);
    if (req.method !== "POST" && req.method !== "PUT") return reply({ error: "method" }, 405);
    if (req.headers.get("origin") !== ORIGIN) return reply({ error: "origin" }, 403);

    const key = req.headers.get("x-edit-key") || "";
    if (!/^[a-f0-9]{48}$/.test(key)) return reply({ error: "key" }, 403);
    if (+req.headers.get("content-length") > MAX) return reply({ error: "too big" }, 413);
    let data;
    try { data = (await req.json()).data; } catch { return reply({ error: "json" }, 400); }
    if (!data || typeof data !== "object" || !Array.isArray(data.blocks)) return reply({ error: "data" }, 400);
    const text = JSON.stringify(data);
    if (new TextEncoder().encode(text).length > MAX) return reply({ error: "too big" }, 413);

    const keyHash = await hash(key), now = Date.now();
    if (req.method === "POST") {
      if (row) return reply({ error: "taken" }, 409);
      const ip = await hash(req.headers.get("cf-connecting-ip") || "");
      const n = await env.DB.prepare("SELECT COUNT(*) AS n FROM procret_pages WHERE ip_hash = ? AND created > ?").bind(ip, now - 86_400_000).first();
      if (n.n >= MAX_NEW_PER_DAY) return reply({ error: "slow down" }, 429);
      try { await env.DB.prepare("INSERT INTO procret_pages VALUES (?,?,?,?,?,?)").bind(name, text, keyHash, ip, now, now).run(); }
      catch { return reply({ error: "taken" }, 409); }
    } else {
      if (!row) return reply({ error: "not found" }, 404);
      if (row.key_hash !== keyHash) return reply({ error: "key" }, 403);
      await env.DB.prepare("UPDATE procret_pages SET data = ?, updated = ? WHERE name = ?").bind(text, now, name).run();
    }
    return reply({ ok: true });
  }
};
