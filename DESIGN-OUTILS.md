# DESIGN-OUTILS.md – Mes outils (Aujourd'hui, Leçons, Suivi, Mémoire, plan de classe)

L'appli des élèves DASPA a ses propres règles, dans `DESIGN.md`. Ici, c'est l'outil du prof.

## L'idée
Le tableau vert, la craie jaune et la ligne du temps. Un outil de prof d'histoire et de géo, net comme un horaire ou un registre.

## Couleur : une couleur = un repère
| Variable | Rôle |
|---|---|
| `--marque` (vert tableau) | bouton principal, lien, élément choisi |
| `--rail` | la barre des outils |
| `--craie` (jaune) | « maintenant », l'onglet ouvert, le cours choisi. Rien d'autre |
| `--fhgs`, `--fes`, `--daspa` | mes cours, partout pareil, mêmes teintes que l'horaire Canva |
| `--absent`, `--retard` | les exceptions du registre, toujours avec le mot écrit |

Quatre jeux : vert ou prune, jour ou nuit (`data-teinte`, `data-mode`). Tous les textes sont à 4,5:1 ou plus. Toujours passer par les variables, jamais une couleur en dur.

## Typographie
Fira Sans Condensed 600 pour les titres et les codes de classe, Fira Sans pour le reste. Les réponses projetées dans Leçons gardent Lexend, sinon les corrigés déjà préparés changeraient de taille.

## Mise en page
- Un filet de 2 px ouvre chaque section ; titre à gauche, contenu à droite dès 1000 px. Pas de carte autour d'une section.
- Panneau blanc à bord fin seulement pour ce qui se manipule comme un objet (leçon, classe, fiche). Pas d'ombre portée.
- Rayons : 6 px (boutons, champs), 8 px (panneaux). Cible tactile : 44 px minimum.
- La couleur va aux exceptions : 20 présents restent blancs, 1 absent se voit tout de suite.

## Mouvement
Seulement en réponse à un geste, moins d'une demi-seconde, et coupé si l'appareil demande moins d'animations.
- Plan de classe : chaque élève glisse de son ancienne place à la nouvelle.
- Présences : la case touchée répond, seul le chiffre qui change bouge.
- Leçons : réponses tapées et marques s'écrivent de gauche à droite.
- D'un outil à l'autre : fondu court, la barre ne bouge pas.

## À éviter
Dégradés, ombres floues, tout en capsules, petites étiquettes en majuscules, points médians et flèches dans les textes, émojis, couleurs différentes par outil.
