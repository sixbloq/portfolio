# Portafolio personal

Sitio de portafolio bilingüe (ES/EN) para mostrar proyectos, ciberseguridad, experiencia y blog.
Construido con **Next.js**, **React**, **TypeScript** y **Tailwind CSS**. Pensado para desplegarse en **Vercel** (o Netlify).

## Arrancar en local

```bash
npm install
npm run dev
```

Abre http://localhost:3000

## Qué puedes tocar

Todo el contenido está separado del código, en `src/content/`:

| Archivo | Qué contiene |
| --- | --- |
| `src/content/site.ts` | Tu nombre, usuario, correo, bio, stats, skills y redes sociales |
| `src/content/projects.ts` | Proyectos del portafolio (título, descripción, tags, enlaces) |
| `src/content/security.ts` | Certificaciones, writeups y retos CTF |
| `src/content/experience.ts` | Experiencia laboral y formación |
| `src/content/posts.ts` | Artículos del blog (cada uno genera su página en `/blog/[slug]`) |

Los textos de la interfaz (menú, botones, títulos de sección) están en
`src/i18n/dictionaries.ts`. Cada texto existe en español (`es`) e inglés (`en`).

### Personalizar

1. Revisa tus datos, correo y enlaces sociales en `src/content/site.ts`.
2. Sustituye `public/cv.pdf` por tu CV real (el actual es un PDF de ejemplo).
3. Actualiza los enlaces de GitHub de tus proyectos en `src/content/projects.ts`.
4. Reemplaza los ejemplos de `security.ts` y `experience.ts` por los tuyos.
5. El icono del sitio es `src/app/icon.svg`; el título y la descripción, `src/app/layout.tsx`.

## Desplegar en Vercel

1. Sube el proyecto a GitHub:

   ```bash
   git init && git add -A
   git commit -m "Mi portafolio"
   git remote add origin https://github.com/sixbloq/portfolio.git
   git push -u origin main
   ```

2. Entra en [vercel.com](https://vercel.com), pulsa **Add New → Project** e importa el repositorio.
3. Vercel detecta Next.js automáticamente: dale a **Deploy**.
4. Cada `git push` a `main` volverá a desplegar el sitio solo.

## Estructura

```
src/
  app/              páginas (home, /blog, /blog/[slug])
  components/       secciones y componentes reutilizables
  content/          TODO tu contenido editable
  i18n/             textos de interfaz ES/EN
  lib/              helpers (idioma, fechas)
public/             CV y archivos estáticos
```

## Scripts

```bash
npm run dev     # servidor de desarrollo
npm run build   # build de producción
npm start       # servidor de producción
npm run lint    # linter
```
