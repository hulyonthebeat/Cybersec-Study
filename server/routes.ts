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

      // Validate input
      if (!domain || !Array.isArray(existingQuestionIds) || !count || count < 1 || count > 10) {
        return res.status(400).json({ 
          error: "Invalid request. Provide domain, existingQuestionIds array, and count (1-10)" 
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
        return res.status(400).json({ 
          error: `Invalid domain. Must be one of: ${validDomains.join(', ')}` 
        });
      }

      const request: GenerationRequest = {
        domain,
        existingQuestionIds,
        count: Math.min(count, 10) // Limit to 10 questions per request
      };

      const questions = await generateSecurityPlusQuestions(request);
      
      res.json({ questions });
    } catch (error) {
      console.error('Question generation error:', error);
      res.status(500).json({ 
        error: "Failed to generate questions. Please try again." 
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
