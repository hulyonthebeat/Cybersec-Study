import { GameState } from '@/types/game';

interface GameHeaderProps {
  gameState: GameState;
  showStats?: boolean;
}

export function GameHeader({ gameState, showStats = true }: GameHeaderProps) {
  return (
    <header className="border-b border-cyber-border bg-cyber-dark/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          {/* ASCII Art Title */}
          <div className="font-mono text-xs sm:text-sm lg:text-base leading-tight mb-4 lg:mb-0">
            <div className="text-red-team">██████╗ ███████╗██████╗</div>
            <div className="text-red-team">██╔══██╗██╔════╝██╔══██╗</div>
            <div className="text-red-team">██████╔╝█████╗  ██████╔╝</div>
            <div className="text-red-team">██╔══██╗██╔══╝  ██╔══██╗</div>
            <div className="text-red-team">██║  ██║███████╗██████╔╝</div>
            <div className="text-red-team">╚═╝  ╚═╝╚══════╝╚═════╝</div>
            <div className="text-blue-team mt-2">vs</div>
            <div className="text-blue-team">████████╗███████╗ █████╗ ███╗   ███╗</div>
            <div className="text-blue-team">╚══██╔══╝██╔════╝██╔══██╗████╗ ████║</div>
            <div className="text-blue-team">   ██║   █████╗  ███████║██╔████╔██║</div>
            <div className="text-blue-team">   ██║   ██╔══╝  ██╔══██║██║╚██╔╝██║</div>
            <div className="text-blue-team">   ██║   ███████╗██║  ██║██║ ╚═╝ ██║</div>
            <div className="text-blue-team">   ╚═╝   ╚══════╝╚═╝  ╚═╝╚═╝     ╚═╝</div>
            <div className="text-warning-orange text-center mt-2">Security+ (SY0-701) Practice</div>
          </div>
          
          {/* Game Stats Dashboard */}
          {showStats && gameState.isGameActive && (
            <div className="hidden lg:flex bg-cyber-surface/80 rounded-lg p-4 border border-cyber-border">
              <div className="grid grid-cols-4 gap-6 text-center">
                <div>
                  <div className="text-xs text-gray-400">SCORE</div>
                  <div className="text-xl font-bold text-blue-team">{gameState.score}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">STREAK</div>
                  <div className="text-xl font-bold text-success-green">{gameState.streak}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">BREACHES</div>
                  <div className="text-xl font-bold text-red-team">{gameState.breaches}/3</div>
                </div>
                <div>
                  <div className="text-xs text-gray-400">ROUND</div>
                  <div className="text-xl font-bold text-warning-orange">{gameState.round}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
