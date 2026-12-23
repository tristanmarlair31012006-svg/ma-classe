# Serveur de synchro de « Mes outils » (Mac ↔ iPad)

Un coffre privé, pour une seule personne. Il ne sert pas aux élèves et n'a aucun lien avec le serveur de la classe (`serveur/`).

- **Chiffré avant l'envoi** : l'appareil chiffre tout (AES-GCM 256 bits) avec une clé tirée du code de synchro. Le serveur ne reçoit jamais ce code. Il ne garde que des blocs illisibles, un numéro d'ordre et une taille. Ni noms, ni notes, ni titres, ni dates.
- **Fermé** : le premier appareil qui l'ouvre pose le verrou. Ensuite, sans le même code, tout est refusé. Un seul coffre existe, personne ne peut en créer un autre.
- **Union européenne** : le stockage est limité à la zone UE de Cloudflare.
- **Pas éternel** : « Effacer le serveur » (Aujourd'hui, Sauvegarde) vide tout. Sans aucune connexion pendant 180 jours, il s'efface tout seul.
- **Code perdu** : personne ne peut le retrouver, pas même Cloudflare. Il reste affiché sur un appareil déjà relié. Les données, elles, restent aussi sur chaque appareil.

Mise en ligne : automatique (`.github/workflows/synchro.yml`) quand ce dossier change, avec les secrets Cloudflare déjà créés dans GitHub.
