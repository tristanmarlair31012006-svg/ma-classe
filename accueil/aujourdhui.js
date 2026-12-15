/* ==========================================================
   Page « Aujourd'hui » : mes cours du jour, la leçon à projeter,
   les cours à noter dans mon Suivi, et mon horaire.
   Données (sur l'appareil) :
   - "commun/horaire"  : { cours: [{ id, jour (1 = lundi … 5 = vendredi), debut "08:20", fin "09:10", classe "1D", matiere "FHGS", local "B12" }] }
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
  var MATIERES = ["FHGS", "FES", "DASPA"];
  var HORAIRE = [], CLASSES = [], DERNIERES = {}, LECONS_SUIVI = [], LECONS = [];
  var CL_FULL = [], PRES = {}, prOuvert = {}, prChoix = null, prTimer = null, prLien = null;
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
  function etiquette(c) { return esc(c.classe) + (c.matiere && c.matiere !== c.classe ? " " + esc(c.matiere) : ""); }

  async function charger() {
    try {
      // Copies : les données lues sont figées
      var h = await MesDonnees.doc("commun/horaire").get(); HORAIRE = h.exists ? JSON.parse(JSON.stringify(h.data().cours || [])) : [];
      var k = await MesDonnees.doc("commun/calendrier").get();
      if (k.exists) { var o = JSON.parse(JSON.stringify(k.data() || {})); CAL = { debut: o.debut || CAL.debut, fin: o.fin || CAL.fin, sansCours: o.sansCours || [] }; }
      var c = await MesDonnees.doc("meta/classes").get(); CL_FULL = c.exists ? JSON.parse(JSON.stringify(c.data().list || [])) : []; CLASSES = CL_FULL.map(function (x) { return x.nom; });
      var pr = await MesDonnees.doc("presences/" + iso(aujourdhui())).get(); PRES = pr.exists ? JSON.parse(JSON.stringify(pr.data() || {})) : {};
      if (!CLASSES.length) CLASSES = ["1D", "1E", "DASPA"];
      var d = await MesDonnees.doc("meta/dernieres").get(); DERNIERES = d.exists ? d.data() || {} : {};
      var s = await MesDonnees.doc("carnet/lecons").get(); LECONS_SUIVI = s.exists ? (s.data().v || []) : [];
      LECONS = (await MesDonnees.collection("lecons").get()).map(function (x) { var o = x.data() || {}; return { id: x.id, titre: o.titre }; });
    } catch (e) { HORAIRE = []; }
  }

  // Une fiche « Mes leçons » existe-t-elle déjà pour cette classe et cette date ?
  function dejaNote(classe, d) { var k = jjmm(d); return LECONS_SUIVI.some(function (l) { return l.classe === classe && String(l.date || "").slice(0, 5) === k; }); }

  function lienProjeter(classe) {
    var der = DERNIERES[classe];
    if (!der || !LECONS.some(function (l) { return l.id === der.id; })) return '<a class="petit-bouton" href="/lecons/">Choisir une leçon</a>';
    var q = new URLSearchParams({ lecon: der.id, page: String(der.page || 1), classe: classe });
    return '<a class="petit-bouton plein" href="/lecons/?' + q + '">' + MesOutils.icone("lecons") + 'Projeter « ' + esc((der.titre || "").slice(0, 30)) + ' » p.' + (der.page || 1) + "</a>";
  }

  // Ouvre mon Suivi sur une fiche « Mes leçons » préremplie (classe, date, dernière leçon projetée)
  function lienNoter(classe, d) {
    var der = DERNIERES[classe], q = new URLSearchParams({ noter: "1", classe: classe, date: d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0") });
    if (der && LECONS.some(function (l) { return l.id === der.id; })) { q.set("lecon", der.id); q.set("titre", der.titre || "Leçon"); }
    else q.set("titre", "Cours du " + jjmm(d));
    return "/suivi/?" + q;
  }

  function coursDuJour() {
    var d = aujourdhui(), j = d.getDay(), box = $("#cours-jour");
    var titre = JOURS[j].charAt(0).toUpperCase() + JOURS[j].slice(1) + " " + jjmm(d);
    if (!HORAIRE.length) { box.innerHTML = '<h2>Mes cours du jour</h2><p class="note">J\'encode mon horaire une fois (plus bas, « Mon horaire ») et mes cours apparaîtront ici chaque jour.</p>'; return; }
    var L = HORAIRE.filter(function (c) { return c.jour === j; }).sort(tri);
    var html = "<h2>Mes cours · <span style=\"font-weight:400;color:var(--gris)\">" + esc(titre) + "</span></h2>";
    var motif = sansCours(d);
    if (motif) { html += '<p class="note">Pas de cours : <b>' + esc(motif) + "</b>.</p>"; L = []; }
    else if (!L.length) html += '<p class="note">Pas de cours aujourd\'hui.</p>';
    var maintenant = new Date(), minNow = maintenant.getHours() * 60 + maintenant.getMinutes(), estAujourdhui = d.toDateString() === new Date(new Date().setHours(0, 0, 0, 0)).toDateString();
    L.forEach(function (c) {
      var fini = estAujourdhui && minutes(c.fin) && minNow > minutes(c.fin), enCours = estAujourdhui && minNow >= minutes(c.debut) && minNow <= minutes(c.fin);
      html += '<div class="cours' + (enCours ? " en-cours" : "") + (fini ? " fini" : "") + '">' +
        '<div class="heure">' + esc(c.debut) + "<span>" + esc(c.fin) + "</span></div>" +
        '<div class="quoi"><b>' + esc(c.classe) + "</b>" + (c.matiere ? " " + esc(c.matiere) : "") + (c.local ? ' <span class="note">· local ' + esc(c.local) + "</span>" : "") + (enCours ? ' <span class="badge">· en cours</span>' : "") + "</div>" +
        '<div class="actions">' + lienProjeter(c.classe) +
        (dejaNote(c.classe, d) ? '<span class="note">✓ noté</span>' : '<a class="petit-bouton" href="' + lienNoter(c.classe, d) + '">Noter</a>') + "</div></div>";
    });
    // Cours des 7 derniers jours de stage pas encore notés dans mon Suivi
    var manque = [];
    for (var k = 1; k <= 7; k++) {
      var dd = new Date(d.getTime() - k * 864e5);
      if (!enStage(dd) || sansCours(dd)) continue;
      HORAIRE.filter(function (c) { return c.jour === dd.getDay(); }).forEach(function (c) {
        if (!dejaNote(c.classe, dd) && !manque.some(function (m) { return m.classe === c.classe && m.d.getTime() === dd.getTime(); })) manque.push({ classe: c.classe, lib: etiquette(c), d: dd });
      });
    }
    if (manque.length) html += '<h3 class="a-noter">À noter dans mon Suivi</h3><p class="note">' + manque.map(function (m) { return m.lib + " (" + JOURS[m.d.getDay()] + " " + jjmm(m.d) + ")"; }).join(" · ") + ' · <a href="/suivi/#les">Ouvrir Mes leçons</a></p>';
    box.innerHTML = html;
  }

  /* ---------- Présences du jour (sous l'horaire) ----------
     Noms : liste d'élèves de chaque classe ("meta/classes", la même que le tirage au sort de Leçons), gardée sur l'appareil, jamais dans le code.
     Présences : "presences/AAAA-MM-JJ" = { <cours>: { c: classe, fait: true, a: [absents], r: [en retard] } } ; tout élève non listé est présent. */
  function elevesDe(classe) { var c = CL_FULL.filter(function (x) { return x.nom === classe; })[0]; return c && Array.isArray(c.eleves) ? c.eleves : []; }
  function coursPres() {
    var d = aujourdhui(); if (sansCours(d)) return [];
    return HORAIRE.filter(function (c) { return c.jour === d.getDay(); }).sort(tri).map(function (c) { return { cle: c.id || (c.classe + "-" + c.debut), classe: c.classe, lib: etiquette(c), heure: c.debut + "–" + c.fin }; });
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
  function presences() {
    var box = $("#presences"); if (!box) return;
    var d = aujourdhui(), L = coursPres(), html = '<div class="pr-tete"><h2 style="margin:0">Présences · ' + JOURS[d.getDay()] + " " + jjmm(d) + '</h2><button class="petit-bouton" data-plan="' + esc(L.length ? L[0].classe : prChoix || "") + '" style="margin-left:auto">Plan de classe</button></div>';
    if (prLien) html += '<div class="pr-cours"><p><b>Listes d\'élèves prêtes :</b> ' + Object.keys(prLien).map(function (k) { return esc(k) + " (" + prLien[k].length + ")"; }).join(", ") + '.</p><div class="pr-actions"><button class="petit-bouton plein" data-prlien="1">Charger les listes</button><button class="petit-bouton" data-prlienno="1">Ignorer</button></div></div>';
    if (!L.length) {
      var tous = CLASSES.length ? CLASSES : [];
      html += '<p class="note">Pas de cours dans mon horaire aujourd\'hui. Je peux quand même prendre les présences d\'une classe :</p><div class="pr-chips">' +
        tous.map(function (n) { return '<button class="petit-bouton' + (prChoix === n ? " on" : "") + '" data-prclasse="' + esc(n) + '">' + esc(n) + "</button>"; }).join("") + "</div>";
      if (prChoix) L = [{ cle: "libre-" + prChoix, classe: prChoix, lib: esc(prChoix), heure: "" }];
    }
    L.forEach(function (c) {
      var noms = elevesDe(c.classe), P = PRES[c.cle] || { c: c.classe, a: [], r: [] }, a = P.a || [], r = P.r || [];
      html += '<div class="pr-cours" data-cle="' + esc(c.cle) + '" data-classe="' + esc(c.classe) + '"><div class="pr-tete"><b>' + (c.heure ? esc(c.heure) + " · " : "") + c.lib + "</b>" +
        (P.fait ? '<span class="note">✓ faite</span>' : "") +
        (noms.length ? '<span class="pr-compte">' + (noms.length - a.length - r.length) + " présent" + (noms.length - a.length - r.length > 1 ? "s" : "") + " · " + a.length + " absent" + (a.length > 1 ? "s" : "") + " · " + r.length + " retard" + (r.length > 1 ? "s" : "") + "</span>" : "") + "</div>";
      if (!noms.length || prOuvert[c.classe]) {
        html += '<div class="pr-coller"><p class="note">' + (noms.length ? "Je modifie la liste de " : "Je colle la liste des élèves de ") + "<b>" + esc(c.classe) + "</b> (un nom par ligne). Elle sert aussi au tirage au sort de Leçons.</p>" +
          '<textarea rows="8" spellcheck="false" aria-label="Élèves de ' + esc(c.classe) + '">' + esc(noms.join("\n")) + '</textarea><div class="pr-actions"><button class="petit-bouton plein" data-prenreg="' + esc(c.classe) + '">Enregistrer la liste</button>' + (noms.length ? '<button class="petit-bouton" data-prferme="' + esc(c.classe) + '">Annuler</button>' : "") + "</div></div>";
      } else {
        html += '<ul class="pr-liste">' + noms.map(function (n) {
          var e = a.indexOf(n) >= 0 ? "a" : r.indexOf(n) >= 0 ? "r" : "p";
          return '<li><button class="pr-el" data-e="' + e + '" data-nom="' + esc(n) + '" aria-label="' + esc(n) + " : " + (e === "a" ? "absent" : e === "r" ? "en retard" : "présent") + '"><span>' + esc(n) + '</span><span class="pr-m">' + (e === "a" ? "✗ absent" : e === "r" ? "◷ retard" : "✓") + "</span></button></li>";
        }).join("") + '</ul><div class="pr-actions"><button class="petit-bouton plein" data-prtous="1">Tout le monde est présent</button><button class="petit-bouton" data-prraz="1">Remettre à zéro</button><button class="petit-bouton" data-prliste="' + esc(c.classe) + '">Modifier la liste</button></div>' +
          '<div class="pr-actions"><button class="petit-bouton" data-plan="' + esc(c.classe) + '">Plan de classe ' + esc(c.classe) + '</button></div><p class="note">Je touche un nom : absent, puis en retard, puis présent à nouveau.</p>';
      }
      html += "</div>";
    });
    if (L.length && L.some(function (c) { return !elevesDe(c.classe).length; })) html += '<details class="pr-coller"' + (L.every(function (c) { return !elevesDe(c.classe).length; }) ? " open" : "") + '><summary class="note">Coller les listes de plusieurs classes d\'un coup</summary><p class="note">Une ligne « 1D : » (ou juste le nom de la classe) avant chaque liste de noms.</p><textarea id="pr-multi" rows="8" spellcheck="false"></textarea><div class="pr-actions"><button class="petit-bouton plein" data-prmulti="1">Enregistrer les listes</button></div></details>';
    box.innerHTML = html;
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
  function brancherPres() {
    var box = $("#presences"); if (!box) return;
    box.addEventListener("click", function (e) {
      var cours = e.target.closest(".pr-cours"), t;
      if ((t = e.target.closest("[data-plan]"))) {
        var ab = {}, cl = t.dataset.plan; Object.keys(PRES).forEach(function (k) { var P = PRES[k]; if (P && P.c === cl) { (P.a || []).forEach(function (n) { ab[n] = "a"; }); (P.r || []).forEach(function (n) { if (!ab[n]) ab[n] = "r"; }); } });
        if (window.PlanClasse) PlanClasse.ouvrir(cl, ab); return;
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
        P.fait = true; ecrirePres(); presences();
      }
    });
  }

  /* ---------- Mon horaire ---------- */
  /* ---------- Mon horaire en grille, comme dans mon Suivi (semaines S1 → S14, périodes P1 → P9) ---------- */
  var PERS = [["08:15", "09:05"], ["09:05", "09:55"], ["10:10", "11:00"], ["11:00", "11:50"], ["11:50", "12:40"], ["12:40", "13:30"], ["13:30", "14:20"], ["14:20", "15:10"], ["15:10", "15:55"]];
  var WK = ["2027-01-04", "2027-01-11", "2027-01-18", "2027-01-25", "2027-02-01", "2027-02-08", "2027-02-15", "2027-03-08", "2027-03-15", "2027-03-22", "2027-03-29", "2027-04-05", "2027-04-12", "2027-04-19"];
  var MATC = { FHGS: ["#c95b7a", "#fff"], FES: ["#5b7bc4", "#fff"], DASPA: ["#e3a05a", "#2a1f35"] };
  var HJ = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"], semG = null;
  function persDe(debut) { return PERS.findIndex(function (q) { return q[0] <= debut && debut < q[1]; }); }
  function semaineDuJour() { var k = iso(aujourdhui()), r = 0; WK.forEach(function (w, i) { if (k >= w) r = i; }); return r; }
  function grille() {
    if (!$("#h-grille")) return;
    var auj = iso(aujourdhui()), sNow = semaineDuJour(); if (semG == null) semG = sNow;
    var lundi = new Date(WK[semG] + "T00:00:00"), jours = [1, 2, 3, 4, 5].map(function (j) { var d = new Date(lundi); d.setDate(d.getDate() + j - 1); return d; });
    $("#h-sem").innerHTML = WK.map(function (w, i) { return '<button role="tab" data-sem="' + i + '" class="' + (i === semG ? "on" : "") + (i === sNow && auj >= WK[0] && auj <= CAL.fin ? " auj" : "") + '" aria-selected="' + (i === semG) + '">S' + (i + 1) + "</button>"; }).join("");
    var ven = jours[4];
    $("#h-titre").textContent = "Semaine " + (semG + 1) + " · du " + jjmm(jours[0]) + " au " + jjmm(ven);
    var maintenant = new Date(), hm = String(maintenant.getHours()).padStart(2, "0") + ":" + String(maintenant.getMinutes()).padStart(2, "0");
    var h = '<tr><th class="ph"></th>' + jours.map(function (d, k) {
      var m = sansCours(d), a = iso(d) === auj;
      return '<th class="' + (a ? "auj" : "") + '">' + HJ[k] + "<small>" + jjmm(d) + (a ? " · aujourd'hui" : "") + (m ? " · " + esc(m) : "") + "</small></th>";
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
        var col = MATC[c.matiere] || MATC[c.classe] || ["#8b87a6", "#fff"], now = a && hm >= q[0] && hm < q[1];
        h += '<td><div class="gc full' + cl + (now ? " maintenant" : "") + '" style="--gcol:' + col[0] + ";--gtx:" + col[1] + '"><b>' + etiquette(c) + "</b>" + (c.local ? '<span class="gn">local ' + esc(c.local) + "</span>" : "") + "</div></td>";
      });
      h += "</tr>";
    });
    $("#h-grille").innerHTML = h;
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
  function recharger() { return charger().then(function () { coursDuJour(); grille(); presences(); editeur(); editeurSans(); }); }
  addEventListener("pageshow", function (e) { if (e.persisted) recharger(); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && !document.querySelector("#cours-jour input:focus, #cours-jour select:focus, input:focus, textarea:focus")) recharger(); });
  // Après un import (sauvegarde ou fichier d'horaire), j'affiche tout de suite les nouvelles données
  window.Aujourdhui = { recharger: recharger };

  document.addEventListener("DOMContentLoaded", async function () {
    await charger();
    coursDuJour(); grille(); presences(); brancherPres(); editeur(); editeurSans();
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
    // Horaire vide : j'ouvre directement la carte pour l'encoder ou le coller
    if (!HORAIRE.length) $("#horaire").open = true;
    $("#s-ajouter").addEventListener("click", function () {
      var k = iso(aujourdhui());
      CAL.sansCours = (CAL.sansCours || []).concat([{ id: "s" + Date.now(), du: k, au: k, motif: "" }]);
      sauverCal(); editeurSans();
    });
    $("#h-ajouter").addEventListener("click", function () {
      var der = HORAIRE.slice().sort(tri).pop();
      HORAIRE.push({ id: "h" + Date.now(), jour: der ? der.jour : 1, debut: der ? der.fin : "08:15", fin: "", classe: CLASSES[0] || "", matiere: der ? der.matiere || "" : "", local: "" });
      sauver(); editeur();
    });
  });
})();
