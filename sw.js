/* Mode hors ligne : l'app est gardée sur l'iPad.
   À CHAQUE MISE À JOUR DE L'APP, augmenter VERSION (ex. "v2" → "v3") pour que les iPad téléchargent la nouvelle version. */
const VERSION = "v74";
const CACHE = "ma-classe-" + VERSION;
const FICHIERS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./css/fonts.css", "./css/tokens.css", "./css/app.css", "./css/lecons.css", "./css/groupes.css", "./css/suivi.css", "./css/carte-jeu.css", "./css/musee.css",
  "./js/data.js", "./js/parcours.js", "./js/parcours-belgique.js", "./js/parcours-prerequis.js", "./js/parcours-prerequis-activites.js", "./js/parcours-geo-lire.js", "./js/parcours-geo-habitants.js", "./js/parcours-geo-ville.js", "./js/parcours-geo-foret.js", "./js/parcours-geo-agri.js", "./js/parcours-geo-situer.js", "./js/parcours-geo-colis.js", "./js/parcours-geo-ports.js", "./js/parcours-geo-seismes.js", "./js/parcours-geo-inondations.js", "./js/parcours-geo-climat.js", "./js/parcours-geo-geographe.js", "./js/parcours-histoire-prehistoire.js", "./js/parcours-histoire-ecriture.js", "./js/parcours-histoire-romains.js", "./js/parcours-histoire-moyen-age.js", "./js/parcours-histoire-decouvertes.js", "./js/parcours-histoire-ordre.js", "./js/parcours-histoire-industrie.js", "./js/parcours-histoire-congo.js", "./js/parcours-histoire-migrations.js", "./js/parcours-histoire-europe.js", "./js/parcours-histoire-droits.js", "./js/parcours-histoire-historien.js", "./js/parcours-eco-consommer.js", "./js/social-outils.js", "./js/parcours-eco-prix.js", "./js/parcours-eco-origine.js", "./js/parcours-eco-circuit.js", "./js/parcours-eco-salaire.js", "./js/parcours-eco-etat.js", "./js/parcours-social-regles.js", "./js/parcours-social-commune.js", "./js/parcours-social-sante.js", "./js/parcours-social-apres.js", "./js/parcours-social-niveaux.js", "./js/parcours-social-voter.js", "./js/parcours-social-justice.js", "./js/parcours-social-stereotypes.js", "./js/parcours-social-cultures.js", "./js/parcours-social-egalite.js", "./js/parcours-social-informer.js", "./js/parcours-social-engager.js", "./js/app.js", "./js/accueil.js", "./js/cartes.js", "./js/atelier.js", "./js/lecons.js", "./js/carte-jeu.js", "./js/musee.js", "./js/huy.js", "./js/langues/rn.json", "./js/langues/rn-relu.json", "./js/groupes.js", "./js/suivi.js",
  "./img/belgique/carte-1815.jpg", "./img/belgique/fort-huy.jpg", "./img/belgique/wappers-1835.jpg", "./img/belgique/soubre-1878.jpg", "./img/belgique/serment-1831.jpg", "./img/belgique/cockerill-1852.jpg", "./img/belgique/loncin-1918.jpg", "./img/belgique/regions-aujourdhui.jpg",
  "./img/eco/etiquettes-riz.svg", "./img/eco/ticket.svg", "./img/eco/m2-cacao.svg", "./img/eco/m2-equilibre.svg", "./img/eco/m2-manteau.svg", "./img/eco/m3-audi.svg", "./img/eco/m3-trois.svg", "./img/eco/m3-tshirt.svg", "./img/eco/m4-circuit.svg", "./img/eco/m4-credit.svg", "./img/eco/m4-journee.svg", "./img/eco/m5-budget.svg", "./img/eco/m5-contrat.svg", "./img/eco/m5-fiche.svg", "./img/eco/m6-depenses.svg", "./img/eco/m6-recettes.svg", "./img/eco/m6-redistribution.svg", "./img/eco/m6-solde.svg", "./img/eco/tableau-pull.svg", "./img/geo/trois-vues.svg", "./img/geo/carte-huy-sol.svg", "./img/geo/tableau-sol-wallonie.svg", "./img/geo/carte-cacao-palme-monde.svg", "./img/geo/tableau-eudr.svg", "./img/geo/graphique-foret-cote-ivoire.svg", "./img/geo/graphique-perte-tropicale.svg", "./img/geo/carte-huy-hesbaye-champs.svg", "./img/geo/graphique-fermes-wallonie.svg", "./img/geo/graphique-terres-wallonie.svg", "./img/geo/tableau-tomate.svg", "./img/geo/frise-agricole-2026.svg", "./img/geo/carte-reperes-terre.svg", "./img/geo/carte-continents-oceans.svg", "./img/geo/tableau-heures-monde.svg", "./img/geo/tableau-coordonnees-villes.svg", "./img/geo/carte-colis-chine-liege.svg", "./img/geo/carte-europe-liege.svg", "./img/geo/graphique-colis-liege.svg", "./img/geo/tableau-taxe-colis.svg", "./img/geo/carte-ports-belgique.svg", "./img/geo/graphique-ports-europe.svg", "./img/geo/graphique-ports-composition.svg", "./img/geo/carte-seisme-colombie.svg", "./img/geo/schema-subduction-colombie.svg", "./img/geo/graphique-magnitudes.svg", "./img/geo/carte-vesdre-meuse.svg", "./img/geo/graphique-pluie-2021.svg", "./img/geo/schema-bassin-orage.svg", "./img/geo/graphique-etes-chauds.svg", "./img/geo/frise-vagues-chaleur-2026.svg", "./img/geo/graphique-monde-1-5.svg", "./img/geo/carte-huy-mystere.svg", "./img/geo/graphique-foret-wallonie.svg", "./img/geo/carte-wallonie-densite.svg", "./img/geo/graphique-population-belgique.svg", "./img/geo/tableau-regions-2026.svg", "./img/geo/tableau-huy.svg", "./img/geo/tableau-densite-regions.svg", "./img/geo/carte-huy-plan.svg", "./img/geo/carte-village.svg", "./img/prerequis/continents-oceans.png", "./img/prerequis/ue-27.png", "./img/prerequis/frise-periodes.svg", "./img/prerequis/hydrographie.svg", "./img/prerequis/echelle.svg", "./img/histoire/pre-biface.jpg", "./img/histoire/pre-replique.jpg", "./img/histoire/pre-engis2.jpg", "./img/histoire/pre-engis2-moulage.jpg", "./img/histoire/pre-schmerling-1833.jpg", "./img/histoire/pre-vase-rubane.jpg", "./img/histoire/ecr-ishango.jpg", "./img/histoire/ecr-tablette-jemdet-nasr.jpg", "./img/histoire/ecr-rosette.jpg", "./img/histoire/ecr-rhind.jpg", "./img/histoire/ecr-coudee-kha.jpg", "./img/histoire/ecr-ahiram.jpg", "./img/histoire/ecr-traits.svg", "./img/histoire/ecr-chiffres-egyptiens.svg", "./img/histoire/ecr-nombre-234.svg", "./img/histoire/rom-ambiorix.jpg", "./img/histoire/rom-muraille.jpg", "./img/histoire/rom-monnaie.jpg", "./img/histoire/ma-huy-1595.jpg", "./img/histoire/ma-collegiale.jpg", "./img/histoire/ma-fort-huy.jpg", "./img/histoire/ma-moha.jpg", "./img/histoire/gd-caravelle.jpg", "./img/histoire/gd-cantino.jpg", "./img/histoire/gd-codex-florentin.jpg", "./img/histoire/gd-ortelius-1570.jpg", "./img/histoire/ind-seraing-1830.jpg", "./img/histoire/ind-blegny.jpg", "./img/histoire/ind-meunier-hiercheuse.jpg", "./img/histoire/cg-punch-1906.jpg", "./img/histoire/cg-lumumba-1960.jpg", "./img/histoire/cg-statue-2020.jpg", "./img/histoire/mig-affiche-1946.jpg", "./img/histoire/mig-sauveteurs-1956.jpg", "./img/histoire/mig-cazier.jpg", "./img/histoire/eu-bastogne-1944.jpg", "./img/histoire/eu-schuman-1949.jpg", "./img/histoire/eu-berlaymont-2026.jpg", "./img/histoire/dr-mons-1893.jpg", "./img/histoire/dr-onu-1949.jpg", "./img/histoire/mh-bassinia-2005.jpg", "./img/histoire/mh-bassinia-carte.jpg",
  // Cartes des matières et images des niveaux
  "./img/carte/eco-consommer.svg", "./img/carte/eco-prix.svg", "./img/carte/eco-origine.svg", "./img/carte/eco-circuit.svg", "./img/carte/eco-salaire.svg", "./img/carte/eco-etat.svg", "./img/carte/soc-regles.svg", "./img/carte/soc-commune.svg", "./img/carte/soc-sante.svg", "./img/carte/soc-apres.svg", "./img/carte/soc-niveaux.svg", "./img/carte/soc-voter.svg", "./img/carte/soc-justice.svg", "./img/carte/soc-stereotypes.svg", "./img/carte/soc-cultures.svg", "./img/carte/soc-egalite.svg", "./img/carte/soc-informer.svg", "./img/carte/soc-engager.svg", "./img/social/ages.svg", "./img/social/annonce.svg", "./img/social/alternance.svg", "./img/social/commune.svg", "./img/social/consultation.svg", "./img/social/ecart-salarial.svg", "./img/social/enquete.svg", "./img/social/flux.svg", "./img/social/manif.svg", "./img/social/niveaux.svg", "./img/social/parcours-scolaire.svg", "./img/social/population.svg", "./img/social/post-influence.svg", "./img/social/post-rumeur.svg", "./img/social/pouvoirs.svg", "./img/social/pub-stereotype.svg", "./img/social/qui-vote.svg", "./img/social/redistribution.svg", "./img/social/regions-communautes.svg", "./img/social/secu.svg", "./img/social/sieges.svg", "./img/social/tri.svg", "./img/social/unia.svg", "./img/carte/eco-l.webp", "./img/carte/eco-p.webp", "./img/carte/geo-agri.svg", "./img/carte/geo-climat.svg", "./img/carte/geo-colis.svg", "./img/carte/geo-foret.svg", "./img/carte/geo-geographe.svg", "./img/carte/geo-habitants.svg", "./img/carte/geo-inondations.svg", "./img/carte/geo-l.webp", "./img/carte/geo-lire.svg", "./img/carte/geo-p.webp", "./img/carte/geo-ports.svg", "./img/carte/geo-seismes.svg", "./img/carte/geo-situer.svg", "./img/carte/geo-ville.svg", "./img/carte/hist-belgique.jpg", "./img/carte/hist-congo.jpg", "./img/carte/hist-decouvertes.jpg", "./img/carte/hist-droits.jpg", "./img/carte/hist-ecriture.jpg", "./img/carte/hist-europe.jpg", "./img/carte/hist-historien.jpg", "./img/carte/hist-industrie.jpg", "./img/carte/hist-migrations.jpg", "./img/carte/hist-moyen-age.jpg", "./img/carte/hist-prehistoire.jpg", "./img/carte/hist-romains.jpg", "./img/carte/histoire-l.webp", "./img/carte/huy.webp", "./img/carte/histoire-p.webp", "./img/carte/pr-geo.svg", "./img/carte/pr-histoire.jpg", "./img/carte/social-l.webp", "./img/carte/social-p.webp",
  "./icones/icone-192.png", "./icones/icone-512.png", "./icones/apple-touch-icon.png",
  "./fonts/comic-neue-latin-400-normal.woff2", "./fonts/comic-neue-latin-700-normal.woff2",
  "./fonts/andika-latin-400-normal.woff2", "./fonts/andika-latin-700-normal.woff2",
  "./fonts/andika-latin-ext-400-normal.woff2", "./fonts/andika-latin-ext-700-normal.woff2",
  "./fonts/andika-cyrillic-400-normal.woff2", "./fonts/andika-cyrillic-700-normal.woff2",
  // Mes outils (prof) : Aujourd'hui, Leçons, Suivi, et le raccourci /daspa/
  "./commun/outils.css", "./commun/outils.js", "./commun/db.js", "./commun/cours.js", "./commun/fusion.js", "./commun/synchro.js", "./commun/sauvegarde.js", "./commun/lexend.css", "./commun/polices.css", "./suivi/objectifs.js", "./commun/fonts/fira-sans-latin-400-normal.woff2", "./commun/fonts/fira-sans-latin-500-normal.woff2", "./commun/fonts/fira-sans-latin-600-normal.woff2", "./commun/fonts/fira-sans-condensed-latin-600-normal.woff2", "./commun/retour-daspa.js", "./commun/daspa-memoire.js",
  "./commun/fonts/lexend-latin-400-normal.woff2", "./commun/fonts/lexend-latin-600-normal.woff2", "./commun/fonts/lexend-latin-700-normal.woff2",
  "./commun/icone-192.png", "./commun/icone-512.png", "./commun/apple-touch-icon.png",
  "./accueil/", "./accueil/aujourdhui.js", "./accueil/agenda.js", "./accueil/plan.js", "./accueil/synchro-ui.js", "./accueil/manifest.webmanifest", "./lecons/", "./lecons/pdfjs/pdf.min.js", "./lecons/pdfjs/pdf.worker.min.js", "./suivi/", "./daspa/", "./memoire/", "./memoire/plan.js", "./memoire/memoire.js"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(cles => Promise.all(cles.filter(k => k.startsWith("ma-classe-") && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  // Pictos ARASAAC : gardés après le premier affichage (ensuite visibles sans wifi)
  if (url.hostname === "static.arasaac.org") {
    e.respondWith(caches.open("ma-classe-pictos").then(async c => {
      const deja = await c.match(e.request);
      if (deja) return deja;
      const r = await fetch(e.request, { mode: "no-cors" });
      c.put(e.request, r.clone());
      return r;
    }));
    return;
  }
  if (url.origin !== location.origin) return; // serveur de discussion, etc. : jamais en cache
  // Contenu du jour : toujours la version en ligne si possible, sinon la dernière gardée
  if (url.pathname.endsWith("/jour.json")) {
    e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(k => k.put("./jour.json", c)); return r; }).catch(() => caches.match("./jour.json")));
    return;
  }
  // Mes outils (prof) : d'abord le réseau, pour avoir toujours la dernière version ; le cache seulement hors ligne
  if (/^\/(accueil|lecons|suivi|commun|memoire)\//.test(url.pathname) && !/\/(pdfjs|fonts)\//.test(url.pathname)) {
    e.respondWith(fetch(e.request).then(rep => {
      if (rep.ok) { const c = rep.clone(); caches.open(CACHE).then(k => k.put(e.request, c)); }
      return rep;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match("./accueil/"))));
    return;
  }
  // Fichiers de l'app : d'abord le cache (rapide, hors ligne), sinon le réseau
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(rep => {
    if (rep.ok && url.pathname.includes("/pictos/")) caches.open("ma-classe-pictos").then(c => c.put(e.request, rep.clone()));
    return rep;
  }).catch(() => caches.match(/^\/(accueil|lecons|suivi)\//.test(url.pathname) ? "./accueil/" : "./index.html"))));
});
