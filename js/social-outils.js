/* Sciences sociales et économiques : fabrique commune (js/parcours-social-*.js et js/parcours-eco-*.js, modules 2 à 6 avec matiere: "eco").
   Un texte s'écrit « français § ukrainien § polonais § espagnol » ; un texte sans § reste tel quel (nombre, sigle).
   Bonne réponse : * devant. rn (kirundi) reste à null : il vient de js/langues/rn.json.
   Dans chaque séquence : R = ressource, A = activité, M = mini-test, S = à garder ; { plus: true } = « Aller plus loin », au choix, ne bloque rien. */
(function () {
  "use strict";
  const P = window.PARCOURS, D = window.DATA;
  // Espaces insécables du français : « mot », 12 500 €, « oui ? » ne se coupent jamais en fin de ligne.
  const nb = t => /https?:/.test(t) ? t : t.replace(/« /g, "«\u00a0").replace(/ ([»?!:;€%])/g, "\u00a0$1").replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0");
  const L = s => { const p = s.split("§").map(x => x.trim()); if (p.length === 1) return nb(s.trim()); if (p.length !== 4) throw new Error("4 langues attendues : " + s); return { fr: nb(p[0]), uk: p[1], pl: p[2], es: p[3], rn: null }; };
  const O = s => { const l = L(s); return typeof l === "string" ? { fr: l, uk: l, pl: l, es: l, rn: null } : l; };
  const opt = s => { const ok = s[0] === "*"; return Object.assign({ label: L(ok ? s.slice(1) : s) }, ok ? { correct: true } : {}); };
  const F = {
    retiens: "À garder § Запам'ятай § Do zapamiętania § Para guardar",
    bravo: "Bravo ! § Молодець! § Brawo! § ¡Bien!",
    erreur: "Pas encore. Relis bien, puis essaie encore. § Ще ні. Прочитай уважно й спробуй ще раз. § Jeszcze nie. Przeczytaj uważnie i spróbuj ponownie. § Todavía no. Vuelve a leer e inténtalo otra vez.",
    auto: "CHOISIS : est-ce que tu sais le faire maintenant ? § ВИБЕРИ: чи вмієш ти це робити тепер? § WYBIERZ: czy umiesz to teraz zrobić? § ELIGE: ¿sabes hacerlo ahora?",
    micro: "Tu peux aussi toucher le micro du clavier et parler. § Можеш також натиснути мікрофон на клавіатурі й говорити. § Możesz też dotknąć mikrofonu na klawiaturze i mówić. § También puedes tocar el micrófono del teclado y hablar."
  };
  const img = d => d ? { image: d.src, legendeImage: d.legende } : {};
  const lien = l => ({ url: l[0], label: O(l[1]) });
  const base = (verbe, consigne, aide) => ({ picto: null, verbe, consigne: L(consigne), bravo: L(F.bravo), erreur: L(F.erreur), aides: [L(aide)] });
  const X = {
    doc: (n, src, legende, credit) => ({ n, src, legende: L(legende), credit: credit || "Réalisé par T.Marlair." }),
    extrait: (n, textes, legende, credit) => ({ n, texte: textes.map(L), legende: L(legende), credit }),
    R: (titre, textes, o) => { o = o || {}; return Object.assign({ type: "ressource", titre: L(titre), contenu: { docs: o.docs, textes: textes.map(L), liste: (o.liste || []).map(L), liens: (o.liens || []).map(lien) } }, o.plus ? { plus: true } : {}); },
    // o.doc : document gardé sous les yeux pendant toute l'activité (à côté ou replié) ; o.sans : [numéros des étapes où il ne sert pas]
    A: (titre, etapes, o) => Object.assign({ type: "activite", titreAct: L(titre), etapesAct: etapes }, o || {}),
    M: questions => ({ type: "minitest", questions }),
    S: (liste, liens) => ({ type: "synthese", titre: L(F.retiens), contenu: { liste: liste.map(L), liens: (liens || []).map(lien) } }),
    Q: (critere, consigne, options, explication, doc) => Object.assign({ critere, consigne: L(consigne), options: options.map(opt), explication: L(explication) }, doc ? { doc } : {}),
    choix: (consigne, options, bravo, aide, doc, l) => Object.assign(base("CHOISIS", consigne, aide), { type: "choix", bravo: L(bravo), options: options.map((s, i) => { const x = opt(s); return Object.assign({ id: "o" + i }, x, { label: typeof x.label === "string" ? O(x.label) : x.label }); }) }, img(doc), l ? { lien: { url: l[0], label: O(l[1]), site: l[0].replace(/^https?:\/\/(www\.)?/, "").split("/")[0] } } : {}),
    classer: (consigne, bacs, elements, aide) => Object.assign(base("CLASSE", consigne, aide), { type: "classer", bacs: Object.entries(bacs).map(([id, t]) => ({ id, label: O(t) })), elements: Object.entries(elements).flatMap(([b, l]) => l.map((t, i) => ({ id: b + i, label: O(t), bac: b }))) }),
    ordre: (consigne, elements, debut, fin, aide) => Object.assign(base("RANGE", consigne, aide), { type: "ordre", debut: L(debut), fin: L(fin), elements: elements.map((t, i) => ({ id: "r" + i, label: O(t) })) }),
    nombre: (consigne, reponse, unite, bravo, aide, doc) => Object.assign(base("CALCULE", consigne, aide), { type: "nombre", reponse, unite, bravo: L(bravo) }, img(doc)),
    ecrire: (consigne, amorces, aide) => ({ type: "ecrire", picto: null, verbe: "ÉCRIS", consigne: L(consigne), amorces, placeholder: amorces[0] + "…", astuce: L(F.micro), aides: [L(aide)] })
  };
  const AUTO = () => ({ type: "auto", picto: 3245, verbe: "CHOISIS", consigne: L(F.auto) });
  const avant = (a, t) => { const y = L(t); return { fr: a[0] + " : " + y.fr, uk: a[1] + ": " + y.uk, pl: a[2] + ": " + y.pl, es: a[3] + ": " + y.es, rn: null }; };

  X.MODULE = function (m) {
    const d = m.matiere || "social", id = (d === "social" ? "soc-" : d + "-") + m.id;
    P.sequences.push(...m.seqs.map((s, k) => {
      const sid = id + "-" + (k + 1), etapes = [];
      s.etapes.forEach((e, i) => {
        if (e.type === "activite") {
          const aid = sid + "-act" + (e.plus ? "-plus" : "");
          D.activites.push({ id: aid, discipline: d, picto: null, motsAppris: [], titre: e.titreAct, objectif: L(s.objectif), etapes: [...e.etapesAct.map((x, i) => e.doc && !x.image && !(e.sans || []).includes(i + 1) ? Object.assign({ doc: e.doc }, x) : x), AUTO()] });
          etapes.push(Object.assign({ type: "activite", activite: aid }, e.plus ? { plus: true } : {}));
        } else if (e.type === "minitest") {
          P.tests.push({ id: "test-" + sid, titre: avant(["Mini-test", "Міні-тест", "Mini-test", "Mini-prueba"], s.titre), questions: e.questions });
          etapes.push({ type: "minitest", test: "test-" + sid });
        } else etapes.push(e);
      });
      return { id: sid, titre: L(s.titre), objectif: L(s.objectif), criteres: Object.entries(s.criteres).map(([c, t]) => ({ id: c, t: L(t) })), etapes };
    }));
    P.tests.push({ id: "bilan-" + id, titre: avant(["Test de fin", "Підсумковий тест", "Test końcowy", "Prueba final"], m.titre), questions: m.bilan });
    const t = L(m.titre), num = x => m.n + ". " + x;
    P.chapitres.push({ id, discipline: d, verrou: { min: 0.5 }, titre: { fr: num(t.fr), uk: num(t.uk), pl: num(t.pl), es: num(t.es), rn: null }, dejaVu: m.vu.map(L), sequences: m.seqs.map((_, k) => id + "-" + (k + 1)), bilan: "bilan-" + id });
  };
  window.SOCIAL = X;
})();
