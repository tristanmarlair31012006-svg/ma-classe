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
  var HORAIRE = [], CLASSES = [], DERNIERES = {}, LECONS_SUIVI = [], LECONS = [], SEQUENCES = [];
  var ETAPES_CLES = ["feuille", "dossier", "corrige", "struct", "num", "fiche"];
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
  function etiquette(c) { return esc(c.classe) + (c.matiere ? " " + esc(c.matiere) : ""); }

  async function charger() {
    try {
      // Copies : les données lues sont figées
      var h = await MesDonnees.doc("commun/horaire").get(); HORAIRE = h.exists ? JSON.parse(JSON.stringify(h.data().cours || [])) : [];
      var k = await MesDonnees.doc("commun/calendrier").get();
      if (k.exists) { var o = JSON.parse(JSON.stringify(k.data() || {})); CAL = { debut: o.debut || CAL.debut, fin: o.fin || CAL.fin, sansCours: o.sansCours || [] }; }
      var c = await MesDonnees.doc("meta/classes").get(); CLASSES = c.exists ? (c.data().list || []).map(function (x) { return x.nom; }) : [];
      if (!CLASSES.length) CLASSES = ["1D", "1E", "DASPA"];
      var d = await MesDonnees.doc("meta/dernieres").get(); DERNIERES = d.exists ? d.data() || {} : {};
      var s = await MesDonnees.doc("carnet/lecons").get(); LECONS_SUIVI = s.exists ? (s.data().v || []) : [];
      var q = await MesDonnees.doc("carnet/sequences").get(); SEQUENCES = q.exists ? JSON.parse(JSON.stringify(q.data().v || [])) : [];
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

  /* ---------- Mes classes : séquences et leçons par classe ---------- */
  function mesClasses() {
    var box = $("#mes-classes"); if (!box) return;
    var noms = CLASSES.slice();
    [].concat(HORAIRE, SEQUENCES, LECONS_SUIVI).forEach(function (x) { if (x && x.classe && noms.indexOf(x.classe) < 0) noms.push(x.classe); });
    box.innerHTML = noms.map(function (nom) {
      var seqs = SEQUENCES.filter(function (q) { return q.classe === nom; });
      var lecs = LECONS_SUIVI.filter(function (l) { return l.classe === nom; });
      var finies = seqs.filter(function (q) { return ETAPES_CLES.every(function (k) { return q.etapes && q.etapes[k]; }); }).length;
      var faites = seqs.reduce(function (n, q) { return n + ETAPES_CLES.filter(function (k) { return q.etapes && q.etapes[k]; }).length; }, 0);
      var pct = seqs.length ? Math.round(faites / (seqs.length * ETAPES_CLES.length) * 100) : 0;
      return '<a class="classe" href="/suivi/#seq">' +
        '<b class="nom">' + esc(nom) + "</b>" +
        '<span class="chiffres"><span><b>' + seqs.length + "</b> séquence" + (seqs.length > 1 ? "s" : "") + "</span>" +
        "<span><b>" + lecs.length + "</b> leçon" + (lecs.length > 1 ? "s" : "") + "</span></span>" +
        (seqs.length ? '<span class="barre" role="img" aria-label="' + pct + ' % des étapes faites"><i style="width:' + pct + '%"></i></span><span class="note">' + finies + " terminée" + (finies > 1 ? "s" : "") + " · " + pct + " % des étapes</span>" : '<span class="note">Pas encore de séquence</span>') +
        "</a>";
    }).join("");
  }

  /* ---------- Mon horaire ---------- */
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
      MesDonnees.doc("commun/calendrier").set(CAL).then(function () { $("#horaire-etat").textContent = "Enregistré."; coursDuJour(); }).catch(function () { $("#horaire-etat").textContent = "Échec de l'enregistrement."; });
    }, 300);
  }

  var t = null;
  function sauver() {
    clearTimeout(t);
    t = setTimeout(function () {
      MesDonnees.doc("commun/horaire").set({ cours: HORAIRE }).then(function () { $("#horaire-etat").textContent = "Enregistré."; coursDuJour(); }).catch(function () { $("#horaire-etat").textContent = "Échec de l'enregistrement."; });
    }, 300);
  }

  // Retour arrière depuis Leçons ou Suivi : je relis mes données
  function recharger() { return charger().then(function () { coursDuJour(); mesClasses(); editeur(); editeurSans(); }); }
  addEventListener("pageshow", function (e) { if (e.persisted) recharger(); });
  // Après un import (sauvegarde ou fichier d'horaire), j'affiche tout de suite les nouvelles données
  window.Aujourdhui = { recharger: recharger };

  document.addEventListener("DOMContentLoaded", async function () {
    await charger();
    coursDuJour(); mesClasses(); editeur(); editeurSans();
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
