export type Level = 'easy' | 'normal' | 'hard';
export interface Difficulty { name: string; hearts: number; lives: number; time: number; speed: number; /** Use every checkpoint, or only the one at each district border. */ allCheckpoints: boolean; }
export const LEVELS: Record<Level, Difficulty> = {
  easy: { name: 'Easy', hearts: 5, lives: 5, time: 400, speed: 0.75, allCheckpoints: true },
  normal: { name: 'Normal', hearts: 3, lives: 3, time: 260, speed: 1, allCheckpoints: true },
  hard: { name: 'Hard', hearts: 1, lives: 3, time: 180, speed: 1.3, allCheckpoints: false },
};
