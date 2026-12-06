import type { Lang } from "@/lib/i18n";

const es = {
  nav: {
    about: "Sobre mí",
    projects: "Proyectos",
    security: "Ciberseguridad",
    experience: "Experiencia",
    blog: "Blog",
    contact: "Contacto",
  },
  theme: {
    toLight: "Cambiar a modo claro",
    toDark: "Cambiar a modo oscuro",
  },
  common: {
    available: "Disponible para oportunidades",
    viewProjects: "Ver proyectos",
    downloadCv: "Descargar CV",
    readMore: "Leer más",
    readPost: "Leer artículo",
    backToBlog: "Volver al blog",
    allPosts: "Ver todos los artículos",
    openRepo: "Repositorio",
    openDemo: "Demo",
    emailMe: "Escríbeme",
    copy: "Copiar correo",
    copied: "¡Copiado!",
    minRead: "min de lectura",
    backToTop: "Volver arriba",
  },
  hero: {
    greeting: "Hola, soy",
  },
  about: {
    title: "Sobre mí",
    description: "Quién soy, qué hago y qué me gusta construir.",
    skills: "Stack y habilidades",
  },
  projects: {
    title: "Proyectos",
    description:
      "Cosas que he construido: herramientas de seguridad, experimentos y este mismo sitio.",
  },
  security: {
    title: "Ciberseguridad",
    description: "Certificaciones, writeups y retos que van sumando.",
    kinds: {
      cert: "Certificación",
      writeup: "Writeup",
      ctf: "CTF",
    },
  },
  experience: {
    title: "Experiencia y CV",
    description: "Dónde he trabajado, qué he estudiado y qué sé hacer.",
    work: "Experiencia",
    education: "Formación",
    present: "Presente",
    cvTitle: "Mi CV completo",
    cvText:
      "Un resumen de mi trayectoria, estudios y habilidades en un solo PDF, listo para reclutadores.",
  },
  blog: {
    title: "Blog",
    description: "Notas sobre desarrollo, seguridad y lo que voy aprendiendo.",
    all: "Todos los artículos",
  },
  contact: {
    title: "Hablemos",
    description:
      "¿Tienes un proyecto, una propuesta o una oferta? Mi bandeja de entrada está abierta.",
    cta: "¿Trabajamos juntos?",
  },
  footer: {
    made: "Diseñado y construido con Next.js, React y Tailwind CSS.",
    rights: "Todos los derechos reservados.",
  },
};

export type Dictionary = typeof es;

const en: Dictionary = {
  nav: {
    about: "About",
    projects: "Projects",
    security: "Security",
    experience: "Experience",
    blog: "Blog",
    contact: "Contact",
  },
  theme: {
    toLight: "Switch to light mode",
    toDark: "Switch to dark mode",
  },
  common: {
    available: "Open to opportunities",
    viewProjects: "View projects",
    downloadCv: "Download CV",
    readMore: "Read more",
    readPost: "Read article",
    backToBlog: "Back to blog",
    allPosts: "View all articles",
    openRepo: "Repository",
    openDemo: "Live demo",
    emailMe: "Email me",
    copy: "Copy email",
    copied: "Copied!",
    minRead: "min read",
    backToTop: "Back to top",
  },
  hero: {
    greeting: "Hi, I'm",
  },
  about: {
    title: "About me",
    description: "Who I am, what I do and what I like to build.",
    skills: "Stack & skills",
  },
  projects: {
    title: "Projects",
    description:
      "Things I've built: security tools, experiments and this very site.",
  },
  security: {
    title: "Cybersecurity",
    description: "Certifications, writeups and challenges that keep adding up.",
    kinds: {
      cert: "Certification",
      writeup: "Writeup",
      ctf: "CTF",
    },
  },
  experience: {
    title: "Experience & CV",
    description: "Where I've worked, what I studied and what I can do.",
    work: "Experience",
    education: "Education",
    present: "Present",
    cvTitle: "My full CV",
    cvText:
      "A summary of my career, studies and skills in a single PDF, ready for recruiters.",
  },
  blog: {
    title: "Blog",
    description: "Notes on development, security and what I keep learning.",
    all: "All articles",
  },
  contact: {
    title: "Let's talk",
    description:
      "Got a project, a proposal or a job offer? My inbox is open.",
    cta: "Shall we work together?",
  },
  footer: {
    made: "Designed and built with Next.js, React and Tailwind CSS.",
    rights: "All rights reserved.",
  },
};

export const dictionaries: Record<Lang, Dictionary> = { es, en };
