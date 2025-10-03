import OpenAI from "openai";
import { Question, SecurityDomain } from "./schema";

// the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
let openai: OpenAI | null = null;

function getOpenAIClient(): OpenAI {
  if (!openai) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new Error('OPENAI_API_KEY environment variable is not set');
    }
    openai = new OpenAI({ apiKey });
  }
  return openai;
}

export interface GenerationRequest {
  domain: SecurityDomain;
  existingQuestionIds: string[];
  count: number;
}

export interface GeneratedQuestionData {
  subdomain: string;
  scenario: string;
  question: string;
  options: string[];
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  examObjective: string;
  keywords: string[];
  studyNote?: string;
}

const domainInfo = {
  'general-security-concepts': {
    name: 'General Security Concepts',
    percentage: 12,
    objectives: [
      '1.1 Compare and contrast various types of security controls',
      '1.2 Summarize fundamental security concepts',
      '1.3 Explain the importance of change management processes',
      '1.4 Explain the importance of using appropriate cryptographic solutions',
      '1.5 Explain the importance of physical security controls'
    ],
    subdomains: ['Security Controls', 'CIA Triad', 'Zero Trust', 'PKI', 'Authentication', 'Risk Management Frameworks', 'Threat Modeling', 'Cryptographic Concepts', 'Security Governance', 'Defense in Depth', 'Security Awareness']
  },
  'threats-vulnerabilities-mitigations': {
    name: 'Threats, Vulnerabilities, and Mitigations',
    percentage: 22,
    objectives: [
      '2.1 Compare and contrast common threat actors and motivations',
      '2.2 Explain common threat vectors and attack surfaces',
      '2.3 Explain various types of vulnerabilities',
      '2.4 Given a scenario, analyze indicators of malicious activity',
      '2.5 Explain the purpose of mitigation techniques'
    ],
    subdomains: ['Social Engineering', 'Malware', 'Application Attacks', 'Network Attacks', 'Indicators of Compromise', 'Advanced Persistent Threats', 'Supply Chain Attacks', 'Cryptographic Attacks', 'IoT Vulnerabilities', 'Threat Intelligence', 'Wireless Attacks']
  },
  'security-architecture': {
    name: 'Security Architecture',
    percentage: 18,
    objectives: [
      '3.1 Compare and contrast security implications of different architecture models',
      '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
      '3.3 Compare and contrast concepts and strategies to protect data',
      '3.4 Explain the importance of resilience and recovery in security architecture'
    ],
    subdomains: ['Network Security', 'Cloud Security', 'Secure Communications', 'Identity Management', 'Embedded Systems', 'Secure Network Design', 'Container Security', 'Serverless Security', 'API Security', 'Secure DevOps', 'Zero Trust Network Access']
  },
  'security-operations': {
    name: 'Security Operations',
    percentage: 28,
    objectives: [
      '4.1 Given a scenario, apply common security techniques to computing resources',
      '4.2 Explain the security implications of proper hardware, software, and data asset management',
      '4.3 Explain various activities associated with vulnerability management',
      '4.4 Explain security alerting and monitoring concepts and tools',
      '4.5 Given a scenario, modify enterprise capabilities to enhance security',
      '4.6 Given a scenario, implement and maintain identity and access management',
      '4.7 Explain the importance of automation and orchestration related to secure operations',
      '4.8 Explain appropriate incident response activities'
    ],
    subdomains: ['Incident Response', 'SIEM', 'Vulnerability Management', 'Digital Forensics', 'Automation', 'Security Orchestration', 'Threat Hunting', 'Security Metrics', 'Malware Analysis', 'Security Testing', 'Backup and Recovery']
  },
  'security-program-management': {
    name: 'Security Program Management',
    percentage: 14,
    objectives: [
      '5.1 Summarize elements of effective security governance',
      '5.2 Explain elements of the risk management process',
      '5.3 Explain the processes associated with third-party risk assessment and management',
      '5.4 Summarize elements of effective security compliance',
      '5.5 Explain types and purposes of audits and assessments'
    ],
    subdomains: ['Risk Management', 'Privacy', 'Business Continuity', 'Third-party Risk', 'Audits', 'Compliance Frameworks', 'Vendor Risk Management', 'Security Training and Awareness', 'Privacy Impact Assessment', 'Security Metrics and KPIs', 'Crisis Communication']
  }
} as const;

export async function generateSecurityPlusQuestions(request: GenerationRequest): Promise<Question[]> {
  const domain = domainInfo[request.domain];
  if (!domain) {
    throw new Error(`Unknown domain: ${request.domain}`);
  }

  const prompt = `Generate ${request.count} unique Security+ SY0-701 exam questions for the "${domain.name}" domain.

REQUIREMENTS:
- Follow the official CompTIA Security+ SY0-701 exam format
- Questions must be scenario-based with realistic workplace situations
- Each question should have exactly 4 multiple choice options (A, B, C, D)
- One correct answer with detailed explanation
- Include relevant exam objective from: ${domain.objectives.join(', ')}
- Use subdomains from: ${domain.subdomains.join(', ')}
- Questions should test practical application, not just memorization
- Avoid duplicating these existing question topics (create completely new scenarios)

DOMAIN FOCUS: ${domain.name} (${domain.percentage}% of exam)

OUTPUT FORMAT: Return a JSON array with this exact structure:
{
  "questions": [
    {
      "subdomain": "specific subdomain name",
      "scenario": "detailed workplace scenario description",
      "question": "clear, specific question based on the scenario",
      "options": ["option A", "option B", "option C", "option D"],
      "answer": "A" | "B" | "C" | "D",
      "explanation": "detailed explanation of why the answer is correct and others are wrong",
      "examObjective": "specific CompTIA objective from the list above",
      "keywords": ["keyword1", "keyword2", "keyword3"],
      "studyNote": "optional study tip or memory aid"
    }
  ]
}

Ensure questions are exam-appropriate difficulty and cover different aspects of the domain.`;

  try {
    const openaiClient = getOpenAIClient();
    const response = await openaiClient.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert Security+ exam question writer with deep knowledge of CompTIA SY0-701 objectives. Generate realistic, high-quality exam questions that test practical security knowledge."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.8, // Add creativity while maintaining accuracy
      max_tokens: 16000 // Increased to reliably handle up to 30 detailed questions
    });

    const result = JSON.parse(response.choices[0].message.content!);
    
    if (!result.questions || !Array.isArray(result.questions)) {
      throw new Error('Invalid response format from OpenAI');
    }

    // Generate unique IDs and format questions
    const questions: Question[] = result.questions.map((q: GeneratedQuestionData, index: number) => {
      const domainPrefix = request.domain.split('-').map(word => word[0]).join('');
      const timestamp = Date.now();
      const id = `${domainPrefix}-gen-${timestamp}-${index}`;

      return {
        id,
        domain: request.domain,
        subdomain: q.subdomain,
        scenario: q.scenario,
        question: q.question,
        options: q.options,
        answer: q.answer,
        explanation: q.explanation,
        examObjective: q.examObjective,
        keywords: q.keywords,
        studyNote: q.studyNote
      };
    });

    return questions;
  } catch (error) {
    console.error('Error generating questions:', error);
    throw new Error(`Failed to generate questions: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}