# DESIGN.md – App DASPA (iPad)

Même famille que Mes outils (`DESIGN-OUTILS.md`) : vert tableau, craie jaune, Fira Sans. Adapté à l'iPad et à des élèves primo-arrivants de 13 à 18 ans.

**L'idée : chaque matière est une carte.** Histoire = carte ancienne au lavis, géographie = carte topographique, éco et social = plan de ville. L'élève avance sur la route, un module après l'autre.
Règle d'or reprise : **une couleur = un repère, jamais une décoration.**

## 1. Principes

1. **Une seule chose à faire par écran.** Une consigne, une action, un bouton principal.
2. **Rien que du texte, jamais.** Chaque consigne a un picto ARASAAC, un bouton 🔊 et une traduction à afficher.
3. **Le français reste visible.** La traduction s'affiche sous le français, en plus petit. Elle ne le remplace jamais.
4. **Même endroit, même fonction.** Navigation en bas, aide en haut à droite, bouton « Suivant » en bas à droite. Ces éléments ne bougent pas d'un écran à l'autre.
5. **Ton adolescent, pas enfantin.** Ils ont 13-18 ans : pas de mascotte, pas de confettis ni d'animaux. Le picto sert à comprendre, pas à décorer.

## 2. Couleur

Fond vert très pâle, encre vert foncé, pas de mode sombre (la classe est éclairée). La valeur exacte est dans `css/tokens.css`.

| Token | Valeur | Rôle |
|---|---|---|
| `fond` | `#eef3ee` | Fond de l'app |
| `papier` | `#ffffff` | Cartes, zone de travail |
| `creme` | `#fcf3d6` | Consigne en cours |
| `ink` | `#15312a` | Texte |
| `ink-muted` | `#51635b` | Traduction, aides |
| `bordure` | `#cfdad2` | Filets et panneaux, 1 px |
| `bord-fort` | `#aebfb4` | Contour de ce qui se touche, 2 px |
| `marque` | `#1c5141` | Vert tableau : navigation, repères neutres |
| `craie` | `#f5c945` | « Tu es ici » : module et étape en cours. Rien d'autre |

**Une couleur par espace de l'app.** Le texte blanc sur ces couleurs passe partout à 4,5:1 ou plus.

**Les 4 disciplines** (mêmes couleurs que les leçons papier) :

| Discipline | Token | Valeur | Fond clair | Ce qu'elle apporte aux élèves |
|---|---|---|---|---|
| Histoire | `histoire` | `#8a4b14` | `#f6e7cf` | Se situer dans le temps, relier son histoire à celle de la Belgique |
| Géographie | `geo` | `#2b6e45` | `#e3f1ea` | Se repérer : Huy, la Belgique, l'Europe, son pays d'origine |
| Sciences sociales | `social` | `#6a4c96` | `#efe8f7` | Vivre ensemble en Belgique : école, commune, droits et devoirs, services, codes sociaux |
| Sciences économiques | `eco` | `#b93a26` | `#fde3dc` | Vie courante : budget, euro, achats, banque, travail, factures |

**Les autres espaces :**

| Espace | Token | Valeur | Fond clair |
|---|---|---|---|
| Atelier (créations) | `atelier` | `#a85d00` (texte blanc en gras uniquement) | `#fde9cc` |
| Mes mots (mot du jour, imagier, phrases utiles, mon dico) | `mots` | `#1d5f91` | `#dceaf7` |
| Accueil (humeur du jour, progrès) | neutre | `ink` sur `fond` | `creme` |

**États** (toujours accompagnés d'une icône et d'un mot, jamais la couleur seule) :
- `ok` `#2e7d32` : réussi
- `erreur` `#c62828` : à revoir
- `attention` `#8a5a00` : presque

## 3. Typographie

- **Fira Sans Condensed 600** : titres et noms sur la carte. **Fira Sans** : boutons, étiquettes, repères. Mêmes fichiers que Mes outils (`commun/fonts/`).
- **Andika** : consignes, textes à lire et toutes les traductions (faite pour les lecteurs débutants, avec le cyrillique et les lettres polonaises).
- Comic Neue (police des feuilles A4) reste chargée dans `css/fonts.css` : pour y revenir, changer `--font-lire` dans `css/tokens.css`.

