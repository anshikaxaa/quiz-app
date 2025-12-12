import React, { useState } from 'react';

interface AnswerOptionProps {
  id: string;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
  ariaLabel?: string;
}

export const AnswerOption: React.FC<AnswerOptionProps> = ({
  id,
  label,
  isSelected,
  onSelect,
  ariaLabel,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const getBackground = () => {
    if (isSelected) {
      return 'bg-option-selected';
    }
    if (isHovered) {
      return 'bg-option-hover';
    }
    return 'bg-option-default';
  };

  return (
    <button
      id={id}
      onClick={onSelect}
      role="radio"
      aria-checked={isSelected}
      aria-pressed={isSelected}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`
        smart-animate focus-visible-ring text-center border
        ${getBackground()}
        ${isSelected ? 'border-[#96E5FF]' : 'border-[#96E5FF80]'}
      `}
      style={{
        width: '896px',
        height: '78px',
        borderRadius: '10px',
        paddingTop: '27px',
        paddingBottom: '27px',
        borderWidth: '1px',
        transform: isHovered && !isSelected 
          ? 'translateY(-6px) scale(1.02)' 
          : 'translateY(0) scale(1)',
        boxShadow: isHovered && !isSelected
          ? '0px 8px 16px rgba(0, 0, 0, 0.15), 0px 4px 8px rgba(0, 0, 0, 0.1), inset 0px 1px 0px rgba(255, 255, 255, 0.5)'
          : isSelected
          ? '0px 4px 8px rgba(0, 0, 0, 0.1)'
          : 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      aria-label={ariaLabel || `Select answer: ${label}`}
    >
      <span 
        className="font-semi-bold text-option text-primary-text"
        style={{
          fontWeight: 600,
          fontSize: '22px',
          lineHeight: '24px',
          letterSpacing: '-0.31px',
          display: 'block',
          transform: isHovered && !isSelected ? 'translateZ(0)' : 'none',
        }}
      >
        {label}
      </span>
    </button>
  );
};
