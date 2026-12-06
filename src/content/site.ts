import type { Localized } from "@/lib/i18n";

/**
 * Datos personales del sitio. El resto del sitio se actualiza solo.
 */
export const site = {
  name: "Ignacio Saavedra",
  handle: "sixbloq",
  url: "https://sixbloq.dev",
  email: "ignacio.saavedra@sixbloq.dev",
  cvUrl: "/cv.pdf",
  location: {
    es: "Santiago, Chile · Disponible en remoto",
    en: "Santiago, Chile · Open to remote",
  } satisfies Localized,
  role: {
    es: "Técnico en Informática · Pentester junior en formación",
    en: "IT Technician · Junior pentester in training",
  } satisfies Localized,
  tagline: {
    es: "Me formé en informática con mención en ciberseguridad y me muevo cómodo entre el soporte técnico, la automatización de datos y el pentesting. Busco aportar en un equipo de seguridad ofensiva, análisis de vulnerabilidades o SOC.",
    en: "I trained in IT with a cybersecurity focus and I'm comfortable across technical support, data automation and pentesting. I'm looking to contribute to an offensive security, vulnerability analysis or SOC team.",
  } satisfies Localized,
  interests: {
    es: "seguridad ofensiva · SOC · automatización",
    en: "offensive security · SOC · automation",
  } satisfies Localized,
  bio: [
    {
      es: "Soy Técnico en Informática egresado, mención Ciberseguridad. Tengo experiencia en soporte técnico N1 y en automatización de procesos ETL y bases de datos, además de certificaciones como Pre-Security (TryHackMe) e Introduction to Cybersecurity (Cisco). Actualmente preparo el eJPT.",
      en: "I'm a Computer Technician graduate with a Cybersecurity mention. I have experience in L1 technical support and in automating ETL processes and databases, plus certifications such as Pre-Security (TryHackMe) and Introduction to Cybersecurity (Cisco). I'm currently preparing for the eJPT.",
    },
    {
      es: "Quiero incorporarme a un equipo de ciberseguridad ofensiva, análisis de vulnerabilidades o SOC donde aportar capacidad de automatización y análisis técnico. Fuera del trabajo experimento con laboratorios y CTFs y construyo mis propias herramientas, como un analizador de phishing y un escáner de puertos en Python.",
      en: "I want to join an offensive security, vulnerability analysis or SOC team where I can contribute automation skills and technical analysis. Outside work I experiment with labs and CTFs and build my own tools, such as a phishing analyzer and a port scanner in Python.",
    },
  ] satisfies Localized[],
  stats: [
    {
      value: "22",
      label: {
        es: "equipos renovados en SGS",
        en: "devices renewed at SGS",
      },
    },
    {
      value: "40",
      label: {
        es: "equipos de laboratorio monitoreados",
        en: "lab computers monitored",
      },
    },
    {
      value: "10",
      label: {
        es: "reportes semanales automatizados",
        en: "weekly reports automated",
      },
    },
  ] satisfies { value: string; label: Localized }[],
  skills: [
    {
      group: { es: "Ciberseguridad y pentesting", en: "Cybersecurity & pentesting" },
      items: [
        "Nmap",
        "Metasploit",
        "Burp Suite",
        "sqlmap",
        "Hydra",
        "Aircrack-ng",
        "Ffuf",
        "Wireshark",
        "Responder",
        "John the Ripper",
      ],
    },
    {
      group: { es: "Bases de datos y ETL", en: "Databases & ETL" },
      items: ["SQL Server", "MySQL", "SSIS", "Modelado de datos", "Restauración .bak"],
    },
    {
      group: { es: "Lenguajes", en: "Languages" },
      items: ["Python", "Rust", "TypeScript", "C++", "C#", "JavaScript", "Lua", "Bash"],
    },
    {
      group: { es: "Sistemas operativos", en: "Operating systems" },
      items: ["Linux", "Windows"],
    },
  ] satisfies { group: Localized; items: string[] }[],
  socials: [
    { label: "GitHub", href: "https://github.com/sixbloq", icon: "github" },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/ignacio-saavedra-guerra",
      icon: "linkedin",
    },
    {
      label: "Discord",
      href: "https://discord.gg/jV8zGx94BA",
      icon: "discord",
    },
    {
      label: "Email",
      href: "mailto:ignacio.saavedra@sixbloq.dev",
      icon: "mail",
    },
  ] satisfies {
    label: string;
    href: string;
    icon: "github" | "linkedin" | "discord" | "mail";
  }[],
};
