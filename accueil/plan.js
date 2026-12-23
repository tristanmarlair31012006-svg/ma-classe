/* ==========================================================
   Plan de classe : autant de plans que je veux, pour chaque classe.
   Données (sur l'appareil, jamais dans le code) :
   - "plans/<id>"   : { classe: "1D", nom: "Îlots de novembre", items: [ { id, k, x, y, w, h, nom?, t? } ], t }
                      k = "s" (place d'un élève), "tbi", "prof", "appui" (table d'appui), "porte", "fen", "txt" ; coordonnées sur une scène de 1000 × 640
   - "profils/<id de classe>" : { "<élève>": { n: 1|2|3 (niveau), b: besoin d'être près du tableau, p: à surveiller, g: "F"|"G", x: [élèves à séparer] } }
   Les élèves viennent de "meta/classes" (la même liste que les présences et le tirage au sort de Leçons).
   ========================================================== */
(function () {
  var $ = function (s) { return root.querySelector(s); };
  var W = 1000, H = 640, G = 10, root = null;
  var CL = [], PLANS = [], PROFILS = {}, classe = null, cur = null, sel = null, main = null, hist = [], ABS = {}, vue = "plan", confirmer = null, tms = {}, renommer = false, APPEL = null, appel = false, POS = {};

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function snap(v) { return Math.round(v / G) * G; }
  function copie(o) { return JSON.parse(JSON.stringify(o)); }
  function classeObj() { return CL.filter(function (c) { return c.nom === classe; })[0]; }
  function eleves() { var c = classeObj(); return c && Array.isArray(c.eleves) ? c.eleves : []; }
  function plansDe() { return PLANS.filter(function (p) { return p.classe === classe; }).sort(function (a, b) { return (a.t || 0) - (b.t || 0); }); }
  function prof(n) { return PROFILS[n] || (PROFILS[n] = { n: 2, b: false, g: "", x: [] }); }
  function sieges() { return cur ? cur.items.filter(function (i) { return i.k === "s"; }) : []; }
  function places() { var r = {}; sieges().forEach(function (s) { if (s.nom) r[s.nom] = s; }); return r; }

  /* ---------- données ---------- */
  async function charger() {
    var c = await MesDonnees.doc("meta/classes").get(); CL = c.exists ? copie(c.data().list || []) : [];
    PLANS = (await MesDonnees.collection("plans").get()).map(function (d) { return Object.assign({}, copie(d.data() || {}), { id: d.id }); }).filter(function (p) { return Array.isArray(p.items); });
  }
  async function chargerProfils() {
    var c = classeObj(); PROFILS = {}; if (!c) return;
    var s = await MesDonnees.doc("profils/" + c.id).get(); PROFILS = s.exists ? copie(s.data() || {}) : {};
  }
  function sauverProfils() { var c = classeObj(); if (c) MesDonnees.doc("profils/" + c.id).set(PROFILS).catch(function () {}); }
  function sauver() {
    if (!cur) return; var p = cur; p.t = p.t || Date.now(); clearTimeout(tms[p.id]);
    tms[p.id] = setTimeout(function () { var o = copie(p); delete o.id; MesDonnees.doc("plans/" + p.id).set(o).catch(function () {}); }, 250);
  }
  function pushH() { if (!cur) return; hist.push(JSON.stringify(cur.items)); if (hist.length > 40) hist.shift(); }
  function annuler() { if (!cur || !hist.length) return; cur.items = JSON.parse(hist.pop()); sel = null; main = null; sauver(); rendre(); }

  /* ---------- dispositions toutes faites ---------- */
  function siege(x, y, nom) { return { id: uid("s"), k: "s", x: snap(x), y: snap(y), w: 110, h: 60, nom: nom || null }; }
  function positions(type, n) {
    var P = [], i;
    if (type === "u") {
      var cote = Math.max(1, Math.ceil(n * 0.3)), bas = Math.max(0, n - 2 * cote);
      for (i = 0; i < cote; i++) P.push([60, 150 + i * 80]);
      for (i = 0; i < bas; i++) P.push([bas === 1 ? 445 : 60 + 130 + i * ((780 - 130) / Math.max(1, bas - 1)), 150 + cote * 80]);
      for (i = 0; i < cote; i++) P.push([830, 150 + (cote - 1 - i) * 80]);
    } else if (type === "rangees") {
      var cols = Math.min(6, n), pas = 880 / cols;
      var lg = Math.max(1, Math.ceil(n / cols)), py = lg > 1 ? Math.min(110, 370 / (lg - 1)) : 0; for (i = 0; i < n; i++) P.push([50 + (i % cols) * pas, 140 + Math.floor(i / cols) * py]);
    } else { // îlots de 4
      var g = Math.ceil(n / 4), c = Math.min(3, g);
      var lgi = Math.ceil(g / c), pg = lgi > 1 ? Math.min(200, 300 / (lgi - 1)) : 0; for (i = 0; i < n; i++) { var gi = Math.floor(i / 4), j = i % 4; P.push([70 + (gi % c) * 300 + (j % 2) * 110, 130 + Math.floor(gi / c) * pg + Math.floor(j / 2) * 60]); }
    }
    return P.slice(0, n);
  }
  function disposer(type) {
    if (!cur) return; pushH();
    var ordre = sieges().slice().sort(function (a, b) { return (a.y - b.y) || (a.x - b.x); }).map(function (s) { return s.nom; }).filter(Boolean);
    var noms = ordre.concat(eleves().filter(function (n) { return ordre.indexOf(n) < 0; }));
    var n = Math.max(noms.length, sieges().length, 4);
    cur.items = cur.items.filter(function (i) { return i.k !== "s"; });
    positions(type, n).forEach(function (p, k) { cur.items.push(siege(p[0], p[1], noms[k])); });
    if (!cur.items.some(function (i) { return i.k === "tbi"; })) cur.items.push({ id: uid("d"), k: "tbi", x: 330, y: 20, w: 340, h: 40, t: "TBI" });
    sel = null; sauver(); rendre();
  }
  function decor() { return [{ id: uid("d"), k: "tbi", x: 330, y: 20, w: 340, h: 40, t: "TBI" }, { id: uid("d"), k: "prof", x: 800, y: 20, w: 150, h: 60, t: "Bureau" }, { id: uid("d"), k: "appui", x: 380, y: 570, w: 240, h: 50, t: "Table d'appui" }]; }
  function nouveauPlan(type) {
    var nb = plansDe().length + 1;
    cur = { id: uid("p"), classe: classe, nom: "Plan " + nb, items: decor(), t: Date.now() };
    PLANS.push(cur); hist = []; sel = null;
    var n = Math.max(eleves().length, 4); positions(type || "ilots", n).forEach(function (p, k) { cur.items.push(siege(p[0], p[1], eleves()[k])); });
    sauver(); rendre();
  }

  /* ---------- mélange intelligent : niveaux, besoins, séparations, garçons / filles ---------- */
  function melanger() {
    var S = sieges(); if (!S.length || !eleves().length) return; pushH();
    var cx = function (s) { return s.x + s.w / 2; }, cy = function (s) { return s.y + s.h / 2; };
    var gr = S.map(function (s) { return [s]; });
    for (var a = 0; a < gr.length; a++) for (var b = a + 1; b < gr.length; b++) {
      if (gr[a].some(function (s) { return gr[b].some(function (t) { return Math.abs(cx(s) - cx(t)) <= 130 && Math.abs(cy(s) - cy(t)) <= 80; }); })) { gr[a] = gr[a].concat(gr[b]); gr.splice(b, 1); b = a; }
    }
    var noms = eleves().slice(), alea = function (t) { return t.sort(function () { return Math.random() - .5; }); };
    var par = { 3: [], 2: [], 1: [] }; alea(noms).forEach(function (n) { par[prof(n).n || 2].push(n); });
    var liste = noms.filter(function (n) { return prof(n).p; }); // les « à surveiller » d'abord : un par groupe
    [3, 2, 1].forEach(function (k) { par[k] = par[k].filter(function (n) { return !prof(n).p; }); });
    [3, 2, 1].forEach(function (k) { var F = par[k].filter(function (n) { return prof(n).g === "F"; }), M = par[k].filter(function (n) { return prof(n).g !== "F"; }); while (F.length || M.length) { if (F.length) liste.push(F.shift()); if (M.length) liste.push(M.shift()); } });
    var G2 = gr.map(function () { return []; }), m = gr.length;
    liste.forEach(function (n, i) { var r = Math.floor(i / m), idx = r % 2 === 0 ? i % m : m - 1 - (i % m), t = 0; while (G2[idx].length >= gr[idx].length && t++ < m) idx = (idx + 1) % m; if (G2[idx].length < gr[idx].length) G2[idx].push(n); });
    var conflit = function (x, y) { return (prof(x).x || []).indexOf(y) >= 0 || (prof(y).x || []).indexOf(x) >= 0 || (prof(x).p && prof(y).p); };
    for (var pass = 0; pass < 30; pass++) {
      var ok = true;
      G2.forEach(function (g, gi) { g.forEach(function (x) { g.forEach(function (y) {
        if (x === y || !conflit(x, y)) return; ok = false;
        var gj = (gi + 1 + Math.floor(Math.random() * (m - 1 || 1))) % m; if (gj === gi) return;
        var z = G2[gj][Math.floor(Math.random() * G2[gj].length)]; if (!z || conflit(z, x) || G2[gi].some(function (q) { return q !== y && conflit(q, z); })) return;
        G2[gi][G2[gi].indexOf(y)] = z; G2[gj][G2[gj].indexOf(z)] = y;
      }); }); });
      if (ok) break;
    }
    S.forEach(function (s) { s.nom = null; });
    gr.forEach(function (g, gi) { g.slice().sort(function (p, q) { return (p.y - q.y) || (p.x - q.x); }).forEach(function (s, k) { s.nom = G2[gi][k] || null; }); });
    // élèves qui ont besoin d'être près du tableau : dans le tiers de places les plus proches
    var avant = cur.items.filter(function (i) { return i.k === "tbi"; })[0] || cur.items.filter(function (i) { return i.k === "prof"; })[0], fx = avant ? cx(avant) : 500, fy = avant ? cy(avant) : 0;
    var proches = S.slice().sort(function (p, q) { return Math.hypot(cx(p) - fx, cy(p) - fy) - Math.hypot(cx(q) - fx, cy(q) - fy); }).slice(0, Math.max(2, Math.ceil(S.length / 3)));
    S.forEach(function (s) {
      if (!s.nom || !(prof(s.nom).b || prof(s.nom).p) || proches.indexOf(s) >= 0) return;
      // un « à surveiller » va devant seulement si ce groupe n'en a pas déjà un (on ne les regroupe jamais)
      var gDe = function (x) { for (var q = 0; q < gr.length; q++) if (gr[q].indexOf(x) >= 0) return gr[q]; return []; };
      var autre = proches.filter(function (p) { return p.nom && !prof(p.nom).b && !prof(p.nom).p && (!prof(s.nom).p || !gDe(p).some(function (z) { return z !== p && z.nom && prof(z.nom).p; })) && !gDe(p).some(function (z) { return z !== p && z.nom && conflit(z.nom, s.nom); }); })[0]; if (!autre) return;
      var t = s.nom; s.nom = autre.nom; autre.nom = t;
    });
    sel = null; sauver(); rendre();
  }

  /* ---------- affichage ---------- */
  function ajusterEchelle() { var sc = $("#pl-scene"); if (sc) sc.style.setProperty("--u", sc.clientWidth / W + "px"); }
  function itemHtml(i) {
    var st = "left:" + (i.x / W * 100) + "%;top:" + (i.y / H * 100) + "%;width:" + (i.w / W * 100) + "%;height:" + (i.h / H * 100) + "%";
    var cls = "pl-it k-" + i.k + (sel === i.id ? " sel" : "") + (i.k === "s" && !i.nom ? " vide" : "") + (i.nom && ABS[i.nom] === "a" ? " abs" : "") + (i.nom && ABS[i.nom] === "r" ? " ret" : "") + (main && i.k === "s" ? " cible" : "") + (appel && i.k === "s" && i.nom ? " appel" : "") + (!appel && i.nom && prof(i.nom).p ? " surv" : "");
    var txt = i.k === "s" ? (i.nom ? esc(i.nom) + (ABS[i.nom] === "a" ? " ✗" : ABS[i.nom] === "r" ? " ◷" : "") : "") : esc(i.t || (i.k === "porte" ? "Porte" : i.k === "fen" ? "Fenêtre" : i.k === "appui" ? "Table d'appui" : ""));
    return '<div class="' + cls + '" data-id="' + i.id + '" style="' + st + '"><span>' + txt + "</span></div>";
  }
  /* Quand le plan change (mélange, disposition, élève déplacé, annuler), chacun glisse de son ancienne place à la nouvelle :
     je vois qui a bougé. Un élève est suivi par son nom, un meuble par son id. */
  function cleIt(el) { var i = cur && cur.items.filter(function (x) { return x.id === el.dataset.id; })[0]; return i && i.k === "s" ? (i.nom ? "n:" + i.nom : null) : "d:" + el.dataset.id; }
  function rendre() {
    if (!root) return;
    var sc0 = $("#pl-scene"), meme = sc0 && cur && sc0.dataset.plan === cur.id, avant = meme && sc0 ? POS : null, l0 = meme ? sc0.clientWidth : 0;
    dessiner();
    var sc = $("#pl-scene"); POS = {};
    if (!sc || !cur) return;
    sc.dataset.plan = cur.id;
    var k = sc.clientWidth / W, bouge = avant && l0 === sc.clientWidth && window.MesOutils && MesOutils.bouge();
    sc.querySelectorAll(".pl-it").forEach(function (el) {
      var c = cleIt(el), i = cur.items.filter(function (x) { return x.id === el.dataset.id; })[0]; if (!c) return;
      POS[c] = [i.x, i.y];
      if (!bouge) return;
      var a = avant[c];
      if (!a) { el.animate([{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "none" }], { duration: 180, easing: "ease-out" }); return; }
      var dx = (a[0] - i.x) * k, dy = (a[1] - i.y) * k;
      if (Math.abs(dx) + Math.abs(dy) > 2) el.animate([{ transform: "translate(" + dx + "px," + dy + "px)", zIndex: 3 }, { transform: "none", zIndex: 3 }], { duration: 480, easing: "cubic-bezier(.3,.75,.2,1)" });
    });
  }
  function dessiner() {
    var P = plansDe(), I = cur && cur.items.filter(function (i) { return i.id === sel; })[0], pl = places(), libres = eleves().filter(function (n) { return !pl[n]; });
    var h = '<div class="pl-bar"><button class="petit-bouton" data-pl="fermer">Fermer</button><b>Plan de classe</b>' + (APPEL && !appel && cur && vue === "plan" ? '<button class="petit-bouton on" data-pl="appel">Faire l\'appel</button>' : "") + '<span class="pl-chips">' +
      CL.map(function (c) { return '<button class="petit-bouton' + (c.nom === classe ? " on" : "") + '" data-plclasse="' + esc(c.nom) + '">' + esc(c.nom) + "</button>"; }).join("") + "</span></div>";
    if (!classe) { root.innerHTML = h + '<p class="note" style="padding:16px">Je choisis une classe.</p>'; return; }
    if (vue === "profils") { root.innerHTML = h + profilsHtml(); return; }
    if (APPEL && appel && cur) { // pendant l'appel : le plan en grand et rien d'autre
      var nb = function (k) { return Object.keys(ABS).filter(function (n) { return ABS[n] === k; }).length; }, na = nb("a"), nr = nb("r");
      h += '<div class="pl-bar pl-bar2 pl-appel"><p><b>' + na + "</b> absent" + (na > 1 ? "s" : "") + ", <b>" + nr + "</b> retard" + (nr > 1 ? "s" : "") + '. <span class="note">Je touche un élève : absent, puis en retard, puis présent à nouveau.</span></p>' +
        (P.length > 1 ? '<select data-plchoix aria-label="Plan">' + P.map(function (p) { return '<option value="' + p.id + '"' + (p.id === cur.id ? " selected" : "") + ">" + esc(p.nom) + "</option>"; }).join("") + "</select>" : "") +
        '<button class="petit-bouton" data-pl="appel">Modifier le plan</button></div>' +
        '<div class="pl-corps"><div class="pl-scene-wrap pl-seul"><div id="pl-scene">' + cur.items.map(itemHtml).join("") + "</div>" +
        (libres.length ? '<p class="note" style="margin-top:12px">Sans place sur ce plan : ' + libres.map(esc).join(", ") + ". Je les pointe dans Présences ou je leur donne une place avec « Modifier le plan ».</p>" : "") + "</div></div>";
      root.innerHTML = h; ajusterEchelle(); return;
    }
    h += '<div class="pl-bar pl-bar2">' + (P.length ? '<select data-plchoix aria-label="Plan">' + P.map(function (p) { return '<option value="' + p.id + '"' + (cur && p.id === cur.id ? " selected" : "") + ">" + esc(p.nom) + "</option>"; }).join("") + "</select>" : "") +
      (renommer && cur ? '<input id="pl-nom" value="' + esc(cur.nom) + '" aria-label="Nom du plan"><button class="petit-bouton plein" data-pl="nomok">OK</button>' : '<button class="petit-bouton" data-pl="nouveau">+ Nouveau plan</button>' +
        (cur ? '<button class="petit-bouton" data-pl="renommer">Renommer</button><button class="petit-bouton" data-pl="dupliquer">Dupliquer</button><button class="petit-bouton' + (confirmer === "sup" ? " danger" : "") + '" data-pl="supprimer">' + (confirmer === "sup" ? "Confirmer la suppression ?" : "Supprimer") + "</button>" : "")) + "</div>";
    if (!cur) { root.innerHTML = h + '<div class="pl-vide"><p class="note">Aucun plan pour ' + esc(classe) + ' pour l\'instant' + (eleves().length ? "" : " (et pas encore de liste d'élèves : elle se colle dans Présences)") + '.</p><div class="pl-actions"><button class="petit-bouton plein" data-pl="nouveau-ilots">Îlots</button><button class="petit-bouton plein" data-pl="nouveau-u">Fer à cheval</button><button class="petit-bouton plein" data-pl="nouveau-rangees">Rangées</button></div></div>'; return; }
    h += '<div class="pl-bar pl-bar2"><span class="note">Disposer :</span><button class="petit-bouton" data-pl="d-ilots">Îlots</button><button class="petit-bouton" data-pl="d-u">Fer à cheval</button><button class="petit-bouton" data-pl="d-rangees">Rangées</button>' +
      '<button class="petit-bouton plein" data-pl="melanger">Mélanger</button><button class="petit-bouton" data-pl="profils">Profils</button><button class="petit-bouton" data-pl="annuler"' + (hist.length ? "" : " disabled") + '>↶ Annuler</button><button class="petit-bouton" data-pl="png">Image</button></div>' +
      '<div class="pl-bar pl-bar2"><span class="note">Ajouter :</span><button class="petit-bouton" data-add="s">+ Place</button><button class="petit-bouton" data-add="ilot4">+ Îlot de 4</button><button class="petit-bouton" data-add="ilot6">+ Îlot de 6</button><button class="petit-bouton" data-add="rang">+ Rangée de 5</button><button class="petit-bouton" data-add="tbi">TBI</button><button class="petit-bouton" data-add="prof">Bureau</button><button class="petit-bouton" data-add="appui">Table d\'appui</button><button class="petit-bouton" data-add="porte">Porte</button><button class="petit-bouton" data-add="fen">Fenêtre</button><button class="petit-bouton" data-add="txt">Texte</button></div>';
    h += '<div class="pl-corps"><div class="pl-scene-wrap"><div id="pl-scene" class="' + (main ? "avec-main" : "") + '">' + cur.items.map(itemHtml).join("") + "</div></div>";
    h += '<div class="pl-cote"><h3>Sélection</h3>' + (I ? '<div class="pl-actions">' + (I.k === "s" && I.nom ? '<button class="petit-bouton" data-pl="prendre">Prendre l\'élève</button><button class="petit-bouton" data-pl="retirer">Retirer l\'élève</button>' : "") +
      '<button class="petit-bouton" data-pl="pivoter">Pivoter</button><button class="petit-bouton" data-pl="plus">Plus grand</button><button class="petit-bouton" data-pl="moins">Plus petit</button><button class="petit-bouton" data-pl="copier">Copier</button><button class="petit-bouton" data-pl="suppr">Enlever</button></div>' +
      (I.k !== "s" ? '<label class="note">Texte</label><input id="pl-txt" value="' + esc(I.t || "") + '">' : "") : '<p class="note">Je touche un élément pour le déplacer ou le modifier.</p>') +
      "<h3>Élèves sans place (" + libres.length + ")</h3>" + (main ? '<p class="note"><b>' + esc(main.nom) + "</b> en main : je touche une place.</p>" : '<p class="note">Je touche un élève, puis sa place.</p>') +
      '<div class="pl-pool">' + libres.map(function (n) { return '<button class="pl-chip' + (main && main.nom === n ? " on" : "") + '" data-chip="' + esc(n) + '">' + esc(n) + "</button>"; }).join("") + "</div></div></div>";
    root.innerHTML = h; ajusterEchelle();
  }
  function profilsHtml() {
    var E = eleves();
    return '<div class="pl-profils"><div class="pl-bar pl-bar2"><button class="petit-bouton plein" data-pl="retour">Retour au plan</button><span class="note">Ces repères servent au bouton « Mélanger ». Niveau 1 = plus fragile, 3 = plus à l\'aise.</span></div>' +
      (E.length ? E.map(function (n) {
        var p = prof(n);
        return '<div class="pl-ligne"><b>' + esc(n) + '</b><span class="seg">' + [1, 2, 3].map(function (k) { return '<button class="petit-bouton' + (p.n === k ? " on" : "") + '" data-pn="' + esc(n) + '|' + k + '">' + k + "</button>"; }).join("") + "</span>" +
          '<span class="seg">' + [["F", "Fille"], ["G", "Garçon"], ["", "—"]].map(function (g) { return '<button class="petit-bouton' + ((p.g || "") === g[0] ? " on" : "") + '" data-pg="' + esc(n) + '|' + g[0] + '">' + g[1] + "</button>"; }).join("") + "</span>" +
          '<button class="petit-bouton' + (p.b ? " on" : "") + '" data-pb="' + esc(n) + '">Près du tableau</button>' +
          '<button class="petit-bouton' + (p.p ? " on" : "") + '" data-pp="' + esc(n) + '">À surveiller</button>' +
          '<details><summary class="note">Pas à côté de (' + (p.x || []).length + ')</summary><div class="pl-pool">' + E.filter(function (o) { return o !== n; }).map(function (o) { return '<button class="pl-chip' + ((p.x || []).indexOf(o) >= 0 ? " on" : "") + '" data-px="' + esc(n) + '|' + esc(o) + '">' + esc(o) + "</button>"; }).join("") + "</div></details></div>";
      }).join("") : '<p class="note">Pas encore de liste d\'élèves pour cette classe.</p>') + "</div>";
  }

  /* ---------- gestes ---------- */
  function ajouter(t) {
    pushH(); var x = 400, y = 300, I = cur.items;
    if (t === "s") I.push(siege(x, y));
    else if (t === "ilot4" || t === "ilot6") { var n = t === "ilot4" ? 4 : 6; for (var k = 0; k < n; k++) I.push(siege(300 + (k % 2) * 110, 200 + Math.floor(k / 2) * 60)); }
    else if (t === "rang") for (var j = 0; j < 5; j++) I.push(siege(150 + j * 130, 400));
    else { var d = { tbi: [340, 40, "TBI"], prof: [150, 60, "Bureau"], appui: [240, 50, "Table d'appui"], porte: [20, 80, "Porte"], fen: [160, 30, "Fenêtre"], txt: [160, 40, "Texte"] }[t]; I.push({ id: uid("d"), k: t, x: 400, y: 280, w: d[0], h: d[1], t: d[2] }); }
    sel = null; sauver(); rendre();
  }
  function ressembler(i) { return Object.assign({}, copie(i), { id: uid(i.k === "s" ? "s" : "d"), x: Math.min(W - i.w, i.x + 30), y: Math.min(H - i.h, i.y + 30), nom: null }); }
  function poser(seat) {
    pushH(); var occ = seat.nom;
    if (main.from) { var f = cur.items.filter(function (i) { return i.id === main.from; })[0]; if (f) f.nom = occ; }
    seat.nom = main.nom; main = null; sel = seat.id; sauver(); rendre();
  }
  var drag = null;
  function brancher() {
    root.addEventListener("pointerdown", function (e) {
      var it = e.target.closest(".pl-it"); if (!it || !cur) return;
      var i = cur.items.filter(function (x) { return x.id === it.dataset.id; })[0]; if (!i) return;
      if (main && i.k === "s") { poser(i); e.preventDefault(); return; }
      if (appel && i.k !== "s") return; // pendant l'appel, rien ne se déplace par erreur
      if (appel && i.k === "s") { if (i.nom) { var ea = ABS[i.nom]; ABS[i.nom] = !ea ? "a" : ea === "a" ? "r" : null; if (!ABS[i.nom]) delete ABS[i.nom]; APPEL.maj(i.nom, ABS[i.nom] || "p"); rendre(); } e.preventDefault(); return; }
      sel = i.id; pushH();
      drag = { i: i, el: it, sx: e.clientX, sy: e.clientY, x0: i.x, y0: i.y, bouge: false, sc: $("#pl-scene").clientWidth / W };
      root.querySelectorAll(".pl-it.sel").forEach(function (n) { n.classList.remove("sel"); }); it.classList.add("sel");
      it.setPointerCapture && it.setPointerCapture(e.pointerId); e.preventDefault();
    });
    root.addEventListener("pointermove", function (e) {
      if (!drag) return; var dx = (e.clientX - drag.sx) / drag.sc, dy = (e.clientY - drag.sy) / drag.sc;
      if (!drag.bouge && Math.hypot(dx, dy) < 4) return; drag.bouge = true;
      drag.i.x = Math.max(0, Math.min(W - drag.i.w, snap(drag.x0 + dx))); drag.i.y = Math.max(0, Math.min(H - drag.i.h, snap(drag.y0 + dy)));
      drag.el.style.left = drag.i.x / W * 100 + "%"; drag.el.style.top = drag.i.y / H * 100 + "%";
    });
    function fin() { if (!drag) return; var b = drag.bouge; if (!b) hist.pop(); var di = drag && drag.i; drag = null; if (b) { sauver(); POS[di.k === "s" ? "n:" + di.nom : "d:" + di.id] = [di.x, di.y]; } rendre(); }
    root.addEventListener("pointerup", fin); root.addEventListener("pointercancel", fin);
    root.addEventListener("input", function (e) {
      if (e.target.id === "pl-txt") { var I = cur.items.filter(function (i) { return i.id === sel; })[0]; if (I) { I.t = e.target.value; var el = root.querySelector('.pl-it[data-id="' + I.id + '"] span'); if (el) el.textContent = I.t; sauver(); } }
    });
    root.addEventListener("change", function (e) {
      if (e.target.matches("[data-plchoix]")) { cur = PLANS.filter(function (p) { return p.id === e.target.value; })[0]; hist = []; sel = null; main = null; rendre(); }
    });
    root.addEventListener("click", function (e) {
      var t;
      if ((t = e.target.closest("[data-plclasse]"))) { choisirClasse(t.dataset.plclasse); return; }
      if ((t = e.target.closest("[data-chip]"))) { main = main && main.nom === t.dataset.chip ? null : { nom: t.dataset.chip, from: null }; rendre(); return; }
      if ((t = e.target.closest("[data-add]"))) { ajouter(t.dataset.add); return; }
      if ((t = e.target.closest("[data-pn]"))) { var a = t.dataset.pn.split("|"); prof(a[0]).n = +a[1]; sauverProfils(); rendre(); return; }
      if ((t = e.target.closest("[data-pg]"))) { var b = t.dataset.pg.split("|"); prof(b[0]).g = b[1]; sauverProfils(); rendre(); return; }
      if ((t = e.target.closest("[data-pp]"))) { var pp = prof(t.dataset.pp); pp.p = !pp.p; sauverProfils(); rendre(); return; }
      if ((t = e.target.closest("[data-pb]"))) { var p = prof(t.dataset.pb); p.b = !p.b; sauverProfils(); rendre(); return; }
      if ((t = e.target.closest("[data-px]"))) {
        var c = t.dataset.px.split("|"), p1 = prof(c[0]), p2 = prof(c[1]); p1.x = p1.x || []; p2.x = p2.x || [];
        if (p1.x.indexOf(c[1]) >= 0) { p1.x = p1.x.filter(function (z) { return z !== c[1]; }); p2.x = p2.x.filter(function (z) { return z !== c[0]; }); } else { p1.x.push(c[1]); p2.x.push(c[0]); }
        sauverProfils(); var d = t.closest("details"); rendre(); var d2 = root.querySelectorAll("details"); d2.forEach(function (x) { if (x.querySelector('[data-px^="' + c[0] + '|"]')) x.open = true; }); return;
      }
      t = e.target.closest("[data-pl]"); if (!t) { if (e.target.id === "pl-scene" && !main) { sel = null; rendre(); } return; }
      var k = t.dataset.pl, I = cur && cur.items.filter(function (i) { return i.id === sel; })[0];
      if (k === "fermer") { fermer(); return; }
      if (k === "retour") { vue = "plan"; rendre(); return; }
      if (k === "profils") { vue = "profils"; rendre(); return; }
      if (k === "appel") { appel = !appel; main = null; sel = null; rendre(); return; }
      if (k.indexOf("nouveau") === 0) { nouveauPlan(k.split("-")[1]); return; }
      if (k === "renommer") { renommer = true; rendre(); var n = $("#pl-nom"); n && n.focus(); return; }
      if (k === "nomok") { var v = $("#pl-nom").value.trim(); if (v) { cur.nom = v; sauver(); } renommer = false; rendre(); return; }
      if (k === "dupliquer") { var q = copie(cur); q.id = uid("p"); q.nom = cur.nom + " (copie)"; q.t = Date.now(); PLANS.push(q); cur = q; hist = []; sel = null; sauver(); rendre(); return; }
      if (k === "supprimer") { if (confirmer !== "sup") { confirmer = "sup"; rendre(); return; } confirmer = null; MesDonnees.doc("plans/" + cur.id).delete().catch(function () {}); PLANS = PLANS.filter(function (p) { return p !== cur; }); cur = plansDe()[0] || null; hist = []; sel = null; rendre(); return; }
      if (k.indexOf("d-") === 0) { disposer(k.slice(2)); return; }
      if (k === "melanger") { melanger(); return; }
      if (k === "annuler") { annuler(); return; }
      if (k === "png") { png(); return; }
      if (!I) return;
      if (k === "retirer") { pushH(); I.nom = null; sauver(); rendre(); return; }
      if (k === "prendre") { pushH(); main = { nom: I.nom, from: I.id }; I.nom = null; sel = null; sauver(); rendre(); return; }
      pushH();
      if (k === "pivoter") { var w = I.w; I.w = I.h; I.h = w; }
      if (k === "plus") { I.w = Math.round(I.w * 1.15); I.h = Math.round(I.h * 1.15); }
      if (k === "moins") { I.w = Math.max(30, Math.round(I.w * .87)); I.h = Math.max(24, Math.round(I.h * .87)); }
      if (k === "copier") { var z = ressembler(I); cur.items.push(z); sel = z.id; }
      if (k === "suppr") { cur.items = cur.items.filter(function (x) { return x !== I; }); sel = null; }
      I.x = Math.min(I.x, W - I.w); I.y = Math.min(I.y, H - I.h); sauver(); rendre();
    });
    addEventListener("resize", ajusterEchelle);
    addEventListener("keydown", function (e) { if (root && !root.hidden && e.key === "Escape") fermer(); });
  }
  function png() {
    var s = 2, c = document.createElement("canvas"); c.width = W * s; c.height = H * s; var g = c.getContext("2d");
    g.scale(s, s); g.fillStyle = "#fff"; g.fillRect(0, 0, W, H); g.textAlign = "center"; g.textBaseline = "middle";
    cur.items.forEach(function (i) {
      g.fillStyle = i.k === "s" ? (i.nom ? "#eef4f0" : "#f6f6f6") : i.k === "tbi" ? "#173a2f" : i.k === "prof" ? "#fdf1dc" : i.k === "appui" ? "#e6f3ea" : i.k === "txt" ? "#fff" : "#dfe7e2";
      g.strokeStyle = "#7a7388"; g.lineWidth = 1.5; g.fillRect(i.x, i.y, i.w, i.h); g.strokeRect(i.x, i.y, i.w, i.h);
      g.fillStyle = i.k === "tbi" ? "#fff" : "#222"; g.font = "600 " + (i.k === "s" ? 15 : 16) + "px sans-serif";
      var t = i.k === "s" ? i.nom || "" : i.t || ""; var m = t.split(" "), L = m.length > 1 && i.k === "s" ? [m[0], m.slice(1).join(" ")] : [t];
      L.forEach(function (l, n) { g.fillText(l, i.x + i.w / 2, i.y + i.h / 2 + (n - (L.length - 1) / 2) * 17, i.w - 8); });
    });
    c.toBlob(function (b) { var a = document.createElement("a"); a.href = URL.createObjectURL(b); a.download = "plan-" + classe + "-" + (cur.nom || "plan").replace(/[^\wÀ-ÿ -]/g, "") + ".png"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000); });
  }
  async function choisirClasse(nom) {
    classe = nom; vue = "plan"; sel = null; main = null; hist = []; renommer = false; confirmer = null;
    await chargerProfils(); cur = plansDe()[0] || null; rendre();
  }
  function fermer() { root.hidden = true; document.body.style.overflow = ""; }
  function style() {
    var s = document.createElement("style");
    s.textContent = "#plan{position:fixed;inset:0;z-index:50;background:var(--fond);overflow:auto;padding:0 0 40px}#plan[hidden]{display:none}" +
      ".pl-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:10px 16px;background:var(--rail);color:#fff}.pl-bar>b{font:600 24px/1.1 var(--police-titre);margin:0 6px}.pl-bar2{background:transparent;color:var(--encre);border:0;padding:6px 16px}.pl-bar select,.pl-bar input,#pl-txt{min-height:44px;border-radius:var(--r);border:1px solid var(--trait,#ccc);padding:0 10px;font:500 16px var(--police);background:var(--panneau);color:var(--encre)}.pl-chips{display:flex;flex-wrap:wrap;gap:8px;margin-left:auto}" +
      ".pl-bar:not(.pl-bar2) .petit-bouton{background:transparent;color:#fff;border-color:#ffffff55}.pl-bar:not(.pl-bar2) .petit-bouton.on{background:var(--craie);border-color:var(--craie);color:#15312a}#plan .petit-bouton.danger{background:#b42323;border-color:#b42323;color:#fff}#plan .petit-bouton[disabled]{opacity:.4}" +
      ".pl-corps{display:flex;flex-wrap:wrap;gap:14px;padding:6px 16px}.pl-scene-wrap{flex:1 1 560px;min-width:0}.pl-cote{flex:0 1 270px;min-width:220px}.pl-cote h3{margin:14px 0 6px;font-size:21px}.pl-actions{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px}.pl-pool{display:flex;flex-wrap:wrap;gap:6px}" +
      "#pl-scene{position:relative;width:100%;aspect-ratio:1000/640;background-color:var(--panneau);border:1px solid var(--trait);border-radius:var(--r);overflow:hidden;touch-action:none;background-image:linear-gradient(color-mix(in srgb,var(--trait) 45%,transparent) 1px,transparent 1px),linear-gradient(90deg,color-mix(in srgb,var(--trait) 45%,transparent) 1px,transparent 1px);background-size:5% 7.8125%}" +
      ".pl-it{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;text-align:center;border:1.5px solid color-mix(in srgb,var(--marque) 55%,var(--panneau));border-radius:calc(var(--u,.7px)*8);background:var(--teinte);color:var(--encre);font:600 calc(var(--u,.7px)*17)/1.08 var(--police-titre);cursor:grab;user-select:none;-webkit-user-select:none;overflow:hidden}.pl-it span{padding:0 3px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}" +
      ".pl-it.vide{background:transparent;border-style:dashed}.pl-it.k-tbi{background:var(--rail);color:#fff;border-color:var(--rail)}.pl-it.k-prof,.pl-it.k-appui{background:var(--panneau);border:2px solid var(--encre);color:var(--encre)}.pl-it.surv{box-shadow:inset 0 -5px 0 var(--craie)}.pl-it.appel{cursor:pointer}.pl-it.k-porte,.pl-it.k-fen{background:var(--fond);color:var(--gris)}.pl-it.k-txt{background:transparent;border:1px dashed var(--trait);color:var(--encre)}" +
      ".pl-it.sel{outline:3px solid var(--marque);outline-offset:1px;z-index:2}.pl-it.abs{background:var(--absent-clair);border-color:var(--absent);color:var(--absent);text-decoration:line-through}.pl-it.ret{background:var(--retard-clair);border-color:var(--retard);color:var(--retard)}.pl-it.cible{cursor:pointer;box-shadow:0 0 0 3px #f5c945}" +
      ".pl-chip{min-height:40px;padding:0 10px;border-radius:var(--r);border:1px solid var(--trait,#ccc);background:var(--panneau,#fff);font:600 14px var(--police);cursor:pointer}.pl-seul #pl-scene{touch-action:auto;max-width:calc((100dvh - 158px)*1.5625);margin:0 auto}@media(max-width:600px){.pl-seul{overflow-x:auto}.pl-seul #pl-scene{width:680px;max-width:none}}.pl-appel{justify-content:space-between;padding:12px 16px}.pl-appel p{margin:0;flex:1 1 320px;font-size:18px}.pl-chip.on{background:var(--marque);color:var(--sur-marque);border-color:var(--marque)}" +
      ".pl-vide{padding:20px 16px}.pl-profils{padding-bottom:20px}.pl-ligne{display:flex;flex-wrap:wrap;gap:8px 12px;align-items:center;padding:10px 16px;border-top:1px solid var(--trait,#ddd)}.pl-ligne b{min-width:150px}.pl-ligne .seg{display:inline-flex;gap:4px}.pl-ligne details{flex-basis:100%}";
    document.head.appendChild(s);
  }
  window.PlanClasse = {
    /* ouvre le plan de la classe donnée ; absents = { "élève": "a" | "r" } pour le cours d'aujourd'hui */
    ouvrir: async function (nom, absents, appelCours) {
      if (!root) { style(); root = document.createElement("div"); root.id = "plan"; document.body.appendChild(root); brancher(); }
      ABS = absents || {}; APPEL = appelCours || null; appel = false; root.hidden = false; document.body.style.overflow = "hidden"; root.innerHTML = '<p class="note" style="padding:16px">Je charge les plans…</p>';
      try { await charger(); } catch (e) { root.innerHTML = '<p class="note" style="padding:16px">Je n\'arrive pas à lire mes plans.</p>'; return; }
      await choisirClasse(nom && CL.some(function (c) { return c.nom === nom; }) ? nom : (CL[0] || {}).nom || null);
      if (APPEL && cur) { appel = true; rendre(); }
    },
    /* crée un premier plan en îlots (TBI, bureau, table d'appui) pour chaque classe qui n'en a pas, mélangé selon les profils */
    plansParDefaut: async function () {
      await charger(); var faits = [];
      for (var k = 0; k < CL.length; k++) {
        var c = CL[k]; if (!c.nom || !(c.eleves || []).length || PLANS.some(function (p) { return p.classe === c.nom; })) continue;
        classe = c.nom; await chargerProfils(); nouveauPlan("ilots"); hist = []; melanger(); cur.nom = "Îlots (rentrée)"; sauver(); faits.push(c.nom);
      }
      await new Promise(function (ok) { setTimeout(ok, 400); }); classe = null; cur = null; return faits;
    }
  };
})();
