import React from 'react';

interface GradientTitleProps {
  children: React.ReactNode;
  className?: string;
}

export const GradientTitle: React.FC<GradientTitleProps> = ({ 
  children, 
  className = '' 
}) => {
  const gradientStyle: React.CSSProperties = {
    fontFamily: "'DM Serif Display', serif",
    fontStyle: 'italic',
    fontWeight: 550,
    fontSize: '90px',
    lineHeight: '100px',
    letterSpacing: '-1px',
    textAlign: 'center',
    display: 'inline-block',
    background: 'linear-gradient(90deg, #15313D 0%, #3CABDA 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
    color: 'transparent',
  };

  return (
    <h1 
      className={`font-serif-display italic gradient-title ${className}`}
      style={gradientStyle}
    >
      {children}
    </h1>
  );
};

