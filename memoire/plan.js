/* ==========================================================
   Mémoire – le planning (recalé le 15 décembre 2026), les échéances, les parties et les liens.
   Une tâche = [id, texte, quand, onglet où elle se fait].
   ========================================================== */
window.PlanMemoire = (function () {
  var QUESTION = "Comment des élèves de DASPA vivent-ils des activités d'apprentissage en sciences humaines qui s'appuient sur leurs origines et leurs parcours, et à quelles conditions ces activités deviennent-elles une ressource pour apprendre ?";
  var DEPOT = "2027-05-31";

  var PHASES = [
    { id: "A", nom: "Avant le stage", court: "A. Avant", debut: "2026-12-15", fin: "2027-01-03",
      objectif: "Arriver le 4 janvier avec la problématique écrite et de quoi récolter des données dès la première semaine.",
      taches: [
        ["a1", "Compléter et envoyer à M. Taillard la lettre à la direction et les autorisations des parents, avec la question sur l'IA et une demande de rendez-vous", "cette semaine", "dates"],
        ["a2", "Vérifier que le contrat mémoire est signé", "cette semaine", "dates"],
        ["a3", "Vérifier que le plan de collecte est déposé sur e-campus (séance 4)", "cette semaine", "dates"],
        ["a4", "Dicter le bloc 4 de l'introduction (ce qui me questionne)", "avant le 20/12", "redaction"],
        ["a5", "Dicter le bloc 5 de l'introduction (pourquoi moi)", "avant le 20/12", "redaction"],
        ["a6", "Dicter les concepts et leurs mots-clés en français et en anglais", "avant le 20/12", "redaction"],
        ["a7", "Préparer les outils de terrain (modèle de journal, grille d'observation, codes anonymes)", "vacances", "terrain"],
        ["a8", "Faire 4 à 5 fiches de lecture dictées", "vacances", "lectures"]
      ] },
    { id: "B", nom: "Stage, semaines 1 à 6", court: "B. Stage 1–6", debut: "2027-01-04", fin: "2027-02-12",
      objectif: "Installer la confiance dans la classe, récolter les premières données et envoyer la v1 des cadres le 12 février.",
      taches: [
        ["b1", "Remettre la lettre à la direction et les autorisations aux familles via la référente DASPA, et recueillir l'accord oral des élèves", "semaine 1", "terrain"],
        ["b2", "Récupérer les talons signés et attribuer un code à chaque élève", "semaine 2", "terrain"],
        ["b3", "Mélanger les groupes, faciliter la communication et construire le climat de confiance, en le notant", "semaines 1 à 6", "terrain"],
        ["b4", "Arriver à 10 ou 12 sources solides en fiches de lecture", "2 par semaine", "lectures"],
        ["b5", "Dicter le cadre conceptuel, un concept par semaine", "semaines 3 à 5", "redaction"],
        ["b6", "Dicter le cadre méthodologique", "semaine 6", "redaction"],
        ["b7", "Assister à la séance 7 de ZENS4001", "février", "dates"],
        ["b8", "Envoyer la v1 du cadre conceptuel et du cadre méthodologique à M. Taillard", "12/02", "dates"],
        ["b9", "Pendant le congé de détente, intégrer les retours et faire valider le guide d'entretien", "15–26/02", "terrain"]
      ] },
    { id: "C", nom: "Stage, semaines 7 à 12", court: "C. Stage 7–12", debut: "2027-03-01", fin: "2027-04-09",
      objectif: "Mener les activités qui s'appuient sur les origines et les parcours, et récolter le cœur des données.",
      taches: [
        ["c1", "Mener la séquence d'histoire et de géographie qui s'appuie sur les origines et les parcours, et garder les productions", "semaines 7 à 11", "terrain"],
        ["c2", "Noter les mots exacts des élèves dans le journal de terrain", "chaque cours", "terrain"],
        ["c3", "Venir à la séance 8 de ZENS4001 avec 2 ou 3 extraits et des thèmes provisoires", "mars", "dates"],
        ["c4", "Mener les entretiens, enregistrés seulement avec accord", "22/03 – 9/04", "terrain"],
        ["c5", "Transcrire chaque entretien dans la semaine", "au fil de l'eau", "terrain"]
      ] },
    { id: "D", nom: "Fin de stage et analyse", court: "D. Analyse", debut: "2027-04-12", fin: "2027-05-02",
      objectif: "Des thèmes organisés et appuyés par des extraits, et le titre définitif remis le 30 avril.",
      taches: [
        ["d1", "Derniers entretiens, retour aux élèves et remerciements à l'équipe", "semaines 13 et 14", "terrain"],
        ["d2", "Faire l'analyse thématique, une dictée par thème", "12/04 – 2/05", "redaction"],
        ["d3", "Remettre le titre définitif (144 caractères) et le formulaire d'encodage", "avant le 30/04", "dates"],
        ["d4", "Envoyer les résultats à M. Taillard", "vers le 2/05", "dates"]
      ] },
    { id: "E", nom: "Rédaction finale", court: "E. Rédaction", debut: "2027-05-03", fin: "2027-05-31",
      objectif: "Déposer le 31 mai avant 16 h 30. Une grande partie du texte existe déjà grâce aux dictées.",
      taches: [
        ["e1", "Dicter les résultats, la discussion, les limites et perspectives", "3–16/05", "redaction"],
        ["e2", "Assister à la séance 9 de ZENS4001", "mai", "dates"],
        ["e3", "Dicter l'introduction finale et la conclusion", "3–16/05", "redaction"],
        ["e4", "Relire tout, vérifier l'APA, la page de garde, la déclaration d'authenticité, les annexes et la table des matières", "17–28/05", "redaction"],
        ["e5", "Dernière rencontre avec M. Taillard", "avant le 28/05", "dates"],
        ["e6", "Déposer à la bibliothèque (exemplaires et version informatique)", "31/05", "dates"]
      ] },
    { id: "F", nom: "Après le dépôt", court: "F. Après", debut: "2027-06-01", fin: "2027-06-30",
      objectif: "Présenter les résultats à l'équipe, puis soutenir.",
      taches: [
        ["f1", "Présenter les résultats à l'équipe de l'Athénée (obligatoire et évalué)", "avant la soutenance", "dates"],
        ["f2", "Préparer la soutenance, avec l'usage de l'IA indiqué sur le support", "juin", "dates"]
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

  // L'objectif affiché en haut de chaque onglet. Je peux le réécrire dans la page.
  var OBJECTIFS = {
    terrain: "Écrire quelques lignes après chaque cours au DASPA, le jour même, avec les mots exacts des élèves.",
    lectures: "Avoir 10 à 12 sources solides en fiches de lecture avant la fin du congé de détente.",
    redaction: "Envoyer la v1 du cadre conceptuel et du cadre méthodologique à M. Taillard le 12 février.",
    dates: "Garder M. Taillard au courant toutes les 3 semaines et ne rater aucune remise."
  };

  return { QUESTION: QUESTION, DEPOT: DEPOT, PHASES: PHASES, DETENTE: DETENTE, ECHEANCES: ECHEANCES, STATUTS: STATUTS, PARTIES: PARTIES, LIENS: LIENS, COMMANDES: COMMANDES, OBJECTIFS: OBJECTIFS };
})();
