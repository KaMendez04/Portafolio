# AGENTS.md - Portafolio Katheryn Mendez

## 🎯 Contexto del Proyecto

**Nombre:** Portafolio Katheryn Mendez
**Stack Principal:** React + Vite + TypeScript + Tailwind CSS
**Propósito:** Sitio web personal para mostrar proyectos, habilidades y experiencia profesional.

## 🛠️ Tech Stack & Librerías Clave

- **React 19 & React DOM 19**: Biblioteca principal de UI.
- **Vite**: Build tool y servidor de desarrollo.
- **TypeScript**: Tipado estático.
- **Tailwind CSS 4**: Framework de utilidades CSS para estilizado rápido.
- **Framer Motion (`motion`)**: Librería para animaciones y transiciones fluidas.
- **Lucide React**: Iconos SVG como componentes React.
- **Shadcn UI (inspiración)**: Utilidades como `cn` (clsx + tailwind-merge) para gestión de clases condicionales.
- **React Router DOM**: Enrutamiento para la navegación entre páginas.

## 📂 Estructura del Proyecto

```
portfolio/
│
├── public/                 # Assets estáticos públicos
│
├── src/
│   ├── lib/
│   │   └── utils.ts        # Utilidades generales (ej: función 'cn' para estilos)
│   │
│   ├── pages/              # Páginas principales de la aplicación
│   │   ├── AboutPage.tsx
│   │   ├── ProjectsPage.tsx
│   │   └── WhatElsePage.tsx
│   │
│   ├── shared/             # Componentes y lógica reutilizable
│   │   ├── data/           # Datos estáticos de la aplicación
│   │   │   ├── about.ts
│   │   │   ├── artPhotos.ts
│   │   │   └── projects.ts
│   │   │
│   │   ├── hooks/          # Custom Hooks
│   │   │   ├── useGitHubProjects.ts
│   │   │   ├── useLanguage.ts
│   │   │   └── useTheme.ts
│   │   │
│   │   ├── icons/          # Componentes de iconos personalizados (svgs)
│   │   │   ├── react.tsx
│   │   │   ├── ts.tsx
│   │   │   ├── github.tsx
│   │   │   └── ... (otros iconos de tecnologías)
│   │   │
│   │   ├── layout/         # Componentes estructurales
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Container.tsx
│   │   │
│   │   └── ui/             # Componentes de UI base (atomicos)
│   │   │   ├── Button.tsx
│   │   │   └── SectionTitle.tsx
│   │
│   ├── App.tsx             # Componente raíz con configuración de Rutas
│   ├── main.tsx            # Punto de entrada de la aplicación
│   ├── App.css             # Estilos globales o específicos de App
│   └── index.css           # Estilos base de Tailwind
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## 📝 Convenciones y Guías

### 1. Componentes
- **Ubicación:** 
  - Páginas completas en `src/pages/`.
  - Componentes reutilizables pequeños (botones, títulos) en `src/shared/ui/`.
  - Componentes de estructura mayor (navbar, footer) en `src/shared/layout/`.
- **Nombrado:** PascalCase para archivos y componentes (ej: `ProjectCard.tsx`).
- **Exportación:** Preferir `export default` para páginas, y `export const` (named exports) para componentes compartidos si hay varios en un archivo, o `export default` si es único.

### 2. Estilos (Tailwind CSS)
- Usar clases de utilidad de Tailwind directamente en el prop `className`.
- Para lógica condicional de clases, usar la utilidad `cn()` de `src/lib/utils.ts`.
  ```ts
  import { cn } from "@/lib/utils";
  // ...
  className={cn("base-class", condition && "active-class")}
  ```

### 3. Gestión de Datos
- Los datos estáticos (textos de "Sobre mí", lista de proyectos) deben residir en `src/shared/data/` para separar contenido de presentación.
- Tipar los datos correctamente con interfaces TypeScript.

### 4. Iconos
- Usar `lucide-react` para iconos genéricos de UI.
- Usar componentes en `src/shared/icons/` para logos de tecnologías o marcas específicas si no están en Lucide.

### 5. Configuración de Rutas
- Las nuevas rutas se definen en `src/App.tsx` usando `react-router-dom`.

## 🤖 Instrucciones para el Agente

- **Al crear nuevos componentes:** Verificar siempre si ya existe algo similar en `shared/ui` o `shared/layout` para reutilizar.
- **Al modificar estilos:** Priorizar Tailwind CSS. Evitar crear nuevos archivos CSS a menos que sea para animaciones complejas no soportadas por Tailwind.
- **Al añadir lógica:** Si la lógica es reutilizable entre componentes, extraerla a un custom hook en `shared/hooks`.

## 🔄 Flujo y Funcionamiento de la Aplicación

1. **Inicialización y Enrutamiento:** 
   - El punto de entrada es `main.tsx`, el cual monta el árbol de React. El enrutamiento principal se maneja en `App.tsx` utilizando `react-router-dom`.
   - La navegación principal (`Navbar.tsx`) dirige a las vistas principales, como: *About* (Sobre mí), *Projects* (Proyectos) y *What Else* (Otros intereses).

2. **Carga de Datos (Data Flow):**
   - Es una aplicación cliente estática pura. Toda la información estática del portafolio (textos descriptivos, arreglos de proyectos, habilidades, fotos) reside y se exporta desde los archivos unificados en `src/shared/data/` (como `projects.ts` o `about.ts`).
   - Las páginas correspondientes en `src/pages/` importan estos datos puros y los inyectan en componentes de UI.

3. **Arquitectura UI y Layout:**
   - La estructura general para cualquier página está gobernada por los componentes de `src/shared/layout/` (`Navbar`, `Footer`, `Container`).
   - Los componentes "atómicos" (botones, tarjetas, títulos de sección) en `src/shared/ui/` son usados de forma compartida por las distintas páginas sin acoplarse a un contexto de datos específico.

4. **Estilos y Animaciones:**
   - Visualmente, todo el proyecto confía en Tailwind CSS para el layout y utilidades de estilo. Para interacciones complejas condicionales usa el merge de clases gestionado por `cn` (`clsx` + `tailwind-merge`).
   - Las transiciones de montado y movimientos fluidos de los elementos de UI se ejecutan a través de componentes envoltura de `framer-motion` (`motion.div`, etc.).
