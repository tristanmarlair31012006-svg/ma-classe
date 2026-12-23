/* ==========================================================
   Mémoire – suivi du mémoire (master, HECh / ULiège)
   Le planning vient du planning recalé le 15 décembre 2026.
   Ce que je coche est gardé sur cet appareil (MesDonnees, doc "memoire-plan/etat").
   ========================================================== */
(function () {
  "use strict";

  var QUESTION = "Comment des élèves de DASPA vivent-ils des activités d'apprentissage en sciences humaines qui s'appuient sur leurs origines et leurs parcours, et à quelles conditions ces activités deviennent-elles une ressource pour apprendre ?";
  var DEPOT = "2027-05-31";

  var PHASES = [
    { id: "A", nom: "Avant le stage", court: "A. Avant", debut: "2026-12-15", fin: "2027-01-03",
      objectif: "Arriver le 4 janvier avec la problématique écrite et de quoi récolter des données dès la première semaine.",
      taches: [
        ["a1", "Compléter et envoyer à M. Taillard la lettre à la direction et les autorisations des parents, avec la question sur l'IA et une demande de rendez-vous", "cette semaine"],
        ["a2", "Vérifier que le contrat mémoire est signé", "cette semaine"],
        ["a3", "Vérifier que le plan de collecte est déposé sur e-campus (séance 4)", "cette semaine"],
        ["a4", "Dicter le bloc 4 de l'introduction (ce qui me questionne)", "avant le 20/12"],
        ["a5", "Dicter le bloc 5 de l'introduction (pourquoi moi)", "avant le 20/12"],
        ["a6", "Dicter les concepts et leurs mots-clés en français et en anglais", "avant le 20/12"],
        ["a7", "Préparer les outils de terrain (modèle de journal, grille d'observation, codes anonymes)", "vacances"],
        ["a8", "Faire 4 à 5 fiches de lecture dictées", "vacances"]
      ] },
    { id: "B", nom: "Stage, semaines 1 à 6", court: "B. Stage 1–6", debut: "2027-01-04", fin: "2027-02-12",
      objectif: "Installer la confiance dans la classe, récolter les premières données et envoyer la v1 des cadres le 12 février.",
      taches: [
        ["b1", "Remettre la lettre à la direction et les autorisations aux familles via la référente DASPA, et recueillir l'accord oral des élèves", "semaine 1"],
        ["b2", "Récupérer les talons signés et attribuer un code à chaque élève", "semaine 2"],
        ["b3", "Mélanger les groupes, faciliter la communication et construire le climat de confiance, en le notant", "semaines 1 à 6"],
        ["b4", "Arriver à 10 ou 12 sources solides en fiches de lecture", "2 par semaine"],
        ["b5", "Dicter le cadre conceptuel, un concept par semaine", "semaines 3 à 5"],
        ["b6", "Dicter le cadre méthodologique", "semaine 6"],
        ["b7", "Assister à la séance 7 de ZENS4001", "février"],
        ["b8", "Envoyer la v1 du cadre conceptuel et du cadre méthodologique à M. Taillard", "12/02"],
        ["b9", "Pendant le congé de détente, intégrer les retours et faire valider le guide d'entretien", "15–26/02"]
      ] },
    { id: "C", nom: "Stage, semaines 7 à 12", court: "C. Stage 7–12", debut: "2027-03-01", fin: "2027-04-09",
      objectif: "Mener les activités qui s'appuient sur les origines et les parcours, et récolter le cœur des données.",
      taches: [
        ["c1", "Mener la séquence d'histoire et de géographie qui s'appuie sur les origines et les parcours, et garder les productions", "semaines 7 à 11"],
        ["c2", "Noter les mots exacts des élèves dans le journal de terrain", "chaque cours"],
        ["c3", "Venir à la séance 8 de ZENS4001 avec 2 ou 3 extraits et des thèmes provisoires", "mars"],
        ["c4", "Mener les entretiens, enregistrés seulement avec accord", "22/03 – 9/04"],
        ["c5", "Transcrire chaque entretien dans la semaine", "au fil de l'eau"]
      ] },
    { id: "D", nom: "Fin de stage et analyse", court: "D. Analyse", debut: "2027-04-12", fin: "2027-05-02",
      objectif: "Des thèmes organisés et appuyés par des extraits, et le titre définitif remis le 30 avril.",
      taches: [
        ["d1", "Derniers entretiens, retour aux élèves et remerciements à l'équipe", "semaines 13 et 14"],
        ["d2", "Faire l'analyse thématique, une dictée par thème", "12/04 – 2/05"],
        ["d3", "Remettre le titre définitif (144 caractères) et le formulaire d'encodage", "avant le 30/04"],
        ["d4", "Envoyer les résultats à M. Taillard", "vers le 2/05"]
      ] },
    { id: "E", nom: "Rédaction finale", court: "E. Rédaction", debut: "2027-05-03", fin: "2027-05-31",
      objectif: "Déposer le 31 mai avant 16 h 30. Une grande partie du texte existe déjà grâce aux dictées.",
      taches: [
        ["e1", "Dicter les résultats, la discussion, les limites et perspectives", "3–16/05"],
        ["e2", "Assister à la séance 9 de ZENS4001", "mai"],
        ["e3", "Dicter l'introduction finale et la conclusion", "3–16/05"],
        ["e4", "Relire tout, vérifier l'APA, la page de garde, la déclaration d'authenticité, les annexes et la table des matières", "17–28/05"],
        ["e5", "Dernière rencontre avec M. Taillard", "avant le 28/05"],
        ["e6", "Déposer à la bibliothèque (exemplaires et version informatique)", "31/05"]
      ] },
    { id: "F", nom: "Après le dépôt", court: "F. Après", debut: "2027-06-01", fin: "2027-06-30",
      objectif: "Présenter les résultats à l'équipe, puis soutenir.",
      taches: [
        ["f1", "Présenter les résultats à l'équipe de l'Athénée (obligatoire et évalué)", "avant la soutenance"],
        ["f2", "Préparer la soutenance, avec l'usage de l'IA indiqué sur le support", "juin"]
      ] }
  ];
  var DETENTE = { nom: "Congé de détente", court: "Détente", debut: "2027-02-15", fin: "2027-02-26" };

  var ECHEANCES = [
    ["2027-01-04", "Début du stage long"],
    ["2027-01-15", "Autorisations récoltées"],
    ["2027-02-12", "V1 du cadre conceptuel et du cadre méthodologique à M. Taillard"],
    ["2027-04-23", "Fin du stage long"],
    ["2027-04-30", "Titre définitif et formulaire d'encodage"],
    ["2027-05-31", "Dépôt du mémoire, avant 16 h 30"],
    ["2027-06-15", "Soutenance, date à confirmer (juin)"]
  ];

  var STATUTS = ["À faire", "Dictée", "Mis en forme", "Relu", "Chez le promoteur", "Validé"];
  var PARTIES = [
    ["intro", "Introduction et problématique", 2, "Blocs 1 à 3 écrits, blocs 4 et 5 à dicter"],
    ["concept", "Cadre conceptuel", 0],
    ["methodo", "Cadre méthodologique", 0],
    ["resultats", "Présentation des résultats", 0],
    ["discussion", "Discussion", 0],
    ["limites", "Limites et perspectives", 0],
    ["conclusion", "Conclusion", 0],
    ["biblio", "Bibliographie (APA)", 0],
    ["annexes", "Annexes", 0],
    ["garde", "Page de garde et déclaration d'authenticité", 0, "Page de garde prête dans le Word, déclaration à faire en mai"]
  ];

  var LIENS = [
    ["https://claude.ai/artifact/VA8GDZaUL95JtVte3iSNVB", "Planning détaillé", "Le planning recalé, avec la frise"],
    ["https://claude.ai/artifact/461LtLkLgXhMHwcVJpHjXm", "Accords recherche DASPA", "Lettre à la direction et autorisations des parents"],
    ["/suivi/#mem", "Observations « Mémoire DASPA »", "Les remarques envoyées depuis l'appli DASPA"],
    ["https://doclib.uliege.be/apa/", "Guide APA de l'ULiège", "Pour les citations et la bibliographie"]
  ];
  var COMMANDES = [
    ["/fiche partie", "Les questions à dicter pour une partie"],
    ["/mise-en-forme", "Ma dictée devient un texte de mémoire, avec mes mots"],
    ["/fidele", "Garder mes phrases, réparer seulement ce qui est cassé"],
    ["/ortho", "Corriger seulement l'orthographe"],
    ["/verif", "Passer un texte au vérificateur de style"],
    ["/glossaire", "Voir ou compléter le glossaire"],
    ["/journal-ia", "La ligne à ajouter au journal d'usage de l'IA"]
  ];

  /* ---------- Dates ---------- */
  var MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  var MOIS_LONG = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  function jour(iso) { var p = iso.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function auj() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function ecart(iso) { return Math.round((jour(iso) - auj()) / 864e5); }
  function court(iso) { var d = jour(iso); return d.getDate() + " " + MOIS[d.getMonth()]; }
  function long(iso) { var d = jour(iso); return d.getDate() + " " + MOIS_LONG[d.getMonth()] + " " + d.getFullYear(); }
  function reste(n) { return n === 0 ? "aujourd'hui" : n === 1 ? "demain" : n > 0 ? "dans " + n + " jours" : "passé"; }
  function cleSemaine(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    var j = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - j);
    var an = new Date(Date.UTC(t.getUTCFullYear(), 0, 1));
    return t.getUTCFullYear() + "-S" + String(Math.ceil(((t - an) / 864e5 + 1) / 7)).padStart(2, "0");
  }
  function phaseActuelle() {
    var a = auj();
    for (var i = 0; i < PHASES.length; i++) if (a <= jour(PHASES[i].fin)) return PHASES[i];
    return PHASES[PHASES.length - 1];
  }

  /* ---------- Données (sur cet appareil) ---------- */
  var E = { fait: {}, perso: {}, parties: {}, semaines: {} };
  var CHEMIN = "memoire-plan/etat";
  function charger() {
    if (!window.MesDonnees) return Promise.resolve();
    return MesDonnees.doc(CHEMIN).get().then(function (s) {
      if (s.exists) { var d = s.data() || {}; E.fait = d.fait || {}; E.perso = d.perso || {}; E.parties = d.parties || {}; E.semaines = d.semaines || {}; }
    }).catch(function () {});
  }
  var minuterie = null;
  function sauver() {
    clearTimeout(minuterie);
    minuterie = setTimeout(function () {
      if (!window.MesDonnees) return;
      MesDonnees.doc(CHEMIN).set(E).then(function () { etat("Enregistré sur cet appareil."); })
        .catch(function () { etat("Enregistrement impossible sur cet appareil."); });
    }, 250);
  }
  function etat(t) { var el = document.getElementById("m-etat"); if (el) el.textContent = t; }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function tachesDe(p) { return p.taches.map(function (t) { return { id: t[0], texte: t[1], quand: t[2] }; }).concat((E.perso[p.id] || []).map(function (t) { return { id: t.id, texte: t.texte, quand: "ajoutée par moi", perso: true }; })); }
  function toutes() { var l = []; PHASES.forEach(function (p) { l = l.concat(tachesDe(p)); }); return l; }

  /* ---------- Affichage ---------- */
  function haut() {
    var n = ecart(DEPOT);
    document.getElementById("m-sous").innerHTML = "Dépôt le <b>31 mai 2027</b>, " + (n > 0 ? "dans <b>" + n + " jours</b>" : reste(n)) + ". Phase en cours : <b>" + esc(phaseActuelle().id + ". " + phaseActuelle().nom) + "</b>.";
    var proch = ECHEANCES.filter(function (e) { return ecart(e[0]) >= 0; })[0] || ECHEANCES[ECHEANCES.length - 1];
    document.getElementById("m-echeance").innerHTML = "<h2>Prochaine échéance</h2><div class=\"m-grand\">" + esc(reste(ecart(proch[0]))) + "</div><p style=\"margin:8px 0 0\"><b>" + esc(proch[1]) + "</b><br><span class=\"note\">" + esc(long(proch[0])) + "</span></p><p class=\"m-question\">" + esc(QUESTION) + "</p>";
    var l = toutes(), f = l.filter(function (t) { return E.fait[t.id]; }).length, pc = l.length ? Math.round(f / l.length * 100) : 0;
    var p = phaseActuelle(), lp = tachesDe(p), fp = lp.filter(function (t) { return E.fait[t.id]; }).length;
    var suivante = lp.filter(function (t) { return !E.fait[t.id]; })[0];
    document.getElementById("m-avance").innerHTML = "<h2>Avancement</h2><div class=\"m-grand\">" + pc + " %</div><div class=\"m-jauge\" role=\"progressbar\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"" + pc + "\"><i style=\"width:" + pc + "%\"></i></div><p class=\"note\">" + f + (f > 1 ? " tâches faites sur " : " tâche faite sur ") + l.length + ". Phase " + p.id + ", " + fp + " sur " + lp.length + ".</p>" + (suivante ? "<p style=\"margin:10px 0 0\"><span class=\"note\">À faire ensuite</span><br><b>" + esc(suivante.texte) + "</b></p>" : "<p style=\"margin:10px 0 0\"><b>Phase terminée.</b></p>");
  }

  function semaine() {
    var cle = cleSemaine(new Date()), s = E.semaines[cle] || (E.semaines[cle] = { journal: 0, seance: false, ia: false, mail: false });
    var stage = auj() >= jour("2027-01-04") && auj() <= jour("2027-04-23");
    document.getElementById("m-semaine").innerHTML =
      "<h2>Mon rythme</h2><p class=\"note\">" + (stage ? "Pendant le stage, 10 minutes de journal après chaque cours au DASPA, une séance d'une heure par semaine." : "Hors stage, une séance d'une heure par semaine au minimum.") + " Remis à zéro chaque lundi.</p>" +
      "<div class=\"m-sem\">" +
      "<div class=\"m-case\"><span><b>Journal de terrain</b><span class=\"n\">après chaque cours au DASPA</span></span><span class=\"m-compteur\"><button type=\"button\" data-j=\"-1\" aria-label=\"Un de moins\">−</button><output>" + (s.journal || 0) + "</output><button type=\"button\" data-j=\"1\" aria-label=\"Un de plus\">+</button></span></div>" +
      "<label class=\"m-case\"><input type=\"checkbox\" data-s=\"seance\"" + (s.seance ? " checked" : "") + "><span><b>Séance mémoire d'une heure</b><span class=\"n\">fiches de lecture ou une dictée</span></span></label>" +
      "<label class=\"m-case\"><input type=\"checkbox\" data-s=\"ia\"" + (s.ia ? " checked" : "") + "><span><b>Journal d'usage de l'IA à jour</b><span class=\"n\">une ligne par usage</span></span></label>" +
      "<label class=\"m-case\"><input type=\"checkbox\" data-s=\"mail\"" + (s.mail ? " checked" : "") + "><span><b>Mail d'avancement à M. Taillard</b><span class=\"n\">toutes les 3 semaines</span></span></label>" +
      "</div>";
    var bloc = document.getElementById("m-semaine");
    bloc.querySelectorAll("[data-j]").forEach(function (b) {
      b.addEventListener("click", function () { s.journal = Math.max(0, (s.journal || 0) + Number(b.dataset.j)); bloc.querySelector("output").textContent = s.journal; sauver(); });
    });
    bloc.querySelectorAll("[data-s]").forEach(function (c) {
      c.addEventListener("change", function () { s[c.dataset.s] = c.checked; sauver(); });
    });
  }

  function frise() {
    var d0 = jour("2026-12-01"), d1 = jour("2027-06-30"), tot = d1 - d0;
    function pos(iso) { return Math.max(0, Math.min(100, (jour(iso) - d0) / tot * 100)); }
    var mois = "";
    for (var m = 0; m < 7; m++) { var d = new Date(2026, 11 + m, 1); var iso = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-01"; mois += "<span style=\"left:" + pos(iso) + "%\">" + MOIS[d.getMonth()] + "</span>"; }
    var p = phaseActuelle(), a = auj(), x = (a - d0) / tot * 100;
    var lignes = PHASES.concat([DETENTE]).sort(function (u, v) { return jour(u.debut) - jour(v.debut); }).map(function (ph) {
      var cl = ph === DETENTE ? " calme" : ph === p ? " actuelle" : "";
      return "<div class=\"m-ligne\"><span class=\"nom\">" + esc(ph.court) + "</span><span class=\"piste\"><span class=\"m-barre" + cl + "\" style=\"left:" + pos(ph.debut) + "%;width:" + Math.max(1, pos(ph.fin) - pos(ph.debut)) + "%\" title=\"" + esc(court(ph.debut) + " – " + court(ph.fin)) + "\"></span></span></div>";
    }).join("");
    document.getElementById("m-frise").innerHTML = "<h2>Décembre 2026 à juin 2027</h2><p class=\"note\">Le trait vertical marque aujourd'hui. La phase en cours est en couleur pleine.</p><div class=\"m-frise\"><div class=\"m-mois\">" + mois + "</div><div style=\"position:relative\">" + lignes +
      (x >= 0 && x <= 100 ? "<div style=\"position:absolute;top:0;bottom:0;left:0;right:0;pointer-events:none\" class=\"m-piste-auj\"></div>" : "") + "</div></div>";
    // trait « aujourd'hui » placé dans la zone des pistes
    if (x >= 0 && x <= 100) {
      var cont = document.querySelector("#m-frise .m-piste-auj"), piste = document.querySelector("#m-frise .piste");
      if (cont && piste) {
        var g = piste.offsetLeft;
        cont.innerHTML = "<span class=\"m-auj\" style=\"left:calc(" + g + "px + (100% - " + g + "px) * " + (x / 100) + ")\"></span>";
      }
    }
  }

  function phases() {
    var p0 = phaseActuelle();
    var bloc = document.getElementById("m-phases");
    var ouvertes = {};
    bloc.querySelectorAll("details[open]").forEach(function (d) { ouvertes[d.dataset.p] = true; });
    var premier = !bloc.children.length;
    bloc.innerHTML = PHASES.map(function (p) {
      var l = tachesDe(p), f = l.filter(function (t) { return E.fait[t.id]; }).length;
      var ouvert = premier ? p === p0 : ouvertes[p.id];
      return "<details class=\"carte m-phase" + (p === p0 ? " actuelle" : "") + "\" data-p=\"" + p.id + "\"" + (ouvert ? " open" : "") + "><summary><span class=\"m-lettre\">" + p.id + "</span><span class=\"m-titre\"><b>" + esc(p.nom) + "</b><span>" + esc(court(p.debut) + " – " + court(p.fin)) + (p === p0 ? " · en cours" : "") + "</span></span><span class=\"m-compte\">" + f + " / " + l.length + "</span></summary><div class=\"m-corps\"><p class=\"m-objectif\">" + esc(p.objectif) + "</p>" +
        l.map(function (t) {
          return "<label class=\"m-tache" + (E.fait[t.id] ? " fait" : "") + "\"><input type=\"checkbox\" data-t=\"" + t.id + "\"" + (E.fait[t.id] ? " checked" : "") + "><span>" + esc(t.texte) + "<span class=\"quand\">" + esc(t.quand) + "</span></span>" + (t.perso ? "<button type=\"button\" class=\"m-suppr\" data-suppr=\"" + p.id + "|" + t.id + "\" aria-label=\"Supprimer cette tâche\">Supprimer</button>" : "") + "</label>";
        }).join("") +
        "<form class=\"m-ajout\" data-ajout=\"" + p.id + "\"><input type=\"text\" placeholder=\"Ajouter une tâche à cette phase\" aria-label=\"Nouvelle tâche, phase " + p.id + "\"><button class=\"petit-bouton\" type=\"submit\">Ajouter</button></form></div></details>";
    }).join("");
    bloc.querySelectorAll("[data-t]").forEach(function (c) {
      c.addEventListener("change", function () { if (c.checked) E.fait[c.dataset.t] = true; else delete E.fait[c.dataset.t]; c.closest(".m-tache").classList.toggle("fait", c.checked); sauver(); haut(); compteurs(); });
    });
    bloc.querySelectorAll("[data-suppr]").forEach(function (b) {
      b.addEventListener("click", function (e) { e.preventDefault(); var x = b.dataset.suppr.split("|"); E.perso[x[0]] = (E.perso[x[0]] || []).filter(function (t) { return t.id !== x[1]; }); delete E.fait[x[1]]; sauver(); phases(); haut(); });
    });
    bloc.querySelectorAll("[data-ajout]").forEach(function (f) {
      f.addEventListener("submit", function (e) {
        e.preventDefault(); var i = f.querySelector("input"), v = i.value.trim(); if (!v) return;
        (E.perso[f.dataset.ajout] = E.perso[f.dataset.ajout] || []).push({ id: "p" + Date.now(), texte: v }); sauver(); phases(); haut();
      });
    });
  }
  function compteurs() {
    document.querySelectorAll("#m-phases details").forEach(function (d) {
      var p = PHASES.filter(function (x) { return x.id === d.dataset.p; })[0], l = tachesDe(p);
      d.querySelector(".m-compte").textContent = l.filter(function (t) { return E.fait[t.id]; }).length + " / " + l.length;
    });
  }

  function parties() {
    var bloc = document.getElementById("m-parties");
    bloc.innerHTML = "<p class=\"note\" style=\"margin-bottom:6px\">Je touche le statut pour passer à l'étape suivante : " + STATUTS.join(" → ") + ".</p>" + PARTIES.map(function (p) {
      var n = E.parties[p[0]] != null ? E.parties[p[0]] : p[2];
      return "<div class=\"m-partie\"><b>" + esc(p[1]) + "</b><button type=\"button\" class=\"m-statut\" data-partie=\"" + p[0] + "\" data-n=\"" + n + "\">" + STATUTS[n] + "</button>" + (p[3] && E.parties[p[0]] == null ? "<p class=\"note\">" + esc(p[3]) + "</p>" : "") + "</div>";
    }).join("");
    bloc.querySelectorAll("[data-partie]").forEach(function (b) {
      b.addEventListener("click", function () { var n = (Number(b.dataset.n) + 1) % STATUTS.length; E.parties[b.dataset.partie] = n; b.dataset.n = n; b.textContent = STATUTS[n]; sauver(); });
    });
  }

  function dates() {
    document.getElementById("m-dates").innerHTML = ECHEANCES.map(function (e) {
      var n = ecart(e[0]);
      return "<div class=\"m-date" + (n < 0 ? " passe" : "") + "\"><span class=\"j\">" + esc(e[0] === "2027-06-15" ? "juin 2027" : court(e[0]) + " " + e[0].slice(0, 4)) + "</span><span>" + esc(e[1]) + "</span><span class=\"reste\">" + esc(e[0] === "2027-06-15" ? "" : reste(n)) + "</span></div>";
    }).join("");
  }

  function liens() {
    document.getElementById("m-liens").innerHTML = "<div class=\"m-liens\">" + LIENS.map(function (l) {
      var ext = /^https?:/.test(l[0]);
      return "<a class=\"m-lien\" href=\"" + esc(l[0]) + "\"" + (ext ? " target=\"_blank\" rel=\"noopener\"" : "") + "><b>" + esc(l[1]) + "</b><span>" + esc(l[2]) + "</span></a>";
    }).join("") + "</div><div class=\"m-cmd\"><h2>Mes commandes de rédaction</h2><p class=\"note\">À taper dans Claude, projet « Mémoire », skill redaction-memoire-dictee.</p>" +
      COMMANDES.map(function (c) { return "<div><code>" + esc(c[0]) + "</code><span>" + esc(c[1]) + "</span></div>"; }).join("") + "</div>";
  }

  function tout() { haut(); semaine(); frise(); phases(); parties(); dates(); liens(); }

  document.addEventListener("DOMContentLoaded", function () {
    charger().then(tout);
    addEventListener("mesdonnees-synchro", function (e) { if (e.detail.cles.indexOf(CHEMIN) >= 0) charger().then(tout); });
    window.addEventListener("resize", function () { frise(); });
  });
})();
