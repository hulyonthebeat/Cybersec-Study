import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface LevelSelectionProps {
  onLevelSelect: (level: number) => void;
  onStartGame: () => void;
}

interface LevelData {
  level: number;
  title: string;
  description: string;
  subtitle: string;
  colorClass: string;
  bgColorClass: string;
}

const levels: LevelData[] = [
  {
    level: 1,
    title: "Basic",
    description: "Foundational security concepts and common threats",
    subtitle: "Security+ Essentials",
    colorClass: "text-success-green",
    bgColorClass: "bg-success-green/20"
  },
  {
    level: 2,
    title: "Intermediate", 
    description: "Advanced threats and incident response scenarios",
    subtitle: "SOC Analyst Ready",
    colorClass: "text-warning-orange",
    bgColorClass: "bg-warning-orange/20"
  },
  {
    level: 3,
    title: "Advanced",
    description: "Expert-level cryptography and enterprise security", 
    subtitle: "Security Architect",
    colorClass: "text-red-team",
    bgColorClass: "bg-red-team/20"
  }
];

export function LevelSelection({ onLevelSelect, onStartGame }: LevelSelectionProps) {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);

  const handleLevelSelect = (level: number) => {
    setSelectedLevel(level);
    onLevelSelect(level);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-cyber-surface border border-cyber-border rounded-xl p-8 mb-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-blue-team mb-4">Welcome, Blue Team Defender</h1>
          <p className="text-gray-400">Test your Security+ knowledge against simulated Red Team attacks</p>
        </div>
        
        <div className="bg-cyber-black/50 rounded-lg p-6 mb-8 border-l-4 border-blue-team">
          <h2 className="text-xl font-semibold mb-4 text-blue-team">🛡️ Mission Rules</h2>
          <ul className="space-y-2 text-gray-300">
            <li>• <span className="text-red-team">Red Team</span> launches one attack per round</li>
            <li>• Pick the BEST countermeasure (A/B/C/D)</li>
            <li>• <span className="text-success-green">+1 point</span> for each blocked attack</li>
            <li>• <span className="text-red-team">-1 point</span> for each successful breach</li>
            <li>• <span className="text-success-green">3 consecutive blocks</span> = Red Team retreats (WIN)</li>
            <li>• <span className="text-red-team">3 total breaches</span> = System compromised (LOSE)</li>
          </ul>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-center mb-8 text-blue-team">Choose Your Challenge Level</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {levels.map((level) => (
          <div
            key={level.level}
            className={`bg-cyber-surface border border-cyber-border rounded-xl p-6 cursor-pointer hover:border-blue-team hover:shadow-lg hover:shadow-blue-team/20 transition-all duration-300 ${
              selectedLevel === level.level ? 'border-blue-team shadow-lg shadow-blue-team/20' : ''
            }`}
            onClick={() => handleLevelSelect(level.level)}
          >
            <div className="text-center">
              <div className={`w-16 h-16 ${level.bgColorClass} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <span className={`text-2xl font-bold ${level.colorClass}`}>{level.level}</span>
              </div>
              <h3 className={`text-xl font-semibold mb-2 ${level.colorClass}`}>{level.title}</h3>
              <p className="text-gray-400 text-sm mb-4">{level.description}</p>
              <div className="text-xs text-gray-500">{level.subtitle}</div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-8">
        <Button
          onClick={onStartGame}
          disabled={selectedLevel === null}
          className="bg-blue-team hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Initialize Defense Systems
        </Button>
      </div>
    </div>
  );
}
