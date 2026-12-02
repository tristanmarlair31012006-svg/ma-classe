# Fichier de questions d'une séquence (Leçons au tableau)

À joindre depuis une leçon : menu « … » → « Joindre les questions et les liens ». Un fichier fictif d'exemple : `exemple-questions.json`.
Toutes les zones sont des fractions de la page, entre 0 et 1 : `[x, y, largeur, hauteur]` (les pourcentages de 0 à 100 sont aussi acceptés). Les pages se comptent à partir de 1.

```json
{
  "questions": [
    {
      "n": 1,
      "page": 1,
      "consigne": "Relève l'exposition de chaque zone du document 7.",
      "type": "directe",
      "docs": [7],
      "zone": [0.08, 0.30, 0.84, 0.12],
      "reps": [
        { "texte": "Exposition forte", "doc": 7, "zone": [0.37, 0.20, 0.28, 0.10], "forme": "cercle" }
      ]
    },
    { "n": 2, "page": 1, "consigne": "Explique pourquoi.", "type": "construire", "zone": [0.08, 0.50, 0.84, 0.25], "pistes": ["soleil", "pente"] }
  ],
  "liens": [{ "page": 1, "zone": [0.08, 0.10, 0.30, 0.05], "cible": "doc-7" }],
  "etapes": [{ "page": 1, "titre": "Observer le document 7" }],
  "docs": [{ "n": "Fiche outil 2", "cle": "fiche-outil-2", "p": 12, "y": 0 }]
}
```

- `type` : `directe` (relever, repérer, compléter, cocher, entourer) ou `construire` (expliquer, décrire, hypothèse, rédiger).
- `directe` : chaque réponse a sa couleur ; elle s'affiche sur la ligne de réponse et surligne sa zone dans le document (`forme` : `cercle` ou `surlignage`). `p` (facultatif) donne la page du dossier si le document s'étend sur plusieurs pages.
- `construire` : la zone devient une zone d'écriture à la main ; `pistes` s'affichent en gris avec le bouton « Pistes ».
- `liens` : zones cliquables de la feuille ; `cible` = `doc-N` ou `fiche-outil-N` (cette fiche doit exister dans `docs`).
- Aucune donnée d'élève dans ces fichiers.
