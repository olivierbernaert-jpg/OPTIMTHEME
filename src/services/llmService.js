/**
 * Service pour la génération d'histoire via LLM
 * 
 * En production, ce service appellerait une API LLM (comme OpenAI, Mistral, etc.)
 * Pour le développement, nous utilisons un mock qui génère des histoires basées sur des templates.
 */

// Prompts pour la génération d'histoire
const STORY_PROMPTS = {
  adventure: {
    hero: {
      warrior: 'Un {hero} courageux part à l\'aventure dans {place} pour trouver {magicObject}. Son voyage sera rempli de défis et de dangers, mais grâce à son courage, il parviendra à accomplir sa quête.',
      mage: 'Un {hero} sage et puissant explore {place} à la recherche de {magicObject}. Avec ses sorts et sa sagesse, il découvrira les secrets cachés de ce lieu mystérieux.',
      detective: 'Un {hero} perspicace enquête dans {place} pour retrouver {magicObject}. Chaque indice le rapproche de la vérité dans cette aventure pleine de suspense.',
      scientist: 'Un {hero} brillant mène des recherches dans {place} pour étudier {magicObject}. Ses découvertes pourraient changer le monde.',
      child: 'Un jeune {hero} part à l\'aventure dans {place} et découvre {magicObject}. Cette rencontre magique changera sa vie pour toujours.',
      animal: 'Un {hero} doté de pouvoirs spéciaux vit dans {place}. Un jour, il trouve {magicObject} et doit apprendre à l\'utiliser pour protéger son territoire.'
    },
    love: {
      warrior: 'Dans {place}, un {hero} solitaire tombe amoureux en cherchant {magicObject}. Cette rencontre inattendue lui apprendra que l\'amour est la plus grande aventure.',
      mage: 'Un {hero} solitaire vivant dans {place} utilise {magicObject} pour créer un sort d\'amour. Mais il découvrira que la vraie magie vient du cœur.',
      detective: 'Un {hero} enquête sur une affaire mystérieuse dans {place}. En cherchant {magicObject}, il rencontre l\'amour de sa vie.',
      scientist: 'Un {hero} travaille dans {place} sur un projet secret impliquant {magicObject}. Il ne s\'attendait pas à tomber amoureux de son assistant.',
      child: 'Dans {place}, un {hero} découvre {magicObject} qui lui révèle le pouvoir de l\'amour et de l\'amitié.',
      animal: 'Un {hero} vivant dans {place} utilise {magicObject} pour aider les autres animaux à trouver l\'amour.'
    },
    mystery: {
      warrior: 'Un {hero} est appelé dans {place} pour résoudre une énigme impliquant {magicObject}. Chaque indice le rapproche d\'une vérité choquante.',
      mage: 'Dans {place}, un {hero} découvre que {magicObject} cache un secret ancien. Il doit résoudre des énigmes pour percer son mystère.',
      detective: 'Un {hero} est engagé pour enquêter sur la disparition de {magicObject} dans {place}. L\'affaire s\'avère plus complexe qu\'il n\'y paraît.',
      scientist: 'Un {hero} étudie {magicObject} dans son laboratoire de {place}. Ses expériences révèlent des phénomènes inexplicables.',
      child: 'Un {hero} découvre {magicObject} dans {place}. Cet objet mystérieux l\'entraîne dans une aventure pleine de surprises.',
      animal: 'Un {hero} trouve {magicObject} dans {place}. Cet objet semble avoir un lien avec des événements étranges qui se produisent.'
    },
    science: {
      warrior: 'Un {hero} de l\'espace explore {place} à la recherche de {magicObject}, une technologie avancée qui pourrait sauver son peuple.',
      mage: 'Un {hero} moderne combine magie et science dans {place} pour créer {magicObject}, une invention révolutionnaire.',
      detective: 'Un {hero} enquête sur le vol de {magicObject} dans un laboratoire de {place}. Ce dispositif scientifique pourrait changer le monde.',
      scientist: 'Un {hero} travaille dans {place} sur {magicObject}, une invention qui pourrait révolutionner la science.',
      child: 'Un jeune {hero} découvre {magicObject} dans {place}. Cet objet scientifique l\'aide à comprendre les principes de la physique.',
      animal: 'Un {hero} intelligent utilise {magicObject} pour résoudre des problèmes complexes dans {place}.'
    },
    fantasy: {
      warrior: 'Dans un monde magique, un {hero} part dans {place} pour trouver {magicObject}, un artefact légendaire qui pourrait sauver le royaume.',
      mage: 'Un puissant {hero} vit dans {place}, un lieu enchanté. Un jour, il découvre {magicObject}, un objet aux pouvoirs incroyables.',
      detective: 'Un {hero} enquête sur des phénomènes étranges dans {place}. Il découvre que {magicObject} en est la cause.',
      scientist: 'Un {hero} étudie la magie dans {place}. Ses recherches le mènent à découvrir {magicObject}, un artefact ancien.',
      child: 'Un {hero} découvre un portail vers {place}, un monde magique où il trouve {magicObject}.',
      animal: 'Un {hero} magique vivant dans {place} protège {magicObject}, un trésor sacré.'
    },
    history: {
      warrior: 'En l\'an 1200, un {hero} combat dans {place} pour protéger {magicObject}, un artefact historique de grande valeur.',
      mage: 'Au Moyen Âge, un {hero} vit dans {place} et utilise {magicObject} pour aider les villageois.',
      detective: 'En 1920, un {hero} enquête sur un vol dans {place}. L\'objet volé n\'est autre que {magicObject}, un artefact historique.',
      scientist: 'Au 19ème siècle, un {hero} fait des découvertes révolutionnaires dans {place} grâce à {magicObject}.',
      child: 'Pendant la Révolution, un {hero} découvre {magicObject} caché dans {place}.',
      animal: 'Dans l\'Égypte ancienne, un {hero} sacré protège {magicObject} dans {place}.'
    }
  }
};

