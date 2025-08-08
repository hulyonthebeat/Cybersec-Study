import { Question } from '@/types/game';

export const questionBank: Question[] = [
  // Level 1 - Basic
  {
    level: 1,
    prompt: "Phishing email spoofed as your CEO urges you to open a 'quarterly bonus' link.",
    options: [
      "Disable SSL/TLS domain-wide",
      "Run user awareness training and report campaign",
      "Increase RAID level for mail server",
      "Implement BGP anycast"
    ],
    answer: 'B',
    explanation: "Security awareness + phishing reporting addresses social engineering."
  },
  {
    level: 1,
    prompt: "Workstation shows repeated failed logins followed by a successful one outside business hours.",
    options: [
      "Implement account lockout and review audit logs",
      "Replace HDD with SSD",
      "Disable Wi-Fi on the router",
      "Turn off DNSSEC"
    ],
    answer: 'A',
    explanation: "Account lockout policies and audit log review mitigate brute force and detect compromise."
  },
  {
    level: 1,
    prompt: "Public-facing web app vulnerable to SQL injection.",
    options: [
      "Apply WAF rules and parameterized queries",
      "Enable FTP access for admins",
      "Use MD5 to hash HTML pages",
      "Disable HTTPS for performance"
    ],
    answer: 'A',
    explanation: "WAF + parameterized queries directly mitigate SQL injection."
  },
  // Level 2 - Intermediate
  {
    level: 2,
    prompt: "Suspicious ARP traffic; users complain of intermittent TLS certificate warnings.",
    options: [
      "Enable port security and dynamic ARP inspection (DAI) on switches",
      "Disable TLS 1.2",
      "Move all clients to a guest VLAN",
      "Use RAID-10 on core switch"
    ],
    answer: 'A',
    explanation: "DAI + port security mitigate ARP spoofing/poisoning, a MITM precursor."
  },
  {
    level: 2,
    prompt: "Ransomware detected encrypting file shares.",
    options: [
      "Isolate host, disable SMB, restore from offline backups",
      "Rotate SSL certificates",
      "Deploy GRE tunnels",
      "Upgrade to Wi-Fi 6E"
    ],
    answer: 'A',
    explanation: "Containment + disabling SMB + restoring from offline backups is correct IR flow."
  },
  {
    level: 2,
    prompt: "Developer checked API key into a public Git repo.",
    options: [
      "Revoke/rotate the key, implement secret scanning & pre-commit hooks",
      "Enable Telnet access for quick fixes",
      "Compress the repo",
      "Switch to MD5 for faster hashing"
    ],
    answer: 'A',
    explanation: "Key rotation + secret scanning and hooks prevent recurrence."
  },
  // Level 3 - Advanced
  {
    level: 3,
    prompt: "Users receive 'certificate not trusted' errors for your internal portal after a CA change.",
    options: [
      "Update trust store and ensure full cert chain is presented",
      "Disable OCSP",
      "Switch site to HTTP only",
      "Shorten DHCP lease time"
    ],
    answer: 'A',
    explanation: "Trust errors stem from missing/unknown intermediates or roots."
  },
  {
    level: 3,
    prompt: "You must securely exchange symmetric keys with remote partners.",
    options: [
      "Use RSA/ECC to exchange the key; then use AES for bulk data",
      "Use Base64 to obfuscate the key",
      "Store the key in DNS TXT records",
      "Transmit the key over HTTP with Gzip"
    ],
    answer: 'A',
    explanation: "Asymmetric crypto for key exchange, symmetric for data."
  },
  {
    level: 3,
    prompt: "A software update file was modified in transit. You need integrity verification.",
    options: [
      "Distribute a SHA-256 hash/signature and verify before install",
      "Use gzip compression",
      "Rely on CDN caching",
      "Use longer file names"
    ],
    answer: 'A',
    explanation: "Hash/signature verification ensures integrity."
  },
  {
    level: 3,
    prompt: "Mutual authentication required between client and server.",
    options: [
      "Implement mTLS with client certs and a private PKI",
      "Use HTTP Basic Auth over HTTP",
      "Rely on IP whitelisting",
      "Use WEP for link security"
    ],
    answer: 'A',
    explanation: "mTLS with client certs provides mutual authentication."
  },
  {
    level: 3,
    prompt: "Rogue Wi-Fi AP mimicking your SSID detected.",
    options: [
      "Enable 802.1X/EAP-TLS and use WIPS for rogue AP detection",
      "Switch to WPA2-PSK",
      "Lower transmit power",
      "Replace switches with hubs"
    ],
    answer: 'A',
    explanation: "Enterprise 802.1X with certs + WIPS detects rogue APs."
  }
];
