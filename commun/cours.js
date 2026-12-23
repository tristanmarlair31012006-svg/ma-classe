/* ==========================================================
   Mes cours : ce que j'ai vu « la dernière fois », la leçon posée sur une case de l'horaire,
   et le petit rappel en début de cours. Partagé par Aujourd'hui, Leçons, Suivi et Mémoire.
   Une case de l'horaire = "carnet/grille" → S1 → cells → "jour-période" → { t: type, cat, n: matière vue, l: id de la leçon }
   Séquence du créneau   = "carnet/creneaux" → "S1_1_0" → { seqId, etat }
   ========================================================== */
(function () {
  var PERS = [["08:15", "09:05"], ["09:05", "09:55"], ["10:10", "11:00"], ["11:00", "11:50"], ["11:50", "12:40"], ["12:40", "13:30"], ["13:30", "14:20"], ["14:20", "15:10"], ["15:10", "15:55"]];
  var WK = ["2027-01-04", "2027-01-11", "2027-01-18", "2027-01-25", "2027-02-01", "2027-02-08", "2027-02-15", "2027-03-08", "2027-03-15", "2027-03-22", "2027-03-29", "2027-04-05", "2027-04-12", "2027-04-19"];
  var JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function copie(o) { return JSON.parse(JSON.stringify(o)); }
  function iso(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
  function min(h) { var m = /^(\d{1,2}):(\d{2})$/.exec(h || ""); return m ? +m[1] * 60 + +m[2] : 0; }
  function persDe(debut) { return PERS.findIndex(function (q) { return q[0] <= debut && debut < q[1]; }); }
  function jourLong(d) { return JOURS[d.getDay()] + " " + (d.getDate() === 1 ? "1er" : d.getDate()) + " " + d.toLocaleDateString("fr-BE", { month: "long" }); }
  // Semaine de stage d'une date (0 = S1), ou -1 (vacances, hors stage)
  function semaineDe(d) { var k = iso(d); return WK.findIndex(function (w) { var f = new Date(w + "T00:00:00"); f.setDate(f.getDate() + 6); return k >= w && k <= iso(f); }); }

  /* Une seule matière : ce qui était écrit dans « Ce que je vois » (lignes du temps) rejoint les pointillés de l'horaire.
     Rien n'est perdu : si les deux étaient remplis, les deux textes sont gardés l'un sous l'autre. Rend true si quelque chose a bougé. */
  function unirMatiere(grille, creneaux) {
    var ch = false;
    Object.keys(creneaux || {}).forEach(function (k) {
      var e = creneaux[k], m = /^(S\d+)_(\d)_(\d)$/.exec(k); if (!e || !m || !("vois" in e)) return;
      var v = String(e.vois || "").trim();
      if (v) {
        var w = grille[m[1]] = grille[m[1]] || {}; w.cells = w.cells || {};
        var c = w.cells[m[2] + "-" + m[3]] = w.cells[m[2] + "-" + m[3]] || {}, n = String(c.n || "").trim();
        if (!n) c.n = v; else if (n.indexOf(v) < 0) c.n = n + "\n" + v;
      }
      delete e.vois; ch = true;
    });
    return ch;
  }
  async function migrer() {
    var a = await MesDonnees.doc("carnet/creneaux").get(); if (!a.exists) return;
    var C = copie((a.data() || {}).v || {}), g = await MesDonnees.doc("carnet/grille").get(), G = g.exists ? copie((g.data() || {}).v || {}) : {};
    if (!unirMatiere(G, C)) return;
    await MesDonnees.doc("carnet/grille").set({ v: G }); await MesDonnees.doc("carnet/creneaux").set({ v: C });
  }

  /* D = { cours, cal, grille } */
  async function lire() {
    var h = await MesDonnees.doc("commun/horaire").get(), k = await MesDonnees.doc("commun/calendrier").get(), g = await MesDonnees.doc("carnet/grille").get(), o = k.exists ? k.data() || {} : {};
    return { cours: h.exists ? MesOutils.cours(h.data().cours) : [], cal: { debut: o.debut || "2027-01-04", fin: o.fin || "2027-04-23", sansCours: o.sansCours || [] }, grille: g.exists ? (g.data() || {}).v || {} : {} };
  }
  function coursLe(D, d) {
    var k = iso(d); if (k < D.cal.debut || k > D.cal.fin || D.cal.sansCours.some(function (s) { return s.du && k >= s.du && k <= (s.au || s.du); })) return [];
    return D.cours.filter(function (c) { return c.jour === d.getDay(); }).sort(function (a, b) { return min(a.debut) - min(b.debut); });
  }
  function caseDe(D, d, c) { var s = semaineDe(d), w = s < 0 ? null : D.grille["S" + (s + 1)]; return w && w.cells && w.cells[d.getDay() + "-" + persDe(c.debut)] || {}; }

  /* Le dernier cours donné à cette classe dans cette matière, avant ce cours-ci.
     Rend { d, n } = dernière matière notée ; manque = date du tout dernier cours s'il n'est pas noté ; null si c'est le premier cours. */
  function derniere(D, c, jour) {
    var d = new Date(jour), manque = null; d.setHours(0, 0, 0, 0);
    for (var i = 0; i < 130 && iso(d) >= D.cal.debut; i++, d.setDate(d.getDate() - 1)) {
      var L = coursLe(D, d).filter(function (x) { return x.classe === c.classe && (!c.matiere || !x.matiere || x.matiere === c.matiere) && (i > 0 || min(x.debut) < min(c.debut)); }).reverse();
      for (var j = 0; j < L.length; j++) {
        var q = caseDe(D, d, L[j]); if (q.t === "X") continue; // cours annulé
        if (String(q.n || "").trim()) return { d: new Date(d), n: q.n.trim(), manque: manque };
        if (!manque) manque = new Date(d);
      }
    }
    return manque ? { d: null, n: "", manque: manque } : null;
  }
  function titreDerniere(r) { return r.n ? "La dernière fois, " + jourLong(r.d) : "La dernière fois, " + jourLong(r.manque); }
  function texteDerniere(r) { return r.n || "Je n'ai pas encore noté la matière de ce cours."; }
  function noteDerniere(r) { return r.n && r.manque ? "Le cours du " + jourLong(r.manque) + " n'est pas noté." : ""; }
  function nom(c) { return c.classe + (c.matiere && c.matiere !== c.classe ? " " + c.matiere : ""); }
  function lienLecon(id, classe) { return "/lecons/?" + new URLSearchParams({ lecon: id, classe: classe }); }
  // Début de cours : de 3 minutes avant à 10 minutes après la sonnerie
  function auDebut(c, m) { return m >= min(c.debut) - 3 && m <= min(c.debut) + 10; }

  /* ---------- Petit rappel en début de cours (Suivi, Mémoire, Leçons hors projection) ---------- */
  var vu = "mesoutils-rappel", affiche = null;
  function fermer(retenir) { if (!affiche) return; if (retenir) try { localStorage.setItem(vu, affiche.dataset.k); } catch (e) {} affiche.remove(); affiche = null; }
  async function veiller() {
    if (document.visibilityState !== "visible" || document.documentElement.dataset.outil === "aujourdhui") return;
    if (document.documentElement.hasAttribute("data-projection")) { fermer(); return; } // jamais par-dessus une leçon projetée
    try {
      var n = new Date(), m = n.getHours() * 60 + n.getMinutes(), D = await lire(), c = coursLe(D, n).filter(function (x) { return auDebut(x, m); }).pop();
      if (!c) { fermer(); return; }
      var k = iso(n) + " " + c.debut, dit = null; try { dit = localStorage.getItem(vu); } catch (e) {}
      if (dit === k || (affiche && affiche.dataset.k === k)) return;
      fermer(); var r = derniere(D, c, n), q = caseDe(D, n, c);
      affiche = document.createElement("div"); affiche.className = "rappel-cours"; affiche.setAttribute("role", "status"); affiche.dataset.k = k;
      affiche.innerHTML = "<div><b>" + esc(nom(c)) + ", " + esc(c.debut) + (c.local ? ", local " + esc(c.local) : "") + "</b>" +
        (r ? "<span>" + esc(titreDerniere(r)) + "</span><p>" + esc(texteDerniere(r)) + "</p>" : "<p>Premier cours avec cette classe.</p>") + "</div>" +
        '<div class="rc-act">' + (q.l ? '<a class="petit-bouton plein" href="' + esc(lienLecon(q.l, c.classe)) + '">Ouvrir la leçon</a>' : "") + '<button class="petit-bouton">Fermer</button></div>';
      affiche.querySelector("button").addEventListener("click", function () { fermer(true); });
      document.body.appendChild(affiche);
    } catch (e) {}
  }
  document.addEventListener("DOMContentLoaded", function () { if (!window.MesDonnees) return; setTimeout(veiller, 900); setInterval(veiller, 20000); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") veiller(); });

  window.MesCours = { PERS: PERS, WK: WK, iso: iso, min: min, persDe: persDe, semaineDe: semaineDe, jourLong: jourLong, unirMatiere: unirMatiere, migrer: migrer, lire: lire, coursLe: coursLe, caseDe: caseDe, derniere: derniere,
    titreDerniere: titreDerniere, texteDerniere: texteDerniere, noteDerniere: noteDerniere, auDebut: auDebut, lienLecon: lienLecon, nom: nom, veiller: veiller };
})();
