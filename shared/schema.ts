import { z } from "zod";

// Security+ Domain definitions
export const securityDomainSchema = z.enum([
  'general-security-concepts',
  'threats-vulnerabilities-mitigations', 
  'security-architecture',
  'security-operations',
  'security-program-management'
]);

export const difficultyLevelSchema = z.enum(['basic', 'intermediate', 'advanced']);

// Question schema for Security+ exam preparation
export const questionSchema = z.object({
  id: z.string(),
  domain: securityDomainSchema,
  subdomain: z.string(),
  difficulty: difficultyLevelSchema.optional(),
  scenario: z.string(),
  question: z.string(),
  options: z.array(z.string()).length(4),
  answer: z.enum(['A', 'B', 'C', 'D']),
  explanation: z.string(),
  examObjective: z.string(),
  keywords: z.array(z.string()),
  studyNote: z.string().optional()
});

export const studySessionSchema = z.object({
  selectedDomains: z.array(securityDomainSchema),
  difficulty: difficultyLevelSchema,
  questionCount: z.number().min(5).max(90),
  currentQuestion: z.number().default(0),
  score: z.number().default(0),
  correctAnswers: z.number().default(0),
  timeStarted: z.date(),
  timeLimit: z.number().optional(),
  isActive: z.boolean().default(false),
  showExplanations: z.boolean().default(true)
});

export const userProgressSchema = z.object({
  domainScores: z.record(securityDomainSchema, z.number()),
  weakAreas: z.array(z.string()),
  strongAreas: z.array(z.string()),
  totalQuestionsAnswered: z.number(),
  overallAccuracy: z.number(),
  studyTime: z.number(),
  lastStudyDate: z.date().optional()
});

export type SecurityDomain = z.infer<typeof securityDomainSchema>;
export type DifficultyLevel = z.infer<typeof difficultyLevelSchema>;
export type Question = z.infer<typeof questionSchema>;
export type StudySession = z.infer<typeof studySessionSchema>;
export type UserProgress = z.infer<typeof userProgressSchema>;
