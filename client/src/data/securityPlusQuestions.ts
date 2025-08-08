import { Question, SecurityDomain } from '../types/securityPlus';

// Comprehensive Security+ SY0-701 Question Bank
export const securityPlusQuestions: Question[] = [
  // Domain 1: General Security Concepts (12%)
  {
    id: 'gsc-001',
    domain: 'general-security-concepts',
    subdomain: 'Security Controls',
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
    scenario: 'Your organization needs to implement certificate validation for a web application that serves customers globally with varying network conditions.',
    question: 'What is the primary advantage of OCSP over Certificate Revocation Lists (CRLs) for certificate validation?',
    options: [
      'OCSP provides stronger encryption algorithms',
      'OCSP offers real-time certificate status checking',
      'OCSP requires less computational overhead',
      'OCSP works without internet connectivity'
    ],
    answer: 'B',
    explanation: 'OCSP (Online Certificate Status Protocol) provides real-time certificate status checking, allowing immediate verification of whether a certificate is valid, revoked, or suspended, unlike CRLs which are updated periodically.',
    examObjective: '1.4 Explain the importance of using appropriate cryptographic solutions - PKI',
    keywords: ['OCSP', 'CRL', 'certificate revocation', 'real-time validation', 'PKI'],
    studyNote: 'OCSP vs CRL: OCSP = real-time queries, CRL = periodic downloads of revoked certificates'
  },

  // Domain 2: Threats, Vulnerabilities, and Mitigations (22%)
  {
    id: 'tvm-001',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Social Engineering',
    scenario: 'An employee receives a phone call from someone claiming to be from IT support, asking for their password to "update the system" immediately.',
    question: 'This scenario is an example of which type of social engineering attack?',
    options: [
      'Phishing',
      'Vishing',
      'Smishing',
      'Whaling'
    ],
    answer: 'B',
    explanation: 'Vishing (voice phishing) is a social engineering attack conducted over the phone where attackers impersonate legitimate entities to trick victims into revealing sensitive information.',
    examObjective: '2.2 Explain common threat vectors and attack surfaces',
    keywords: ['vishing', 'voice phishing', 'social engineering', 'phone attacks'],
    studyNote: 'Social Engineering Types: Phishing (email), Vishing (voice/phone), Smishing (SMS), Whaling (targeting executives)'
  },
  {
    id: 'tvm-002',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Malware',
    scenario: 'Security analysts discover that a malicious program has infected multiple workstations and is spreading through network shares while encrypting files and demanding payment.',
    question: 'What type of malware combines self-replication capabilities with file encryption for monetary gain?',
    options: [
      'Virus',
      'Worm', 
      'Ransomware',
      'Trojan'
    ],
    answer: 'C',
    explanation: 'Ransomware is malware that encrypts files and demands payment for decryption. When it also has self-replication capabilities (spreading through networks), it becomes a particularly dangerous threat.',
    examObjective: '2.3 Explain various types of vulnerabilities',
    keywords: ['ransomware', 'encryption', 'malware', 'self-replication', 'monetary demand'],
    studyNote: 'Malware Types: Virus (needs host), Worm (self-replicating), Ransomware (encrypts for payment), Trojan (disguised)'
  },
  {
    id: 'tvm-003',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Application Attacks',
    scenario: 'A web application accepts user input for a search function. An attacker enters "1\' OR \'1\'=\'1" in the search field, causing the application to return all database records.',
    question: 'What type of attack is being demonstrated in this scenario?',
    options: [
      'Cross-Site Scripting (XSS)',
      'SQL Injection',
      'Cross-Site Request Forgery (CSRF)',
      'Command Injection'
    ],
    answer: 'B',
    explanation: 'SQL Injection occurs when attackers insert malicious SQL code into application inputs. The input "1\' OR \'1\'=\'1" is a classic SQL injection payload that makes the WHERE clause always true, returning all records.',
    examObjective: '2.3 Explain various types of vulnerabilities - Application vulnerabilities',
    keywords: ['SQL injection', 'database attack', 'malicious input', 'application vulnerability'],
    studyNote: 'Common App Attacks: SQL Injection (database), XSS (client-side scripts), CSRF (unauthorized requests), Command Injection (OS commands)'
  },
  {
    id: 'tvm-004',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Network Attacks',
    scenario: 'An attacker positions themselves between a client and server, intercepting and potentially modifying communications without either party knowing.',
    question: 'This attack scenario describes which type of network-based attack?',
    options: [
      'Denial of Service (DoS)',
      'Man-in-the-Middle (MitM)',
      'ARP Spoofing',
      'DNS Poisoning'
    ],
    answer: 'B',
    explanation: 'A Man-in-the-Middle (MitM) attack occurs when an attacker secretly positions themselves between two communicating parties to intercept, monitor, and potentially modify their communications.',
    examObjective: '2.3 Explain various types of vulnerabilities - Network vulnerabilities',
    keywords: ['man-in-the-middle', 'MitM', 'interception', 'network attack', 'communication compromise'],
    studyNote: 'Network Attacks: MitM (intercepts communication), DoS (disrupts availability), ARP Spoofing (MAC address attacks), DNS Poisoning (DNS redirection)'
  },

  // Domain 3: Security Architecture (18%)
  {
    id: 'sa-001',
    domain: 'security-architecture',
    subdomain: 'Network Security',
    scenario: 'Your organization wants to implement network segmentation to isolate critical servers from general user workstations while maintaining necessary communications.',
    question: 'Which network security solution would best accomplish this goal?',
    options: [
      'VPN concentrator',
      'VLAN implementation',
      'Load balancer',
      'Proxy server'
    ],
    answer: 'B',
    explanation: 'VLANs (Virtual Local Area Networks) provide network segmentation by creating logical separate networks within the same physical infrastructure, allowing isolation of critical servers while controlling inter-VLAN communications.',
    examObjective: '3.1 Compare and contrast security implications of different architecture models',
    keywords: ['VLAN', 'network segmentation', 'isolation', 'virtual networks'],
    studyNote: 'Network Segmentation: VLANs (logical separation), Subnets (IP-based), DMZ (perimeter zone), Zero Trust (verify everything)'
  },
  {
    id: 'sa-002',
    domain: 'security-architecture',
    subdomain: 'Cloud Security',
    scenario: 'A company is migrating to the cloud and needs to understand their security responsibilities versus the cloud provider\'s responsibilities.',
    question: 'In the Infrastructure as a Service (IaaS) model, which component is typically the customer\'s responsibility to secure?',
    options: [
      'Physical datacenter security',
      'Hypervisor security',
      'Operating system patches',
      'Network infrastructure hardware'
    ],
    answer: 'C',
    explanation: 'In IaaS, the customer is responsible for securing the operating system, including patches, configurations, and everything above the OS layer. The cloud provider handles physical security, hypervisor, and network hardware.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['IaaS', 'shared responsibility', 'cloud security', 'operating system', 'customer responsibility'],
    studyNote: 'Cloud Responsibility: IaaS (customer: OS+), PaaS (customer: apps+), SaaS (customer: data+users)'
  },
  {
    id: 'sa-003',
    domain: 'security-architecture',
    subdomain: 'Secure Communications',
    scenario: 'Remote employees need secure access to internal company resources over the internet. The solution should provide encryption and authentication.',
    question: 'Which technology would best provide secure remote access to internal network resources?',
    options: [
      'SSH tunnel',
      'VPN (Virtual Private Network)',
      'SSL/TLS proxy',
      'Port forwarding'
    ],
    answer: 'B',
    explanation: 'VPN (Virtual Private Network) provides secure remote access by creating an encrypted tunnel over the internet, offering both encryption and authentication for accessing internal network resources.',
    examObjective: '3.3 Compare and contrast concepts and strategies to protect data',
    keywords: ['VPN', 'remote access', 'encryption', 'tunnel', 'secure communications'],
    studyNote: 'Remote Access: VPN (full network access), SSH (terminal access), RDP (desktop access), Web-based (browser access)'
  },
  {
    id: 'sa-004',
    domain: 'security-architecture',
    subdomain: 'Identity Management',
    scenario: 'An organization with multiple applications wants to enable users to authenticate once and access all authorized applications without re-entering credentials.',
    question: 'Which identity management solution would best address this requirement?',
    options: [
      'Multi-factor Authentication (MFA)',
      'Single Sign-On (SSO)',
      'Privileged Access Management (PAM)',
      'Role-Based Access Control (RBAC)'
    ],
    answer: 'B',
    explanation: 'Single Sign-On (SSO) allows users to authenticate once and gain access to multiple applications without having to enter credentials repeatedly for each application.',
    examObjective: '3.8 Given a scenario, implement authentication and authorization solutions',
    keywords: ['SSO', 'single sign-on', 'authentication', 'multiple applications', 'user experience'],
    studyNote: 'Identity Solutions: SSO (one login for all), MFA (multiple factors), PAM (privileged accounts), RBAC (role-based permissions)'
  },

  // Domain 4: Security Operations (28%)
  {
    id: 'so-001',
    domain: 'security-operations',
    subdomain: 'Incident Response',
    scenario: 'A security analyst discovers suspicious network traffic indicating a potential breach. The incident response team needs to follow proper procedures.',
    question: 'According to NIST guidelines, what is the first step in the incident response process?',
    options: [
      'Detection and Analysis',
      'Preparation', 
      'Containment, Eradication, and Recovery',
      'Post-Incident Activity'
    ],
    answer: 'B',
    explanation: 'According to NIST SP 800-61, Preparation is the first phase of incident response. This involves establishing policies, procedures, training staff, and preparing tools before incidents occur.',
    examObjective: '4.2 Explain the importance of applicable regulations, standards, or frameworks',
    keywords: ['NIST', 'incident response', 'preparation', 'IR process', 'cybersecurity framework'],
    studyNote: 'NIST IR Process: 1) Preparation, 2) Detection & Analysis, 3) Containment/Eradication/Recovery, 4) Post-Incident Activity'
  },
  {
    id: 'so-002',
    domain: 'security-operations',
    subdomain: 'SIEM',
    scenario: 'A Security Information and Event Management (SIEM) system is generating alerts about failed login attempts from multiple IP addresses targeting administrative accounts.',
    question: 'This pattern of alerts most likely indicates which type of attack?',
    options: [
      'Distributed Denial of Service (DDoS)',
      'Brute force attack',
      'SQL injection',
      'Cross-site scripting'
    ],
    answer: 'B',
    explanation: 'Multiple failed login attempts from different IP addresses targeting administrative accounts is characteristic of a brute force attack, where attackers attempt to guess passwords through repeated login attempts.',
    examObjective: '4.3 Explain the importance of proactive threat hunting',
    keywords: ['brute force', 'failed logins', 'SIEM', 'multiple IPs', 'administrative accounts'],
    studyNote: 'Attack Patterns: Brute force (repeated attempts), DDoS (overwhelm resources), SQL injection (database attacks), XSS (client scripts)'
  },
  {
    id: 'so-003',
    domain: 'security-operations',
    subdomain: 'Vulnerability Management',
    scenario: 'During a vulnerability scan, critical vulnerabilities are discovered on production servers that support business-critical applications.',
    question: 'What should be the immediate priority when addressing these critical vulnerabilities?',
    options: [
      'Apply patches immediately without testing',
      'Assess risk and prioritize based on business impact',
      'Wait for the next maintenance window',
      'Document the vulnerabilities for future reference'
    ],
    answer: 'B',
    explanation: 'Critical vulnerabilities require immediate attention, but patches should be prioritized based on risk assessment and business impact. This ensures the most critical systems are protected first while considering operational requirements.',
    examObjective: '4.1 Given a scenario, apply common security techniques to computing resources',
    keywords: ['vulnerability management', 'critical vulnerabilities', 'risk assessment', 'business impact', 'prioritization'],
    studyNote: 'Vulnerability Priority: Critical (immediate), High (urgent), Medium (scheduled), Low (planned maintenance)'
  },
  {
    id: 'so-004',
    domain: 'security-operations',
    subdomain: 'Digital Forensics',
    scenario: 'A security incident requires forensic investigation. The team needs to ensure evidence integrity throughout the investigation process.',
    question: 'Which forensic principle ensures that evidence has not been altered during collection and analysis?',
    options: [
      'Chain of custody',
      'Data acquisition',
      'Timeline analysis',
      'Hash verification'
    ],
    answer: 'D',
    explanation: 'Hash verification ensures evidence integrity by creating cryptographic hashes of evidence before and after collection/analysis. If hashes match, it proves the evidence hasn\'t been altered.',
    examObjective: '4.5 Explain the key aspects of digital forensics',
    keywords: ['digital forensics', 'evidence integrity', 'hash verification', 'cryptographic hash', 'investigation'],
    studyNote: 'Forensic Principles: Hash verification (integrity), Chain of custody (handling record), Acquisition (bit-by-bit copy), Analysis (examine evidence)'
  },

  // Domain 5: Security Program Management (14%)
  {
    id: 'spm-001',
    domain: 'security-program-management',
    subdomain: 'Risk Management',
    scenario: 'An organization is conducting a risk assessment and has identified a threat that could cost $500,000 in damages with a 20% likelihood of occurring annually.',
    question: 'What is the Annual Loss Expectancy (ALE) for this identified risk?',
    options: [
      '$50,000',
      '$100,000',
      '$250,000',
      '$500,000'
    ],
    answer: 'B',
    explanation: 'ALE (Annual Loss Expectancy) = SLE (Single Loss Expectancy) × ARO (Annual Rate of Occurrence). ALE = $500,000 × 0.20 = $100,000.',
    examObjective: '5.1 Summarize elements of effective security governance',
    keywords: ['ALE', 'risk assessment', 'annual loss expectancy', 'SLE', 'ARO'],
    studyNote: 'Risk Formulas: ALE = SLE × ARO, SLE = Asset Value × Exposure Factor, ARO = Annual Rate of Occurrence'
  },
  {
    id: 'spm-002',
    domain: 'security-program-management',
    subdomain: 'Privacy',
    scenario: 'A company operating in Europe collects personal data from EU citizens for their online services and needs to comply with data protection regulations.',
    question: 'Under GDPR, what is the maximum time frame for notifying supervisory authorities of a personal data breach?',
    options: [
      '24 hours',
      '48 hours',
      '72 hours',
      '7 days'
    ],
    answer: 'C',
    explanation: 'Under GDPR (General Data Protection Regulation), organizations must notify the relevant supervisory authority of a personal data breach within 72 hours of becoming aware of the breach.',
    examObjective: '5.4 Summarize risk management processes and concepts',
    keywords: ['GDPR', 'data breach notification', '72 hours', 'supervisory authority', 'personal data'],
    studyNote: 'GDPR Timelines: 72 hours (authority notification), Individual notification (without undue delay if high risk)'
  },
  {
    id: 'spm-003',
    domain: 'security-program-management',
    subdomain: 'Business Continuity',
    scenario: 'A company is developing a business continuity plan and needs to determine the maximum acceptable downtime for critical business systems.',
    question: 'Which metric defines the maximum acceptable period that a business process can be unavailable?',
    options: [
      'Recovery Time Objective (RTO)',
      'Recovery Point Objective (RPO)',
      'Mean Time to Repair (MTTR)',
      'Mean Time Between Failures (MTBF)'
    ],
    answer: 'A',
    explanation: 'Recovery Time Objective (RTO) defines the maximum acceptable time period within which a business process must be restored after a disaster to avoid unacceptable consequences.',
    examObjective: '5.3 Explain types and purposes of audits and assessments',
    keywords: ['RTO', 'recovery time objective', 'business continuity', 'maximum downtime', 'disaster recovery'],
    studyNote: 'BC Metrics: RTO (max downtime), RPO (max data loss), MTTR (repair time), MTBF (failure frequency)'
  },
  {
    id: 'spm-004',
    domain: 'security-program-management',
    subdomain: 'Third-party Risk',
    scenario: 'An organization is evaluating a cloud service provider and needs to assess the vendor\'s security practices and compliance status.',
    question: 'Which type of audit report provides information about a service organization\'s controls relevant to security, availability, and confidentiality?',
    options: [
      'SOC 1 Type I',
      'SOC 1 Type II',
      'SOC 2 Type I',
      'SOC 2 Type II'
    ],
    answer: 'D',
    explanation: 'SOC 2 Type II reports evaluate a service organization\'s controls related to security, availability, processing integrity, confidentiality, and privacy over a period of time (typically 6-12 months).',
    examObjective: '5.2 Explain elements of the risk management process',
    keywords: ['SOC 2', 'Type II', 'service organization controls', 'third-party assessment', 'vendor risk'],
    studyNote: 'SOC Reports: SOC 1 (financial controls), SOC 2 (security controls), Type I (point in time), Type II (over time)'
  }
];

