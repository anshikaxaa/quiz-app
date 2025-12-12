import React from 'react';

interface NavigationButtonsProps {
  canGoPrevious: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  isLastQuestion: boolean;
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  canGoPrevious,
  canGoNext,
  onPrevious,
  onNext,
  isLastQuestion,
}) => {
  if (isLastQuestion) {
    return (
      <nav
        style={{
          width: '141px',
          height: '50px',
        }}
        aria-label="Question navigation"
      >
        {/* Submit button */}
        <button
          onClick={onNext}
          disabled={!canGoNext}
          className={`
            smart-animate focus-visible-ring flex items-center justify-center
            ${canGoNext ? 'opacity-100' : 'opacity-30 cursor-not-allowed'}
          `}
          style={{
            width: '141px',
            height: '50px',
            borderRadius: '10px',
            borderWidth: '1px',
            border: '1px solid rgba(150, 229, 255, 0.05)',
            background: 'linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)',
            padding: '13px 34px',
            fontFamily: 'Inter, sans-serif',
            fontWeight: 600,
            fontSize: '22px',
            lineHeight: '24px',
            letterSpacing: '-0.31px',
            color: '#15313D',
            textAlign: 'center',
          }}
          aria-label="Submit quiz"
        >
          Submit
        </button>
      </nav>
    );
  }

  return (
    <nav
      className="flex gap-[10px]"
      style={{
        width: '116px',
        height: '50px',
      }}
      aria-label="Question navigation"
    >
      {/* Previous button */}
      <button
        onClick={onPrevious}
        disabled={!canGoPrevious}
        className={`
          smart-animate focus-visible-ring flex items-center justify-center
          ${canGoPrevious ? 'opacity-100' : 'opacity-30 cursor-not-allowed'}
        `}
        style={{
          width: '53px',
          height: '50px',
          borderRadius: '10px',
          border: '1px solid rgba(150, 229, 255, 0.05)',
          background: 'linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)',
        }}
        aria-label="Previous question"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ transform: 'rotate(180deg)' }}
        >
          <path
            d="M9 18L15 12L9 6"
            stroke="#15313D"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Next button */}
      <button
        onClick={onNext}
        disabled={!canGoNext}
        className={`
          smart-animate focus-visible-ring flex items-center justify-center
          ${canGoNext ? 'opacity-100' : 'opacity-30 cursor-not-allowed'}
        `}
        style={{
          width: '53px',
          height: '50px',
          borderRadius: '10px',
          border: '1px solid rgba(150, 229, 255, 0.05)',
          background: 'linear-gradient(89.72deg, #C6E9F7 0.09%, #E5F8FF 99.91%)',
        }}
        aria-label="Next question"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9 18L15 12L9 6"
            stroke="#15313D"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </nav>
  );
};
