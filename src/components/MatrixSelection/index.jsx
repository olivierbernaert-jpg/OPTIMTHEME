import React, { useState, useEffect } from 'react';
import AxisRow from './AxisRow';
import Button from '../shared/Button';
import { AXES, AXIS_UNLOCK_ORDER } from '../../data/axes';
import './MatrixSelection.css';

const MatrixSelection = ({ onValidate, onBack }) => {
  // État pour les pictos sélectionnés par axe
  const [selectedPictos, setSelectedPictos] = useState({
    theme: [],
    hero: [],
    place: [],
    magicObject: []
  });
  
  // État pour les axes déverrouillés
  const [unlockedAxes, setUnlockedAxes] = useState(['theme']);
  
  // État pour afficher les boutons d'action
  const [showActionButtons, setShowActionButtons] = useState(false);
  
  // État pour le mode modification
  const [isEditing, setIsEditing] = useState(false);
  
  // État pour le message d'erreur
  const [errorMessage, setErrorMessage] = useState('');

  // Vérifier si on peut passer à l'axe suivant
  const canProceedToNext = (currentAxis) => {
    const currentSelections = selectedPictos[currentAxis];
    return currentSelections.length > 0;
  };

  // Gérer le clic sur un picto
  const handlePictoClick = (axisId, pictoId) => {
    setSelectedPictos(prev => {
      const currentSelections = prev[axisId];
      
      // Si le picto est déjà sélectionné, le désélectionner
      if (currentSelections.includes(pictoId)) {
        return {
          ...prev,
          [axisId]: currentSelections.filter(id => id !== pictoId)
        };
      }
      
      // Sinon, l'ajouter (max 2 par axe)
      if (currentSelections.length < 2) {
        return {
          ...prev,
          [axisId]: [...currentSelections, pictoId]
        };
      }
      
      return prev;
    });
    
    // Réinitialiser le message d'erreur lors d'une modification
    if (errorMessage) {
      setErrorMessage('');
    }
  };

  // Gérer le clic sur OK pour un axe
  const handleOkClick = (axisId) => {
    if (canProceedToNext(axisId)) {
      const currentIndex = AXIS_UNLOCK_ORDER.indexOf(axisId);
      
      if (currentIndex < AXIS_UNLOCK_ORDER.length - 1) {
        // Déverrouiller l'axe suivant
        const nextAxis = AXIS_UNLOCK_ORDER[currentIndex + 1];
        setUnlockedAxes(prev => [...prev, nextAxis]);
      } else {
        // Tous les axes sont déverrouillés, afficher les boutons d'action
        setShowActionButtons(true);
      }
    }
  };

  // Gérer le clic sur MODIFIER
  const handleModifyClick = () => {
    setIsEditing(true);
    setShowActionButtons(false);
    setErrorMessage('');
  };

  // Gérer le clic sur VALIDER
  const handleValidateClick = () => {
    // Vérifier qu'il y a exactement 1 picto par axe
    const allAxesHaveOneSelection = AXIS_UNLOCK_ORDER.every(axisId => {
      return selectedPictos[axisId].length === 1;
    });
    
    if (allAxesHaveOneSelection) {
      // Préparer les données pour l'écran de synthèse
      const finalSelections = {};
      AXIS_UNLOCK_ORDER.forEach(axisId => {
        finalSelections[axisId] = selectedPictos[axisId][0];
      });
      
      onValidate(finalSelections);
      setErrorMessage('');
    } else {
      // Afficher le message d'erreur
      setErrorMessage('Veuillez sélectionner exactement un picto par axe pour valider.');
    }
  };

  // Gérer le retour en arrière
  const handleBackClick = () => {
    if (isEditing) {
      setIsEditing(false);
      setShowActionButtons(true);
    } else if (onBack) {
      onBack();
    }
  };

  // Vérifier si on peut valider
  const canValidate = AXIS_UNLOCK_ORDER.every(axisId => {
    return selectedPictos[axisId].length === 1;
  });

  // Réinitialiser les axes déverrouillés si on modifie
  useEffect(() => {
    if (isEditing) {
      // Tous les axes sont accessibles en mode édition
      setUnlockedAxes([...AXIS_UNLOCK_ORDER]);
    }
  }, [isEditing]);

  return (
    <div className="matrix-selection">
      <h2 className="matrix-selection__title">Matrice de Sélection</h2>
      <p className="matrix-selection__subtitle">
        Sélectionnez vos pictogrammes pour construire votre cadre narratif
      </p>
      
      {/* Afficher les lignes d'axe */}
      <div className="matrix-selection__axes">
        {AXIS_UNLOCK_ORDER.map(axisId => {
          const axis = AXES.find(a => a.id === axisId);
          const isUnlocked = unlockedAxes.includes(axisId);
          const canProceed = canProceedToNext(axisId);
          
          return (
            <AxisRow
              key={axisId}
              axis={axis}
              selectedPictos={selectedPictos[axisId] || []}
              onPictoClick={(pictoId) => handlePictoClick(axisId, pictoId)}
              onOkClick={() => handleOkClick(axisId)}
              isVisible={isUnlocked}
              canProceed={canProceed}
            />
          );
        })}
      </div>
      
      {/* Message d'erreur */}
      {errorMessage && (
        <div className="matrix-selection__error">
          {errorMessage}
        </div>
      )}
      
      {/* Boutons d'action */}
      {(showActionButtons || isEditing) && (
        <div className="matrix-selection__actions">
          <Button
            variant="secondary"
            size="large"
            onClick={handleBackClick}
            className="matrix-selection__action-btn"
          >
            {isEditing ? 'ANNULER' : 'RETOUR'}
          </Button>
          
          {isEditing ? (
            <Button
              variant="primary"
              size="large"
              onClick={() => {
                setIsEditing(false);
                setShowActionButtons(true);
                // Réinitialiser les axes déverrouillés
                setUnlockedAxes(['theme']);
              }}
              className="matrix-selection__action-btn"
            >
              TERMINER MODIFICATION
            </Button>
          ) : (
            <Button
              variant="primary"
              size="large"
              onClick={handleValidateClick}
              disabled={!canValidate}
              className="matrix-selection__action-btn"
            >
              VALIDER
            </Button>
          )}
          
          {!isEditing && (
            <Button
              variant="outline"
              size="large"
              onClick={handleModifyClick}
              className="matrix-selection__action-btn"
            >
              MODIFIER
            </Button>
          )}
        </div>
      )}
    </div>
  );
};

export default MatrixSelection;
