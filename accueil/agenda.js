/* ==========================================================
   « Mon agenda » (page Aujourd'hui) : une page par jour, comme un agenda papier.
   - bandeau de la semaine (lundi → dimanche), point sous les jours où j'ai écrit
   - mes cours du jour (lus dans mon horaire, rien à recopier)
   - « À faire » : cases à cocher, « → demain » pour reporter
   - page lignée : j'écris au clavier ou à la main (stylo, doigt), 4 couleurs, gomme
   Données (sur l'appareil, comprises dans « Exporter tout ») :
   - "agenda/2027-01-05" : { texte, taches: [{ id, t, fait }], traits: [{ c, w, p: [[x, y]…] }] }
     x et y sont des fractions de la LARGEUR de la page : l'écriture garde sa forme si la page grandit.
   Une page vide est supprimée.
   ========================================================== */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  var MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var COUL = { noir: null, rouge: "#dc2626", bleu: "#2563eb", vert: "#16a34a" }; // noir = couleur de l'encre du thème (lisible la nuit)
  var LIGNE = 36, MIN_LIGNES = 9;
  var jour, page = vide(), pleins = {}, HORAIRE = [], PROG = [], CAL = { debut: "2027-01-04", fin: "2027-04-23", sansCours: [] };
  var mode = "clavier", couleur = "noir", epais = 0, gomme = false, stylo = false, minuterie = 0;

  function vide() { return { texte: "", taches: [], traits: [] }; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function deIso(k) { return new Date(k + "T00:00:00"); }
  function plus(k, n) { var d = deIso(k); d.setDate(d.getDate() + n); return iso(d); }
  function auj() { return iso(new Date()); }
  function estVide(p) { return !String(p.texte || "").trim() && !(p.taches || []).length && !(p.traits || []).length; }
  function minutes(h) { var m = /^(\d{1,2}):(\d{2})$/.exec(h || ""); return m ? +m[1] * 60 + +m[2] : 0; }

  /* ---------- lecture / écriture ---------- */
  async function lire(k) {
    try { var d = await MesDonnees.doc("agenda/" + k).get(); if (!d.exists) return vide(); var o = d.data() || {}; return { texte: o.texte || "", taches: o.taches || [], traits: o.traits || [] }; }
    catch (e) { return vide(); }
  }
  function sauver() { clearTimeout(minuterie); minuterie = setTimeout(ecrire, 500); etat("…"); }
  async function ecrire() {
    clearTimeout(minuterie); minuterie = 0;
    try {
      if (estVide(page)) { await MesDonnees.doc("agenda/" + jour).delete(); delete pleins[jour]; }
      else { await MesDonnees.doc("agenda/" + jour).set(page); pleins[jour] = 1; }
      etat("Enregistré"); semaine();
    } catch (e) { etat(MesDonnees.estPlein(e) ? "Plus de place sur l'appareil." : "Pas enregistré."); }
  }
  function etat(t) { var e = $("#ag-etat"); if (e) e.textContent = t; }

  /* ---------- mon horaire de ce jour (même règle que « Mes cours du jour ») ---------- */
  async function chargerHoraire() {
    try {
      var h = await MesDonnees.doc("commun/horaire").get(); HORAIRE = h.exists ? MesOutils.cours(h.data().cours) : []; PROG = await MesOutils.lireProgramme();
      var c = await MesDonnees.doc("commun/calendrier").get(); if (c.exists) { var o = c.data() || {}; CAL = { debut: o.debut || CAL.debut, fin: o.fin || CAL.fin, sansCours: o.sansCours || [] }; }
      (await MesDonnees.collection("agenda").get()).forEach(function (x) { pleins[x.id] = 1; });
    } catch (e) {}
  }
  function coursDe(k) {
    var motif = (CAL.sansCours || []).filter(function (s) { return s.du && k >= s.du && k <= (s.au || s.du); })[0];
    if (motif) return { motif: motif.motif || "pas de cours", L: [] };
    if (k < CAL.debut || k > CAL.fin) return { motif: null, L: [] };
    var j = deIso(k).getDay();
    return { motif: null, L: HORAIRE.filter(function (c) { return c.jour === j; }).sort(function (a, b) { return minutes(a.debut) - minutes(b.debut); }) };
  }

  /* ---------- affichage ---------- */
  function titre(k) { var d = deIso(k), j = JOURS[d.getDay()]; return j.charAt(0).toUpperCase() + j.slice(1) + " " + d.getDate() + " " + MOIS[d.getMonth()]; }
  function semaine() {
    var d = deIso(jour), lundi = plus(jour, -((d.getDay() + 6) % 7)), h = "";
    for (var i = 0; i < 7; i++) {
      var k = plus(lundi, i), x = deIso(k);
      h += '<button class="ag-j' + (k === jour ? " sel" : "") + (k === auj() ? " auj" : "") + (i > 4 ? " we" : "") + '" data-k="' + k + '" aria-label="' + esc(titre(k)) + '">' +
        "<span>" + JOURS[x.getDay()].slice(0, 3) + "</span><b>" + x.getDate() + "</b><i" + (pleins[k] ? ' class="on"' : "") + "></i></button>";
    }
    $("#ag-semaine").innerHTML = h;
  }
  function cours() {
    var r = coursDe(jour), box = $("#ag-cours");
    if (r.motif) { var mc = MesOutils.couleurMotif(r.motif); box.innerHTML = '<span class="ag-c motif" style="background:' + mc[0] + ";color:" + mc[1] + '"><b>' + esc(r.motif) + "</b>, pas de cours</span>"; return; }
    box.innerHTML = r.L.map(function (c) { return '<span class="ag-c"><b>' + esc(c.debut) + "</b> " + esc(c.classe) + (c.matiere ? " " + esc(c.matiere) : "") + (c.local ? ' <span class="loc">' + esc(c.local) + "</span>" : "") + (MesOutils.auProgramme(PROG, c.matiere, jour) ? ' <span class="loc">' + esc(MesOutils.auProgramme(PROG, c.matiere, jour)) + "</span>" : "") + "</span>"; }).join("");
  }
  function taches() {
    var box = $("#ag-taches");
    box.innerHTML = page.taches.map(function (t, i) {
      return '<li class="' + (t.fait ? "fait" : "") + '"><label><input type="checkbox" data-i="' + i + '"' + (t.fait ? " checked" : "") + "><span>" + esc(t.t) + "</span></label>" +
        (t.fait ? "" : '<button class="ag-mini" data-dem="' + i + '" title="Reporter à demain">Reporter à demain</button>') +
        '<button class="ag-mini" data-suppr="' + i + '" title="Supprimer" aria-label="Supprimer">✕</button></li>';
    }).join("");
  }
  async function aller(k) {
    if (minuterie) await ecrire();
    jour = k; page = await lire(k);
    $("#ag-date").textContent = titre(k); $("#ag-choix").value = k;
    $("#ag-auj").hidden = k === auj();
    $("#ag-texte").value = page.texte; etat("");
    semaine(); cours(); taches(); dimensionner();
  }

  /* ---------- page lignée : texte + écriture à la main ---------- */
  var cv, cx, enCours = null, pts = 0;
  function encre(c) { return COUL[c] || getComputedStyle(document.documentElement).getPropertyValue("--encre").trim() || "#2a1f35"; }
  function dimensionner() {
    var ta = $("#ag-texte"), pg = $("#ag-page"), W = pg.clientWidth;
    ta.style.height = "auto";
    var basEncre = 0; page.traits.forEach(function (t) { t.p.forEach(function (q) { if (q[1] * W > basEncre) basEncre = q[1] * W; }); });
    var H = Math.max(MIN_LIGNES * LIGNE, Math.ceil((ta.scrollHeight + LIGNE) / LIGNE) * LIGNE, Math.ceil((basEncre + 3 * LIGNE) / LIGNE) * LIGNE);
    ta.style.height = H + "px"; pg.style.height = H + "px";
    var r = window.devicePixelRatio || 1; cv.width = Math.round(W * r); cv.height = Math.round(H * r); cv.style.width = W + "px"; cv.style.height = H + "px";
    cx.setTransform(r, 0, 0, r, 0, 0); redessiner();
  }
  function trait(t, W) {
    cx.strokeStyle = encre(t.c); cx.lineWidth = t.w ? 4.5 : 2.4; cx.lineCap = cx.lineJoin = "round";
    cx.beginPath(); t.p.forEach(function (q, i) { var x = q[0] * W, y = q[1] * W; if (i) cx.lineTo(x, y); else cx.moveTo(x, y); });
    if (t.p.length === 1) cx.lineTo(t.p[0][0] * W + .1, t.p[0][1] * W + .1); cx.stroke();
  }
  function redessiner() { var W = cv.clientWidth; cx.clearRect(0, 0, W, cv.clientHeight); page.traits.forEach(function (t) { trait(t, W); }); if (enCours && enCours.p) trait(enCours, W); }
  function point(e) { var b = cv.getBoundingClientRect(), W = b.width; return [Math.round((e.clientX - b.left) / W * 1e4) / 1e4, Math.round((e.clientY - b.top) / W * 1e4) / 1e4]; }
  function effacerA(q) {
    var W = cv.clientWidth, tol = 14 / W, avant = page.traits.length;
    page.traits = page.traits.filter(function (t) { return !t.p.some(function (p) { return Math.abs(p[0] - q[0]) < tol && Math.abs(p[1] - q[1]) < tol; }); });
    if (page.traits.length !== avant) { redessiner(); sauver(); }
  }
  function brancherDessin() {
    cv.addEventListener("pointerdown", function (e) {
      if (mode !== "stylo") return;
      if (e.pointerType === "pen") stylo = true;
      if (stylo && e.pointerType === "touch") return; // la paume posée pendant que j'écris au stylet
      e.preventDefault(); cv.setPointerCapture(e.pointerId); pts = e.pointerId;
      if (gomme) { enCours = { gomme: 1 }; effacerA(point(e)); return; }
      enCours = { c: couleur, w: epais, p: [point(e)] }; redessiner();
    });
    cv.addEventListener("pointermove", function (e) {
      if (!enCours || e.pointerId !== pts) return; e.preventDefault();
      if (enCours.gomme) { effacerA(point(e)); return; }
      var l = e.getCoalescedEvents ? e.getCoalescedEvents() : [e]; (l.length ? l : [e]).forEach(function (x) { enCours.p.push(point(x)); }); redessiner();
    });
    function fin(e) {
      if (!enCours || e.pointerId !== pts) return;
      if (!enCours.gomme) { page.traits.push(enCours); sauver(); }
      enCours = null; redessiner();
      var bas = page.traits.length ? Math.max.apply(null, page.traits[page.traits.length - 1].p.map(function (q) { return q[1]; })) * cv.clientWidth : 0;
      if (bas > cv.clientHeight - 2 * LIGNE) dimensionner(); // la page s'allonge quand j'écris en bas
    }
    cv.addEventListener("pointerup", fin); cv.addEventListener("pointercancel", fin);
  }
  function majOutils() {
    var a = $("#agenda");
    a.classList.toggle("stylo", mode === "stylo");
    a.querySelectorAll("[data-mode]").forEach(function (b) { b.classList.toggle("on", b.dataset.mode === mode); b.setAttribute("aria-pressed", b.dataset.mode === mode); });
    a.querySelectorAll("[data-coul]").forEach(function (b) { b.classList.toggle("on", !gomme && b.dataset.coul === couleur); });
    $("#ag-gomme").classList.toggle("on", gomme); $("#ag-epais").textContent = epais ? "Épais" : "Fin";
  }

  /* ---------- construction ---------- */
  function construire() {
    var box = document.createElement("section"); box.className = "section"; box.id = "agenda";
    box.innerHTML =
      '<div class="s-titre"><h2>Mon agenda</h2><span class="ag-etat" id="ag-etat" aria-live="polite"></span></div><div>' +
      '<div class="ag-nav">' +
      '<button class="ag-fl" id="ag-prec" title="Jour précédent" aria-label="Jour précédent"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<label class="ag-quand"><span id="ag-date"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><input type="date" id="ag-choix" aria-label="Choisir un jour"></label>' +
      '<button class="ag-fl" id="ag-suiv" title="Jour suivant" aria-label="Jour suivant"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 5l7 7-7 7"/></svg></button>' +
      '<button class="petit-bouton" id="ag-auj" hidden>Aujourd\'hui</button></div>' +
      '<div class="ag-semaine" id="ag-semaine"></div>' +
      '<div class="ag-cours" id="ag-cours"></div>' +
      '<h3 class="ag-st">À faire</h3><ul class="ag-taches" id="ag-taches"></ul>' +
      '<form class="ag-ajout" id="ag-ajout"><input id="ag-tache" placeholder="Ajouter une chose à faire" aria-label="Nouvelle chose à faire" maxlength="140"><button class="petit-bouton plein">Ajouter</button></form>' +
      '<div class="ag-outils">' +
      '<div class="ag-seg"><button data-mode="clavier">Clavier</button><button data-mode="stylo">À la main</button></div>' +
      '<span class="ag-main">' + Object.keys(COUL).map(function (c) { return '<button class="ag-coul" data-coul="' + c + '" title="' + c + '" aria-label="Encre ' + c + '" style="--k:' + (COUL[c] || "var(--encre)") + '"></button>'; }).join("") +
      '<button class="ag-mini" id="ag-epais">Fin</button><button class="ag-mini" id="ag-gomme">Gomme</button><button class="ag-mini" id="ag-annul" title="Annuler le dernier trait">↶</button><button class="ag-mini" id="ag-vider">Effacer l\'écriture</button></span></div>' +
      '<div class="ag-page" id="ag-page"><textarea id="ag-texte" spellcheck="true" aria-label="Mes notes du jour" placeholder="Mes notes du jour…"></textarea><canvas id="ag-dessin"></canvas></div></div>';
    var ref = $("#presences"); ref.parentNode.insertBefore(box, ref.nextSibling); // sous les présences
    cv = $("#ag-dessin"); cx = cv.getContext("2d"); brancherDessin();

    $("#ag-prec").onclick = function () { aller(plus(jour, -1)); };
    $("#ag-suiv").onclick = function () { aller(plus(jour, 1)); };
    $("#ag-auj").onclick = function () { aller(auj()); };
    $("#ag-choix").onchange = function (e) { if (/^\d{4}-\d{2}-\d{2}$/.test(e.target.value)) aller(e.target.value); };
    $("#ag-semaine").onclick = function (e) { var b = e.target.closest("[data-k]"); if (b) aller(b.dataset.k); };
    $("#ag-texte").addEventListener("input", function (e) { page.texte = e.target.value; dimensionner(); sauver(); });
    $("#ag-ajout").onsubmit = function (e) {
      e.preventDefault(); var i = $("#ag-tache"), t = i.value.trim(); if (!t) return;
      page.taches.push({ id: Date.now().toString(36), t: t, fait: false }); i.value = ""; taches(); sauver(); i.focus();
    };
    $("#ag-taches").addEventListener("change", function (e) { var i = e.target.dataset.i; if (i == null) return; page.taches[i].fait = e.target.checked; taches(); sauver(); });
    $("#ag-taches").addEventListener("click", async function (e) {
      var s = e.target.dataset.suppr, d = e.target.dataset.dem;
      if (s != null) { page.taches.splice(+s, 1); taches(); sauver(); }
      if (d != null) { // reporter à demain : j'enregistre aujourd'hui, puis j'ajoute à demain
        var t = page.taches.splice(+d, 1)[0], dem = plus(jour, 1); taches(); await ecrire();
        var p = await lire(dem); p.taches.push(t); await MesDonnees.doc("agenda/" + dem).set(p); pleins[dem] = 1; semaine(); etat("Reporté à demain");
      }
    });
    box.querySelectorAll("[data-mode]").forEach(function (b) { b.onclick = function () { mode = b.dataset.mode; gomme = false; majOutils(); if (mode === "clavier") $("#ag-texte").focus(); }; });
    box.querySelectorAll("[data-coul]").forEach(function (b) { b.onclick = function () { couleur = b.dataset.coul; gomme = false; mode = "stylo"; majOutils(); }; });
    $("#ag-epais").onclick = function () { epais = epais ? 0 : 1; gomme = false; majOutils(); };
    $("#ag-gomme").onclick = function () { gomme = !gomme; mode = "stylo"; majOutils(); };
    $("#ag-annul").onclick = function () { if (page.traits.pop()) { redessiner(); sauver(); } };
    $("#ag-vider").onclick = function () { // confirmation dans le bouton lui-même (pas de confirm())
      var b = this; if (!page.traits.length) return;
      if (!b.dataset.ok) { b.dataset.ok = 1; b.textContent = "Sûr ? Toucher encore"; b.classList.add("rouge"); setTimeout(function () { delete b.dataset.ok; b.textContent = "Effacer l'écriture"; b.classList.remove("rouge"); }, 3000); return; }
      delete b.dataset.ok; b.textContent = "Effacer l'écriture"; b.classList.remove("rouge"); page.traits = []; redessiner(); sauver(); dimensionner();
    };
    addEventListener("resize", function () { clearTimeout(construire.r); construire.r = setTimeout(dimensionner, 150); });
    new MutationObserver(redessiner).observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] }); // jour / nuit
    if (window.matchMedia) matchMedia("(prefers-color-scheme: dark)").addEventListener("change", redessiner);
    addEventListener("pagehide", function () { if (minuterie) ecrire(); });
    document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden" && minuterie) ecrire(); });
    majOutils();
  }

  // Synchro : je relis la page affichée quand l'autre appareil a envoyé du neuf
  window.MonAgenda = { recharger: async function () { if (!jour) return; pleins = {}; await chargerHoraire(); aller(jour); } };
  document.addEventListener("DOMContentLoaded", async function () {
    if (!window.MesDonnees || !$("#cours-jour")) return;
    construire(); await chargerHoraire();
    var q = new URLSearchParams(location.search).get("jour");
    aller(q && /^\d{4}-\d{2}-\d{2}$/.test(q) ? q : auj());
  });
})();
