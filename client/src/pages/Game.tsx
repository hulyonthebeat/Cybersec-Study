import { useState } from 'react';
import { GameScreen as GameScreenType, GameResult } from '@/types/game';
import { useGameState } from '@/hooks/useGameState';
import { GameHeader } from '@/components/GameHeader';
import { LevelSelection } from '@/components/LevelSelection';
import { GameScreen } from '@/components/GameScreen';
import { GameOverScreen } from '@/components/GameOverScreen';

export default function Game() {
  const [currentScreen, setCurrentScreen] = useState<GameScreenType>('level');
  const [gameResult, setGameResult] = useState<GameResult | null>(null);

  const {
    gameState,
    selectLevel,
    startGame,
    resetGameState,
    selectAnswer,
    nextRound,
    quitGame
  } = useGameState();

  const handleLevelSelect = (level: number) => {
    selectLevel(level);
  };

  const handleStartGame = () => {
    startGame();
    setCurrentScreen('game');
  };

  const handleGameEnd = (result: GameResult) => {
    setGameResult(result);
    setCurrentScreen('gameOver');
  };

  const handlePlayAgain = () => {
    resetGameState();
    startGame();
    setCurrentScreen('game');
  };

  const handleChangeLevel = () => {
    resetGameState();
    setCurrentScreen('level');
  };

  const handleQuitGame = () => {
    quitGame();
    setCurrentScreen('level');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyber-black to-cyber-dark">
      <GameHeader gameState={gameState} showStats={currentScreen === 'game'} />
      
      <main className="container mx-auto px-4 py-8">
        {currentScreen === 'level' && (
          <LevelSelection
            onLevelSelect={handleLevelSelect}
            onStartGame={handleStartGame}
          />
        )}

        {currentScreen === 'game' && (
          <GameScreen
            gameState={gameState}
            onSelectAnswer={selectAnswer}
            onNextRound={nextRound}
            onQuitGame={handleQuitGame}
            onGameEnd={handleGameEnd}
          />
        )}

        {currentScreen === 'gameOver' && gameResult && (
          <GameOverScreen
            gameState={gameState}
            gameResult={gameResult}
            onPlayAgain={handlePlayAgain}
            onChangeLevel={handleChangeLevel}
          />
        )}
      </main>
    </div>
  );
}
