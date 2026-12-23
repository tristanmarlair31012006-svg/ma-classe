/* ==========================================================
   Fusion : réunir deux versions d'un même document sans rien perdre.
   - reunir(chemin, ici, la)          sans version commune (import, premier lien entre deux appareils) ; null = pas de règle particulière
   - trois(base, ici, la, laRecente)  avec la dernière version commune : je garde les changements des deux côtés.
     Si le même champ a changé des deux côtés, le plus récent gagne.
   ========================================================== */
(function () {
  function copie(o) { return o === undefined ? undefined : JSON.parse(JSON.stringify(o)); }
  function egal(a, b) {
    if (a === b) return true;
    if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) !== Array.isArray(b)) return false;
    var A = Object.keys(a), B = Object.keys(b); return A.length === B.length && A.every(function (k) { return k in b && egal(a[k], b[k]); });
  }
  function objet(o) { return !!o && typeof o === "object" && !Array.isArray(o); }
  function parId(L) { return L.length > 0 && L.every(function (x) { return objet(x) && x.id != null; }) && new Set(L.map(function (x) { return x.id; })).size === L.length; }
  function mots(L) { return L.every(function (x) { return typeof x === "string"; }); }
  function trouver(L, id) { return L.filter(function (x) { return x.id === id; })[0]; }

  function trois(base, ici, la, laRecente) {
    if (egal(ici, la)) return copie(la);
    if (base !== undefined && egal(ici, base)) return copie(la);
    if (base !== undefined && egal(la, base)) return copie(ici);
    if (objet(ici) && objet(la)) {
      var r = {}, b = objet(base) ? base : {}, un = laRecente ? la : ici, deux = laRecente ? ici : la;
      Object.keys(un).concat(Object.keys(deux).filter(function (k) { return !(k in un); })).forEach(function (k) {
        var v = trois(b[k], ici[k], la[k], laRecente); if (v !== undefined) r[k] = v;
      });
      return r;
    }
    if (Array.isArray(ici) && Array.isArray(la)) {
      var B = Array.isArray(base) ? base : [], rec = laRecente ? la : ici, anc = laRecente ? ici : la;
      if ((!ici.length || parId(ici)) && (!la.length || parId(la))) { // listes de fiches : réunies fiche par fiche
        var ids = rec.map(function (x) { return x.id; }); anc.forEach(function (x) { if (ids.indexOf(x.id) < 0) ids.push(x.id); });
        return ids.map(function (id) { return trois(trouver(B, id), trouver(ici, id), trouver(la, id), laRecente); }).filter(function (x) { return x !== undefined; });
      }
      if (mots(ici) && mots(la) && mots(B)) { // listes de noms : ajouts et retraits des deux côtés
        var R = rec.filter(function (x) { return anc.indexOf(x) >= 0 || B.indexOf(x) < 0; });
        anc.forEach(function (x) { if (R.indexOf(x) < 0 && B.indexOf(x) < 0) R.push(x); });
        return R;
      }
      var debut = function (L) { return B.length > 0 && L.length >= B.length && B.every(function (x, i) { return egal(x, L[i]); }); };
      if (debut(ici) && debut(la)) return copie(B.concat(anc.slice(B.length), rec.slice(B.length))); // traits ajoutés des deux côtés
    }
    // supprimé d'un côté, modifié de l'autre : je garde la modification
    if (ici === undefined) return copie(la);
    if (la === undefined) return copie(ici);
    return copie(laRecente ? la : ici);
  }

  /* Réunir deux versions sans version commune (ici, la = { d, maj }). null = pas concerné. */
  function reunir(k, ici, la) {
    var recent = (la.maj || 0) > (ici.maj || 0), A = copie(recent ? ici.d : la.d), B = copie(recent ? la.d : ici.d); // B = la plus récente
    if (k === "meta/classes" && Array.isArray(A.list) && Array.isArray(B.list)) {
      var L = B.list;
      A.list.forEach(function (c) {
        if (!c || !c.nom) return;
        var m = L.filter(function (x) { return x.nom === c.nom; })[0];
        if (!m) { L.push(c); return; }
        m.eleves = m.eleves || []; (c.eleves || []).forEach(function (n) { if (m.eleves.indexOf(n) < 0) m.eleves.push(n); });
        ["photo", "surnom"].forEach(function (x) { if (!m[x] && c[x]) m[x] = c[x]; });
      });
      return B;
    }
    if (k === "carnet/classes" && Array.isArray(A.v) && Array.isArray(B.v)) {
      A.v.forEach(function (c) { if (c && !B.v.some(function (x) { return x.id === c.id || (c.nom && c.nom !== "Nouvelle classe" && x.nom === c.nom); })) B.v.push(c); });
      return B;
    }
    if (k === "carnet/grille" && A.v && B.v) { // horaire : je garde les cases, les matières et les leçons posées sur l'un ou l'autre appareil
      Object.keys(A.v).forEach(function (s) {
        if (!B.v[s]) { B.v[s] = A.v[s]; return; }
        var a = A.v[s].cells || {}, b = B.v[s].cells = B.v[s].cells || {};
        Object.keys(a).forEach(function (c) { if (!b[c]) b[c] = a[c]; else ["n", "l"].forEach(function (x) { if (a[c][x] && !b[c][x]) b[c][x] = a[c][x]; }); });
      });
      return B;
    }
    if (/^(profils|presences)\//.test(k) && objet(A) && objet(B)) {
      Object.keys(A).forEach(function (x) { if (!(x in B)) B[x] = A[x]; });
      return B;
    }
    return null;
  }
  window.MaFusion = { trois: trois, reunir: reunir, egal: egal };
})();
