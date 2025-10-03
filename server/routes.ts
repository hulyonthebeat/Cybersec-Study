import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateSecurityPlusQuestions, type GenerationRequest } from "../shared/questionGenerator";
import { SecurityDomain } from "../client/src/types/securityPlus";

export async function registerRoutes(app: Express): Promise<Server> {
  // Question generation endpoint
  app.post("/api/generate-questions", async (req, res) => {
    try {
      const { domain, existingQuestionIds, count } = req.body as {
        domain: SecurityDomain;
        existingQuestionIds: string[];
        count: number;
      };

      console.log(`[API] Generating ${count} questions for domain: ${domain}`);
      console.log(`[API] Request validation - domain: ${domain}, existingQuestionIds: ${Array.isArray(existingQuestionIds)} (length: ${existingQuestionIds?.length}), count: ${count}`);

      // Validate input  
      if (!domain || !Array.isArray(existingQuestionIds) || !count || count < 1 || count > 20) {
        console.error(`[API] Invalid request parameters - domain: ${!!domain}, isArray: ${Array.isArray(existingQuestionIds)}, count: ${count}, count>0: ${count > 0}, count<=20: ${count <= 20}`);
        return res.status(400).json({ 
          error: "Invalid request. Provide domain, existingQuestionIds array, and count (1-20)" 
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

      const request: GenerationRequest = {
        domain,
        existingQuestionIds,
        count: Math.min(count, 20) // Limit to 20 questions per request for faster generation
      };

      const startTime = Date.now();
      const questions = await generateSecurityPlusQuestions(request);
      const duration = Date.now() - startTime;
      
      console.log(`[API] Successfully generated ${questions.length} questions in ${duration}ms`);
      
      res.json({ questions });
    } catch (error) {
      console.error('[API] Question generation error:', error);
      res.status(500).json({ 
        error: error instanceof Error ? error.message : "Failed to generate questions. Please try again." 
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
