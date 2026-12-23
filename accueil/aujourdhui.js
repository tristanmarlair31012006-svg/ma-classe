/* ==========================================================
   Page « Aujourd'hui » : mes cours du jour, la leçon à projeter,
   les cours à noter dans mon Suivi, et mon horaire.
   Données (sur l'appareil) :
   - "commun/horaire"  : { cours: [{ id, jour (1 = lundi … 5 = vendredi), debut "08:20", fin "09:10", classe "1D", matiere "FHG", local "B12" }] }
                           (matiere est facultatif : les anciens cours sans matière restent valables)
   - "commun/calendrier" : { debut "2027-01-04", fin "2027-04-23", sansCours: [{ id, du "2027-02-01", au "2027-02-02", motif "Formations" }] }
                           jours où mon horaire ne s'applique pas (formations, voyage, conseils de classe…)
   - "meta/dernieres"  : { "1D": { id, titre, page, t } }  ← écrit par Leçons à chaque leçon ouverte
   - "carnet/lecons"   : mes fiches de leçons du Suivi (pour savoir ce qui est déjà noté)
   Pour tester un autre jour : /accueil/?jour=2027-01-05
   ========================================================== */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  var MATIERES = ["FHG", "FES", "DASPA"], PROG = [], VU = {}, CRE = {}, SEQS = [];
  var HORAIRE = [], CLASSES = [], DERNIERES = {}, LECONS_SUIVI = [], LECONS = [];
  var CL_FULL = [], PRES = {}, prOuvert = {}, prChoix = null, prTimer = null, prLien = null, prConfig = null, prRecap = null, prInfo = null;
  var prCle = null; // cours choisi sur la ligne du temps
  var CAL = { debut: "2027-01-04", fin: "2027-04-23", sansCours: [] };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function aujourdhui() {
    var q = new URLSearchParams(location.search).get("jour");
    var d = q && /^\d{4}-\d{2}-\d{2}$/.test(q) ? new Date(q + "T00:00:00") : new Date();
    d.setHours(0, 0, 0, 0); return d;
  }
  function jjmm(d) { return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0"); }
  function minutes(h) { var m = /^(\d{1,2}):(\d{2})$/.exec(h || ""); return m ? +m[1] * 60 + +m[2] : 0; }
  function tri(a, b) { return (a.jour - b.jour) || (minutes(a.debut) - minutes(b.debut)); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function enStage(d) { var k = iso(d); return k >= CAL.debut && k <= CAL.fin; }
  // Motif si mon horaire ne s'applique pas ce jour-là (formation, voyage…), sinon null
  function sansCours(d) {
    var k = iso(d), x = (CAL.sansCours || []).filter(function (s) { return s.du && k >= s.du && k <= (s.au || s.du); })[0];
    return x ? (x.motif || "pas de cours") : null;
  }
  function jourLong(d) { return JOURS[d.getDay()] + " " + (d.getDate() === 1 ? "1er" : d.getDate()) + " " + d.toLocaleDateString("fr-BE", { month: "long" }); }
  // Couleur d'un cours : [fond, texte]. La même partout (ligne du temps, horaire).
  function couleurCours(c) { return MATC[c.matiere] || MATC[c.classe] || ["#6b7f76", "#fff"]; }
  // Mes cours d'un jour : rien avant le début ni après la fin du stage, rien les jours sans cours
  function coursLe(d) { return !enStage(d) || sansCours(d) ? [] : HORAIRE.filter(function (c) { return c.jour === d.getDay(); }).sort(tri); }
  function theme(c, d) { return MesOutils.auProgramme(PROG, c.matiere || c.classe, iso(d)); }
  function cleDe(c) { return c.id || (c.classe + "-" + c.debut); }
  function etiquette(c) { return esc(c.classe) + (c.matiere && c.matiere !== c.classe ? " " + esc(c.matiere) : ""); }

  async function charger() {
    try {
      // Copies : les données lues sont figées
      var h = await MesDonnees.doc("commun/horaire").get(); HORAIRE = h.exists ? MesOutils.cours(h.data().cours) : [];
      PROG = await MesOutils.lireProgramme();
      if (!Object.keys(vuAttente).length) await MesCours.migrer(); // une seule matière : l'ancien « Ce que je vois » rejoint les pointillés
      var cr = await MesDonnees.doc("carnet/creneaux").get(); CRE = cr.exists ? JSON.parse(JSON.stringify((cr.data() || {}).v || {})) : {};
      var sq = await MesDonnees.doc("carnet/sequences").get(); SEQS = sq.exists ? (sq.data() || {}).v || [] : [];
      if (!Object.keys(vuAttente).length) { var gr = await MesDonnees.doc("carnet/grille").get(); VU = gr.exists ? JSON.parse(JSON.stringify((gr.data() || {}).v || {})) : {}; }
      var k = await MesDonnees.doc("commun/calendrier").get();
      if (k.exists) { var o = JSON.parse(JSON.stringify(k.data() || {})); CAL = { debut: o.debut || CAL.debut, fin: o.fin || CAL.fin, sansCours: o.sansCours || [] }; }
      var c = await MesDonnees.doc("meta/classes").get(); CL_FULL = c.exists ? JSON.parse(JSON.stringify(c.data().list || [])) : []; CLASSES = CL_FULL.map(function (x) { return x.nom; });
      var pr = await MesDonnees.doc("presences/" + iso(aujourdhui())).get(); PRES = pr.exists ? JSON.parse(JSON.stringify(pr.data() || {})) : {};
      if (!CLASSES.length) CLASSES = ["1D", "1E", "1B", "1H", "DASPA"];
      var d = await MesDonnees.doc("meta/dernieres").get(); DERNIERES = d.exists ? d.data() || {} : {};
      var s = await MesDonnees.doc("carnet/lecons").get(); LECONS_SUIVI = s.exists ? (s.data().v || []) : [];
      LECONS = (await MesDonnees.collection("lecons").get()).map(function (x) { var o = x.data() || {}; return { id: x.id, titre: o.titre, matiere: o.matiere, type: o.type, ordre: o.ordre, pages: (o.pages || []).length }; });
    } catch (e) { HORAIRE = []; }
  }

  // Une fiche « Mes leçons » existe-t-elle déjà pour cette classe et cette date ?
  function dejaNote(classe, d) { var k = jjmm(d); return LECONS_SUIVI.some(function (l) { return l.classe === classe && String(l.date || "").slice(0, 5) === k; }); }

  function lienProjeter(classe, c, d) {
    var pose = c && leconDe(semaineDe(d), d.getDay(), persDe(c.debut)); // la leçon posée sur cette case de l'horaire passe d'abord
    if (pose) return '<a class="petit-bouton plein" href="' + esc(MesCours.lienLecon(pose.id, classe)) + '">' + MesOutils.icone("lecons") + "Projeter « " + esc((pose.titre || "Leçon").slice(0, 40)) + " »</a>";
    var der = DERNIERES[classe];
    if (!der || !LECONS.some(function (l) { return l.id === der.id; })) return '<a class="petit-bouton" href="/lecons/">Choisir une leçon</a>';
    var q = new URLSearchParams({ lecon: der.id, page: String(der.page || 1), classe: classe });
    return '<a class="petit-bouton plein" href="/lecons/?' + q + '">' + MesOutils.icone("lecons") + 'Projeter « ' + esc((der.titre || "").slice(0, 30)) + ' » p.' + (der.page || 1) + "</a>";
  }

  // Ouvre mon Suivi sur une fiche « Mes leçons » préremplie (classe, date, dernière leçon projetée)
  function lienNoter(classe, d, c) {
    var der = (c && leconDe(semaineDe(d), d.getDay(), persDe(c.debut))) || DERNIERES[classe], q = new URLSearchParams({ noter: "1", classe: classe, date: d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") });
    if (der && LECONS.some(function (l) { return l.id === der.id; })) { q.set("lecon", der.id); q.set("titre", der.titre || "Leçon"); }
    else q.set("titre", "Cours du " + jjmm(d));
    return "/suivi/?" + q;
  }

  /* La ligne du temps va de 8 h à 16 h : chaque cours est à sa vraie place, avec sa vraie durée */
  var J0 = 480, J1 = 960;
  function pc(m) { return Math.max(0, Math.min(100, (m - J0) / (J1 - J0) * 100)); }
  function ligne(L, choix, o) {
    var h = '<div class="jl' + (choix ? " choix" : "") + '"><div class="jl-piste">';
    if (o.motif) h += '<div class="jl-motif" style="--c:' + o.motif[1] + ";--t:" + o.motif[2] + '">' + esc(o.motif[0]) + "</div>";
    L.forEach(function (c) {
      var k = cleDe(c), col = couleurCours(c), st = "left:" + pc(minutes(c.debut)) + "%;width:" + Math.max(5, pc(minutes(c.fin) || minutes(c.debut) + 50) - pc(minutes(c.debut))) + "%;--c:" + col[0] + ";--t:" + col[1];
      var dedans = "<b" + (c.classe.length > 3 ? ' class="long"' : "") + ">" + esc(c.classe) + "</b>" + (c.matiere && c.matiere !== c.classe ? "<span>" + esc(c.matiere) + "</span>" : "") + '<span class="jl-etat"></span>';
      h += o.apercu ? '<div class="jl-bloc" data-h="' + esc(c.debut) + '" style="' + st + '">' + dedans + "</div>"
        : '<button class="jl-bloc" data-h="' + esc(c.debut) + '" data-jl="' + esc(k) + '" aria-pressed="' + (k === choix) + '" aria-label="' + etiquette(c) + ", de " + esc(c.debut) + " à " + esc(c.fin) + '" style="' + st + '">' + dedans + "</button>";
    });
    if (o.now >= J0 && o.now <= J1) h += '<i class="jl-now" style="left:' + pc(o.now) + '%"></i>';
    h += '</div><div class="jl-heures" aria-hidden="true">';
    for (var m = J0; m <= J1; m += 60) h += '<span style="left:' + pc(m) + '%">' + m / 60 + " h</span>";
    return h + "</div></div>";
  }
  // Ce que les présences disent déjà, écrit sur chaque cours de la ligne
  function etatsLigne() {
    document.querySelectorAll("#cours-jour [data-jl]").forEach(function (b) {
      var P = PRES[b.dataset.jl], a = P && P.a ? P.a.length : 0;
      b.querySelector(".jl-etat").textContent = P && P.fait ? (a ? a + " absent" + (a > 1 ? "s" : "") : "✓ complet") : "";
    });
  }
  function minNow() { var n = new Date(); return aujourdhui().toDateString() === n.toDateString() ? n.getHours() * 60 + n.getMinutes() : -1; }
  // Le cours choisi, sinon celui qui est en cours ou qui vient, sinon le dernier de la journée
  function coursChoisi(L) {
    var c = L.filter(function (x) { return cleDe(x) === prCle; })[0], n = minNow();
    return c || L.filter(function (x) { return (minutes(x.fin) || 1440) > n; })[0] || L[L.length - 1] || null;
  }

  // « La dernière fois » : la matière du cours précédent avec cette classe, en grand quand le cours commence
  function avant(c, d, now) {
    var r = MesCours.derniere({ cours: HORAIRE, cal: CAL, grille: VU }, c, d), debut = now >= 0 && MesCours.auDebut(c, now); if (!r) return "";
    var note = MesCours.noteDerniere(r);
    return '<div class="jc-avant' + (debut ? " debut" : "") + (r.n ? "" : " rien") + '"><span>' + (debut ? "Le cours commence. " : "") + esc(MesCours.titreDerniere(r)) + "</span><p>" + esc(MesCours.texteDerniere(r)) + "</p>" + (note ? '<p class="note">' + esc(note) + "</p>" : "") + "</div>";
  }
  function coursDuJour() {
    var d = aujourdhui(), box = $("#cours-jour"), html = "";
    if (!HORAIRE.length) { box.innerHTML = '<p>J\'encode mon horaire une fois (plus bas, « Mon horaire ») et ma journée apparaîtra ici.</p>'; return; }
    var L = coursLe(d), motif = enStage(d) && sansCours(d), now = minNow();
    if (L.length) {
      var c = coursChoisi(L), a = minutes(c.debut), z = minutes(c.fin);
      var quand = now >= a && now <= z ? "En cours, encore " + (z - now) + " min." : now >= 0 && now < a && a - now <= 90 ? "Dans " + (a - now) + " min." : "";
      html = ligne(L, cleDe(c), { now: now }) +
        '<div class="jc"><p><b>' + etiquette(c) + "</b>, de " + esc(c.debut) + " à " + esc(c.fin) + (c.local ? ", local " + esc(c.local) : "") + "." + (theme(c, d) ? " " + esc(theme(c, d)) + "." : "") + (quand ? " " + quand : "") + '</p><div class="jc-act">' + lienProjeter(c.classe, c, d) +
        (dejaNote(c.classe, d) ? '<span class="note">✓ noté dans mon Suivi</span>' : '<a class="petit-bouton" href="' + lienNoter(c.classe, d, c) + '">Noter ce cours</a>') + "</div></div>" + avant(c, d, now) +
        (persDe(c.debut) >= 0 ? '<label class="jc-vu"><span>Matière vue</span>' + champVu(semaineDuJour(), d.getDay(), persDe(c.debut), etiquette(c)) + "</label>" : "");
    } else {
      if (motif) { var mc = MesOutils.couleurMotif(motif); html = ligne([], null, { motif: [motif.charAt(0).toUpperCase() + motif.slice(1), mc[0], mc[1]], now: now }); }
      // prochain jour de cours : je vois déjà ce qui m'attend
      for (var n = 1; n <= 150; n++) {
        var p = new Date(d); p.setDate(p.getDate() + n); var Lp = coursLe(p);
        if (Lp.length) { html += '<p class="apercu"' + (motif ? ' style="margin-top:18px"' : "") + ">" + (motif ? "" : "Pas de cours aujourd'hui. ") + "Prochain jour de cours, <b>" + jourLong(p) + "</b>.</p>" + (motif ? "" : ligne(Lp, null, { apercu: true, now: -1 })); break; }
      }
      if (!html) html = "<p>Pas de cours aujourd'hui.</p>";
    }
    // Cours des 7 derniers jours de stage pas encore notés dans mon Suivi
    var manque = [];
    for (var k = 1; k <= 7; k++) {
      var dd = new Date(d.getTime() - k * 864e5);
      if (!enStage(dd) || sansCours(dd)) continue;
      HORAIRE.filter(function (c) { return c.jour === dd.getDay(); }).forEach(function (c) {
        if (!dejaNote(c.classe, dd) && !manque.some(function (m) { return m.classe === c.classe && m.d.getTime() === dd.getTime(); })) manque.push({ classe: c.classe, lib: etiquette(c), d: dd });
      });
    }
    if (manque.length) html += '<h3 class="a-noter">À noter dans mon Suivi</h3><div class="an-liste">' + manque.map(function (m) { return '<a class="petit-bouton" href="' + lienNoter(m.classe, m.d) + '"><b>' + m.lib + "</b><span>" + JOURS[m.d.getDay()] + " " + m.d.getDate() + "</span></a>"; }).join("") + "</div>";
    box.innerHTML = html; etatsLigne(); hauteursVu();
  }

  /* ---------- Présences du jour (sous l'horaire) ----------
     Noms : liste d'élèves de chaque classe ("meta/classes", la même que le tirage au sort de Leçons), gardée sur l'appareil, jamais dans le code.
     Présences : "presences/AAAA-MM-JJ" = { <cours>: { c: classe, fait: true, a: [absents], r: [en retard] } } ; tout élève non listé est présent. */
  function elevesDe(classe) { var c = CL_FULL.filter(function (x) { return x.nom === classe; })[0]; return c && Array.isArray(c.eleves) ? c.eleves : []; }
  function coursPres() {
    return coursLe(aujourdhui()).map(function (c) { return { cle: cleDe(c), classe: c.classe, lib: etiquette(c), heure: c.debut + " à " + c.fin, c: c }; });
  }
  function ecrirePres() { clearTimeout(prTimer); prTimer = setTimeout(function () { MesDonnees.doc("presences/" + iso(aujourdhui())).set(PRES).catch(function () {}); }, 250); }
  function ecrireEleves(classe, noms) {
    return MesDonnees.doc("meta/classes").get().then(function (s) {
      var L = s.exists ? JSON.parse(JSON.stringify(s.data().list || [])) : [], c = L.filter(function (x) { return x.nom === classe; })[0];
      if (!c) { c = { id: "c" + Date.now().toString(36) + Math.random().toString(36).slice(2, 4), nom: classe, eleves: [], deja: [] }; L.push(c); }
      c.eleves = noms; c.deja = [];
      return MesDonnees.doc("meta/classes").set({ list: L });
    });
  }
  function compte(n, mot, k) { return '<b data-n="' + k + '">' + n + "</b> " + mot + (n > 1 ? "s" : ""); }
  function presences() {
    var box = $("#presences"); if (!box) return;
    var tousL = coursPres(), choisi = tousL.length ? coursChoisi(tousL.map(function (x) { return x.c; })) : null, L = choisi ? tousL.filter(function (x) { return x.cle === cleDe(choisi); }) : [];
    var html = '<div class="s-titre"><h2>Présences</h2><div class="pr-chips" style="margin:0"><button class="petit-bouton" data-plan="' + esc(choisi ? choisi.classe : prChoix || "") + '"' + (choisi ? ' data-plancle="' + esc(cleDe(choisi)) + '"' : "") + '>Plan de classe</button><button class="petit-bouton" data-prrecap="1">Récap</button></div></div><div>';
    if (prConfig) html += '<div class="pr-bloc"><p><b>Configuration prête :</b> ' + esc(prConfig.resume) + '.</p><p class="note">Ce qui existe déjà est gardé : les listes sont remplacées seulement pour les classes du lien, les plans créés seulement là où il n\'y en a pas.</p><div class="pr-actions"><button class="petit-bouton plein" data-prconfig="1">Tout charger</button><button class="petit-bouton" data-prconfigno="1">Ignorer</button></div></div>';
    if (prInfo) html += prInfo;
    if (prRecap) html += prRecap;
    if (prLien) html += '<div class="pr-bloc"><p><b>Listes d\'élèves prêtes :</b> ' + Object.keys(prLien).map(function (k) { return esc(k) + " (" + prLien[k].length + ")"; }).join(", ") + '.</p><div class="pr-actions"><button class="petit-bouton plein" data-prlien="1">Charger les listes</button><button class="petit-bouton" data-prlienno="1">Ignorer</button></div></div>';
    if (!L.length) {
      var tous = CLASSES.length ? CLASSES : [];
      html += '<p class="note">Je peux prendre les présences d\'une classe même sans cours dans mon horaire.</p><div class="pr-chips">' +
        tous.map(function (n) { return '<button class="petit-bouton' + (prChoix === n ? " on" : "") + '" data-prclasse="' + esc(n) + '">' + esc(n) + "</button>"; }).join("") + "</div>";
      if (prChoix) L = [{ cle: "libre-" + prChoix, classe: prChoix, lib: esc(prChoix), heure: "" }];
    }
    L.forEach(function (c) {
      var noms = elevesDe(c.classe), P = PRES[c.cle] || { c: c.classe, a: [], r: [] }, a = P.a || [], r = P.r || [];
      html += '<div class="pr-cours" data-cle="' + esc(c.cle) + '" data-classe="' + esc(c.classe) + '"><div class="pr-tete"><b>' + c.lib + "</b>" + (c.heure ? '<span class="note">' + esc(c.heure) + "</span>" : "") +
        (P.fait ? '<span class="note">✓ faite</span>' : "") +
        (noms.length ? '<span class="pr-compte">' + compte(noms.length - a.length - r.length, "présent", "p") + ", " + compte(a.length, "absent", "a") + ", " + compte(r.length, "retard", "r") + "</span>" : "") + "</div>";
      if (!noms.length || prOuvert[c.classe]) {
        html += '<div class="pr-coller"><p class="note">' + (noms.length ? "Je modifie la liste de " : "Je colle la liste des élèves de ") + "<b>" + esc(c.classe) + "</b> (un nom par ligne). Elle sert aussi au tirage au sort de Leçons.</p>" +
          '<textarea rows="8" spellcheck="false" aria-label="Élèves de ' + esc(c.classe) + '">' + esc(noms.join("\n")) + '</textarea><div class="pr-actions"><button class="petit-bouton plein" data-prenreg="' + esc(c.classe) + '">Enregistrer la liste</button>' + (noms.length ? '<button class="petit-bouton" data-prferme="' + esc(c.classe) + '">Annuler</button>' : "") + "</div></div>";
      } else {
        html += '<ul class="pr-liste">' + noms.map(function (n) {
          var e = a.indexOf(n) >= 0 ? "a" : r.indexOf(n) >= 0 ? "r" : "p";
          return '<li><button class="pr-el" data-e="' + e + '" data-nom="' + esc(n) + '" aria-label="' + esc(n) + " : " + (e === "a" ? "absent" : e === "r" ? "en retard" : "présent") + '"><span>' + esc(n) + '</span><span class="pr-m">' + (e === "a" ? "absent" : e === "r" ? "retard" : "✓") + "</span></button></li>";
        }).join("") + '</ul><div class="pr-actions"><button class="petit-bouton plein" data-prtous="1">Tout le monde est présent</button><button class="petit-bouton" data-prraz="1">Remettre à zéro</button><button class="petit-bouton" data-prliste="' + esc(c.classe) + '">Modifier la liste</button></div>' +
          '<p class="note">Je touche un nom : absent, puis en retard, puis présent à nouveau.</p>';
      }
      html += "</div>";
    });
    if (L.length && L.some(function (c) { return !elevesDe(c.classe).length; })) html += '<details class="pr-coller"' + (L.every(function (c) { return !elevesDe(c.classe).length; }) ? " open" : "") + '><summary class="note">Coller les listes de plusieurs classes d\'un coup</summary><p class="note">Une ligne « 1D : » (ou juste le nom de la classe) avant chaque liste de noms.</p><textarea id="pr-multi" rows="8" spellcheck="false"></textarea><div class="pr-actions"><button class="petit-bouton plein" data-prmulti="1">Enregistrer les listes</button></div></details>';
    box.innerHTML = html + "</div>"; etatsLigne();
  }
  function lireMulti(txt) {
    var res = {}, cur = null, connues = CLASSES.map(function (n) { return n.toLowerCase(); });
    txt.split(/\r?\n/).forEach(function (ligne) {
      var t = ligne.trim(); if (!t) return;
      var m = /^(.+?)\s*:$/.exec(t), nom = m ? m[1].trim() : (connues.indexOf(t.toLowerCase()) >= 0 ? CLASSES[connues.indexOf(t.toLowerCase())] : null);
      if (nom) { cur = (CLASSES.filter(function (n) { return n.toLowerCase() === nom.toLowerCase(); })[0]) || nom; res[cur] = res[cur] || []; }
      else if (cur) res[cur].push(t.replace(/^\s*(?:[-•*]|\d+[.)])\s+/, ""));
    });
    return res;
  }
  /* ---------- Récap des présences : tous les jours enregistrés, par classe et par élève ---------- */
  var RECAP = null;
  async function lireRecap() {
    var docs = await MesDonnees.collection("presences").get(), R = {};
    docs.forEach(function (d) { var J = d.data() || {}; Object.keys(J).forEach(function (k) { var P = J[k]; if (!P || !P.c || !P.fait) return;
      var C = R[P.c] = R[P.c] || { cours: 0, el: {} }; C.cours++;
      (P.a || []).forEach(function (n) { (C.el[n] = C.el[n] || { a: 0, r: 0, j: [] }).a++; C.el[n].j.push(d.id); });
      (P.r || []).forEach(function (n) { (C.el[n] = C.el[n] || { a: 0, r: 0, j: [] }).r++; });
    }); });
    return R;
  }
  async function recap() {
    RECAP = await lireRecap(); var cls = Object.keys(RECAP).sort();
    prRecap = '<div class="pr-bloc"><div class="pr-tete"><b>Récap des présences</b><span style="margin-left:auto;display:flex;gap:8px"><button class="petit-bouton" data-prcsv="1"' + (cls.length ? "" : " disabled") + '>Exporter (CSV)</button><button class="petit-bouton" data-prrecap="1">Fermer</button></span></div>' +
      (cls.length ? cls.map(function (c) {
        var C = RECAP[c], tous = elevesDe(c).slice(); Object.keys(C.el).forEach(function (n) { if (tous.indexOf(n) < 0) tous.push(n); });
        tous.sort(function (x, y) { var a = C.el[x] || { a: 0, r: 0 }, b = C.el[y] || { a: 0, r: 0 }; return (b.a - a.a) || (b.r - a.r) || x.localeCompare(y); });
        return '<details><summary><b>' + esc(c) + "</b>, " + C.cours + " cours pointé" + (C.cours > 1 ? "s" : "") + "</summary><table class=\"pr-tab\"><tr><th>Élève</th><th>Absences</th><th>Retards</th></tr>" + tous.map(function (n) { var x = C.el[n] || { a: 0, r: 0 }; return "<tr" + (x.a >= 3 ? ' class="pr-alerte"' : "") + "><td>" + esc(n) + "</td><td>" + x.a + "</td><td>" + x.r + "</td></tr>"; }).join("") + "</table></details>";
      }).join("") : '<p class="note">Aucune présence prise pour l\'instant.</p>') + '<p class="note">En rouge : 3 absences ou plus.</p></div>';
    presences();
  }
  function recapCsv() {
    if (!RECAP) return; var L = ["Classe;Élève;Absences;Retards;Jours d'absence"];
    Object.keys(RECAP).sort().forEach(function (c) { Object.keys(RECAP[c].el).sort().forEach(function (n) { var x = RECAP[c].el[n]; L.push([c, n, x.a, x.r, x.j.join(" ")].map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(";")); }); });
    var a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + L.join("\n")], { type: "text/csv" })); a.download = "presences-" + iso(aujourdhui()) + ".csv"; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
  }
  /* ---------- Lien « #config=… » : horaire, listes, profils, plans d'un coup ---------- */
  async function appliquerConfig(cf) {
    var j = cf.data;
    if (j.horaire && Array.isArray(j.horaire.cours)) await MesDonnees.doc("commun/horaire").set({ cours: j.horaire.cours });
    if (j.calendrier) await MesDonnees.doc("commun/calendrier").set(j.calendrier);
    var ks = Object.keys(j.listes || {});
    for (var i = 0; i < ks.length; i++) await ecrireEleves(ks[i], j.listes[ks[i]]);
    var s = await MesDonnees.doc("meta/classes").get(), L = s.exists ? s.data().list || [] : [];
    var kp = Object.keys(j.profils || {});
    for (var n = 0; n < kp.length; n++) {
      var c = L.filter(function (x) { return x.nom === kp[n]; })[0]; if (!c) continue;
      var ps = await MesDonnees.doc("profils/" + c.id).get(), P = ps.exists ? JSON.parse(JSON.stringify(ps.data() || {})) : {};
      Object.keys(j.profils[kp[n]]).forEach(function (el) { P[el] = Object.assign({ n: 2, b: false, g: "", x: [] }, P[el] || {}, j.profils[kp[n]][el]); });
      await MesDonnees.doc("profils/" + c.id).set(P);
    }
    var faits = window.PlanClasse && j.plans !== false ? await PlanClasse.plansParDefaut() : [];
    await charger(); coursDuJour(); grille(); editeur(); editeurSans();
    prInfo = '<div class="pr-bloc"><p><b>C\'est chargé.</b> ' + esc(cf.resume) + (faits.length ? ". Plans créés : " + esc(faits.join(", ")) : "") + '.</p><div class="pr-actions"><button class="petit-bouton" data-prinfo="1">OK</button></div></div>';
    presences();
  }
  function brancherPres() {
    var box = $("#presences"); if (!box) return;
    box.addEventListener("click", function (e) {
      var cours = e.target.closest(".pr-cours"), t;
      if ((t = e.target.closest("[data-plan]"))) {
        var ab = {}, cl = t.dataset.plan; Object.keys(PRES).forEach(function (k) { var P = PRES[k]; if (P && P.c === cl) { (P.a || []).forEach(function (n) { ab[n] = "a"; }); (P.r || []).forEach(function (n) { if (!ab[n]) ab[n] = "r"; }); } });
        var cle = t.dataset.plancle, appelCours = cle ? { cle: cle, maj: function (nom, e) {
          var P = PRES[cle] = PRES[cle] || { c: cl, a: [], r: [] }; P.a = (P.a || []).filter(function (x) { return x !== nom; }); P.r = (P.r || []).filter(function (x) { return x !== nom; });
          if (e === "a") P.a.push(nom); if (e === "r") P.r.push(nom); P.fait = true; ecrirePres(); presences();
        } } : null;
        if (cle) { var P0 = PRES[cle] || {}; ab = {}; (P0.a || []).forEach(function (n) { ab[n] = "a"; }); (P0.r || []).forEach(function (n) { ab[n] = "r"; }); }
        if (window.PlanClasse) PlanClasse.ouvrir(cl, ab, appelCours); return;
      }
      if (e.target.closest("[data-prrecap]")) { if (prRecap) { prRecap = null; presences(); } else recap(); return; }
      if (e.target.closest("[data-prinfo]")) { prInfo = null; presences(); return; }
      if (e.target.closest("[data-prcsv]")) { recapCsv(); return; }
      if (e.target.closest("[data-prconfigno]")) { prConfig = null; presences(); return; }
      if (e.target.closest("[data-prconfig]")) { var cf = prConfig; prConfig = null; appliquerConfig(cf); return;
      }
      if (e.target.closest("[data-prlienno]")) { prLien = null; presences(); return; }
      if (e.target.closest("[data-prlien]")) {
        var lien = prLien, ks = Object.keys(lien); prLien = null;
        ks.reduce(function (p, k) { return p.then(function () { return ecrireEleves(k, lien[k]); }); }, Promise.resolve()).then(charger).then(function () { coursDuJour(); presences(); }); return;
      }
      if ((t = e.target.closest("[data-prclasse]"))) { prChoix = t.dataset.prclasse; presences(); return; }
      if ((t = e.target.closest("[data-prliste]"))) { prOuvert[t.dataset.prliste] = true; presences(); return; }
      if ((t = e.target.closest("[data-prferme]"))) { prOuvert[t.dataset.prferme] = false; presences(); return; }
      if ((t = e.target.closest("[data-prenreg]"))) {
        var ta = cours.querySelector("textarea"), noms = Array.from(new Set(ta.value.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean)));
        ecrireEleves(t.dataset.prenreg, noms).then(function () { prOuvert[t.dataset.prenreg] = false; return charger(); }).then(presences); return;
      }
      if ((t = e.target.closest("[data-prmulti]"))) {
        var res = lireMulti($("#pr-multi").value), cles = Object.keys(res).filter(function (k) { return res[k].length; });
        if (!cles.length) return;
        cles.reduce(function (p, k) { return p.then(function () { return ecrireEleves(k, Array.from(new Set(res[k]))); }); }, Promise.resolve()).then(charger).then(function () { coursDuJour(); presences(); }); return;
      }
      if (!cours) return;
      var cle = cours.dataset.cle, classe = cours.dataset.classe, P = PRES[cle] = PRES[cle] || { c: classe, a: [], r: [] };
      P.a = P.a || []; P.r = P.r || [];
      if ((t = e.target.closest("[data-prtous]"))) { P.a = []; P.r = []; P.fait = true; ecrirePres(); presences(); return; }
      if ((t = e.target.closest("[data-prraz]"))) { delete PRES[cle]; ecrirePres(); presences(); return; }
      if ((t = e.target.closest(".pr-el"))) {
        var n = t.dataset.nom, ia = P.a.indexOf(n), ir = P.r.indexOf(n);
        if (ia < 0 && ir < 0) P.a.push(n); else if (ia >= 0) { P.a.splice(ia, 1); P.r.push(n); } else P.r.splice(ir, 1);
        P.fait = true;
        var avant = {}; box.querySelectorAll(".pr-compte [data-n]").forEach(function (b) { avant[b.dataset.n] = b.textContent; });
        ecrirePres(); presences(); rebond(n, avant);
      }
    });
    // Ligne du temps : je touche un cours, la fiche et les présences suivent
    $("#cours-jour").addEventListener("click", function (e) {
      var b = e.target.closest("[data-jl]"); if (!b || b.dataset.jl === prCle) return;
      prCle = b.dataset.jl;
      $("#cours-jour").querySelectorAll("[data-jl]").forEach(function (q) { q.setAttribute("aria-pressed", q === b); }); // les blocs glissent, puis la fiche change
      setTimeout(function () { coursDuJour(); presences(); var nb = $('#cours-jour [data-jl="' + prCle + '"]'); if (nb) nb.focus({ preventScroll: true }); }, MesOutils.bouge() ? 200 : 0);
    });
  }
  /* Petit retour quand je touche un nom : sa case répond, et seul le chiffre qui a changé bouge */
  function rebond(nom, avant) {
    if (!MesOutils.bouge()) return;
    var el = Array.from(document.querySelectorAll("#presences .pr-el")).filter(function (x) { return x.dataset.nom === nom; })[0];
    if (el) el.querySelector(".pr-m").animate([{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1.12)", opacity: 1, offset: .6 }, { transform: "none" }], { duration: 240, easing: "ease-out" });
    document.querySelectorAll("#presences .pr-compte [data-n]").forEach(function (b) {
      if (avant[b.dataset.n] !== b.textContent) b.animate([{ transform: "translateY(-.5em)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 200, easing: "ease-out" });
    });
  }

  /* ---------- Mon horaire en grille, comme dans mon Suivi (semaines S1 → S14, périodes P1 → P9) ---------- */
  var PERS = MesCours.PERS, WK = MesCours.WK, persDe = MesCours.persDe, semaineDe = MesCours.semaineDe;
  var MATC = { FHG: ["var(--fhg)", "#fff"], FES: ["var(--fes)", "#fff"], DASPA: ["var(--daspa)", "#2b1c06"] };
  var HJ = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"], semG = null;
  function semaineDuJour() { var k = iso(aujourdhui()), r = 0; WK.forEach(function (w, i) { if (k >= w) r = i; }); return r; }
  /* La matière que j'écris sur les pointillés d'un cours : une note par semaine et par période.
     C'est la même note que celle de la case dans l'horaire du Suivi ("carnet/grille" → S1 → cells → "1-0" → n). */
  var vuAttente = {}, vuTimer = null;
  function celDe(sem, jour, p) { var w = VU["S" + (sem + 1)]; return w && w.cells && w.cells[jour + "-" + p] || {}; }
  function lireVu(sem, jour, p) { return celDe(sem, jour, p).n || ""; }
  function leconDe(sem, jour, p) { var id = celDe(sem, jour, p).l; return id ? LECONS.filter(function (l) { return l.id === id; })[0] || null : null; }
  // quoi : "n" = matière vue, "l" = leçon posée sur la case
  function noterCase(ou, quoi, v) {
    var k = ou.split("|"), s = "S" + (+k[0] + 1), cel = k[1] + "-" + k[2];
    VU[s] = VU[s] || {}; VU[s].cells = VU[s].cells || {}; VU[s].cells[cel] = VU[s].cells[cel] || {}; VU[s].cells[cel][quoi] = v;
    var A = vuAttente[s + "/" + cel] = vuAttente[s + "/" + cel] || {}; A[quoi] = v; clearTimeout(vuTimer); vuTimer = setTimeout(ecrireVu, 400);
  }
  function noterVu(champ) {
    var v = champ.value; noterCase(champ.dataset.vu, "n", v);
    document.querySelectorAll('[data-vu="' + champ.dataset.vu + '"]').forEach(function (x) { if (x !== champ) { x.value = v; hauteurVu(x); } });
  }
  // Je relis la grille avant d'écrire : je ne touche qu'à mes notes, pas aux types de cours notés dans le Suivi
  function ecrireVu() {
    clearTimeout(vuTimer); var A = vuAttente; if (!Object.keys(A).length) return Promise.resolve(); vuAttente = {};
    return MesDonnees.doc("carnet/grille").get().then(function (s) {
      var G = s.exists ? JSON.parse(JSON.stringify((s.data() || {}).v || {})) : {};
      Object.keys(A).forEach(function (k) {
        var q = k.split("/"), w = G[q[0]] = G[q[0]] || {}; w.cells = w.cells || {};
        var c = w.cells[q[1]] = w.cells[q[1]] || {}; Object.keys(A[k]).forEach(function (x) { if (String(A[k][x]).trim()) c[x] = A[k][x]; else delete c[x]; });
        if (!Object.keys(c).length) delete w.cells[q[1]];
      });
      return MesDonnees.doc("carnet/grille").set({ v: G });
    }).catch(function () { Object.keys(A).forEach(function (k) { vuAttente[k] = Object.assign({}, A[k], vuAttente[k]); }); $("#horaire-etat").textContent = "Échec de l'enregistrement."; });
  }
  function champVu(sem, jour, p, nom) {
    return '<textarea class="vu" rows="2" data-vu="' + sem + "|" + jour + "|" + p + '" aria-label="Matière vue, ' + nom + '" spellcheck="true">' + esc(lireVu(sem, jour, p)) + "</textarea>";
  }
  function hauteurVu(t) { t.style.height = "auto"; t.style.height = Math.max(46, Math.ceil(t.scrollHeight / 23) * 23) + "px"; }
  function hauteursVu() { document.querySelectorAll("textarea.vu").forEach(hauteurVu); }
  document.addEventListener("input", function (e) { if (e.target.matches && e.target.matches("textarea.vu")) { hauteurVu(e.target); noterVu(e.target); } });
  document.addEventListener("change", function (e) { if (e.target.matches && e.target.matches("textarea.vu")) ecrireVu(); });
  addEventListener("pagehide", ecrireVu);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") ecrireVu(); });
  addEventListener("resize", hauteursVu);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(hauteursVu);

  /* ---------- La leçon posée sur une case : un toucher l'ouvre au tableau ---------- */
  function poseLecon(sem, jour, p, c) {
    var l = leconDe(sem, jour, p), ou = sem + "|" + jour + "|" + p, q = etiquette(c) + ", " + HJ[jour - 1].toLowerCase();
    return l ? '<div class="gl"><a href="' + esc(MesCours.lienLecon(l.id, c.classe)) + '" aria-label="Ouvrir au tableau : ' + esc(l.titre) + '">' + "<span>" + esc(l.titre) + '</span></a><button data-pose="' + ou + '" aria-label="Changer la leçon de ' + q + '">Changer</button></div>'
      : '<button class="gl-plus" data-pose="' + ou + '" aria-label="Poser une leçon sur ' + q + '">+ Leçon</button>';
  }
  var dlg = null, dlgOu = null;
  function ouvrirPose(ou) {
    dlgOu = ou; var k = ou.split("|").map(Number), d = new Date(WK[k[0]] + "T00:00:00"); d.setDate(d.getDate() + k[1] - 1);
    var c = HORAIRE.filter(function (x) { return x.jour === k[1] && persDe(x.debut) === k[2]; })[0]; if (!c) return;
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.className = "dlg-pose"; document.body.appendChild(dlg);
      dlg.addEventListener("click", function (e) {
        var b = e.target.closest("[data-pl]"); if (b) { poser(b.dataset.pl); dlg.close(); return; }
        if (e.target === dlg || e.target.closest("[data-pferme]")) dlg.close();
      });
      dlg.addEventListener("change", function (e) { if (e.target.id === "pose-seq") poserSeq(e.target.value); });
    }
    var l = leconDe(k[0], k[1], k[2]), cre = CRE["S" + (k[0] + 1) + "_" + k[1] + "_" + k[2]] || {}, der = (DERNIERES[c.classe] || {}).id;
    // d'abord la dernière leçon ouverte avec cette classe, puis dans l'ordre de « Leçons »
    var L = LECONS.filter(function (x) { return x.pages; }).sort(function (a, b) { return ((b.id === der) - (a.id === der)) || ((a.type === "document") - (b.type === "document")) || ((a.ordre || 0) - (b.ordre || 0)); });
    var S = SEQS.filter(function (q) { return q.classe === c.classe; }).concat(SEQS.filter(function (q) { return q.classe !== c.classe; }));
    dlg.innerHTML = "<h2>" + etiquette(c) + '</h2><p class="note">' + esc(jourLong(d)) + ", " + esc(c.debut) + (c.local ? ", local " + esc(c.local) : "") + "</p>" +
      "<h3>Leçon à projeter</h3>" + (L.length ? '<div class="pose-liste">' + L.map(function (x) { return '<button data-pl="' + esc(x.id) + '" aria-pressed="' + (!!l && l.id === x.id) + '"><b>' + esc(x.titre || "Sans titre") + "</b><span>" + esc([x.matiere, x.pages + " page" + (x.pages > 1 ? "s" : "")].filter(Boolean).join(", ")) + "</span></button>"; }).join("") + "</div>"
        : '<p>Je n\'ai pas encore de leçon. <a href="/lecons/?classe=' + encodeURIComponent(c.classe) + '">J\'en ajoute une dans Leçons</a>, puis je la pose ici.</p>') +
      (S.length ? '<label for="pose-seq"><h3>Séquence</h3></label><select id="pose-seq"><option value="">Aucune</option>' + S.map(function (q) { return '<option value="' + esc(q.id) + '"' + (cre.seqId === q.id ? " selected" : "") + ">" + esc(q.titre || "Sans titre") + (q.classe ? " (" + esc(q.classe) + ")" : "") + "</option>"; }).join("") + "</select>" : "") +
      '<div class="boutons">' + (l ? '<button class="bouton alt" data-pl="">Retirer la leçon</button>' : "") + '<button class="bouton" data-pferme="1">Fermer</button></div>';
    dlg.showModal();
  }
  function poser(id) {
    noterCase(dlgOu, "l", id); ecrireVu();
    // la séquence de la leçon (Suivi, « Mes leçons ») suit, si le créneau n'en a pas encore
    var k = dlgOu.split("|"), cle = "S" + (+k[0] + 1) + "_" + k[1] + "_" + k[2], f = id && LECONS_SUIVI.filter(function (x) { return x.lecId === id && x.seqId; })[0];
    if (f && !(CRE[cle] || {}).seqId) poserSeq(f.seqId);
    grille(); coursDuJour();
  }
  function poserSeq(seq) {
    var k = dlgOu.split("|"), cle = "S" + (+k[0] + 1) + "_" + k[1] + "_" + k[2];
    CRE[cle] = Object.assign({}, CRE[cle], { seqId: seq });
    MesDonnees.doc("carnet/creneaux").get().then(function (s) { // je relis avant d'écrire : je ne touche qu'à ce créneau
      var C = s.exists ? JSON.parse(JSON.stringify((s.data() || {}).v || {})) : {}; C[cle] = Object.assign({}, C[cle], { seqId: seq });
      return MesDonnees.doc("carnet/creneaux").set({ v: C });
    }).catch(function () { $("#horaire-etat").textContent = "Échec de l'enregistrement."; });
  }
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("[data-pose]"); if (b) ouvrirPose(b.dataset.pose); });

  function grille() {
    if (!$("#h-grille")) return;
    var auj = iso(aujourdhui()), sNow = semaineDuJour(); if (semG == null) semG = sNow;
    var lundi = new Date(WK[semG] + "T00:00:00"), jours = [1, 2, 3, 4, 5].map(function (j) { var d = new Date(lundi); d.setDate(d.getDate() + j - 1); return d; });
    $("#h-sem").innerHTML = WK.map(function (w, i) { return '<button role="tab" data-sem="' + i + '" class="' + (i === semG ? "on" : "") + (i === sNow && auj >= WK[0] && auj <= CAL.fin ? " auj" : "") + '" aria-selected="' + (i === semG) + '">S' + (i + 1) + "</button>"; }).join("");
    var ven = jours[4];
    $("#h-titre").textContent = "Semaine " + (semG + 1) + ", du " + jours[0].getDate() + (jours[0].getMonth() !== ven.getMonth() ? " " + jours[0].toLocaleDateString("fr-BE", { month: "long" }) : "") + " au " + ven.getDate() + " " + ven.toLocaleDateString("fr-BE", { month: "long" });
    var maintenant = new Date(), hm = String(maintenant.getHours()).padStart(2, "0") + ":" + String(maintenant.getMinutes()).padStart(2, "0");
    var h = '<tr><th class="ph"></th>' + jours.map(function (d, k) {
      var m = sansCours(d), a = iso(d) === auj;
      return '<th class="' + (a ? "auj" : "") + '">' + HJ[k] + "<small>" + jjmm(d) + (a ? ", aujourd'hui" : "") + "</small></th>";
    }).join("") + "</tr>";
    PERS.forEach(function (q, p) {
      h += '<tr><td class="ph"><b>P' + (p + 1) + "</b>" + q[0] + "–" + q[1] + "</td>";
      jours.forEach(function (d, k) {
        var m = sansCours(d), a = iso(d) === auj, cl = a ? " dans-auj" : "";
        if (m) { // une seule case sur toute la journée, couleur du motif
          if (p === 0) { var mc = MesOutils.couleurMotif(m); h += '<td rowspan="' + PERS.length + '"><div class="gc jour-off' + cl + '" style="--gcol:' + mc[0] + ";--gtx:" + mc[1] + '"><b>' + esc(m) + "</b></div></td>"; }
          return;
        }
        var c = HORAIRE.filter(function (x) { return x.jour === k + 1 && persDe(x.debut) === p; })[0];
        if (!c) { h += '<td><div class="gc' + cl + '"></div></td>'; return; }
        var col = couleurCours(c), now = a && hm >= q[0] && hm < q[1];
        h += '<td><div class="gc full' + cl + (now ? " maintenant" : "") + '" style="--gcol:' + col[0] + ";--gtx:" + col[1] + '"><b>' + etiquette(c) + "</b>" + (c.local ? '<span class="gn">local ' + esc(c.local) + "</span>" : "") + (theme(c, d) ? '<span class="gn">' + esc(theme(c, d)) + "</span>" : "") + champVu(semG, k + 1, p, etiquette(c) + " " + HJ[k].toLowerCase()) + poseLecon(semG, k + 1, p, c) + "</div></td>";
      });
      h += "</tr>";
    });
    $("#h-grille").innerHTML = h; hauteursVu();
    // légende : les types de jours sans cours de mon calendrier
    var vus = {}, leg = (CAL.sansCours || []).map(function (x) { var c = MesOutils.couleurMotif(x.motif); if (vus[c[2]]) return ""; vus[c[2]] = 1; return '<span><i style="background:' + c[0] + '"></i>' + esc(c[2]) + "</span>"; }).join("");
    $("#h-leg-motifs").innerHTML = leg;
  }

  function editeur() {
    var box = $("#horaire-liste");
    var L = HORAIRE.slice().sort(tri);
    box.innerHTML = L.length ? "" : '<p class="note">Pas encore de cours.</p>';
    L.forEach(function (c) {
      var r = document.createElement("div"); r.className = "ligne-horaire";
      r.innerHTML = '<select data-h="jour" aria-label="Jour">' + [1, 2, 3, 4, 5].map(function (n) { return '<option value="' + n + '"' + (c.jour === n ? " selected" : "") + ">" + JOURS[n] + "</option>"; }).join("") + "</select>" +
        '<input type="time" data-h="debut" value="' + esc(c.debut) + '" aria-label="Début">' +
        '<input type="time" data-h="fin" value="' + esc(c.fin) + '" aria-label="Fin">' +
        '<select data-h="classe" aria-label="Classe">' + CLASSES.concat(CLASSES.indexOf(c.classe) < 0 && c.classe ? [c.classe] : []).map(function (n) { return "<option" + (c.classe === n ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</select>" +
        '<select data-h="matiere" aria-label="Cours"><option value="">Cours…</option>' + MATIERES.concat(c.matiere && MATIERES.indexOf(c.matiere) < 0 ? [c.matiere] : []).map(function (n) { return "<option" + (c.matiere === n ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</select>" +
        '<input data-h="local" value="' + esc(c.local) + '" placeholder="Local" aria-label="Local">' +
        '<button class="petit-bouton" data-suppr aria-label="Retirer ce cours">×</button>';
      r.addEventListener("change", function (e) { var k = e.target.dataset.h; if (!k) return; c[k] = k === "jour" ? +e.target.value : e.target.value; sauver(); });
      r.querySelector("[data-suppr]").addEventListener("click", function () { HORAIRE = HORAIRE.filter(function (x) { return x !== c; }); sauver(); editeur(); });
      box.appendChild(r);
    });
  }
  /* ---------- Ce que je vois en classe (thème par matière et par période) ---------- */
  function editeurProg() {
    var box = $("#prog-liste"); if (!box) return;
    var L = PROG.slice().sort(function (a, b) { return a.du < b.du ? -1 : 1; });
    box.innerHTML = L.length ? "" : '<p class="note">Aucun thème pour l\'instant.</p>';
    L.forEach(function (g) {
      var r = document.createElement("div"); r.className = "ligne-prog";
      r.innerHTML = '<input type="date" data-g="du" value="' + esc(g.du) + '" aria-label="Du"><input type="date" data-g="au" value="' + esc(g.au || g.du) + '" aria-label="Au">' +
        '<select data-g="matiere" aria-label="Cours">' + MATIERES.concat(g.matiere && MATIERES.indexOf(g.matiere) < 0 ? [g.matiere] : []).map(function (n) { return "<option" + (g.matiere === n ? " selected" : "") + ">" + esc(n) + "</option>"; }).join("") + "</select>" +
        '<input data-g="texte" value="' + esc(g.texte) + '" placeholder="Histoire, moment clé 3" aria-label="Thème"><button class="petit-bouton" data-suppr aria-label="Retirer ce thème">×</button>';
      r.addEventListener("change", function (e) { var k = e.target.dataset.g; if (!k) return; g[k] = e.target.value; if (k === "du" && (!g.au || g.au < g.du)) g.au = g.du; sauverProg(); editeurProg(); });
      r.querySelector("[data-suppr]").addEventListener("click", function () { PROG = PROG.filter(function (x) { return x !== g; }); sauverProg(); editeurProg(); });
      box.appendChild(r);
    });
  }
  function sauverProg() {
    MesDonnees.doc("commun/programme").set({ list: PROG }).then(function () { $("#horaire-etat").textContent = "Enregistré."; coursDuJour(); grille(); }).catch(function () { $("#horaire-etat").textContent = "Échec de l'enregistrement."; });
  }
  /* ---------- Jours sans cours ---------- */
  function editeurSans() {
    var box = $("#sans-liste");
    var L = (CAL.sansCours || []).slice().sort(function (a, b) { return a.du < b.du ? -1 : 1; });
    box.innerHTML = L.length ? "" : '<p class="note">Aucun pour l\'instant.</p>';
    L.forEach(function (s) {
      var r = document.createElement("div"); r.className = "ligne-sans";
      r.innerHTML = '<input type="date" data-s="du" value="' + esc(s.du) + '" aria-label="Du">' +
        '<input type="date" data-s="au" value="' + esc(s.au || s.du) + '" aria-label="Au">' +
        '<input data-s="motif" value="' + esc(s.motif) + '" placeholder="Pourquoi ? (formation…)" aria-label="Motif">' +
        '<button class="petit-bouton" data-suppr aria-label="Retirer">×</button>';
      r.addEventListener("change", function (e) { var k = e.target.dataset.s; if (!k) return; s[k] = e.target.value; if (k === "du" && (!s.au || s.au < s.du)) s.au = s.du; sauverCal(); editeurSans(); });
      r.querySelector("[data-suppr]").addEventListener("click", function () { CAL.sansCours = CAL.sansCours.filter(function (x) { return x !== s; }); sauverCal(); editeurSans(); });
      box.appendChild(r);
    });
  }
  var tc = null;
  function sauverCal() {
    clearTimeout(tc);
    tc = setTimeout(function () {
      MesDonnees.doc("commun/calendrier").set(CAL).then(function () { $("#horaire-etat").textContent = "Enregistré."; coursDuJour(); grille(); }).catch(function () { $("#horaire-etat").textContent = "Échec de l'enregistrement."; });
    }, 300);
  }

  var t = null;
  function sauver() {
    clearTimeout(t);
    t = setTimeout(function () {
      MesDonnees.doc("commun/horaire").set({ cours: HORAIRE }).then(function () { $("#horaire-etat").textContent = "Enregistré."; coursDuJour(); grille(); }).catch(function () { $("#horaire-etat").textContent = "Échec de l'enregistrement."; });
    }, 300);
  }

  // Retour arrière depuis Leçons ou Suivi : je relis mes données
  function recharger() { return charger().then(function () { coursDuJour(); grille(); presences(); editeur(); editeurProg(); editeurSans(); }); }
  addEventListener("pageshow", function (e) { if (e.persisted) recharger(); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && !document.querySelector("#cours-jour input:focus, #cours-jour select:focus, input:focus, textarea:focus")) recharger(); });
  // Après un import (sauvegarde ou fichier d'horaire), j'affiche tout de suite les nouvelles données
  window.Aujourdhui = { recharger: recharger };
  // Synchro : rien ne bouge sous mes doigts (note en attente, fenêtre ou plan ouvert)
  MaSynchro.occupe = function () { var p = $("#plan"); return Object.keys(vuAttente).length > 0 || (dlg && dlg.open) || (p && !p.hidden); };
  addEventListener("mesdonnees-synchro", function () { recharger(); if (window.MonAgenda) MonAgenda.recharger(); });

  document.addEventListener("DOMContentLoaded", async function () {
    await charger();
    coursDuJour(); grille(); presences(); brancherPres(); editeur(); editeurProg(); editeurSans();
    $("#h-sem").addEventListener("click", function (e) { var b = e.target.closest("[data-sem]"); if (!b) return; semG = +b.dataset.sem; grille(); });
    setInterval(function () { coursDuJour(); grille(); }, 60000); // la période en cours avance toute seule
    // Coller mon horaire : le texte (JSON) que Claude m'a donné, ou un fichier de sauvegarde
    $("#h-coller").addEventListener("click", function () { var c = $("#coller"); c.hidden = !c.hidden; if (!c.hidden) $("#coller-texte").focus(); });
    var confirme = false;
    $("#coller-ok").addEventListener("click", function () {
      var j, etat = $("#horaire-etat");
      try { j = JSON.parse($("#coller-texte").value.trim()); } catch (e) { etat.textContent = "Je ne reconnais pas ce texte : il faut le copier en entier."; return; }
      if (j && j.docs) j = { cours: ((j.docs["commun/horaire"] || {}).d || {}).cours, calendrier: (j.docs["commun/calendrier"] || {}).d };
      if (!j || !Array.isArray(j.cours) || !j.cours.length) { etat.textContent = "Je ne trouve pas de cours dans ce texte."; return; }
      if (HORAIRE.length && !confirme) { confirme = true; $("#coller-ok").textContent = "Oui, remplacer mes " + HORAIRE.length + " cours"; return; }
      confirme = false; $("#coller-ok").textContent = "Charger";
      var envoi = [MesDonnees.doc("commun/horaire").set({ cours: j.cours })];
      if (j.calendrier) envoi.push(MesDonnees.doc("commun/calendrier").set(j.calendrier));
      Promise.all(envoi).then(function () {
        $("#coller-texte").value = ""; $("#coller").hidden = true;
        return recharger();
      }).then(function () { etat.textContent = "Horaire chargé : " + HORAIRE.length + " cours, " + (CAL.sansCours || []).length + " jours sans cours."; })
        .catch(function () { etat.textContent = "Échec de l'enregistrement."; });
    });
    // Lien « #horaire=… » que Claude m'a donné : je propose de charger l'horaire en un geste.
    // Les données sont dans le lien lui-même (après #), jamais envoyées au serveur ni écrites dans le code.
    var m = /^#horaire=([A-Za-z0-9_-]+)$/.exec(location.hash);
    if (m) {
      try {
        var b = atob(m[1].replace(/-/g, "+").replace(/_/g, "/")), u = new Uint8Array(b.length);
        for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
        var lu = JSON.parse(new TextDecoder().decode(u));
        $("#horaire").open = true; $("#coller").hidden = false;
        $("#coller-texte").value = JSON.stringify(lu);
        $("#horaire-etat").textContent = "Mon horaire est prêt (" + (lu.cours || []).length + " cours) : je touche Charger.";
        $("#horaire").scrollIntoView({ block: "start" });
      } catch (e) { $("#horaire-etat").textContent = "Ce lien d'horaire est incomplet."; }
      history.replaceState(null, "", location.pathname + location.search);
    }
    // Lien « #listes=… » : listes d'élèves dans le lien lui-même (jamais dans le code), je les charge d'un geste
    var ml = /^#listes=([A-Za-z0-9_-]+)$/.exec(location.hash);
    if (ml) {
      try {
        var bl = atob(ml[1].replace(/-/g, "+").replace(/_/g, "/")), ul = new Uint8Array(bl.length);
        for (var j = 0; j < bl.length; j++) ul[j] = bl.charCodeAt(j);
        var ll = JSON.parse(new TextDecoder().decode(ul)), ok = {};
        Object.keys(ll).forEach(function (k) { if (Array.isArray(ll[k]) && ll[k].length) ok[k] = ll[k].map(String); });
        if (Object.keys(ok).length) { prLien = ok; presences(); $("#presences").scrollIntoView({ block: "start" }); }
      } catch (e) {}
      history.replaceState(null, "", location.pathname + location.search);
    }
    var mc = /^#config=([A-Za-z0-9_-]+)$/.exec(location.hash);
    if (mc) {
      try {
        var bc = atob(mc[1].replace(/-/g, "+").replace(/_/g, "/")), uc = new Uint8Array(bc.length);
        for (var q = 0; q < bc.length; q++) uc[q] = bc.charCodeAt(q);
        var jc = JSON.parse(new TextDecoder().decode(uc)), parts = [];
        if (jc.horaire && jc.horaire.cours) parts.push("horaire (" + jc.horaire.cours.length + " cours)");
        if (jc.listes) parts.push(Object.keys(jc.listes).map(function (k) { return k + " (" + jc.listes[k].length + ")"; }).join(", "));
        if (jc.profils) parts.push("repères pour " + Object.keys(jc.profils).join(", "));
        if (jc.plans !== false) parts.push("un plan de classe par classe");
        prConfig = { data: jc, resume: parts.join(", ") }; presences(); $("#presences").scrollIntoView({ block: "start" });
      } catch (e) {}
      history.replaceState(null, "", location.pathname + location.search);
    }
    // Horaire vide : j'ouvre directement la carte pour l'encoder ou le coller
    if (!HORAIRE.length) $("#horaire").open = true;
    $("#s-ajouter").addEventListener("click", function () {
      var k = iso(aujourdhui());
      CAL.sansCours = (CAL.sansCours || []).concat([{ id: "s" + Date.now(), du: k, au: k, motif: "" }]);
      sauverCal(); editeurSans();
    });
    $("#p-ajouter").addEventListener("click", function () {
      var k = iso(aujourdhui()); PROG.push({ id: "g" + Date.now(), du: k < CAL.debut ? CAL.debut : k, au: k < CAL.debut ? CAL.debut : k, matiere: "FHG", texte: "" }); sauverProg(); editeurProg();
    });
    $("#h-ajouter").addEventListener("click", function () {
      var der = HORAIRE.slice().sort(tri).pop();
      HORAIRE.push({ id: "h" + Date.now(), jour: der ? der.jour : 1, debut: der ? der.fin : "08:15", fin: "", classe: CLASSES[0] || "", matiere: der ? der.matiere || "" : "", local: "" });
      sauver(); editeur();
    });
  });
})();
