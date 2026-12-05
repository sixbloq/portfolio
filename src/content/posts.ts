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
    date: "2026-12-05",
    readingTime: 4,
    tags: ["Next.js", "Vercel", "Dominio"],
    title: {
      es: "Cómo desplegué este portafolio en Vercel",
      en: "How I deployed this portfolio on Vercel",
    },
    excerpt: {
      es: "De local a producción en sixbloq.dev: repo en GitHub, deploy automático y dominio propio con HTTPS.",
      en: "From local to production at sixbloq.dev: GitHub repo, automatic deploys and a custom domain with HTTPS.",
    },
    body: {
      es: [
        "Este portafolio está publicado en https://sixbloq.dev. El código vive en github.com/sixbloq/portfolio y cada push a main se despliega solo en Vercel.",
        "El despliegue en sí es corto: importas el repositorio en Vercel, él detecta Next.js y pulsas Deploy. No tuve que tocar configuración de build. Lo que más tiempo me llevó fue el dominio.",
        "Tengo sixbloq.dev registrado en Namecheap y quería usarlo. En Vercel lo añadí junto con www.sixbloq.dev en Settings → Domains; el panel te indica los registros DNS que espera. Como el DNS del dominio está delegado a los nameservers de Vercel, los registros se editan en su propio panel: un registro A para la raíz apuntando a 76.76.21.21 y un CNAME para www. La raíz tenía un A desactualizado y Vercel lo marcaba como \"Invalid Configuration\" hasta corregirlo.",
        "Un detalle importante: el dominio también lo uso para correo. Solo toqué los registros de la web y dejé intactos los MX. Y como .dev exige HTTPS, la emisión automática del certificado de Vercel fue clave.",
        "El resultado: actualizar el portafolio es hacer git push; no subo archivos a mano ni entro al panel cada vez.",
      ],
      en: [
        "This portfolio is live at https://sixbloq.dev. The code lives at github.com/sixbloq/portfolio and every push to main deploys automatically on Vercel.",
        "The deployment itself is short: import the repository in Vercel, it detects Next.js and you hit Deploy. I didn't have to touch build settings. The domain was what took the most time.",
        "I own sixbloq.dev, registered at Namecheap, and wanted to use it. In Vercel I added it along with www.sixbloq.dev under Settings → Domains; the panel tells you which DNS records it expects. Since the domain's DNS is delegated to Vercel's nameservers, records are edited in Vercel's own panel: an A record for the apex pointing to 76.76.21.21 and a CNAME for www. The apex had an outdated A and Vercel kept flagging it as \"Invalid Configuration\" until I fixed it.",
        "One important detail: I also use the domain for email. I only touched the web records and left the MX records untouched. And since .dev requires HTTPS, Vercel's automatic certificate issuance was key.",
        "The result: updating the portfolio is just git push; I never upload files by hand or open the dashboard.",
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
