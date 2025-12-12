import React, { useState, useEffect } from 'react';
import { GradientTitle } from '@/components/atoms/GradientTitle';
import { MainCanvas } from '@/components/organisms/MainCanvas';

interface FinalScoreProps {
  score: number;
  onStartAgain: () => void;
}

export const FinalScore: React.FC<FinalScoreProps> = ({ score, onStartAgain }) => {
  const [displayScore, setDisplayScore] = useState(0);

  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60; // 60 fps
    const increment = score / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [score]);

  return (
    <MainCanvas>
      <div className="relative w-full h-full overflow-visible">
        {/* Keep Learning! pill */}
        <div
          className="bg-white flex items-center justify-center"
          style={{
            position: 'absolute',
            top: '225px', // 337 - 112 = 225px from Rectangle 1 top
            left: '651px', // 840 - 189 = 651px from Rectangle 1 left
            width: '239px',
            height: '45px',
            borderRadius: '8px',
            paddingTop: '10px',
            paddingRight: '31px',
            paddingBottom: '10px',
            paddingLeft: '31px',
          }}
        >
          <p
            className="font-manrope text-primary-text text-center whitespace-nowrap"
            style={{
              fontFamily: 'Manrope, sans-serif',
              fontWeight: 500,
              fontSize: '20px',
              lineHeight: '24px',
              letterSpacing: '-0.31px',
              width: '136px',
              height: '24px',
              margin: 0,
            }}
          >
            Keep Learning!
          </p>
        </div>

        {/* Your Final score is */}
        <div
          style={{
            position: 'absolute',
            top: '331px', // 443 - 112 = 331px from Rectangle 1 top
            left: '312px', // 501 - 189 = 312px from Rectangle 1 left
            width: '919px',
            height: '61px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <p
            className="gradient-text text-center"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: '60px',
              lineHeight: '24px',
              letterSpacing: '-4px',
              margin: 0,
            }}
          >
            Your Final score is
          </p>
        </div>

        {/* Score number */}
        <div
          style={{
            position: 'absolute',
            top: '411px', // 523 - 112 = 411px from Rectangle 1 top
            left: '648px', // 837 - 189 = 648px from Rectangle 1 left
            width: '206px',
            height: '124.68px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
          aria-live="polite"
          aria-atomic="true"
        >
          <span
            className="gradient-text"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: '120px',
              lineHeight: '24px',
              letterSpacing: '-4px',
            }}
            aria-label={`Score: ${displayScore} percent`}
          >
            {displayScore}
          </span>
        </div>

        {/* Percentage symbol */}
        <div
          style={{
            position: 'absolute',
            top: '449px', // 561 - 112 = 449px from Rectangle 1 top
            left: '854px', // 1043 - 189 = 854px from Rectangle 1 left
            width: '53px',
            height: '24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span
            className="gradient-text"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontWeight: 400,
              fontStyle: 'italic',
              fontSize: '60px',
              lineHeight: '24px',
              letterSpacing: '-4px',
            }}
          >
            %
          </span>
        </div>

        {/* Start Again button */}
        <div
          style={{
            position: 'absolute',
            top: '538px', // 650 - 112 = 538px from Rectangle 1 top
            left: '560px', // 749 - 189 = 560px from Rectangle 1 left
            width: '422px',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <button
            onClick={onStartAgain}
            className="smart-animate focus-visible-ring bg-question-bg border border-[#96E5FF] font-semi-bold text-option text-primary-text"
            style={{
              width: '200px',
              height: '60px',
              borderRadius: '10px',
              borderWidth: '1px',
              padding: '15px 40px',
              fontWeight: 600,
              fontSize: '22px',
              lineHeight: '24px',
              letterSpacing: '-0.31px',
            }}
            aria-label="Start quiz again"
          >
            Start Again
          </button>
        </div>
      </div>
    </MainCanvas>
  );
};
