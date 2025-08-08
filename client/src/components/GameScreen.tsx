import { useState } from 'react';
import { GameState, Question, GameResult } from '@/types/game';
import { AttackCard } from './AttackCard';
import { FeedbackCard } from './FeedbackCard';
import { Button } from '@/components/ui/button';

interface GameScreenProps {
  gameState: GameState;
  onSelectAnswer: (option: 'A' | 'B' | 'C' | 'D') => { isCorrect: boolean; gameResult?: GameResult };
  onNextRound: () => void;
  onQuitGame: () => void;
  onGameEnd: (result: GameResult) => void;
}

export function GameScreen({ 
  gameState, 
  onSelectAnswer, 
  onNextRound, 
  onQuitGame, 
  onGameEnd 
}: GameScreenProps) {
  const [showFeedback, setShowFeedback] = useState(false);
  const [lastResult, setLastResult] = useState<{ isCorrect: boolean; gameResult?: GameResult } | null>(null);
  const [buttonsDisabled, setButtonsDisabled] = useState(false);

  const handleSelectAnswer = (option: 'A' | 'B' | 'C' | 'D') => {
    const result = onSelectAnswer(option);
    setLastResult(result);
    setButtonsDisabled(true);
    setShowFeedback(true);

    // Check for game end after a delay
    if (result.gameResult) {
      setTimeout(() => {
        onGameEnd(result.gameResult!);
      }, 2000);
    }
  };

  const handleNextRound = () => {
    setShowFeedback(false);
    setLastResult(null);
    setButtonsDisabled(false);
    onNextRound();
  };

  const handleQuitGame = () => {
    if (confirm('Are you sure you want to abort the mission?')) {
      onQuitGame();
    }
  };

  if (!gameState.currentQuestion) return null;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Mobile Stats */}
      <div className="lg:hidden mb-6">
        <div className="bg-cyber-surface/80 rounded-lg p-4 border border-cyber-border">
          <div className="grid grid-cols-4 gap-4 text-center text-sm">
            <div>
              <div className="text-xs text-gray-400">SCORE</div>
              <div className="text-lg font-bold text-blue-team">{gameState.score}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">STREAK</div>
              <div className="text-lg font-bold text-success-green">{gameState.streak}</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">BREACHES</div>
              <div className="text-lg font-bold text-red-team">{gameState.breaches}/3</div>
            </div>
            <div>
              <div className="text-xs text-gray-400">ROUND</div>
              <div className="text-lg font-bold text-warning-orange">{gameState.round}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Attack Card */}
      <AttackCard
        question={gameState.currentQuestion}
        round={gameState.round}
        onSelectAnswer={handleSelectAnswer}
        disabled={buttonsDisabled}
      />

      {/* Feedback Card */}
      {lastResult && (
        <FeedbackCard
          question={gameState.currentQuestion}
          isCorrect={lastResult.isCorrect}
          score={gameState.score}
          streak={gameState.streak}
          breaches={gameState.breaches}
          onNextRound={handleNextRound}
          show={showFeedback}
        />
      )}

      {/* Game Controls */}
      <div className="flex justify-center gap-4">
        <Button
          onClick={handleQuitGame}
          variant="outline"
          className="bg-cyber-surface hover:bg-cyber-border text-gray-400 hover:text-white px-4 py-2 rounded-lg border border-cyber-border transition-all duration-300"
        >
          Abort Mission
        </Button>
      </div>
    </div>
  );
}
