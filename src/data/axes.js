// Définition des 4 axes avec leurs identifiants et libellés
const AXES = [
  {
    id: 'theme',
    label: 'THÈME',
    description: 'Le thème principal de votre histoire',
    order: 1
  },
  {
    id: 'hero',
    label: 'HÉROS',
    description: 'Le personnage principal',
    order: 2
  },
  {
    id: 'place',
    label: 'LIEU',
    description: 'L\'environnement de l\'histoire',
    order: 3
  },
  {
    id: 'magicObject',
    label: 'OBJET MAGIQUE',
    description: 'L\'objet spécial qui influence l\'histoire',
    order: 4
  }
];

// Ordre de déverrouillage progressif
const AXIS_UNLOCK_ORDER = ['theme', 'hero', 'place', 'magicObject'];

export { AXES, AXIS_UNLOCK_ORDER };
