import React, { useState } from 'react';
import MatrixSelection from './components/MatrixSelection';
import SummaryScreen from './components/SummaryScreen';
import './App.css';

function App() {
  // État pour l'écran actuel
  const [currentScreen, setCurrentScreen] = useState('matrix'); // 'matrix' ou 'summary'
  
  // État pour les sélections finales
  const [finalSelections, setFinalSelections] = useState(null);

  // Gérer la validation de la matrice
  const handleMatrixValidate = (selections) => {
    setFinalSelections(selections);
    setCurrentScreen('summary');
  };

  // Gérer le retour à la matrice
  const handleBackToMatrix = () => {
    setCurrentScreen('matrix');
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="main-title">OPTIM-THÈME</h1>
        <p className="subtitle">Créez facilement votre cadre narratif pédagogique</p>
      </header>
      
      <main className="app-main">
        {currentScreen === 'matrix' && (
          <MatrixSelection
            onValidate={handleMatrixValidate}
          />
        )}
        
        {currentScreen === 'summary' && finalSelections && (
          <SummaryScreen
            selections={finalSelections}
            onBack={handleBackToMatrix}
          />
        )}
      </main>
      
      <footer className="app-footer">
        <p>© 2024 OPTIM-THÈME - Outil pédagogique pour formateurs</p>
      </footer>
    </div>
  );
}

export default App;
