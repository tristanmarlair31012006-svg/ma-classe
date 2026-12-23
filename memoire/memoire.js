/* ==========================================================
   Mémoire – un onglet par chose à faire (vue d'ensemble, à faire, journal de terrain, lectures, rédaction, dates, ressources)
   Données (sur l'appareil, comprises dans la sauvegarde et la synchro chiffrée) :
   - "memoire-plan/etat"      { fait, perso, parties, semaines, objectifs, notes, question, dates }
   - "memoire-plan/codes"     { list: [{ id, nom, code, parents, oral }] }  codes anonymes et autorisations
   - "memoire-journal/<id>"   { t, date, debut, classe, cours, observe, mots: [{ id, code, txt }], ressenti, piste, themes }
   - "memoire/<id>"           observations par élève (aussi envoyées depuis l'appli DASPA) { t, date, prenom, texte, analyse, source }
   - "memoire-lectures/<id>"  { t, auteur, annee, titre, ou, statut, idees, citation, page, lien }
   - "memoire-rdv/<id>"       { t, date, avec, questions, retours, suite }
   Pour tester un autre jour : /memoire/?jour=2027-01-08
   ========================================================== */
(function () {
  "use strict";
  var P = window.PlanMemoire, PHASES = P.PHASES;
  var ONGLETS = [["ensemble", "Vue d'ensemble"], ["faire", "À faire"], ["terrain", "Journal de terrain"], ["lectures", "Lectures"], ["redaction", "Rédaction"], ["dates", "Dates et rendez-vous"], ["ressources", "Ressources"]];
  var NOMS = {}; ONGLETS.forEach(function (o) { NOMS[o[0]] = o[1]; });
  var SL = ["À lire", "En cours", "Fiche faite"];
  var $ = function (s) { return document.querySelector(s); };

  var E = {}, D = { journal: [], observations: [], lectures: [], rdv: [] }, CODES = [], DASPA = [], CLASSES = [], H = null;
  var DOSSIER = { journal: "memoire-journal", observations: "memoire", lectures: "memoire-lectures", rdv: "memoire-rdv" };
  var tab = "ensemble", ouvert = null, phase = null, vueT = "cours", attente = {};

  /* ---------- Dates ---------- */
  var MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  var MOIS_LONG = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  function jour(iso) { var p = String(iso).split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function auj() { var q = new URLSearchParams(location.search).get("jour"); if (q && /^\d{4}-\d{2}-\d{2}$/.test(q)) return jour(q); var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function ecart(i) { return Math.round((jour(i) - auj()) / 864e5); }
  function court(i) { var d = jour(i); return d.getDate() + " " + MOIS[d.getMonth()]; }
  function long(i) { if (!i) return "Sans date"; var d = jour(i); return JOURS[d.getDay()] + " " + (d.getDate() === 1 ? "1er" : d.getDate()) + " " + MOIS_LONG[d.getMonth()]; }
  function maj1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function reste(n) { return n === 0 ? "aujourd'hui" : n === 1 ? "demain" : n > 0 ? "dans " + n + " jours" : "passé"; }
  function cleSemaine(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())), j = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - j);
    var an = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return t.getUTCFullYear() + "-S" + String(Math.ceil(((t - an) / 864e5 + 1) / 7)).padStart(2, "0");
  }
  function phaseActuelle() { var a = auj(); return PHASES.filter(function (p) { return a <= jour(p.fin); })[0] || PHASES[PHASES.length - 1]; }

  /* ---------- Données ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function copie(o) { return JSON.parse(JSON.stringify(o)); }
  function uid(p) { return p + Date.now().toString(36) + Math.random().toString(36).slice(2, 5); }
  function pl(n, m, f) { return n + " " + m + (n > 1 ? (f == null ? "s" : f) : ""); }
  async function charger() {
    var s = await MesDonnees.doc("memoire-plan/etat").get(); E = s.exists ? copie(s.data() || {}) : {};
    ["fait", "perso", "parties", "semaines", "objectifs", "notes"].forEach(function (k) { E[k] = E[k] || {}; }); E.dates = E.dates || [];
    for (var k in DOSSIER) D[k] = (await MesDonnees.collection(DOSSIER[k]).get()).map(function (d) { return Object.assign(copie(d.data() || {}), { id: d.id }); });
    var c = await MesDonnees.doc("memoire-plan/codes").get(); CODES = c.exists ? copie((c.data() || {}).list || []) : [];
    var cl = await MesDonnees.doc("meta/classes").get(), L = cl.exists ? (cl.data() || {}).list || [] : [];
    CLASSES = L.map(function (x) { return x.nom; }); if (CLASSES.indexOf("DASPA") < 0) CLASSES.push("DASPA");
    DASPA = ((L.filter(function (x) { return x.nom === "DASPA"; })[0] || {}).eleves || []).slice();
    H = await MesCours.lire();
  }
  // Écriture groupée : un document à la fois, une demi-seconde après la dernière frappe
  function ecrire(chemin, donnees) {
    var a = attente[chemin] || (attente[chemin] = {}); a.d = donnees; clearTimeout(a.t); a.t = setTimeout(function () { partir(chemin); }, 500); etat("Enregistrement…");
  }
  function partir(chemin) {
    var a = attente[chemin]; if (!a) return; clearTimeout(a.t); delete attente[chemin];
    MesDonnees.doc(chemin).set(a.d()).then(function () { if (!Object.keys(attente).length) etat("Enregistré."); })
      .catch(function (e) { etat(MesDonnees.estPlein(e) ? "Plus de place sur l'appareil." : "Je n'arrive pas à enregistrer."); });
  }
  function toutPartir() { Object.keys(attente).forEach(partir); }
  function sauverE() { ecrire("memoire-plan/etat", function () { return E; }); }
  function sauverCodes() { ecrire("memoire-plan/codes", function () { return { list: CODES }; }); }
  function sauverFiche(quoi, x) { ecrire(DOSSIER[quoi] + "/" + x.id, function () { var o = copie(x); delete o.id; return o; }); }
  function etat(t) { var el = $("#m-etat"); if (el) el.textContent = t; }
  function fiche(quoi, id) { return D[quoi].filter(function (x) { return x.id === id; })[0]; }

  /* ---------- Codes anonymes ---------- */
  function simple(s) { return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim(); }
  function eleveDe(nom) { // retrouve un élève par son nom de liste ou par son seul prénom
    var n = simple(nom); if (!n) return null;
    var L = CODES.filter(function (c) { return simple(c.nom) === n; }); if (L.length === 1) return L[0];
    L = CODES.filter(function (c) { return simple(c.nom).split(/\s+/)[0] === n.split(/\s+/)[0]; }); return L.length === 1 ? L[0] : null;
  }
  function anonymiser(texte) {
    var L = []; CODES.forEach(function (c) { var m = String(c.nom).replace(/…/g, "").trim(); L.push([m, c.code]); var p = m.split(/\s+/)[0]; if (p.length > 2) L.push([p, c.code]); });
    D.observations.forEach(function (o) { var p = (o.prenom || "").trim(); if (p.length > 2 && !eleveDe(p)) L.push([p, "élève sans code"]); });
    L.sort(function (a, b) { return b[0].length - a[0].length; });
    return L.reduce(function (t, x) { return t.replace(new RegExp("(^|[^\\p{L}])" + x[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![\\p{L}])", "giu"), function (m, av) { return av + x[1]; }); }, String(texte || ""));
  }

  /* ---------- Morceaux ---------- */
  function section(titre, dedans, bouton) { return '<section class="section"><div class="s-titre"><h2>' + titre + "</h2>" + (bouton || "") + "</div><div>" + dedans + "</div></section>"; }
  function zone(attr, lab, val, ph) { return '<label class="m-champ"><span>' + lab + "</span><textarea " + attr + ' rows="2" placeholder="' + esc(ph || "") + '">' + esc(val) + "</textarea></label>"; }
  function ligneC(attr, lab, val, type) { return '<label class="m-champ"><span>' + lab + "</span><input " + attr + ' type="' + (type || "text") + '" value="' + esc(val) + '"></label>'; }
  function tachesDe(p) {
    return p.taches.map(function (t) { return { id: t[0], texte: t[1], quand: t[2], o: t[3] }; })
      .concat((E.perso[p.id] || []).map(function (t) { return { id: t.id, texte: t.texte, quand: "ajoutée par moi", o: t.o || "", perso: p.id }; }));
  }
  function toutes() { return PHASES.reduce(function (l, p) { return l.concat(tachesDe(p)); }, []); }
  function tache(t, lien) {
    return '<div class="m-tache' + (E.fait[t.id] ? " fait" : "") + '"><label><input type="checkbox" data-t="' + esc(t.id) + '"' + (E.fait[t.id] ? " checked" : "") + "><span>" + esc(t.texte) + '<small>' + esc(maj1(t.quand)) + "</small></span></label>" +
      (lien && t.o ? '<a class="m-vers" href="#' + t.o + '">' + NOMS[t.o] + "</a>" : "") + (t.perso ? '<button class="petit-bouton" data-suppr-t="' + t.perso + "|" + t.id + '">Retirer</button>' : "") + "</div>";
  }
  function ajoutTache(o, ph) { return '<form class="m-ajout" data-ajout="' + o + "|" + ph + '"><input type="text" placeholder="Ajouter une chose à faire" aria-label="Nouvelle chose à faire"><button class="petit-bouton">Ajouter</button></form>'; }
  /* En haut de chaque onglet : mon objectif, puis les prochaines choses à faire ici (les mêmes que dans « À faire ») */
  function cap(o) {
    var L = toutes().filter(function (t) { return t.o === o; }), R = L.filter(function (t) { return !E.fait[t.id]; }), f = L.length - R.length;
    return '<div class="m-cap"><div><h2>Mon objectif</h2><textarea class="m-obj" rows="2" data-e="objectifs.' + o + '" aria-label="Mon objectif">' + esc(E.objectifs[o] != null ? E.objectifs[o] : P.OBJECTIFS[o]) + '</textarea></div><div><h2>À faire ici</h2>' +
      (R.length ? R.slice(0, 2).map(function (t) { return tache(t); }).join("") : "<p>Tout est fait pour cet onglet.</p>") +
      '<p class="note m-reste">' + pl(f, "faite") + " sur " + L.length + "." + (R.length > 2 ? ' <a href="#faire">Voir ' + (R.length === 3 ? 'la' : 'les ' + (R.length - 2)) + (R.length === 3 ? " suivante</a>" : " suivantes</a>") : "") + "</p>" + ajoutTache(o, phaseActuelle().id) + "</div></div>";
  }
  function depliee(quoi, x, titre, sous, dedans) {
    var on = ouvert === x.id;
    return '<article class="m-fiche' + (on ? " on" : "") + '"><button class="m-tete" data-ouvrir="' + x.id + '" aria-expanded="' + on + '"><b>' + titre + "</b><span>" + sous + "</span></button>" +
      (on ? '<div class="m-dedans">' + dedans + '<div class="m-bas"><button class="bouton" data-ouvrir="' + x.id + '">Fermer</button><button class="petit-bouton" data-suppr="' + quoi + "|" + x.id + '">Supprimer</button></div></div>' : "") + "</article>";
  }

  /* ---------- Cours au DASPA (mon horaire) ---------- */
  function coursDaspa(d) { return H ? MesCours.coursLe(H, d).filter(function (c) { return c.classe === "DASPA" && MesCours.caseDe(H, d, c).t !== "X"; }) : []; }
  function note(d, c) { return D.journal.some(function (j) { return j.date === iso(d) && j.debut === c.debut && (j.classe || "DASPA") === c.classe; }); }
  function aNoter() { // les cours des 14 derniers jours sans page de journal
    var R = [], maintenant = new Date(), vrai = iso(maintenant) === iso(auj()), m = maintenant.getHours() * 60 + maintenant.getMinutes();
    for (var i = 0; i < 14; i++) { var d = auj(); d.setDate(d.getDate() - i); coursDaspa(d).reverse().forEach(function (c) { if (i === 0 && vrai && MesCours.min(c.debut) > m) return; if (!note(d, c)) R.push({ d: new Date(d), c: c }); }); }
    return R;
  }
  function semaineTerrain() { var l = auj(), n = 0, f = 0; l.setDate(l.getDate() - ((l.getDay() + 6) % 7)); for (var i = 0; i < 5; i++) { var d = new Date(l); d.setDate(d.getDate() + i); coursDaspa(d).forEach(function (c) { n++; if (note(d, c)) f++; }); } return { n: n, f: f }; }
  function statutDe(p) { return E.parties[p[0]] != null ? E.parties[p[0]] : p[2]; }
  function dates() { return P.ECHEANCES.map(function (e) { return { d: e[0], t: e[1] }; }).concat(E.dates.map(function (x) { return { d: x.date, t: x.texte, id: x.id }; })).sort(function (a, b) { return a.d < b.d ? -1 : 1; }); }
  function resume(o) {
    if (o === "faire") { var L = toutes(); return pl(L.filter(function (t) { return E.fait[t.id]; }).length, "faite") + " sur " + L.length; }
    if (o === "terrain") { var n = aNoter().length; return n ? pl(n, "cours", "") + " à noter" : D.journal.length ? pl(D.journal.length, "page") + " de journal" : "Rien à noter avant le premier cours"; }
    if (o === "lectures") return pl(D.lectures.filter(function (x) { return x.statut === 2; }).length, "fiche") + " sur 10 à 12";
    if (o === "redaction") return pl(P.PARTIES.filter(function (p) { return statutDe(p) > 0; }).length, "partie") + " en route sur " + P.PARTIES.length;
    if (o === "dates") { var x = dates().filter(function (e) { return ecart(e.d) >= 0; })[0]; return x ? "Prochaine date " + reste(ecart(x.d)) : "Plus de date prévue"; }
    return "Liens et commandes de rédaction";
  }
  var ROLE = { faire: "Mon planning, phase par phase", terrain: "Mes notes après chaque cours, les paroles d'élèves, les autorisations", lectures: "Mes sources et mes fiches de lecture", redaction: "L'avancement de chaque partie", dates: "Les remises et mes échanges avec M. Taillard", ressources: "Planning détaillé, accords, guide APA" };

  /* ---------- Les onglets ---------- */
  var V = {};
  V.ensemble = function () {
    var p = phaseActuelle(), x = dates().filter(function (e) { return ecart(e.d) >= 0; })[0], R = toutes().filter(function (t) { return !E.fait[t.id]; }), s = E.semaines[cleSemaine(auj())] || {}, w = semaineTerrain();
    var coche = function (k, a, b) { return '<div class="m-tache' + (s[k] ? " fait" : "") + '"><label><input type="checkbox" data-s="' + k + '"' + (s[k] ? " checked" : "") + "><span>" + a + "<small>" + b + "</small></span></label></div>"; };
    return section("Maintenant", '<div class="m-now"><div><p class="m-grand">' + esc(p.nom) + '</p><p class="note">Du ' + court(p.debut) + " au " + court(p.fin) + "</p><p>" + esc(p.objectif) + "</p></div>" +
        (x ? '<div><p class="m-grand">' + esc(maj1(reste(ecart(x.d)))) + '</p><p class="note">Le ' + long(x.d) + "</p><p>" + esc(x.t) + "</p></div>" : "") + "</div>") +
      section("À faire d'abord", R.slice(0, 4).map(function (t) { return tache(t, true); }).join("") || "<p>Tout est fait.</p>", '<a class="petit-bouton" href="#faire">Tout voir</a>') +
      section("Mes outils", '<div class="m-outils">' + ONGLETS.slice(1).map(function (o) { return '<a href="#' + o[0] + '"><b>' + o[1] + "</b><span>" + ROLE[o[0]] + "</span><em>" + esc(resume(o[0])) + "</em></a>"; }).join("") + "</div>") +
      section("Cette semaine", '<p class="m-ligne-txt">' + (w.n ? "<b>" + w.f + " cours sur " + w.n + "</b> au DASPA notés dans mon journal." : "Pas de cours au DASPA cette semaine.") + "</p>" +
        coche("seance", "Séance mémoire d'une heure", "Fiches de lecture ou une dictée") + coche("ia", "Journal d'usage de l'IA à jour", "Une ligne par usage") + coche("mail", "Mail d'avancement à M. Taillard", "Toutes les 3 semaines") + '<p class="note m-reste">Remis à zéro chaque lundi.</p>') +
      section("Ma question", '<textarea class="m-obj" rows="3" data-e="question" aria-label="Ma question de recherche">' + esc(E.question != null ? E.question : P.QUESTION) + "</textarea>");
  };

  V.faire = function () {
    var a = phaseActuelle(), p = PHASES.filter(function (x) { return x.id === phase; })[0] || a, L = tachesDe(p), i = PHASES.indexOf(p);
    var d0 = jour("2026-12-01"), tot = jour("2027-06-30") - d0, pos = function (k) { return Math.max(0, Math.min(100, (jour(k) - d0) / tot * 100)); }, x = (auj() - d0) / tot * 100, mois = "";
    for (var m = 0; m < 7; m++) { var d = new Date(2026, 11 + m, 1); mois += '<span style="left:' + pos(iso(d)) + '%">' + MOIS[d.getMonth()] + "</span>"; }
    var fr = PHASES.map(function (h) {
      var l = tachesDe(h), f = l.filter(function (t) { return E.fait[t.id]; }).length;
      return '<button class="m-ligne" data-phase="' + h.id + '" aria-pressed="' + (h === p) + '"><span class="nom"><b>' + esc(h.nom) + "</b><small>" + f + " sur " + l.length + (h === a ? ", en cours" : "") + '</small></span><span class="piste"><i class="m-barre" style="left:' + pos(h.debut) + "%;width:" + Math.max(2, pos(h.fin) - pos(h.debut)) + '%"><i style="width:' + (l.length ? f / l.length * 100 : 0) + '%"></i></i>' + (x >= 0 && x <= 100 ? '<i class="m-auj" style="left:' + x + '%"></i>' : "") + "</span></button>";
    }).join("");
    return section("Les phases", '<div class="m-frise"><div class="m-mois" aria-hidden="true">' + mois + "</div>" + fr + '</div><p class="note m-reste">Je touche une phase pour voir ses tâches. Le trait jaune, c\'est aujourd\'hui. Congé de détente du ' + court(P.DETENTE.debut) + " au " + court(P.DETENTE.fin) + "</p>") +
      section(esc(p.nom), '<p class="note">Du ' + court(p.debut) + " au " + court(p.fin) + '</p><p class="m-obj-phase">' + esc(p.objectif) + "</p>" + L.map(function (t) { return tache(t, true); }).join("") + ajoutTache("", p.id) +
        '<div class="m-bas">' + (i > 0 ? '<button class="petit-bouton" data-phase="' + PHASES[i - 1].id + '">Phase d\'avant</button>' : "<span></span>") + (i < PHASES.length - 1 ? '<button class="petit-bouton" data-phase="' + PHASES[i + 1].id + '">Phase suivante</button>' : "") + "</div>");
  };

  V.terrain = function () {
    var seg = '<div class="m-seg" role="group" aria-label="Journal de terrain">' + [["cours", "Après un cours"], ["eleves", "Par élève"], ["codes", "Codes et autorisations"]].map(function (x) { return '<button data-vt="' + x[0] + '" aria-pressed="' + (vueT === x[0]) + '">' + x[1] + "</button>"; }).join("") + "</div>";
    var exp = '<button class="petit-bouton" data-export="1">Export anonyme</button>', corps;
    if (vueT === "eleves") corps = section("Par élève", '<p class="note">Une observation sur un élève. Celles que j\'envoie depuis l\'appli DASPA (bouton « Mémoire ») arrivent ici.</p><div class="m-actions"><button class="bouton" data-neuf="observations">Nouvelle observation</button></div>' +
      (D.observations.slice().sort(function (a, b) { return (b.t || 0) - (a.t || 0); }).map(function (o) {
        var k = 'data-c="observations|' + o.id + "|";
        return depliee("observations", o, esc(o.prenom || "Élève à préciser"), esc(long(o.date)) + (o.texte ? ". " + esc(o.texte.slice(0, 90)) : ""), '<div class="m-deux">' + ligneC(k + 'prenom" list="m-noms"', "Élève", o.prenom) + ligneC(k + 'date"', "Date", o.date, "date") + "</div>" + zone(k + 'texte"', "Ce que j'ai observé", o.texte) + zone(k + 'analyse"', "Ce que j'en tire pour le mémoire", o.analyse, "Lien avec ma question, piste, hypothèse…") + (o.source ? '<p class="note">' + esc(o.source) + "</p>" : ""));
      }).join("") || "<p>Aucune observation pour l'instant.</p>") + '<datalist id="m-noms">' + DASPA.map(function (n) { return '<option value="' + esc(n) + '">'; }).join("") + "</datalist>", exp);
    else if (vueT === "codes") {
      var neufs = DASPA.filter(function (n) { return !CODES.some(function (c) { return c.nom === n; }); }), ok = CODES.filter(function (c) { return c.parents; }).length;
      corps = section("Codes", '<p class="note">Dans mon mémoire, un élève n\'apparaît jamais sous son nom. Les codes sont donnés au hasard, pas dans l\'ordre de la liste. Cette page ne sort jamais dans l\'export.</p>' +
        (neufs.length ? '<div class="m-actions"><button class="bouton" data-codes="1">' + (CODES.length ? "Donner un code aux " + neufs.length + " nouveaux" : "Donner un code aux " + neufs.length + " élèves du DASPA") + "</button></div>" : !CODES.length ? '<p>Ma liste du DASPA est vide. Je la remplis dans <a href="/accueil/#presences">Présences</a>.</p>' : "") +
        (CODES.length ? '<p class="m-ligne-txt"><b>' + ok + " sur " + CODES.length + '</b> autorisations des parents reçues.</p><div class="m-table"><table><tr><th>Code</th><th>Élève</th><th>Parents</th><th>Accord oral</th></tr>' + CODES.slice().sort(function (a, b) { return a.code.localeCompare(b.code, "fr", { numeric: true }); }).map(function (c) {
          return "<tr><td><b>" + esc(c.code) + "</b></td><td>" + esc(c.nom) + '</td><td><label><input type="checkbox" data-accord="' + c.id + '|parents"' + (c.parents ? " checked" : "") + ' aria-label="Autorisation des parents, ' + esc(c.nom) + '"></label></td><td><label><input type="checkbox" data-accord="' + c.id + '|oral"' + (c.oral ? " checked" : "") + ' aria-label="Accord oral, ' + esc(c.nom) + '"></label></td></tr>';
        }).join("") + "</table></div>" : ""));
    } else {
      var A = aNoter();
      corps = section("Après un cours", (A.length ? '<p class="m-ligne-txt">' + pl(A.length, "cours", "") + ' au DASPA sans note. Dix minutes, le jour même.</p><div class="m-actions">' + A.slice(0, 6).map(function (x) { return '<button class="petit-bouton" data-cours="' + iso(x.d) + "|" + x.c.debut + '"><b>' + maj1(long(iso(x.d))) + "</b> " + x.c.debut + "</button>"; }).join("") + "</div>" : "") +
        '<div class="m-actions"><button class="bouton' + (A.length ? " alt" : "") + '" data-neuf="journal">' + (A.length ? "Autre note" : "Nouvelle note") + "</button></div>" +
        (D.journal.slice().sort(function (a, b) { return (b.date + (b.debut || "")).localeCompare(a.date + (a.debut || "")); }).map(function (j) {
          var k = 'data-c="journal|' + j.id + "|", M = j.mots || [];
          return depliee("journal", j, esc(maj1(long(j.date))), esc([j.classe && j.classe !== "DASPA" ? j.classe : "", j.debut, (j.cours || j.observe || "Page à remplir").slice(0, 90)].filter(Boolean).join(", ")),
            '<div class="m-trois">' + ligneC(k + 'date"', "Date", j.date, "date") + ligneC(k + 'debut"', "Heure", j.debut, "time") + '<label class="m-champ"><span>Classe</span><select ' + k + 'classe">' + CLASSES.map(function (c) { return "<option" + (c === (j.classe || "DASPA") ? " selected" : "") + ">" + esc(c) + "</option>"; }).join("") + "</select></label></div>" +
            zone(k + 'cours"', "Ce qu'on a fait", j.cours, "Activité, document, consigne…") + zone(k + 'observe"', "Ce que j'ai vu et entendu", j.observe, "Seulement les faits, sans interpréter") +
            '<div class="m-champ"><span>Les mots exacts des élèves</span>' + M.map(function (x, n) {
              return '<div class="m-mot"><select data-c="journal|' + j.id + "|mots." + n + '.code" aria-label="Élève"><option value="">Élève</option>' + CODES.slice().sort(function (a, b) { return a.nom.localeCompare(b.nom, "fr"); }).map(function (c) { return '<option value="' + esc(c.code) + '"' + (c.code === x.code ? " selected" : "") + ">" + esc(c.nom + " (" + c.code + ")") + "</option>"; }).join("") + '</select><textarea rows="1" data-c="journal|' + j.id + "|mots." + n + '.txt" aria-label="Ce qu\'il ou elle a dit">' + esc(x.txt) + '</textarea><button class="petit-bouton" data-mot-moins="' + j.id + "|" + x.id + '" aria-label="Retirer cette parole">Retirer</button></div>';
            }).join("") + '<button class="petit-bouton" data-mot="' + j.id + '">Ajouter une parole</button>' + (CODES.length ? "" : '<p class="note">Pour choisir un élève, je donne d\'abord les codes dans « Codes et autorisations ».</p>') + "</div>" +
            zone(k + 'ressenti"', "Ce que j'ai ressenti", j.ressenti, "Mes surprises, mes doutes, ma place dans la classe") + zone(k + 'piste"', "Ce que ça m'apprend pour ma question", j.piste, "Interprétation, hypothèse, à vérifier la prochaine fois") + ligneC(k + 'themes"', "Thèmes, pour l'analyse", j.themes));
        }).join("") || '<p>Mon journal est vide. ' + premier() + "</p>") + '<p class="note m-reste">Je peux dicter avec le micro du clavier.</p>', exp);
    }
    return cap("terrain") + seg + corps;
  };
  function premier() { for (var i = 0; i < 40; i++) { var d = auj(); d.setDate(d.getDate() + i); if (coursDaspa(d).length) return "Mon prochain cours au DASPA est le " + long(iso(d)) + "."; } return ""; }

  V.lectures = function () {
    var L = D.lectures, f = L.filter(function (x) { return x.statut === 2; }).length;
    return cap("lectures") + section("Mes sources", '<p class="m-ligne-txt"><b>' + pl(f, "fiche") + "</b> sur 10 à 12." + (L.length > f ? " " + pl(L.length - f, "source") + " en attente." : "") + '</p><div class="m-jauge"><i style="width:' + Math.min(100, f / 10 * 100) + '%"></i></div><div class="m-actions"><button class="bouton" data-neuf="lectures">Ajouter une source</button></div>' +
      [1, 0, 2].map(function (n) { var G = L.filter(function (x) { return (x.statut || 0) === n; }); return !G.length ? "" : '<h3 class="m-groupe">' + SL[n] + "</h3>" + G.sort(function (a, b) { return String(a.auteur).localeCompare(String(b.auteur), "fr"); }).map(function (x) {
        var k = 'data-c="lectures|' + x.id + "|";
        return depliee("lectures", x, esc(x.titre || "Source sans titre"), esc([x.auteur, x.annee].filter(Boolean).join(", ") || "Auteur à compléter"),
          '<div class="m-seg petit" role="group" aria-label="Où j\'en suis">' + SL.map(function (t, i) { return '<button data-sl="' + x.id + "|" + i + '" aria-pressed="' + ((x.statut || 0) === i) + '">' + t + "</button>"; }).join("") + "</div>" +
          ligneC(k + 'titre"', "Titre", x.titre) + '<div class="m-deux">' + ligneC(k + 'auteur"', "Auteur", x.auteur) + ligneC(k + 'annee" inputmode="numeric"', "Année", x.annee) + "</div>" + ligneC(k + 'ou"', "Où la trouver (revue, livre, lien)", x.ou) +
          zone(k + 'idees"', "Ce que dit le texte, avec mes mots", x.idees) + zone(k + 'citation"', "Citation exacte", x.citation) + ligneC(k + 'page"', "Page", x.page) + zone(k + 'lien"', "À quoi ça me sert pour ma question", x.lien));
      }).join(""); }).join("") + (L.length ? "" : "<p>Aucune source pour l'instant.</p>"));
  };

  V.redaction = function () {
    return cap("redaction") + section("Les parties", '<p class="note">Je touche une étape pour dire où en est la partie.</p>' + P.PARTIES.map(function (p) {
      var n = statutDe(p), t = E.notes[p[0]] != null ? E.notes[p[0]] : p[3] || "", on = ouvert === "p-" + p[0];
      return '<div class="m-partie"><div class="m-ptete"><b>' + esc(p[1]) + "</b><span>" + P.STATUTS[n] + '</span></div><div class="m-etapes" role="group" aria-label="' + esc(p[1]) + '">' + P.STATUTS.map(function (s, i) { return '<button data-partie="' + p[0] + "|" + i + '" aria-pressed="' + (i === n) + '" class="' + (i <= n && n > 0 ? "plein" : "") + '" title="' + s + '" aria-label="' + s + '"></button>'; }).join("") + "</div>" +
        (on ? zone('data-e="notes.' + p[0] + '"', "Mes notes pour cette partie", t, "Ce que je veux y mettre, ce qui manque…") : t ? '<p class="note">' + esc(t) + "</p>" : "") + '<button class="petit-bouton" data-notes="' + p[0] + '">' + (on ? "Fermer" : t ? "Modifier mes notes" : "Ajouter des notes") + "</button></div>";
    }).join("") + '<p class="note m-reste">Les étapes, dans l\'ordre : ' + P.STATUTS.join(", ").toLowerCase() + ".</p>");
  };

  V.dates = function () {
    return cap("dates") + section("Les dates", dates().map(function (e) {
        var n = ecart(e.d), flou = e.d === "2027-06-15" && !e.id;
        return '<div class="m-date' + (n < 0 ? " passe" : "") + '"><b>' + esc(flou ? "Juin 2027" : court(e.d) + " " + e.d.slice(0, 4)) + "</b><span>" + esc(e.t) + "</span><em>" + (flou ? "" : reste(n)) + "</em>" + (e.id ? '<button class="petit-bouton" data-suppr-d="' + e.id + '">Retirer</button>' : "") + "</div>";
      }).join("") + '<form class="m-ajout" data-date="1"><input type="date" aria-label="Date" required><input type="text" placeholder="Ajouter une date" aria-label="Ce qui est prévu" required><button class="petit-bouton">Ajouter</button></form>') +
      section("Mes rendez-vous", '<p class="note">Je prépare mes questions avant, je note les retours juste après.</p><div class="m-actions"><button class="bouton" data-neuf="rdv">Nouveau rendez-vous</button></div>' + (D.rdv.slice().sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); }).map(function (r) {
        var k = 'data-c="rdv|' + r.id + "|";
        return depliee("rdv", r, esc(maj1(long(r.date))), esc([r.avec, (r.retours || r.questions || "").slice(0, 90)].filter(Boolean).join(", ")), '<div class="m-deux">' + ligneC(k + 'date"', "Date", r.date, "date") + ligneC(k + 'avec"', "Avec", r.avec) + "</div>" + zone(k + 'questions"', "Mes questions", r.questions) + zone(k + 'retours"', "Ce qu'on m'a répondu", r.retours) + zone(k + 'suite"', "Ce que je fais ensuite", r.suite));
      }).join("") || "<p>Aucun rendez-vous noté.</p>"));
  };

  V.ressources = function () {
    return section("Mes liens", '<div class="m-outils">' + P.LIENS.map(function (l) { return '<a href="' + esc(l[0]) + '"' + (/^https?:/.test(l[0]) ? ' target="_blank" rel="noopener"' : "") + "><b>" + esc(l[1]) + "</b><span>" + esc(l[2]) + "</span></a>"; }).join("") + "</div>") +
      section("Commandes", '<p class="note">À taper dans Claude, projet « Mémoire », pour travailler mes dictées.</p>' + P.COMMANDES.map(function (c) { return '<div class="m-cmd"><code>' + esc(c[0]) + "</code><span>" + esc(c[1]) + "</span></div>"; }).join(""));
  };

  /* ---------- Affichage ---------- */
  function hauteurs() { document.querySelectorAll("#m-vue textarea").forEach(hauteur); }
  function hauteur(t) { t.style.height = "auto"; t.style.height = t.scrollHeight + 2 + "px"; }
  function haut() {
    var n = ecart(P.DEPOT), L = toutes(), f = L.filter(function (t) { return E.fait[t.id]; }).length;
    $("#m-sous").innerHTML = "Dépôt le <b>31 mai 2027</b>" + (n > 0 ? ", dans <b>" + n + " jours</b>" : "") + ". <b>" + f + "</b> " + (f > 1 ? "tâches faites" : "tâche faite") + " sur " + L.length + ".";
    $("#m-nav").innerHTML = ONGLETS.map(function (o) { return '<a href="#' + o[0] + '"' + (o[0] === tab ? ' aria-current="page"' : "") + ">" + o[1] + "</a>"; }).join("");
  }
  function rendre() { haut(); $("#m-vue").innerHTML = V[tab](); hauteurs(); }
  function aller(premiere) {
    var h = location.hash.slice(1), q = NOMS[h] ? h : "ensemble"; if (q !== tab) ouvert = null; tab = q; rendre();
    var a = $('#m-nav [aria-current]'), nav = $("#m-nav"); if (a) nav.scrollLeft = a.offsetLeft - nav.clientWidth / 2 + a.offsetWidth / 2;
    var y = $("#m-vue").offsetTop - nav.offsetHeight; if (!premiere && scrollY > y) scrollTo(0, y);
  }
  function montrer(id) { var a = document.querySelector('[data-ouvrir="' + id + '"]'); if (a) a.closest(".m-fiche").scrollIntoView({ block: "start", behavior: MesOutils.bouge() ? "smooth" : "auto" }); }
  var tt = null;
  function annonce(t, annuler) {
    var e = $("#m-toast"); e.innerHTML = "<span>" + esc(t) + "</span>" + (annuler ? "<button>Annuler</button>" : ""); e.hidden = false; clearTimeout(tt); tt = setTimeout(function () { e.hidden = true; }, 7000);
    if (annuler) e.querySelector("button").onclick = function () { e.hidden = true; annuler(); };
  }

  /* ---------- Export anonyme : des codes à la place des noms, et seulement les élèves autorisés ---------- */
  async function exporter() {
    toutPartir();
    var permis = function (c) { return !!c && !!c.parents; }, parCode = {}, saute = 0; CODES.forEach(function (c) { parCode[c.code] = c; });
    var bloc = function (t, x) { return x && x.trim() ? "<p><b>" + t + "</b><br>" + esc(anonymiser(x)).replace(/\n/g, "<br>") + "</p>" : ""; };
    var J = D.journal.slice().sort(function (a, b) { return (a.date + a.debut).localeCompare(b.date + b.debut); }).map(function (j) {
      var M = (j.mots || []).filter(function (m) { if (!String(m.txt || "").trim()) return false; if (permis(parCode[m.code])) return true; saute++; return false; });
      return "<h3>" + esc(maj1(long(j.date))) + (j.debut ? ", " + esc(j.debut) : "") + ", " + esc(j.classe || "DASPA") + "</h3>" + bloc("Ce qu'on a fait", j.cours) + bloc("Ce que j'ai vu et entendu", j.observe) + (M.length ? "<p><b>Les mots des élèves</b></p><ul>" + M.map(function (m) { return "<li>" + esc(m.code) + " : « " + esc(anonymiser(m.txt)) + " »</li>"; }).join("") + "</ul>" : "") + bloc("Ce que j'ai ressenti", j.ressenti) + bloc("Ce que ça m'apprend pour ma question", j.piste) + (j.themes ? "<p><i>Thèmes : " + esc(anonymiser(j.themes)) + "</i></p>" : "");
    }).join("");
    var O = D.observations.slice().sort(function (a, b) { return String(a.date).localeCompare(String(b.date)); }).filter(function (o) { if (permis(eleveDe(o.prenom))) return true; saute++; return false; }).map(function (o) { return "<tr><td>" + esc(o.date) + "</td><td>" + esc(eleveDe(o.prenom).code) + "</td><td>" + esc(anonymiser(o.texte)) + "</td><td>" + esc(anonymiser(o.analyse)) + "</td></tr>"; }).join("");
    var html = '<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><title>Journal de terrain anonyme</title><style>body{font:15px/1.5 Arial,sans-serif;max-width:820px;margin:30px auto;padding:0 20px;color:#222}h3{margin-top:28px;border-top:1px solid #999;padding-top:12px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #bbb;padding:6px;vertical-align:top;text-align:left}</style></head><body><h1>Journal de terrain</h1><p>Les noms sont remplacés par des codes.' + (saute ? " " + pl(saute, "élément") + " non repris, faute d'autorisation des parents ou de code." : "") + "</p>" + (J || "<p>Journal vide.</p>") + (O ? "<h2>Observations par élève</h2><table><tr><th>Date</th><th>Élève</th><th>Observation</th><th>Pour le mémoire</th></tr>" + O + "</table>" : "") + "</body></html>";
    var f = new File([html], "journal-de-terrain-anonyme.html", { type: "text/html" });
    annonce(saute ? pl(saute, "élément") + " non repris : pas d'autorisation des parents, ou pas de code." : "Export prêt. Je relis avant de le partager.");
    try { if ("ontouchend" in document && navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e && e.name === "AbortError") return; }
    var a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }

  /* ---------- Gestes ---------- */
  function creer(quoi, x) { x = Object.assign({ id: uid(quoi[0]), t: Date.now(), date: iso(auj()) }, x); if (quoi === "lectures") delete x.date; D[quoi].push(x); sauverFiche(quoi, x); ouvert = x.id; rendre(); montrer(x.id); return x; }
  function clic(e) {
    var b = e.target.closest("button"); if (!b) return; var d = b.dataset, x, k;
    if (d.phase) { phase = d.phase; rendre(); return; }
    if (d.vt) { vueT = d.vt; ouvert = null; rendre(); return; }
    if (d.ouvrir) { ouvert = ouvert === d.ouvrir ? null : d.ouvrir; toutPartir(); rendre(); if (ouvert) montrer(ouvert); return; }
    if (d.notes) { ouvert = ouvert === "p-" + d.notes ? null : "p-" + d.notes; rendre(); return; }
    if (d.cours) { k = d.cours.split("|"); var j = jour(k[0]), c = coursDaspa(j).filter(function (z) { return z.debut === k[1]; })[0]; creer("journal", { date: k[0], debut: k[1], classe: "DASPA", cours: c ? MesCours.caseDe(H, j, c).n || "" : "", mots: [] }); return; }
    if (d.neuf) { creer(d.neuf, { journal: { classe: "DASPA", mots: [] }, observations: { prenom: "", texte: "", analyse: "", source: "" }, lectures: { statut: 0, titre: "" }, rdv: { avec: "M. Taillard" } }[d.neuf]); return; }
    if (d.suppr) { k = d.suppr.split("|"); x = fiche(k[0], k[1]); if (!x) return; var ch = DOSSIER[k[0]] + "/" + x.id; if (attente[ch]) { clearTimeout(attente[ch].t); delete attente[ch]; } D[k[0]] = D[k[0]].filter(function (z) { return z !== x; }); MesDonnees.doc(ch).delete(); ouvert = null; rendre(); annonce("Supprimé.", function () { D[k[0]].push(x); sauverFiche(k[0], x); rendre(); }); return; }
    if (d.mot) { x = fiche("journal", d.mot); x.mots = x.mots || []; x.mots.push({ id: uid("w"), code: "", txt: "" }); sauverFiche("journal", x); rendre(); return; }
    if (d.motMoins) { k = d.motMoins.split("|"); x = fiche("journal", k[0]); x.mots = x.mots.filter(function (m) { return m.id !== k[1]; }); sauverFiche("journal", x); rendre(); return; }
    if (d.sl) { k = d.sl.split("|"); x = fiche("lectures", k[0]); x.statut = +k[1]; sauverFiche("lectures", x); rendre(); return; }
    if (d.partie) { k = d.partie.split("|"); E.parties[k[0]] = +k[1]; sauverE(); rendre(); return; }
    if (d.supprT) { k = d.supprT.split("|"); E.perso[k[0]] = (E.perso[k[0]] || []).filter(function (t) { return t.id !== k[1]; }); delete E.fait[k[1]]; sauverE(); rendre(); return; }
    if (d.supprD) { E.dates = E.dates.filter(function (z) { return z.id !== d.supprD; }); sauverE(); rendre(); return; }
    if (d.codes) {
      var pris = CODES.map(function (c) { return +c.code.slice(1); }), n = Math.max.apply(null, [0].concat(pris)), N = DASPA.filter(function (m) { return !CODES.some(function (c) { return c.nom === m; }); }), u = new Uint32Array(N.length); crypto.getRandomValues(u);
      N.map(function (m, i) { return [u[i], m]; }).sort(function (a, z) { return a[0] - z[0]; }).forEach(function (m) { CODES.push({ id: uid("e") + CODES.length, nom: m[1], code: "É" + (++n), parents: false, oral: false }); });
      sauverCodes(); rendre(); return;
    }
    if (d.export) exporter();
  }
  function poser(o, chemin, v) { var k = chemin.split("."); k.slice(0, -1).forEach(function (x) { o = o[x] = o[x] || {}; }); o[k[k.length - 1]] = v; }
  function saisie(e) {
    var t = e.target, d = t.dataset, k; if (t.tagName === "TEXTAREA") hauteur(t);
    if (d.e) { poser(E, d.e, t.value); sauverE(); }
    else if (d.c) { k = d.c.split("|"); var x = fiche(k[0], k[1]); if (x) { poser(x, k[2], t.value); sauverFiche(k[0], x); } }
  }
  function change(e) {
    var t = e.target, d = t.dataset, k;
    if (d.t) { if (t.checked) E.fait[d.t] = true; else delete E.fait[d.t]; sauverE(); t.closest(".m-tache").classList.toggle("fait", t.checked); haut(); clearTimeout(change.t); change.t = setTimeout(function () { if (!texteActif()) rendre(); }, 900); }
    else if (d.s) { k = cleSemaine(auj()); (E.semaines[k] = E.semaines[k] || {})[d.s] = t.checked; sauverE(); t.closest(".m-tache").classList.toggle("fait", t.checked); }
    else if (d.accord) { k = d.accord.split("|"); CODES.filter(function (c) { return c.id === k[0]; })[0][k[1]] = t.checked; sauverCodes(); rendre(); }
  }
  function envoi(e) {
    e.preventDefault(); var f = e.target, I = f.querySelectorAll("input"), v = I[I.length - 1].value.trim(); if (!v) return;
    if (f.dataset.date) E.dates.push({ id: uid("d"), date: I[0].value, texte: v });
    else { var k = f.dataset.ajout.split("|"); (E.perso[k[1]] = E.perso[k[1]] || []).push({ id: uid("p"), texte: v, o: k[0] }); }
    sauverE(); rendre();
  }
  function texteActif() { var a = document.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== "checkbox"; }

  document.addEventListener("DOMContentLoaded", async function () {
    try { await charger(); } catch (e) { etat("Je n'arrive pas à lire mes données."); }
    aller(true);
    var v = $("#m-vue"); v.addEventListener("click", clic); v.addEventListener("input", saisie); v.addEventListener("change", change); v.addEventListener("submit", envoi);
    addEventListener("hashchange", function () { toutPartir(); aller(); });
    addEventListener("resize", hauteurs); addEventListener("pagehide", toutPartir);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(hauteurs);
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") toutPartir(); else if (!texteActif() && !Object.keys(attente).length) charger().then(rendre); });
    // Synchro : rien ne bouge pendant que j'écris
    MaSynchro.occupe = function () { return Object.keys(attente).length > 0; };
    addEventListener("mesdonnees-synchro", function () { charger().then(function () { if (texteActif()) document.activeElement.addEventListener("blur", rendre, { once: true }); else rendre(); }); });
  });
})();