| Style | Taille / interligne | Poids | Usage |
|---|---|---|---|
| `titre-ecran` | 32 / 40 | 700 | Titre d'un écran |
| `titre-carte` | 24 / 32 | 700 | Titre de carte, de bandeau |
| `consigne` | 22 / 32 | 400, verbe en 700 MAJUSCULES | Consignes |
| `texte` | 20 / 30 | 400 | Texte courant, minimum pour un texte à lire |
| `traduction` | 18 / 27 | 400 (Andika) | Ligne traduite, `ink-muted` |
| `bouton` | 20 / 24 | 700 | Boutons |
| `petit` | 16 / 22 | 400 | Étiquettes, légendes |

Texte jamais sous 16 px. Lignes de 60 caractères maximum, alignées à gauche. Pas d'italique (difficile pour les débutants), sauf « texte adapté ».

## 4. Espacement et mise en page

- Échelle de 8 : `4, 8, 16, 24, 32, 48, 64`.
- Écran pensé pour **iPad à l'horizontale** (1024 à 1180 × 768 à 820), mais aussi utilisable à la verticale.
- Marge d'écran 32 px. Écart entre blocs 24 à 32 px.
- **Cible tactile minimum : 56 × 56 px**, avec 12 px d'écart entre deux boutons.
- Activité : consigne en haut (bandeau), zone de travail au centre, barre d'actions en bas (Coup de pouce · 🔊 · Suivant).

## 5. Forme et profondeur

- **Ce qui se touche a une tranche** : contour 2 px et bord bas plus foncé (`--ombre`) ; appuyé, l'élément descend de 2 px.
- **Ce qui se lit est plat** : panneau blanc, filet 1 px, pas d'ombre.
- Rayons : 5 (étiquettes), 8 (boutons, encadrés), 10 (panneaux), 999 (pastilles).
- Pas de barre de couleur sur le côté des cartes, pas de cadre en pointillés, pas de dégradé ni de flou.

## 6. Composants

- **Bouton principal** : fond couleur de l'espace, texte blanc 700, tranche foncée, 56 px de haut minimum. Désactivé : fond `bordure`, texte `ink-muted`, sans ombre.
- **Bouton secondaire** : fond `papier`, contour 2 px, tranche.
- **Bouton discret** : texte souligné, sans fond (« Passer », « Retour »).
- **Focus** (clavier ou accessibilité) : anneau de 3 px `mots` décalé de 3 px.
- **Consigne** : pastille numérotée (32 px, couleur de l'espace) + picto ARASAAC 48 px + texte FR + 🔊 + ligne traduite repliable.
- **Bascule de langue** : pastille en haut à droite avec le code de la langue (FR · UK · PL · ES · RN). Un appui affiche ou masque toutes les traductions de l'écran.
- **Coup de pouce** : 3 niveaux, de plus en plus précis, ouverts l'un après l'autre.
- **Signaux** : 3 boutons ronds « Je suis bloqué » · « J'ai une question » · « J'ai fini », chacun avec son picto.
- **Feux d'autoévaluation** : 3 gros boutons avec picto et mot (vert « Je sais », orange « Presque », rouge « Pas encore »).
- **Amorces de phrase** : pastilles `creme` qu'on touche pour les insérer dans sa réponse.
- **Carte de mot** (dico, imagier) : picto, mot FR en gras, traduction, 🔊, bouton « Ajouter à mon dico ».
- **Barre de navigation** (en bas, fixe) : Accueil · Leçons · Atelier · Mes mots. Icône + mot, l'onglet actif est dans sa couleur. « Leçons » ouvre 4 grandes tuiles : Histoire, Géo, Sciences sociales, Sciences économiques.

## 7. Images et icônes

- **Pictos ARASAAC** (licence CC BY-NC-SA, crédit affiché dans « À propos ») pour tout le contenu : consignes, mots, humeurs.
- **Icônes d'interface** : un seul jeu au trait (Lucide), 24 px, épaisseur 2, couleur `ink` ou couleur de l'espace.
- **Pas d'emoji comme icône**, sauf 🔊 si aucune icône n'est disponible.
- **Photos et traces du passé** : vraies photos, avec un cadre `papier` et une étiquette « Document N°X ».

## 8. À éviter

Dégradés violet-bleu, verre dépoli, sections toutes centrées, trois cartes identiques côte à côte, texte en dégradé, mascotte, emoji décoratifs, police sous 16 px, couleur sans icône pour dire juste ou faux.

## 9. Leçons (séquences)

- **Choix libre** : l'onglet Leçons s'ouvre sur « Aujourd'hui, je travaille… » avec les 4 matières et « Un peu de tout » (une prochaine étape par matière).
- **Matière** : chapitres → séquences, avec l'encadré « Dans ce module », puis le test de fin de module (verrouillé tant que les séquences ne sont pas finies).
- **Séquence** : objectif, étapes (ressource · activité · mini-test · synthèse) à gauche, guide de maîtrise à droite (« Moi » = autoévaluation, « Test » = résultat du mini-test).
- **Niveaux** : vert « Je maîtrise » (≥ 80 %), orange « Presque » (≥ 50 %), rouge « Pas encore ». Toujours icône + mot.
- **Évaluation** : avancement (étapes faites) + critères maîtrisés, visibles dans le mode prof.
- Le contenu se met dans `js/parcours.js` (et un fichier par module, ex. `js/parcours-belgique.js`).
- **Documents** : `contenu.docs` (ressource) ou `doc` (question de test) = `{ n, src, legende, credit }`. Cadre papier + « Document N°X » + légende (nature, sujet, lieu, date, conservation, auteur) + licence en petit. Jamais « trace » ou « travail postérieur » dans la légende. Images dans `img/<module>/`, ajoutées à `sw.js`.

## 10. Tirage au sort des groupes (Atelier → En classe)

- Liste de la classe saisie par le prof (code prof), **gardée sur la tablette uniquement** (jamais dans le dépôt).
- Présents du jour à cocher, groupes de 2, 3 ou 4 ; les élèves en trop rejoignent un groupe existant.
- « On garde ces groupes » enregistre le tirage : les suivants évitent au maximum de remettre ensemble les mêmes élèves (les tirages récents comptent plus).

## 11. Suivi de la classe (mode prof → « Ouvrir le suivi de la classe », route `#suivi`)

- **Progression** : une carte par élève (n° de tablette, prénom, vu il y a…, avancement global, barres par matière, séquence en cours, tests). Carte en pointillés + alerte si aucune activité depuis plus de 2 jours. Tri : avancement, activité, prénom, n° de tablette.
- **Feedback** : 9 messages prêts et traduits (bravo · conseil · attention) ou texte libre en français. L'élève le voit en haut de son accueil et touche « J'ai lu » ; le prof voit « lu ».
- **Cahier de cotes** : travail en classe (3 couleurs), proposition /20 (moitié avancement, moitié critères), cote, remarque. Reste sur la tablette du prof ; « Copier le tableau » pour Excel.
- **À retravailler** : critères que la classe ne maîtrise pas encore (au moins un élève testé sur trois), avec les prénoms et les questions les plus ratées.
- Envoyé au serveur par les tablettes élèves : prénom, n° de tablette, langue, avancement, tests, critères testés, questions ratées, aides utilisées. Rien d'autre (les phrases du musée et du guide de Huy restent sur l'iPad).

