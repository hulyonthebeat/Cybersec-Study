import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ExamResult, SecurityDomain } from '../types/securityPlus';
import { securityDomains } from '../data/securityPlusQuestions';
import { Trophy, Clock, Target, BookOpen, TrendingUp, AlertTriangle } from 'lucide-react';

interface SecurityPlusResultsProps {
  result: ExamResult;
  onRestart: () => void;
  onReview: () => void;
}

export function SecurityPlusResults({ result, onRestart, onReview }: SecurityPlusResultsProps) {
  const formatTime = (ms: number) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  };

  const getScoreColor = (percentage: number) => {
    if (percentage >= 85) return 'text-green-400';
    if (percentage >= 75) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getScoreBgColor = (percentage: number) => {
    if (percentage >= 85) return 'bg-green-500/20 border-green-500/30';
    if (percentage >= 75) return 'bg-yellow-500/20 border-yellow-500/30';
    return 'bg-red-500/20 border-red-500/30';
  };

  const getPerformanceLevel = (percentage: number) => {
    if (percentage >= 90) return 'Excellent';
    if (percentage >= 85) return 'Very Good';
    if (percentage >= 75) return 'Good';
    if (percentage >= 65) return 'Fair';
    return 'Needs Improvement';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header with Overall Score */}
      <div className="text-center space-y-6">
        <div className={`mx-auto w-32 h-32 rounded-full border-8 flex items-center justify-center ${getScoreBgColor(result.percentage)}`}>
          <div className="text-center">
            <div className={`text-3xl font-bold ${getScoreColor(result.percentage)}`}>
              {Math.round(result.percentage)}%
            </div>
            <div className="text-sm text-gray-400">Score</div>
          </div>
        </div>
        
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {result.isPassing ? '🎉 Great Job!' : '📚 Keep Studying!'}
          </h1>
          <p className="text-xl text-gray-400">
            {result.correctAnswers} out of {result.totalQuestions} questions correct
          </p>
          <Badge className={getScoreBgColor(result.percentage)} variant="outline">
            {getPerformanceLevel(result.percentage)}
          </Badge>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-gray-900/50 border-gray-700">
          <CardContent className="pt-6 text-center">
            <Target className="w-8 h-8 mx-auto mb-2 text-blue-400" />
            <div className="text-2xl font-bold text-white">{result.correctAnswers}</div>
            <div className="text-sm text-gray-400">Correct</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gray-900/50 border-gray-700">
          <CardContent className="pt-6 text-center">
            <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-red-400" />
            <div className="text-2xl font-bold text-white">{result.totalQuestions - result.correctAnswers}</div>
            <div className="text-sm text-gray-400">Incorrect</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gray-900/50 border-gray-700">
          <CardContent className="pt-6 text-center">
            <Clock className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
            <div className="text-2xl font-bold text-white">{formatTime(result.timeSpent)}</div>
            <div className="text-sm text-gray-400">Time Spent</div>
          </CardContent>
        </Card>
        
        <Card className="bg-gray-900/50 border-gray-700">
          <CardContent className="pt-6 text-center">
            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-400" />
            <div className="text-2xl font-bold text-white">
              {Math.round((result.timeSpent / result.totalQuestions) / 1000)}s
            </div>
            <div className="text-sm text-gray-400">Avg per Q</div>
          </CardContent>
        </Card>
      </div>

      {/* Domain Breakdown */}
      <Card className="bg-gray-900/50 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            Domain Performance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Object.entries(result.domainBreakdown).map(([domain, stats]) => {
              if (stats.attempted === 0) return null;
              
              const domainInfo = securityDomains[domain as SecurityDomain];
              return (
                <div key={domain} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-semibold text-white">{domainInfo.name}</h3>
                    <p className="text-sm text-gray-400">
                      {stats.correct} of {stats.attempted} correct
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-32 bg-gray-700 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          stats.percentage >= 80 ? 'bg-green-500' :
                          stats.percentage >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(stats.percentage, 100)}%` }}
                      />
                    </div>
                    <span className={`text-sm font-semibold ${getScoreColor(stats.percentage)}`}>
                      {Math.round(stats.percentage)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      {result.recommendations.length > 0 && (
        <Card className="bg-gray-900/50 border-gray-700">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              Study Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {result.recommendations.map((recommendation, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                  <p className="text-gray-300">{recommendation}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Pass/Fail Status */}
      <Card className={`border-2 ${result.isPassing ? 'bg-green-900/20 border-green-600/30' : 'bg-red-900/20 border-red-600/30'}`}>
        <CardContent className="pt-6 text-center">
          <div className="mb-4">
            {result.isPassing ? (
              <Trophy className="w-16 h-16 mx-auto text-green-400" />
            ) : (
              <BookOpen className="w-16 h-16 mx-auto text-red-400" />
            )}
          </div>
          <h2 className={`text-2xl font-bold mb-2 ${result.isPassing ? 'text-green-400' : 'text-red-400'}`}>
            {result.isPassing ? 'Passing Score!' : 'Additional Study Needed'}
          </h2>
          <p className="text-gray-300 mb-4">
            {result.isPassing 
              ? 'You\'re ready for the Security+ exam! Consider taking full practice tests to maintain your readiness.'
              : 'Keep studying and practicing. Focus on the domains where you scored below 70% for the best improvement.'
            }
          </p>
          
          {!result.isPassing && (
            <div className="bg-yellow-900/20 border border-yellow-600/30 rounded-lg p-4 mb-4">
              <p className="text-yellow-400 text-sm">
                Security+ passing score is typically around 750/900 (83%). You need {75 - result.percentage}% more to reach the passing threshold.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          onClick={onRestart}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
        >
          Study More Questions
        </Button>
        <Button
          onClick={onReview}
          variant="outline"
          className="border-gray-600 text-gray-300 hover:bg-gray-800 px-8 py-3 text-lg"
        >
          Review Answers
        </Button>
      </div>
    </div>
  );
}