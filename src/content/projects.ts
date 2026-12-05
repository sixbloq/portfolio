import type { Localized } from "@/lib/i18n";

export type Project = {
  title: string;
  description: Localized;
  tags: string[];
  year: string;
  repo?: string;
  demo?: string;
};

/**
 * Proyectos que aparecen en la sección "Proyectos".
 * Revisa que las URLs de los repos existan en tu GitHub.
 */
export const projects: Project[] = [
  {
    title: "Phish Analyzer",
    description: {
      es: "Analizador de phishing para correos .eml, 100 % offline. Revisa cabeceras, SPF/DKIM/DMARC, enlaces, adjuntos y lenguaje de urgencia, y emite un veredicto con puntuación. Solo biblioteca estándar de Python.",
      en: "Phishing analyzer for .eml emails, 100% offline. It inspects headers, SPF/DKIM/DMARC, links, attachments and urgency language, and outputs a scored verdict. Python standard library only.",
    },
    tags: ["Python", "Seguridad", "CLI", "Email"],
    year: "2025",
    repo: "https://github.com/sixbloq/phish-analyzer",
  },
  {
    title: "Port Scanner",
    description: {
      es: "Escáner de puertos TCP concurrente sin dependencias externas. Soporta IP, hostname o CIDR, listas y rangos de puertos, detección de servicios por banner y salida JSON para automatizar.",
      en: "Concurrent TCP port scanner with no external dependencies. Supports IP, hostname or CIDR, port lists and ranges, banner-based service detection and JSON output for automation.",
    },
    tags: ["Python", "Redes", "Concurrencia", "CLI"],
    year: "2025",
    repo: "https://github.com/sixbloq/port-scanner",
  },
  {
    title: "Control y monitoreo de laboratorios",
    description: {
      es: "Sistema de control y monitoreo de acceso para 40 equipos de laboratorio: restricción de aplicaciones y sitios web y bloqueo remoto de equipos, con scripts en Bash integrados con Epoptes.",
      en: "Access control and monitoring system for 40 lab computers: application and website restrictions plus remote machine locking, built with Bash scripts integrated with Epoptes.",
    },
    tags: ["Bash", "Epoptes", "Linux", "Redes"],
    year: "2025",
  },
  {
    title: "Este portafolio",
    description: {
      es: "Sitio bilingüe ES/EN construido con Next.js, React y Tailwind CSS, con blog incluido y despliegue continuo en Vercel.",
      en: "Bilingual ES/EN site built with Next.js, React and Tailwind CSS, with a built-in blog and continuous deployment on Vercel.",
    },
    tags: ["Next.js", "React", "Tailwind", "TypeScript"],
    year: "2026",
    repo: "https://github.com/sixbloq/portfolio",
    demo: "https://sixbloq.dev",
  },
];
