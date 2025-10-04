import { useState, useCallback, useEffect } from 'react';
import { StudySession, Question, StudyModeConfig, ExamResult, UserProgress, SecurityDomain } from '../types/securityPlus';

const initialProgress: UserProgress = {
  domainScores: {
    'general-security-concepts': 0,
    'threats-vulnerabilities-mitigations': 0,
    'security-architecture': 0,
    'security-operations': 0,
    'security-program-management': 0
  },
  weakAreas: [],
  strongAreas: [],
  totalQuestionsAnswered: 0,
  overallAccuracy: 0,
  studyTime: 0,
  usedQuestionIds: new Set<string>(),
  sessionHistory: []
};

export function useSecurityPlusStudy() {
  const [studySession, setStudySession] = useState<StudySession | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress>(initialProgress);
  const [currentQuestions, setCurrentQuestions] = useState<Question[]>([]);
  const [sessionStartTime, setSessionStartTime] = useState<Date | null>(null);
  const [generatedQuestions, setGeneratedQuestions] = useState<Question[]>([]);
  const [isGeneratingQuestions, setIsGeneratingQuestions] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    const savedProgress = localStorage.getItem('securityplus-progress');
    if (savedProgress) {
      const parsed = JSON.parse(savedProgress);
      // Convert usedQuestionIds array back to Set if it exists
      if (parsed.usedQuestionIds && Array.isArray(parsed.usedQuestionIds)) {
        parsed.usedQuestionIds = new Set(parsed.usedQuestionIds);
      } else if (!parsed.usedQuestionIds) {
        parsed.usedQuestionIds = new Set<string>();
      }
      // Ensure sessionHistory exists
      if (!parsed.sessionHistory) {
        parsed.sessionHistory = [];
      }
      setUserProgress(parsed);
    }
  }, []);

  // Save progress to localStorage whenever it changes
  useEffect(() => {
    const progressToSave = {
      ...userProgress,
      // Convert Set to array for JSON serialization
      usedQuestionIds: userProgress.usedQuestionIds ? Array.from(userProgress.usedQuestionIds) : []
    };
    localStorage.setItem('securityplus-progress', JSON.stringify(progressToSave));
  }, [userProgress]);

  const shuffleArray = useCallback(<T,>(array: T[]): T[] => {
    const shuffled = [...array];
    // Use crypto.getRandomValues for better randomization if available
    const getRandomValue = () => {
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        const array = new Uint32Array(1);
        crypto.getRandomValues(array);
        return array[0] / (0xffffffff + 1);
      }
      return Math.random();
    };
    
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(getRandomValue() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, []);

  // Generate new questions using OpenAI API
  const generateQuestions = useCallback(async (domains: SecurityDomain[], count: number): Promise<Question[]> => {
    setIsGeneratingQuestions(true);
    try {
      const existingQuestionIds = generatedQuestions.map(q => q.id);
      const MAX_QUESTIONS_PER_REQUEST = 40; // Optimized for speed - fewer API calls
      
      // Generate questions for all domains in parallel
      const domainPromises = domains.map(async (domain) => {
        const questionsPerDomain = Math.ceil(count / domains.length);
        const domainQuestions: Question[] = [];
        
        // Keep generating until we have enough questions
        let attempts = 0;
        const maxAttempts = 5;
        
        while (domainQuestions.length < questionsPerDomain && attempts < maxAttempts) {
          attempts++;
          const needed = questionsPerDomain - domainQuestions.length;
          const batchSize = Math.min(needed, MAX_QUESTIONS_PER_REQUEST);
          
          console.log(`[Generate] ${domain} attempt ${attempts}: need ${needed}, requesting ${batchSize}, have ${domainQuestions.length}`);
          
          const response = await fetch('/api/generate-questions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              domain,
              existingQuestionIds: [...existingQuestionIds, ...domainQuestions.map(q => q.id)],
              count: batchSize
            })
          });
          
          if (!response.ok) {
            const errorText = await response.text();
            console.error(`[Generate] Failed for ${domain}:`, errorText);
            throw new Error(`Failed to generate questions for ${domain}`);
          }
          
          const data = await response.json();
          const questions = data.questions || [];
          
          console.log(`[Generate] ${domain} attempt ${attempts}: requested ${batchSize}, got ${questions.length}`);
          
          if (questions.length === 0) {
            console.warn(`[Generate] OpenAI returned 0 questions for ${domain}, attempt ${attempts}/${maxAttempts}`);
            break; // Stop if OpenAI returns nothing
          }
          
          domainQuestions.push(...questions);
        }
        
        console.log(`[Generate] Domain ${domain}: target ${questionsPerDomain}, final count ${domainQuestions.length}, attempts ${attempts}`);
        return domainQuestions;
      });
      
      const domainResults = await Promise.all(domainPromises);
      const newQuestions = domainResults.flat();
      
      console.log(`[Generate] Total: requested ${count}, got ${newQuestions.length}`);
      
      // Store generated questions for future use
      setGeneratedQuestions(prev => [...prev, ...newQuestions]);
      
      return newQuestions;
    } catch (error) {
      console.error('Error generating questions:', error);
      throw error;
    } finally {
      setIsGeneratingQuestions(false);
    }
  }, [generatedQuestions]);

  const filterQuestions = useCallback(async (config: StudyModeConfig): Promise<Question[]> => {
    // Always generate fresh questions from OpenAI for each session
    console.log(`Fetching ${config.questionCount} questions (database-first, OpenAI fallback)...`);
    
    try {
      // Generate all questions fresh from OpenAI
      const newQuestions = await generateQuestions(config.domains, config.questionCount);
      
      // Randomize questions for exam-like experience
      const randomizedQuestions = shuffleArray(newQuestions);
      
      // Shuffle the answer options for each question to prevent pattern memorization
      const shuffledQuestions = randomizedQuestions.map(question => {
        const originalCorrectIndex = ['A', 'B', 'C', 'D'].indexOf(question.answer);
        const correctOption = question.options[originalCorrectIndex];
        const shuffledOptions = shuffleArray(question.options);
        const newCorrectIndex = shuffledOptions.indexOf(correctOption);
        const newCorrectAnswer = ['A', 'B', 'C', 'D'][newCorrectIndex] as 'A' | 'B' | 'C' | 'D';
        
        return {
          ...question,
          options: shuffledOptions,
          answer: newCorrectAnswer
        };
      });

      // Return exactly the number of questions requested
      const selectedQuestions = shuffledQuestions.slice(0, config.questionCount);
      
      // Mark these questions as used to track progress
      const sessionId = Date.now().toString();
      const questionIds = selectedQuestions.map(q => q.id);
      
      setUserProgress(prev => {
        const newUsedIds = new Set(prev.usedQuestionIds);
        questionIds.forEach(id => newUsedIds.add(id));
        
        return {
          ...prev,
          usedQuestionIds: newUsedIds,
          sessionHistory: [...prev.sessionHistory, {
            sessionId,
            timestamp: new Date(),
            questionIds,
            score: 0 // Will be updated when session completes
          }]
        };
      });

      return selectedQuestions;
    } catch (error) {
      console.error('Failed to generate questions:', error);
      throw new Error('Failed to generate questions from OpenAI. Please check your API key and try again.');
    }
  }, [shuffleArray, generateQuestions, userProgress.usedQuestionIds]);

  const startStudySession = useCallback(async (config: StudyModeConfig) => {
    try {
      const questions = await filterQuestions(config);
      const session: StudySession = {
        selectedDomains: config.domains,
        questionCount: Math.min(config.questionCount, questions.length),
        currentQuestion: 0,
        score: 0,
        correctAnswers: 0,
        timeStarted: new Date(),
        timeLimit: config.timeLimit,
        isActive: true,
        showExplanations: config.showExplanations,
        answeredQuestions: []
      };

      setStudySession(session);
      setCurrentQuestions(questions);
      setSessionStartTime(new Date());
    } catch (error) {
      console.error('Failed to start study session:', error);
      throw error;
    }
  }, [filterQuestions]);

  const submitAnswer = useCallback((selectedAnswer: 'A' | 'B' | 'C' | 'D') => {
    if (!studySession || !currentQuestions.length) return null;

    const currentQ = currentQuestions[studySession.currentQuestion];
    const isCorrect = selectedAnswer === currentQ.answer;
    const timeSpent = sessionStartTime ? Date.now() - sessionStartTime.getTime() : 0;

    const answeredQuestion = {
      questionId: currentQ.id,
      selectedAnswer,
      isCorrect,
      timeSpent
    };

    const updatedSession = {
      ...studySession,
      correctAnswers: studySession.correctAnswers + (isCorrect ? 1 : 0),
      score: studySession.score + (isCorrect ? 1 : 0),
      answeredQuestions: [...studySession.answeredQuestions, answeredQuestion]
    };

    setStudySession(updatedSession);

    // Update user progress
    setUserProgress(prev => ({
      ...prev,
      totalQuestionsAnswered: prev.totalQuestionsAnswered + 1,
      overallAccuracy: ((prev.overallAccuracy * (prev.totalQuestionsAnswered - 1)) + (isCorrect ? 1 : 0)) / prev.totalQuestionsAnswered,
      domainScores: {
        ...prev.domainScores,
        [currentQ.domain]: isCorrect ? prev.domainScores[currentQ.domain] + 1 : prev.domainScores[currentQ.domain]
      }
    }));

    return { isCorrect, question: currentQ };
  }, [studySession, currentQuestions, sessionStartTime]);

  const nextQuestion = useCallback(() => {
    if (!studySession) return;

    const nextIndex = studySession.currentQuestion + 1;
    if (nextIndex < currentQuestions.length) {
      setStudySession(prev => prev ? { ...prev, currentQuestion: nextIndex } : null);
      // Don't reset sessionStartTime - keep track of individual question start time separately
    } else {
      // Session complete
      setStudySession(prev => prev ? { ...prev, isActive: false } : null);
    }
  }, [studySession, currentQuestions]);

  const endSession = useCallback((): ExamResult | null => {
    if (!studySession) return null;

    // Calculate total time from session start, not from last question
    const totalTime = Date.now() - studySession.timeStarted.getTime();
    const percentage = (studySession.correctAnswers / studySession.questionCount) * 100;

    // Calculate domain breakdown
    const domainBreakdown: Record<SecurityDomain, { attempted: number; correct: number; percentage: number }> = {
      'general-security-concepts': { attempted: 0, correct: 0, percentage: 0 },
      'threats-vulnerabilities-mitigations': { attempted: 0, correct: 0, percentage: 0 },
      'security-architecture': { attempted: 0, correct: 0, percentage: 0 },
      'security-operations': { attempted: 0, correct: 0, percentage: 0 },
      'security-program-management': { attempted: 0, correct: 0, percentage: 0 }
    };

    studySession.answeredQuestions.forEach(answer => {
      const question = currentQuestions.find(q => q.id === answer.questionId);
      if (question) {
        domainBreakdown[question.domain].attempted += 1;
        if (answer.isCorrect) {
          domainBreakdown[question.domain].correct += 1;
        }
      }
    });

    // Calculate percentages
    Object.keys(domainBreakdown).forEach(domain => {
      const d = domain as SecurityDomain;
      if (domainBreakdown[d].attempted > 0) {
        domainBreakdown[d].percentage = (domainBreakdown[d].correct / domainBreakdown[d].attempted) * 100;
      }
    });

    const result: ExamResult = {
      sessionId: Date.now().toString(),
      totalQuestions: studySession.questionCount,
      correctAnswers: studySession.correctAnswers,
      score: studySession.score,
      percentage,
      timeSpent: totalTime,
      domainBreakdown,
      isPassing: percentage >= 75, // Security+ passing score is typically 750/900 (~83%)
      recommendations: generateRecommendations(domainBreakdown, percentage)
    };

    // Update study time and session history with final score
    setUserProgress(prev => ({
      ...prev,
      studyTime: prev.studyTime + totalTime,
      lastStudyDate: new Date(),
      sessionHistory: prev.sessionHistory.map(session => 
        session.sessionId === result.sessionId ? { ...session, score: percentage } : session
      )
    }));

    setStudySession(null);
    return result;
  }, [studySession, currentQuestions, sessionStartTime]);

  const generateRecommendations = (
    domainBreakdown: Record<SecurityDomain, { attempted: number; correct: number; percentage: number }>,
    overallPercentage: number
  ): string[] => {
    const recommendations: string[] = [];

    if (overallPercentage < 75) {
      recommendations.push('Focus on fundamental concepts before attempting practice exams');
    }

    Object.entries(domainBreakdown).forEach(([domain, stats]) => {
      if (stats.attempted > 0 && stats.percentage < 70) {
        recommendations.push(`Strengthen knowledge in ${domain.replace(/-/g, ' ')}`);
      }
    });

    if (overallPercentage >= 85) {
      recommendations.push('Excellent performance! Consider taking practice exams to maintain readiness');
    }

    return recommendations;
  };

  const resetProgress = useCallback(() => {
    setUserProgress(initialProgress);
    localStorage.removeItem('securityplus-progress');
  }, []);

  // Get session statistics
  const getSessionStats = useCallback(() => {
    const totalAvailableQuestions = generatedQuestions.length;
    const usedQuestionsCount = userProgress.usedQuestionIds.size;
    const remainingQuestions = totalAvailableQuestions - usedQuestionsCount;
    
    return {
      totalSessions: userProgress.sessionHistory.length,
      totalQuestionsUsed: userProgress.totalQuestionsAnswered, // Count only answered questions, not fetched ones
      totalQuestionsAvailable: totalAvailableQuestions,
      remainingQuestions,
      canGenerateMore: true, // AI generation means unlimited questions
      lastSessionDate: userProgress.lastStudyDate,
      averageScore: userProgress.sessionHistory.length > 0 
        ? userProgress.sessionHistory.reduce((sum, session) => sum + session.score, 0) / userProgress.sessionHistory.length 
        : 0
    };
  }, [userProgress, generatedQuestions]);

  // Check if we need to generate questions for a specific config
  const checkQuestionAvailability = useCallback((config: StudyModeConfig) => {
    const availableQuestions = generatedQuestions.filter(q => 
      config.domains.includes(q.domain) && !userProgress.usedQuestionIds.has(q.id)
    );
    
    return {
      available: availableQuestions.length,
      needed: config.questionCount,
      willNeedGeneration: true, // Always generate fresh questions from OpenAI
      questionsToGenerate: config.questionCount
    };
  }, [userProgress.usedQuestionIds, generatedQuestions]);

  return {
    studySession,
    userProgress,
    currentQuestions,
    currentQuestion: studySession && currentQuestions.length > 0 ? currentQuestions[studySession.currentQuestion] : null,
    startStudySession,
    submitAnswer,
    nextQuestion,
    endSession,
    resetProgress,
    isGeneratingQuestions,
    generatedQuestions,
    getSessionStats,
    checkQuestionAvailability
  };
}