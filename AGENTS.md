# AGENTS.md - Portafolio Katheryn Mendez

## 🎯 Contexto del Proyecto

**Nombre:** Arte Guapinol - Sistema de Gestión de Ventas
**Stack Principal:** React + Vite + TypeScript + Supabase
**Propósito:** Aplicación web para gestionar ventas de manera eficiente y profesional
# Estructura de las carpetas

portfolio/
│
├── public/
│   ├── images/
│   │   ├── projects/
│   │   ├── profile/
│   │   └── tech/
│   │
│   ├── icons/
│   └── resume.pdf
│
├── src/
│
│   ├── components/
│   │
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── Container.tsx
│   │   │
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Badge.tsx
│   │   │   └── SectionTitle.tsx
│   │   │
│   │   └── common/
│   │       ├── TechStack.tsx
│   │       ├── SocialLinks.tsx
│   │       └── ProjectCard.tsx
│   │
│   ├── sections/            # secciones que aparecen en el navbar
│   │
│   │   ├── hero/
│   │   │   └── Hero.tsx
│   │   │
│   │   ├── about/
│   │   │   └── About.tsx
│   │   │
│   │   ├── experience/
│   │   │   ├── Experience.tsx
│   │   │   └── ExperienceCard.tsx
│   │   │
│   │   ├── projects/
│   │   │   ├── Projects.tsx
│   │   │   └── ProjectCard.tsx
│   │   │
│   │   ├── skills/
│   │   │   └── Skills.tsx
│   │   │
│   │   ├── blog/
│   │   │   ├── Blog.tsx
│   │   │   └── PostCard.tsx
│   │   │
│   │   └── contact/
│   │       └── Contact.tsx
│
│   ├── data/
│   │   ├── projects.ts
│   │   ├── skills.ts
│   │   ├── experience.ts
│   │   └── blog.ts
│
│   ├── hooks/
│   │   ├── useScrollReveal.ts
│   │   ├── useTheme.ts
│   │   └── useIntersection.ts
│
│   ├── styles/
│   │   ├── globals.css
│   │   └── animations.css
│
│   ├── utils/
│   │   ├── constants.ts
│   │   └── helpers.ts
│
│   ├── types/
│   │   ├── project.ts
│   │   ├── skill.ts
│   │   └── experience.ts
│
│   ├── App.tsx
│   └── main.tsx
│
├── docs/
│   ├── screenshots/
│   └── case-studies/
│
├── README.md
├── package.json
└── tsconfig.json