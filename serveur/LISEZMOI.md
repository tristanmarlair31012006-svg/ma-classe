# Mettre en ligne le serveur de la classe

Le serveur fait trois choses :
1. il fait passer les messages de la discussion d'un iPad à l'autre ;
2. il demande la traduction de chaque message à Microsoft Translator ;
3. **suivi de la classe** : chaque tablette lui envoie son bilan (prénom, n° de tablette, avancement dans les leçons, résultats aux tests), et il garde les feedbacks du prof jusqu'à ce que l'élève les lise.

Le suivi marche **sans Azure** : seule la traduction de la discussion a besoin de la clé Azure. On peut donc brancher le suivi tout de suite et ajouter Azure plus tard.

Ce qui est enregistré pour le suivi : prénom, numéro de tablette, langue, avancement, résultats aux tests, feedbacks. Rien d'autre (pas d'humeur, pas de réponses, pas de créations). Le cahier de cotes reste sur la tablette du prof. Pour effacer : le prof peut retirer un feedback ; une tablette entière s'efface par la route `/prof/oublier`.

La discussion, elle, n'enregistre aucun message sur disque. Les messages restent en mémoire pendant le cours, puis ils disparaissent quand tu cliques sur « Tout effacer » ou quand le serveur se met en veille. Le serveur retient seulement la pause et le numéro des messages retirés. Chaque iPad garde à l'écran les messages reçus depuis moins de 3 heures, tant que l'app reste ouverte ; ta tablette de prof garde aussi l'archive. Le serveur tourne dans un centre de données de l'Union européenne.

Temps total : environ 30 minutes, à faire une seule fois.

---

## Étape 1 – La clé de traduction (Microsoft Azure)

1. Va sur **azure.microsoft.com/free/students** et inscris-toi avec ton adresse e-mail ULiège. Aucune carte bancaire n'est demandée.
2. Dans le portail Azure, cherche **« Translator »** puis clique sur **Créer**.
3. Remplis :
   - Région : **West Europe**
   - Nom : `daspa-traduction`
   - Niveau tarifaire : **F0 (gratuit)**, soit 2 millions de caractères par mois. Pour une classe de 15 élèves, c'est largement assez.
4. Une fois la ressource créée, ouvre **Clés et point de terminaison**. Note la **Clé 1** et la **région** (`westeurope`).

## Étape 2 – Donner la clé au serveur

Le serveur est **déjà en ligne** : `https://daspa-discussion.tristanmarlair31012006.workers.dev`. Il se met à jour tout seul depuis GitHub (`.github/workflows/serveur.yml`).

1. Sur GitHub, ouvre le dépôt `ma-classe`, puis **Settings → Secrets and variables → Actions → New repository secret**.
2. Crée deux secrets :
   - `AZURE_CLE` : la Clé 1 d'Azure ;
   - `AZURE_REGION` : `westeurope`.
3. Onglet **Actions → Serveur de la classe → Run workflow**.

La clé ne se met jamais dans le code, dans un message ou dans une conversation. `CODE_CLASSE` et `CLE_PROF` sont déjà enregistrés.

## Étape 3 – Brancher les iPad

Sur chaque iPad : touche **Prof** (en bas à gauche), puis remplis le **Code de la classe** (l'adresse du serveur est déjà remplie).
Sur **ta** tablette uniquement, ajoute aussi la **Clé prof**. Elle te permet de mettre la discussion en pause, de supprimer un message ou de tout effacer.

---

Pour vérifier : sur ta tablette, **Mode prof → Tester la discussion et les traductions**. Chaque langue s'affiche avec une phrase traduite, ou avec la raison de la panne.

## Le kirundi

- **Discussion** : traduite par Microsoft comme les autres langues. Si le kirundi tombe en panne, les autres langues continuent.
- **Textes de l'app** (environ 405 000 caractères) : `outils/kirundi/traduire.mjs`, lancé par `.github/workflows/kirundi.yml`. Une seule fois, puis seulement les nouveaux textes.
- **Relecture** : `outils/kirundi/a-relire.csv` s'ouvre dans Excel. La personne qui relit remplit la colonne « correction ». Ses corrections vont dans `js/langues/rn-relu.json` et passent toujours avant l'automatique.

---

## Avant d'ouvrir la discussion aux élèves

- [ ] Accord de la direction et de Mme Henrot.
- [ ] Information aux parents (et autorisation si l'école le demande). Les messages passent par Microsoft Translator et Cloudflare.
- [ ] Règles de la discussion expliquées en classe. Elles s'affichent aussi au-dessus de la discussion.
- [ ] Test avec un élève kirundophone : la traduction automatique du kirundi est la plus fragile.

## Tester en local (facultatif)

Crée un fichier `.dev.vars` avec :

```
CODE_CLASSE=123456
CLE_PROF=test
TRADUCTION_FACTICE=1
TEST_LOCAL=1
```

puis lance `npx wrangler dev`. Ce fichier ne doit jamais être publié : il est déjà dans `.gitignore`.