## 12. La carte et ses niveaux (`js/carte-jeu.js`, `css/carte-jeu.css`, `img/carte/`)

- **Fonds** : `img/carte/<matière>-l.webp` (iPad à l'horizontale) et `-p.webp` (vertical). Dessins originaux produits par `outils-dessin/*.py`, paysages inventés (pas des documents d'époque). La route de `FORMES` dans `carte-jeu.js` et celle de `outils-dessin/base.py` doivent rester identiques.
- **Un niveau = une image du module.** Histoire : un document du module (`PHOTOS`, crédit repris de sa légende et affiché sur la fiche). Géographie et éco : une vignette dessinée (`img/carte/<id>.svg`, liste `DESSINS`).
- **États** : fini (couleurs + ✓), en cours (plus grand, anneau jaune = avancement), fermé (gris + cadenas).
- **Fiche** : toucher un niveau affiche ses étapes sous la carte. Une seule fiche à la fois.
- **Avancement montré à l'élève** : modules finis sur le total (4 / 13). Le suivi du prof garde son pourcentage.
- **Ajouter un module** : son image dans `img/carte/`, son id dans `PHOTOS` ou `DESSINS`, le fichier dans `sw.js`. La route se répartit toute seule.

## 13. Accueil

- En haut : **un seul bouton « Continuer »** (matière travaillée en dernier), puis deux portes : Échauffement et Mon musée.
- **Message du jour** (`jour.json`) : message, programme et objectif ne s'affichent que si `"date"` est aujourd'hui (ou entre `"du"` et `"au"`). Sans date valable, rien : un vieux message ne reste jamais à l'écran.

## 14. Réviser (`js/lecons.js`)

