import type { Localized } from "@/lib/i18n";

export type ExperienceItem = {
  type: "work" | "education";
  role: Localized;
  place: string;
  period: string;
  description: Localized;
  tags: string[];
};

export const experienceItems: ExperienceItem[] = [
  {
    type: "work",
    role: {
      es: "Analista de Soporte TI · Práctica Laboral",
      en: "IT Support Analyst · Internship",
    },
    place: "SGS Chile",
    period: "04/2026 · 08/2026",
    description: {
      es: "Soporte técnico N1 presencial walk-in, diagnosticando y resolviendo incidencias en el momento. Gestioné la renovación de 22 equipos vencidos (15 laptops y 7 desktops), coordinando instalación y puesta en marcha en los laboratorios de la compañía.",
      en: "On-site L1 walk-in support, diagnosing and resolving incidents on the spot. I managed the renewal of 22 outdated machines (15 laptops and 7 desktops), coordinating installation and setup across the company's labs.",
    },
    tags: ["Soporte N1", "Hardware", "Windows", "Walk-in"],
  },
  {
    type: "work",
    role: {
      es: "Pre-práctica · Integración de Plataformas",
      en: "Pre-internship · Platform Integration",
    },
    place: "CFT ENAC",
    period: "06/2025 · 07/2025",
    description: {
      es: "Automaticé la generación de reportes gerenciales con procesos ETL en SSIS, consolidando Excel disperso y bases .bak en un modelo relacional en SQL Server (Reporte_Comuna, Reporte_Owner). Eliminé la distribución manual: 10 reportes semanales se envían solos por correo. Documenté el proceso y presenté los resultados al equipo.",
      en: "I automated management reporting with SSIS ETL processes, consolidating scattered Excel files and .bak databases into a single relational model in SQL Server (Reporte_Comuna, Reporte_Owner). I removed manual distribution: 10 weekly reports now send themselves by email. I documented the whole process and presented results to the ENAC team.",
    },
    tags: ["SQL Server", "SSIS", "ETL", "Automatización"],
  },
  {
    type: "education",
    role: {
      es: "Técnico en Informática, mención Ciberseguridad",
      en: "Computer Technician, Cybersecurity mention",
    },
    place: "CFT ENAC",
    period: "Egresado 2026",
    description: {
      es: "Formación técnica en informática con mención en ciberseguridad.",
      en: "Technical training in IT with a cybersecurity mention.",
    },
    tags: ["Ciberseguridad", "Redes", "Bases de datos"],
  },
  {
    type: "education",
    role: {
      es: "Técnico Profesional, Artes Gráficas",
      en: "Professional Technician, Graphic Arts",
    },
    place: "Centro Educacional Colegio San Lorenzo",
    period: "Egreso 2023",
    description: {
      es: "Formación técnico-profesional previa al estudio de informática.",
      en: "Technical-vocational training before studying IT.",
    },
    tags: ["Artes Gráficas"],
  },
];
