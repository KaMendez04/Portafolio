# Portafolio de Katheryn Méndez

Sitio personal con mis proyectos, experiencia y arte: [katherynmendez.dev](https://www.katherynmendez.dev/)

Está en español e inglés, con modo claro y oscuro.

## Tecnologías

React 19, TypeScript, Vite 7, Tailwind CSS 4, Motion y React Router 7. El formulario de contacto usa una función de Supabase llamada `contact`. Se publica en Vercel.

## Correrlo en tu computadora

```bash
npm install
npm run dev
```

Para que funcione el formulario, crea un archivo `.env`:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Abre el sitio en modo desarrollo |
| `npm run build` | Compila y genera el HTML de cada página y el sitemap |
| `npm run lint` | Revisa el código |
| `npm run preview` | Muestra la versión compilada |

## Dónde cambiar el contenido

| Archivo | Contenido |
|---|---|
| `src/shared/data/projects.ts` | Proyectos |
| `src/shared/data/about.ts` | Experiencia, estudios, idiomas, tecnologías y certificaciones |
| `src/shared/data/artPhotos.ts` | Fotos de arte |
| `src/shared/data/links.ts` | Correo y redes |
| `src/shared/data/pageMeta.ts` | Título y descripción de cada página |

## Contacto

[LinkedIn](https://www.linkedin.com/in/katheryn-mendezq) y [GitHub](https://github.com/KaMendez04)
