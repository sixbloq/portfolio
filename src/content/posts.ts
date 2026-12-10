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
  {
    slug: "vaultforge-boveda-de-contrasenas-en-rust",
    date: "2026-12-10",
    readingTime: 6,
    tags: ["Rust", "Criptografía", "Seguridad"],
    title: {
      es: "VaultForge: construyendo una bóveda de contraseñas en Rust",
      en: "VaultForge: building a password vault in Rust",
    },
    excerpt: {
      es: "Argon2id, AES-256-GCM y escrituras atómicas: lo que aprendí al cifrar secretos en serio.",
      en: "Argon2id, AES-256-GCM and atomic writes: what I learned while encrypting secrets for real.",
    },
    body: {
      es: [
        "Quería entender cómo se guarda un secreto en disco sin que un cat lo revele, así que escribí VaultForge, un gestor de contraseñas de línea de comandos en Rust que guarda todo en un único archivo cifrado local.",
        "La parte criptográfica: Argon2id (m = 19 MiB, t = 2, p = 1, la segunda recomendación de OWASP) deriva una clave de 32 bytes desde la contraseña maestra, y cada guardado cifra el contenido con AES-256-GCM usando un nonce aleatorio nuevo. El salt es de 16 bytes por bóveda y se regenera al cambiar la contraseña. La contraseña maestra nunca se almacena: existe en la terminal solo mientras dura el comando.",
        "Lo que más aprendí no fue la criptografía, sino los detalles alrededor: escribir a un temporal, hacer fsync, poner permisos 0600 y renombrarlo sobre la bóveda para que un fallo a medio guardado no corrompa nada; leer contraseñas con el eco desactivado (rpassword) para que no acaben en el historial; y mantener claves y buffers descifrados en memoria que se limpia (zeroize) cuando toca.",
        "Los tests también cuentan una historia: uno comprueba que ni la contraseña maestra ni las contraseñas de las entradas aparecen en el archivo. Son 23 tests entre unitarios e integración, más clippy con -D warnings y CI en Linux, macOS y Windows.",
        "El modelo de amenaza está escrito en el README porque la honestidad importa: protege tus credenciales en reposo si el archivo se copia o te lo roban, pero no puede hacer nada si la máquina ya está comprometida. Y no hay recuperación: si olvidas la contraseña maestra, la bóveda se pierde por diseño.",
      ],
      en: [
        "I wanted to understand how a secret gets stored on disk without a cat revealing it, so I wrote VaultForge, a command-line password manager in Rust that keeps everything in a single local encrypted file.",
        "The cryptography: Argon2id (m = 19 MiB, t = 2, p = 1, OWASP's second recommendation) derives a 32-byte key from the master password, and every save encrypts the contents with AES-256-GCM using a fresh random nonce. The salt is 16 bytes per vault and is regenerated when the master password changes. The master password is never stored: it exists in the terminal only for the lifetime of one command.",
        "What I actually learned wasn't the cryptography but the details around it: writing to a temp file, fsync, 0600 permissions and renaming over the vault so a half-finished save can't corrupt anything; reading passwords with echo disabled (rpassword) so they never reach shell history; and keeping keys and decrypted buffers in memory that gets wiped (zeroize) when it should.",
        "The tests tell a story too: one checks that neither the master password nor any entry password appears in the file. There are 23 unit and integration tests, plus clippy with -D warnings and CI on Linux, macOS and Windows.",
        "The threat model is written in the README because honesty matters: it protects your credentials at rest if the file is copied or stolen, but it can't do anything if the machine is already compromised. And there is no recovery: forget the master password and the vault is gone by design.",
      ],
    },
  },
  {
    slug: "fim-monitor-de-integridad-en-rust",
    date: "2026-12-09",
    readingTime: 5,
    tags: ["Rust", "Seguridad", "Blue team"],
    title: {
      es: "FIM: un monitor de integridad de ficheros en Rust",
      en: "FIM: a file integrity monitor in Rust",
    },
    excerpt: {
      es: "Línea base con SHA-256 y diffs por severidad: la forma clásica de saber si alguien tocó tus archivos.",
      en: "A SHA-256 baseline and severity-ranked diffs: the classic way to know if someone touched your files.",
    },
    body: {
      es: [
        "Después de un incidente la pregunta es siempre la misma: ¿qué cambió? FIM (File Integrity Monitor) es una herramienta en Rust que guarda una línea base de confianza de tus archivos (SHA-256, tamaño, permisos, propietario, mtime y destino de enlaces simbólicos) y luego te dice exactamente qué difiere.",
        "El diff está pensado para leerse: un cambio de contenido, permisos o propietario es ALTO; un archivo nuevo o borrado es MEDIO; y un cambio solo de mtime es BAJO. El hashing va en paralelo con rayon, así que escanear un árbol grande no es doloroso, y fim watch repite la comprobación cada N segundos.",
        "Le puse salidas para automatizar: informe JSON y códigos de salida 0 (limpio), 1 (cambios) y 2 (error), de modo que un cron pueda alertar solo cuando haya algo. Ejemplo real: fim init /etc/ssh /etc/nginx --baseline nginx.json y luego fim check --baseline nginx.json cada hora.",
        "La lección de seguridad más importante está en las notas del README: la línea base ES el ancla de confianza. Si un atacante puede editarla, puede ocultar cambios; por eso hay que guardarla fuera del directorio monitorizado, con permisos 0600 o en medio de solo lectura. Y SHA-256 detecta cambios de contenido, no malware: se combina con revisión y backups.",
        "Es honesto sobre sus límites: no lee ACLs ni atributos extendidos, watch hace polling en vez de usar inotify, y la línea base no está firmada. Aun así cubre el caso típico: saber en segundos si alguien tocó un binario o una configuración.",
      ],
      en: [
        "After an incident the question is always the same: what changed? FIM (File Integrity Monitor) is a Rust tool that keeps a trusted baseline of your files (SHA-256, size, permissions, owner, mtime and symlink targets) and then tells you exactly what differs.",
        "The diff is designed to be read: a content, permission or owner change is HIGH; a new or deleted file is MEDIUM; an mtime-only change is LOW. Hashing runs in parallel with rayon, so scanning a big tree isn't painful, and fim watch re-checks every N seconds.",
        "I added outputs for automation: JSON reports and exit codes 0 (clean), 1 (changes) and 2 (error), so a cron job can alert only when something happened. Real example: fim init /etc/ssh /etc/nginx --baseline nginx.json and then fim check --baseline nginx.json every hour.",
        "The most important security lesson is in the README notes: the baseline IS the trust anchor. If an attacker can edit it, they can hide changes; that's why it should live outside the monitored directory, with 0600 permissions or on read-only media. And SHA-256 detects content changes, not malware: pair it with review and backups.",
        "It's honest about its limits: no ACLs or extended attributes, watch polls instead of using inotify, and the baseline isn't signed. Even so it covers the typical case: knowing in seconds whether someone touched a binary or a config.",
      ],
    },
  },
  {
    slug: "honeypot-ssh-que-captura-ataques",
    date: "2026-12-08",
    readingTime: 5,
    tags: ["Python", "Seguridad", "Honeypot"],
    title: {
      es: "Un honeypot SSH que no ejecuta nada de lo que le piden",
      en: "An SSH honeypot that never runs what it's asked to",
    },
    excerpt: {
      es: "Paramiko, un shell falso y logs JSONL: qué atacan los bots a un puerto SSH expuesto.",
      en: "Paramiko, a fake shell and JSONL logs: what bots throw at an exposed SSH port.",
    },
    body: {
      es: [
        "Un honeypot SSH es una trampa: un servicio que parece un servidor vulnerable y registra todo lo que le hacen. El mío es de baja interacción, está en Python y usa Paramiko para hablar el protocolo SSH de verdad: acepta cualquier credencial y devuelve un shell falso de Ubuntu.",
        "La regla de oro es que nunca ejecuta comandos ni abre conexiones salientes. wget o curl responden algo creíble pero no descargan nada; ls o cat /etc/passwd son deterministas y sin efectos. Eso hace que sea seguro dejarlo corriendo: no hay nada que comprometer más allá del propio honeypot.",
        "Todo se registra como JSONL: conexión, versión del cliente SSH, intentos de autenticación con usuario y contraseña o huella de clave, cada comando tecleado y desconexión. Esas líneas se pueden analizar con jq o directamente con mi log-sentinel. Ponerlo a escuchar es: ssh-honeypot --port 2222 --hostname srv-prod-01.",
        "Los límites de recursos son parte del diseño: máximo de conexiones simultáneas, un hilo por sesión, timeout de handshake, y la clave de host se genera localmente con permisos 0600 si no existe.",
        "Ojo con la seguridad, y lo digo en el README: expone un puerto, así que córrelo en una VM o VLAN aislada y con firewall. Y los logs contienen credenciales tecleadas por atacantes: son sensibles, no se publican sin redactar.",
      ],
      en: [
        "An SSH honeypot is a trap: a service that looks like a vulnerable server and records everything done to it. Mine is low-interaction, written in Python and uses Paramiko to speak real SSH: it accepts any credentials and returns a fake Ubuntu shell.",
        "The golden rule is that it never runs commands or opens outbound connections. wget or curl answer something believable but download nothing; ls or cat /etc/passwd are deterministic and side-effect free. That's what makes it safe to leave running: there's nothing to compromise beyond the honeypot itself.",
        "Everything is logged as JSONL: connection, SSH client version, auth attempts with username and password or key fingerprint, every typed command and disconnection. Those lines can be analyzed with jq or directly with my log-sentinel. Running it is: ssh-honeypot --port 2222 --hostname srv-prod-01.",
        "Resource limits are part of the design: a cap on concurrent connections, one thread per session, a handshake timeout, and the host key generated locally with 0600 permissions if missing.",
        "Be careful with security, and the README says so: it exposes a port, so run it in an isolated VM or VLAN behind a firewall. And the logs contain credentials typed by attackers: they're sensitive, never publish them unredacted.",
      ],
    },
  },
  {
    slug: "mini-nuclei-escaner-con-plantillas-yaml",
    date: "2026-12-07",
    readingTime: 5,
    tags: ["Python", "Seguridad", "Automatización"],
    title: {
      es: "Mini-Nuclei: un escáner web con plantillas YAML",
      en: "Mini-Nuclei: a web scanner driven by YAML templates",
    },
    excerpt: {
      es: "Reimplementar lo esencial de Nuclei para entender matchers, plantillas y escaneo concurrente.",
      en: "Reimplementing the essence of Nuclei to understand matchers, templates and concurrent scanning.",
    },
    body: {
      es: [
        "Nuclei es una de esas herramientas que parecen magia hasta que entiendes que son plantillas YAML más un motor de matchers. Quise comprobar que lo entendía de verdad, así que escribí Mini-Nuclei: un escáner web en Python que hace lo esencial.",
        "Cada plantilla declara un id, info con severidad y tags, y una o más requests con método, rutas, cabeceras y matchers. Los matchers son de status, word, regex o header, se combinan con and/or y se pueden negar. El motor evalúa la respuesta HTTP contra ellos y reporta un match por plantilla y URL.",
        "Incluí 10 plantillas propias: .env y .git expuestos, listado de directorios, phpinfo, server-status de Apache, cabeceras de seguridad ausentes, robots.txt con rutas, archivos de backup, Swagger UI y el método TRACE. También filtros por severidad y tags, concurrencia por objetivo, límite de peticiones por segundo, informe JSON y códigos de salida para CI.",
        "Lo que más me enseñó fueron los tests: levantan un servidor HTTP local de verdad y comprueban que cada matcher dispara (o no) según la respuesta. Probar un escáner contra mocks deja agujeros; contra un servidor real, no tanto.",
        "Es limitado a propósito: solo HTTP/HTTPS, sin fuzzing ni flujos autenticados, y una petición por ruta. Y como cualquier herramienta ofensiva: úsala solo en sitios propios o con autorización por escrito.",
      ],
      en: [
        "Nuclei is one of those tools that looks like magic until you realize it's YAML templates plus a matcher engine. I wanted to check I really understood it, so I wrote Mini-Nuclei: a Python web scanner that does the essentials.",
        "Each template declares an id, info with severity and tags, and one or more requests with method, paths, headers and matchers. Matchers are status, word, regex or header, combinable with and/or and negatable. The engine evaluates the HTTP response against them and reports one match per template and URL.",
        "I included 10 built-in templates: exposed .env and .git, directory listing, phpinfo, Apache server-status, missing security headers, robots.txt disclosure, backup files, Swagger UI and the TRACE method. Also severity and tag filters, per-target concurrency, a requests-per-second limit, JSON reports and exit codes for CI.",
        "What taught me the most were the tests: they spin up a real local HTTP server and check each matcher fires (or doesn't) depending on the response. Testing a scanner against mocks leaves holes; against a real server, less so.",
        "It's deliberately limited: HTTP/HTTPS only, no fuzzing or authenticated flows, and one request per path. And like any offensive tool: use it only on sites you own or have written authorization for.",
      ],
    },
  },
];

export function sortedPosts(): Post[] {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}
