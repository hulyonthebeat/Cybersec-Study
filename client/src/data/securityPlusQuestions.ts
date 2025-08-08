import { Question, SecurityDomain, DifficultyLevel } from '../types/securityPlus';

// Comprehensive Security+ SY0-701 Question Bank
export const securityPlusQuestions: Question[] = [
  // Domain 1: General Security Concepts (12%)
  {
    id: 'gsc-001',
    domain: 'general-security-concepts',
    subdomain: 'Security Controls',
    difficulty: 'basic',
    scenario: 'Your organization is implementing a new security framework and needs to categorize different types of security controls.',
    question: 'Which category of security control includes firewalls, antivirus software, and encryption systems?',
    options: [
      'Physical controls',
      'Technical controls', 
      'Administrative controls',
      'Operational controls'
    ],
    answer: 'B',
    explanation: 'Technical controls (also called logical controls) are implemented through technology and include firewalls, antivirus software, encryption, access control systems, and intrusion detection systems.',
    examObjective: '1.1 Compare and contrast various types of security controls',
    keywords: ['technical controls', 'logical controls', 'firewall', 'antivirus', 'encryption'],
    studyNote: 'Remember: Technical = Technology-based, Physical = Physical barriers, Administrative = Policies/procedures, Operational = Day-to-day operations'
  },
  {
    id: 'gsc-002',
    domain: 'general-security-concepts',
    subdomain: 'CIA Triad',
    difficulty: 'basic',
    scenario: 'A healthcare organization discovers that patient records were modified without authorization, compromising the trustworthiness of their medical database.',
    question: 'Which pillar of the CIA triad has been compromised in this scenario?',
    options: [
      'Confidentiality',
      'Integrity',
      'Availability', 
      'Non-repudiation'
    ],
    answer: 'B',
    explanation: 'Integrity ensures that data remains accurate and unaltered. When patient records are modified without authorization, the integrity of the data is compromised.',
    examObjective: '1.2 Summarize fundamental security concepts',
    keywords: ['CIA triad', 'integrity', 'data modification', 'unauthorized changes'],
    studyNote: 'CIA Triad: Confidentiality (data secrecy), Integrity (data accuracy), Availability (data accessibility)'
  },
  {
    id: 'gsc-003',
    domain: 'general-security-concepts',
    subdomain: 'Zero Trust',
    difficulty: 'intermediate',
    scenario: 'Your company is transitioning from a traditional perimeter-based security model to a Zero Trust architecture.',
    question: 'Which component of Zero Trust architecture is responsible for making real-time access decisions based on policy evaluation?',
    options: [
      'Policy Administrator (PA)',
      'Policy Engine (PE)',
      'Policy Enforcement Point (PEP)',
      'Subject/System'
    ],
    answer: 'B',
    explanation: 'The Policy Engine (PE) is the core component that makes access decisions by evaluating policies, trust algorithms, and external systems. It determines whether access should be granted or denied.',
    examObjective: '1.2 Summarize fundamental security concepts - Zero Trust',
    keywords: ['zero trust', 'policy engine', 'access decisions', 'policy evaluation'],
    studyNote: 'Zero Trust Components: PE (decides), PA (manages), PEP (enforces), Subject/System (requests access)'
  },
  {
    id: 'gsc-004',
    domain: 'general-security-concepts',
    subdomain: 'PKI',
    difficulty: 'advanced',
    scenario: 'Your organization needs to implement certificate validation for a web application that serves customers globally with varying network conditions.',
    question: 'What is the primary advantage of OCSP over Certificate Revocation Lists (CRLs) for certificate validation?',
    options: [
      'OCSP provides stronger encryption algorithms',
      'OCSP offers real-time certificate status checking',
      'OCSP requires less computational overhead',
      'OCSP works without internet connectivity'
    ],
    answer: 'B',
    explanation: 'OCSP (Online Certificate Status Protocol) provides real-time certificate status checking, unlike CRLs which are static lists that must be downloaded and may become outdated between updates.',
    examObjective: '1.4 Explain the importance of using appropriate cryptographic solutions',
    keywords: ['OCSP', 'CRL', 'certificate validation', 'real-time checking'],
    studyNote: 'OCSP vs CRL: OCSP = real-time queries, CRL = periodic downloads of revoked certificate lists'
  },

  // Domain 2: Threats, Vulnerabilities, and Mitigations (22%)
  {
    id: 'tvm-001',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Threat Actors',
    difficulty: 'basic',
    scenario: 'A company discovers that an employee has been selling confidential customer data to competitors for personal financial gain.',
    question: 'What type of threat actor best describes this scenario?',
    options: [
      'Nation-state actor',
      'Hacktivist',
      'Insider threat',
      'Organized crime'
    ],
    answer: 'C',
    explanation: 'An insider threat refers to a current or former employee, contractor, or business associate who has authorized access to an organization\'s systems and uses that access for unauthorized purposes.',
    examObjective: '2.1 Compare and contrast common threat actors and motivations',
    keywords: ['insider threat', 'employee', 'authorized access', 'financial gain'],
    studyNote: 'Insider threats are particularly dangerous because they already have legitimate access to systems and data'
  },
  {
    id: 'tvm-002',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Social Engineering',
    difficulty: 'basic',
    scenario: 'Employees receive phone calls from someone claiming to be from IT support, asking them to verify their passwords for a "system update."',
    question: 'What type of social engineering attack is being described?',
    options: [
      'Phishing',
      'Vishing',
      'Smishing',
      'Pretexting'
    ],
    answer: 'B',
    explanation: 'Vishing (voice phishing) involves using phone calls to trick victims into providing sensitive information. The attacker uses voice communication to impersonate a trusted entity.',
    examObjective: '2.2 Explain common threat vectors and attack surfaces',
    keywords: ['vishing', 'voice phishing', 'phone calls', 'impersonation'],
    studyNote: 'Remember: Phishing = email, Vishing = voice/phone, Smishing = SMS/text'
  },
  {
    id: 'tvm-003',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Malware',
    difficulty: 'intermediate',
    scenario: 'A security analyst discovers malware that encrypts files on infected systems and demands payment in cryptocurrency for the decryption key.',
    question: 'What type of malware attack is being described?',
    options: [
      'Trojan',
      'Ransomware',
      'Rootkit',
      'Logic bomb'
    ],
    answer: 'B',
    explanation: 'Ransomware encrypts victim files and demands payment (usually in cryptocurrency) for the decryption key. It\'s designed to extort money from victims.',
    examObjective: '2.4 Given a scenario, analyze indicators of malicious activity',
    keywords: ['ransomware', 'encryption', 'cryptocurrency', 'extortion'],
    studyNote: 'Ransomware types: Crypto-ransomware (encrypts files), Locker-ransomware (locks system access)'
  },
  {
    id: 'tvm-004',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Application Attacks',
    difficulty: 'advanced',
    scenario: 'A web application vulnerability allows an attacker to inject malicious scripts that execute in other users\' browsers when they view the compromised page.',
    question: 'What type of vulnerability is being exploited?',
    options: [
      'SQL injection',
      'Cross-Site Scripting (XSS)',
      'Cross-Site Request Forgery (CSRF)',
      'Directory traversal'
    ],
    answer: 'B',
    explanation: 'Cross-Site Scripting (XSS) allows attackers to inject malicious scripts into web pages viewed by other users. These scripts execute in the victim\'s browser context.',
    examObjective: '2.4 Given a scenario, analyze indicators of malicious activity',
    keywords: ['XSS', 'cross-site scripting', 'malicious scripts', 'browser execution'],
    studyNote: 'XSS Types: Reflected (non-persistent), Stored (persistent), DOM-based'
  },

  // Domain 3: Security Architecture (18%)
  {
    id: 'sa-001',
    domain: 'security-architecture',
    subdomain: 'Cloud Security',
    difficulty: 'basic',
    scenario: 'Your organization is migrating to a cloud environment and needs to understand the shared responsibility model.',
    question: 'In an Infrastructure as a Service (IaaS) model, who is typically responsible for securing the operating system?',
    options: [
      'Cloud service provider only',
      'Customer only',
      'Both cloud provider and customer',
      'Third-party security vendor'
    ],
    answer: 'B',
    explanation: 'In IaaS, the customer is responsible for securing the operating system, applications, and data, while the cloud provider secures the physical infrastructure and hypervisor.',
    examObjective: '3.1 Compare and contrast security implications of different architecture models',
    keywords: ['IaaS', 'shared responsibility', 'operating system', 'customer responsibility'],
    studyNote: 'Cloud Responsibility: IaaS = customer manages OS+, PaaS = customer manages apps+, SaaS = customer manages data+'
  },
  {
    id: 'sa-002',
    domain: 'security-architecture',
    subdomain: 'Network Security',
    difficulty: 'intermediate',
    scenario: 'A company wants to implement network segmentation to isolate critical servers from the general corporate network.',
    question: 'Which network security control would be most effective for creating logical separation between network segments?',
    options: [
      'Physical air gap',
      'VLAN (Virtual LAN)',
      'Network Access Control (NAC)',
      'Load balancer'
    ],
    answer: 'B',
    explanation: 'VLANs provide logical segmentation by creating separate broadcast domains within the same physical network infrastructure, effectively isolating traffic between segments.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['VLAN', 'network segmentation', 'logical separation', 'broadcast domains'],
    studyNote: 'Segmentation methods: Physical (separate hardware), Logical (VLANs, subnets), Software-defined'
  },
  {
    id: 'sa-003',
    domain: 'security-architecture',
    subdomain: 'Data Protection',
    difficulty: 'intermediate',
    scenario: 'A financial institution needs to protect sensitive customer data while maintaining the ability to perform analytics and reporting.',
    question: 'Which data protection technique would allow the organization to use the data for analytics while protecting individual privacy?',
    options: [
      'Data encryption',
      'Data masking',
      'Data tokenization',
      'Data compression'
    ],
    answer: 'B',
    explanation: 'Data masking replaces sensitive data with realistic but fictional data, preserving the data structure for analytics while protecting individual privacy.',
    examObjective: '3.3 Compare and contrast concepts and strategies to protect data',
    keywords: ['data masking', 'analytics', 'privacy protection', 'sensitive data'],
    studyNote: 'Data Protection: Masking (realistic fake data), Tokenization (random tokens), Encryption (scrambled data)'
  },

  // Domain 4: Security Operations (28%)
  {
    id: 'so-001',
    domain: 'security-operations',
    subdomain: 'Incident Response',
    difficulty: 'basic',
    scenario: 'Your organization has detected a potential security incident involving unauthorized access to customer data.',
    question: 'What should be the first step in the incident response process?',
    options: [
      'Eradicate the threat',
      'Identify and contain the incident',
      'Document lessons learned',
      'Notify law enforcement'
    ],
    answer: 'B',
    explanation: 'The first step in incident response is identification and containment to prevent further damage. This follows the NIST framework: Prepare, Identify, Contain, Eradicate, Recover, Lessons Learned.',
    examObjective: '4.8 Explain appropriate incident response activities',
    keywords: ['incident response', 'identification', 'containment', 'NIST framework'],
    studyNote: 'NIST IR Process: Preparation → Detection/Analysis → Containment/Eradication/Recovery → Post-Incident Activity'
  },
  {
    id: 'so-002',
    domain: 'security-operations',
    subdomain: 'Vulnerability Management',
    difficulty: 'intermediate',
    scenario: 'Your security team has identified multiple vulnerabilities through automated scanning and needs to prioritize remediation efforts.',
    question: 'Which scoring system is commonly used to prioritize vulnerabilities based on their severity?',
    options: [
      'Common Vulnerability Enumeration (CVE)',
      'Common Vulnerability Scoring System (CVSS)',
      'National Vulnerability Database (NVD)',
      'Security Content Automation Protocol (SCAP)'
    ],
    answer: 'B',
    explanation: 'CVSS (Common Vulnerability Scoring System) provides a standardized method for scoring the severity of vulnerabilities from 0-10, helping organizations prioritize remediation efforts.',
    examObjective: '4.3 Explain various activities associated with vulnerability management',
    keywords: ['CVSS', 'vulnerability scoring', 'prioritization', 'severity rating'],
    studyNote: 'CVSS Scores: 0.0-3.9 (Low), 4.0-6.9 (Medium), 7.0-8.9 (High), 9.0-10.0 (Critical)'
  },
  {
    id: 'so-003',
    domain: 'security-operations',
    subdomain: 'Security Monitoring',
    difficulty: 'advanced',
    scenario: 'A SOC analyst is investigating an alert about suspicious network traffic that shows signs of command and control communication.',
    question: 'Which type of analysis would be most effective for identifying the communication patterns and determining if this is malicious C2 traffic?',
    options: [
      'Static code analysis',
      'Behavioral analysis',
      'Signature-based detection',
      'Hash-based verification'
    ],
    answer: 'B',
    explanation: 'Behavioral analysis examines patterns and anomalies in network traffic, user behavior, or system activities to identify potentially malicious command and control communications that may not match known signatures.',
    examObjective: '4.7 Given a scenario, analyze and interpret output from security technologies',
    keywords: ['behavioral analysis', 'C2 communication', 'traffic patterns', 'anomaly detection'],
    studyNote: 'Detection Methods: Signature-based (known patterns), Behavioral (anomaly detection), Heuristic (rule-based)'
  },

  // Domain 5: Security Program Management and Oversight (20%)
  {
    id: 'spm-001',
    domain: 'security-program-management',
    subdomain: 'Risk Management',
    difficulty: 'basic',
    scenario: 'Your organization is conducting a risk assessment for a new software implementation project.',
    question: 'Which risk response strategy involves purchasing cybersecurity insurance to handle potential financial losses?',
    options: [
      'Risk avoidance',
      'Risk mitigation',
      'Risk transfer',
      'Risk acceptance'
    ],
    answer: 'C',
    explanation: 'Risk transfer involves shifting the financial impact of a risk to a third party, such as through insurance policies or outsourcing arrangements.',
    examObjective: '5.2 Explain elements of the risk management process',
    keywords: ['risk transfer', 'cybersecurity insurance', 'third party', 'financial impact'],
    studyNote: 'Risk Strategies: Avoid (eliminate), Mitigate (reduce), Transfer (shift to others), Accept (acknowledge)'
  },
  {
    id: 'spm-002',
    domain: 'security-program-management',
    subdomain: 'Compliance',
    difficulty: 'intermediate',
    scenario: 'A healthcare organization must ensure compliance with regulations protecting patient health information.',
    question: 'Which regulation primarily governs the protection of protected health information (PHI) in the United States?',
    options: [
      'GDPR (General Data Protection Regulation)',
      'HIPAA (Health Insurance Portability and Accountability Act)',
      'SOX (Sarbanes-Oxley Act)',
      'FERPA (Family Educational Rights and Privacy Act)'
    ],
    answer: 'B',
    explanation: 'HIPAA establishes standards for protecting protected health information (PHI) and governs how healthcare organizations must handle, store, and transmit patient data.',
    examObjective: '5.4 Summarize elements of effective security compliance',
    keywords: ['HIPAA', 'PHI', 'protected health information', 'healthcare compliance'],
    studyNote: 'Key Regulations: HIPAA (healthcare), GDPR (EU privacy), SOX (financial), FERPA (education)'
  },
  {
    id: 'spm-003',
    domain: 'security-program-management',
    subdomain: 'Security Awareness',
    difficulty: 'intermediate',
    scenario: 'Your organization wants to measure the effectiveness of its security awareness training program.',
    question: 'Which method would be most effective for testing employees\' ability to recognize and respond to phishing attempts?',
    options: [
      'Written examinations',
      'Simulated phishing campaigns',
      'Security policy reviews',
      'Compliance audits'
    ],
    answer: 'B',
    explanation: 'Simulated phishing campaigns provide practical, real-world testing of employees\' ability to recognize and properly respond to phishing attempts, offering measurable results.',
    examObjective: '5.6 Given a scenario, implement security awareness practices',
    keywords: ['phishing simulation', 'security awareness', 'training effectiveness', 'practical testing'],
    studyNote: 'Awareness Testing: Simulations (practical), Assessments (knowledge), Metrics (behavior tracking)'
  }
];

