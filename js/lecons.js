/* Leçons : l'élève choisit sa matière (ou un peu de tout), suit des séquences
   (ressources, activités, mini-tests, synthèses) et passe un test à la fin de chaque chapitre.
   Évaluation = avancement (étapes faites) + maîtrise (guide de maîtrise, d'après les mini-tests).
   Le contenu est dans js/parcours.js. Tout reste sur l'iPad. */
(function () {
  "use strict";
  const A = window.APP;
  const P = window.PARCOURS || { chapitres: [], sequences: [], tests: [] };
  const { ic, esc, fr, ligneTrad, texte, cadre, aller, boutonsSon } = A;
  const $ = (s, el) => (el || document).querySelector(s);

  /* ---------- Textes ---------- */
  const T = {
    choisis: { fr: "Aujourd'hui, je travaille…", uk: "Сьогодні я працюю над…", pl: "Dzisiaj pracuję nad…", es: "Hoy trabajo en…", rn: null },
    choisisConsigne: { fr: "CHOISIS une matière. Tu peux aussi faire un peu de tout.", uk: "ВИБЕРИ предмет. Можна також потроху всього.", pl: "WYBIERZ przedmiot. Możesz też zrobić trochę wszystkiego.", es: "ELIGE una asignatura. También puedes hacer un poco de todo.", rn: null },
    tout: { fr: "Un peu de tout", uk: "Потроху всього", pl: "Trochę wszystkiego", es: "Un poco de todo", rn: null },
    toutBut: { fr: "Une étape dans chaque matière", uk: "Один крок з кожного предмета", pl: "Jeden krok z każdego przedmiotu", es: "Un paso de cada asignatura", rn: null },
    avancement: { fr: "Avancement", uk: "Поступ", pl: "Postęp", es: "Avance", rn: null },
    maitrise: { fr: "Maîtrise", uk: "Засвоєння", pl: "Opanowanie", es: "Dominio", rn: null },
    guide: { fr: "Guide de maîtrise", uk: "Що я маю вміти", pl: "Co mam umieć", es: "Lo que tengo que saber hacer", rn: null },
    guideConsigne: { fr: "TOUCHE une couleur pour dire où tu en es.", uk: "ТОРКНИСЬ кольору, щоб показати, де ти зараз.", pl: "DOTKNIJ koloru, żeby pokazać, gdzie jesteś.", es: "TOCA un color para decir cómo vas.", rn: null },
    dejaVu: { fr: "Dans ce module", uk: "У цьому модулі", pl: "W tym module", es: "En este módulo", rn: null },
    prochaine: { fr: "Prochaine étape", uk: "Наступний крок", pl: "Następny krok", es: "Siguiente paso", rn: null },
    commencer: { fr: "Commencer", uk: "Почати", pl: "Zacznij", es: "Empezar", rn: null },
    refaire: { fr: "Refaire", uk: "Повторити", pl: "Powtórz", es: "Repetir", rn: null },
    revoir: { fr: "Revoir", uk: "Переглянути", pl: "Zobacz znowu", es: "Volver a ver", rn: null },
    fait: { fr: "Fait", uk: "Зроблено", pl: "Zrobione", es: "Hecho", rn: null },
    termine: { fr: "Terminé", uk: "Завершено", pl: "Ukończone", es: "Terminado", rn: null },
    etapes: { fr: "Les étapes", uk: "Кроки", pl: "Kroki", es: "Los pasos", rn: null },
    objectif: { fr: "Objectif", uk: "Мета", pl: "Cel", es: "Objetivo", rn: null },
    chapitre: { fr: "Module", uk: "Модуль", pl: "Moduł", es: "Módulo", rn: null },
    ressources: { fr: "Mes ressources", uk: "Мої матеріали", pl: "Moje materiały", es: "Mis recursos", rn: null },
    ressource: { fr: "Ressource", uk: "Матеріал", pl: "Materiał", es: "Recurso", rn: null },
    activite: { fr: "Activité", uk: "Завдання", pl: "Zadanie", es: "Actividad", rn: null },
    minitest: { fr: "Mini-test", uk: "Міні-тест", pl: "Mini-test", es: "Mini-prueba", rn: null },
    synthese: { fr: "Synthèse", uk: "Підсумок", pl: "Podsumowanie", es: "Síntesis", rn: null },
    plus: { fr: "Aller plus loin", uk: "Дізнатися більше", pl: "Dla chętnych", es: "Para ir más lejos", rn: null },
    plusTxt: { fr: "Cette étape est au choix. Elle ne bloque pas la suite.", uk: "Цей крок — за бажанням. Він не блокує наступні.", pl: "Ten krok jest dla chętnych. Nie blokuje dalszej drogi.", es: "Este paso es opcional. No bloquea los siguientes.", rn: null },
    boussole: { fr: "Mes idées", uk: "Мої ідеї", pl: "Moje poglądy", es: "Mis ideas", rn: null },
    bPrive: { fr: "Tes choix restent secrets. Rien n'est gardé, rien n'est envoyé au professeur, et il n'y a pas de points.", uk: "Твій вибір — таємниця. Нічого не зберігається й не надсилається вчителю, балів немає.", pl: "Twoje wybory są tajne. Nic nie jest zapisywane ani wysyłane do nauczyciela i nie ma punktów.", es: "Tus elecciones son secretas. No se guarda nada, no se envía nada al profesor y no hay puntos.", rn: null },
    bConsigne: { fr: "CHOISIS une ou deux propositions qui te plaisent. Les noms des partis sont cachés.", uk: "ВИБЕРИ одну або дві пропозиції, які тобі подобаються. Назви партій приховано.", pl: "WYBIERZ jedną lub dwie propozycje, które ci się podobają. Nazwy partii są ukryte.", es: "ELIGE una o dos propuestas que te gusten. Los nombres de los partidos están ocultos.", rn: null },
    bPasser: { fr: "Passer cette activité", uk: "Пропустити це завдання", pl: "Pomiń to zadanie", es: "Saltar esta actividad", rn: null },
    bFin: { fr: "Qui a proposé tes idées préférées ?", uk: "Хто запропонував ідеї, які тобі сподобалися?", pl: "Kto zaproponował pomysły, które wybrałeś?|Kto zaproponował pomysły, które wybrałaś?", es: "¿Quién propuso tus ideas preferidas?", rn: null },
    bAucun: { fr: "Tu n'as rien choisi, et c'est ton droit.", uk: "Ти нічого не вибрав, і це твоє право.|Ти нічого не вибрала, і це твоє право.", pl: "Nic nie wybrałeś i masz do tego prawo.|Nic nie wybrałaś i masz do tego prawo.", es: "No has elegido nada, y estás en tu derecho.", rn: null },
    bNuance: { fr: "Attention : ces quelques phrases ne résument pas un programme. Elles datent de 2024 et un parti peut changer d'avis. Pour te faire une opinion, lis les programmes et compare.", uk: "Увага: ці кілька речень — не вся програма. Вони з 2024 року, і партія може змінити думку. Щоб мати власну думку, читай програми й порівнюй.", pl: "Uwaga: tych kilka zdań to nie cały program. Pochodzą z 2024 roku, a partia może zmienić zdanie. Żeby wyrobić sobie opinię, czytaj programy i porównuj.", es: "Atención: estas frases no resumen un programa. Son de 2024 y un partido puede cambiar de opinión. Para formarte una opinión, lee los programas y compara.", rn: null },
    bEffacer: { fr: "Effacer et recommencer", uk: "Стерти й почати знову", pl: "Usuń i zacznij od nowa", es: "Borrar y empezar de nuevo", rn: null },
    bilan: { fr: "Test de fin de module", uk: "Тест у кінці модуля", pl: "Test na koniec modułu", es: "Prueba de fin de módulo", rn: null },
    etapeVerrou: { fr: "Les étapes s'ouvrent une par une. Termine d'abord l'étape d'avant.", uk: "Кроки відкриваються по одному. Спочатку заверши попередній крок.", pl: "Kroki otwierają się po kolei. Najpierw ukończ poprzedni krok.", es: "Los pasos se abren uno a uno. Primero termina el paso anterior.", rn: null },
    bilanVerrou: { fr: "Termine d'abord toutes les séquences du module.", uk: "Спочатку закінчи усі частини модуля.", pl: "Najpierw skończ wszystkie części modułu.", es: "Primero termina todas las partes del módulo.", rn: null },
    moi: { fr: "Moi", uk: "Я", pl: "Ja", es: "Yo", rn: null },
    test: { fr: "Test", uk: "Тест", pl: "Test", es: "Prueba", rn: null },
    jeMaitrise: { fr: "Je maîtrise", uk: "Я вмію", pl: "Umiem", es: "Lo domino", rn: null },
    presque: { fr: "Presque", uk: "Майже", pl: "Prawie", es: "Casi", rn: null },
    pasEncore: { fr: "Pas encore", uk: "Ще ні", pl: "Jeszcze nie", es: "Todavía no", rn: null },
    pasTeste: { fr: "Pas encore testé", uk: "Ще не перевірено", pl: "Jeszcze nie sprawdzone", es: "Aún sin prueba", rn: null },
    jaiLu: { fr: "J'ai lu", uk: "Я прочитав|Я прочитала", pl: "Przeczytałem|Przeczytałam", es: "Lo he leído", rn: null },
    valider: { fr: "Valider", uk: "Підтвердити", pl: "Zatwierdź", es: "Validar", rn: null },
    resultatVoir: { fr: "Voir mon résultat", uk: "Побачити результат", pl: "Zobacz wynik", es: "Ver mi resultado", rn: null },
    resultat: { fr: "Ton résultat", uk: "Твій результат", pl: "Twój wynik", es: "Tu resultado", rn: null },
    bonnes: { fr: "bonnes réponses", uk: "правильних відповідей", pl: "dobrych odpowiedzi", es: "respuestas correctas", rn: null },
    meilleur: { fr: "Meilleur résultat", uk: "Найкращий результат", pl: "Najlepszy wynik", es: "Mejor resultado", rn: null },
    testConsigne: { fr: "Un mini-test sert à voir ce que tu sais déjà. Tu peux le refaire.", uk: "Міні-тест показує, що ти вже знаєш. Його можна пройти ще раз.", pl: "Mini-test pokazuje, co już umiesz. Możesz go powtórzyć.", es: "Una mini-prueba sirve para ver lo que ya sabes. Puedes repetirla.", rn: null },
    bilanConsigne: { fr: "Ce test montre ce que tu as appris dans tout le module.", uk: "Цей тест показує, чого ти навчився в усьому модулі.|Цей тест показує, чого ти навчилася в усьому модулі.", pl: "Ten test pokazuje, czego nauczyłeś się w całym module.|Ten test pokazuje, czego nauczyłaś się w całym module.", es: "Esta prueba muestra lo que has aprendido en todo el módulo.", rn: null },
    questions: { fr: "questions", uk: "питань", pl: "pytań", es: "preguntas", rn: null },
    bonne: { fr: "Bonne réponse.", uk: "Правильно.", pl: "Dobra odpowiedź.", es: "Respuesta correcta.", rn: null },
    laBonne: { fr: "La bonne réponse est :", uk: "Правильна відповідь:", pl: "Poprawna odpowiedź:", es: "La respuesta correcta es:", rn: null },
    retourSeq: { fr: "Retour à la séquence", uk: "Назад до теми", pl: "Wróć do tematu", es: "Volver al tema", rn: null },
    retourMatiere: { fr: "Retour à la matière", uk: "Назад до предмета", pl: "Wróć do przedmiotu", es: "Volver a la asignatura", rn: null },
    erreurs: { fr: "Revoir mes erreurs", uk: "Переглянути мої помилки", pl: "Powtórz moje błędy", es: "Repasar mis errores", rn: null },
    erreursOk: { fr: "Tu as corrigé toutes tes erreurs. Tu peux refaire le test pour améliorer ton résultat.", uk: "Усі помилки виправлено. Можеш пройти тест ще раз, щоб покращити результат.", pl: "Wszystkie błędy poprawione. Możesz powtórzyć test, żeby poprawić wynik.", es: "Has corregido todos tus errores. Puedes repetir la prueba para mejorar tu resultado.", rn: null },
    erreursReste: { fr: "Il reste des erreurs. Relis l'explication, puis recommence.", uk: "Ще є помилки. Прочитай пояснення ще раз і спробуй знову.", pl: "Zostały jeszcze błędy. Przeczytaj wyjaśnienie i spróbuj ponownie.", es: "Quedan errores. Vuelve a leer la explicación y empieza otra vez.", rn: null },
    echauff: { fr: "Échauffement", uk: "Розминка", pl: "Rozgrzewka", es: "Calentamiento", rn: null },
    echauffBut: { fr: "Quelques questions sur ce que tu as déjà appris.", uk: "Кілька питань про те, що ти вже вивчив.|Кілька питань про те, що ти вже вивчила.", pl: "Kilka pytań o tym, czego już się nauczyłeś.|Kilka pytań o tym, czego już się nauczyłaś.", es: "Unas preguntas sobre lo que ya has aprendido.", rn: null },
    echauffFait: { fr: "Échauffement fait. À demain !", uk: "Розминку завершено. До завтра!", pl: "Rozgrzewka zrobiona. Do jutra!", es: "Calentamiento hecho. ¡Hasta mañana!", rn: null },
    echauffRien: { fr: "Rien à revoir aujourd'hui. Continue tes leçons.", uk: "Сьогодні нічого повторювати. Продовжуй уроки.", pl: "Dziś nie ma nic do powtórki. Kontynuuj lekcje.", es: "Hoy no hay nada que repasar. Sigue con tus lecciones.", rn: null },
    autreMatiere: { fr: "Choisir une autre matière", uk: "Вибрати інший предмет", pl: "Wybierz inny przedmiot", es: "Elegir otra asignatura", rn: null },
    premier: { fr: "Commence ta première leçon", uk: "Почни свій перший урок", pl: "Zacznij pierwszą lekcję", es: "Empieza tu primera lección", rn: null },
    retourAccueil: { fr: "Retour à l'accueil", uk: "На головну", pl: "Wróć do startu", es: "Volver al inicio", rn: null },
    nouveauDoc: { fr: "Un nouveau document entre dans ton musée.", uk: "У твоєму музеї новий документ.", pl: "W twoim muzeum jest nowy dokument.", es: "Un nuevo documento entra en tu museo.", rn: null },
    monMusee: { fr: "Mon musée", uk: "Мій музей", pl: "Moje muzeum", es: "Mi museo", rn: null },
    rien: { fr: "Tout est fini ici. Bravo !", uk: "Тут усе зроблено. Молодець!", pl: "Tu wszystko zrobione. Brawo!", es: "Aquí todo está hecho. ¡Bien!", rn: null }
  };
  const TYPE_ICONE = { ressource: "lire", activite: "jouer", minitest: "cible", synthese: "etoile", bilan: "trophee", boussole: "question" };

  /* ---------- État (dans le profil de la tablette) ---------- */
  function E() {
    const S = A.S;
    S.parcours = S.parcours || {};
    const p = S.parcours;
    p.faits = p.faits || {}; p.tests = p.tests || {}; p.auto = p.auto || {}; p.jours = p.jours || {};
    return p;
  }
  const aujourdhui = () => new Date().toISOString().slice(0, 10);
  function noterJour(choix) {
    const j = E().jours[aujourdhui()] = E().jours[aujourdhui()] || [];
    if (!j.includes(choix)) { j.push(choix); A.sauver(); }
  }

  /* ---------- Lecture du parcours ---------- */
  const discipline = id => A.D.disciplines.find(d => d.id === id);
  const seq = id => P.sequences.find(s => s.id === id);
  const test = id => P.tests.find(t => t.id === id);
  const tousChapitresDe = d => P.chapitres.filter(c => c.discipline === d);
  /* Chapitre verrouillé ?
     verrou: { test, min }      → s'ouvre quand le test (ex. rappels) est réussi à au moins « min » (0.5 = 50 %).
     verrou: { min }            → pas de condition de départ ; seul l'ordre des modules compte.
     Aucune matière ne dépend d'une autre. Dans un chapitre, les étapes s'ouvrent une par une (etapeOuverte).
     recompense: { nb, min }    → BONUS : s'ouvre quand « nb » tests de fin de module (chapitres avec verrou) sont réussis.
     Le prof peut ouvrir un chapitre pour une tablette : S.parcours.ouverts[id] = true. */
  const reussi = (id, min) => { const r = E().tests[id]; return !!r && r.total > 0 && r.meilleurNb / r.total >= (min == null ? 0.5 : min); };
  const surChemin = c => /^pr-/.test(c.id) || !!c.verrou;
  function precedent(ch) {
    const l = P.chapitres.filter(c => c.discipline === ch.discipline && surChemin(c));
    const i = l.indexOf(ch);
    return i > 0 ? l[i - 1] : null;
  }
  function ouvert(ch) {
    if ((E().ouverts || {})[ch.id]) return true;
    if (A.S.profil && A.S.profil.demo) return true; // profil de démonstration : tout est ouvert pour que le prof voie tout
    // Chapitre déjà commencé (par exemple « la Belgique », avant l'arrivée des autres modules) : il reste ouvert, rien n'est perdu.
    if (seqsDe(ch).some(s => s.etapes.some((_, i) => etapeFaite(s, i))) || (ch.bilan && E().tests[ch.bilan])) return true;
    if (ch.verrou && ch.verrou.test && !reussi(ch.verrou.test, ch.verrou.min)) return false;
    // Parcours dans l'ordre (comme un jeu) : un module s'ouvre quand le test de fin du module d'avant est réussi.
    const prec = precedent(ch);
    if (ch.verrou && prec && prec.bilan && !reussi(prec.bilan, ch.verrou.min)) return false;
    if (ch.recompense) {
      const faits = P.chapitres.filter(c => c.verrou && c.bilan && reussi(c.bilan, ch.recompense.min)).length;
      if (faits < ch.recompense.nb) return false;
    }
    return true;
  }
  const chapitresDe = d => tousChapitresDe(d).filter(ouvert);
  const seqsDe = ch => ch.sequences.map(seq).filter(Boolean);
  const chapitreDeSeq = id => P.chapitres.find(c => c.sequences.includes(id));
  const chapitreDeBilan = id => P.chapitres.find(c => c.bilan === id);
  const titreEtape = e => e.titre ? fr(e.titre)
    : e.type === "activite" ? fr((A.D.activites.find(a => a.id === e.activite) || {}).titre)
    : e.type === "minitest" ? fr((test(e.test) || {}).titre) : "";

  function etapeFaite(s, i) {
    const e = s.etapes[i];
    if (e.type === "activite") { const p = A.S.progres[e.activite] || {}; return !!(p.fini || p.dejaFini); }
    if (e.type === "minitest") return !!E().tests[e.test];
    return !!E().faits[s.id + ":" + i];
  }
  /* Une étape s'ouvre quand toutes celles d'avant (dans le même chapitre) sont faites. Une étape déjà faite reste ouverte.
     Profil de démonstration et chapitre ouvert par le prof : tout est ouvert. */
  function etapeOuverte(s, i) {
    const ch = chapitreDeSeq(s.id);
    if (!ch) return true;
    if ((E().ouverts || {})[ch.id] || (A.S.profil && A.S.profil.demo)) return true;
    if (!ouvert(ch)) return false;
    if (etapeFaite(s, i)) return true;
    for (const x of seqsDe(ch)) {
      const n = x.id === s.id ? i : x.etapes.length;
      for (let k = 0; k < n; k++) if (!x.etapes[k].plus && !etapeFaite(x, k)) return false; // « Aller plus loin » (plus: true) ne bloque jamais la suite
      if (x.id === s.id) return true;
    }
    return true;
  }
  const seqOuverte = s => s.etapes.some((_, i) => etapeOuverte(s, i));
  /* Activité pas encore accessible → route de sa séquence (sinon null). */
  function activiteBloquee(id) {
    for (const s of P.sequences) {
      const i = s.etapes.findIndex(e => e.activite === id);
      if (i >= 0) return etapeOuverte(s, i) ? null : "seq-" + s.id;
    }
    return null;
  }
  function avSeq(s) {
    const n = s.etapes.filter(e => !e.plus).length;
    if (!n) return null;
    const f = s.etapes.filter((e, i) => !e.plus && etapeFaite(s, i)).length;
    return { f, n, pct: Math.round((f / n) * 100) };
  }
  const seqFinie = s => { const a = avSeq(s); return !!a && a.f === a.n; };
  function bilanOuvert(ch) {
    const pleines = seqsDe(ch).filter(s => s.etapes.length);
    return pleines.length > 0 && pleines.every(seqFinie);
  }
  /* Niveau d'un critère d'après les tests : meilleur taux de réussite sur les questions de ce critère. */
  function niveauTest(critId) {
    let best = null;
    P.tests.forEach(t => {
      const r = E().tests[t.id];
      if (r && r.criteres && r.criteres[critId] != null) best = Math.max(best == null ? 0 : best, r.criteres[critId]);
    });
    if (best == null) return null;
    return best >= 0.8 ? "vert" : best >= 0.5 ? "orange" : "rouge";
  }
  function avDisc(d) {
    let f = 0, n = 0, crit = 0, critOk = 0;
    chapitresDe(d).forEach(ch => {
      seqsDe(ch).forEach(s => {
        const a = avSeq(s); if (a) { f += a.f; n += a.n; }
        s.criteres.forEach(c => { crit++; if (niveauTest(c.id) === "vert") critOk++; });
      });
      if (ch.bilan && test(ch.bilan) && seqsDe(ch).some(s => s.etapes.length)) { n++; if (E().tests[ch.bilan]) f++; }
    });
    return n ? { f, n, pct: Math.round((f / n) * 100), crit, critOk } : null;
  }
  const etatChap = ch => {
    let f = 0, n = 0;
    seqsDe(ch).forEach(s => { const a = avSeq(s); if (a) { f += a.f; n += a.n; } });
    const b = ch.bilan && test(ch.bilan);
    if (b) { n++; if (E().tests[ch.bilan]) f++; }
    return { fait: b ? !!E().tests[ch.bilan] : (n > 0 && f === n), pct: n ? Math.round((f / n) * 100) : 0 };
  };
  /* Avancement montré à l'élève : modules finis sur la carte (toute la matière, pas seulement ce qui est ouvert). */
  function avCarte(d) {
    const l = tousChapitresDe(d).filter(c => window.CARTEJEU.surCarte(c));
    return { f: l.filter(c => etatChap(c).fait).length, n: l.length || 1 };
  }
  const ligneAv = d => { const a = avCarte(d); return `<span class="ligne-av">${barre(Math.round(a.f / a.n * 100))}<b>${a.f} / ${a.n}</b></span>`; };
  /* Première étape pas encore faite d'une matière (dans l'ordre du parcours). */
  function prochaine(d) {
    for (const ch of chapitresDe(d)) {
      for (const s of seqsDe(ch)) {
        const i = s.etapes.findIndex((e, k) => !e.plus && !etapeFaite(s, k));
        if (i >= 0) return { s, i, e: s.etapes[i] };
      }
      if (bilanOuvert(ch) && ch.bilan && !E().tests[ch.bilan]) return { bilan: ch.bilan, ch };
    }
    return null;
  }

  /* ---------- Morceaux d'interface ---------- */
  function lienEtape(s, i) {
    const e = s.etapes[i];
    if (e.type === "activite") return "act-" + e.activite;
    if (e.type === "minitest") return "test-" + e.test;
    if (e.type === "boussole") return "bous-" + s.id + "--" + i;
    return "res-" + s.id + "--" + i;
  }
  /* Une case par étape : on voit combien il en reste. */
  const cases = a => `<span class="cases" role="img" aria-label="${a.f} / ${a.n}">${Array.from({ length: a.n }, (_, i) => `<i class="${i < a.f ? "on" : ""}"></i>`).join("")}</span>`;
  const barre = pct => `<span class="barre" role="img" aria-label="${pct} %"><i style="width:${pct}%"></i></span>`;
  const T2 = (k, opts) => texte(T[k], opts);
  function lampe(niv, petit) {
    if (!niv) return `<span class="lampe-niv vide ${petit ? "p" : ""}" title="${esc(fr(T.pasTeste))}"></span>`;
    const lbl = { vert: T.jeMaitrise, orange: T.presque, rouge: T.pasEncore }[niv];
    return `<span class="lampe-niv ${niv} ${petit ? "p" : ""}" title="${esc(fr(lbl))}">${niv === "vert" ? ic("ok") : niv === "rouge" ? ic("x") : "~"}</span>`;
  }
  function badgeNiveau(niv) {
    if (!niv) return `<span class="niv vide">${lampe(null, true)}${esc(fr(T.pasTeste))}</span>`;
    const lbl = { vert: T.jeMaitrise, orange: T.presque, rouge: T.pasEncore }[niv];
    return `<span class="niv ${niv}">${lampe(niv, true)}${esc(fr(lbl))}</span>`;
  }
  function entete(titreObj, retourHref, extra, cls) {
    return `<div class="bandeau ${cls || ""}">
      <a class="rond retour" href="#${retourHref}" aria-label="Retour">${ic("gauche")}</a>
      <div><h1>${esc(fr(titreObj))}</h1>${ligneTrad(titreObj)}</div>
      ${extra || ""}
    </div>`;
  }
  const exemple = o => o && o.exemple ? `<span class="etiquette exemple">Exemple</span>`
    : o && o.prerequis ? `<span class="etiquette rappel">${esc(fr({ fr: "Rappel" }))}</span>`
    : o && o.recompense ? `<span class="etiquette bonus">${ic("etoile")} Bonus</span>` : "";

  /* ---------- Écran 1 : choisir sa matière ---------- */
  /* Extrait de la carte de la matière */
  const extrait = d => window.CARTEJEU ? `<span class="extrait" style="background-image:url(${window.CARTEJEU.fond(d)})"></span>` : "";
  function ecranChoix() {
    const tuiles = A.D.disciplines.map(d => {
      const av = avDisc(d.id);
      const pr = av ? prochaine(d.id) : null;
      if (!av) return `<div class="tuile matiere vide" data-espace="${d.id}">${extrait(d.id)}<span class="corps-tuile">
          <h2>${esc(fr(d.t))}${ligneTrad(d.t)}</h2><p class="petit">${esc(fr(d.but))}</p>
          <span class="etiquette">${esc(fr(A.D.ui.bientot))}</span></span></div>`;
      return `<a class="tuile matiere" href="#disc-${d.id}" data-espace="${d.id}">${extrait(d.id)}<span class="corps-tuile">
          <h2>${esc(fr(d.t))}${ligneTrad(d.t)}</h2><p class="petit">${esc(fr(d.but))}</p>
          ${ligneAv(d.id)}
        </span></a>`;
    }).join("");
    cadre(`
      <h1 style="margin-top:8px">${T2("choisis")}</h1>
      <p class="consigne-texte" style="margin-top:8px">${T2("choisisConsigne", { gras: true })}</p>
      <div class="tuiles matieres bloc">${tuiles}
        <a class="tuile matiere tout" href="#tout"><span class="extraits">${A.D.disciplines.map(d => extrait(d.id)).join("")}</span><span class="corps-tuile">
          <h2>${esc(fr(T.tout))}${ligneTrad(T.tout)}</h2><p class="petit">${esc(fr(T.toutBut))}</p>
        </span>${ic("droite")}</a>
      </div>`, "", "lecons");
  }

  /* ---------- Écran 2 : un peu de tout ---------- */
  function ecranTout() {
    noterJour("tout");
    const cartes = A.D.disciplines.map(d => {
      if (!avDisc(d.id)) return "";
      const pr = prochaine(d.id);
      if (!pr) return `<div class="carte-plate prochaine" data-espace="${d.id}"><span class="etiquette pastille-disc">${esc(fr(d.t))}</span><p>${ic("fini")} ${T2("rien")}</p></div>`;
      if (pr.bilan) return `<div class="carte-plate prochaine" data-espace="${d.id}"><span class="etiquette pastille-disc">${esc(fr(d.t))}</span>
          <h2>${ic("trophee")} ${esc(fr(T.bilan))}</h2>${ligneTrad(T.bilan)}
          <a class="btn btn-principal" href="#test-${pr.bilan}" data-retour="tout">${esc(fr(A.D.ui.continuer))} ${ic("droite")}</a></div>`;
      return `<div class="carte-plate prochaine" data-espace="${d.id}"><span class="etiquette pastille-disc">${esc(fr(d.t))}</span>
          <h2>${esc(fr(pr.s.titre))}</h2>${ligneTrad(pr.s.titre)}
          <p class="type-etape">${ic(TYPE_ICONE[pr.e.type])} <b>${esc(fr(T[pr.e.type]))}</b> · ${esc(titreEtape(pr.e))}</p>
          <a class="btn btn-principal" href="#${lienEtape(pr.s, pr.i)}" data-retour="tout">${esc(fr(A.D.ui.continuer))} ${ic("droite")}</a></div>`;
    }).join("");
    cadre(entete(T.tout, "lecons", "", "neutre") + `<div class="grille-prochaines bloc">${cartes}</div>`, "", "lecons");
  }

  /* Chapitre encore fermé : on montre ce qui arrive (titres) et comment l'ouvrir. */
  const T_FERME = {
    verrou: { fr: "Réussis d'abord le test des rappels pour ouvrir ce module.", uk: "Спочатку склади тест повторення, щоб відкрити цей модуль.", pl: "Najpierw zalicz test powtórki, żeby otworzyć ten moduł.", es: "Primero aprueba la prueba de repaso para abrir este módulo.", rn: null },
    ordre: { fr: "Réussis d'abord le test de fin du module d'avant :", uk: "Спочатку склади підсумковий тест попереднього модуля:", pl: "Najpierw zalicz test końcowy poprzedniego modułu:", es: "Primero aprueba la prueba final del módulo anterior:", rn: null },
    bonus: { fr: "Module bonus : réussis 2 tests de fin de module pour l'ouvrir.", uk: "Бонусний модуль: склади 2 тести в кінці модулів, щоб його відкрити.", pl: "Moduł bonusowy: zalicz 2 testy końcowe modułów, żeby go otworzyć.", es: "Módulo extra: aprueba 2 pruebas de fin de módulo para abrirlo.", rn: null }
  };
  /* Contenu d'un chapitre : ses séquences, puis son test de fin. */
  function lignesChapitre(ch) {
    const id = ch.discipline;
    if (!ouvert(ch)) {
      const prec = precedent(ch);
      const parOrdre = !ch.recompense && ch.verrou && (!ch.verrou.test || reussi(ch.verrou.test, ch.verrou.min)) && prec && /^pr-/.test(prec.id) === false;
      const msg = ch.recompense ? T_FERME.bonus : parOrdre ? T_FERME.ordre : T_FERME.verrou;
      return `<p class="msg-ferme">${ic("verrou")} ${parOrdre ? `<span>${esc(fr(msg))} <b>${esc(fr(prec.titre))}</b>${ligneTrad(msg)}</span>` : `<span>${texte(msg)}</span>`}</p>
        <ol class="parcours">${seqsDe(ch).map((s, si) => `<li class="ligne-seq verrou"><span class="num-seq">${si + 1}</span><span class="txt"><b>${esc(fr(s.titre))}</b>${ligneTrad(s.titre)}</span></li>`).join("")}</ol>`;
    }
    const enCours = seqsDe(ch).find(s => seqOuverte(s) && !seqFinie(s));
    const seqs = seqsDe(ch).map((s, si) => {
      const a = avSeq(s);
      if (!a) return `<li class="ligne-seq bientot"><span class="num-seq">${si + 1}</span><span class="txt"><b>${esc(fr(s.titre))}</b>${ligneTrad(s.titre)}</span><span class="etiquette">${esc(fr(A.D.ui.bientot))}</span></li>`;
      if (!seqOuverte(s)) return `<li class="ligne-seq verrou"><span class="num-seq">${ic("verrou")}</span><span class="txt"><b>${esc(fr(s.titre))}</b>${ligneTrad(s.titre)}</span></li>`;
      const etat = a.f === a.n ? "fini" : s === enCours ? "en-cours" : "";
      return `<li><a class="ligne-seq ${etat}" href="#seq-${s.id}">
        <span class="num-seq">${a.f === a.n ? ic("ok") : si + 1}</span>
        <span class="txt"><b>${esc(fr(s.titre))}</b>${ligneTrad(s.titre)}</span>
        <span class="mesures">${cases(a)}<span class="lampes" aria-label="${esc(fr(T.guide))}">${s.criteres.map(c => lampe(niveauTest(c.id), true)).join("")}</span></span>
        ${ic("droite")}</a></li>`;
    }).join("");
    const t = ch.bilan && test(ch.bilan);
    let bilan = "";
    if (t) {
      const r = E().tests[ch.bilan];
      bilan = bilanOuvert(ch)
        ? `<li><a class="ligne-seq bilan ${r ? "fini" : "en-cours"}" href="#test-${ch.bilan}" data-retour="disc-${id}"><span class="num-seq">${ic("trophee")}</span>
            <span class="txt"><b>${esc(fr(T.bilan))}</b>${ligneTrad(T.bilan)}</span>${r ? `<span class="mesures"><span class="note"><b>${r.meilleurNb}</b> / ${r.total}</span></span>` : ""}${ic("droite")}</a></li>`
        : `<li class="ligne-seq bilan verrou"><span class="num-seq">${ic("verrou")}</span><span class="txt"><b>${esc(fr(T.bilan))}</b><span class="petit">${esc(fr(T.bilanVerrou))}</span>${ligneTrad(T.bilanVerrou)}</span></li>`;
    }
    return `<ol class="parcours">${seqs}${bilan}</ol>`;
  }
  const dejaVuDe = ch => (ch.dejaVu || []).length ? `<div class="deja-vu"><h3>${esc(fr(T.dejaVu))}</h3>${ligneTrad(T.dejaVu)}
      <ul>${ch.dejaVu.map(x => `<li>${texte(x)}</li>`).join("")}</ul></div>` : "";

  /* Fiche du module choisi sur la carte. Garde en mémoire le dernier module ouvert dans chaque matière. */
  const choix = {};
  function fiche(id) {
    const ch = P.chapitres.find(c => c.id === id);
    if (!ch) return "";
    choix[ch.discipline] = id;
    const im = window.CARTEJEU.image(id);
    return `<section class="fiche ${ouvert(ch) ? "" : "ferme"} ${im ? "" : "sans-photo"}" id="fiche" data-chap="${rangChap(ch)}">
      <div class="fiche-cote">
        ${im ? `<figure class="fiche-image"><img src="${im.src}" alt="" style="object-position:${im.position}">${im.credit ? `<figcaption>${esc(im.credit)}</figcaption>` : ""}</figure>` : ""}
        ${dejaVuDe(ch)}
      </div>
      <div class="fiche-corps">
        <h2>${esc(fr(ch.titre))}${ch.recompense ? ` ${exemple(ch)}` : ""}</h2>${ligneTrad(ch.titre)}
        ${lignesChapitre(ch)}
      </div>
    </section>`;
  }

  /* ---------- Écran 3 : une matière (la carte, puis la fiche du module choisi) ---------- */
  function ecranDisc(id) {
    const d = discipline(id);
    if (!d) return aller("lecons");
    noterJour(id);
    const av = avDisc(id);
    const tous = tousChapitresDe(id);
    const J = window.CARTEJEU;
    const places = J ? tous.filter(J.surCarte) : [];
    const etat = etatChap;
    if (places.length) {
      const k = places.findIndex(c => !etat(c).fait), enCours = places[k < 0 ? places.length - 1 : k].id;
      const vue = (A.S.parcours.carteVue || {})[id];
      // Rien de choisi, ou un module vient d'être réussi : on montre le module en cours.
      if (!places.some(c => c.id === choix[id]) || (vue != null && vue !== (k < 0 ? places.length : k))) choix[id] = enCours;
    }
    // « Continuer » suit la carte : la prochaine étape du premier module pas fini.
    const pr = prochaine(id);
    const suite = !pr ? null : pr.bilan ? { href: "test-" + pr.bilan, retour: "disc-" + id, titre: fr(T.bilan) } : { href: lienEtape(pr.s, pr.i), retour: "seq-" + pr.s.id, titre: titreEtape(pr.e) };
    const carte = places.length ? J.html({ disc: id, titre: d.t, retour: "lecons", chapitres: tous, choisi: choix[id], ouvert, rang: rangChap, etat, av: avCarte(id), suite }) : "";
    const autres = tous.filter(ch => !places.includes(ch)).map(ch => `<section class="bloc chapitre" id="chap-${ch.id}" data-chap="${rangChap(ch)}">
        <h2>${esc(fr(ch.titre))} ${exemple(ch)}</h2>${ligneTrad(ch.titre)}${dejaVuDe(ch)}${lignesChapitre(ch)}</section>`).join("");
    const res = [];
    chapitresDe(id).forEach(ch => seqsDe(ch).forEach(s => s.etapes.forEach((e, i) => {
      if ((e.type === "ressource" || e.type === "synthese") && etapeOuverte(s, i)) res.push(`<a class="ressource-lien" href="#res-${s.id}--${i}" data-retour="disc-${id}">${ic(TYPE_ICONE[e.type])}<span><b>${esc(fr(e.titre))}</b><span class="petit">${esc(fr(s.titre))}</span></span></a>`);
    })));
    const resume = av ? `<div class="resume-av"><span>${esc(fr(T.avancement))} ${barre(av.pct)} <b>${av.pct} %</b></span></div>` : "";
    cadre((carte ? carte + fiche(choix[id]) : entete(d.t, "lecons", resume))
      + (autres || (carte ? "" : `<p class="carte-plate bloc">${esc(fr(A.D.ui.bientot))}</p>`))
      + (res.length ? `<details class="bloc toutes-ressources"><summary><h2>${esc(fr(T.ressources))}${ligneTrad(T.ressources)}</h2><b>${res.length}</b></summary><div class="ressources">${res.join("")}</div></details>` : ""),
      id, "lecons");
    if (carte) J.animer(id);
  }

  /* ---------- Écran 4 : une séquence ---------- */
  function ecranSeq(id) {
    const s = seq(id);
    if (!s) return aller("lecons");
    const ch = chapitreDeSeq(id);
    if (ch && !ouvert(ch)) return aller("disc-" + ch.discipline);
    const d = ch ? ch.discipline : "";
    if (!A.S.dernier || A.S.dernier.r !== "seq-" + id) { A.S.dernier = { r: "seq-" + id, t: Date.now() }; A.sauver(); }
    const a = avSeq(s) || { f: 0, n: 0, pct: 0 };
    const prochain = s.etapes.findIndex((e, i) => !e.plus && !etapeFaite(s, i));
    const pastilles = `<div class="etapes">${s.etapes.map((e, i) => e.plus ? "" : `<i class="${etapeFaite(s, i) ? "fait" : i === prochain ? "actuel" : ""}"></i>`).join("")}</div>`;
    const etapes = s.etapes.map((e, i) => {
      const fait = etapeFaite(s, i);
      const lien = lienEtape(s, i);
      const lbl = fait ? (["ressource", "synthese", "boussole"].includes(e.type) ? T.revoir : T.refaire) : T.commencer;
      const libre = etapeOuverte(s, i);
      return `<li class="ligne-etape ${e.plus ? "plus" : ""} ${fait ? "fait" : ""} ${libre && i === prochain ? "actuelle" : ""} ${libre ? "" : "verrou"}">
        <span class="ico-etape">${fait ? ic("ok") : ic(libre ? TYPE_ICONE[e.type] : "verrou")}</span>
        <span class="txt"><span class="petit">${e.plus ? `<b class="marque-plus">${esc(fr(T.plus))}</b> ` : ""}${esc(fr(T[e.type]))}${fait ? `, ${esc(fr(T.fait)).toLowerCase()}` : ""}</span><b>${esc(titreEtape(e))}</b></span>
        ${libre ? `<a class="btn ${i === prochain ? "btn-principal" : "btn-secondaire"} btn-etape" href="#${lien}" data-retour="seq-${id}">${esc(fr(lbl))}</a>` : ""}
      </li>`;
    }).join("");
    const auto = E().auto;
    const guide = s.criteres.map(c => {
      const v = auto[c.id];
      return `<li class="critere">
        <div class="txt-crit"><p>${texte(c.t)}</p><div class="sons">${boutonsSon(c.t)}</div></div>
        <div class="evals">
          <div class="eval"><span class="petit">${esc(fr(T.moi))}</span>
            <div class="mini-feux">${["vert", "orange", "rouge"].map(k => `<button class="mini-feu ${k}" data-auto="${c.id}:${k}" aria-pressed="${v === k}" aria-label="${esc(fr({ vert: T.jeMaitrise, orange: T.presque, rouge: T.pasEncore }[k]))}">${k === "vert" ? ic("ok") : k === "rouge" ? ic("x") : "~"}</button>`).join("")}</div></div>
          <div class="eval"><span class="petit">${esc(fr(T.test))}</span>${badgeNiveau(niveauTest(c.id))}</div>
        </div>
      </li>`;
    }).join("");
    cadre(entete(s.titre, ch ? "disc-" + ch.discipline : "lecons", pastilles) + `
      <div class="objectif-seq bloc">${ic("cible")}<div><span class="petit">${esc(fr(T.objectif))}</span><p class="consigne-texte">${texte(s.objectif)}</p></div><div class="sons">${boutonsSon(s.objectif)}</div></div>
      <div class="seq-colonnes bloc">
        <section><h2>${esc(fr(T.etapes))}${ligneTrad(T.etapes)}</h2>
          <p class="ligne-av" style="margin-bottom:16px">${barre(a.pct)}<b>${a.f}/${a.n}</b></p>
          ${s.etapes.some((_, i) => !etapeOuverte(s, i)) ? `<p class="petit msg-etapes">${ic("verrou")} <span>${texte(T.etapeVerrou)}</span></p>` : ""}
          <ol class="liste-etapes">${etapes}</ol></section>
        ${s.criteres.length ? `<section class="guide carte"><h2>${esc(fr(T.guide))}${ligneTrad(T.guide)}</h2>
          <p class="petit" style="margin-bottom:16px">${texte(T.guideConsigne, { gras: true })}</p>
          <ul class="criteres">${guide}</ul></section>` : ""}
      </div>`, d, "lecons");
  }

  /* Document (trace du passé ou travail postérieur) : image dans un cadre papier + « Document N°X » + légende.
     doc = { n, src, legende: {fr, uk…}, credit, alt } — la légende ne dit jamais « trace » ou « travail postérieur ». */
  const T_DOC = { fr: "Document N°", uk: "Документ №", pl: "Dokument nr ", es: "Documento N.º ", rn: null };
  function figureDoc(d) {
    if (d.texte) return `<figure class="doc">
      <blockquote class="doc-cadre doc-texte">${d.texte.map(x => `<div class="paragraphe"><p>${texte(x)}</p><div class="sons">${boutonsSon(x)}</div></div>`).join("")}</blockquote>
      <figcaption><p><b class="doc-num">${esc(fr(T_DOC))}${esc(String(d.n))}</b> : ${texte(d.legende)}</p>${d.credit ? `<p class="doc-credit">${esc(d.credit)}</p>` : ""}</figcaption>
    </figure>`;
    return `<figure class="doc">
      <div class="doc-cadre"><img src="${esc(d.src)}" alt="${esc(d.alt ? fr(d.alt) : fr(d.legende))}"></div>
      <figcaption><div class="paragraphe"><p><b class="doc-num">${esc(fr(T_DOC))}${esc(String(d.n))}</b> : ${texte(d.legende)}</p><div class="sons">${boutonsSon(d.legende)}</div></div>
        ${d.credit ? `<p class="doc-credit">${esc(d.credit)}</p>` : ""}</figcaption>
    </figure>`;
  }

  /* ---------- Écran 5 : ressource ou synthèse ---------- */
  function ecranRes(r) {
    const [sid, idx] = r.split("--");
    const s = seq(sid); const i = parseInt(idx, 10);
    const e = s && s.etapes[i];
    if (!e) return aller("lecons");
    if (!etapeOuverte(s, i)) return aller("seq-" + sid);
    const ch = chapitreDeSeq(sid);
    const c = e.contenu || {};
    const retour = retourPour("res-" + r, "seq-" + sid);
    const fait = !!E().faits[sid + ":" + i];
    cadre(entete(e.titre, retour) + `
      <div class="ressource-corps ${e.type} bloc">
        <span class="etiquette">${ic(TYPE_ICONE[e.type])} ${esc(fr(T[e.type]))}</span>${e.plus ? ` <span class="etiquette marque-plus">${esc(fr(T.plus))}</span><p class="petit">${texte(T.plusTxt)}</p>` : ""}
        ${(c.docs || []).map(figureDoc).join("")}
        ${(c.textes || []).map(p => `<div class="paragraphe"><p class="consigne-texte">${texte(p)}</p><div class="sons">${boutonsSon(p)}</div></div>`).join("")}
        ${(c.liste || []).length ? `<ul class="liste-res">${c.liste.map(p => `<li><div><p>${texte(p)}</p></div><div class="sons">${boutonsSon(p)}</div></li>`).join("")}</ul>` : ""}
        ${(c.liens || []).length ? `<ul class="liens-utiles">${c.liens.map(l => `<li><a class="lien-recherche" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${ic("loupe")}<span><strong>${texte(l.label)}</strong><span class="petit">${esc(l.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0])}</span></span></a></li>`).join("")}</ul>` : ""}
        ${c.lien ? `<p><a class="btn btn-secondaire" href="${esc(c.lien.url)}" target="_blank" rel="noopener">${ic("droite")} ${esc(c.lien.label || c.lien.url)}</a></p>` : ""}
      </div>
      <div class="actions"><div class="droite">
        ${fait ? `<a class="btn btn-principal" href="#${retour}">${ic("ok")} ${esc(fr(T.fait))}</a>`
               : `<button class="btn btn-principal" data-lu="${sid}:${i}" data-vers="${retour}">${ic("ok")} ${esc(fr(T.jaiLu))}</button>`}
      </div></div>`, ch ? ch.discipline : "", "lecons");
  }

  /* ---------- « Mes idées » : l'élève choisit des propositions de partis sans voir les noms, puis il les découvre ----------
     DONNÉES SENSIBLES (opinion politique) : les choix restent dans la variable B, en mémoire vive. Ils ne vont NI dans A.S (stockage),
     NI dans bilan() (serveur), NI dans le mode prof. Ils disparaissent dès qu'on quitte l'écran. Seul « étape vue » est noté, même si l'élève passe. */
  let B = null;
  function ecranBoussole(r) {
    const [sid, idx] = r.split("--");
    const s = seq(sid), i = parseInt(idx, 10), e = s && s.etapes[i];
    if (!e || e.type !== "boussole") return aller("lecons");
    if (!etapeOuverte(s, i)) return aller("seq-" + sid);
    const ch = chapitreDeSeq(sid), b = e.boussole;
    if (!B || B.r !== r) B = { r, n: -1, choix: b.themes.map(() => []), ordre: b.themes.map(t => auHasard(t.props.map((_, k) => k))) };
    const pied = x => `<div class="actions"><button class="btn btn-secondaire" data-lu="${sid}:${i}" data-vers="seq-${sid}">${esc(fr(T.bPasser))}</button><div class="droite">${x}</div></div>`;
    let corps;
    if (B.n < 0) corps = `<div class="ressource-corps bloc"><p class="note-privee">${ic("verrou")}<span>${texte(T.bPrive)}</span></p>
        ${b.intro.map(p => `<div class="paragraphe"><p class="consigne-texte">${texte(p)}</p><div class="sons">${boutonsSon(p)}</div></div>`).join("")}</div>
      ${pied(`<button class="btn btn-principal" data-bnav="1">${esc(fr(T.commencer))} ${ic("droite")}</button>`)}`;
    else if (B.n < b.themes.length) {
      const t = b.themes[B.n];
      corps = `<div class="consigne"><span class="num">${B.n + 1}</span><div class="corps"><p class="consigne-texte"><b>${esc(fr(t.t))}</b>${ligneTrad(t.t)}</p><p class="petit">${texte(T.bConsigne, { gras: true })}</p></div></div>
        <div class="options boussole">${B.ordre[B.n].map(k => `<button class="option" data-bchoix="${k}" aria-pressed="${B.choix[B.n].includes(k)}"><span>${texte(t.props[k].x)}</span></button>`).join("")}</div>
        ${pied(`${B.n ? `<button class="btn btn-secondaire" data-bnav="-1">${ic("gauche")}</button>` : ""}<button class="btn btn-principal" data-bnav="1">${esc(fr(A.D.ui.suivant))} ${ic("droite")}</button>`)}`;
    } else {
      const nb = {};
      B.choix.forEach((l, n) => l.forEach(k => { const p = b.themes[n].props[k].p; nb[p] = (nb[p] || 0) + 1; }));
      const tri = Object.keys(b.partis).sort((x, y) => (nb[y] || 0) - (nb[x] || 0) || x.localeCompare(y));
      const total = Object.values(nb).reduce((x, y) => x + y, 0);
      corps = `<div class="ressource-corps bloc"><h2>${esc(fr(T.bFin))}${ligneTrad(T.bFin)}</h2>
        ${total ? `<table class="table-idees"><tbody>${tri.map(p => `<tr><th><a href="${esc(b.partis[p].url)}" target="_blank" rel="noopener noreferrer">${esc(b.partis[p].nom)}</a></th><td><span class="jetons" aria-hidden="true">${"<i></i>".repeat(nb[p] || 0)}</span></td><td>${nb[p] || 0}</td></tr>`).join("")}</tbody></table>
        <ul class="liste-res">${B.choix.flatMap((l, n) => l.map(k => { const x = b.themes[n].props[k]; return `<li><div><p><b>${esc(b.partis[x.p].nom)}</b></p><p>${texte(x.x)}</p></div></li>`; })).join("")}</ul>` : `<p>${texte(T.bAucun)}</p>`}
        <p class="note-privee">${ic("ampoule")}<span>${texte(T.bNuance)}</span></p><p class="note-privee">${ic("verrou")}<span>${texte(T.bPrive)}</span></p><p class="doc-credit">${esc(b.source)}</p></div>
        <div class="actions"><button class="btn btn-secondaire" data-bnav="0">${esc(fr(T.bEffacer))}</button><div class="droite"><button class="btn btn-principal" data-lu="${sid}:${i}" data-vers="seq-${sid}">${ic("ok")} ${esc(fr(T.fait))}</button></div></div>`;
    }
    cadre(entete(e.titre, "seq-" + sid) + corps, ch ? ch.discipline : "", "lecons");
  }

  /* ---------- Écran 6 : mini-test ou test de fin de chapitre ---------- */
  let Q = null; // { id, n, choix, valide, bonnes: [bool] }
  function ecranTest(id) {
    const t = test(id);
    if (!t) return aller("lecons");
    const estBilan = !!chapitreDeBilan(id);
    const ch = chapitreDeBilan(id) || P.chapitres.find(c => seqsDe(c).some(s => s.etapes.some(e => e.test === id)));
    const d = ch ? ch.discipline : "";
    const sDe = P.sequences.find(s => s.etapes.some(e => e.test === id));
    const retour = retourPour("test-" + id, estBilan ? "disc-" + d : sDe ? "seq-" + sDe.id : "lecons");
    const r = E().tests[id];
    if (!r && sDe && !etapeOuverte(sDe, sDe.etapes.findIndex(e => e.test === id))) return aller("seq-" + sDe.id);
    if (!r && estBilan && !bilanOuvert(ch) && !(A.S.profil && A.S.profil.demo) && !(E().ouverts || {})[ch.id]) return aller("disc-" + d);

    if (!Q || Q.id !== id) {
      return cadre(entete(t.titre, retour) + `
        <div class="carte intro-test bloc">
          <div class="rond-test">${ic(estBilan ? "trophee" : "cible")}</div>
          <p class="consigne-texte">${T2(estBilan ? "bilanConsigne" : "testConsigne")}</p>
          <p class="petit">${t.questions.length} ${esc(fr(T.questions))}</p>
          ${r ? `<p class="meilleur">${esc(fr(T.meilleur))} : <b>${r.meilleurNb} / ${r.total}</b></p>` : ""}
          <div class="ligne-boutons">
            ${r && rateesDe(t).length ? `<button class="btn btn-principal" data-erreurs-start="${id}">${esc(fr(T.erreurs))} (${rateesDe(t).length})</button>` : ""}
            <button class="btn ${r && rateesDe(t).length ? "btn-secondaire" : "btn-principal"}" data-test-start="${id}">${esc(fr(r ? T.refaire : T.commencer))} ${ic("droite")}</button>
          </div>
        </div>`, d, "lecons");
    }

    if (Q.n >= Q.items.length) return Q.mode === "erreurs" ? finErreurs(t, retour, d) : finTest(t, estBilan, retour, d);
    ecranQuestion(t.titre, retour, d);
  }

  /* ---------- Une question (test, erreurs à revoir, échauffement) ----------
     Q = { mode, id, items: [{ t: test, i: numéro de la question }], n, choix, valide, bonnes, ordres } */
  const nouveauQ = (mode, id, items) => ({ mode, id, items, n: 0, choix: null, valide: false, bonnes: [], ordres: [] });
  const questionDe = it => it.t.questions[it.i];
  function ecranQuestion(titre, retour, d) {
    const it = Q.items[Q.n], q = questionDe(it);
    const lettres = "ABCDEF";
    const pastilles = `<div class="etapes">${Q.items.map((_, i) => `<i class="${i < Q.n ? "fait" : i === Q.n ? "actuel" : ""}"></i>`).join("")}</div>`;
    // Réponses au hasard à chaque essai (ordre gardé pendant la question). k = numéro d'origine.
    const ordreOpts = Q.ordres[Q.n] = Q.ordres[Q.n] || auHasard(q.options.map((o, k) => k));
    const opts = ordreOpts.map((k, pos) => {
      const o = q.options[k];
      let etat = "";
      if (Q.valide) { if (o.correct) etat = "juste"; else if (Q.choix === k) etat = "faux"; }
      return `<button class="option ${etat}" data-qopt="${k}" aria-pressed="${Q.choix === k}" ${Q.valide ? "disabled" : ""}><span class="symb">${lettres[pos]}</span><span>${lab(o.label)}</span></button>`;
    }).join("");
    // Réponses longues : moins de colonnes, pour garder des lignes lisibles.
    const longues = q.options.some(o => labTxt(o.label).length > 48);
    const juste = Q.valide && Q.bonnes[Q.n];
    const bonneRep = q.options.find(o => o.correct);
    const origine = Q.mode === "echauffement" ? chapitreDeTest(it.t.id) : null;
    cadre(entete(titre, retour, pastilles, Q.mode === "echauffement" ? "neutre" : "") + `
      <div class="consigne" ${origine ? `style="--espace:var(--marque)"` : ""}>
        <span class="num">${Q.n + 1}</span>
        <div class="corps">${origine ? `<p class="petit">${esc(fr(origine.titre))}</p>` : ""}<p class="consigne-texte">${texte(q.consigne, { gras: true })}</p></div>
        <div class="sons">${boutonsSon(q.consigne)}</div>
      </div>
      ${q.doc ? `<div class="avec-doc"><div class="cote-doc">${figureDoc(q.doc)}</div><div class="cote-rep">` : ""}
      ${q.visuel ? `<div class="carte-plate visuel-test"><div class="visuel">${q.visuel.map((v, i) => (i ? '<span class="plus">+</span>' : "") + A.argent(v)).join("")}</div></div>` : ""}
      <div class="zone"><div class="options ${longues ? "longues" : ""}">${opts}</div></div>
      ${Q.valide ? `<div class="retour-msg ${juste ? "ok" : "ko"}" role="status">${ic(juste ? "ok" : "x")}<p>
          <span class="etat">${juste ? esc(fr(T.bonne)) : `${esc(fr(T.laBonne))} ${labTxt(bonneRep.label)}.`}</span>
          ${q.explication ? texte(q.explication) : ""}</p></div>` : ""}
      ${q.doc ? "</div></div>" : ""}
      <div class="actions"><div class="droite">
        ${Q.valide
          ? `<button class="btn btn-principal" data-qsuivant>${esc(fr(Q.n + 1 >= Q.items.length ? T.resultatVoir : A.D.ui.suivant))} ${ic("droite")}</button>`
          : `<button class="btn btn-principal" data-qvalider ${Q.choix == null ? "disabled" : ""}>${esc(fr(T.valider))}</button>`}
      </div></div>`, d, "lecons");
  }
  const chapitreDeTest = id => chapitreDeBilan(id) || P.chapitres.find(c => seqsDe(c).some(s => s.etapes.some(e => e.test === id)));

  /* ---------- Erreurs du dernier essai ---------- */
  const rateesDe = t => ((E().tests[t.id] || {}).ratees || []).filter(i => t.questions[i]);
  function finErreurs(t, retour, d) {
    const nb = Q.bonnes.filter(Boolean).length, reste = rateesDe(t).length;
    cadre(entete(t.titre, retour) + `
      <div class="carte fin bloc">
        <div class="etoile">${ic(reste ? "cible" : "fini")}</div>
        <h1>${esc(fr(T.erreurs))}${ligneTrad(T.erreurs)}</h1>
        <p class="score"><b>${nb}</b> / ${Q.items.length}</p>
        <p class="consigne-texte">${T2(reste ? "erreursReste" : "erreursOk")}</p>
        <div class="ligne-boutons bloc">
          ${reste ? `<button class="btn btn-principal" data-erreurs-start="${t.id}">${esc(fr(T.erreurs))} (${reste})</button>` : `<button class="btn btn-principal" data-test-start="${t.id}">${esc(fr(T.refaire))}</button>`}
          <a class="btn btn-secondaire" href="#${retour}" data-fin-test>${esc(fr(retour.startsWith("seq-") ? T.retourSeq : T.retourMatiere))}</a>
        </div>
      </div>`, d, "lecons");
  }

  /* ---------- Échauffement : 3 questions d'anciens tests, une fois par jour ----------
     Chaque question répondue garde un rang (b) et une date de retour (d). Bonne réponse : elle revient de plus en plus tard.
     Mauvaise réponse : elle revient dès le lendemain. */
  const DELAIS = [1, 2, 5, 10, 21, 45], NB_ECHAUFF = 3;
  const plusJours = (iso, n) => { const x = new Date(iso + "T12:00:00Z"); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  function noterReponse(it, juste) {
    const m = E().memo = E().memo || {}, k = it.t.id + ":" + it.i;
    const b = juste ? Math.min(((m[k] || { b: 0 }).b) + 1, DELAIS.length - 1) : 0;
    m[k] = { b, d: plusJours(aujourdhui(), DELAIS[b]) };
  }
  function aRevoir() {
    const auj = aujourdhui(), m = E().memo || {}, l = [];
    P.tests.forEach(t => {
      const r = E().tests[t.id];
      if (!r) return;
      t.questions.forEach((q, i) => {
        if (/document/i.test(fr(q.consigne)) && !q.doc) return; // la question a besoin d'un document vu ailleurs
        const x = m[t.id + ":" + i], d = x ? x.d : plusJours(r.date || "2026-12-01", 1);
        if (d <= auj) l.push({ t, i, d, rang: (r.ratees || []).includes(i) || (x && x.b === 0) ? 0 : 1, h: Math.random() });
      });
    });
    return l.sort((a, b) => a.rang - b.rang || (a.d < b.d ? -1 : a.d > b.d ? 1 : 0) || a.h - b.h);
  }
  function choisirEchauff() {
    const l = aRevoir(), pris = [];
    const autreTest = x => !pris.some(p => p.t === x.t);
    l.forEach(x => { if (pris.length < NB_ECHAUFF && autreTest(x)) pris.push(x); });
    l.forEach(x => { if (pris.length < NB_ECHAUFF && !pris.includes(x)) pris.push(x); });
    return pris.map(({ t, i }) => ({ t, i }));
  }
  const echauffFait = () => { const e = E().echauff; return e && e.j === aujourdhui() ? e : null; };
  function ecranEchauffement() {
    if (!Q || Q.mode !== "echauffement") {
      const items = echauffFait() ? [] : choisirEchauff();
      if (!items.length) return finEchauffement();
      Q = nouveauQ("echauffement", "echauffement", items);
    }
    if (Q.n >= Q.items.length) return finEchauffement();
    ecranQuestion(T.echauff, "accueil", "");
  }
  function finEchauffement() {
    const e = echauffFait(), txt = e ? "echauffFait" : "echauffRien";
    cadre(entete(T.echauff, "accueil", "", "neutre") + `
      <div class="carte fin bloc" style="--espace:var(--marque)">
        <div class="etoile">${ic("fini")}</div>
        ${e ? `<p class="score"><b>${e.ok}</b> / ${e.n}</p>` : ""}
        <p class="consigne-texte">${T2(txt)}</p>
        <div class="ligne-boutons bloc"><a class="btn btn-principal" href="#accueil">${esc(fr(T.retourAccueil))}</a></div>
      </div>`, "", "accueil");
  }

  function auHasard(t) {
    for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; }
    return t;
  }
  const lab = l => typeof l === "string" ? esc(l) : texte(l);
  const labTxt = l => typeof l === "string" ? esc(l) : esc(fr(l));

  function enregistrerTest(t) {
    const nb = Q.bonnes.filter(Boolean).length;
    const total = t.questions.length;
    const parCrit = {};
    t.questions.forEach((q, i) => {
      if (!q.critere) return;
      const c = parCrit[q.critere] = parCrit[q.critere] || { ok: 0, n: 0 };
      c.n++; if (Q.bonnes[i]) c.ok++;
    });
    const r = E().tests[t.id] || { essais: 0, meilleurNb: 0, total, criteres: {} };
    r.essais++; r.total = total; r.dernierNb = nb; r.date = aujourdhui();
    r.meilleurNb = Math.max(r.meilleurNb, nb);
    r.ratees = Q.bonnes.map((ok, i) => ok ? -1 : i).filter(i => i >= 0); // questions ratées au dernier essai
    Object.entries(parCrit).forEach(([k, v]) => { r.criteres[k] = Math.max(r.criteres[k] || 0, v.ok / v.n); });
    E().tests[t.id] = r;
    A.sauver();
  }

  function finTest(t, estBilan, retour, d) {
    const nouveau = estBilan && Q.nouveauDoc && window.MUSEE ? window.MUSEE.annonce(chapitreDeBilan(t.id).id) : "";
    const nb = Q.bonnes.filter(Boolean).length;
    const crits = [...new Set(t.questions.map(q => q.critere).filter(Boolean))];
    const tousCrit = P.sequences.flatMap(s => s.criteres);
    const lignes = crits.map(cid => {
      const c = tousCrit.find(x => x.id === cid);
      const qs = t.questions.map((q, i) => [q, i]).filter(([q]) => q.critere === cid);
      const ok = qs.filter(([, i]) => Q.bonnes[i]).length;
      const ratio = ok / qs.length;
      const niv = ratio >= 0.8 ? "vert" : ratio >= 0.5 ? "orange" : "rouge";
      return `<li>${c ? `<span>${texte(c.t)}</span>` : ""}${badgeNiveau(niv)}</li>`;
    }).join("");
    cadre(entete(t.titre, retour) + `
      <div class="carte fin bloc">
        <div class="etoile">${ic(estBilan ? "trophee" : "cible")}</div>
        <h1>${esc(fr(T.resultat))}${ligneTrad(T.resultat)}</h1>
        <p class="score"><b>${nb}</b> / ${t.questions.length} <span class="petit">${esc(fr(T.bonnes))}</span></p>
        ${nouveau}
        ${lignes ? `<h2 class="bloc">${esc(fr(T.guide))}${ligneTrad(T.guide)}</h2><ul class="bilan-crit">${lignes}</ul>` : ""}
        <div class="ligne-boutons bloc">
          ${rateesDe(t).length ? `<button class="btn btn-secondaire" data-erreurs-start="${t.id}">${esc(fr(T.erreurs))} (${rateesDe(t).length})</button>` : ""}
          <button class="btn btn-secondaire" data-test-start="${t.id}">${esc(fr(T.refaire))}</button>
          <a class="btn btn-principal" href="#${retour}" data-fin-test>${esc(fr(retour.startsWith("seq-") ? T.retourSeq : T.retourMatiere))} ${ic("droite")}</a>
        </div>
      </div>`, d, "lecons");
  }

  /* ---------- Retour : on revient là d'où on vient ---------- */
  function retourPour(cible, defaut) {
    const r = A.S.retour;
    return r && r.cible === cible ? r.r : defaut;
  }

  /* ---------- Routeur ---------- */
  function ecran(r) {
    if (r === "lecons") { Q = null; return ecranChoix(); }
    if (r === "tout") return ecranTout();
    if (r.startsWith("disc-")) return ecranDisc(r.slice(5));
    if (r.startsWith("seq-")) { Q = null; return ecranSeq(r.slice(4)); }
    if (r.startsWith("res-")) return ecranRes(r.slice(4));
    if (r.startsWith("bous-")) return ecranBoussole(r.slice(5));
    if (r.startsWith("test-")) return ecranTest(r.slice(5));
    if (r === "echauffement") return ecranEchauffement();
    return ecranChoix();
  }
  const gere = r => r === "lecons" || r === "tout" || r === "echauffement" || /^(disc|seq|res|test|bous)-/.test(r);

  /* ---------- Événements ---------- */
  // Avant la navigation : on retient où revenir.
  document.addEventListener("click", ev => {
    const a = ev.target.closest("a[data-retour]");
    if (a) { A.S.retour = { cible: a.getAttribute("href").slice(1), r: a.dataset.retour }; A.sauver(); return; }
    const autre = ev.target.closest('a[href^="#act-"], a[href^="#test-"], a[href^="#res-"]');
    if (autre && A.S.retour && !autre.closest(".bandeau, .actions, .fin")) { A.S.retour = null; A.sauver(); }
  }, true);

  document.addEventListener("click", ev => {
    const b = ev.target.closest("button");
    if (!b) return;
    const d = b.dataset;
    if (d.auto) {
      const [cid, k] = d.auto.split(":");
      E().auto[cid] = E().auto[cid] === k ? null : k; A.sauver(); return A.rendre();
    }
    if (d.bchoix !== undefined && B) {
      const l = B.choix[B.n], k = parseInt(d.bchoix, 10), j = l.indexOf(k);
      if (j >= 0) l.splice(j, 1); else { l.push(k); if (l.length > 2) l.shift(); }
      return A.rendre();
    }
    if (d.bnav !== undefined && B) { if (d.bnav === "0") B = null; else B.n += parseInt(d.bnav, 10); window.scrollTo(0, 0); return A.rendre(); }
    if (d.lu) {
      B = null;
      E().faits[d.lu] = true; A.sauver(); window.scrollTo(0, 0); return aller(d.vers);
    }
    if (d.testStart) { const t = test(d.testStart); Q = nouveauQ("test", t.id, t.questions.map((_, i) => ({ t, i }))); window.scrollTo(0, 0); return A.rendre(); }
    if (d.erreursStart) { const t = test(d.erreursStart); Q = nouveauQ("erreurs", t.id, rateesDe(t).map(i => ({ t, i }))); window.scrollTo(0, 0); return A.rendre(); }
    if (!Q) return;
    if (d.qopt !== undefined && !Q.valide) { Q.choix = parseInt(d.qopt, 10); return A.rendre(); }
    if (d.qvalider !== undefined && Q.choix != null) {
      const it = Q.items[Q.n];
      Q.bonnes[Q.n] = !!questionDe(it).options[Q.choix].correct;
      noterReponse(it, Q.bonnes[Q.n]);
      Q.valide = true; A.sauver(); return A.rendre();
    }
    if (d.qsuivant !== undefined) {
      Q.n++; Q.choix = null; Q.valide = false;
      if (Q.n >= Q.items.length) terminer();
      window.scrollTo(0, 0); return A.rendre();
    }
  });
  function terminer() {
    if (Q.mode === "test") {
      const t = test(Q.id), ch = chapitreDeBilan(t.id), avant = ch && reussi(t.id);
      enregistrerTest(t);
      Q.nouveauDoc = !!ch && !avant && reussi(t.id);
    } else if (Q.mode === "erreurs") {
      const r = E().tests[Q.id];
      if (r) r.ratees = Q.items.filter((_, k) => !Q.bonnes[k]).map(it => it.i); // le résultat du test, lui, ne change pas
    } else E().echauff = { j: aujourdhui(), n: Q.items.length, ok: Q.bonnes.filter(Boolean).length };
    A.sauver();
  }
  window.addEventListener("hashchange", () => { if (!location.hash.startsWith("#bous-")) B = null; if (!location.hash.startsWith("#test-") && location.hash !== "#echauffement") Q = null; });

  /* ---------- Résumé pour le mode prof (sert à l'évaluation) ---------- */
  function resumeProf() {
    const lignes = A.D.disciplines.map(d => {
      const av = avDisc(d.id);
      if (!av) return "";
      const tests = P.tests.filter(t => {
        const ch = chapitreDeBilan(t.id) || P.chapitres.find(c => seqsDe(c).some(s => s.etapes.some(e => e.test === t.id)));
        return ch && ch.discipline === d.id && E().tests[t.id];
      }).map(t => { const r = E().tests[t.id]; return `${esc(fr(t.titre))} : ${r.meilleurNb}/${r.total} (${r.essais} essai${r.essais > 1 ? "s" : ""})`; });
      return `<tr><th>${esc(fr(d.t))}</th><td>${av.pct} % (${av.f}/${av.n})</td><td>${av.critOk}/${av.crit}</td><td class="petit">${tests.join("<br>") || "–"}</td></tr>`;
    }).join("");
    const jours = Object.entries(E().jours).sort().slice(-10).reverse()
      .map(([j, l]) => `${j} : ${l.map(x => x === "tout" ? "un peu de tout" : fr((discipline(x) || {}).t || { fr: x })).join(", ")}`).join("<br>");
    return `<h2 style="margin-top:8px">Avancement de l'élève</h2>
      <table class="tableau-prof"><thead><tr><th>Matière</th><th>Avancement</th><th>Critères maîtrisés</th><th>Tests (meilleur résultat)</th></tr></thead><tbody>${lignes || `<tr><td colspan="4">Pas encore de leçon.</td></tr>`}</tbody></table>
      ${jours ? `<p class="petit"><b>Matières choisies (10 derniers jours)</b><br>${jours}</p>` : ""}`;
  }

  /* Haut de l'accueil : un seul grand bouton « Continuer », puis l'échauffement du jour. */
  function blocAccueil() {
    const dispo = A.D.disciplines.filter(d => avDisc(d.id));
    // La matière travaillée en dernier, sinon la première qui a encore quelque chose à faire.
    const der = A.S.dernier && /^seq-/.test(A.S.dernier.r) ? espaceSeq(A.S.dernier.r.slice(4)) : "";
    const surRoute = x => { const p = prochaine(x.id); return !!p && window.CARTEJEU.surCarte(p.bilan ? p.ch : chapitreDeSeq(p.s.id)); };
    const d = dispo.find(x => x.id === der && surRoute(x)) || dispo.find(surRoute) || dispo.find(x => prochaine(x.id));
    let grand = "";
    if (d) {
      const pr = prochaine(d.id);
      const href = pr.bilan ? "test-" + pr.bilan : lienEtape(pr.s, pr.i);
      const titre = pr.bilan ? fr(T.bilan) : titreEtape(pr.e);
      const ch = pr.bilan ? pr.ch : chapitreDeSeq(pr.s.id);
      const deb = Object.keys(E().faits).length || Object.keys(E().tests).length;
      const v = window.CARTEJEU ? window.CARTEJEU.vignette(ch.id) : "";
      grand = `<div class="continuer" data-espace="${d.id}">${extrait(d.id)}
        <div class="continuer-corps">
          ${v ? `<img class="continuer-img" src="${v}" alt="">` : ""}
          <div class="continuer-txt"><span class="continuer-mat">${esc(fr(d.t))}, ${esc(fr(ch.titre).replace(/^\d+\.\s*/, ""))}</span>
            <h2>${esc(deb ? titre : fr(T.premier))}</h2>${deb ? "" : ligneTrad(T.premier)}
            ${ligneAv(d.id)}</div>
          <div class="continuer-btns"><a class="btn btn-principal" href="#${href}" data-retour="${pr.bilan ? "disc-" + d.id : "seq-" + pr.s.id}">${esc(fr(deb ? A.D.ui.continuer : T.commencer))} ${ic("droite")}</a>
            <a class="btn-discret" href="#lecons">${esc(fr(T.autreMatiere))}</a></div>
        </div></div>`;
    }
    const fait = echauffFait(), n = fait ? 0 : Math.min(NB_ECHAUFF, aRevoir().length);
    const echauff = fait || n ? `<a class="porte ${fait ? "faite" : ""}" href="#echauffement"><span class="porte-ico">${ic(fait ? "ok" : "cible")}</span>
        <span><b>${esc(fr(T.echauff))}</b>${ligneTrad(T.echauff)}<span class="petit">${fait ? `${fait.ok} / ${fait.n}` : `${n} ${esc(fr(T.questions))}`}</span></span></a>` : "";
    const musee = window.MUSEE ? window.MUSEE.porte() : "";
    return `<section class="depart">${grand}${echauff || musee ? `<div class="portes">${echauff}${musee}</div>` : ""}</section>`;
  }

  /* Bilan envoyé au prof (suivi de la classe). Rien de personnel : seulement l'avancement. */
  function bilan() {
    const disciplines = {};
    let f = 0, n = 0, crit = 0, critOk = 0;
    A.D.disciplines.forEach(d => {
      const a = avDisc(d.id);
      if (!a) return;
      disciplines[d.id] = a; f += a.f; n += a.n; crit += a.crit; critOk += a.critOk;
    });
    const tests = {};
    P.tests.forEach(t => { const r = E().tests[t.id]; if (r) tests[t.id] = { titre: fr(t.titre), meilleurNb: r.meilleurNb, total: r.total, essais: r.essais, bilan: !!chapitreDeBilan(t.id) }; });
    let enCours = null;
    const dern = A.S.dernier && A.S.dernier.r;
    if (dern && dern.startsWith("seq-")) { const s = seq(dern.slice(4)); if (s) enCours = { titre: fr(s.titre), discipline: espaceSeq(s.id) }; }
    const jours = Object.fromEntries(Object.entries(E().jours).sort().slice(-7));
    // Critères testés : 2 = maîtrisé, 1 = presque, 0 = pas encore. Et questions ratées au dernier essai de chaque test.
    const criteres = {};
    P.sequences.forEach(s => s.criteres.forEach(c => { const v = niveauTest(c.id); if (v) criteres[c.id] = { vert: 2, orange: 1, rouge: 0 }[v]; }));
    const ratees = {};
    P.tests.forEach(t => { const l = rateesDe(t); if (l.length) ratees[t.id] = l; });
    // Le serveur refuse un bilan de plus de 20 000 caractères : si c'est long, on enlève les titres (le prof les a déjà dans son app).
    if (JSON.stringify(tests).length > 12000) Object.values(tests).forEach(t => delete t.titre);
    const b = { criteres, ratees, global: n ? { f, n, pct: Math.round((f / n) * 100), crit, critOk } : null, disciplines, tests, enCours, jours };
    if (JSON.stringify(b).length > 18000) delete b.ratees; // dernier recours : le suivi passe avant le détail des questions
    return b;
  }

  const titreSeq = id => { const s = seq(id); return s ? fr(s.titre) : ""; };
  /* Couleur par chapitre : chaque chapitre d'une matière reçoit sa teinte (data-chap = rang dans la matière). */
  const rangChap = ch => ch ? tousChapitresDe(ch.discipline).indexOf(ch) : -1;
  function chapDeRoute(h) {
    h = (h || "").replace(/^#/, "");
    let ch = null;
    if (h.startsWith("seq-")) ch = chapitreDeSeq(h.slice(4));
    else if (/^(res|bous)-/.test(h)) ch = chapitreDeSeq(h.replace(/^(res|bous)-/, "").split("--")[0]);
    else if (h.startsWith("test-")) { const id = h.slice(5); ch = chapitreDeBilan(id) || P.chapitres.find(c => seqsDe(c).some(s => s.etapes.some(e => e.test === id))); }
    else if (h.startsWith("act-")) { const id = h.slice(4); ch = P.chapitres.find(c => seqsDe(c).some(s => s.etapes.some(e => e.activite === id))); }
    if (ch) choix[ch.discipline] = ch.id;
    return rangChap(ch);
  }
  const espaceSeq = id => { const ch = chapitreDeSeq(id); return ch ? ch.discipline : ""; };

  window.LECONS = { figureDoc, reussi, avCarte, ouvertProf: id => !!(E().ouverts || {})[id], titreTest: id => { const t = test(id); return t ? fr(t.titre) : id; }, fiche, activiteBloquee, chapDeRoute, ecran, gere, resumeProf, titreSeq, espaceSeq, blocAccueil, bilan };
})();
