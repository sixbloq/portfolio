import type { Localized } from "@/lib/i18n";

export type SecurityKind = "cert" | "writeup" | "ctf";

export type SecurityItem = {
  kind: SecurityKind;
  title: string;
  issuer: string;
  date?: string;
  description: Localized;
  link?: string;
};

export const securityItems: SecurityItem[] = [
  {
    kind: "cert",
    title: "Pre-Security Certificate",
    issuer: "TryHackMe",
    date: "2025",
    description: {
      es: "Certificación introductoria de ciberseguridad: fundamentos de redes, Linux, web y seguridad ofensiva básica sobre laboratorios prácticos.",
      en: "Introductory cybersecurity certification: networking, Linux, web fundamentals and basic offensive security on hands-on labs.",
    },
    link: "https://tryhackme.com/p/sixbloq",
  },
  {
    kind: "cert",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    date: "2025",
    description: {
      es: "Fundamentos de ciberseguridad: amenazas comunes, protección de datos, seguridad de redes y concienciación en el entorno digital.",
      en: "Cybersecurity fundamentals: common threats, data protection, network security and awareness in the digital world.",
    },
    link: "https://www.netacad.com",
  },
  {
    kind: "cert",
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    description: {
      es: "Fundamentos de redes: modelos de comunicación, direccionamiento IP, protocolos y resolución de problemas básicos.",
      en: "Networking fundamentals: communication models, IP addressing, protocols and basic troubleshooting.",
    },
    link: "https://www.netacad.com",
  },
  {
    kind: "cert",
    title: "Fundamentos de ciberseguridad",
    issuer: "Cisco Networking Academy",
    description: {
      es: "Conceptos esenciales de seguridad: amenazas, vulnerabilidades, defensa y respuesta ante incidentes.",
      en: "Essential security concepts: threats, vulnerabilities, defense and incident response.",
    },
    link: "https://www.netacad.com",
  },
  {
    kind: "cert",
    title: "Ethical Hacker Certification",
    issuer: "Cisco Networking Academy",
    description: {
      es: "Certificación en hacking ético: fundamentos de seguridad ofensiva, mentalidad del atacante y pruebas de penetración éticas.",
      en: "Ethical hacking certification: offensive security fundamentals, attacker mindset and ethical penetration testing.",
    },
    link: "https://www.netacad.com",
  },
  {
    kind: "writeup",
    title: "Writeups de Hack The Box",
    issuer: "GitHub",
    date: "2026",
    description: {
      es: "Resoluciones de máquinas de Hack The Box publicadas en mi repositorio: enumeración, explotación y escalada de privilegios, paso a paso.",
      en: "Hack The Box machine writeups published in my repository: enumeration, exploitation and privilege escalation, step by step.",
    },
    link: "https://github.com/sixbloq/htb-writeups",
  },
];
