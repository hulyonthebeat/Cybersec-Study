import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { SecurityDomain, StudyModeConfig } from '../types/securityPlus';
import { securityDomains } from '../data/securityPlusQuestions';
import { BookOpen, Target, Clock, Trophy } from 'lucide-react';

interface SecurityPlusWelcomeProps {
  onStartStudy: (config: StudyModeConfig) => void;
}

export function SecurityPlusWelcome({ onStartStudy }: SecurityPlusWelcomeProps) {
  const [selectedDomains, setSelectedDomains] = useState<SecurityDomain[]>([]);
  const [studyMode, setStudyMode] = useState<'practice' | 'exam'>('practice');
  const [questionCount, setQuestionCount] = useState(20);
  const [showExamConfirmation, setShowExamConfirmation] = useState(false);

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
    // For practice/review modes, require domain selection
    if (selectedDomains.length === 0) return;

    const config: StudyModeConfig = {
      mode: studyMode,
      domains: selectedDomains,
      questionCount,
      timeLimit: undefined,
      showExplanations: true, // Always show explanations for practice/review
      randomizeQuestions: true
    };

    onStartStudy(config);
  };

  const handleExamSimulation = () => {
    setStudyMode('exam');
    setShowExamConfirmation(true);
  };

  const startExamSimulation = () => {
    const allDomains = Object.keys(securityDomains) as SecurityDomain[];
    const config: StudyModeConfig = {
      mode: 'exam',
      domains: allDomains,
      questionCount: 90,
      timeLimit: 90 * 60 * 1000,
      showExplanations: false,
      randomizeQuestions: true
    };
    onStartStudy(config);
  };

  const cancelExamSimulation = () => {
    setStudyMode('practice');
    setShowExamConfirmation(false);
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
          <div className="grid grid-cols-2 gap-4">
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
              onClick={handleExamSimulation}
              className={`p-4 rounded-lg border-2 transition-all ${
                studyMode === 'exam' 
                  ? 'border-red-500 bg-red-500/20' 
                  : 'border-gray-600 hover:border-gray-500'
              }`}
            >
              <Clock className="w-8 h-8 mx-auto mb-2 text-red-400" />
              <h3 className="font-semibold text-white">Exam Simulation</h3>
              <p className="text-sm text-gray-400">90 questions • 90 minutes • All domains</p>
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Domain Selection - Only shown for practice mode */}
      {studyMode === 'practice' && (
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
      )}

      {/* Study Options - Only shown for practice mode */}
      {studyMode === 'practice' && (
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
            </div>
          </CardContent>
        </Card>
      )}

      {/* Start Button - Only shown for practice mode */}
      {studyMode === 'practice' && (
      <div className="text-center">
        <Button
          onClick={handleStartStudy}
          disabled={selectedDomains.length === 0}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Start Practice Session
        </Button>
        
        {selectedDomains.length === 0 && (
          <p className="text-red-400 text-sm mt-2">Please select at least one domain to continue</p>
        )}
      </div>
      )}

      {/* Exam Confirmation Modal */}
      {showExamConfirmation && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-gray-800 rounded-xl p-6 max-w-md mx-4 border border-gray-700">
            <div className="text-center">
              <Clock className="w-12 h-12 text-red-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Ready for Exam Simulation?</h3>
              <p className="text-gray-300 mb-6">
                You're about to start a full Security+ practice exam with 90 questions and a 90-minute time limit. 
                No explanations will be shown during the exam.
              </p>
              <div className="flex gap-3 justify-center">
                <Button
                  onClick={cancelExamSimulation}
                  variant="outline"
                  className="border-gray-600 text-gray-300 hover:bg-gray-700"
                >
                  Cancel
                </Button>
                <Button
                  onClick={startExamSimulation}
                  className="bg-red-600 hover:bg-red-700 text-white"
                >
                  Start Exam
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}