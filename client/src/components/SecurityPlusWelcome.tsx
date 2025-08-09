import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Target, Clock, Trophy, BarChart3, RefreshCw } from 'lucide-react';

interface SessionStats {
  totalSessions: number;
  totalQuestionsUsed: number;
  totalQuestionsAvailable: number;
  remainingQuestions: number;
  canGenerateMore: boolean;
  lastSessionDate?: Date;
  averageScore: number;
}

interface SecurityPlusWelcomeProps {
  onStartContinuousSession: () => Promise<void>;
  isStartingSession?: boolean;
  sessionStats?: SessionStats;
  onResetProgress?: () => void;
}

export function SecurityPlusWelcome({ 
  onStartContinuousSession, 
  isStartingSession = false, 
  sessionStats, 
  onResetProgress 
}: SecurityPlusWelcomeProps) {

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-800 text-white p-4">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <div className="text-center py-8">
          <div className="mb-4">
            <BookOpen className="w-16 h-16 mx-auto text-blue-400 mb-4" />
            <h1 className="text-4xl font-bold mb-2">Security+ SY0-701</h1>
            <p className="text-xl text-gray-400">Exam Preparation</p>
          </div>
          <Badge variant="outline" className="border-blue-400 text-blue-400">
            Continuous Study Session
          </Badge>
        </div>

        {/* Session Stats */}
        {sessionStats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="pt-6 text-center">
                <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
                <div className="text-2xl font-bold">{sessionStats.totalSessions}</div>
                <div className="text-sm text-gray-400">Sessions</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="pt-6 text-center">
                <Target className="w-8 h-8 mx-auto mb-2 text-blue-400" />
                <div className="text-2xl font-bold">{sessionStats.totalQuestionsUsed}</div>
                <div className="text-sm text-gray-400">Questions Used</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="pt-6 text-center">
                <BarChart3 className="w-8 h-8 mx-auto mb-2 text-green-400" />
                <div className="text-2xl font-bold">{Math.round(sessionStats.averageScore)}%</div>
                <div className="text-sm text-gray-400">Avg Score</div>
              </CardContent>
            </Card>
            
            <Card className="bg-gray-900/50 border-gray-700">
              <CardContent className="pt-6 text-center">
                <Clock className="w-8 h-8 mx-auto mb-2 text-purple-400" />
                <div className="text-2xl font-bold">{sessionStats.remainingQuestions}</div>
                <div className="text-sm text-gray-400">Questions Left</div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Action */}
        <div className="text-center space-y-6">
          <Card className="bg-gray-900/50 border-gray-700 max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Start Studying</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-400 text-lg">
                Begin a continuous study session with Security+ practice questions across all domains. 
                Study at your own pace and end when you're ready.
              </p>
              
              <div className="space-y-4">
                <Button 
                  onClick={onStartContinuousSession}
                  disabled={isStartingSession}
                  size="lg"
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 text-lg"
                >
                  {isStartingSession ? 'Starting Session...' : 'Start Study Session'}
                </Button>
                
                {onResetProgress && (
                  <Button 
                    onClick={onResetProgress}
                    variant="outline"
                    size="sm"
                    className="w-full border-gray-600 text-gray-400 hover:bg-gray-800"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Reset Progress
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card className="bg-gray-900/30 border-gray-700">
            <CardContent className="pt-6 text-center">
              <BookOpen className="w-12 h-12 mx-auto mb-4 text-blue-400" />
              <h3 className="text-xl font-semibold mb-2">All Domains Covered</h3>
              <p className="text-gray-400">Questions from all 5 Security+ exam domains</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-900/30 border-gray-700">
            <CardContent className="pt-6 text-center">
              <Target className="w-12 h-12 mx-auto mb-4 text-green-400" />
              <h3 className="text-xl font-semibold mb-2">Detailed Explanations</h3>
              <p className="text-gray-400">Learn from comprehensive answer explanations</p>
            </CardContent>
          </Card>
          
          <Card className="bg-gray-900/30 border-gray-700">
            <CardContent className="pt-6 text-center">
              <BarChart3 className="w-12 h-12 mx-auto mb-4 text-purple-400" />
              <h3 className="text-xl font-semibold mb-2">Track Progress</h3>
              <p className="text-gray-400">Monitor your performance and improvement</p>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="text-center py-8 border-t border-gray-700">
          <p className="text-sm text-gray-500">
            Questions powered by OpenAI
          </p>
        </div>
      </div>
    </div>
  );
}