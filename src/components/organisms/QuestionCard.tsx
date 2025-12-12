import React, { useEffect } from 'react';
import { QuizQuestion } from '@/data/questions';
import { AnswerOption } from '../molecules/AnswerOption';
import { GradientTitle } from '../atoms/GradientTitle';
import { ProgressSteps } from '../molecules/ProgressSteps';
import { NavigationButtons } from '../molecules/NavigationButtons';

interface QuestionCardProps {
  question: QuizQuestion;
  questionNumber: number;
  totalQuestions: number;
  selectedAnswerId: string | undefined;
  onAnswerSelect: (answerId: string) => void;
  canGoPrevious: boolean;
  canGoNext: boolean;
  isLastQuestion: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswerId,
  onAnswerSelect,
  canGoPrevious,
  canGoNext,
  isLastQuestion,
  onPrevious,
  onNext,
}) => {
  const [focusedOptionIndex, setFocusedOptionIndex] = React.useState<number | null>(null);

  // Keyboard navigation for options
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (focusedOptionIndex === null || focusedOptionIndex === 0) {
          setFocusedOptionIndex(question.options.length - 1);
        } else {
          setFocusedOptionIndex(focusedOptionIndex - 1);
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (focusedOptionIndex === null || focusedOptionIndex === question.options.length - 1) {
          setFocusedOptionIndex(0);
        } else {
          setFocusedOptionIndex(focusedOptionIndex + 1);
        }
      } else if ((e.key === 'Enter' || e.key === ' ') && focusedOptionIndex !== null) {
        e.preventDefault();
        onAnswerSelect(question.options[focusedOptionIndex].id);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [focusedOptionIndex, question.options, onAnswerSelect]);

  // Coordinates are relative to Rectangle 1 (which starts at top: 112px, left: 189px from main canvas)
  // Rectangle 1 is at top: 32px, left: 41px relative to Content Container
  // So we need to adjust: title at 206px from main canvas = 206 - 112 = 94px from Rectangle 1 top
  // Title left: 501px from main canvas = 501 - 189 = 312px from Rectangle 1 left

  return (
    <div className="relative w-full h-full overflow-visible">
      {/* Title - positioned relative to Rectangle 1 */}
      <div
        style={{
          position: 'absolute',
          width: '919px',
          height: '102px',
          top: '94px', // 206px (from Main Canvas) - 112px (Rectangle 1 top) = 94px
          left: '312px', // 501px (from Main Canvas) - 189px (Rectangle 1 left) = 312px
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <GradientTitle>Test Your Knowledge</GradientTitle>
      </div>

      {/* Subtitle pill */}
      <div
        className="bg-white flex items-center justify-center"
        style={{
          position: 'absolute',
          width: '422px',
          height: '45px',
          top: '200px', // 312 - 112 = 200px from Rectangle 1 top
          left: '560px', // 749 - 189 = 560px from Rectangle 1 left
          borderRadius: '8px',
          paddingTop: '10px',
          paddingRight: '31px',
          paddingBottom: '10px',
          paddingLeft: '31px',
        }}
      >
        <p
          className="font-manrope text-primary-text text-center"
          style={{
            fontFamily: 'Manrope, sans-serif',
            fontWeight: 500,
            fontSize: '20px',
            lineHeight: '24px',
            letterSpacing: '-0.31px',
            width: '359px',
            height: '24px',
            margin: 0,
          }}
        >
          Answer all questions to see your results
        </p>
      </div>

      {/* Progress indicator - centered under subtitle */}
      <div
        style={{
          position: 'absolute',
          top: '239px', // 200px (subtitle top) + 24px (subtitle height) + 15px (gap)
          left: '591.5px', // Same left as subtitle for centering
          width: '359px', // Same width as subtitle
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <ProgressSteps currentIndex={questionNumber - 1} total={totalQuestions} />
      </div>

      {/* Question container */}
      <div
        className="bg-question-bg border border-[#96E5FF] flex items-center justify-center"
        style={{
          position: 'absolute',
          width: '896px',
          height: '78px',
          top: '351px', // 463 - 112 = 351px from Rectangle 1 top
          left: '323px', // 512 - 189 = 323px from Rectangle 1 left
          borderRadius: '10px',
          paddingTop: '24px',
          paddingBottom: '24px',
          borderWidth: '1px',
        }}
      >
        <p 
          className="font-semi-bold text-option text-primary-text text-center px-4"
          style={{
            fontWeight: 600,
            fontSize: '22px',
            lineHeight: '24px',
            letterSpacing: '-0.31px',
          }}
        >
          {questionNumber}. {question.question}
        </p>
      </div>

      {/* Options list */}
      <div
        className="flex flex-col"
        style={{
          position: 'absolute',
          width: '897px',
          height: '262px',
          top: '443px', // 555 - 112 = 443px from Rectangle 1 top
          left: '323px', // 512 - 189 = 323px from Rectangle 1 left
          gap: '14px',
        }}
        role="radiogroup"
        aria-labelledby="question-text"
        aria-required="true"
      >
        {question.options.map((option, index) => (
          <div key={option.id}>
            <AnswerOption
              id={option.id}
              label={option.label}
              isSelected={selectedAnswerId === option.id}
              onSelect={() => {
                onAnswerSelect(option.id);
                setFocusedOptionIndex(index);
              }}
              ariaLabel={`Option ${index + 1}: ${option.label}`}
            />
          </div>
        ))}
      </div>

      {/* Navigation buttons */}
      <div
        style={{
          position: 'absolute',
          top: '743px', // 855 - 112 = 743px from Rectangle 1 top
          left: isLastQuestion ? '1078px' : '1103px', // 1267 - 189 = 1078px for submit, 1292 - 189 = 1103px for nav
        }}
      >
        <NavigationButtons
          canGoPrevious={canGoPrevious}
          canGoNext={canGoNext}
          onPrevious={onPrevious}
          onNext={onNext}
          isLastQuestion={isLastQuestion}
        />
      </div>
    </div>
  );
};
