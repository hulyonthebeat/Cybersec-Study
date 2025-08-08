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
  },

  // Additional Domain 1: General Security Concepts Questions
  {
    id: 'gsc-005',
    domain: 'general-security-concepts',
    subdomain: 'Authentication',
    scenario: 'A financial institution is implementing a new authentication system that requires users to provide something they know, something they have, and something they are.',
    question: 'This authentication approach represents which security concept?',
    options: [
      'Single Sign-On (SSO)',
      'Multi-factor Authentication (MFA)',
      'Privileged Access Management (PAM)',
      'Identity Federation'
    ],
    answer: 'B',
    explanation: 'Multi-factor Authentication (MFA) requires multiple authentication factors from different categories: knowledge (something you know), possession (something you have), and inherence (something you are).',
    examObjective: '1.2 Summarize fundamental security concepts',
    keywords: ['MFA', 'multi-factor authentication', 'something you know', 'something you have', 'something you are'],
    studyNote: 'MFA Factors: Knowledge (passwords), Possession (tokens/cards), Inherence (biometrics), Location, Behavior'
  },
  {
    id: 'gsc-006',
    domain: 'general-security-concepts',
    subdomain: 'Security Controls',
    scenario: 'A company has security guards at the entrance, locks on doors, and security cameras throughout the facility.',
    question: 'These measures are examples of which type of security control?',
    options: [
      'Administrative controls',
      'Technical controls',
      'Physical controls',
      'Operational controls'
    ],
    answer: 'C',
    explanation: 'Physical controls are tangible security measures that protect physical assets and facilities, including guards, locks, cameras, fences, and access gates.',
    examObjective: '1.1 Compare and contrast various types of security controls',
    keywords: ['physical controls', 'security guards', 'locks', 'cameras', 'facility security'],
    studyNote: 'Physical Controls: Guards, locks, cameras, fences, mantraps, bollards, lighting'
  },
  {
    id: 'gsc-007',
    domain: 'general-security-concepts',
    subdomain: 'Non-repudiation',
    scenario: 'An organization needs to ensure that users cannot deny having sent an email or performed a transaction in their system.',
    question: 'Which security principle addresses this requirement?',
    options: [
      'Confidentiality',
      'Integrity',
      'Availability',
      'Non-repudiation'
    ],
    answer: 'D',
    explanation: 'Non-repudiation ensures that a party cannot deny the authenticity of their signature on a document or sending a message. Digital signatures and audit logs support non-repudiation.',
    examObjective: '1.2 Summarize fundamental security concepts',
    keywords: ['non-repudiation', 'digital signatures', 'audit logs', 'authentication', 'accountability'],
    studyNote: 'Non-repudiation prevents denial of actions through digital signatures, timestamps, and comprehensive logging'
  },
  {
    id: 'gsc-008',
    domain: 'general-security-concepts',
    subdomain: 'Cryptography',
    scenario: 'A secure messaging application uses a cryptographic method where the same key is used for both encryption and decryption.',
    question: 'What type of cryptographic algorithm is being used?',
    options: [
      'Asymmetric encryption',
      'Symmetric encryption',
      'Hashing algorithm',
      'Digital signature'
    ],
    answer: 'B',
    explanation: 'Symmetric encryption uses the same key for both encryption and decryption. It\'s faster than asymmetric but requires secure key distribution.',
    examObjective: '1.4 Explain the importance of using appropriate cryptographic solutions',
    keywords: ['symmetric encryption', 'same key', 'encryption', 'decryption', 'cryptography'],
    studyNote: 'Symmetric: Same key for encrypt/decrypt (fast), Asymmetric: Different keys (secure but slower)'
  },

  // Additional Domain 2: Threats, Vulnerabilities, and Mitigations Questions
  {
    id: 'tvm-005',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Password Attacks',
    scenario: 'An attacker has obtained a list of hashed passwords from a compromised database and is using a pre-computed table of hash values to quickly find matching passwords.',
    question: 'What type of attack is being described?',
    options: [
      'Dictionary attack',
      'Brute force attack',
      'Rainbow table attack',
      'Credential stuffing'
    ],
    answer: 'C',
    explanation: 'A rainbow table attack uses pre-computed tables of hash values for common passwords to quickly reverse hash functions and find original passwords.',
    examObjective: '2.3 Explain various types of vulnerabilities',
    keywords: ['rainbow table', 'hash values', 'pre-computed', 'password attack', 'hash reversal'],
    studyNote: 'Password Attacks: Dictionary (wordlist), Brute force (all combinations), Rainbow table (pre-computed hashes), Credential stuffing (reused passwords)'
  },
  {
    id: 'tvm-006',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Wireless Attacks',
    scenario: 'An attacker sets up a rogue wireless access point with the same SSID as a legitimate corporate network to intercept user credentials.',
    question: 'This attack is commonly known as a:',
    options: [
      'WPS attack',
      'Evil twin attack',
      'Deauthentication attack',
      'WEP cracking'
    ],
    answer: 'B',
    explanation: 'An evil twin attack involves creating a rogue access point that mimics a legitimate network to trick users into connecting and potentially revealing credentials.',
    examObjective: '2.3 Explain various types of vulnerabilities',
    keywords: ['evil twin', 'rogue access point', 'SSID', 'wireless attack', 'credential theft'],
    studyNote: 'Wireless Attacks: Evil twin (fake AP), Deauth (disconnect users), WPS (PIN attack), WEP cracking (weak encryption)'
  },
  {
    id: 'tvm-007',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'IoT Vulnerabilities',
    scenario: 'A smart thermostat in a corporate building has default credentials that were never changed and lacks encryption for data transmission.',
    question: 'Which IoT security issue is primarily demonstrated in this scenario?',
    options: [
      'Insufficient access controls',
      'Weak default configurations',
      'Lack of secure communication',
      'Inadequate device management'
    ],
    answer: 'B',
    explanation: 'Weak default configurations, including unchanged default credentials and lack of encryption, are common IoT vulnerabilities that create security risks.',
    examObjective: '2.3 Explain various types of vulnerabilities',
    keywords: ['IoT vulnerabilities', 'default credentials', 'weak configuration', 'smart devices', 'encryption'],
    studyNote: 'IoT Issues: Default credentials, weak encryption, poor update mechanisms, insufficient access controls'
  },
  {
    id: 'tvm-008',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Supply Chain Attacks',
    scenario: 'A software company discovers that a third-party library they use in their application contains malicious code that was inserted during the development process.',
    question: 'This scenario describes which type of attack?',
    options: [
      'Watering hole attack',
      'Supply chain attack',
      'Insider threat',
      'Advanced persistent threat'
    ],
    answer: 'B',
    explanation: 'A supply chain attack occurs when attackers compromise software or hardware during the development or distribution process, affecting downstream users.',
    examObjective: '2.1 Explain the importance of threat data and intelligence',
    keywords: ['supply chain attack', 'third-party library', 'malicious code', 'development process', 'compromise'],
    studyNote: 'Supply Chain: Attacks on development/distribution process, affects multiple downstream targets, hard to detect'
  },

  // Additional Domain 3: Security Architecture Questions
  {
    id: 'sa-005',
    domain: 'security-architecture',
    subdomain: 'Network Segmentation',
    scenario: 'A hospital wants to separate their medical devices network from the administrative network while still allowing necessary communication between specific systems.',
    question: 'Which network security approach would best accomplish this goal?',
    options: [
      'Air gapping',
      'Micro-segmentation',
      'DMZ implementation',
      'NAT configuration'
    ],
    answer: 'B',
    explanation: 'Micro-segmentation creates fine-grained security zones within a network, allowing specific traffic flows while isolating different types of systems and data.',
    examObjective: '3.1 Compare and contrast security implications of different architecture models',
    keywords: ['micro-segmentation', 'network isolation', 'medical devices', 'granular control', 'security zones'],
    studyNote: 'Segmentation: Micro (granular), VLANs (logical), DMZ (perimeter), Air gap (complete isolation)'
  },
  {
    id: 'sa-006',
    domain: 'security-architecture',
    subdomain: 'Secure Protocols',
    scenario: 'A company needs to securely transfer files between offices over the internet. The solution must provide encryption and authentication.',
    question: 'Which protocol would best meet these requirements?',
    options: [
      'FTP',
      'TFTP',
      'SFTP',
      'HTTP'
    ],
    answer: 'C',
    explanation: 'SFTP (SSH File Transfer Protocol) provides secure file transfer with encryption and authentication, unlike FTP which transmits data in plaintext.',
    examObjective: '3.1 Compare and contrast security implications of different architecture models',
    keywords: ['SFTP', 'secure file transfer', 'encryption', 'authentication', 'SSH'],
    studyNote: 'Secure Protocols: SFTP (SSH-based), FTPS (TLS-based), SCP (SSH copy), vs insecure FTP/TFTP'
  },
  {
    id: 'sa-007',
    domain: 'security-architecture',
    subdomain: 'Load Balancing',
    scenario: 'An e-commerce website needs to distribute incoming traffic across multiple web servers while maintaining user session information.',
    question: 'Which load balancing method would best preserve user sessions?',
    options: [
      'Round-robin',
      'Least connections',
      'Sticky sessions',
      'Weighted distribution'
    ],
    answer: 'C',
    explanation: 'Sticky sessions (session persistence) ensure that a user\'s requests are consistently directed to the same server, maintaining session state.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['sticky sessions', 'session persistence', 'load balancing', 'user sessions', 'state management'],
    studyNote: 'Load Balancing: Round-robin (equal), Least connections (efficiency), Sticky (session persistence), Weighted (capacity-based)'
  },
  {
    id: 'sa-008',
    domain: 'security-architecture',
    subdomain: 'Containerization',
    scenario: 'A development team is using containers for application deployment and needs to ensure proper security isolation between containers.',
    question: 'Which container security practice is most important for isolation?',
    options: [
      'Running containers as root',
      'Using namespace isolation',
      'Sharing volumes between containers',
      'Disabling container logging'
    ],
    answer: 'B',
    explanation: 'Namespace isolation provides security boundaries between containers, preventing them from accessing each other\'s processes, networks, and file systems.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['namespace isolation', 'container security', 'process isolation', 'security boundaries', 'containerization'],
    studyNote: 'Container Security: Namespace isolation, least privilege, image scanning, runtime protection'
  },

  // Additional Domain 4: Security Operations Questions
  {
    id: 'so-005',
    domain: 'security-operations',
    subdomain: 'Log Analysis',
    scenario: 'A security analyst notices multiple failed login attempts from different IP addresses followed by successful logins from those same addresses within minutes.',
    question: 'This pattern most likely indicates which type of attack?',
    options: [
      'Password spraying',
      'Credential stuffing',
      'Dictionary attack',
      'Pass-the-hash attack'
    ],
    answer: 'B',
    explanation: 'Credential stuffing involves using lists of compromised username/password pairs across multiple sites. The pattern of failures followed by successes from the same IPs suggests automated credential testing.',
    examObjective: '4.3 Explain the importance of proactive threat hunting',
    keywords: ['credential stuffing', 'failed logins', 'multiple IPs', 'automated attack', 'compromised credentials'],
    studyNote: 'Attack Patterns: Credential stuffing (reused passwords), Password spraying (common passwords), Dictionary (wordlist), Brute force (all combinations)'
  },
  {
    id: 'so-006',
    domain: 'security-operations',
    subdomain: 'Backup and Recovery',
    scenario: 'A company implements the 3-2-1 backup rule as part of their data protection strategy.',
    question: 'What does the 3-2-1 backup rule specify?',
    options: [
      '3 backups, 2 onsite, 1 offsite',
      '3 copies total, 2 different media types, 1 offsite',
      '3 different backup methods, 2 schedules, 1 test per month',
      '3 backup servers, 2 active, 1 standby'
    ],
    answer: 'B',
    explanation: 'The 3-2-1 rule specifies: 3 copies of data (original + 2 backups), on 2 different storage media types, with 1 copy stored offsite.',
    examObjective: '4.4 Explain the importance of policies, processes, and procedures for incident response',
    keywords: ['3-2-1 backup rule', 'data protection', 'different media', 'offsite backup', 'backup strategy'],
    studyNote: '3-2-1 Rule: 3 copies total, 2 different media types, 1 offsite location for disaster recovery'
  },
  {
    id: 'so-007',
    domain: 'security-operations',
    subdomain: 'Vulnerability Scanning',
    scenario: 'A vulnerability scan reveals that several servers have critical vulnerabilities, but applying patches immediately would cause unacceptable business disruption.',
    question: 'What is the best approach to address this situation?',
    options: [
      'Ignore the vulnerabilities until the next maintenance window',
      'Implement compensating controls while planning patch deployment',
      'Take the systems offline immediately',
      'Only patch the most critical vulnerability'
    ],
    answer: 'B',
    explanation: 'Compensating controls can provide temporary protection while proper patch deployment is planned. This balances security needs with business continuity.',
    examObjective: '4.1 Given a scenario, apply common security techniques to computing resources',
    keywords: ['compensating controls', 'vulnerability management', 'business continuity', 'patch deployment', 'risk mitigation'],
    studyNote: 'Compensating Controls: Temporary measures when primary controls cannot be implemented immediately'
  },
  {
    id: 'so-008',
    domain: 'security-operations',
    subdomain: 'Automation',
    scenario: 'A security team wants to automatically block IP addresses that exhibit suspicious behavior based on predefined rules.',
    question: 'This describes which type of security automation?',
    options: [
      'SOAR (Security Orchestration, Automation, and Response)',
      'SIEM (Security Information and Event Management)',
      'DLP (Data Loss Prevention)',
      'CASB (Cloud Access Security Broker)'
    ],
    answer: 'A',
    explanation: 'SOAR platforms automate security responses to incidents, including blocking malicious IPs, based on predefined playbooks and rules.',
    examObjective: '4.1 Given a scenario, apply common security techniques to computing resources',
    keywords: ['SOAR', 'security automation', 'automated response', 'IP blocking', 'predefined rules'],
    studyNote: 'Security Automation: SOAR (response automation), SIEM (event correlation), DLP (data protection), CASB (cloud security)'
  },

  // Additional Domain 5: Security Program Management Questions
  {
    id: 'spm-005',
    domain: 'security-program-management',
    subdomain: 'Risk Assessment',
    scenario: 'During a quantitative risk assessment, an organization determines that an asset worth $2,000,000 has a 30% chance of a security incident that would cause 75% damage.',
    question: 'What is the Single Loss Expectancy (SLE) for this scenario?',
    options: [
      '$600,000',
      '$1,500,000',
      '$1,800,000',
      '$2,000,000'
    ],
    answer: 'B',
    explanation: 'SLE = Asset Value × Exposure Factor. SLE = $2,000,000 × 0.75 = $1,500,000. The SLE represents the expected loss from a single incident.',
    examObjective: '5.4 Summarize risk management processes and concepts',
    keywords: ['SLE', 'single loss expectancy', 'asset value', 'exposure factor', 'quantitative risk'],
    studyNote: 'Risk Calculations: SLE = Asset Value × Exposure Factor, ALE = SLE × ARO'
  },
  {
    id: 'spm-006',
    domain: 'security-program-management',
    subdomain: 'Compliance',
    scenario: 'A healthcare organization must ensure that patient data is properly protected and access is logged according to federal regulations.',
    question: 'Which compliance framework is most relevant to this scenario?',
    options: [
      'SOX (Sarbanes-Oxley)',
      'HIPAA (Health Insurance Portability and Accountability Act)',
      'PCI DSS (Payment Card Industry Data Security Standard)',
      'FISMA (Federal Information Security Management Act)'
    ],
    answer: 'B',
    explanation: 'HIPAA is the primary U.S. federal law governing the protection of healthcare information and patient privacy.',
    examObjective: '5.4 Summarize risk management processes and concepts',
    keywords: ['HIPAA', 'healthcare', 'patient data', 'compliance', 'federal regulations'],
    studyNote: 'Compliance: HIPAA (healthcare), SOX (financial), PCI DSS (payment cards), FISMA (federal systems)'
  },
  {
    id: 'spm-007',
    domain: 'security-program-management',
    subdomain: 'Business Impact Analysis',
    scenario: 'A company is conducting a business impact analysis to determine the effects of potential disruptions to their critical business processes.',
    question: 'Which metric measures the maximum amount of data loss that is acceptable?',
    options: [
      'Recovery Time Objective (RTO)',
      'Recovery Point Objective (RPO)',
      'Maximum Tolerable Downtime (MTD)',
      'Mean Time to Recovery (MTTR)'
    ],
    answer: 'B',
    explanation: 'Recovery Point Objective (RPO) defines the maximum acceptable amount of data loss measured in time. It determines backup frequency requirements.',
    examObjective: '5.3 Explain types and purposes of audits and assessments',
    keywords: ['RPO', 'recovery point objective', 'data loss', 'business impact analysis', 'backup frequency'],
    studyNote: 'BIA Metrics: RPO (acceptable data loss), RTO (recovery time), MTD (maximum downtime), MTTR (repair time)'
  },
  {
    id: 'spm-008',
    domain: 'security-program-management',
    subdomain: 'Security Awareness',
    scenario: 'An organization wants to measure the effectiveness of their security awareness training program.',
    question: 'Which method would best assess the training effectiveness?',
    options: [
      'Counting the number of employees who attended training',
      'Measuring completion rates of online modules',
      'Conducting simulated phishing exercises',
      'Reviewing training feedback surveys'
    ],
    answer: 'C',
    explanation: 'Simulated phishing exercises provide practical assessment of whether employees can apply security awareness training in real-world scenarios.',
    examObjective: '5.1 Summarize elements of effective security governance',
    keywords: ['security awareness', 'training effectiveness', 'simulated phishing', 'practical assessment', 'behavior change'],
    studyNote: 'Training Assessment: Simulated attacks (practical), metrics tracking (quantitative), feedback (qualitative), behavior observation'
  },
  // Additional questions to reach 90 total for full exam simulation
  {
    id: 'gsc-009',
    domain: 'general-security-concepts',
    subdomain: 'Authentication',
    scenario: 'A company implements multi-factor authentication requiring something you know, something you have, and something you are.',
    question: 'Which authentication factor type does a fingerprint scanner represent?',
    options: [
      'Something you know',
      'Something you have',
      'Something you are',
      'Somewhere you are'
    ],
    answer: 'C',
    explanation: 'Biometric authentication (fingerprints, retina scans, etc.) represents "something you are" - inherent biological characteristics.',
    examObjective: '1.2 Summarize fundamental security concepts',
    keywords: ['biometric', 'authentication factors', 'something you are', 'MFA'],
    studyNote: 'Authentication Factors: Know (password), Have (token/card), Are (biometric), Where (location)'
  },
  {
    id: 'tvm-009',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Social Engineering',
    scenario: 'An attacker calls employees pretending to be from IT support, asking them to install software that provides remote access to their computers.',
    question: 'What type of social engineering attack is being described?',
    options: [
      'Phishing',
      'Vishing',
      'Pretexting',
      'Baiting'
    ],
    answer: 'B',
    explanation: 'Vishing (voice phishing) involves using telephone calls to trick victims into divulging sensitive information or performing actions.',
    examObjective: '2.2 Explain common threat vectors and attack surfaces',
    keywords: ['vishing', 'voice phishing', 'phone attack', 'social engineering'],
    studyNote: 'Social Engineering: Phishing (email), Vishing (voice/phone), Smishing (SMS), Pretexting (fake scenario)'
  },
  {
    id: 'sa-009',
    domain: 'security-architecture',
    subdomain: 'Network Security',
    scenario: 'A network administrator wants to segment network traffic to prevent lateral movement of attackers.',
    question: 'Which technology would be most effective for network segmentation?',
    options: [
      'NAT (Network Address Translation)',
      'VLAN (Virtual Local Area Network)',
      'DHCP (Dynamic Host Configuration Protocol)',
      'DNS (Domain Name System)'
    ],
    answer: 'B',
    explanation: 'VLANs create logical network segments that can isolate traffic and prevent unauthorized lateral movement between network segments.',
    examObjective: '3.1 Compare and contrast security implications of different architecture models',
    keywords: ['VLAN', 'network segmentation', 'lateral movement', 'traffic isolation'],
    studyNote: 'Network Segmentation: VLANs (logical), Subnets (IP-based), Firewalls (rule-based), Air gaps (physical)'
  },
  {
    id: 'so-009',
    domain: 'security-operations',
    subdomain: 'Incident Response',
    scenario: 'During an incident response, the team needs to preserve evidence while minimizing business disruption.',
    question: 'What is the correct order of volatility for data collection?',
    options: [
      'Hard drive, RAM, network traffic, logs',
      'RAM, network traffic, hard drive, logs',
      'Network traffic, RAM, logs, hard drive',
      'Logs, hard drive, RAM, network traffic'
    ],
    answer: 'B',
    explanation: 'Order of volatility prioritizes most volatile data first: RAM (lost on power off), network traffic (real-time), hard drive (persistent), logs (archived).',
    examObjective: '4.2 Explain the importance of proactive threat hunting',
    keywords: ['order of volatility', 'evidence collection', 'digital forensics', 'incident response'],
    studyNote: 'Evidence Volatility: RAM → Cache → Network traffic → Disk → Backups → Printed materials'
  },
  {
    id: 'spm-009',
    domain: 'security-program-management',
    subdomain: 'Risk Management',
    scenario: 'A company discovers a critical vulnerability in their main application that could result in data breach.',
    question: 'Which risk response strategy involves sharing the risk with another party?',
    options: [
      'Risk acceptance',
      'Risk avoidance', 
      'Risk mitigation',
      'Risk transference'
    ],
    answer: 'D',
    explanation: 'Risk transference involves shifting risk to another party, commonly through insurance, contracts, or outsourcing.',
    examObjective: '5.4 Summarize risk management processes and concepts',
    keywords: ['risk transference', 'risk sharing', 'insurance', 'third-party risk'],
    studyNote: 'Risk Strategies: Accept (live with), Avoid (eliminate), Mitigate (reduce), Transfer (share/shift)'
  },
  {
    id: 'gsc-010',
    domain: 'general-security-concepts',
    subdomain: 'Cryptography',
    scenario: 'An organization needs to ensure message authenticity and non-repudiation in their communications.',
    question: 'Which cryptographic technique provides both authentication and non-repudiation?',
    options: [
      'Symmetric encryption',
      'Hashing',
      'Digital signatures',
      'Digital certificates'
    ],
    answer: 'C',
    explanation: 'Digital signatures use the sender\'s private key to sign messages, providing authentication (proves sender identity) and non-repudiation (sender cannot deny sending).',
    examObjective: '1.4 Explain the importance of using appropriate cryptographic solutions',
    keywords: ['digital signatures', 'non-repudiation', 'authentication', 'cryptography'],
    studyNote: 'Cryptographic Services: Confidentiality (encryption), Integrity (hashing), Authentication & Non-repudiation (digital signatures)'
  },
  {
    id: 'tvm-010',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Malware',
    scenario: 'A security analyst discovers malware that spreads by exploiting network vulnerabilities without user interaction.',
    question: 'What type of malware is described?',
    options: [
      'Virus',
      'Trojan',
      'Worm',
      'Rootkit'
    ],
    answer: 'C',
    explanation: 'Worms are self-replicating malware that spread across networks by exploiting vulnerabilities without requiring user interaction or host files.',
    examObjective: '2.4 Given a scenario, analyze indicators of malicious activity',
    keywords: ['worm', 'self-replicating', 'network propagation', 'vulnerability exploitation'],
    studyNote: 'Malware Types: Virus (needs host file), Worm (self-spreading), Trojan (disguised), Rootkit (hidden access)'
  },
  {
    id: 'sa-010',
    domain: 'security-architecture',
    subdomain: 'Cloud Security',
    scenario: 'A company is migrating to cloud services and wants to maintain control over encryption keys.',
    question: 'Which cloud service model provides the most control over security configurations?',
    options: [
      'Software as a Service (SaaS)',
      'Platform as a Service (PaaS)',
      'Infrastructure as a Service (IaaS)',
      'Function as a Service (FaaS)'
    ],
    answer: 'C',
    explanation: 'IaaS provides the most control as customers manage the operating system, applications, and security configurations while the provider manages physical infrastructure.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['IaaS', 'cloud control', 'shared responsibility', 'encryption keys'],
    studyNote: 'Cloud Control Levels: IaaS (most control) → PaaS (platform managed) → SaaS (least control)'
  },
  {
    id: 'so-010',
    domain: 'security-operations',
    subdomain: 'SIEM',
    scenario: 'A SIEM system is generating too many false positive alerts, overwhelming the security team.',
    question: 'What is the best approach to reduce false positives?',
    options: [
      'Disable all automated alerts',
      'Increase alert thresholds',
      'Tune correlation rules and baselines',
      'Ignore low-priority alerts'
    ],
    answer: 'C',
    explanation: 'Tuning correlation rules and establishing accurate baselines helps the SIEM better distinguish between normal and suspicious activities, reducing false positives.',
    examObjective: '4.3 Explain the importance of proactive threat hunting',
    keywords: ['SIEM tuning', 'false positives', 'correlation rules', 'baseline establishment'],
    studyNote: 'SIEM Optimization: Baseline normal behavior → Tune rules → Adjust thresholds → Regular maintenance'
  },
  {
    id: 'spm-010',
    domain: 'security-program-management',
    subdomain: 'Compliance',
    scenario: 'A financial services company must comply with regulations requiring data retention for seven years.',
    question: 'Which governance framework element addresses data retention requirements?',
    options: [
      'Data classification policy',
      'Data retention policy',
      'Data loss prevention policy',
      'Data backup policy'
    ],
    answer: 'B',
    explanation: 'Data retention policies specify how long different types of data must be kept to meet legal, regulatory, and business requirements.',
    examObjective: '5.1 Summarize elements of effective security governance',
    keywords: ['data retention', 'compliance', 'governance', 'regulatory requirements'],
    studyNote: 'Data Policies: Classification (categorize), Retention (storage duration), DLP (prevent leakage), Backup (availability)'
  },
  {
    id: 'gsc-011',
    domain: 'general-security-concepts',
    subdomain: 'Access Control',
    scenario: 'A company implements a system where users can only access resources necessary for their job functions.',
    question: 'Which access control principle is being applied?',
    options: [
      'Least privilege',
      'Separation of duties',
      'Need to know',
      'Job rotation'
    ],
    answer: 'A',
    explanation: 'Least privilege principle ensures users have only the minimum access rights necessary to perform their job functions, reducing security risks.',
    examObjective: '1.2 Summarize fundamental security concepts',
    keywords: ['least privilege', 'access control', 'minimum access', 'job functions'],
    studyNote: 'Access Principles: Least Privilege (minimum access), Need-to-know (information basis), Separation of Duties (split responsibilities)'
  },
  {
    id: 'tvm-011',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Application Attacks',
    scenario: 'An attacker injects malicious code into a web application\'s search field to extract database information.',
    question: 'What type of attack is being described?',
    options: [
      'Cross-Site Scripting (XSS)',
      'SQL Injection',
      'Cross-Site Request Forgery (CSRF)',
      'Buffer Overflow'
    ],
    answer: 'B',
    explanation: 'SQL injection attacks involve inserting malicious SQL code into application inputs to manipulate database queries and extract unauthorized data.',
    examObjective: '2.3 Explain various types of vulnerabilities',
    keywords: ['SQL injection', 'database attack', 'malicious code injection', 'web application security'],
    studyNote: 'Injection Attacks: SQL (database), XSS (client-side), LDAP (directory), Command (system)'
  },
  {
    id: 'sa-011',
    domain: 'security-architecture',
    subdomain: 'Secure Communications',
    scenario: 'Two organizations need to establish a secure communication channel over the internet.',
    question: 'Which protocol provides the best security for site-to-site VPN connections?',
    options: [
      'PPTP',
      'L2TP',
      'IPSec',
      'SSL/TLS'
    ],
    answer: 'C',
    explanation: 'IPSec provides comprehensive security for VPN connections with strong encryption, authentication, and integrity protection at the network layer.',
    examObjective: '3.3 Compare and contrast concepts and strategies to protect data',
    keywords: ['IPSec', 'VPN', 'site-to-site', 'secure communications'],
    studyNote: 'VPN Protocols: IPSec (most secure), SSL/TLS (web-based), L2TP (tunneling), PPTP (legacy/weak)'
  },
  {
    id: 'so-011',
    domain: 'security-operations',
    subdomain: 'Vulnerability Management',
    scenario: 'A vulnerability scan reveals a critical security flaw in a production server.',
    question: 'What should be the immediate priority in vulnerability management?',
    options: [
      'Document the vulnerability for the next maintenance window',
      'Assess the risk and business impact',
      'Apply patches immediately without testing',
      'Ignore if no exploit is publicly available'
    ],
    answer: 'B',
    explanation: 'Risk assessment and business impact evaluation should be the immediate priority to determine appropriate response timeline and mitigation strategies.',
    examObjective: '4.1 Given a scenario, use the appropriate tool to assess organizational security',
    keywords: ['vulnerability management', 'risk assessment', 'business impact', 'critical vulnerabilities'],
    studyNote: 'Vulnerability Response: Assess risk → Prioritize → Test patches → Deploy → Verify → Document'
  },
  {
    id: 'spm-011',
    domain: 'security-program-management',
    subdomain: 'Business Continuity',
    scenario: 'A natural disaster damages the primary data center, and operations must continue from an alternate site.',
    question: 'Which business continuity strategy is being implemented?',
    options: [
      'Disaster recovery',
      'Business impact analysis',
      'Risk assessment',
      'Hot site activation'
    ],
    answer: 'D',
    explanation: 'Hot site activation involves switching operations to a fully operational alternate facility that can immediately take over business functions.',
    examObjective: '5.3 Explain types and purposes of audits and assessments',
    keywords: ['hot site', 'business continuity', 'alternate site', 'disaster recovery'],
    studyNote: 'Recovery Sites: Hot (fully operational), Warm (partially equipped), Cold (basic infrastructure only)'
  },
  {
    id: 'gsc-012',
    domain: 'general-security-concepts',
    subdomain: 'Security Controls',
    scenario: 'A company implements security awareness training to educate employees about phishing attacks.',
    question: 'What type of security control is security awareness training?',
    options: [
      'Preventive',
      'Detective',
      'Corrective',
      'Compensating'
    ],
    answer: 'A',
    explanation: 'Security awareness training is a preventive control because it aims to prevent security incidents by educating users before problems occur.',
    examObjective: '1.1 Compare and contrast various types of security controls',
    keywords: ['preventive control', 'security awareness', 'training', 'proactive security'],
    studyNote: 'Control Functions: Preventive (stop before), Detective (identify during), Corrective (fix after), Compensating (alternative protection)'
  },
  {
    id: 'tvm-012',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Network Attacks',
    scenario: 'An attacker intercepts and modifies data packets traveling between two systems without either party knowing.',
    question: 'What type of attack is being described?',
    options: [
      'Denial of Service (DoS)',
      'Man-in-the-Middle (MitM)',
      'Replay attack',
      'Session hijacking'
    ],
    answer: 'B',
    explanation: 'Man-in-the-Middle attacks involve an attacker positioning themselves between communicating parties to intercept and potentially modify data.',
    examObjective: '2.4 Given a scenario, analyze indicators of malicious activity',
    keywords: ['man-in-the-middle', 'MitM', 'data interception', 'packet modification'],
    studyNote: 'Network Attacks: MitM (intercept/modify), DoS (availability), Replay (retransmit), Hijacking (take over session)'
  },
  {
    id: 'sa-012',
    domain: 'security-architecture',
    subdomain: 'Identity Management',
    scenario: 'A large organization wants to implement single sign-on (SSO) across multiple applications.',
    question: 'Which protocol is commonly used for web-based SSO implementations?',
    options: [
      'Kerberos',
      'LDAP',
      'SAML',
      'RADIUS'
    ],
    answer: 'C',
    explanation: 'SAML (Security Assertion Markup Language) is widely used for web-based SSO, enabling secure exchange of authentication and authorization data.',
    examObjective: '3.8 Given a scenario, implement authentication and authorization solutions',
    keywords: ['SAML', 'SSO', 'web-based authentication', 'identity management'],
    studyNote: 'SSO Protocols: SAML (web-based), Kerberos (network-based), OAuth (authorization), OpenID Connect (authentication)'
  },
  {
    id: 'so-012',
    domain: 'security-operations',
    subdomain: 'Digital Forensics',
    scenario: 'A forensics investigator needs to create an exact copy of a hard drive for analysis.',
    question: 'What process ensures the integrity of digital evidence during acquisition?',
    options: [
      'Data compression',
      'Hash verification',
      'File encryption',
      'Data indexing'
    ],
    answer: 'B',
    explanation: 'Hash verification using algorithms like MD5 or SHA creates digital fingerprints to prove evidence hasn\'t been altered during acquisition or analysis.',
    examObjective: '4.5 Explain the key aspects of digital forensics',
    keywords: ['hash verification', 'digital forensics', 'evidence integrity', 'acquisition'],
    studyNote: 'Forensics Integrity: Hash (fingerprint) → Chain of custody → Write blockers → Documented procedures'
  },
  {
    id: 'spm-012',
    domain: 'security-program-management',
    subdomain: 'Third-Party Risk',
    scenario: 'A company is evaluating a new cloud service provider for handling sensitive customer data.',
    question: 'Which document would best demonstrate the provider\'s security controls?',
    options: [
      'Service Level Agreement (SLA)',
      'SOC 2 Type II Report',
      'Privacy Policy',
      'Terms of Service'
    ],
    answer: 'B',
    explanation: 'SOC 2 Type II reports provide detailed assessment of a service provider\'s security, availability, and processing integrity controls over time.',
    examObjective: '5.4 Summarize risk management processes and concepts',
    keywords: ['SOC 2', 'third-party risk', 'cloud provider assessment', 'security controls'],
    studyNote: 'Vendor Assessments: SOC reports (controls), SLAs (performance), Questionnaires (self-assessment), Audits (verification)'
  },
  {
    id: 'gsc-013',
    domain: 'general-security-concepts',
    subdomain: 'Zero Trust',
    scenario: 'An organization implements a security model that assumes no implicit trust and continuously validates every transaction.',
    question: 'Which principle is fundamental to the Zero Trust security model?',
    options: [
      'Trust but verify',
      'Never trust, always verify',
      'Default allow',
      'Perimeter-based security'
    ],
    answer: 'B',
    explanation: 'Zero Trust operates on "never trust, always verify" principle, requiring continuous validation of all users, devices, and connections.',
    examObjective: '1.2 Summarize fundamental security concepts',
    keywords: ['Zero Trust', 'never trust always verify', 'continuous validation', 'security model'],
    studyNote: 'Zero Trust Principles: Verify explicitly → Least privilege access → Assume breach → Continuous monitoring'
  },
  {
    id: 'tvm-013',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Social Engineering',
    scenario: 'An attacker leaves infected USB drives in a company parking lot, hoping employees will pick them up and plug them into work computers.',
    question: 'What type of social engineering attack is this?',
    options: [
      'Tailgating',
      'Baiting',
      'Pretexting',
      'Quid pro quo'
    ],
    answer: 'B',
    explanation: 'Baiting involves offering something enticing (like USB drives) to trigger curiosity and trick victims into taking actions that compromise security.',
    examObjective: '2.2 Explain common threat vectors and attack surfaces',
    keywords: ['baiting', 'USB drops', 'social engineering', 'physical security'],
    studyNote: 'Physical Social Engineering: Baiting (enticing objects), Tailgating (following), Shoulder surfing (observing), Dumpster diving (waste)'
  },
  {
    id: 'sa-013',
    domain: 'security-architecture',
    subdomain: 'Network Security',
    scenario: 'A company wants to inspect and filter HTTPS traffic for malware without breaking encryption.',
    question: 'Which technology enables deep packet inspection of encrypted traffic?',
    options: [
      'Network Address Translation (NAT)',
      'SSL/TLS Inspection',
      'Port Mirroring',
      'Traffic Shaping'
    ],
    answer: 'B',
    explanation: 'SSL/TLS inspection (SSL bumping) acts as a proxy, decrypting and re-encrypting traffic to inspect content while maintaining end-to-end encryption appearance.',
    examObjective: '3.1 Compare and contrast security implications of different architecture models',
    keywords: ['SSL inspection', 'encrypted traffic', 'deep packet inspection', 'TLS proxy'],
    studyNote: 'Traffic Inspection: SSL/TLS inspection (decrypt/inspect/re-encrypt), DPI (deep analysis), Metadata analysis (no decryption)'
  },
  {
    id: 'so-013',
    domain: 'security-operations',
    subdomain: 'Automation',
    scenario: 'A security team wants to automatically respond to specific types of security alerts without human intervention.',
    question: 'Which technology best enables automated incident response?',
    options: [
      'SIEM (Security Information and Event Management)',
      'SOAR (Security Orchestration, Automation and Response)',
      'IDS (Intrusion Detection System)',
      'DLP (Data Loss Prevention)'
    ],
    answer: 'B',
    explanation: 'SOAR platforms orchestrate and automate security processes, enabling automated responses to incidents through predefined playbooks and workflows.',
    examObjective: '4.1 Given a scenario, use the appropriate tool to assess organizational security',
    keywords: ['SOAR', 'automation', 'incident response', 'orchestration', 'playbooks'],
    studyNote: 'Security Automation: SOAR (orchestration/response), SIEM (monitoring/alerting), IDS (detection), DLP (prevention)'
  },
  {
    id: 'spm-013',
    domain: 'security-program-management',
    subdomain: 'Privacy',
    scenario: 'A European company collects personal data from EU citizens and must comply with data protection regulations.',
    question: 'Which regulation primarily governs this data collection?',
    options: [
      'CCPA (California Consumer Privacy Act)',
      'GDPR (General Data Protection Regulation)',
      'HIPAA (Health Insurance Portability and Accountability Act)',
      'FERPA (Family Educational Rights and Privacy Act)'
    ],
    answer: 'B',
    explanation: 'GDPR is the comprehensive EU regulation governing personal data protection and privacy for EU citizens, regardless of where processing occurs.',
    examObjective: '5.4 Summarize risk management processes and concepts',
    keywords: ['GDPR', 'EU privacy', 'personal data protection', 'data protection regulation'],
    studyNote: 'Privacy Laws: GDPR (EU), CCPA (California), HIPAA (healthcare), FERPA (education), COPPA (children)'
  },
  {
    id: 'gsc-014',
    domain: 'general-security-concepts',
    subdomain: 'PKI',
    scenario: 'An organization needs to verify the authenticity of digital certificates used in their PKI infrastructure.',
    question: 'Which PKI component is responsible for maintaining lists of revoked certificates?',
    options: [
      'Certificate Authority (CA)',
      'Registration Authority (RA)',
      'Certificate Revocation List (CRL)',
      'Certificate Signing Request (CSR)'
    ],
    answer: 'C',
    explanation: 'Certificate Revocation List (CRL) maintains a list of certificates that have been revoked before their expiration date and should not be trusted.',
    examObjective: '1.4 Explain the importance of using appropriate cryptographic solutions',
    keywords: ['CRL', 'certificate revocation', 'PKI', 'certificate validation'],
    studyNote: 'PKI Components: CA (issues certs), RA (verifies identity), CRL (revoked list), OCSP (real-time status)'
  },
  {
    id: 'tvm-014',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Indicators of Compromise',
    scenario: 'A security analyst notices unusual outbound network connections to unfamiliar IP addresses during off-hours.',
    question: 'This observation is most likely an indicator of which type of compromise?',
    options: [
      'Insider threat',
      'Data exfiltration',
      'Denial of service attack',
      'Physical security breach'
    ],
    answer: 'B',
    explanation: 'Unusual outbound connections to unknown destinations during off-hours commonly indicate data exfiltration or command and control communications.',
    examObjective: '2.4 Given a scenario, analyze indicators of malicious activity',
    keywords: ['data exfiltration', 'unusual network traffic', 'outbound connections', 'IOC'],
    studyNote: 'Network IOCs: Unusual outbound (exfiltration), Inbound scans (reconnaissance), DNS queries (C&C), Bandwidth spikes'
  },
  {
    id: 'sa-014',
    domain: 'security-architecture',
    subdomain: 'Embedded Systems',
    scenario: 'An IoT device manufacturer wants to ensure their devices remain secure throughout their operational lifecycle.',
    question: 'Which security feature is most critical for IoT device security?',
    options: [
      'Default passwords',
      'Firmware update capability',
      'Open network protocols',
      'Simplified user interfaces'
    ],
    answer: 'B',
    explanation: 'Firmware update capability is critical for IoT security as it allows patching of vulnerabilities discovered after deployment throughout the device lifecycle.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['IoT security', 'firmware updates', 'embedded systems', 'device lifecycle'],
    studyNote: 'IoT Security: Secure boot → Firmware updates → Network segmentation → Device authentication → Monitoring'
  },
  {
    id: 'so-014',
    domain: 'security-operations',
    subdomain: 'Incident Response',
    scenario: 'During a security incident, the response team needs to determine the scope and impact of a potential breach.',
    question: 'Which phase of incident response focuses on determining what happened and how extensive the damage is?',
    options: [
      'Preparation',
      'Identification',
      'Containment',
      'Recovery'
    ],
    answer: 'B',
    explanation: 'The Identification phase involves analyzing the incident to determine scope, impact, and nature of the security event.',
    examObjective: '4.2 Explain the importance of proactive threat hunting',
    keywords: ['incident response', 'identification phase', 'scope determination', 'impact assessment'],
    studyNote: 'IR Phases: Preparation → Identification → Containment → Eradication → Recovery → Lessons Learned'
  },
  {
    id: 'spm-014',
    domain: 'security-program-management',
    subdomain: 'Audits',
    scenario: 'An external auditor is reviewing a company\'s security controls to verify compliance with industry standards.',
    question: 'What type of audit is being conducted?',
    options: [
      'Internal audit',
      'Compliance audit',
      'Operational audit',
      'Financial audit'
    ],
    answer: 'B',
    explanation: 'Compliance audits verify that an organization adheres to regulatory requirements, industry standards, and internal policies.',
    examObjective: '5.3 Explain types and purposes of audits and assessments',
    keywords: ['compliance audit', 'external auditor', 'industry standards', 'verification'],
    studyNote: 'Audit Types: Compliance (standards), Internal (self-assessment), External (independent), Operational (processes)'
  },
  {
    id: 'gsc-015',
    domain: 'general-security-concepts',
    subdomain: 'Security Controls',
    scenario: 'A company installs security cameras to monitor and record activities in sensitive areas.',
    question: 'What type of security control do security cameras represent?',
    options: [
      'Preventive',
      'Detective',
      'Corrective',
      'Administrative'
    ],
    answer: 'B',
    explanation: 'Security cameras are detective controls because they identify and record security events as they occur, enabling investigation and response.',
    examObjective: '1.1 Compare and contrast various types of security controls',
    keywords: ['detective control', 'security cameras', 'monitoring', 'surveillance'],
    studyNote: 'Control Examples: Preventive (firewalls, locks), Detective (cameras, logs), Corrective (patches, backups), Administrative (policies)'
  },
  {
    id: 'tvm-015',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Application Attacks',
    scenario: 'A web application allows users to upload profile pictures, but an attacker uploads a malicious script instead of an image.',
    question: 'Which vulnerability does this exploit?',
    options: [
      'SQL Injection',
      'Cross-Site Scripting (XSS)',
      'Unrestricted File Upload',
      'Cross-Site Request Forgery (CSRF)'
    ],
    answer: 'C',
    explanation: 'Unrestricted file upload vulnerabilities occur when applications don\'t properly validate file types, allowing malicious files to be uploaded.',
    examObjective: '2.3 Explain various types of vulnerabilities',
    keywords: ['unrestricted file upload', 'malicious file upload', 'input validation', 'web application security'],
    studyNote: 'Upload Security: File type validation → Size limits → Content scanning → Safe storage locations → Execution prevention'
  },
  {
    id: 'sa-015',
    domain: 'security-architecture',
    subdomain: 'Cloud Security',
    scenario: 'A company wants to ensure their cloud data is protected even if the cloud provider experiences a security breach.',
    question: 'Which security measure provides the best protection against cloud provider breaches?',
    options: [
      'Multi-factor authentication',
      'Client-side encryption',
      'Network segmentation',
      'Access logging'
    ],
    answer: 'B',
    explanation: 'Client-side encryption ensures data is encrypted before being sent to the cloud provider, protecting it even if the provider is compromised.',
    examObjective: '3.3 Compare and contrast concepts and strategies to protect data',
    keywords: ['client-side encryption', 'cloud security', 'data protection', 'provider breach'],
    studyNote: 'Cloud Data Protection: Client-side encryption → Key management → Data classification → Access controls → Monitoring'
  },
  {
    id: 'so-015',
    domain: 'security-operations',
    subdomain: 'Vulnerability Management',
    scenario: 'A vulnerability scanner reports thousands of findings across the organization\'s network.',
    question: 'Which approach best prioritizes vulnerability remediation efforts?',
    options: [
      'Fix all critical vulnerabilities first',
      'Use risk-based prioritization',
      'Patch in order of discovery',
      'Focus on public-facing systems only'
    ],
    answer: 'B',
    explanation: 'Risk-based prioritization considers factors like exploitability, business impact, and asset criticality to determine the most effective remediation order.',
    examObjective: '4.1 Given a scenario, use the appropriate tool to assess organizational security',
    keywords: ['risk-based prioritization', 'vulnerability management', 'remediation planning', 'risk assessment'],
    studyNote: 'Vulnerability Prioritization: Risk assessment → Business impact → Exploitability → Asset value → Available patches'
  },
  {
    id: 'spm-015',
    domain: 'security-program-management',
    subdomain: 'Business Continuity',
    scenario: 'A company tests their backup systems monthly to ensure they can restore operations if needed.',
    question: 'What type of business continuity activity is being performed?',
    options: [
      'Business Impact Analysis',
      'Risk Assessment', 
      'Disaster Recovery Testing',
      'Vulnerability Assessment'
    ],
    answer: 'C',
    explanation: 'Disaster Recovery Testing validates that backup systems and recovery procedures work correctly and can restore operations when needed.',
    examObjective: '5.3 Explain types and purposes of audits and assessments',
    keywords: ['disaster recovery testing', 'backup validation', 'business continuity', 'recovery procedures'],
    studyNote: 'BC Testing Types: Tabletop (discussion), Walkthrough (procedure review), Simulation (partial test), Full interruption (complete test)'
  },
  {
    id: 'gsc-016',
    domain: 'general-security-concepts',
    subdomain: 'Authentication',
    scenario: 'A user\'s password has been compromised, but the attacker still cannot access the account due to additional security requirements.',
    question: 'Which security mechanism most likely prevented the unauthorized access?',
    options: [
      'Password complexity requirements',
      'Account lockout policies',
      'Multi-factor authentication',
      'Password history requirements'
    ],
    answer: 'C',
    explanation: 'Multi-factor authentication requires additional factors beyond passwords, preventing access even when passwords are compromised.',
    examObjective: '1.2 Summarize fundamental security concepts',
    keywords: ['multi-factor authentication', 'MFA', 'password compromise', 'additional factors'],
    studyNote: 'MFA Benefits: Password compromise protection → Stronger authentication → Compliance requirements → User accountability'
  },
  {
    id: 'tvm-016',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Network Attacks',
    scenario: 'An attacker floods a web server with more requests than it can handle, making it unavailable to legitimate users.',
    question: 'What type of attack is being described?',
    options: [
      'Man-in-the-Middle',
      'Denial of Service',
      'Session Hijacking',
      'ARP Poisoning'
    ],
    answer: 'B',
    explanation: 'Denial of Service (DoS) attacks overwhelm systems with traffic or requests, making services unavailable to legitimate users.',
    examObjective: '2.4 Given a scenario, analyze indicators of malicious activity',
    keywords: ['denial of service', 'DoS', 'service unavailability', 'traffic flooding'],
    studyNote: 'DoS Types: Volume (bandwidth), Protocol (connection exhaustion), Application (resource consumption), Distributed (DDoS)'
  },
  {
    id: 'sa-016',
    domain: 'security-architecture',
    subdomain: 'Network Security',
    scenario: 'A company wants to monitor all network traffic entering and leaving their network perimeter.',
    question: 'Which security device is best suited for this purpose?',
    options: [
      'Router',
      'Switch',
      'Firewall',
      'Network Tap'
    ],
    answer: 'D',
    explanation: 'Network taps provide passive monitoring of all network traffic without impacting network performance or introducing single points of failure.',
    examObjective: '3.1 Compare and contrast security implications of different architecture models',
    keywords: ['network tap', 'traffic monitoring', 'passive monitoring', 'network perimeter'],
    studyNote: 'Traffic Monitoring: Network taps (passive), SPAN ports (switch mirroring), Inline devices (active), Flow monitoring (metadata)'
  },
  {
    id: 'so-016',
    domain: 'security-operations',
    subdomain: 'Digital Forensics',
    scenario: 'A forensics investigator needs to ensure that digital evidence will be admissible in court proceedings.',
    question: 'Which principle is most critical for maintaining legal admissibility of digital evidence?',
    options: [
      'Data compression',
      'Chain of custody',
      'File encryption',
      'Metadata removal'
    ],
    answer: 'B',
    explanation: 'Chain of custody documents who handled evidence, when, and how, ensuring its integrity and admissibility in legal proceedings.',
    examObjective: '4.5 Explain the key aspects of digital forensics',
    keywords: ['chain of custody', 'legal admissibility', 'evidence handling', 'digital forensics'],
    studyNote: 'Evidence Admissibility: Chain of custody → Proper acquisition → Hash verification → Documentation → Expert testimony'
  },
  {
    id: 'spm-016',
    domain: 'security-program-management',
    subdomain: 'Risk Management',
    scenario: 'A company decides to discontinue using a software application that has known security vulnerabilities.',
    question: 'Which risk response strategy is being implemented?',
    options: [
      'Risk acceptance',
      'Risk mitigation',
      'Risk transference',
      'Risk avoidance'
    ],
    answer: 'D',
    explanation: 'Risk avoidance involves eliminating the risk entirely by discontinuing the risky activity or removing the risk source.',
    examObjective: '5.4 Summarize risk management processes and concepts',
    keywords: ['risk avoidance', 'discontinuing software', 'vulnerability elimination', 'risk elimination'],
    studyNote: 'Risk Response Examples: Avoid (discontinue), Accept (live with), Mitigate (controls), Transfer (insurance/outsource)'
  },
  {
    id: 'gsc-017',
    domain: 'general-security-concepts',
    subdomain: 'Cryptography',
    scenario: 'Two parties need to establish a shared secret key over an insecure communication channel.',
    question: 'Which cryptographic method enables secure key exchange?',
    options: [
      'Symmetric encryption',
      'Digital signatures',
      'Diffie-Hellman key exchange',
      'Hash functions'
    ],
    answer: 'C',
    explanation: 'Diffie-Hellman key exchange allows two parties to establish a shared secret key over an insecure channel without transmitting the key itself.',
    examObjective: '1.4 Explain the importance of using appropriate cryptographic solutions',
    keywords: ['Diffie-Hellman', 'key exchange', 'shared secret', 'insecure channel'],
    studyNote: 'Key Exchange Methods: Diffie-Hellman (mathematical), RSA (asymmetric), ECDH (elliptic curve), Pre-shared keys (manual)'
  },
  {
    id: 'tvm-017',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Social Engineering',
    scenario: 'An attacker calls an employee pretending to be from the help desk and asks for their username and password to "verify account access".',
    question: 'What social engineering technique is being used?',
    options: [
      'Pretexting',
      'Baiting', 
      'Tailgating',
      'Shoulder surfing'
    ],
    answer: 'A',
    explanation: 'Pretexting involves creating a fabricated scenario (pretending to be help desk) to gain trust and extract sensitive information.',
    examObjective: '2.2 Explain common threat vectors and attack surfaces',
    keywords: ['pretexting', 'fabricated scenario', 'impersonation', 'information extraction'],
    studyNote: 'Social Engineering Techniques: Pretexting (fake scenario), Authority (position abuse), Urgency (time pressure), Familiarity (relationship)'
  },
  {
    id: 'sa-017',
    domain: 'security-architecture',
    subdomain: 'Identity Management',
    scenario: 'A company needs to manage user identities and access rights across multiple systems and applications.',
    question: 'Which identity management concept centralizes authentication and authorization?',
    options: [
      'Local accounts',
      'Shared accounts',
      'Federated identity',
      'Guest accounts'
    ],
    answer: 'C',
    explanation: 'Federated identity enables centralized identity management across multiple systems, allowing users to authenticate once and access multiple resources.',
    examObjective: '3.8 Given a scenario, implement authentication and authorization solutions',
    keywords: ['federated identity', 'centralized management', 'single sign-on', 'identity federation'],
    studyNote: 'Identity Models: Local (system-specific), Centralized (directory-based), Federated (trust relationships), Distributed (multiple authorities)'
  },
  {
    id: 'so-017',
    domain: 'security-operations',
    subdomain: 'SIEM',
    scenario: 'A SIEM system needs to normalize log data from various sources to enable effective correlation and analysis.',
    question: 'What is the primary benefit of log normalization in SIEM systems?',
    options: [
      'Reduced storage requirements',
      'Faster log transmission',
      'Consistent data format for analysis',
      'Improved encryption strength'
    ],
    answer: 'C',
    explanation: 'Log normalization converts different log formats into a consistent structure, enabling effective correlation, analysis, and reporting across diverse data sources.',
    examObjective: '4.3 Explain the importance of proactive threat hunting',
    keywords: ['log normalization', 'consistent format', 'data correlation', 'SIEM analysis'],
    studyNote: 'SIEM Data Processing: Collection → Normalization → Correlation → Analysis → Alerting → Reporting'
  },
  {
    id: 'spm-017',
    domain: 'security-program-management',
    subdomain: 'Security Awareness',
    scenario: 'An organization implements ongoing security awareness training to keep employees updated on emerging threats.',
    question: 'Which approach is most effective for maintaining security awareness?',
    options: [
      'Annual training sessions only',
      'Continuous, regular training updates',
      'One-time orientation training',
      'Training only after security incidents'
    ],
    answer: 'B',
    explanation: 'Continuous, regular training keeps security awareness current with evolving threats and reinforces security behaviors over time.',
    examObjective: '5.1 Summarize elements of effective security governance',
    keywords: ['continuous training', 'regular updates', 'security awareness', 'ongoing education'],
    studyNote: 'Training Effectiveness: Regular updates → Interactive content → Real-world scenarios → Performance measurement → Behavioral reinforcement'
  },
  {
    id: 'gsc-018',
    domain: 'general-security-concepts',
    subdomain: 'Security Controls',
    scenario: 'A company implements backup systems that automatically create copies of critical data to ensure business continuity.',
    question: 'What type of security control do backup systems represent?',
    options: [
      'Preventive',
      'Detective',
      'Corrective',
      'Deterrent'
    ],
    answer: 'C',
    explanation: 'Backup systems are corrective controls because they restore operations and data after security incidents or system failures occur.',
    examObjective: '1.1 Compare and contrast various types of security controls',
    keywords: ['corrective control', 'backup systems', 'business continuity', 'recovery'],
    studyNote: 'Control Functions: Corrective controls restore/recover after incidents (backups, patches, incident response)'
  },
  {
    id: 'tvm-018',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Indicators of Compromise',
    scenario: 'A security analyst notices multiple failed login attempts from various IP addresses targeting the same user account.',
    question: 'This pattern most likely indicates which type of attack?',
    options: [
      'Password spraying',
      'Brute force attack',
      'Dictionary attack',
      'Credential stuffing'
    ],
    answer: 'B',
    explanation: 'Brute force attacks involve multiple failed login attempts against a specific account, often from various sources to avoid detection.',
    examObjective: '2.4 Given a scenario, analyze indicators of malicious activity',
    keywords: ['brute force', 'failed login attempts', 'multiple IPs', 'account targeting'],
    studyNote: 'Login Attack Patterns: Brute force (one account), Password spraying (one password/many accounts), Credential stuffing (known credentials)'
  },
  {
    id: 'sa-018',
    domain: 'security-architecture',
    subdomain: 'Cloud Security',
    scenario: 'A company wants to ensure their cloud infrastructure automatically scales security controls with workload demands.',
    question: 'Which cloud security principle addresses this requirement?',
    options: [
      'Defense in depth',
      'Least privilege',
      'Security automation',
      'Data classification'
    ],
    answer: 'C',
    explanation: 'Security automation enables automatic scaling of security controls and responses based on workload demands and threat conditions in cloud environments.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['security automation', 'automatic scaling', 'cloud security', 'dynamic controls'],
    studyNote: 'Cloud Security Principles: Automation → Scalability → Elasticity → Self-healing → Continuous monitoring'
  },
  {
    id: 'so-018',
    domain: 'security-operations',
    subdomain: 'Vulnerability Management',
    scenario: 'A security team discovers a zero-day vulnerability with no available patch from the vendor.',
    question: 'Which approach best addresses zero-day vulnerabilities?',
    options: [
      'Wait for vendor patch release',
      'Implement compensating controls',
      'Ignore until exploit is discovered',
      'Disconnect affected systems immediately'
    ],
    answer: 'B',
    explanation: 'Compensating controls provide alternative protection measures when primary controls (patches) are not available for zero-day vulnerabilities.',
    examObjective: '4.1 Given a scenario, use the appropriate tool to assess organizational security',
    keywords: ['zero-day vulnerability', 'compensating controls', 'alternative protection', 'risk mitigation'],
    studyNote: 'Zero-day Response: Compensating controls → Network segmentation → Enhanced monitoring → Vendor communication → Emergency procedures'
  },
  {
    id: 'spm-018',
    domain: 'security-program-management',
    subdomain: 'Risk Management',
    scenario: 'A company conducts regular assessments to identify potential security risks across their organization.',
    question: 'Which risk management process involves systematically identifying potential threats and vulnerabilities?',
    options: [
      'Risk assessment',
      'Risk mitigation',
      'Risk monitoring',
      'Risk communication'
    ],
    answer: 'A',
    explanation: 'Risk assessment is the systematic process of identifying, analyzing, and evaluating potential risks, threats, and vulnerabilities to organizational assets.',
    examObjective: '5.4 Summarize risk management processes and concepts',
    keywords: ['risk assessment', 'threat identification', 'vulnerability analysis', 'systematic evaluation'],
    studyNote: 'Risk Management Process: Identify → Assess → Analyze → Evaluate → Treat → Monitor → Review'
  },

  // Additional Domain 1: General Security Concepts - Expanded
  {
    id: 'gsc-019',
    domain: 'general-security-concepts',
    subdomain: 'Risk Management Frameworks',
    scenario: 'Your organization is adopting a new risk management framework to standardize security controls across all business units.',
    question: 'Which framework provides a comprehensive catalog of security controls organized by families and is widely adopted by US federal agencies?',
    options: [
      'ISO 27001',
      'NIST SP 800-53',
      'COBIT 5',
      'COSO ERM'
    ],
    answer: 'B',
    explanation: 'NIST SP 800-53 provides a comprehensive catalog of security and privacy controls organized into families (e.g., Access Control, Audit and Accountability) and is mandated for use by US federal agencies.',
    examObjective: '1.1 Compare and contrast various types of security controls',
    keywords: ['NIST SP 800-53', 'security controls', 'control families', 'federal agencies'],
    studyNote: 'Key frameworks: NIST SP 800-53 (controls catalog), ISO 27001 (management system), COBIT (IT governance), COSO (enterprise risk)'
  },
  {
    id: 'gsc-020',
    domain: 'general-security-concepts',
    subdomain: 'Threat Modeling',
    scenario: 'During application development, your security team needs to systematically identify potential security threats and design appropriate countermeasures.',
    question: 'Which threat modeling methodology uses the acronym STRIDE to categorize potential threats?',
    options: [
      'PASTA (Process for Attack Simulation and Threat Analysis)',
      'Microsoft STRIDE',
      'OCTAVE (Operationally Critical Threat, Asset, and Vulnerability Evaluation)',
      'FAIR (Factor Analysis of Information Risk)'
    ],
    answer: 'B',
    explanation: 'Microsoft STRIDE categorizes threats into Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege.',
    examObjective: '1.2 Summarize fundamental security concepts',
    keywords: ['STRIDE', 'threat modeling', 'spoofing', 'tampering', 'repudiation'],
    studyNote: 'STRIDE: Spoofing, Tampering, Repudiation, Information disclosure, Denial of service, Elevation of privilege'
  },
  {
    id: 'gsc-021',
    domain: 'general-security-concepts',
    subdomain: 'Cryptographic Concepts',
    scenario: 'Your company needs to implement a cryptographic solution that ensures both data integrity and authenticity for digital documents.',
    question: 'Which cryptographic technique combines hashing with asymmetric encryption to provide both data integrity and non-repudiation?',
    options: [
      'Digital signatures',
      'Symmetric encryption',
      'Message authentication codes (MAC)',
      'Key derivation functions (KDF)'
    ],
    answer: 'A',
    explanation: 'Digital signatures use asymmetric cryptography to create a hash of the data that is encrypted with the sender\'s private key, providing both integrity (through hashing) and non-repudiation (through asymmetric encryption).',
    examObjective: '1.4 Explain the importance of using appropriate cryptographic solutions',
    keywords: ['digital signatures', 'asymmetric encryption', 'non-repudiation', 'data integrity'],
    studyNote: 'Digital signatures = Hash + Private key encryption (integrity + authentication + non-repudiation)'
  },
  {
    id: 'gsc-022',
    domain: 'general-security-concepts',
    subdomain: 'Security Governance',
    scenario: 'Your organization is establishing a formal security governance structure to ensure accountability and decision-making authority for security initiatives.',
    question: 'Which governance body typically has the ultimate responsibility for an organization\'s security posture and risk acceptance decisions?',
    options: [
      'Security Operations Center (SOC)',
      'Board of Directors',
      'Chief Information Security Officer (CISO)',
      'Risk Management Committee'
    ],
    answer: 'B',
    explanation: 'The Board of Directors holds ultimate responsibility for organizational governance, including security governance, risk appetite, and major risk acceptance decisions. They delegate operational responsibilities but retain accountability.',
    examObjective: '1.1 Compare and contrast various types of security controls',
    keywords: ['board of directors', 'security governance', 'risk acceptance', 'accountability'],
    studyNote: 'Governance hierarchy: Board (ultimate responsibility) → C-Suite → Managers → Operators'
  },
  {
    id: 'gsc-023',
    domain: 'general-security-concepts',
    subdomain: 'Defense in Depth',
    scenario: 'Your security architect is designing a multi-layered security approach that provides redundant protection if any single security control fails.',
    question: 'Which security principle involves implementing multiple layers of security controls to protect against various attack vectors?',
    options: [
      'Principle of least privilege',
      'Defense in depth',
      'Separation of duties',
      'Fail-safe defaults'
    ],
    answer: 'B',
    explanation: 'Defense in depth (also called layered security) involves implementing multiple, overlapping security controls so that if one layer fails, other layers continue to provide protection.',
    examObjective: '1.1 Compare and contrast various types of security controls',
    keywords: ['defense in depth', 'layered security', 'redundant protection', 'multiple controls'],
    studyNote: 'Defense in depth layers: Physical → Network → Host → Application → Data'
  },
  {
    id: 'gsc-024',
    domain: 'general-security-concepts',
    subdomain: 'Security Awareness',
    scenario: 'Your organization wants to measure the effectiveness of its security awareness training program for employees.',
    question: 'Which metric would best indicate the success of a security awareness training program focused on phishing prevention?',
    options: [
      'Number of security policies created',
      'Reduction in successful phishing attempts',
      'Increase in security budget allocation',
      'Number of security tools deployed'
    ],
    answer: 'B',
    explanation: 'The most direct measure of phishing awareness training effectiveness is the reduction in successful phishing attempts, as this directly measures the behavioral change the training aims to achieve.',
    examObjective: '1.5 Explain the importance of physical security controls',
    keywords: ['security awareness', 'phishing prevention', 'training effectiveness', 'behavioral change'],
    studyNote: 'Training effectiveness metrics: Reduction in incidents, improved reporting, knowledge retention scores'
  },

  // Additional Domain 2: Threats, Vulnerabilities, and Mitigations - Expanded
  {
    id: 'tvm-019',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Advanced Persistent Threats',
    scenario: 'Security analysts have identified unusual network traffic patterns showing low-and-slow data exfiltration over several months, suggesting a sophisticated adversary.',
    question: 'This attack pattern is most characteristic of which type of threat actor?',
    options: [
      'Script kiddies',
      'Advanced Persistent Threat (APT)',
      'Insider threat',
      'Hacktivists'
    ],
    answer: 'B',
    explanation: 'APTs are characterized by sophisticated, long-term campaigns that involve low-and-slow techniques to avoid detection while maintaining persistent access for data exfiltration.',
    examObjective: '2.1 Compare and contrast common threat actors and motivations',
    keywords: ['APT', 'low-and-slow', 'data exfiltration', 'persistent access'],
    studyNote: 'APT characteristics: Sophisticated, persistent, targeted, state-sponsored, long-term objectives'
  },
  {
    id: 'tvm-020',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Supply Chain Attacks',
    scenario: 'A software vendor discovers that malicious code was injected into their development environment, potentially affecting all software releases for the past six months.',
    question: 'This scenario describes which type of attack that targets the software development lifecycle?',
    options: [
      'Watering hole attack',
      'Supply chain attack',
      'Living off the land attack',
      'Zero-day exploit'
    ],
    answer: 'B',
    explanation: 'Supply chain attacks target the software development and distribution process to inject malicious code that affects downstream users of the compromised software.',
    examObjective: '2.2 Explain common threat vectors and attack surfaces',
    keywords: ['supply chain attack', 'software development lifecycle', 'malicious code injection'],
    studyNote: 'Supply chain attacks target: Software vendors, hardware manufacturers, service providers, third-party dependencies'
  },
  {
    id: 'tvm-021',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Cryptographic Attacks',
    scenario: 'An attacker intercepts encrypted communications and attempts to break the encryption by trying all possible key combinations systematically.',
    question: 'This attack method against cryptographic systems is known as which type of attack?',
    options: [
      'Brute force attack',
      'Rainbow table attack',
      'Side-channel attack',
      'Collision attack'
    ],
    answer: 'A',
    explanation: 'A brute force attack against cryptography involves systematically trying all possible keys until the correct one is found, relying on computational power rather than cryptographic weaknesses.',
    examObjective: '2.3 Explain various types of vulnerabilities',
    keywords: ['brute force', 'cryptographic attack', 'key space', 'systematic enumeration'],
    studyNote: 'Crypto attacks: Brute force (try all keys), Rainbow table (precomputed hashes), Side-channel (timing/power), Collision (hash conflicts)'
  },
  {
    id: 'tvm-022',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'IoT Vulnerabilities',
    scenario: 'Security researchers discover that a popular IoT device ships with a default administrative password that cannot be changed by users.',
    question: 'This vulnerability is an example of which common IoT security weakness?',
    options: [
      'Insufficient authentication/authorization',
      'Insecure network services',
      'Lack of secure update mechanism',
      'Use of insecure or outdated components'
    ],
    answer: 'A',
    explanation: 'Hardcoded default credentials that cannot be changed represent insufficient authentication/authorization, one of the OWASP IoT Top 10 vulnerabilities.',
    examObjective: '2.3 Explain various types of vulnerabilities',
    keywords: ['IoT security', 'default credentials', 'hardcoded passwords', 'authentication'],
    studyNote: 'IoT vulnerabilities: Weak authentication, insecure communications, poor update mechanisms, default credentials'
  },
  {
    id: 'tvm-023',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Threat Intelligence',
    scenario: 'Your security team receives indicators of compromise (IoCs) from a threat intelligence feed and needs to implement automated blocking of malicious IP addresses.',
    question: 'Which type of threat intelligence provides specific technical details like IP addresses, domain names, and file hashes?',
    options: [
      'Strategic threat intelligence',
      'Tactical threat intelligence', 
      'Technical threat intelligence',
      'Operational threat intelligence'
    ],
    answer: 'C',
    explanation: 'Technical threat intelligence provides specific technical indicators like IP addresses, domain names, file hashes, and other artifacts that can be used for automated detection and blocking.',
    examObjective: '2.1 Compare and contrast common threat actors and motivations',
    keywords: ['threat intelligence', 'IoCs', 'technical indicators', 'automated blocking'],
    studyNote: 'Threat intel types: Strategic (high-level trends), Tactical (TTPs), Technical (IoCs), Operational (specific campaigns)'
  },
  {
    id: 'tvm-024',
    domain: 'threats-vulnerabilities-mitigations',
    subdomain: 'Wireless Attacks',
    scenario: 'An attacker sets up a rogue wireless access point with the same SSID as a legitimate corporate network to intercept user credentials.',
    question: 'This wireless attack technique is commonly known as which type of attack?',
    options: [
      'Wi-Fi Protected Setup (WPS) attack',
      'Evil twin attack',
      'WEP cracking',
      'Bluetooth bluejacking'
    ],
    answer: 'B',
    explanation: 'An evil twin attack involves creating a rogue access point that mimics a legitimate network to trick users into connecting and potentially revealing credentials or sensitive information.',
    examObjective: '2.2 Explain common threat vectors and attack surfaces',
    keywords: ['evil twin', 'rogue access point', 'SSID spoofing', 'wireless attacks'],
    studyNote: 'Wireless attacks: Evil twin (rogue AP), WPS (PIN brute force), WEP cracking (weak encryption), Deauth (disconnect users)'
  },

  // Additional Domain 3: Security Architecture - Expanded
  {
    id: 'sa-019',
    domain: 'security-architecture',
    subdomain: 'Secure Network Design',
    scenario: 'Your organization is designing a network architecture that isolates different types of traffic and provides granular access control between network segments.',
    question: 'Which network segmentation technique uses software-defined networking to create logical network boundaries independent of physical infrastructure?',
    options: [
      'VLANs (Virtual Local Area Networks)',
      'Micro-segmentation',
      'Network Access Control (NAC)',
      'Air-gapped networks'
    ],
    answer: 'B',
    explanation: 'Micro-segmentation uses software-defined networking to create granular security zones and policies that can isolate individual workloads or applications, independent of physical network topology.',
    examObjective: '3.1 Compare and contrast security implications of different architecture models',
    keywords: ['micro-segmentation', 'software-defined networking', 'granular access control', 'logical boundaries'],
    studyNote: 'Network segmentation: VLANs (layer 2), Subnets (layer 3), Micro-segmentation (application-level), Air gaps (physical)'
  },
  {
    id: 'sa-020',
    domain: 'security-architecture',
    subdomain: 'Container Security',
    scenario: 'Your development team is containerizing applications and needs to implement security controls specifically designed for container environments.',
    question: 'Which security practice is most critical for container security during the build phase?',
    options: [
      'Runtime monitoring',
      'Image vulnerability scanning',
      'Network segmentation',
      'Access logging'
    ],
    answer: 'B',
    explanation: 'Image vulnerability scanning during the build phase identifies security vulnerabilities in container images before they are deployed, following the principle of shifting security left in the development lifecycle.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['container security', 'image scanning', 'vulnerability assessment', 'shift left'],
    studyNote: 'Container security phases: Build (image scanning), Deploy (policy enforcement), Runtime (monitoring), Registry (image management)'
  },
  {
    id: 'sa-021',
    domain: 'security-architecture',
    subdomain: 'Serverless Security',
    scenario: 'Your organization is migrating to a serverless architecture using cloud functions and needs to address security considerations unique to this model.',
    question: 'Which security concern is most unique to serverless computing compared to traditional server-based applications?',
    options: [
      'Data encryption in transit',
      'Function execution timeout and resource limits',
      'Network firewall configuration',
      'Operating system patching'
    ],
    answer: 'B',
    explanation: 'Serverless functions have unique security considerations around execution timeouts and resource limits that can be exploited for denial-of-service attacks or to bypass security controls, unlike traditional servers where these are controlled by the organization.',
    examObjective: '3.1 Compare and contrast security implications of different architecture models',
    keywords: ['serverless security', 'function timeouts', 'resource limits', 'cloud functions'],
    studyNote: 'Serverless security: Function permissions, timeout limits, cold start vulnerabilities, dependency management'
  },
  {
    id: 'sa-022',
    domain: 'security-architecture',
    subdomain: 'API Security',
    scenario: 'Your organization is implementing an API gateway to manage and secure access to microservices across multiple applications.',
    question: 'Which API security control is most effective at preventing abuse from automated attacks and ensuring fair usage?',
    options: [
      'API key authentication',
      'Rate limiting and throttling',
      'TLS encryption',
      'Input validation'
    ],
    answer: 'B',
    explanation: 'Rate limiting and throttling controls prevent API abuse by limiting the number of requests from individual clients, protecting against automated attacks, DDoS, and ensuring fair resource usage.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['API security', 'rate limiting', 'throttling', 'abuse prevention'],
    studyNote: 'API security: Rate limiting (abuse prevention), Authentication (identity), Authorization (access), Validation (input)'
  },
  {
    id: 'sa-023',
    domain: 'security-architecture',
    subdomain: 'Secure DevOps',
    scenario: 'Your organization wants to integrate security testing into the CI/CD pipeline to identify vulnerabilities early in the development process.',
    question: 'Which security testing approach analyzes source code for vulnerabilities without executing the application?',
    options: [
      'Dynamic Application Security Testing (DAST)',
      'Static Application Security Testing (SAST)',
      'Interactive Application Security Testing (IAST)',
      'Runtime Application Self-Protection (RASP)'
    ],
    answer: 'B',
    explanation: 'SAST (Static Application Security Testing) analyzes source code, bytecode, or binaries for security vulnerabilities without executing the application, making it ideal for early-stage security testing in CI/CD pipelines.',
    examObjective: '3.2 Given a scenario, apply security principles to secure enterprise infrastructure',
    keywords: ['SAST', 'static analysis', 'source code analysis', 'CI/CD security'],
    studyNote: 'Security testing: SAST (static/source), DAST (dynamic/running), IAST (interactive/runtime), RASP (runtime protection)'
  },
  {
    id: 'sa-024',
    domain: 'security-architecture',
    subdomain: 'Zero Trust Network Access',
    scenario: 'Your company is implementing a Zero Trust Network Access (ZTNA) solution to replace traditional VPN access for remote workers.',
    question: 'Which principle distinguishes ZTNA from traditional VPN access in terms of network trust assumptions?',
    options: [
      'ZTNA encrypts all network traffic',
      'ZTNA provides application-level access rather than network-level access',
      'ZTNA requires multi-factor authentication',
      'ZTNA supports mobile device access'
    ],
    answer: 'B',
    explanation: 'ZTNA provides application-level access based on identity and policy, rather than granting broad network access like traditional VPNs. Users only access specific applications they are authorized for, not entire network segments.',
    examObjective: '3.3 Compare and contrast concepts and strategies to protect data',
    keywords: ['ZTNA', 'application-level access', 'zero trust', 'network access'],
    studyNote: 'ZTNA vs VPN: ZTNA (app-specific access), VPN (network-level access), Zero trust (verify everything), Traditional (trust internal)'
  },

  // Additional Domain 4: Security Operations - Expanded
  {
    id: 'so-019',
    domain: 'security-operations',
    subdomain: 'Security Orchestration',
    scenario: 'Your SOC wants to automate the initial response to security alerts to reduce response time and free analysts for complex investigations.',
    question: 'Which technology platform is specifically designed to orchestrate and automate security operations workflows?',
    options: [
      'Security Information and Event Management (SIEM)',
      'Security Orchestration, Automation and Response (SOAR)',
      'Endpoint Detection and Response (EDR)',
      'Network Detection and Response (NDR)'
    ],
    answer: 'B',
    explanation: 'SOAR platforms are specifically designed to orchestrate security tools, automate repetitive tasks, and standardize incident response workflows, enabling faster and more consistent security operations.',
    examObjective: '4.1 Given a scenario, apply common security techniques to computing resources',
    keywords: ['SOAR', 'security orchestration', 'automation', 'workflow management'],
    studyNote: 'Security platforms: SIEM (log analysis), SOAR (orchestration), EDR (endpoint), NDR (network), XDR (extended detection)'
  },
  {
    id: 'so-020',
    domain: 'security-operations',
    subdomain: 'Threat Hunting',
    scenario: 'Your security team conducts proactive threat hunting to identify advanced threats that may have evaded automated detection systems.',
    question: 'Which threat hunting approach uses structured hypotheses based on known adversary tactics, techniques, and procedures?',
    options: [
      'Intelligence-driven hunting',
      'Situational awareness hunting',
      'Data-driven hunting',
      'Custom hunting'
    ],
    answer: 'A',
    explanation: 'Intelligence-driven hunting uses threat intelligence to develop hypotheses based on known adversary TTPs (Tactics, Techniques, and Procedures), focusing the hunt on specific behaviors and indicators.',
    examObjective: '4.2 Explain the security implications of proper hardware, software, and data asset management',
    keywords: ['threat hunting', 'intelligence-driven', 'TTPs', 'hypothesis-based'],
    studyNote: 'Threat hunting types: Intelligence-driven (TTP-based), Situational (environment-specific), Data-driven (analytics), Custom (organization-specific)'
  },
  {
    id: 'so-021',
    domain: 'security-operations',
    subdomain: 'Security Metrics',
    scenario: 'Your CISO needs to report security program effectiveness to the board of directors using meaningful metrics that demonstrate risk reduction.',
    question: 'Which metric would best demonstrate the effectiveness of an organization\'s vulnerability management program?',
    options: [
      'Number of vulnerabilities discovered',
      'Mean Time to Remediation (MTTR)',
      'Number of security tools deployed',
      'Security training completion rates'
    ],
    answer: 'B',
    explanation: 'Mean Time to Remediation (MTTR) measures how quickly vulnerabilities are fixed after discovery, directly indicating the effectiveness of the vulnerability management process in reducing exposure time.',
    examObjective: '4.1 Given a scenario, apply common security techniques to computing resources',
    keywords: ['security metrics', 'MTTR', 'vulnerability management', 'risk reduction'],
    studyNote: 'Key security metrics: MTTR (remediation speed), MTTD (detection time), Exposure window, Risk reduction percentage'
  },
  {
    id: 'so-022',
    domain: 'security-operations',
    subdomain: 'Malware Analysis',
    scenario: 'Your incident response team has isolated a suspicious file and needs to analyze its behavior without risking the production environment.',
    question: 'Which malware analysis approach involves executing the sample in a controlled environment to observe its behavior?',
    options: [
      'Static analysis',
      'Dynamic analysis',
      'Hybrid analysis',
      'Signature-based analysis'
    ],
    answer: 'B',
    explanation: 'Dynamic analysis involves executing malware in a controlled sandbox environment to observe its runtime behavior, system interactions, and network communications.',
    examObjective: '4.5 Explain the key aspects of digital forensics',
    keywords: ['malware analysis', 'dynamic analysis', 'sandbox', 'behavioral analysis'],
    studyNote: 'Malware analysis: Static (code examination), Dynamic (runtime behavior), Hybrid (both), Signature (pattern matching)'
  },
  {
    id: 'so-023',
    domain: 'security-operations',
    subdomain: 'Security Testing',
    scenario: 'Your organization conducts regular security assessments and wants to simulate real-world attack scenarios without prior knowledge of the internal systems.',
    question: 'Which type of penetration testing provides the most realistic simulation of an external attacker with no inside knowledge?',
    options: [
      'White box testing',
      'Gray box testing',
      'Black box testing',
      'Crystal box testing'
    ],
    answer: 'C',
    explanation: 'Black box testing simulates an external attacker with no prior knowledge of the internal systems, providing the most realistic assessment of how an organization would defend against unknown threats.',
    examObjective: '4.1 Given a scenario, apply common security techniques to computing resources',
    keywords: ['penetration testing', 'black box', 'external attacker', 'realistic simulation'],
    studyNote: 'Pen testing types: Black box (no knowledge), White box (full knowledge), Gray box (partial knowledge)'
  },
  {
    id: 'so-024',
    domain: 'security-operations',
    subdomain: 'Backup and Recovery',
    scenario: 'Your organization is developing a backup strategy that must ensure data can be recovered even if the primary and secondary backup systems are compromised.',
    question: 'Which backup strategy provides the highest level of protection against ransomware and other destructive attacks?',
    options: [
      'Incremental backups to cloud storage',
      'Air-gapped offline backups',
      'Real-time database replication',
      'Continuous data protection (CDP)'
    ],
    answer: 'B',
    explanation: 'Air-gapped offline backups are physically disconnected from the network and cannot be accessed by ransomware or network-based attacks, providing the highest level of protection for backup data.',
    examObjective: '4.2 Explain the security implications of proper hardware, software, and data asset management',
    keywords: ['backup strategy', 'air-gapped', 'offline backups', 'ransomware protection'],
    studyNote: 'Backup types: Full (complete), Incremental (changes), Differential (changes since full), Air-gapped (offline)'
  },

  // Additional Domain 5: Security Program Management - Expanded
  {
    id: 'spm-019',
    domain: 'security-program-management',
    subdomain: 'Compliance Frameworks',
    scenario: 'Your financial services organization must demonstrate compliance with multiple regulatory frameworks while avoiding duplicative controls.',
    question: 'Which approach allows organizations to map common controls across multiple compliance frameworks efficiently?',
    options: [
      'Control framework harmonization',
      'Regulatory gap analysis',
      'Compliance automation',
      'Audit standardization'
    ],
    answer: 'A',
    explanation: 'Control framework harmonization involves mapping and aligning common controls across multiple frameworks (e.g., SOX, PCI DSS, ISO 27001) to reduce duplication and streamline compliance efforts.',
    examObjective: '5.1 Summarize elements of effective security governance',
    keywords: ['control harmonization', 'compliance frameworks', 'common controls', 'efficiency'],
    studyNote: 'Compliance efficiency: Harmonization (align controls), Automation (reduce manual work), Mapping (show relationships)'
  },
  {
    id: 'spm-020',
    domain: 'security-program-management',
    subdomain: 'Vendor Risk Management',
    scenario: 'Your organization is evaluating a cloud service provider that will process sensitive customer data and needs to assess their security posture.',
    question: 'Which third-party security assessment provides independent verification of a service provider\'s security controls?',
    options: [
      'Self-assessment questionnaire',
      'SOC 2 Type II report',
      'Vendor security policy review',
      'Contract security clauses'
    ],
    answer: 'B',
    explanation: 'SOC 2 Type II reports provide independent third-party attestation of a service organization\'s security controls over a period of time, offering objective verification of security effectiveness.',
    examObjective: '5.3 Explain types and purposes of audits and assessments',
    keywords: ['SOC 2 Type II', 'third-party assessment', 'independent verification', 'vendor risk'],
    studyNote: 'Vendor assessments: SOC 2 (service orgs), SOC 1 (financial controls), ISO 27001 (certification), Questionnaires (self-reported)'
  },
  {
    id: 'spm-021',
    domain: 'security-program-management',
    subdomain: 'Security Training and Awareness',
    scenario: 'Your organization wants to implement a security awareness program that changes employee behavior and reduces human-factor security risks.',
    question: 'Which security awareness training approach is most effective at creating lasting behavioral change?',
    options: [
      'Annual mandatory training sessions',
      'Simulated phishing campaigns with immediate feedback',
      'Security policy distribution',
      'Quarterly security newsletters'
    ],
    answer: 'B',
    explanation: 'Simulated phishing campaigns with immediate feedback provide experiential learning that directly relates to real threats, creating stronger behavioral change than passive training methods.',
    examObjective: '5.1 Summarize elements of effective security governance',
    keywords: ['security awareness', 'behavioral change', 'simulated phishing', 'experiential learning'],
    studyNote: 'Effective training: Experiential (hands-on), Targeted (role-specific), Continuous (ongoing), Measured (track behavior)'
  },
  {
    id: 'spm-022',
    domain: 'security-program-management',
    subdomain: 'Privacy Impact Assessment',
    scenario: 'Your organization is launching a new customer data analytics platform and needs to evaluate privacy risks before implementation.',
    question: 'Which assessment methodology helps identify and mitigate privacy risks during system design and development?',
    options: [
      'Privacy Impact Assessment (PIA)',
      'Data Loss Prevention (DLP) analysis',
      'Business Impact Analysis (BIA)',
      'Risk assessment matrix'
    ],
    answer: 'A',
    explanation: 'Privacy Impact Assessments (PIAs) systematically identify privacy risks associated with new systems, processes, or programs and help implement appropriate privacy safeguards during design.',
    examObjective: '5.4 Given a scenario, implement security awareness practices',
    keywords: ['PIA', 'privacy impact assessment', 'privacy risks', 'system design'],
    studyNote: 'Privacy assessments: PIA (privacy risks), DPIA (GDPR requirement), TIA (threshold assessment), Privacy by design'
  },
  {
    id: 'spm-023',
    domain: 'security-program-management',
    subdomain: 'Security Metrics and KPIs',
    scenario: 'Your security program needs to demonstrate value to executive leadership using metrics that align with business objectives.',
    question: 'Which type of security metric best demonstrates the business value of security investments to executive leadership?',
    options: [
      'Technical metrics (e.g., number of patches applied)',
      'Risk-based metrics (e.g., risk reduction achieved)',
      'Compliance metrics (e.g., audit findings resolved)',
      'Operational metrics (e.g., incident response time)'
    ],
    answer: 'B',
    explanation: 'Risk-based metrics demonstrate how security investments reduce business risk and potential financial impact, which resonates with executive leadership\'s focus on business value and return on investment.',
    examObjective: '5.1 Summarize elements of effective security governance',
    keywords: ['security metrics', 'business value', 'risk reduction', 'executive reporting'],
    studyNote: 'Metric types: Technical (operational), Risk-based (business impact), Compliance (regulatory), Process (efficiency)'
  },
  {
    id: 'spm-024',
    domain: 'security-program-management',
    subdomain: 'Crisis Communication',
    scenario: 'Your organization has experienced a significant data breach and needs to communicate with stakeholders while minimizing legal and reputational damage.',
    question: 'Which principle is most important when communicating about a security incident to external stakeholders?',
    options: [
      'Providing complete technical details',
      'Minimizing disclosure to avoid liability',
      'Transparency within legal and regulatory constraints',
      'Delaying communication until investigation is complete'
    ],
    answer: 'C',
    explanation: 'Effective crisis communication balances transparency with legal and regulatory requirements, providing stakeholders with necessary information while protecting the organization from additional legal exposure.',
    examObjective: '5.2 Explain elements of the risk management process',
    keywords: ['crisis communication', 'transparency', 'stakeholder management', 'regulatory constraints'],
    studyNote: 'Crisis communication: Transparency (build trust), Timeliness (meet requirements), Accuracy (avoid misinformation), Legal compliance'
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