- **Échauffement** (`#echauffement`) : 3 questions d'anciens tests, une fois par jour. Bonne réponse : la question revient après 1, 2, 5, 10, 21 puis 45 jours. Mauvaise : le lendemain. Pas proposé s'il n'y a rien à revoir.
- **Revoir mes erreurs** : après un test, seulement les questions ratées. Le résultat du test ne change pas ; pour l'améliorer, l'élève refait le test entier.
- On dit « module » partout, jamais « chapitre » (à l'écran).

## 15. Mon musée (`js/musee.js`, route `#musee`)

- Un module d'histoire ou de géographie réussi (test de fin à 50 % ou plus) apporte son document, « à classer ».
- L'élève lit la légende et complète le cartel : nature, date, lieu. Les pièges sont souvent d'autres dates ou lieux de la légende (date de la photo, événement représenté). Puis il expose le document et peut écrire ce qu'il lui apprend.
- Salle d'histoire : tri par module ou par date.
- Ajouter une pièce : une ligne dans `PIECES`, avec une image déjà utilisée dans le module.

## 16. Bonus : la carte de Huy (`js/huy.js`, route `#huy`)

- Au bout de la route d'histoire et de géographie. S'ouvre quand tous les modules d'une des deux cartes sont réussis.
- Sept lieux réels : un fait, une question, une phrase à raconter. « Mon guide de Huy » rassemble les phrases.
- Fond `img/carte/huy.webp`, fait par `outils-dessin/huy.py` à partir de `img/geo/carte-huy-plan.svg` (OpenStreetMap, ODbL : garder le crédit).

## 17. Kirundi et discussion

- `rn` reste à `null` dans les textes : le kirundi vient de `js/langues/rn.json` (automatique) et `rn-relu.json` (corrigé, prioritaire). Ne rien écrire à la main dans `rn.json`.
- Tant que c'est automatique, l'app le dit en haut de page (`D.ui.rnAuto`).
- Un nouveau texte de l'app se traduit en relançant le workflow « Kirundi ».
- Discussion : la case pour écrire reste visible sans défiler. Un message refusé revient dans la case, avec la raison.

## 18. Sciences sociales (12 modules)

- **Un fichier par module** : `js/parcours-social-<module>.js`, écrit avec la fabrique `js/social-outils.js` (chargée avant). Un texte = « français § ukrainien § polonais § espagnol » ; bonne réponse = `*` devant. Une erreur s'affiche s'il manque une langue.
- **« Aller plus loin »** : une étape `plus: true` est au choix. Elle ne compte ni dans l'avancement, ni dans les pastilles, et ne bloque jamais la suite.
- **« De quoi je me sens proche ? »** (étape `boussole`, module 6) : les choix restent en mémoire vive et disparaissent quand on quitte l'écran. Jamais dans `S`, `bilan()`, le serveur ou le mode prof. Pas de points, l'élève peut passer. Même place et même longueur pour chaque parti ; propositions datées (programmes de juin 2024).
- **Jamais** de question à l'élève sur ses papiers, son statut, sa santé, sa famille, son parcours ou sa religion. Personnages inventés. Pas de cas qui vise un pays d'origine.
- **Documents** : `img/social/*.svg` et vignettes `img/carte/soc-*.svg`, produits par `outils-dessin/social.py`. Marques et publications inventées. Texte de 24 unités au minimum pour 900 de large ; ces documents ne sont pas réduits par la hauteur de l'écran.
- **À revoir chaque année** : tarifs INAMI, sièges et gouvernement, chiffres Unia, Statbel et écart salarial, job étudiant, âges. La date de vérification est en haut de chaque fichier.
- **Module 2** : 4 séquences (le logement en plus : annonce, bail, tri des déchets à Huy, voisins). Les jours de collecte viennent du calendrier de la ville : à revérifier chaque année.

### Lire et répondre sans défiler (toutes les matières)
- iPad à l'horizontale : document à gauche, réponses à droite (`.avec-doc`, choix, calculs et tests). À la verticale : l'un sous l'autre.
- « RANGE » : les étiquettes à toucher sont à côté de la liste (horizontal) ou au-dessus (vertical).
- Réponses de plus de 48 caractères : `.options.longues`, deux colonnes au plus.
- Boutons de lecture côte à côte à l'horizontale (`.sons`).
- Un document n'est proposé que s'il sert à l'étape (`sans: [2, 3]` dans la fabrique).

## Sciences économiques, modules 2 à 6

- Même fabrique que les sciences sociales (`js/social-outils.js`, `MODULE({ matiere: "eco", … })`).
- Documents : `img/eco/m2-…` à `m6-…`, dessinés par `outils-dessin/eco.py` ; outils communs dans `outils-dessin/outils_docs.py` (à ne pas confondre avec `base.py`, les fonds de carte).
- Les chiffres réels portent leur année et leur source ; les exemples inventés le disent sous le document.
- La colonne des réponses reste en vue quand on fait défiler un grand document.
