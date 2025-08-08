import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SecurityDomain, DifficultyLevel, StudyModeConfig } from '../types/securityPlus';
import { securityDomains, difficultyLevels } from '../data/securityPlusQuestions';
import { BookOpen, Target, Clock, Trophy } from 'lucide-react';

interface SecurityPlusWelcomeProps {
  onStartStudy: (config: StudyModeConfig) => void;
}

export function SecurityPlusWelcome({ onStartStudy }: SecurityPlusWelcomeProps) {
  const [selectedDomains, setSelectedDomains] = useState<SecurityDomain[]>([]);
  const [difficulty, setDifficulty] = useState<DifficultyLevel>('basic');
  const [studyMode, setStudyMode] = useState<'practice' | 'exam' | 'review'>('practice');
  const [questionCount, setQuestionCount] = useState(20);

  const handleDomainToggle = (domain: SecurityDomain) => {
    setSelectedDomains(prev => 
      prev.includes(domain) 
        ? prev.filter(d => d !== domain)
        : [...prev, domain]
    );
  };

  const handleSelectAllDomains = () => {
    const allDomains = Object.keys(securityDomains) as SecurityDomain[];
    setSelectedDomains(allDomains);
  };

  const handleStartStudy = () => {
    if (selectedDomains.length === 0) return;

    const config: StudyModeConfig = {
      mode: studyMode,
      domains: selectedDomains,
      difficulty,
      questionCount,
      timeLimit: studyMode === 'exam' ? 90 * 60 * 1000 : undefined, // 90 minutes for exam mode
      showExplanations: studyMode !== 'exam',
      randomizeQuestions: true
    };

    onStartStudy(config);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center gap-4 mb-6">
          <div className="bg-blue-600/20 p-4 rounded-xl">
            <BookOpen className="w-12 h-12 text-blue-400" />
          </div>
          <div>
            <h1 className="text-4xl font-bold text-white">Security+ SY0-701</h1>
            <p className="text-xl text-gray-400">Comprehensive Exam Preparation</p>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-blue-900/50 to-purple-900/50 rounded-xl p-6 border border-blue-800/30">
          <p className="text-gray-300 text-lg leading-relaxed">
            Master all five Security+ domains with scenario-based questions aligned to CompTIA's official SY0-701 exam objectives. 
            Practice with real-world cybersecurity scenarios and build the knowledge needed to pass your certification.
          </p>
        </div>
      </div>

      {/* Study Mode Selection */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Target className="w-5 h-5" />
            Study Mode
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <button
              onClick={() => setStudyMode('practice')}
              className={`p-4 rounded-lg border-2 transition-all ${
                studyMode === 'practice' 
                  ? 'border-blue-500 bg-blue-500/20' 
                  : 'border-gray-600 hover:border-gray-500'
              }`}
            >
              <BookOpen className="w-8 h-8 mx-auto mb-2 text-blue-400" />
              <h3 className="font-semibold text-white">Practice</h3>
              <p className="text-sm text-gray-400">Study with explanations</p>
            </button>
            
            <button
              onClick={() => setStudyMode('exam')}
              className={`p-4 rounded-lg border-2 transition-all ${
                studyMode === 'exam' 
                  ? 'border-red-500 bg-red-500/20' 
                  : 'border-gray-600 hover:border-gray-500'
              }`}
            >
              <Clock className="w-8 h-8 mx-auto mb-2 text-red-400" />
              <h3 className="font-semibold text-white">Exam Simulation</h3>
              <p className="text-sm text-gray-400">Timed without explanations</p>
            </button>
            
            <button
              onClick={() => setStudyMode('review')}
              className={`p-4 rounded-lg border-2 transition-all ${
                studyMode === 'review' 
                  ? 'border-green-500 bg-green-500/20' 
                  : 'border-gray-600 hover:border-gray-500'
              }`}
            >
              <Trophy className="w-8 h-8 mx-auto mb-2 text-green-400" />
              <h3 className="font-semibold text-white">Review</h3>
              <p className="text-sm text-gray-400">Focus on weak areas</p>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Domain Selection */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-white">Security+ Domains</CardTitle>
            <Button 
              onClick={handleSelectAllDomains}
              variant="outline" 
              size="sm"
              className="border-blue-600 text-blue-400 hover:bg-blue-600/20"
            >
              Select All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            {Object.entries(securityDomains).map(([key, domain]) => (
              <div
                key={key}
                onClick={() => handleDomainToggle(key as SecurityDomain)}
                className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  selectedDomains.includes(key as SecurityDomain)
                    ? 'border-blue-500 bg-blue-500/20'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold text-white">{domain.name}</h3>
                  <Badge variant="secondary" className="bg-gray-700 text-gray-300">
                    {domain.percentage}%
                  </Badge>
                </div>
                <p className="text-gray-400 text-sm mb-2">{domain.description}</p>
                <div className="flex flex-wrap gap-1">
                  {domain.subdomains.map(subdomain => (
                    <Badge key={subdomain} variant="outline" className="border-gray-600 text-gray-400 text-xs">
                      {subdomain}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Difficulty and Options */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Difficulty Level</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {Object.entries(difficultyLevels).map(([key, level]) => (
                <button
                  key={key}
                  onClick={() => setDifficulty(key as DifficultyLevel)}
                  className={`w-full p-3 rounded-lg border-2 text-left transition-all ${
                    difficulty === key
                      ? 'border-blue-500 bg-blue-500/20'
                      : 'border-gray-600 hover:border-gray-500'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-white">{level.name}</span>
                    <span className={level.color}>●</span>
                  </div>
                  <p className="text-sm text-gray-400">{level.description}</p>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white">Study Options</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Number of Questions
                </label>
                <select
                  value={questionCount}
                  onChange={(e) => setQuestionCount(Number(e.target.value))}
                  className="w-full p-3 rounded-lg bg-gray-800 border border-gray-600 text-white focus:border-blue-500 focus:outline-none"
                >
                  <option value={10}>10 Questions</option>
                  <option value={20}>20 Questions</option>
                  <option value={30}>30 Questions</option>
                  <option value={50}>50 Questions</option>
                  <option value={90}>90 Questions (Full Exam)</option>
                </select>
              </div>
              
              {studyMode === 'exam' && (
                <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-3">
                  <p className="text-yellow-400 text-sm">
                    <Clock className="w-4 h-4 inline mr-1" />
                    Exam mode includes 90-minute time limit and no explanations during questions
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Start Button */}
      <div className="text-center">
        <Button
          onClick={handleStartStudy}
          disabled={selectedDomains.length === 0}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Start {studyMode === 'exam' ? 'Exam Simulation' : studyMode === 'review' ? 'Review Session' : 'Practice Session'}
        </Button>
        
        {selectedDomains.length === 0 && (
          <p className="text-red-400 text-sm mt-2">Please select at least one domain to continue</p>
        )}
      </div>
    </div>
  );
}