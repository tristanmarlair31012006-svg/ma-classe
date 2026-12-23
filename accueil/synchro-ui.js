/* ==========================================================
   « Mes appareils reliés » (page Aujourd'hui) : relier le Mac et l'iPad avec un code, voir l'état, délier, effacer le serveur.
   Le travail est fait par commun/synchro.js.
   ========================================================== */
(function () {
  var box, vue = "", montre = "", message = "";
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  var ERR = { "hors-ligne": "Pas de connexion au serveur. Mes données sont gardées ici et partiront dès que possible.", code: "Ce code n'est pas celui du serveur.", vide: "Le serveur est vide : je crée d'abord mon code sur l'autre appareil.", format: "Ce code est incomplet : il contient 7 groupes de 4 signes.", plein: "Plus de place sur cet appareil.", serveur: "Le serveur ne répond pas correctement. Je réessaierai tout seul." };
  function quand(t) {
    if (!t) return "pas encore"; var d = new Date(t), h = d.toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" });
    return (d.toDateString() === new Date().toDateString() ? "aujourd'hui" : "le " + d.toLocaleDateString("fr-BE", { day: "numeric", month: "long" })) + " à " + h;
  }
  function ligneEtat() {
    var e = MaSynchro.etat();
    if (e.travail) return e.reste ? "Synchro en cours, encore " + e.reste + "…" : "Synchro en cours…";
    if (e.erreur) return '<span class="sy-err">' + esc(ERR[e.erreur] || ERR.serveur) + "</span> Dernière synchro : " + quand(e.t) + ".";
    return "Dernière synchro : " + quand(e.t) + "." + (e.attente ? " Des nouveautés de l'autre appareil attendent que j'aie fini d'écrire." : "") + (e.gros ? " " + e.gros + " fichier(s) de plus de 40 Mo restent sur cet appareil." : "");
  }
  function rendre() {
    if (!box) return; var m = MaSynchro.etat().mode;
    var h = '<h3 class="sous-titre" style="margin-top:0">Mes appareils reliés</h3>';
    if (m === "relie") {
      h += '<p id="sy-etat" aria-live="polite">' + ligneEtat() + "</p>";
      if (vue === "code") h += "<p>Sur l'autre appareil, dans <b>l'icône Mes outils</b>, je touche « J'ai déjà un code » et je colle celui-ci.</p><code class=\"sy-code\">" + esc(montre) + '</code><p class="note">Ce code ouvre toutes mes données. Je ne le montre pas au tableau et je ne l\'envoie à personne.</p><div class="boutons"><button class="bouton" data-sy="copier">Copier le code</button><button class="bouton alt" data-sy="fin">Cacher</button></div>';
      else if (vue === "delier") h += '<p>Cet appareil garde toutes ses données, mais il ne reçoit et n\'envoie plus rien.</p><div class="boutons"><button class="bouton" data-sy="delier-oui">Délier cet appareil</button><button class="bouton alt" data-sy="fin">Annuler</button></div>';
      else if (vue === "effacer") h += '<p>Tout ce qui est sur le serveur est effacé pour de bon et la synchro s\'arrête. Mes données restent sur chaque appareil.</p><div class="boutons"><button class="bouton" data-sy="effacer-oui">Effacer le serveur</button><button class="bouton alt" data-sy="fin">Annuler</button></div>';
      else h += '<div class="boutons"><button class="bouton" data-sy="maintenant">Synchroniser maintenant</button><button class="bouton alt" data-sy="code">Relier un autre appareil</button></div><details class="note"><summary>Arrêter la synchro</summary><div class="boutons"><button class="bouton alt" data-sy="delier">Délier cet appareil</button><button class="bouton alt" data-sy="effacer">Effacer le serveur</button></div></details>';
    } else {
      h += "<p>Mon Mac et mon iPad peuvent se mettre à jour tout seuls. Tout est chiffré ici avant l'envoi : le serveur, dans l'Union européenne, ne peut lire ni les noms, ni les notes. Sans mon code, il refuse tout.</p>";
      if (vue === "saisir") h += '<div class="lien-config"><input id="sy-in" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="Coller mon code" aria-label="Code de synchro"><button class="bouton" data-sy="relier">Relier</button></div>';
      else h += '<div class="boutons"><button class="bouton" data-sy="creer">Créer mon code</button><button class="bouton alt" data-sy="saisir">J\'ai déjà un code</button></div>';
    }
    if (message) h += '<p class="sy-err" role="alert">' + esc(message) + "</p>";
    box.innerHTML = h;
  }
  async function agir(q) {
    message = "";
    try {
      if (q === "creer") { var c = MaSynchro.nouveauCode(); attendre(); await MaSynchro.relier(c, true); montre = await MaSynchro.code(); vue = "code"; }
      else if (q === "saisir") { vue = "saisir"; rendre(); document.getElementById("sy-in").focus(); return; }
      else if (q === "relier") { var v = document.getElementById("sy-in").value; attendre(); await MaSynchro.relier(v, false); vue = ""; }
      else if (q === "maintenant") { MaSynchro.maintenant(); return; }
      else if (q === "code") { montre = await MaSynchro.code(); vue = "code"; }
      else if (q === "copier") { await navigator.clipboard.writeText(montre); box.querySelector('[data-sy="copier"]').textContent = "Copié"; return; }
      else if (q === "delier" || q === "effacer") vue = q;
      else if (q === "delier-oui") { await MaSynchro.delier(); vue = ""; }
      else if (q === "effacer-oui") { await MaSynchro.effacer(); vue = ""; }
      else vue = "";
    } catch (e) {
      message = q === "copier" ? "Je n'arrive pas à copier : je sélectionne le code à la main." : q === "creer" && e.code === "code" ? "Le serveur est déjà ouvert avec un autre code. Je touche « J'ai déjà un code »." : ERR[e.code] || ERR.serveur;
    }
    rendre();
  }
  function attendre() { box.querySelectorAll("button").forEach(function (b) { b.disabled = true; }); }
  document.addEventListener("DOMContentLoaded", function () {
    box = document.getElementById("synchro"); if (!box) return; rendre();
    box.addEventListener("click", function (e) { var b = e.target.closest("[data-sy]"); if (b) agir(b.dataset.sy); });
    box.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.id === "sy-in") agir("relier"); });
    var mode = ""; addEventListener("mesoutils-synchro-etat", function () {
      var m = MaSynchro.etat().mode, l = document.getElementById("sy-etat");
      if (m === mode && l) l.innerHTML = ligneEtat(); else if (m !== mode && vue !== "saisir") rendre(); mode = m;
    });
  });
})();
