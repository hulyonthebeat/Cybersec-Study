export type GameScreen = 'welcome' | 'level' | 'game' | 'gameOver';

export interface Question {
  level: number;
  prompt: string;
  options: string[];
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface GameState {
  currentLevel: number;
  score: number;
  streak: number;
  breaches: number;
  round: number;
  maxStreak: number;
  totalRounds: number;
  currentQuestion: Question | null;
  questionsPool: Question[];
  isGameActive: boolean;
}

export type GameResult = {
  isWin: boolean;
  title: string;
  message: string;
};
