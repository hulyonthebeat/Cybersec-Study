import { Question } from '@/types/game';
import { Button } from '@/components/ui/button';

interface FeedbackCardProps {
  question: Question;
  isCorrect: boolean;
  score: number;
  streak: number;
  breaches: number;
  onNextRound: () => void;
  show: boolean;
}

export function FeedbackCard({ 
  question, 
  isCorrect, 
  score, 
  streak, 
  breaches, 
  onNextRound, 
  show 
}: FeedbackCardProps) {
  if (!show) return null;

  return (
    <div className="bg-cyber-surface border rounded-xl p-6 mb-8">
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
          isCorrect ? 'bg-success-green/20' : 'bg-red-team/20'
        }`}>
          <span className="text-2xl">{isCorrect ? '✅' : '❌'}</span>
        </div>
        <div>
          <h3 className={`text-xl font-semibold ${
            isCorrect ? 'text-success-green' : 'text-red-team'
          }`}>
            {isCorrect ? 'Attack Blocked!' : 'System Breach!'}
          </h3>
          <p className="text-gray-400">
            {isCorrect ? '+1 point added to your score' : '-1 point deducted from your score'}
          </p>
        </div>
      </div>
      
      <div className="bg-cyber-black/50 rounded-lg p-4 mb-4 border-l-4 border-blue-team">
        <h4 className="text-sm font-semibold text-blue-team mb-2">TACTICAL ANALYSIS</h4>
        <p className="text-gray-300">
          {question.explanation}
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-between items-center">
        <div className="text-sm text-gray-500">
          <span>Score: {score}</span> | 
          <span> Streak: {streak}</span> | 
          <span> Breaches: {breaches}/3</span>
        </div>
        <Button
          onClick={onNextRound}
          className="bg-blue-team hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition-all duration-300"
        >
          Next Attack →
        </Button>
      </div>
    </div>
  );
}
