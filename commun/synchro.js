/* ==========================================================
   Synchro privée Mac ↔ iPad
   Tout est chiffré ICI, avant l'envoi (AES-GCM 256 bits). Le serveur ne garde que des blocs illisibles :
   ni noms, ni notes, ni titres. La clé vient de mon code de synchro, qui ne quitte jamais mes appareils.
   Rien n'est envoyé tant que je n'ai pas relié cet appareil (Aujourd'hui, Sauvegarde).

   Mémoire locale (même base que mes données, jamais exportée ni envoyée) :
   - "synchro/cle"           { code }
   - "synchro/etat"          { seq, o: { <id serveur> : [clé locale, n° serveur, maj locale, supprimé] }, t: dernière réussite }
   - "synchro-base/<doc>"    la dernière version commune aux deux appareils (pour réunir les changements des deux côtés)
   ========================================================== */
(function () {
  var URL_SERVEUR = "https://mes-outils-synchro.tristanmarlair31012006.workers.dev";
  var ALPHA = "ABCDEFGHJKMNPQRSTVWXYZ23456789", MAX_BASE = 200000, MAX_ENVOI = 40 * 1048576;
  var enc = new TextEncoder(), dec = new TextDecoder();
  var K = null, encours = false, encore = false, dernierGeste = 0, minut = null, etat = { mode: "?", texte: "", erreur: "", t: 0, reste: 0 };

  /* ---------- base locale ---------- */
  var base = null;
  function ouvrir() {
    if (!base) base = new Promise(function (ok, ko) {
      var r = indexedDB.open("mes-outils", 1);
      r.onupgradeneeded = function () { ["docs", "fichiers"].forEach(function (n) { if (!r.result.objectStoreNames.contains(n)) r.result.createObjectStore(n); }); };
      r.onsuccess = function () { ok(r.result); }; r.onerror = function () { base = null; ko(r.error); };
    });
    return base;
  }
  function op(tiroirs, mode, fn) {
    return ouvrir().then(function (db) {
      return new Promise(function (ok, ko) {
        var t = db.transaction(tiroirs, mode), res = {}; fn(t, res);
        t.oncomplete = function () { ok(res.v); }; t.onerror = t.onabort = function () { ko(t.error || new Error("écriture annulée")); };
      });
    });
  }
  function lire(tiroir, k) { return op([tiroir], "readonly", function (t, r) { var q = t.objectStore(tiroir).get(k); q.onsuccess = function () { r.v = q.result; }; }); }
  function mettre(k, v) { return op(["docs"], "readwrite", function (t) { v === undefined ? t.objectStore("docs").delete(k) : t.objectStore("docs").put(v, k); }); }
  function interne(k) { return /^synchro(-base)?\//.test(k); }
  // Toutes mes clés, avec la date de modification des documents
  function inventaire() {
    return op(["docs", "fichiers"], "readonly", function (t, r) {
      r.v = {};
      var c = t.objectStore("docs").openCursor(); c.onsuccess = function () { var x = c.result; if (!x) return; if (!interne(String(x.key))) r.v["d:" + x.key] = (x.value && x.value.maj) || 0; x.continue(); };
      var f = t.objectStore("fichiers").getAllKeys(); f.onsuccess = function () { f.result.forEach(function (k) { r.v["f:" + k] = 0; }); };
    });
  }

  /* ---------- chiffrement ---------- */
  function hex(b) { return Array.from(new Uint8Array(b)).map(function (x) { return x.toString(16).padStart(2, "0"); }).join(""); }
  function normaliser(c) { return String(c || "").toUpperCase().replace(/[^A-Z0-9]/g, ""); }
  function valide(c) { var n = normaliser(c); return n.length === 28 && n.split("").every(function (x) { return ALPHA.indexOf(x) >= 0; }); }
  function nouveauCode() {
    var s = "", u = new Uint8Array(1); while (s.length < 28) { crypto.getRandomValues(u); if (u[0] < 240) s += ALPHA[u[0] % 30]; } // 28 signes au hasard, soit 137 bits
    return s.match(/.{4}/g).join("-");
  }
  async function cles(code) {
    var m = await crypto.subtle.importKey("raw", enc.encode("mes-outils|" + normaliser(code)), "HKDF", false, ["deriveBits"]);
    var tirer = function (quoi) { return crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: enc.encode("mes-outils-synchro-v1"), info: enc.encode(quoi) }, m, 256); };
    return {
      jeton: hex(await tirer("acces")),
      aes: await crypto.subtle.importKey("raw", await tirer("contenu"), "AES-GCM", false, ["encrypt", "decrypt"]),
      noms: await crypto.subtle.importKey("raw", await tirer("noms"), { name: "HMAC", hash: "SHA-256" }, false, ["sign"])
    };
  }
  async function idDe(k) { return k[0] + hex(await crypto.subtle.sign("HMAC", K.noms, enc.encode(k))).slice(0, 40); }
  // bloc = 12 octets au hasard + chiffré(4 octets de longueur + en-tête JSON + contenu)
  async function chiffrer(id, tete, corps) {
    var t = enc.encode(JSON.stringify(tete)), u = new Uint8Array(4 + t.length + (corps ? corps.byteLength : 0)), iv = crypto.getRandomValues(new Uint8Array(12));
    new DataView(u.buffer).setUint32(0, t.length); u.set(t, 4); if (corps) u.set(new Uint8Array(corps), 4 + t.length);
    var c = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: iv, additionalData: enc.encode(id) }, K.aes, u)), r = new Uint8Array(12 + c.length);
    r.set(iv); r.set(c, 12); return r;
  }
  async function dechiffrer(id, buf) {
    var u = new Uint8Array(await crypto.subtle.decrypt({ name: "AES-GCM", iv: new Uint8Array(buf, 0, 12), additionalData: enc.encode(id) }, K.aes, new Uint8Array(buf, 12)));
    var n = new DataView(u.buffer).getUint32(0); return { tete: JSON.parse(dec.decode(u.subarray(4, 4 + n))), corps: u.slice(4 + n) };
  }

  /* ---------- serveur ---------- */
  async function appel(methode, chemin, corps, jeton) {
    var r;
    try { r = await fetch(URL_SERVEUR + chemin, { method: methode, body: corps, headers: { Authorization: "Bearer " + (jeton || K.jeton) }, cache: "no-store" }); }
    catch (e) { var x = new Error("hors-ligne"); x.code = "hors-ligne"; throw x; }
    if (r.ok || r.status === 409 || (r.status === 404 && methode === "GET" && chemin.indexOf("/objet/") === 0)) return r;
    var j = {}; try { j = await r.json(); } catch (e) {}
    var y = new Error(j.erreur || "serveur"); y.code = j.erreur || "serveur"; throw y;
  }
  // Plusieurs envois à la fois, sans saturer le wifi de l'école
  async function chacun(L, n, fn) { var i = 0; await Promise.all(Array.from({ length: Math.min(n, L.length) }, async function () { while (i < L.length) { var x = L[i++]; await fn(x); } })); }

  /* ---------- un passage : je reçois, puis j'envoie ---------- */
  // Je ne remplace rien sous mes doigts : pas pendant que j'écris, ni quand la page dit qu'elle est occupée (leçon projetée, plan ouvert…)
  function occupe() {
    if (Date.now() - dernierGeste < 3000) return true;
    var a = document.activeElement; if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && Date.now() - dernierGeste < 30000) return true;
    try { return MaSynchro.occupe ? !!MaSynchro.occupe() : false; } catch (e) { return false; }
  }
  function sale(k, maj, E, inv) { return k[0] === "f" ? !E || !!E[3] : !E || E[3] || E[2] !== maj; }

  async function recevoir(S, C, inv, changes) {
    var ids = {}, cle, L = C.objets.filter(function (o) { var e = S.o[o.i]; return !e || e[1] < o.s; });
    for (cle in S.o) ids[cle] = S.o[cle][0];
    for (cle in inv) ids[await idDe(cle)] = cle; // ce que j'ai déjà ici (fichiers venus d'un import) n'est pas retéléchargé
    var fait = 0, rate = false;
    var un = async function (o) {
      var e = S.o[o.i], k = ids[o.i];
      if (o.x) { // supprimé sur l'autre appareil
        if (k && e && k in inv && !sale(k, inv[k], e)) {
          await op(["docs", "fichiers"], "readwrite", function (t) { t.objectStore(k[0] === "d" ? "docs" : "fichiers").delete(k.slice(2)); if (k[0] === "d") t.objectStore("docs").delete("synchro-base/" + k.slice(2)); });
          delete inv[k]; changes.push(k.slice(2));
        }
        S.o[o.i] = [k || "", o.s, 0, 1]; return;
      }
      if (o.i[0] === "f" && k && k in inv) { S.o[o.i] = [k, o.s, 0, 0]; return; } // un fichier ne change jamais
      var r = await appel("GET", "/objet/" + o.i); if (r.status === 404) return;
      var seq = +r.headers.get("x-seq") || o.s, x = await dechiffrer(o.i, await r.arrayBuffer()); k = x.tete.k;
      if (k[0] === "f") {
        if (!(k in inv)) await op(["fichiers"], "readwrite", function (t) { t.objectStore("fichiers").put(new Blob([x.corps], { type: x.tete.type || "application/octet-stream" }), k.slice(2)); });
        inv[k] = 0; S.o[o.i] = [k, seq, 0, 0]; etat.reste = L.length - (++fait); dire(); return;
      }
      var doc = k.slice(2), la = { d: JSON.parse(dec.decode(x.corps)), maj: x.tete.maj }, b = await lire("docs", "synchro-base/" + doc);
      for (var essai = 0; essai < 5; essai++) {
        var ici = await lire("docs", doc), v = la, propre = true;
        if (ici && sale(k, ici.maj, e) && !MaFusion.egal(ici.d, la.d)) {
          var laRecente = (la.maj || 0) >= (ici.maj || 0), m = !b && ici.d && la.d ? MaFusion.reunir(doc, ici, la) : null;
          if (!m) m = MaFusion.trois(b ? b.d : undefined, ici.d, la.d, laRecente);
          propre = MaFusion.egal(m, la.d); v = propre ? la : { d: m, maj: Date.now() };
        }
        // j'écris seulement si la page n'a rien changé entre-temps
        var ok = await op(["docs"], "readwrite", function (t, r) {
          var s = t.objectStore("docs"), q = s.get(doc); r.v = false;
          q.onsuccess = function () {
            if ((q.result && q.result.maj) !== (ici && ici.maj)) return;
            s.put(v, doc); if (x.corps.length < MAX_BASE) s.put({ d: la.d }, "synchro-base/" + doc); else s.delete("synchro-base/" + doc); r.v = true;
          };
        });
        if (!ok) { if (essai === 4) rate = true; continue; }
        if (!ici || !MaFusion.egal(ici.d, v.d)) changes.push(doc);
        if (doc === "meta/classes" && ici) await suivreClasses(ici.d, v.d);
        inv[k] = v.maj; S.o[o.i] = [k, seq, propre ? v.maj : -1, 0]; break;
      }
      etat.reste = L.length - (++fait); dire();
    };
    await chacun(L.filter(function (o) { return o.i[0] === "f"; }), 4, un); // les images d'abord : une leçon n'arrive jamais sans ses pages
    await chacun(L.filter(function (o) { return o.i[0] === "d"; }), 4, un);
    if (!rate) S.seq = C.seq; // sinon je recommence au prochain passage
  }
  /* La même classe peut avoir un autre identifiant sur chaque appareil (créée à la main des deux côtés).
     Quand un seul identifiant reste, la progression, les annotations et les profils de cet appareil le suivent. */
  async function suivreClasses(avant, apres) {
    var A = (avant && avant.list) || [], B = (apres && apres.list) || [], paires = [];
    A.forEach(function (a) { var b = B.filter(function (x) { return x.nom === a.nom; })[0]; if (b && b.id !== a.id && !B.some(function (x) { return x.id === a.id; })) paires.push([a.id, b.id]); });
    for (var i = 0; i < paires.length; i++) await op(["docs"], "readwrite", function (t) {
      var s = t.objectStore("docs"), de = paires[i][0], vers = paires[i][1], c = s.openCursor();
      c.onsuccess = function () {
        var x = c.result; if (!x) return; var k = String(x.key), n = null, v = x.value;
        if (k === "prog/" + de) n = "prog/" + vers; else if (k === "profils/" + de) n = "profils/" + vers;
        else if (k.indexOf("traits/" + de + "__") === 0) n = "traits/" + vers + k.slice(("traits/" + de).length);
        else if (k === "saves/" + de || k === "saves/" + de + "__auto") n = "saves/" + vers + k.slice(("saves/" + de).length);
        if (n) { var g = s.get(n); g.onsuccess = function () { if (g.result === undefined) { s.put({ d: v.d, maj: Date.now() }, n); s.delete(k); } }; }
        x.continue();
      };
    });
  }

  async function envoyer(S) {
    var inv = await inventaire(), vus = {}, L = [], conflit = false, id;
    for (var k in inv) { id = await idDe(k); vus[id] = 1; if (sale(k, inv[k], S.o[id])) L.push([id, k]); }
    var partis = Object.keys(S.o).filter(function (i) { return !S.o[i][3] && !vus[i]; }), docs = partis.filter(function (i) { return i[0] === "d"; }), total = Object.keys(S.o).filter(function (i) { return i[0] === "d" && !S.o[i][3]; }).length;
    // Beaucoup de documents disparus d'un coup : ce n'est sans doute pas moi. Je n'efface rien ailleurs, je les reprends du serveur.
    if (docs.length > 10 && docs.length > total * .3) { partis.forEach(function (i) { delete S.o[i]; }); S.seq = 0; await mettre("synchro/etat", { d: S }); return true; }
    etat.reste = L.length; dire(); var n = 0;
    var un = async function (x) {
      var id = x[0], k = x[1], e = S.o[id], base = e ? e[1] : 0, r;
      if (k[0] === "f") {
        var f = await lire("fichiers", k.slice(2)); if (!(f instanceof Blob)) return;
        if (f.size > MAX_ENVOI - 4096) { etat.gros = (etat.gros || 0) + 1; return; }
        r = await appel("PUT", "/objet/" + id + "?base=" + base, await chiffrer(id, { k: k, type: f.type }, await f.arrayBuffer()));
        if (r.status === 409) { conflit = true; return; } // déjà là : je le noterai en recevant
        S.o[id] = [k, (await r.json()).seq, 0, 0];
      } else {
        var doc = k.slice(2), v = await lire("docs", doc); if (!v) return;
        var b = e && !e[3] ? await lire("docs", "synchro-base/" + doc) : null;
        if (b && MaFusion.egal(b.d, v.d)) { S.o[id] = [k, base, v.maj || 0, 0]; } // réécrit à l'identique : rien à envoyer
        else {
          var corps = enc.encode(JSON.stringify(v.d)); if (corps.length > MAX_ENVOI - 4096) { etat.gros = (etat.gros || 0) + 1; return; }
          r = await appel("PUT", "/objet/" + id + "?base=" + base, await chiffrer(id, { k: k, maj: v.maj || 0 }, corps));
          if (r.status === 409) { conflit = true; return; }
          await mettre("synchro-base/" + doc, corps.length < MAX_BASE ? { d: v.d } : undefined);
          S.o[id] = [k, (await r.json()).seq, v.maj || 0, 0];
        }
      }
      etat.reste = L.length - (++n); dire(); if (n % 20 === 0) await mettre("synchro/etat", { d: S });
    };
    etat.gros = 0;
    await chacun(L.filter(function (x) { return x[0][0] === "f"; }), 4, un);
    await chacun(L.filter(function (x) { return x[0][0] === "d"; }), 4, un);
    await chacun(partis, 4, async function (i) {
      var r = await appel("DELETE", "/objet/" + i + "?base=" + S.o[i][1]); if (r.status === 409) { conflit = true; return; }
      var k = S.o[i][0]; if (k[0] === "d") await mettre("synchro-base/" + k.slice(2), undefined);
      S.o[i] = [k, (await r.json()).seq, 0, 1];
    });
    return conflit;
  }

  async function passage() {
    var c = await lire("docs", "synchro/cle"); if (!c || !c.d || !c.d.code) { K = null; etat.mode = "libre"; dire(); return; }
    if (!K || K.code !== c.d.code) { K = await cles(c.d.code); K.code = c.d.code; }
    var changes = [];
    try {
      for (var tour = 0; tour < 4; tour++) {
        var s = await lire("docs", "synchro/etat"), S = s && s.d ? s.d : { seq: 0, o: {} };
        etat.mode = "relie"; etat.travail = true; etat.erreur = ""; dire();
        var C = await (await appel("GET", "/changements?depuis=" + S.seq)).json(), recu = false;
        if (C.seq < S.seq) S = { seq: 0, o: {} }; // serveur vidé puis rouvert
        var neuf = C.objets.some(function (o) { var e = S.o[o.i]; return !e || e[1] < o.s; });
        if (!neuf) { S.seq = C.seq; recu = true; } else if (!occupe()) { await recevoir(S, C, await inventaire(), changes); recu = true; }
        etat.attente = !recu; await mettre("synchro/etat", { d: S });
        var conflit = await envoyer(S); await mettre("synchro/etat", { d: S });
        if (!conflit || !recu) break;
        S.seq = 0; await mettre("synchro/etat", { d: S }); // quelqu'un a écrit entre-temps : je relis la liste complète
      }
      S.t = Date.now(); await mettre("synchro/etat", { d: S }); etat.t = S.t; etat.erreur = "";
    } catch (e) {
      etat.erreur = e.code || "serveur"; if (window.MesDonnees && MesDonnees.estPlein(e)) etat.erreur = "plein";
      if (!e.code && window.console) console.warn("synchro", e);
    }
    etat.travail = false; etat.reste = 0; dire();
    if (changes.length) window.dispatchEvent(new CustomEvent("mesdonnees-synchro", { detail: { cles: changes } }));
  }
  function maintenant() {
    if (encours) { encore = true; return encours; }
    encours = (async function () {
      var f = passage; // un seul onglet à la fois
      if (navigator.locks) await navigator.locks.request("mes-outils-synchro", f); else await f();
    })().catch(function () {}).then(function () { encours = false; if (encore) { encore = false; bientot(2000); } });
    return encours;
  }
  function bientot(ms) { if (etat.mode !== "relie") return; clearTimeout(minut); minut = setTimeout(maintenant, ms); }

  /* ---------- relier, délier, effacer ---------- */
  async function relier(code, creer) {
    if (!valide(code)) { var e = new Error("format"); e.code = "format"; throw e; }
    var n = normaliser(code).match(/.{4}/g).join("-"), k = await cles(n);
    await appel("POST", "/ouvrir" + (creer ? "?creer=1" : ""), null, k.jeton);
    await op(["docs"], "readwrite", function (t) { var s = t.objectStore("docs"); s.put({ d: { code: n } }, "synchro/cle"); s.delete("synchro/etat"); s.delete(IDBKeyRange.bound("synchro-base/", "synchro-base/￿")); });
    K = null; etat.mode = "relie"; dernierGeste = 0; await maintenant();
  }
  async function delier() {
    await (encours || Promise.resolve());
    await op(["docs"], "readwrite", function (t) { var s = t.objectStore("docs"); s.delete("synchro/cle"); s.delete("synchro/etat"); s.delete(IDBKeyRange.bound("synchro-base/", "synchro-base/￿")); });
    K = null; etat.mode = "libre"; etat.t = 0; etat.erreur = ""; dire();
  }
  async function effacer() { if (!K) await passage(); await appel("POST", "/effacer"); await delier(); }
  async function code() { var c = await lire("docs", "synchro/cle"); return c && c.d ? c.d.code : ""; }

  /* ---------- quand ---------- */
  function dire() { window.dispatchEvent(new CustomEvent("mesoutils-synchro-etat", { detail: etat })); }
  ["pointerdown", "keydown", "input", "wheel"].forEach(function (t) { addEventListener(t, function () { dernierGeste = Date.now(); }, { capture: true, passive: true }); });
  addEventListener("mesdonnees-ecrit", function () { bientot(4000); });
  addEventListener("online", function () { bientot(500); });
  document.addEventListener("visibilitychange", function () { if (etat.mode !== "relie") return; if (document.visibilityState === "visible") bientot(300); else { clearTimeout(minut); setTimeout(maintenant, 500); } });
  setInterval(function () { if (document.visibilityState === "visible" && etat.mode === "relie") bientot(0); }, 20000);
  addEventListener("DOMContentLoaded", function () { // après l'ouverture de la page, pour ne pas la ralentir
    setTimeout(async function () { try { var c = await lire("docs", "synchro/cle"), s = await lire("docs", "synchro/etat"); etat.mode = c && c.d ? "relie" : "libre"; etat.t = s && s.d && s.d.t || 0; dire(); if (etat.mode === "relie") maintenant(); } catch (e) {} }, 1500);
  });

  window.MaSynchro = { relier: relier, delier: delier, effacer: effacer, code: code, nouveauCode: nouveauCode, valide: valide, maintenant: maintenant, etat: function () { return etat; }, occupe: null };
})();
