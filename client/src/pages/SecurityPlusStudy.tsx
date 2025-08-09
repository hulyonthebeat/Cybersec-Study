import { useState } from 'react';
import { SecurityPlusWelcome } from '../components/SecurityPlusWelcome';
import { SecurityPlusQuestionCard } from '../components/SecurityPlusQuestionCard';
import { SecurityPlusResults } from '../components/SecurityPlusResults';
import { useSecurityPlusStudy } from '../hooks/useSecurityPlusStudy';
import { StudyModeConfig, ExamResult } from '../types/securityPlus';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ArrowLeft, Clock, Target } from 'lucide-react';

type StudyScreen = 'welcome' | 'study' | 'results';

export default function SecurityPlusStudy() {
  const [currentScreen, setCurrentScreen] = useState<StudyScreen>('welcome');
  const [examResult, setExamResult] = useState<ExamResult | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const {
    studySession,
    currentQuestion,
    startStudySession,
    submitAnswer,
    nextQuestion,
    endSession,
    isGeneratingQuestions,
    getSessionStats,
    resetProgress
  } = useSecurityPlusStudy();

  const [isStartingSession, setIsStartingSession] = useState(false);

  const handleStartContinuousSession = async () => {
    setIsStartingSession(true);
    try {
      // Create a continuous session config - start with reasonable number, endless until user ends
      const config: StudyModeConfig = {
        mode: 'practice',
        domains: ['general-security-concepts', 'threats-vulnerabilities-mitigations', 'security-architecture', 'security-operations', 'security-program-management'],
        questionCount: 999, // Large number for continuous session
        timeLimit: undefined,
        showExplanations: true,
        randomizeQuestions: true
      };
      await startStudySession(config);
      setCurrentScreen('study');
      setShowExplanation(false);
    } catch (error) {
      console.error('Failed to start study session:', error);
      // Could add error handling UI here
    } finally {
      setIsStartingSession(false);
    }
  };

  const handleAnswer = (answer: 'A' | 'B' | 'C' | 'D') => {
    const result = submitAnswer(answer);
    setShowExplanation(true);
    // No auto-advance - user must click "Next Question" button
  };

  const handleNextQuestion = () => {
    if (!studySession) return;

    setShowExplanation(false);
    
    if (studySession.currentQuestion + 1 >= studySession.questionCount) {
      // Session complete
      const result = endSession();
      if (result) {
        setExamResult(result);
        setCurrentScreen('results');
      }
    } else {
      nextQuestion();
    }
  };

  const handleBackToWelcome = () => {
    setCurrentScreen('welcome');
    setExamResult(null);
    setShowExplanation(false);
  };

  const handleRestart = () => {
    setCurrentScreen('welcome');
    setExamResult(null);
    setShowExplanation(false);
  };

  const handleReview = () => {
    // TODO: Implement review functionality
    handleRestart();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900/20 to-purple-900/20">
      {/* Header */}
      <header className="border-b border-gray-700 bg-gray-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {currentScreen !== 'welcome' && (
                <Button
                  onClick={handleBackToWelcome}
                  variant="ghost"
                  size="sm"
                  className="text-gray-400 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back
                </Button>
              )}
              
              <div>
                <h1 className="text-xl font-bold text-white">Security+ SY0-701</h1>
                <p className="text-sm text-gray-400">Exam Preparation</p>
              </div>
            </div>

            {studySession && currentScreen === 'study' && (
              <div className="flex items-center gap-6">
                {/* Progress Bar */}
                <div className="hidden md:flex items-center gap-3 min-w-[200px]">
                  <span className="text-sm text-gray-400 whitespace-nowrap">
                    {studySession.currentQuestion + 1} of {studySession.questionCount}
                  </span>
                  <Progress 
                    value={((studySession.currentQuestion + 1) / studySession.questionCount) * 100}
                    className="flex-1"
                  />
                </div>

                {/* Score Display */}
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Target className="w-4 h-4 text-green-400" />
                    <span className="text-white">{studySession.correctAnswers}</span>
                    <span className="text-gray-400">correct</span>
                  </div>
                  
                  {studySession.timeLimit && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-blue-400" />
                      <span className="text-white">90:00</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Mobile Progress */}
          {studySession && currentScreen === 'study' && (
            <div className="md:hidden mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-gray-400">
                  Question {studySession.currentQuestion + 1} of {studySession.questionCount}
                </span>
                <span className="text-white">
                  {studySession.correctAnswers} correct
                </span>
              </div>
              <Progress 
                value={((studySession.currentQuestion + 1) / studySession.questionCount) * 100}
                className="h-2"
              />
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {currentScreen === 'welcome' && (
          <SecurityPlusWelcome 
            onStartContinuousSession={handleStartContinuousSession} 
            isStartingSession={isStartingSession}
            sessionStats={getSessionStats()}
            onResetProgress={resetProgress}
          />
        )}

        {currentScreen === 'study' && studySession && currentQuestion && (
          <div className="space-y-6">
            <SecurityPlusQuestionCard
              key={`question-${studySession.currentQuestion}-${currentQuestion?.id}`}
              question={currentQuestion}
              questionNumber={studySession.currentQuestion + 1}
              totalQuestions={studySession.questionCount}
              onAnswer={handleAnswer}
              showExplanation={showExplanation}
              timeLimit={studySession.timeLimit}
              isExamMode={!studySession.showExplanations}
            />

            {showExplanation && (
              <div className="text-center">
                <Button
                  onClick={handleNextQuestion}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2"
                >
                  {studySession.currentQuestion + 1 >= studySession.questionCount ? 'Finish Study Session' : 'Next Question'}
                </Button>
              </div>
            )}
          </div>
        )}

        {currentScreen === 'results' && examResult && (
          <SecurityPlusResults
            result={examResult}
            onRestart={handleRestart}
            onReview={handleReview}
          />
        )}
      </main>
      
      {/* Footer */}
      <footer className="border-t border-gray-700 bg-gray-900/50 mt-12">
        <div className="container mx-auto px-4 py-4">
          <div className="text-center">
            <p className="text-xs text-gray-500">
              Questions powered by OpenAI
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}