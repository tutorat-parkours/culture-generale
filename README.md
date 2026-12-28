# Parkours de culture générale

Petit jeu de culture générale en français, pensé pour des séances de tutorat au lycée :
un groupe de 3 à 6 élèves, un tuteur qui anime, un grand écran tactile, environ 5 à 10 minutes.

Quatre étapes de 100 points chacune :

1. **Image mystère (histoire-géo)** : situer une photo sur la carte et deviner son année ;
2. **Questions (histoire-géo)** : trois questions sur le pays découvert ;
3. **Le CV (art et culture)** : retrouver un artiste, un penseur ou une œuvre (livre, film, tableau) grâce à des indices ;
4. **Estimation (calcul) ou frise (culture générale)**, au choix du groupe.

Pas de points négatifs, pas de compétition : le score est collectif.

## Jouer

Ouvrir l'adresse du site (voir « Mettre en ligne » ci-dessous) dans un navigateur. Rien à installer.
Une connexion internet est nécessaire (polices Google Fonts), le reste du jeu est dans ce dossier.

Les photos déjà jouées sont mémorisées dans le navigateur de chaque ordinateur (pas de compte, pas de serveur).
Le lien « Tout remettre à zéro » de l'accueil les efface.

## Mettre en ligne avec GitHub Pages

1. Créer un dépôt GitHub (public, avec un compte gratuit) et y envoyer le contenu de ce dossier,
   avec `index.html` à la racine.
2. Dans le dépôt : *Settings → Pages → Build and deployment*, choisir *Deploy from a branch*,
   branche `main`, dossier `/ (root)`, puis *Save*.
3. Au bout d'une à deux minutes, l'adresse du jeu s'affiche en haut de la page *Pages* :
   `https://<compte>.github.io/<nom-du-depot>/`.

## Jouer sans internet

Dans ce dossier, lancer un petit serveur local :

```bash
python3 -m http.server 8765
```

puis ouvrir `http://127.0.0.1:8765/`. (Ouvrir `index.html` directement ne marche pas : la carte charge ses données par le réseau.)
Sans internet, les polices de secours du navigateur remplacent celles de Google Fonts.

## Contenu et crédits

- Les photos, tableaux et drapeaux viennent de Wikimedia Commons (domaine public ou licences libres) ;
  le crédit de chaque image est affiché dans le jeu. Les drapeaux sont listés dans `flags/CREDITS.txt`.
- Les indices, questions et fiches ont été écrits pour ce jeu et vérifiés un par un à partir de sources publiques.
- Aucune licence n'est encore choisie pour le code et les textes : à décider avant de rendre le dépôt public
  (par exemple CC BY-SA pour les textes, MIT pour le code).
