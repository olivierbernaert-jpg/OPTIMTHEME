import { useState, useCallback } from 'react';
import { AXIS_UNLOCK_ORDER } from '../data/axes';

/**
 * Hook personnalisé pour gérer la sélection des pictos
 * @returns {Object} Les états et fonctions pour gérer la sélection
 */
export const useSelection = () => {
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

  /**
   * Vérifie si on peut passer à l'axe suivant
   * @param {string} currentAxis - L'axe actuel
   * @returns {boolean} True si on peut passer
   */
  const canProceedToNext = useCallback((currentAxis) => {
    const currentSelections = selectedPictos[currentAxis];
    return currentSelections.length > 0;
  }, [selectedPictos]);

  /**
   * Gère le clic sur un picto
   * @param {string} axisId - L'ID de l'axe
   * @param {string} pictoId - L'ID du picto
   */
  const handlePictoClick = useCallback((axisId, pictoId) => {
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
  }, []);

  /**
   * Gère le clic sur OK pour un axe
   * @param {string} axisId - L'ID de l'axe
   */
  const handleOkClick = useCallback((axisId) => {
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
  }, [canProceedToNext]);

  /**
   * Vérifie si la sélection est valide (exactement 1 picto par axe)
   * @returns {boolean} True si la sélection est valide
   */
  const isSelectionValid = useCallback(() => {
    return AXIS_UNLOCK_ORDER.every(axisId => {
      return selectedPictos[axisId].length === 1;
    });
  }, [selectedPictos]);

  /**
   * Obtient les sélections finales (1 picto par axe)
   * @returns {Object} Les sélections finales
   */
  const getFinalSelections = useCallback(() => {
    const finalSelections = {};
    AXIS_UNLOCK_ORDER.forEach(axisId => {
      if (selectedPictos[axisId].length > 0) {
        finalSelections[axisId] = selectedPictos[axisId][0];
      }
    });
    return finalSelections;
  }, [selectedPictos]);

  /**
   * Réinitialise la sélection
   */
  const resetSelection = useCallback(() => {
    setSelectedPictos({
      theme: [],
      hero: [],
      place: [],
      magicObject: []
    });
    setUnlockedAxes(['theme']);
    setShowActionButtons(false);
    setIsEditing(false);
  }, []);

  /**
   * Active le mode modification
   */
  const enableEditing = useCallback(() => {
    setIsEditing(true);
    setShowActionButtons(false);
  }, []);

  /**
   * Désactive le mode modification
   */
  const disableEditing = useCallback(() => {
    setIsEditing(false);
    setShowActionButtons(true);
  }, []);

  return {
    selectedPictos,
    unlockedAxes,
    showActionButtons,
    isEditing,
    canProceedToNext,
    handlePictoClick,
    handleOkClick,
    isSelectionValid,
    getFinalSelections,
    resetSelection,
    enableEditing,
    disableEditing
  };
};

export default useSelection;
