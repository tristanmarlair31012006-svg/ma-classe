/* ==========================================================
   Mes outils – script commun
   1. mode jour / nuit (même réglage que mes autres outils : « stageM1-mode ») et teinte (vert tableau ou prune)
   2. barre de mes outils (en bas, ou à gauche sur écran large)
   3. hors ligne (service worker du site)
   Chaque page met <html data-outil="…"> pour dire où je suis.
   ========================================================== */
(function () {
  var R = document.documentElement;

  /* Cette tablette est la mienne : l'appli DASPA affichera alors le bouton « Mes outils ».
     (Sur les iPads des élèves, ces pages ne sont jamais ouvertes.) */
  try { localStorage.setItem("mesoutils-prof", "1"); } catch (e) {}

  /* ---------- 1. Jour / nuit ---------- */
  try { var m = localStorage.getItem("stageM1-mode"); if (m === "light" || m === "dark") R.dataset.mode = m; } catch (e) {}
  try { if (localStorage.getItem("mesoutils-teinte") === "prune") R.dataset.teinte = "prune"; } catch (e) {}
  // Le bandeau de l'iPad (heure, batterie) prend la couleur du fond
  function majBandeau() {
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.content = getComputedStyle(R).getPropertyValue("--fond").trim() || "#f1f5f1";
  }
  function estSombre() { return R.dataset.mode ? R.dataset.mode === "dark" : matchMedia("(prefers-color-scheme: dark)").matches; }
  function majInterrupteur(sw) {
    var d = estSombre();
    sw.setAttribute("aria-checked", d ? "true" : "false");
    sw.setAttribute("aria-label", d ? "Passer en mode jour" : "Passer en mode nuit");
  }
  window.MesOutils = window.MesOutils || {};
  MesOutils.teinte = function (t) {
    if (t === undefined) return R.dataset.teinte || "tableau";
    if (t === "prune") R.dataset.teinte = "prune"; else delete R.dataset.teinte;
    try { localStorage.setItem("mesoutils-teinte", t); } catch (e) {}
    majBandeau();
  };
  /* Mouvement : false si l'iPad est réglé sur « Réduire les animations » */
  MesOutils.bouge = function () { return !matchMedia("(prefers-reduced-motion: reduce)").matches && !!Element.prototype.animate; };
  // Remplace <button class="sw" data-interrupteur></button> par l'interrupteur
  MesOutils.interrupteur = function (sw) {
    sw.setAttribute("role", "switch");
    sw.title = "Mode jour / mode nuit";
    sw.innerHTML = '<svg class="soleil" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>' +
      '<svg class="lune" viewBox="0 0 24 24"><path d="M21 13A9 9 0 1111 3a7 7 0 0010 10z"/></svg><i></i>';
    majInterrupteur(sw);
    sw.addEventListener("click", function () {
      var m = estSombre() ? "light" : "dark";
      R.dataset.mode = m;
      try { localStorage.setItem("stageM1-mode", m); } catch (e) {}
      majInterrupteur(sw); majBandeau();
    });
  };

  /* ---------- 2. Barre du bas ---------- */
  // Icônes dessinées au trait (même style partout, pas d'émojis)
  var ICONES = {
    aujourdhui: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="M8 14h3"/>',
    daspa: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.4 2.5 3.5 5.3 3.5 8.5s-1.1 6-3.5 8.5c-2.4-2.5-3.5-5.3-3.5-8.5s1.1-6 3.5-8.5z"/>',
    suivi: '<path d="M7 3.5h10.5a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H7z"/><path d="M7 3.5v17M4.5 8h4M4.5 12h4M4.5 16h4M11.5 8.5h5M11.5 12h3"/>',
    lecons: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8.5 20.5h7M7 8.5h6M7 11.5h9"/>',
    memoire: '<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5V16c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-4.5"/><path d="M21.5 9.5V14"/>',
    crayon: '<path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/>'
  };
  /* Couleur d'un jour sans cours, d'après son motif (mêmes couleurs que mon horaire Canva).
     Rend [fond, texte, nom court du type]. Utilisée par Aujourd'hui et par le Suivi. */
  var MOTIFS = [
    [/formation/i, "#8cc63f", "#1f2d0c", "Formation"],
    [/cong/i, "#8a8a8a", "#ffffff", "Congé"],
    [/conseil/i, "#6d1b4f", "#ffffff", "Conseil de classe"],
    [/voyage|excursion|sortie/i, "#f46fc0", "#2a1f35", "Voyage"],
    [/r[ée]union|parents/i, "#4f46e5", "#ffffff", "Réunion"],
    [/projet|ERE/i, "#0e9488", "#ffffff", "Projet"],
    [/pas de stage|vacances/i, "#d6d3db", "#3b3346", "Pas de stage"],
    [/examen|bulletin/i, "#b45309", "#ffffff", "Examens"]
  ];
  MesOutils.couleurMotif = function (motif) {
    var m = MOTIFS.filter(function (x) { return x[0].test(motif || ""); })[0];
    return m ? [m[1], m[2], m[3]] : ["#94a3b8", "#ffffff", "Autre"];
  };

  /* Mes matières : « FHG » (et plus « FHGS »). Les horaires déjà enregistrés sont lus avec le bon nom. */
  MesOutils.cours = function (L) {
    return (L || []).map(function (c) { var o = JSON.parse(JSON.stringify(c)); if (o.matiere === "FHGS") o.matiere = "FHG"; return o; });
  };
  /* Ce que je vois en classe, par période : "commun/programme" = { list: [{ id, du, au, matiere, texte }] }.
     Tant que je n'ai rien modifié : histoire, moment clé 3, pour mes deux premières semaines de FHG. */
  var PROGRAMME = [{ id: "g1", du: "2027-01-04", au: "2027-01-15", matiere: "FHG", texte: "Histoire, moment clé 3" }];
  MesOutils.lireProgramme = function () {
    return MesDonnees.doc("commun/programme").get().then(function (s) { return JSON.parse(JSON.stringify(s.exists ? (s.data() || {}).list || [] : PROGRAMME)); }, function () { return []; });
  };
  MesOutils.auProgramme = function (P, matiere, jour) { // jour : "2027-01-05"
    var x = (P || []).filter(function (g) { return g.matiere === matiere && g.du && jour >= g.du && jour <= (g.au || g.du); })[0];
    return x ? x.texte || "" : "";
  };

  MesOutils.icone = function (nom) {
    return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONES[nom] || "") + "</svg>";
  };
  var OUTILS = [
    { id: "aujourdhui", nom: "Aujourd'hui", lien: "/accueil/" },
    { id: "lecons", nom: "Leçons", lien: "/lecons/" },
    { id: "suivi", nom: "Suivi", lien: "/suivi/" },
    { id: "memoire", nom: "Mémoire", lien: "/memoire/" },
    { id: "daspa", nom: "DASPA", lien: "/daspa/" }
  ];
  MesOutils.OUTILS = OUTILS;
  function barre() {
    var nav = document.createElement("nav");
    nav.className = "barre-outils";
    nav.setAttribute("aria-label", "Mes outils");
    OUTILS.forEach(function (o) {
      var a = document.createElement("a");
      a.href = o.lien;
      if (R.dataset.outil === o.id) a.setAttribute("aria-current", "page");
      a.innerHTML = MesOutils.icone(o.id) + "<span>" + o.nom + "</span>";
      nav.appendChild(a);
    });
    document.body.appendChild(nav);
  }

  document.addEventListener("DOMContentLoaded", function () {
    barre(); majBandeau();
    document.querySelectorAll("[data-icone]").forEach(function (el) { el.innerHTML = MesOutils.icone(el.dataset.icone); });
    document.querySelectorAll("[data-interrupteur]").forEach(MesOutils.interrupteur);
  });

  /* ---------- 3. Hors ligne ---------- */
  try {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("/sw.js", { scope: "/" }).then(function (reg) {
        // L'iPad garde l'appli ouverte des jours : je vérifie s'il y a une nouvelle version chaque fois que je reviens dessus
        document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && reg) reg.update().catch(function () {}); });
      }).catch(function () {});
      if (navigator.storage && navigator.storage.persist) navigator.storage.persist();
    }
  } catch (e) {}
})();
