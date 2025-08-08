import { useState, useCallback } from 'react';
import { GameState, Question, GameResult } from '@/types/game';
import { questionBank } from '@/data/questions';

const initialGameState: GameState = {
  currentLevel: 1,
  score: 0,
  streak: 0,
  breaches: 0,
  round: 1,
  maxStreak: 0,
  totalRounds: 0,
  currentQuestion: null,
  questionsPool: [],
  isGameActive: false
};

export function useGameState() {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  const shuffleArray = useCallback((array: Question[]) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, []);

  const resetGameState = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      score: 0,
      streak: 0,
      breaches: 0,
      round: 1,
      maxStreak: 0,
      totalRounds: 0,
      currentQuestion: null,
      isGameActive: false
    }));
  }, []);

  const selectLevel = useCallback((level: number) => {
    setGameState(prev => ({
      ...prev,
      currentLevel: level
    }));
  }, []);

  const startGame = useCallback(() => {
    const levelQuestions = questionBank.filter(q => q.level <= gameState.currentLevel);
    const shuffledQuestions = shuffleArray(levelQuestions);
    
    setGameState(prev => ({
      ...prev,
      score: 0,
      streak: 0,
      breaches: 0,
      round: 1,
      maxStreak: 0,
      totalRounds: 0,
      questionsPool: shuffledQuestions,
      isGameActive: true,
      currentQuestion: shuffledQuestions[0]
    }));
  }, [gameState.currentLevel, shuffleArray]);

  const loadNextQuestion = useCallback(() => {
    setGameState(prev => {
      let pool = [...prev.questionsPool];
      
      // Refill pool if empty
      if (pool.length <= 1) {
        const levelQuestions = questionBank.filter(q => q.level <= prev.currentLevel);
        pool = shuffleArray(levelQuestions);
      } else {
        pool = pool.slice(1); // Remove current question
      }

      return {
        ...prev,
        questionsPool: pool,
        currentQuestion: pool[0] || null
      };
    });
  }, [shuffleArray]);

  const selectAnswer = useCallback((selectedOption: 'A' | 'B' | 'C' | 'D'): { isCorrect: boolean; gameResult?: GameResult } => {
    if (!gameState.currentQuestion) return { isCorrect: false };

    const isCorrect = selectedOption === gameState.currentQuestion.answer;
    let gameResult: GameResult | undefined;

    setGameState(prev => {
      const newScore = isCorrect ? prev.score + 1 : prev.score - 1;
      const newStreak = isCorrect ? prev.streak + 1 : 0;
      const newBreaches = isCorrect ? prev.breaches : prev.breaches + 1;
      const newMaxStreak = Math.max(prev.maxStreak, newStreak);

      // Check win/lose conditions
      if (newStreak >= 3) {
        gameResult = {
          isWin: true,
          title: "Blue Team Victory!",
          message: "Red Team retreats after 3 consecutive defensive successes"
        };
      } else if (newBreaches >= 3) {
        gameResult = {
          isWin: false,
          title: "System Compromised!",
          message: "Red Team achieved 3 successful breaches"
        };
      }

      return {
        ...prev,
        score: newScore,
        streak: newStreak,
        breaches: newBreaches,
        maxStreak: newMaxStreak,
        isGameActive: !gameResult
      };
    });

    return { isCorrect, gameResult };
  }, [gameState.currentQuestion]);

  const nextRound = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      round: prev.round + 1,
      totalRounds: prev.totalRounds + 1
    }));
    loadNextQuestion();
  }, [loadNextQuestion]);

  const quitGame = useCallback(() => {
    setGameState(prev => ({
      ...prev,
      isGameActive: false
    }));
  }, []);

  return {
    gameState,
    selectLevel,
    startGame,
    resetGameState,
    selectAnswer,
    nextRound,
    loadNextQuestion,
    quitGame
  };
}
