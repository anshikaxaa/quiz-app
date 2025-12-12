import { useState, useCallback } from 'react';
import { questions, TOTAL_QUESTIONS } from '@/data/questions';

export interface QuizState {
  currentIndex: number;
  answers: Record<string, string>;
  isComplete: boolean;
}

export function useQuizState() {
  const [state, setState] = useState<QuizState>({
    currentIndex: 0,
    answers: {},
    isComplete: false,
  });

  const selectAnswer = useCallback((questionId: string, answerId: string) => {
    setState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: answerId,
      },
    }));
  }, []);

  const goToNext = useCallback(() => {
    setState((prev) => {
      const nextIndex = prev.currentIndex + 1;
      if (nextIndex >= TOTAL_QUESTIONS) {
        return {
          ...prev,
          isComplete: true,
        };
      }
      return {
        ...prev,
        currentIndex: nextIndex,
      };
    });
  }, []);

  const goToPrevious = useCallback(() => {
    setState((prev) => {
      if (prev.currentIndex === 0) return prev;
      return {
        ...prev,
        currentIndex: prev.currentIndex - 1,
      };
    });
  }, []);

  const calculateScore = useCallback((): number => {
    let correctCount = 0;
    questions.forEach((question) => {
      if (state.answers[question.id] === question.correctAnswerId) {
        correctCount++;
      }
    });
    return Math.round((correctCount / TOTAL_QUESTIONS) * 100);
  }, [state.answers]);

  const resetQuiz = useCallback(() => {
    setState({
      currentIndex: 0,
      answers: {},
      isComplete: false,
    });
  }, []);

  const currentQuestion = questions[state.currentIndex];
  const selectedAnswer = currentQuestion
    ? state.answers[currentQuestion.id]
    : undefined;
  const canGoNext = currentQuestion && selectedAnswer !== undefined;
  const canGoPrevious = state.currentIndex > 0;
  const score = state.isComplete ? calculateScore() : null;
  const isLastQuestion = state.currentIndex === TOTAL_QUESTIONS - 1;

  return {
    currentQuestion,
    currentIndex: state.currentIndex,
    selectedAnswer,
    isComplete: state.isComplete,
    canGoNext,
    canGoPrevious,
    isLastQuestion,
    score,
    selectAnswer,
    goToNext,
    goToPrevious,
    resetQuiz,
  };
}

