import { z } from "zod";

// Game-related schemas for type safety
export const questionSchema = z.object({
  level: z.number().min(1).max(3),
  prompt: z.string(),
  options: z.array(z.string()).length(4),
  answer: z.enum(['A', 'B', 'C', 'D']),
  explanation: z.string()
});

export const gameStateSchema = z.object({
  currentLevel: z.number().min(1).max(3),
  score: z.number(),
  streak: z.number(),
  breaches: z.number().min(0).max(3),
  round: z.number().min(1),
  maxStreak: z.number(),
  totalRounds: z.number(),
  isGameActive: z.boolean()
});

export type Question = z.infer<typeof questionSchema>;
export type GameState = z.infer<typeof gameStateSchema>;
