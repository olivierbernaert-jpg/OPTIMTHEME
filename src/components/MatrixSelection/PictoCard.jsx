import React from 'react';
import './PictoCard.css';

const PictoCard = ({
  picto,
  isSelected,
  onClick,
  disabled = false
}) => {
  return (
    <div
      className={`picto-card ${isSelected ? 'picto-card--selected' : ''} ${disabled ? 'picto-card--disabled' : ''}`}
      onClick={() => !disabled && onClick(picto.id)}
      aria-label={`Sélectionner ${picto.name}`}
      role="button"
      tabIndex={disabled ? -1 : 0}
      onKeyPress={(e) => !disabled && e.key === 'Enter' && onClick(picto.id)}
    >
      <div className="picto-card__icon">
        {picto.icon}
      </div>
      <div className="picto-card__label">
        {picto.name}
      </div>
      {isSelected && <div className="picto-card__selection-indicator" />}
    </div>
  );
};

export default PictoCard;
