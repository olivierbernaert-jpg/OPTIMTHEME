# OPTIM-THÈME

## Application React pour créer des cadres narratifs pédagogiques

OPTIM-THÈME est une application web interactive qui permet aux formateurs de créer facilement des cadres narratifs pour leurs formations en sélectionnant des pictogrammes sur 4 axes : Thème, Héros, Lieu et Objet Magique.

## Fonctionnalités

- **Matrice de sélection progressive** : Sélectionnez jusqu'à 2 pictos par axe, avec déverrouillage progressif
- **Validation stricte** : Exactement 1 picto par axe requis pour valider
- **Génération d'histoire** : Génération automatique d'une histoire basée sur les sélections
- **Design mobile-first** : Optimisé pour smartphones et tablettes
- **Interface ludique** : Style pop et coloré avec animations

## Structure du projet

```
optim-theme/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── MatrixSelection/
│   │   │   ├── index.jsx
│   │   │   ├── AxisRow.jsx
│   │   │   ├── PictoCard.jsx
│   │   │   └── *.css
│   │   ├── SummaryScreen/
│   │   │   ├── index.jsx
│   │   │   ├── QuadrantGrid.jsx
│   │   │   ├── StoryDisplay.jsx
│   │   │   └── *.css
│   │   └── shared/
│   │       ├── Button.jsx
│   │       └── Button.css
│   ├── data/
│   │   ├── axes.js
│   │   └── pictos.js
│   ├── services/
│   │   └── llmService.js
│   ├── hooks/
│   │   └── useSelection.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Installation

1. Cloner le dépôt :
```bash
git clone https://github.com/olivierbernaert-jpg/OPTIMTHEME.git
cd OPTIMTHEME
```

2. Installer les dépendances :
```bash
npm install
```

3. Démarrer l'application :
```bash
npm start
```

L'application sera disponible à l'adresse `http://localhost:3000`

## Configuration

### Données des pictogrammes

Les pictogrammes sont définis dans `src/data/pictos.js`. Vous pouvez modifier ou ajouter des pictos selon vos besoins.

### Génération d'histoire

Le service de génération d'histoire se trouve dans `src/services/llmService.js`. 

Actuellement, un mock est utilisé pour générer des histoires basées sur des templates. 

Pour utiliser une vraie API LLM (comme OpenAI ou Mistral) :

1. Obtenez une clé API
2. Modifiez la fonction `generateStoryWithLLM` dans `llmService.js`
3. Décommentez le code d'appel API et commentez l'appel au mock

## Technologie

- **React** : Bibliothèque JavaScript pour la construction de l'interface
- **CSS3** : Styles et animations
- **Mobile-First** : Design optimisé pour les appareils mobiles

## Couleurs

- Fond principal : `#8CB032` (Vert olive)
- Fond secondaire : `#70C827` (Vert pomme)
- Accent : `#6B202B` (Bordeaux/Prune)
- Texte : `#FFFFFF` (Blanc) et `#6B202B` (Bordeaux)

## Typographie

- **Roboto** : Police utilisée pour tous les textes

## Contribution

Les contributions sont les bienvenues ! Veuillez créer une pull request avec vos modifications.

## Licence

MIT
