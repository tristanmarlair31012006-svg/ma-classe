/* Mode hors ligne : l'app est gardée sur l'iPad.
   À CHAQUE MISE À JOUR DE L'APP, augmenter VERSION (ex. "v2" → "v3") pour que les iPad téléchargent la nouvelle version. */
const VERSION = "v65";
const CACHE = "ma-classe-" + VERSION;
const FICHIERS = [
  "./", "./index.html", "./manifest.webmanifest",
  "./css/fonts.css", "./css/tokens.css", "./css/app.css", "./css/lecons.css", "./css/groupes.css", "./css/suivi.css",
  "./js/data.js", "./js/parcours.js", "./js/parcours-belgique.js", "./js/parcours-prerequis.js", "./js/parcours-prerequis-activites.js", "./js/app.js", "./js/accueil.js", "./js/cartes.js", "./js/atelier.js", "./js/lecons.js", "./js/groupes.js", "./js/suivi.js",
  "./img/belgique/carte-1815.jpg", "./img/belgique/fort-huy.jpg", "./img/belgique/wappers-1835.jpg", "./img/belgique/soubre-1878.jpg", "./img/belgique/serment-1831.jpg", "./img/belgique/cockerill-1852.jpg", "./img/belgique/loncin-1918.jpg", "./img/belgique/regions-aujourdhui.jpg",
  "./img/prerequis/continents-oceans.png", "./img/prerequis/ue-27.png", "./img/prerequis/frise-periodes.svg", "./img/prerequis/hydrographie.svg", "./img/prerequis/echelle.svg",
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
