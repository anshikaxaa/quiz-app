// Utility functions

export const formatScore = (score: number): string => {
  return `${score}%`;
};

export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

