// Security+ specific types
export type SecurityDomain = 
  | 'general-security-concepts'
  | 'threats-vulnerabilities-mitigations' 
  | 'security-architecture'
  | 'security-operations'
  | 'security-program-management';

export type DifficultyLevel = 'basic' | 'intermediate' | 'advanced';

export interface Question {
  id: string;
  domain: SecurityDomain;
  subdomain: string;
  difficulty: DifficultyLevel;
  scenario: string;
  question: string;
  options: string[];
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  examObjective: string;
  keywords: string[];
  studyNote?: string;
}

export interface StudySession {
  selectedDomains: SecurityDomain[];
  difficulty: DifficultyLevel;
  questionCount: number;
  currentQuestion: number;
  score: number;
  correctAnswers: number;
  timeStarted: Date;
  timeLimit?: number;
  isActive: boolean;
  showExplanations: boolean;
  answeredQuestions: Array<{
    questionId: string;
    selectedAnswer: 'A' | 'B' | 'C' | 'D';
    isCorrect: boolean;
    timeSpent: number;
  }>;
}

export interface UserProgress {
  domainScores: Record<SecurityDomain, number>;
  weakAreas: string[];
  strongAreas: string[];
  totalQuestionsAnswered: number;
  overallAccuracy: number;
  studyTime: number;
  lastStudyDate?: Date;
}

export interface StudyModeConfig {
  mode: 'practice' | 'exam' | 'review';
  domains: SecurityDomain[];
  difficulty: DifficultyLevel;
  questionCount: number;
  timeLimit?: number;
  showExplanations: boolean;
  randomizeQuestions: boolean;
}

export interface ExamResult {
  sessionId: string;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  percentage: number;
  timeSpent: number;
  domainBreakdown: Record<SecurityDomain, {
    attempted: number;
    correct: number;
    percentage: number;
  }>;
  isPassing: boolean;
  recommendations: string[];
}