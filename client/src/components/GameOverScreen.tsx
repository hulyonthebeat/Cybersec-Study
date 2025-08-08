import { GameState, GameResult } from '@/types/game';
import { Button } from '@/components/ui/button';

interface GameOverScreenProps {
  gameState: GameState;
  gameResult: GameResult;
  onPlayAgain: () => void;
  onChangeLevel: () => void;
}

export function GameOverScreen({ gameState, gameResult, onPlayAgain, onChangeLevel }: GameOverScreenProps) {
  return (
    <div className="max-w-4xl mx-auto text-center">
      <div className="bg-cyber-surface border rounded-xl p-8">
        <div className={`w-24 h-24 mx-auto mb-6 rounded-full flex items-center justify-center ${
          gameResult.isWin ? 'bg-success-green/20' : 'bg-red-team/20'
        }`}>
          <span className="text-6xl">{gameResult.isWin ? '🔥' : '💀'}</span>
        </div>
        
        <h2 className={`text-3xl font-bold mb-4 ${
          gameResult.isWin ? 'text-success-green' : 'text-red-team'
        }`}>
          {gameResult.title}
        </h2>
        <p className="text-xl text-gray-400 mb-8">{gameResult.message}</p>
        
        <div className="bg-cyber-black/50 rounded-lg p-6 mb-8 inline-block">
          <div className="grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-team">{gameState.score}</div>
              <div className="text-sm text-gray-400">Final Score</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-success-green">{gameState.maxStreak}</div>
              <div className="text-sm text-gray-400">Max Streak</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-warning-orange">{gameState.totalRounds}</div>
              <div className="text-sm text-gray-400">Rounds Played</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={onPlayAgain}
            className="bg-blue-team hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300"
          >
            Deploy Again
          </Button>
          <Button
            onClick={onChangeLevel}
            variant="outline"
            className="bg-cyber-surface hover:bg-cyber-border text-gray-400 hover:text-white px-8 py-3 rounded-lg border border-cyber-border transition-all duration-300"
          >
            Change Level
          </Button>
        </div>
      </div>
    </div>
  );
}
