import OpenAI from "openai";
import { Question, SecurityDomain } from "./schema";
import * as fs from 'fs';
import * as path from 'path';

// Cache for transcript excerpts (loaded once at startup for performance)
const transcriptCache: Map<SecurityDomain, string> = new Map();

// Load and cache transcript excerpts for a domain
function loadTranscriptExcerpts(domain: SecurityDomain): string {
  // Return cached version if available
  if (transcriptCache.has(domain)) {
    return transcriptCache.get(domain)!;
  }

  const transcriptPath = path.join(process.cwd(), 'attached_assets', 'transcripts');
  
  // Map domains to their section numbers
  const domainToSection: Record<SecurityDomain, string> = {
    'general-security-concepts': '1.',
    'threats-vulnerabilities-mitigations': '2.',
    'security-architecture': '3.',
    'security-operations': '4.',
    'security-program-management': '5.'
  };
  
  const sectionPrefix = domainToSection[domain];
  
  try {
    const files = fs.readdirSync(transcriptPath);
    const relevantFiles = files.filter(f => f.includes(sectionPrefix));
    
    // Optimized: Load only 2 key transcripts per domain (reduced from 5 for speed)
    const excerpts: string[] = [];
    const selectedFiles = relevantFiles.slice(0, 2);
    
    for (const file of selectedFiles) {
      const content = fs.readFileSync(path.join(transcriptPath, file), 'utf-8');
      // Optimized: Extract first 1000 characters (reduced from 2000 for faster generation)
      const excerpt = content.substring(0, 1000).replace(/\d{2}:\d{2}\s*/g, '').trim();
      const title = file.replace(' - CompTIA Security+ SY0-701', '').replace(/\.txt$/, '');
      excerpts.push(`\n=== ${title} ===\n${excerpt}...`);
    }
    
    const result = excerpts.join('\n');
    transcriptCache.set(domain, result); // Cache for future requests
    return result;
  } catch (error) {
    console.warn('Could not load transcripts:', error);
    const emptyResult = '';
    transcriptCache.set(domain, emptyResult);
    return emptyResult;
  }
}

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
  correctAnswerIndex: number;
  explanation: string;
  examObjective: string;
  keywords: string[];
  studyNote?: string;
}

