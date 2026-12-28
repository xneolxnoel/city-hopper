export type Level = 'easy' | 'normal' | 'hard';
export interface Difficulty { name: string; hearts: number; lives: number; time: number; speed: number; /** Use every checkpoint, or only the one at each district border. */ allCheckpoints: boolean; }
export const LEVELS: Record<Level, Difficulty> = {
  easy: { name: 'Easy', hearts: 5, lives: 10, time: 500, speed: 0.75, allCheckpoints: true },
  normal: { name: 'Normal', hearts: 3, lives: 3, time: 330, speed: 1, allCheckpoints: true },
  hard: { name: 'Hard', hearts: 1, lives: 3, time: 230, speed: 1.3, allCheckpoints: false },
};
