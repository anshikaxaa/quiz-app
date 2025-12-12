import React from 'react';
import { Button } from '../atoms/Button';

interface ScoreCardProps {
  score: number;
  onStartAgain: () => void;
}

export const ScoreCard: React.FC<ScoreCardProps> = ({
  score,
  onStartAgain,
}) => {
  return (
    <main className="glass-effect rounded-3xl p-16 shadow-2xl max-w-5xl mx-auto text-center w-full" role="main">
      <header className="mb-10">
        <div className="inline-block glass-button rounded-full px-8 py-3 mb-8">
          <span className="text-base font-semibold text-gray-700">Keep Learning!</span>
        </div>
        <h1 className="text-6xl font-serif-display text-teal-700 mb-6 font-normal">
          Your Final score is
        </h1>
      </header>

      <section className="mb-16" aria-live="polite" aria-atomic="true">
        <div className="text-9xl font-serif-display text-teal-700 mb-3 font-normal" aria-label={`Score: ${score} percent`}>
          {score}
        </div>
        <div className="text-5xl font-serif-display text-teal-700 font-normal">%</div>
      </section>

      <footer>
        <Button
          variant="primary"
          onClick={onStartAgain}
          className="px-8 py-4 text-lg"
          aria-label="Start quiz again"
        >
          Start Again
        </Button>
      </footer>
    </main>
  );
};

