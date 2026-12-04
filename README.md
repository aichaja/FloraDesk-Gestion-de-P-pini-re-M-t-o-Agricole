# FloraDesk-Gestion-de-P-pini-re-M-t-o-Agricole

# FloraDesk

Un tableau de bord simple et léger pour gérer une pépinière et consulter la météo locale, développé avec JavaScript Vanilla, Tailwind CSS et l'API Open-Meteo.

## Fonctionnalités

- **Vue d'ensemble de l'inventaire :** affiche le nombre total de références, la quantité totale d'unités en stock et la valeur financière de l'inventaire (en MAD).
- **Gestion des plantes (CRUD) :** consultez le catalogue, ajoutez une plante via un formulaire validé par Regex, modifiez ses informations ou supprimez-la après confirmation. Les cartes dont le stock est inférieur ou égal à 5 affichent automatiquement un badge **Stock critique**.
- **Recherche, filtre et tri :** recherchez par nom commun ou scientifique, filtrez par catégorie (Aromatique, Arbre fruitier, Plante d'intérieur, Succulente, Plante ornementale) ou triez par prix, quantité et nom (A–Z / Z-A).
- **Météo par ville :** saisissez le nom d'une ville pour afficher la température actuelle, la vitesse du vent et l'humidité via Open-Meteo (aucune clé API requise).

## Technologies

- HTML5
- JavaScript (ES6+, `fetch`)
- Tailwind CSS (CDN) et Font Awesome
- API Open-Meteo (Geocoding et Weather)

## Structure du projet

```
├── index.html     # Mise en page du tableau de bord, formulaire et cartes
├── app.js         # Logique de l'inventaire, statistiques, recherche/filtre/tri, validation et API météo
└── plants.json    # Catalogue de plantes d'exemple
```

