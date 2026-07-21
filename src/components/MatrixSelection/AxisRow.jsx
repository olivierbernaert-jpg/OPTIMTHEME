import React from 'react';
import PictoCard from './PictoCard';
import Button from '../shared/Button';
import { getPictosByAxis } from '../../data/pictos';
import './AxisRow.css';

const AxisRow = ({
  axis,
  selectedPictos,
  onPictoClick,
  onOkClick,
  isVisible,
  canProceed
}) => {
  const pictos = getPictosByAxis(axis.id);
  
  // Vérifier si cette ligne a des pictos sélectionnés
  const hasSelection = selectedPictos.some(pictoId => {
    const picto = pictos.find(p => p.id === pictoId);
    return picto !== undefined;
  });

  // Compter le nombre de pictos sélectionnés dans cette ligne
  const selectionCount = selectedPictos.filter(pictoId => {
    return pictos.some(p => p.id === pictoId);
  }).length;

  if (!isVisible) {
    return null;
  }

  return (
    <div className={`axis-row axis-row--${axis.id} fade-in`}>
      <div className="axis-row__header">
        <h3 className="axis-row__title">{axis.label}</h3>
        <p className="axis-row__description">{axis.description}</p>
      </div>
      
      <div className="axis-row__pictos">
        {pictos.map(picto => {
          const isSelected = selectedPictos.includes(picto.id);
          const isDisabled = selectionCount >= 2 && !isSelected;
          
          return (
            <PictoCard
              key={picto.id}
              picto={picto}
              isSelected={isSelected}
              onClick={onPictoClick}
              disabled={isDisabled}
            />
          );
        })}
      </div>
      
      <div className="axis-row__footer">
        {hasSelection && (
          <Button
            variant="axis"
            onClick={onOkClick}
            disabled={!canProceed}
          >
            OK
          </Button>
        )}
      </div>
    </div>
  );
};

export default AxisRow;
