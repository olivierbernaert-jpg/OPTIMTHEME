import React from 'react';
import QuadrantGrid from './QuadrantGrid';
import StoryDisplay from './StoryDisplay';
import './SummaryScreen.css';

const SummaryScreen = ({ selections, onBack }) => {
  return (
    <div className="summary-screen">
      <h2 className="summary-screen__title">Synthèse de votre cadre narratif</h2>
      <p className="summary-screen__subtitle">
        Voici votre sélection et une histoire générée à partir de vos choix
      </p>
      
      {/* Grille des quadrants */}
      <QuadrantGrid selections={selections} />
      
      {/* Affichage de l'histoire */}
      <StoryDisplay selections={selections} onBack={onBack} />
    </div>
  );
};

export default SummaryScreen;
