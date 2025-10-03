import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateSecurityPlusQuestions, type GenerationRequest } from "../shared/questionGenerator";
import { SecurityDomain } from "../client/src/types/securityPlus";
import { neon } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import { questions } from '../shared/schema';
import { eq, sql as drizzleSql } from 'drizzle-orm';
import type { Question } from '../shared/schema';

const dbSql = neon(process.env.DATABASE_URL!);
const db = drizzle(dbSql);

export async function registerRoutes(app: Express): Promise<Server> {
  // Question fetching endpoint (database first, OpenAI fallback)
  app.post("/api/generate-questions", async (req, res) => {
    try {
      const { domain, existingQuestionIds, count } = req.body as {
        domain: SecurityDomain;
        existingQuestionIds: string[];
        count: number;
      };

      console.log(`[API] Fetching ${count} questions for domain: ${domain}`);

      // Validate input  
      if (!domain || !Array.isArray(existingQuestionIds) || !count || count < 1) {
        console.error(`[API] Invalid request parameters`);
        return res.status(400).json({ 
          error: "Invalid request. Provide domain, existingQuestionIds array, and count" 
        });
      }

      const validDomains: SecurityDomain[] = [
        'general-security-concepts',
        'threats-vulnerabilities-mitigations', 
        'security-architecture',
        'security-operations',
        'security-program-management'
      ];

      if (!validDomains.includes(domain)) {
        console.error(`[API] Invalid domain: ${domain}`);
        return res.status(400).json({ 
          error: `Invalid domain. Must be one of: ${validDomains.join(', ')}` 
        });
      }

      const startTime = Date.now();
      let fetchedQuestions: Question[] = [];

      // STEP 1: Try to fetch from database
      try {
        const dbQuestions = await db
          .select()
          .from(questions)
          .where(eq(questions.domain, domain))
          .orderBy(drizzleSql`RANDOM()`)
          .limit(count);

        // Convert database format to Question format
        fetchedQuestions = dbQuestions
          .filter(q => !existingQuestionIds.includes(q.id))
          .map(q => ({
            id: q.id,
            domain: q.domain as SecurityDomain,
            subdomain: q.subdomain,
            scenario: q.scenario,
            question: q.question,
            options: [q.optionA, q.optionB, q.optionC, q.optionD],
            answer: q.answer as 'A' | 'B' | 'C' | 'D',
            explanation: q.explanation,
            examObjective: q.examObjective,
            keywords: JSON.parse(q.keywords),
            studyNote: q.studyNote || undefined
          }));

        console.log(`[API] Found ${fetchedQuestions.length} questions in database for ${domain}`);
      } catch (dbError) {
        console.error('[API] Database error:', dbError);
      }

      // STEP 2: If not enough questions in database, use OpenAI fallback
      if (fetchedQuestions.length < count) {
        const remaining = count - fetchedQuestions.length;
        console.log(`[API] Need ${remaining} more questions, using OpenAI fallback...`);

        const request: GenerationRequest = {
          domain,
          existingQuestionIds: [...existingQuestionIds, ...fetchedQuestions.map(q => q.id)],
          count: remaining
        };

        const generatedQuestions = await generateSecurityPlusQuestions(request);
        fetchedQuestions.push(...generatedQuestions);
        
        console.log(`[API] Generated ${generatedQuestions.length} questions from OpenAI`);
      }

      const duration = Date.now() - startTime;
      console.log(`[API] Successfully fetched ${fetchedQuestions.length} questions in ${duration}ms`);
      
      res.json({ questions: fetchedQuestions.slice(0, count) });
    } catch (error) {
      console.error('[API] Question fetch error:', error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to fetch questions. Please try again." 
      });
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);

  return httpServer;
}
