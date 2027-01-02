# Python, à votre rythme

Petit site pédagogique statique, sans dépendance ni étape de compilation.

## Pages

- `index.html` : accueil et parcours
- `cours-debutant.html` : premiers concepts Python, divisibilité et sommes
- `cours-intermediaire.html` : matrices, graphiques, simulations et modélisation
- `cours-avance.html` : chaînes de Markov, renouvellement, ergodicité, temps continu et simulations
- `exercices.html` : quiz et exercices à coder avec corrections dépliables
- `solutions-exercices-cc.html` : solutions de quelques exercices de CC (énoncés reformulés)
- `solutions-tp2.html` : solutions d'exercices sur les équations et les nombres
- `solutions-tp3.html` : solutions d'exercices sur les matrices et les graphiques

Le bouton FR/EN mémorise la langue choisie dans le navigateur. L'accueil, les cours, les exercices et les corrigés sont disponibles en anglais ; certains commentaires de code sont traduits, mais les identifiants, messages et certains textes de graphiques restent en français.

L'accueil présente l'auteur et les objectifs pédagogiques du cours, avec un lien vers son site personnel.

Les durées des parcours sont indicatives. Le cours avancé synthétise une sélection du polycopié ; ses trois graphiques sont des schémas illustratifs, pas des sorties de simulation.

La page d'exercices conserve localement les réponses correctes et le code de l'atelier. L'exécution Python utilise Pyodide depuis un CDN au premier lancement; elle reste limitée au navigateur et nécessite une connexion pour charger le moteur.

La progression peut être exportée au format JSON depuis la page d'exercices, puis importée sur un autre appareil. Les données restent locales; elles ne sont ni envoyées ni synchronisées sur un serveur.

L'atelier propose une coloration inspirée de Spyder et une autoévaluation locale pour cinq exercices. Les critères sont affichés à côté du validateur : les tests ne constituent ni une note officielle ni une preuve exhaustive. Pour NumPy, les graphiques ou les entrées interactives, utilisez un environnement Python local.

Le pied de chaque page affiche le nom de l'auteur et cinq profils principaux (GitHub, LinkedIn, HAL, arXiv, ORCID). Le menu « Autres profils » regroupe le site personnel et IdRef.

## Prévisualiser

Ouvrez `index.html` dans un navigateur, ou lancez un serveur local depuis ce dossier :

```bash
python -m http.server 8000
```

Puis visitez `http://localhost:8000`.

## Vérifier les exemples

Avec NumPy et Matplotlib installés dans un environnement Python, exécutez :

```bash
python -m unittest discover -s tests -v
```

Les tests exécutent les programmes des cours, des entraînements et des corrigés, ainsi que des vérifications ciblées de leurs résultats.

## Publier avec GitHub Pages

Le dépôt inclut un workflow GitHub Actions (`.github/workflows/pages.yml`) qui publie automatiquement le site à chaque mise à jour de `main`.

Dans les paramètres du dépôt, ouvrez **Settings → Pages** et choisissez **GitHub Actions** comme source si ce n'est pas déjà fait. Le premier déploiement démarre ensuite depuis l'onglet **Actions**. L'adresse du site apparaît dans **Settings → Pages** une fois le déploiement terminé.

Le site utilise uniquement des fichiers statiques, sans dépendance ni étape de compilation.
