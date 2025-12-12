import React, { useEffect, useState } from 'react';
import { useQuizState } from '@/hooks/useQuizState';
import { MainCanvas } from '@/components/organisms/MainCanvas';
import { QuestionCard } from '@/components/organisms/QuestionCard';
import { FinalScore } from './FinalScore';
import { TOTAL_QUESTIONS } from '@/data/questions';

export default function Home() {
  const [scale, setScale] = useState(1);

  // Keep 1920x1080 design scaled to fit viewport without cropping text/content
  useEffect(() => {
    const updateScale = () => {
      const widthScale = window.innerWidth / 1920;
      const heightScale = window.innerHeight / 1080;
      const nextScale = Math.min(widthScale, heightScale, 1);
      setScale(nextScale);
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const {
    currentQuestion,
    currentIndex,
    selectedAnswer,
    isComplete,
    canGoNext,
    canGoPrevious,
    isLastQuestion,
    score,
    selectAnswer,
    goToNext,
    goToPrevious,
    resetQuiz,
  } = useQuizState();

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isComplete) {
        if (e.key === 'Enter' || e.key === ' ') {
          resetQuiz();
        }
        return;
      }

      // Arrow key navigation for prev/next
      if (e.key === 'ArrowLeft' && canGoPrevious) {
        goToPrevious();
      } else if (e.key === 'ArrowRight' && canGoNext) {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isComplete, canGoNext, canGoPrevious, goToNext, goToPrevious, resetQuiz]);

  const handleAnswerSelect = (answerId: string) => {
    if (currentQuestion) {
      selectAnswer(currentQuestion.id, answerId);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center overflow-hidden bg-background-sheet">
      <div
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'center',
        }}
      >
        {isComplete && score !== null ? (
          <FinalScore score={score} onStartAgain={resetQuiz} />
        ) : currentQuestion ? (
          <MainCanvas showGif={currentIndex === 0}>
            <QuestionCard
              question={currentQuestion}
              questionNumber={currentIndex + 1}
              totalQuestions={TOTAL_QUESTIONS}
              selectedAnswerId={selectedAnswer}
              onAnswerSelect={handleAnswerSelect}
              canGoPrevious={canGoPrevious}
              canGoNext={canGoNext}
              isLastQuestion={isLastQuestion}
              onPrevious={goToPrevious}
              onNext={goToNext}
            />
          </MainCanvas>
        ) : null}
      </div>
    </div>
  );
}
