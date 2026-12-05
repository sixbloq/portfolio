import type { Localized } from "@/lib/i18n";

export type Post = {
  slug: string;
  date: string;
  readingTime: number;
  tags: string[];
  title: Localized;
  excerpt: Localized;
  body: Localized<string[]>;
};

/**
 * Artículos del blog. Para publicar uno nuevo, añade un objeto aquí:
 * aparecerá en la home, en /blog y tendrá su propia página en /blog/[slug].
 */
export const posts: Post[] = [
  {
    slug: "desplegar-portafolio-en-vercel",
    date: "2026-11-28",
    readingTime: 4,
    tags: ["Next.js", "Vercel", "Tutorial"],
    title: {
      es: "Cómo desplegué este portafolio en Vercel",
      en: "How I deployed this portfolio on Vercel",
    },
    excerpt: {
      es: "De local a producción en cinco minutos: los pasos que uso para publicar un sitio de Next.js gratis.",
      en: "From local to production in five minutes: the steps I use to ship a Next.js site for free.",
    },
    body: {
      es: [
        "Tener un portafolio en local está bien, pero hasta que no tiene una URL pública no existe. Este sitio vive en Vercel, conectado directamente a un repositorio de GitHub: cada push a main lo redeplega solo.",
        "El proceso es corto: subes el proyecto a GitHub, entras en vercel.com, importas el repositorio y Vercel detecta Next.js automáticamente. No hace falta configurar casi nada.",
        "Lo que sí conviene cuidar es el dominio: puedes usar el subdominio gratuito *.vercel.app o conectar tu propio dominio desde la configuración del proyecto. También conviene revisar las variables de entorno si algún día el sitio deja de ser estático.",
        "Y si prefieres Netlify, el flujo es casi idéntico: conecta el repo, define npm run build como comando de build y usa el adaptador oficial de Next.js. Lo importante es automatizar: el portafolio debe actualizarse empujando código, no subiendo archivos a mano.",
      ],
      en: [
        "Having a portfolio locally is fine, but until it has a public URL it doesn't exist. This site lives on Vercel, connected directly to a GitHub repository: every push to main redeploys it automatically.",
        "The process is short: push the project to GitHub, go to vercel.com, import the repository and Vercel detects Next.js on its own. Almost nothing needs to be configured.",
        "What's worth taking care of is the domain: you can use the free *.vercel.app subdomain or hook up your own domain from the project settings. It's also worth reviewing environment variables if the site ever stops being static.",
        "And if you prefer Netlify, the flow is nearly identical: connect the repo, set npm run build as the build command and use the official Next.js adapter. The important part is automating: a portfolio should update by pushing code, not by uploading files by hand.",
      ],
    },
  },
  {
    slug: "construyendo-un-analizador-de-phishing",
    date: "2026-10-12",
    readingTime: 5,
    tags: ["Python", "Seguridad", "Phishing"],
    title: {
      es: "Construyendo un analizador de phishing en Python",
      en: "Building a phishing analyzer in Python",
    },
    excerpt: {
      es: "Qué revisa un correo sospechoso y cómo automatizar el análisis sin subir nada a la nube.",
      en: "What a suspicious email reveals and how to automate the analysis without uploading anything to the cloud.",
    },
    body: {
      es: [
        "Un correo de phishing es un montón de pequeñas mentiras: un remitente que no coincide con el Return-Path, un dominio con punycode, un enlace que dice ser tu banco pero apunta a otra IP. Cada mentira, por separado, es débil; juntas cuentan una historia.",
        "En Phish Analyzer decidí que todo el análisis fuera offline: el correo puede contener datos sensibles y no tiene sentido subirlo a una API de terceros. El programa parsea el .eml, revisa cabeceras y autenticación (SPF, DKIM, DMARC), extrae enlaces y adjuntos, y suma señales de urgencia en el texto.",
        "Cada hallazgo suma puntos y el veredicto final va de bajo a crítico. Lo interesante no es la puntuación, sino la explicación: un informe que diga por qué un correo es sospechoso es mucho más útil que un simple semáforo rojo.",
        "El proyecto está escrito solo con la biblioteca estándar y tiene tests. Se usa así: python -m phishanalyzer correo.eml. Si te dedicas a esto, automatizar el triaje te devuelve horas cada semana.",
      ],
      en: [
        "A phishing email is a pile of small lies: a sender that doesn't match the Return-Path, a punycode domain, a link that claims to be your bank but points to another IP. Each lie, on its own, is weak; together they tell a story.",
        "In Phish Analyzer I decided the whole analysis would be offline: an email can contain sensitive data and there's no point uploading it to a third-party API. The program parses the .eml, checks headers and authentication (SPF, DKIM, DMARC), extracts links and attachments, and adds urgency signals from the text.",
        "Every finding adds points and the final verdict ranges from low to critical. The interesting part isn't the score, it's the explanation: a report that says why an email is suspicious is far more useful than a simple red light.",
        "The project is written with the standard library only and has tests. Usage: python -m phishanalyzer email.eml. If you work in this field, automating triage gives you hours back every week.",
      ],
    },
  },
  {
    slug: "mi-entorno-de-desarrollo-en-arch-linux",
    date: "2026-09-05",
    readingTime: 3,
    tags: ["Linux", "Setup", "Productividad"],
    title: {
      es: "Mi entorno de desarrollo en Arch Linux",
      en: "My development environment on Arch Linux",
    },
    excerpt: {
      es: "Hyprland, terminal y las herramientas que uso todos los días.",
      en: "Hyprland, terminal and the tools I use every day.",
    },
    body: {
      es: [
        "Trabajo en Arch Linux con Hyprland como compositor. Un escritorio que se configura con archivos de texto me obliga a entender lo que uso, y eso acaba mejorando cómo depuro problemas.",
        "Mi stack diario: una terminal ligera, Neovim y VS Code alternados según el proyecto, zsh con alias bien pensados y un montón de scripts pequeños que viven en ~/bin.",
        "Para este portafolio usé Next.js y Tailwind CSS; el despliegue lo hace Vercel al recibir el push. El ciclo completo (editar, probar en local, publicar) me lleva menos de lo que tardo en prepararme un café.",
      ],
      en: [
        "I work on Arch Linux with Hyprland as my compositor. A desktop configured through text files forces me to understand what I use, and that ends up improving how I debug problems.",
        "My daily stack: a lightweight terminal, Neovim and VS Code alternating depending on the project, zsh with well-thought-out aliases, and a bunch of small scripts living in ~/bin.",
        "For this portfolio I used Next.js and Tailwind CSS; Vercel handles deployment on push. The full cycle (edit, test locally, ship) takes me less than making a coffee.",
      ],
    },
  },
];

export function sortedPosts(): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}
