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
 * Proyectos que aparecen en la sección "Proyectos", alineados con
 * github.com/sixbloq. Revisa que las URLs de los repos existan.
 */
export const projects: Project[] = [
  {
    title: "Phish Analyzer",
    description: {
      es: "Analizador de phishing para correos .eml, 100 % offline. Revisa cabeceras, SPF/DKIM/DMARC, enlaces, adjuntos y lenguaje de urgencia, y emite un veredicto con puntuación. Solo biblioteca estándar de Python.",
      en: "Phishing analyzer for .eml emails, 100% offline. It inspects headers, SPF/DKIM/DMARC, links, attachments and urgency language, and outputs a scored verdict. Python standard library only.",
    },
    tags: ["Python", "Seguridad", "CLI", "Email"],
    year: "2026",
    repo: "https://github.com/sixbloq/phish-analyzer",
  },
  {
    title: "Port Scanner",
    description: {
      es: "Escáner de puertos TCP concurrente sin dependencias externas. Soporta IP, hostname o CIDR, listas y rangos de puertos, detección de servicios por banner y salida JSON para automatizar.",
      en: "Concurrent TCP port scanner with no external dependencies. Supports IP, hostname or CIDR, port lists and ranges, banner-based service detection and JSON output for automation.",
    },
    tags: ["Python", "Redes", "Concurrencia", "CLI"],
    year: "2026",
    repo: "https://github.com/sixbloq/port-scanner",
  },
  {
    title: "Albion Gremio Bot",
    description: {
      es: "Bot de Discord para un gremio de Albion Online (Python, discord.py): verificación de miembros, reclutamiento con tickets, eventos y ausencias, economía con regears y fondo de gremio, CTAs, alianzas, reportes automáticos y permisos por rango.",
      en: "Discord bot for an Albion Online guild (Python, discord.py): member verification, ticket-based recruitment, events and absences, regear and guild-fund economy, CTAs, alliances, automatic reports and rank-based permissions.",
    },
    tags: ["Python", "discord.py", "Bot", "Automatización"],
    year: "2026",
    repo: "https://github.com/sixbloq/AlbionGremio-Bot",
  },
  {
    title: "Safe Way",
    description: {
      es: "App móvil tipo Waze construida con Expo y React Native para visualizar zonas peligrosas en un mapa: marcadores por nivel de riesgo, reportes de incidentes con geolocalización, login local y suscripción VIP simulada.",
      en: "Waze-style mobile app built with Expo and React Native to visualize dangerous areas on a map: risk-level markers, geolocated incident reports, local login and a mocked VIP subscription.",
    },
    tags: ["React Native", "Expo", "TypeScript", "Móvil"],
    year: "2026",
    repo: "https://github.com/sixbloq/safe-way-app",
  },
  {
    title: "Arch Installer Tools",
    description: {
      es: "Instalador interactivo (dialog) de herramientas de pentesting y ocio para Arch Linux, por categorías (reconocimiento, explotación, post-explotación): detecta lo ya instalado y muestra un resumen final.",
      en: "Interactive (dialog) pentesting and entertainment tool installer for Arch Linux, organized by category (recon, exploitation, post-exploitation): it detects what's already installed and prints a final summary.",
    },
    tags: ["Bash", "Arch Linux", "Pentesting", "CLI"],
    year: "2025",
    repo: "https://github.com/sixbloq/Arch-Installer-tools-for-Pentest",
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
