import React, { useState, useEffect } from 'react';
import Button from '../shared/Button';
import { generateStory } from '../../services/llmService';
import './StoryDisplay.css';

const StoryDisplay = ({ selections, onBack }) => {
  const [story, setStory] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  // Générer l'histoire au montage du composant
  useEffect(() => {
    const fetchStory = async () => {
      try {
        setIsLoading(true);
        setError('');
        
        // Extraire les noms des pictos sélectionnés
        const pictoNames = {
          theme: selections.theme ? selections.theme.split('-').pop() : '',
          hero: selections.hero ? selections.hero.split('-').pop() : '',
          place: selections.place ? selections.place.split('-').pop() : '',
          magicObject: selections.magicObject ? selections.magicObject.split('-').pop() : ''
        };
        
        const generatedStory = await generateStory(pictoNames);
        setStory(generatedStory);
      } catch (err) {
        console.error('Erreur lors de la génération de l\'histoire:', err);
        setError('Impossible de générer l\'histoire. Veuillez réessayer.');
        // Utiliser une histoire par défaut en cas d'erreur
        setStory(getDefaultStory(selections));
      } finally {
        setIsLoading(false);
      }
    };

    fetchStory();
  }, [selections]);

  // Fonction pour générer une histoire par défaut
  const getDefaultStory = (selections) => {
    const theme = selections.theme ? selections.theme.split('-').pop() : 'aventure';
    const hero = selections.hero ? selections.hero.split('-').pop() : 'guerrier';
    const place = selections.place ? selections.place.split('-').pop() : 'forêt';
    const magicObject = selections.magicObject ? selections.magicObject.split('-').pop() : 'épée magique';

    return `Dans un ${place} mystérieux, un ${hero} courageux part à la recherche d'une ${magicObject} légendaire. 
    Son voyage sera rempli de défis et de ${theme}, mais grâce à son courage et à sa détermination, 
    il parviendra à accomplir sa quête et à découvrir les secrets cachés de ce lieu enchanté.`;
  };

  // Fonction pour copier l'histoire dans le presse-papiers
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(story);
      alert('Histoire copiée dans le presse-papiers !');
    } catch (err) {
      console.error('Erreur lors de la copie:', err);
      alert('Impossible de copier l\'histoire.');
    }
  };

  return (
    <div className="story-display">
      <div className="story-display__header">
        <h3 className="story-display__title">Exemple : Histoire</h3>
        <Button
          variant="outline"
          size="small"
          onClick={handleCopy}
          disabled={!story}
        >
          COPIER
        </Button>
      </div>
      
      <div className="story-display__content">
        {isLoading ? (
          <div className="story-display__loading">
            <div className="spinner" />
            <p>Génération de l'histoire en cours...</p>
          </div>
        ) : error ? (
          <div className="story-display__error">{error}</div>
        ) : (
          <p className="story-display__text">{story}</p>
        )}
      </div>
      
      <div className="story-display__actions">
        <Button
          variant="secondary"
          size="large"
          onClick={onBack}
        >
          MODIFIER LA SÉLECTION
        </Button>
      </div>
    </div>
  );
};

export default StoryDisplay;
