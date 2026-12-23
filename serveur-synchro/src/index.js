/* Coffre de synchro de « Mes outils » (Cloudflare Worker + Durable Object SQLite, zone UE).
   Le serveur ne voit que des blocs chiffrés sur l'appareil : il ne peut rien lire (voir LISEZMOI.md).
     POST   /ouvrir              pose le verrou (premier appareil) ou vérifie le code
     GET    /changements?depuis  ce qui a changé depuis un numéro d'ordre
     GET    /objet/<id>          un bloc chiffré
     PUT    /objet/<id>?base=n   écrit, seulement si personne n'a écrit entre-temps (sinon 409)
     DELETE /objet/<id>?base=n   marque comme supprimé
     POST   /effacer             vide tout et retire le verrou */
const MAX = 40 * 1048576, MORCEAU = 1048576, JOURS = 180;
const ID = /^[df][0-9a-f]{40}$/, JETON = /^[0-9a-f]{64}$/;

function cors(origine) {
  return { "Access-Control-Allow-Origin": origine, "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS", "Access-Control-Allow-Headers": "authorization, content-type", "Access-Control-Expose-Headers": "x-seq", "Access-Control-Max-Age": "86400", "Cache-Control": "no-store", "Vary": "Origin" };
}
function json(o, statut) { return new Response(JSON.stringify(o), { status: statut || 200, headers: { "content-type": "application/json" } }); }

export default {
  async fetch(req, env) {
    const origine = req.headers.get("Origin") || "";
    if (!(env.ORIGINES || "").split(",").includes(origine)) return new Response("Fermé", { status: 403 });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origine) });
    let r;
    if (!JETON.test((req.headers.get("Authorization") || "").replace(/^Bearer /, ""))) r = json({ erreur: "code" }, 403);
    else {
      try {
        const ns = env.TEST_LOCAL ? env.COFFRE : env.COFFRE.jurisdiction("eu");
        r = await ns.get(ns.idFromName("coffre")).fetch(req);
      } catch (e) { r = json({ erreur: "serveur" }, 500); }
    }
    const h = new Headers(r.headers); Object.entries(cors(origine)).forEach(([k, v]) => h.set(k, v));
    return new Response(r.body, { status: r.status, headers: h });
  }
};

