// Base de données des pictogrammes organisés par axe
// Chaque picto a un id unique, un nom, une icône (emoji ou code), et une description

const PICTOS = {
  theme: [
    { id: 'theme-aventure', name: 'Aventure', icon: '🗺️', description: 'Quêtes et explorations épiques' },
    { id: 'theme-amour', name: 'Amour', icon: '❤️', description: 'Histoires romantiques et relations' },
    { id: 'theme-mystere', name: 'Mystère', icon: '🔍', description: 'Énigmes et investigations' },
    { id: 'theme-science', name: 'Science', icon: '🔬', description: 'Découvertes et innovations' },
    { id: 'theme-fantaisie', name: 'Fantaisie', icon: '🧙', description: 'Mondes magiques et créatures' },
    { id: 'theme-histoire', name: 'Histoire', icon: '🏛️', description: 'Voyages dans le temps et faits historiques' }
  ],
  hero: [
    { id: 'hero-guerrier', name: 'Guerrier', icon: '🛡️', description: 'Combattant courageux et déterminé' },
    { id: 'hero-mage', name: 'Mage', icon: '🧙‍♂️', description: 'Maître des sorts et de la sagesse' },
    { id: 'hero-detective', name: 'Détective', icon: '🕵️‍♂️', description: 'Enquêteur perspicace' },
    { id: 'hero-scientifique', name: 'Scientifique', icon: '👩‍🔬', description: 'Génie de la recherche et de l\'innovation' },
    { id: 'hero-enfant', name: 'Enfant', icon: '👧', description: 'Jeune héros plein de curiosité' },
    { id: 'hero-animal', name: 'Animal', icon: '🦁', description: 'Créature dotée de pouvoirs spéciaux' }
  ],
  place: [
    { id: 'place-foret', name: 'Forêt', icon: '🌳', description: 'Lieu mystérieux et sauvage' },
    { id: 'place-chateau', name: 'Château', icon: '🏰', description: 'Forteresse imposante et ancienne' },
    { id: 'place-ville', name: 'Ville', icon: '🏙️', description: 'Métropole moderne et animée' },
    { id: 'place-desert', name: 'Désert', icon: '🏜️', description: 'Étendue aride et isolée' },
    { id: 'place-ocean', name: 'Océan', icon: '🌊', description: 'Vaste étendue d\'eau mystérieuse' },
    { id: 'place-espace', name: 'Espace', icon: '🚀', description: 'Univers infini et inconnus' }
  ],
  magicObject: [
    { id: 'object-epee', name: 'Épée magique', icon: '⚔️', description: 'Arme légendaire aux pouvoirs extraordinaires' },
    { id: 'object-livre', name: 'Livre ancien', icon: '📖', description: 'Ouvrage contenant des connaissances secrètes' },
    { id: 'object-pierre', name: 'Pierre philosophale', icon: '💎', description: 'Objet capable de transformer la matière' },
    { id: 'object-baguette', name: 'Baguette magique', icon: '🪄', description: 'Instrument pour lancer des sorts' },
    { id: 'object-miracle', name: 'Potion magique', icon: '🧪', description: 'Liquide aux effets surnaturels' },
    { id: 'object-miroir', name: 'Miroir magique', icon: '🪞', description: 'Surface réfléchissante révélant des vérités cachées' }
  ]
};

// Fonction pour obtenir les pictos d'un axe spécifique
export const getPictosByAxis = (axisId) => {
  return PICTOS[axisId] || [];
};

// Fonction pour obtenir un picto par son ID
export const getPictoById = (pictoId) => {
  for (const axisId in PICTOS) {
    const picto = PICTOS[axisId].find(p => p.id === pictoId);
    if (picto) return picto;
  }
  return null;
};

// Fonction pour obtenir l'axe d'un picto par son ID
export const getAxisByPictoId = (pictoId) => {
  for (const axisId in PICTOS) {
    if (PICTOS[axisId].some(p => p.id === pictoId)) {
      return axisId;
    }
  }
  return null;
};

export default PICTOS;