// Professor Messer's teaching key points for each domain
const professorMesserContent = {
  'general-security-concepts': `Key Teaching Points from Professor Messer's SY0-701 Course:
    
    Security Controls Categories:
    - Technical: OS controls, firewalls, anti-virus (implemented using systems)
    - Managerial: Security policies, SOPs (administrative controls)
    - Operational: Security guards, awareness programs (implemented by people)
    - Physical: Guard shacks, fences, locks, badge readers
    
    Security Control Types:
    - Preventive: Block access (firewall rules, door locks, security policies)
    - Deterrent: Discourage intrusion (splash screens, warning signs)
    - Detective: Identify and log intrusions (system logs, motion detectors)
    - Corrective: Apply control after detection (backups, incident policies)
    - Compensating: Alternative controls when existing ones insufficient
    - Directive: Direct towards compliance (policies, training, signs)
    
    CIA Triad:
    - Confidentiality: Encryption, access controls, 2FA to prevent disclosure
    - Integrity: Hashing, digital signatures, certificates to prevent modification
    - Availability: Redundancy, fault tolerance, patching for uptime
    
    Non-repudiation: Proof of integrity and origin using digital signatures with private/public key pairs
    
    AAA Framework: Authentication (who you are), Authorization (what you're allowed), Accounting (tracking actions)
    
    Zero Trust: Never trust, always verify - continuous authentication, least privilege access
    
    Change Management: Formal process for updates/modifications with approval, testing, documentation
    
    Cryptographic Solutions:
    - PKI: Symmetric (same key) vs Asymmetric (key pairs)
    - Hashing: MD5, SHA (data integrity verification)
    - Digital Signatures: Sign with private key, verify with public key
    - Certificates: X.509, Certificate Authorities, CRL/OCSP for revocation`,
    
  'threats-vulnerabilities-mitigations': `Key Teaching Points from Professor Messer's SY0-701 Course:
    
    Threat Actors:
    - Nation states: APTs, highly sophisticated, government-backed
    - Organized crime: Financial motivation, ransomware
    - Hacktivists: Political/social causes
    - Insider threats: Employees with access and knowledge
    - Shadow IT: Unauthorized systems/apps
    
    Attack Vectors:
    - Social Engineering: Phishing (email), smishing (SMS), vishing (voice), pretexting, impersonation
    - Messages: Malicious links, infected attachments
    - Removable media: USB drops, infected drives
    - Cloud vulnerabilities: Misconfigurations, shared responsibility gaps
    
    Common Vulnerabilities:
    - Memory injection: DLL injection, buffer overflow, race conditions
    - SQL injection: Unsanitized database queries
    - XSS: Cross-site scripting attacks
    - Zero-day: Unknown vulnerabilities, no patch available
    - Supply chain: Third-party vendor compromises
    
    Malware Types:
    - Virus: Requires human interaction to spread
    - Worm: Self-replicates across network
    - Trojan: Disguised as legitimate software
    - Ransomware: Encrypts data, demands payment
    - Spyware: Monitors and exfiltrates data
    
    Mitigation Techniques:
    - Network segmentation: VLANs, zero trust architecture
    - Patching: Regular updates, vulnerability management
    - Hardening: Disable unnecessary services, least functionality
    - EDR/XDR: Endpoint detection and response`,
    
  'security-architecture': `Key Teaching Points from Professor Messer's SY0-701 Course:
    
    Cloud Infrastructure Models:
    - IaaS: Infrastructure (servers, storage, network)
    - PaaS: Platform (development environment, no OS management)
    - SaaS: Software (applications, minimal admin)
    - Shared responsibility: Security duties split between provider and customer
    
    Secure Infrastructure:
    - Network segmentation: Physical/logical separation, micro-segmentation
    - Jump servers: Controlled access to secure zones
    - IDS/IPS: Signature-based and anomaly detection
    - VPN: Site-to-site, remote access, split tunnel vs full tunnel
    
    Firewall Types:
    - Packet filtering: Layer 3/4, basic allow/deny
    - Stateful: Tracks connection states
    - Application/Layer 7: Deep packet inspection, content filtering
    - NGFW: Next-gen with IPS, malware detection, application awareness
    
    Data Protection:
    - Data states: At rest (storage encryption), in transit (TLS/VPN), in use (processor encryption)
    - DLP: Data loss prevention - pattern matching, blocking transfers
    - Masking/tokenization: Hide sensitive data
    
    Resiliency & Recovery:
    - Redundancy: RAID, clustering, load balancing
    - Backups: Full, incremental, differential - 3-2-1 rule
    - MTTR/MTBF: Mean time to repair/failure
    - BCP/DRP: Business continuity and disaster recovery planning`,
    
  'security-operations': `Key Teaching Points from Professor Messer's SY0-701 Course:
    
    Hardening:
    - Disable unnecessary services and ports
    - Apply security baselines and templates
    - Remove default accounts, change default passwords
    - Enable host-based firewalls
    
    Vulnerability Management:
    - Scanning: Credentialed vs non-credentialed
    - CVSS scores: Common Vulnerability Scoring System
    - Remediation: Patching, compensating controls, accept risk
    - Threat intelligence: OSINT, commercial feeds, ISACs
    
    Security Monitoring:
    - SIEM: Security Information and Event Management - log aggregation, correlation
    - SOAR: Security Orchestration, Automation and Response
    - NetFlow/sFlow: Network traffic analysis
    - File integrity monitoring: Detect unauthorized changes
    
    Identity and Access Management:
    - Authentication factors: Something you know/have/are, somewhere you are
    - MFA: Multi-factor authentication mandatory for privileged accounts
    - SSO: Single sign-on with federation (SAML, OAuth)
    - PAM: Privileged access management - just-in-time access
    
    Incident Response Process:
    - Preparation: IR plan, tools, team roles
    - Identification: Detect and analyze incident
    - Containment: Isolate affected systems
    - Eradication: Remove threat
    - Recovery: Restore operations
    - Lessons learned: Post-incident review
    
    Digital Forensics:
    - Order of volatility: CPU cache > RAM > disk > backups
    - Chain of custody: Document evidence handling
    - Legal hold: Preserve data for litigation`,
    
  'security-program-management': `Key Teaching Points from Professor Messer's SY0-701 Course:
    
    Security Governance:
    - Security policies: High-level organizational directives
    - Standards: Mandatory requirements and specifications
    - Procedures: Detailed step-by-step instructions
    - Guidelines: Recommended practices (not mandatory)
    
    Risk Management:
    - Risk identification: Asset inventory, threat modeling
    - Risk analysis: Qualitative (low/medium/high) vs Quantitative (ALE, SLE, ARO)
    - Risk response: Accept, transfer (insurance), mitigate, avoid
    - Risk register: Centralized tracking of identified risks
    
    Third-Party Risk:
    - Vendor assessment: Security questionnaires, audits
    - SLA: Service Level Agreement - performance guarantees
    - MOU/MOA: Memorandum of Understanding/Agreement
    - BPA: Business Partnership Agreement
    - Supply chain security: Multi-tier vendor risks
    
    Compliance & Regulations:
    - GDPR: EU data privacy, consent, right to be forgotten
    - HIPAA: Healthcare data protection
    - PCI DSS: Payment card security standards
    - SOX: Financial reporting controls
    
    Audits & Assessments:
    - Internal: Self-assessment by organization
    - External: Third-party independent audit
    - Penetration testing: Known environment, unknown, partially known
    - Attestation: SOC 2 Type I (design) vs Type II (effectiveness)
    
    Security Awareness Training:
    - Phishing simulations and reporting
    - Data handling procedures
    - Password hygiene
    - Social engineering recognition`
};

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

  const messerContent = professorMesserContent[request.domain] || '';
  const transcriptExcerpts = loadTranscriptExcerpts(request.domain);

  const prompt = `Generate ${request.count} unique Security+ SY0-701 exam questions for the "${domain.name}" domain.

AUTHORITATIVE SOURCE - PROFESSOR MESSER'S SY0-701 COURSE MATERIAL:
${messerContent}

PROFESSOR MESSER'S VIDEO TRANSCRIPT EXCERPTS:
${transcriptExcerpts}

Use the above Professor Messer content AND video transcripts as your PRIMARY reference when creating questions. Questions should:
- Mirror Professor Messer's exact explanations and teaching style from his videos
- Use the same terminology and phrasing he uses in the transcripts
- Align with Professor Messer's teaching approach and terminology
- Test understanding of the specific concepts he emphasizes
- Use realistic scenarios that apply these concepts
- Follow his exam preparation guidance

REQUIREMENTS:
- Follow the official CompTIA Security+ SY0-701 exam format exactly
- Questions MUST be scenario-based with realistic workplace situations
- Each question should have exactly 4 multiple choice options (A, B, C, D)
- One correct answer with clear educational explanation
- Include relevant exam objective from: ${domain.objectives.join(', ')}
- Use subdomains from: ${domain.subdomains.join(', ')}
- Questions should test practical application, not just memorization
- Create completely new scenarios that haven't been used before

DOMAIN FOCUS: ${domain.name} (${domain.percentage}% of exam)

QUESTION QUALITY STANDARDS:
- Use Professor Messer's specific terminology and explanations
- Include distractors that test common misconceptions
- Explanations should teach the concept, not just state the answer
- Real-world scenarios that mirror actual Security+ exam questions

OUTPUT FORMAT: Return a JSON array with this exact structure:
{
  "questions": [
    {
      "subdomain": "specific subdomain name from Professor Messer's content",
      "scenario": "detailed workplace scenario description",
      "question": "clear, specific question based on the scenario",
      "options": ["concise answer", "concise answer", "concise answer", "concise answer"],
      "correctAnswerIndex": 0 | 1 | 2 | 3,
      "explanation": "clear educational explanation of why this answer is correct and why the other options are incorrect - do NOT mention Professor Messer or attribute information to him",
      "examObjective": "specific CompTIA objective from the list above",
      "keywords": ["keyword1", "keyword2", "keyword3"],
      "studyNote": "helpful study tip or memory aid - do NOT mention Professor Messer"
    }
  ]
}

CRITICAL REQUIREMENTS FOR OPTIONS:
- Do NOT include letter prefixes (A., B., C., D.) in the option text
- Options should be CONCISE - just the answer term/technology/concept itself
- Do NOT add explanations, descriptions, or additional context to options
- Examples of GOOD options: "Phishing", "TLS", "Firewall rule", "AES-256"
- Examples of BAD options: "Phishing; to steal credentials", "TLS (Transport Layer Security)", "Firewall rule; to block traffic"
- Save all explanations and context for the "explanation" field only

Generate high-quality Security+ SY0-701 exam preparation questions.`;

  try {
    const openaiClient = getOpenAIClient();
    const response = await openaiClient.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are an expert Security+ SY0-701 exam question generator. You have deep expertise in CompTIA SY0-701 exam objectives and create high-quality practice questions. Your questions test practical understanding using real-world scenarios, include clear educational explanations that reinforce learning, and follow the exact format students will see on the actual exam. When providing explanations, explain concepts directly without attributing information to any specific instructor or source."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" },
      temperature: 0.8,
      max_tokens: 8000 // Optimized for faster generation while maintaining quality
    });

    const result = JSON.parse(response.choices[0].message.content!);
    
    if (!result.questions || !Array.isArray(result.questions)) {
      throw new Error('Invalid response format from OpenAI');
    }

    // Log first question for debugging
    if (result.questions.length > 0) {
      console.log('[QuestionGen] Sample question from OpenAI:', JSON.stringify(result.questions[0], null, 2));
    }

    // Generate unique IDs and format questions
    const questions: Question[] = result.questions.map((q: GeneratedQuestionData, index: number) => {
      const domainPrefix = request.domain.split('-').map(word => word[0]).join('');
      const timestamp = Date.now();
      const id = `${domainPrefix}-gen-${timestamp}-${index}`;

      // Clean up options: remove any letter prefixes (A., B., C., D.) that OpenAI might have included
      const cleanOptions = q.options.map(option => 
        option.replace(/^[A-D][\.\)]\s*/, '').trim()
      );

      // Convert correctAnswerIndex (0-3) to letter (A-D)
      const answerLetters: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
      const answerIndex = Math.max(0, Math.min(3, q.correctAnswerIndex)); // Clamp to 0-3
      const answer = answerLetters[answerIndex];

      return {
        id,
        domain: request.domain,
        subdomain: q.subdomain,
        scenario: q.scenario,
        question: q.question,
        options: cleanOptions,
        answer,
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