export class Coffre {
  constructor(ctx) {
    this.ctx = ctx; this.sql = ctx.storage.sql; this.tables();
  }
  tables() {
    this.sql.exec("CREATE TABLE IF NOT EXISTS meta (k TEXT PRIMARY KEY, v TEXT)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS objets (id TEXT PRIMARY KEY, seq INTEGER NOT NULL, sup INTEGER NOT NULL DEFAULT 0, taille INTEGER NOT NULL DEFAULT 0)");
    this.sql.exec("CREATE INDEX IF NOT EXISTS par_seq ON objets (seq)");
    this.sql.exec("CREATE TABLE IF NOT EXISTS morceaux (id TEXT, n INTEGER, data BLOB, PRIMARY KEY (id, n))");
  }
  lire(k) { const L = this.sql.exec("SELECT v FROM meta WHERE k = ?", k).toArray(); return L.length ? L[0].v : null; }
  poser(k, v) { this.sql.exec("INSERT INTO meta (k, v) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET v = excluded.v", k, String(v)); }
  objet(id) { return this.sql.exec("SELECT seq, sup, taille FROM objets WHERE id = ?", id).toArray()[0] || null; }
  suivant() { const n = +(this.lire("seq") || 0) + 1; this.poser("seq", n); return n; }
  // Effacement automatique après 180 jours sans connexion (l'échéance recule d'au plus une fois par jour)
  async prolonger() {
    const t = Date.now(), vu = +(this.lire("vu") || 0);
    if (t - vu > 864e5) { this.poser("vu", t); await this.ctx.storage.setAlarm(t + JOURS * 864e5); }
  }
  async vider() { await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); this.tables(); }
  async alarm() { await this.vider(); }

  async fetch(req) {
    const url = new URL(req.url), p = url.pathname, m = req.method;
    // On garde seulement l'empreinte du jeton, jamais le jeton
    const e = await crypto.subtle.digest("SHA-256", new TextEncoder().encode((req.headers.get("Authorization") || "").slice(7)));
    const empreinte = [...new Uint8Array(e)].map(x => x.toString(16).padStart(2, "0")).join(""), verrou = this.lire("verrou");
    if (!verrou) {
      if (p !== "/ouvrir" || m !== "POST") return json({ erreur: "vide" }, 404);
      if (url.searchParams.get("creer") !== "1") return json({ erreur: "vide" }, 404);
      this.poser("verrou", empreinte); await this.prolonger(); return json({ nouveau: true, seq: 0 });
    }
    if (verrou !== empreinte) return json({ erreur: "code" }, 403);
    await this.prolonger();

    if (p === "/ouvrir" && m === "POST") return json({ nouveau: false, seq: +(this.lire("seq") || 0) });
    if (p === "/effacer" && m === "POST") { await this.vider(); return json({ ok: true }); }
    if (p === "/changements" && m === "GET") {
      const depuis = Math.max(0, parseInt(url.searchParams.get("depuis"), 10) || 0);
      return json({ seq: +(this.lire("seq") || 0), objets: this.sql.exec("SELECT id AS i, seq AS s, sup AS x FROM objets WHERE seq > ? ORDER BY seq", depuis).toArray() });
    }
    const id = p.startsWith("/objet/") ? p.slice(7) : "";
    if (!ID.test(id)) return json({ erreur: "introuvable" }, 404);
    const o = this.objet(id);
    if (m === "GET") {
      if (!o || o.sup) return json({ erreur: "introuvable" }, 404);
      const L = this.sql.exec("SELECT data FROM morceaux WHERE id = ? ORDER BY n", id).toArray(), u = new Uint8Array(o.taille); let i = 0;
      for (const x of L) { u.set(new Uint8Array(x.data), i); i += x.data.byteLength; }
      return new Response(u, { headers: { "content-type": "application/octet-stream", "x-seq": String(o.seq) } });
    }
    const base = parseInt(url.searchParams.get("base"), 10) || 0;
    if (m === "PUT") {
      if (+(req.headers.get("content-length") || 0) > MAX) return json({ erreur: "trop-gros" }, 413);
      const u = new Uint8Array(await req.arrayBuffer()); if (!u.length || u.length > MAX) return json({ erreur: "trop-gros" }, 413);
      return this.ctx.storage.transactionSync(() => { // tout est écrit, ou rien
        const o = this.objet(id); if ((o ? o.seq : 0) !== base) return json({ erreur: "conflit", seq: o ? o.seq : 0 }, 409);
        this.sql.exec("DELETE FROM morceaux WHERE id = ?", id);
        for (let i = 0, n = 0; i < u.length; i += MORCEAU, n++) this.sql.exec("INSERT INTO morceaux (id, n, data) VALUES (?, ?, ?)", id, n, u.slice(i, i + MORCEAU));
        const s = this.suivant();
        this.sql.exec("INSERT INTO objets (id, seq, sup, taille) VALUES (?, ?, 0, ?) ON CONFLICT (id) DO UPDATE SET seq = excluded.seq, sup = 0, taille = excluded.taille", id, s, u.length);
        return json({ seq: s });
      });
    }
    if (m === "DELETE") return this.ctx.storage.transactionSync(() => {
      const o = this.objet(id); if (!o) return json({ seq: 0 });
      if (o.seq !== base) return json({ erreur: "conflit", seq: o.seq }, 409);
      const s = this.suivant(); this.sql.exec("DELETE FROM morceaux WHERE id = ?", id);
      this.sql.exec("UPDATE objets SET seq = ?, sup = 1, taille = 0 WHERE id = ?", s, id); return json({ seq: s });
    });
    return json({ erreur: "introuvable" }, 404);
  }
}