// Domain metadata for the Security+ exam
export const securityDomains = {
  'general-security-concepts': {
    name: 'General Security Concepts',
    percentage: 12,
    description: 'Fundamental security principles, controls, and concepts',
    subdomains: ['Security Controls', 'CIA Triad', 'AAA', 'Zero Trust', 'Cryptography']
  },
  'threats-vulnerabilities-mitigations': {
    name: 'Threats, Vulnerabilities, and Mitigations',
    percentage: 22,
    description: 'Threat actors, attack vectors, vulnerabilities, and protective measures',
    subdomains: ['Threat Actors', 'Attack Vectors', 'Vulnerabilities', 'Malware', 'Mitigation Techniques']
  },
  'security-architecture': {
    name: 'Security Architecture',
    percentage: 18,
    description: 'Architecture models, infrastructure security, and data protection',
    subdomains: ['Architecture Models', 'Infrastructure Security', 'Data Protection', 'Resilience']
  },
  'security-operations': {
    name: 'Security Operations',
    percentage: 28,
    description: 'Security techniques, monitoring, incident response, and forensics',
    subdomains: ['Security Techniques', 'Asset Management', 'Vulnerability Management', 'Monitoring', 'Incident Response']
  },
  'security-program-management': {
    name: 'Security Program Management and Oversight',
    percentage: 20,
    description: 'Governance, risk management, compliance, and security awareness',
    subdomains: ['Governance', 'Risk Management', 'Third-party Risk', 'Compliance', 'Audits', 'Security Awareness']
  }
} as const;

export const difficultyLevels = {
  basic: {
    name: 'Basic',
    description: 'Foundational concepts and terminology',
    color: 'text-green-400'
  },
  intermediate: {
    name: 'Intermediate', 
    description: 'Applied knowledge and scenario-based questions',
    color: 'text-yellow-400'
  },
  advanced: {
    name: 'Advanced',
    description: 'Complex scenarios and expert-level analysis',
    color: 'text-red-400'
  }
} as const;