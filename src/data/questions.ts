export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctAnswerId: string;
}

export const questions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What sound does a cat make?',
    options: [
      { id: 'q1_a', label: 'Bhau-Bhau' },
      { id: 'q1_b', label: 'Meow-Meow' },
      { id: 'q1_c', label: 'Oink-Oink' },
    ],
    correctAnswerId: 'q1_b',
  },
  {
    id: 'q2',
    question: 'What would you probably find in your fridge?',
    options: [
      { id: 'q2_a', label: 'Shoes' },
      { id: 'q2_b', label: 'Ice Cream' },
      { id: 'q2_c', label: 'Books' },
    ],
    correctAnswerId: 'q2_b',
  },
  {
    id: 'q3',
    question: 'What color are bananas?',
    options: [
      { id: 'q3_a', label: 'Blue' },
      { id: 'q3_b', label: 'Yellow' },
      { id: 'q3_c', label: 'Red' },
    ],
    correctAnswerId: 'q3_b',
  },
  {
    id: 'q4',
    question: 'How many stars are in the sky?',
    options: [
      { id: 'q4_a', label: 'Two' },
      { id: 'q4_b', label: 'Infinite' },
      { id: 'q4_c', label: 'One Hundred' },
    ],
    correctAnswerId: 'q4_b',
  },
];

export const TOTAL_QUESTIONS = questions.length;

