import { Question } from '@/types/game';

interface AttackCardProps {
  question: Question;
  round: number;
  onSelectAnswer: (option: 'A' | 'B' | 'C' | 'D') => void;
  disabled: boolean;
}

export function AttackCard({ question, round, onSelectAnswer, disabled }: AttackCardProps) {
  const letters: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];

  return (
    <div className="bg-cyber-surface border-2 border-red-team rounded-xl p-6 mb-8">
      <div className="flex items-start gap-4 mb-6">
        <div className="w-12 h-12 bg-red-team/20 rounded-lg flex items-center justify-center flex-shrink-0">
          <span className="text-xl">⚔️</span>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-red-team font-semibold">RED TEAM ATTACK</span>
            <span className="text-xs bg-red-team/20 text-red-team px-2 py-1 rounded">Round {round}</span>
          </div>
          <p className="text-gray-100 text-lg leading-relaxed">
            {question.prompt}
          </p>
        </div>
      </div>
      
      {/* Defense Options */}
      <div className="space-y-3">
        <h3 className="text-blue-team font-semibold mb-4">🛡️ Choose Your Defense:</h3>
        
        {question.options.map((option, index) => (
          <button
            key={letters[index]}
            className="w-full text-left p-4 bg-cyber-black/30 border border-cyber-border rounded-lg hover:border-blue-team hover:bg-blue-team/10 transition-all duration-300 disabled:opacity-50"
            onClick={() => onSelectAnswer(letters[index])}
            disabled={disabled}
          >
            <div className="flex items-start gap-3">
              <span className="w-8 h-8 bg-blue-team/20 text-blue-team rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                {letters[index]}
              </span>
              <span className="text-gray-200">{option}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
