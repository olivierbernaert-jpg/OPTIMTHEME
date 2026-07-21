import React from 'react';
import { getPictoById } from '../../data/pictos';
import './QuadrantGrid.css';

const QuadrantGrid = ({ selections }) => {
  // Définir l'ordre des quadrants
  const quadrants = [
    { id: 'theme', label: 'THÈME', position: 'top-left' },
    { id: 'hero', label: 'HÉROS', position: 'top-right' },
    { id: 'place', label: 'LIEU', position: 'bottom-left' },
    { id: 'magicObject', label: 'OBJET MAGIQUE', position: 'bottom-right' }
  ];

  return (
    <div className="quadrant-grid">
      {quadrants.map(quadrant => {
        const pictoId = selections[quadrant.id];
        const picto = pictoId ? getPictoById(pictoId) : null;
        
        return (
          <div key={quadrant.id} className={`quadrant quadrant--${quadrant.position}`}>
            <div className="quadrant__header">
              <h4 className="quadrant__title">{quadrant.label}</h4>
            </div>
            
            <div className="quadrant__content">
              {picto ? (
                <>
                  <div className="quadrant__icon">{picto.icon}</div>
                  <div className="quadrant__name">{picto.name}</div>
                </>
              ) : (
                <div className="quadrant__empty">Aucun picto sélectionné</div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default QuadrantGrid;
