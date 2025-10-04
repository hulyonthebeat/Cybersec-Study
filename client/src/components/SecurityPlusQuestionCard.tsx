import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Question } from '../types/securityPlus';
import { Clock, AlertCircle, CheckCircle, XCircle, BookOpen } from 'lucide-react';

interface SecurityPlusQuestionCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answer: 'A' | 'B' | 'C' | 'D') => void;
  showExplanation?: boolean;
  timeLimit?: number;
  isExamMode?: boolean;
}

export function SecurityPlusQuestionCard({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  showExplanation = true,
  timeLimit,
  isExamMode = false
}: SecurityPlusQuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<'A' | 'B' | 'C' | 'D' | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit);
  const [startTime] = useState(Date.now());

  // Reset state when question changes (but NOT the timer)
  useEffect(() => {
    setSelectedAnswer(null);
    setHasSubmitted(false);
  }, [question.id]);

  useEffect(() => {
    if (!timeLimit) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev && prev > 1000) {
          return prev - 1000;
        } else {
          // Time's up
          if (!hasSubmitted && selectedAnswer) {
            handleSubmit();
          }
          return 0;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLimit, hasSubmitted, selectedAnswer]);

  const handleAnswerSelect = (answer: 'A' | 'B' | 'C' | 'D') => {
    if (hasSubmitted) return;
    setSelectedAnswer(answer);
  };

  const handleSubmit = () => {
    if (!selectedAnswer || hasSubmitted) return;
    setHasSubmitted(true);
    onAnswer(selectedAnswer);
  };

  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getAnswerStyle = (option: 'A' | 'B' | 'C' | 'D') => {
    if (!hasSubmitted) {
      return selectedAnswer === option
        ? 'border-blue-500 bg-blue-500/20'
        : 'border-gray-600 hover:border-gray-500';
    }

    // After submission, show correct/incorrect ONLY if not in exam mode
    if (!isExamMode) {
      if (option === question.answer) {
        return 'border-green-500 bg-green-500/20';
      } else if (selectedAnswer === option && option !== question.answer) {
        return 'border-red-500 bg-red-500/20';
      }
    }
    
    // In exam mode or for non-selected answers, use neutral styling
    return 'border-gray-600';
  };

  const getAnswerIcon = (option: 'A' | 'B' | 'C' | 'D') => {
    if (!hasSubmitted || isExamMode) return null;

    if (option === question.answer) {
      return <CheckCircle className="w-5 h-5 text-green-400" />;
    } else if (selectedAnswer === option && option !== question.answer) {
      return <XCircle className="w-5 h-5 text-red-400" />;
    }
    return null;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'basic': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'intermediate': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'advanced': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getCorrectAnswerText = () => {
    const answerIndex = ['A', 'B', 'C', 'D'].indexOf(question.answer);
    if (answerIndex === -1 || !question.options[answerIndex]) {
      console.error('Invalid answer:', question.answer, 'Options:', question.options);
      return 'Error: Invalid answer';
    }
    return question.options[answerIndex];
  };

  const getSelectedAnswerText = () => {
    if (!selectedAnswer) return 'N/A';
    const answerIndex = ['A', 'B', 'C', 'D'].indexOf(selectedAnswer);
    if (answerIndex === -1 || !question.options[answerIndex]) {
      console.error('Invalid selected answer:', selectedAnswer, 'Options:', question.options);
      return 'Error: Invalid selection';
    }
    return question.options[answerIndex];
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Question Header */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <Badge variant="outline" className="border-blue-500/30 text-blue-400">
            Question {questionNumber} of {totalQuestions}
          </Badge>
          {question.difficulty && (
            <Badge className={getDifficultyColor(question.difficulty)}>
              {question.difficulty}
            </Badge>
          )}
        </div>
        
        {timeRemaining && (
          <div className="flex items-center gap-2 text-white">
            <Clock className="w-4 h-4" />
            <span className={timeRemaining < 60000 ? 'text-red-400' : 'text-white'}>
              {formatTime(timeRemaining)}
            </span>
          </div>
        )}
      </div>

      {/* Domain and Objective */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardContent className="pt-4">
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge variant="secondary" className="bg-purple-900/50 text-purple-300">
              {question.domain.replace(/-/g, ' ')}
            </Badge>
            <Badge variant="outline" className="border-gray-600 text-gray-400">
              {question.subdomain}
            </Badge>
          </div>
          <p className="text-xs text-gray-500 font-mono">
            {question.examObjective}
          </p>
        </CardContent>
      </Card>

      {/* Scenario */}
      {question.scenario && (
        <Card className="bg-blue-900/20 border-blue-800/30">
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-blue-400" />
              <span className="font-semibold text-blue-400">Scenario</span>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-gray-300 leading-relaxed">{question.scenario}</p>
          </CardContent>
        </Card>
      )}

      {/* Question */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardContent className="pt-6">
          <h2 className="text-xl font-semibold text-white mb-6 leading-relaxed">
            {question.question}
          </h2>

          {/* Answer Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const letter = ['A', 'B', 'C', 'D'][index] as 'A' | 'B' | 'C' | 'D';
              return (
                <button
                  key={letter}
                  onClick={() => handleAnswerSelect(letter)}
                  disabled={hasSubmitted}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${getAnswerStyle(letter)} disabled:cursor-default`}
                >
                  <div className="flex items-start gap-3">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 bg-gray-700 text-white rounded-full flex items-center justify-center font-semibold text-sm flex-shrink-0">
                        {letter}
                      </span>
                      {getAnswerIcon(letter)}
                    </div>
                    <span className="text-gray-200 flex-1">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Submit Button */}
          {!hasSubmitted && (
            <div className="mt-6 text-center">
              <Button
                onClick={handleSubmit}
                disabled={!selectedAnswer}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Answer
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Explanation - Only show in practice mode */}
      {hasSubmitted && !isExamMode && (
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <div className="flex items-center gap-2">
              {selectedAnswer === question.answer ? (
                <CheckCircle className="w-5 h-5 text-green-400" />
              ) : (
                <XCircle className="w-5 h-5 text-red-400" />
              )}
              <span className={`font-semibold ${selectedAnswer === question.answer ? 'text-green-400' : 'text-red-400'}`}>
                {selectedAnswer === question.answer ? 'Correct!' : 'Incorrect'}
              </span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Result Summary */}
              <div 
                className={`p-4 rounded-lg border-l-4 ${
                  selectedAnswer === question.answer 
                    ? 'bg-green-900/20 border-green-500' 
                    : 'bg-red-900/20 border-red-500'
                }`}
                data-testid="answer-feedback"
              >
                <p 
                  className={`font-medium ${selectedAnswer === question.answer ? 'text-green-400' : 'text-red-400'}`}
                  data-testid="answer-result-text"
                >
                  {selectedAnswer === question.answer 
                    ? `You selected "${getSelectedAnswerText()}" - This is correct!`
                    : `You selected "${getSelectedAnswerText()}" - The correct answer is "${getCorrectAnswerText()}"`
                  }
                </p>
              </div>

              {/* Detailed Explanation */}
              <div>
                <h4 className="font-semibold text-blue-400 mb-2">Why this is the correct answer:</h4>
                <p className="text-gray-300 leading-relaxed">{question.explanation}</p>
              </div>
              
              {question.studyNote && (
                <div className="bg-blue-900/20 border-l-4 border-blue-500 p-4 rounded-r-lg">
                  <p className="text-blue-300 text-sm">
                    <strong>Study Note:</strong> {question.studyNote}
                  </p>
                </div>
              )}

              <div className="flex flex-wrap gap-1">
                {question.keywords.map(keyword => (
                  <Badge key={keyword} variant="outline" className="border-gray-600 text-gray-400 text-xs">
                    {keyword}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}