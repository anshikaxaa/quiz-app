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
    <MainCanvas isFinalScore={true}>
      <div className="relative w-full h-full overflow-visible">
        {/* Keep Learning! pill */}
        <div
          className="absolute bg-white flex items-center justify-center"
          style={{
            top: '337px',
            left: '840px',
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
          className="absolute flex items-center justify-center"
          style={{
            top: '443px',
            left: '501px',
            width: '919px',
            //minheight: '100px',
          }}
        >
          <p
            className="gradient-text text-center"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontWeight: 550,
              fontStyle: 'italic',
              fontSize: '65px',
              lineHeight: '78px',
              letterSpacing: '-1px',
              margin: 0,
            }}
          >
            Your Final Score is
          </p>
        </div>

        {/* Score number */}
        <div
          className="absolute flex items-center justify-center"
          style={{
            top: '523px',
            left: '837px',
            width: '206px',
            height: '150px',
          }}
          aria-live="polite"
          aria-atomic="true"
        >
          <span
            className="gradient-text"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontWeight: 550,
              fontStyle: 'italic',
              fontSize: '120px',
              lineHeight: '154px',
              letterSpacing: '-0.2px',
            }}
            aria-label={`Score: ${displayScore} percent`}
          >
            {displayScore}
          </span>
        </div>

        {/* Percentage symbol */}
        <div
          className="absolute flex items-center justify-center"
          style={{
            top: '583px',
            left: '1043px',
            width: '53px',
            height: '24px',
          }}
        >
          <span
            className="gradient-text"
            style={{
              fontFamily: 'DM Serif Display, serif',
              fontWeight: 550,
              fontStyle: 'italic',
              fontSize: '60px',
              lineHeight: '74px',
              letterSpacing: '-1px',
            }}
          >
            %
          </span>
        </div>

        {/* Start Again button */}
        <button
          className="absolute smart-animate focus-visible-ring bg-question-bg border border-[#96E5FF] font-semi-bold text-option text-primary-text"
          onClick={onStartAgain}
          style={{
            top: '757px',
            left: '860px',
            width: '200px',
            height: '50px',
            borderRadius: '10px',
            borderWidth: '1px',
            padding: '12px 40px',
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
    </MainCanvas>
  );
};

export default FinalScore;