// Domain information for the application
export const securityDomains = {
  'general-security-concepts': {
    name: 'General Security Concepts',
    percentage: 12,
    description: 'Fundamental security principles, controls, and frameworks',
    subdomains: ['Security Controls', 'CIA Triad', 'Zero Trust', 'PKI', 'Authentication']
  },
  'threats-vulnerabilities-mitigations': {
    name: 'Threats, Vulnerabilities, and Mitigations', 
    percentage: 22,
    description: 'Attack types, threat vectors, and defensive strategies',
    subdomains: ['Social Engineering', 'Malware', 'Application Attacks', 'Network Attacks', 'Indicators of Compromise']
  },
  'security-architecture': {
    name: 'Security Architecture',
    percentage: 18, 
    description: 'Secure design principles and implementation strategies',
    subdomains: ['Network Security', 'Cloud Security', 'Secure Communications', 'Identity Management', 'Embedded Systems']
  },
  'security-operations': {
    name: 'Security Operations',
    percentage: 28,
    description: 'Monitoring, incident response, and operational security',
    subdomains: ['Incident Response', 'SIEM', 'Vulnerability Management', 'Digital Forensics', 'Automation']
  },
  'security-program-management': {
    name: 'Security Program Management',
    percentage: 14,
    description: 'Governance, risk management, and compliance',
    subdomains: ['Risk Management', 'Privacy', 'Business Continuity', 'Third-party Risk', 'Audits']
  }
} as const;