// Noms des lieux en français
const PLACE_NAMES = {
  'foret': 'une forêt enchantée',
  'chateau': 'un château médiéval',
  'ville': 'une ville moderne',
  'desert': 'un désert aride',
  'ocean': 'les profondeurs de l\'océan',
  'espace': 'les confins de l\'espace'
};

// Noms des objets magiques en français
const OBJECT_NAMES = {
  'epee': 'une épée magique',
  'livre': 'un livre ancien',
  'pierre': 'la pierre philosophale',
  'baguette': 'une baguette magique',
  'miracle': 'une potion magique',
  'miroir': 'un miroir magique'
};

// Noms des héros en français
const HERO_NAMES = {
  'guerrier': 'guerrier',
  'mage': 'mage',
  'detective': 'détective',
  'scientifique': 'scientifique',
  'enfant': 'enfant',
  'animal': 'animal magique'
};

/**
 * Génère une histoire à partir des pictos sélectionnés
 * @param {Object} selections - Les pictos sélectionnés
 * @param {string} selections.theme - Le thème
 * @param {string} selections.hero - Le héros
 * @param {string} selections.place - Le lieu
 * @param {string} selections.magicObject - L'objet magique
 * @returns {Promise<string>} L'histoire générée
 */
export const generateStory = async (selections) => {
  // Simuler un délai de réseau
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  try {
    // Extraire les identifiants
    const theme = selections.theme || 'aventure';
    const hero = selections.hero || 'guerrier';
    const place = selections.place || 'foret';
    const magicObject = selections.magicObject || 'epee';
    
    // Obtenir les noms en français
    const heroName = HERO_NAMES[hero] || hero;
    const placeName = PLACE_NAMES[place] || place;
    const objectName = OBJECT_NAMES[magicObject] || magicObject;
    
    // Choisir un template basé sur le thème et le héros
    let template = STORY_PROMPTS[theme]?.[hero];
    
    // Si le template n'existe pas, utiliser un template par défaut
    if (!template) {
      template = STORY_PROMPTS.aventure?.[hero] || 
                 STORY_PROMPTS.aventure?.guerrier ||
                 'Un {hero} part à l\'aventure dans {place} pour trouver {magicObject}.';
    }
    
    // Remplacer les placeholders
    let story = template
      .replace(/{hero}/g, heroName)
      .replace(/{place}/g, placeName)
      .replace(/{magicObject}/g, objectName);
    
    // Ajouter une introduction et une conclusion
    const introduction = `Il était une fois, dans ${placeName}, `;
    const conclusion = ` Ainsi s'achève cette histoire pleine de ${theme} et de magie.`;
    
    story = introduction + story + conclusion;
    
    // Capitaliser la première lettre
    story = story.charAt(0).toUpperCase() + story.slice(1);
    
    return story;
  } catch (error) {
    console.error('Erreur lors de la génération de l\'histoire:', error);
    throw error;
  }
};

/**
 * Appelle une API LLM pour générer une histoire
 * (À implémenter avec une vraie API en production)
 */
export const generateStoryWithLLM = async (selections) => {
  // En production, cela ressemblerait à :
  /*
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'user',
          content: `Crée une histoire courte et captivante pour des formateurs, basée sur ces éléments :
            - Thème: ${selections.theme}
            - Héros: ${selections.hero}
            - Lieu: ${selections.place}
            - Objet magique: ${selections.magicObject}
            L'histoire doit être en français, adaptée à un contexte pédagogique, et faire environ 150-200 mots.`
        }
      ],
      temperature: 0.7,
      max_tokens: 200
    })
  });
  
  const data = await response.json();
  return data.choices[0].message.content;
  */
  
  // Pour l'instant, utiliser le mock
  return generateStory(selections);
};

export default {
  generateStory,
  generateStoryWithLLM
};
