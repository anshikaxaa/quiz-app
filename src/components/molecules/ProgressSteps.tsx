import React from 'react';

interface ProgressStepsProps {
  currentIndex: number;
  total: number;
}

export const ProgressSteps: React.FC<ProgressStepsProps> = ({
  currentIndex,
  total,
}) => {
  return (
    <div 
      className="flex items-center justify-center gap-2 w-full"
      role="progressbar"
      aria-valuenow={currentIndex + 1}
      aria-valuemin={1}
      aria-valuemax={total}
      aria-label={`Question ${currentIndex + 1} of ${total}`}
    >
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className="h-1 rounded-full smart-animate"
          style={{
            flex: 1,
            backgroundColor: index <= currentIndex ? '#15313D' : 'rgba(21, 49, 61, 0.2)',
          }}
        />
      ))}
    </div>
  );
};

