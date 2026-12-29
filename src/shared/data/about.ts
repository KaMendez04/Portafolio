import type { Localized } from "@/shared/hooks/useLanguage"
import { C as Cpp } from "@/shared/icons/cpp"
import { C as CSharp } from "@/shared/icons/csharp"
import { JavaScript } from "@/shared/icons/js"

import { TypeScript } from "@/shared/icons/ts"
import { React as ReactIcon } from "@/shared/icons/react"
import { Nodejs } from "@/shared/icons/node"
import { HTML5 } from "@/shared/icons/html"
import { CSSNew } from "@/shared/icons/css"
import { MySQL } from "@/shared/icons/mysql"
import { MicrosoftSQLServer } from "@/shared/icons/sqlserver"
import { Git } from "@/shared/icons/git"
import { GitHub } from "@/shared/icons/github"
import { Figma } from "@/shared/icons/figma"
import { Python } from "../icons/python"
import { Linux } from "../icons/linux"
import { MicrosoftNET } from "../icons/net"
import { NestJS } from "../icons/nestjs"
import { Supabase } from "../icons/supabase"

type Skill = {
  name: string
  Icon?: React.ElementType
}

export const skillGroups: { title: Localized; skills: Skill[] }[] = [
  {
    title: { es: "Servidor", en: "Back end" },
    skills: [
      { name: "C#", Icon: CSharp },
      { name: ".NET", Icon: MicrosoftNET },
      { name: "ASP.NET MVC" },
      { name: "WebForms" },
      { name: "Entity Framework" },
      { name: "NestJS", Icon: NestJS },
      { name: "Node.js", Icon: Nodejs },
      { name: "TypeORM" },
      { name: "APIs REST" },
      { name: "JWT" },
    ],
  },
  {
    title: { es: "Interfaz", en: "Front end" },
    skills: [
      { name: "React", Icon: ReactIcon },
      { name: "Angular" },
      { name: "TypeScript", Icon: TypeScript },
      { name: "JavaScript", Icon: JavaScript },
      { name: "HTML", Icon: HTML5 },
      { name: "CSS", Icon: CSSNew },
      { name: "Tailwind" },
      { name: "Bootstrap" },
      { name: "jQuery" },
    ],
  },
  {
    title: { es: "Móvil", en: "Mobile" },
    skills: [
      { name: "Capacitor (Android, iOS)" },
    ],
  },
  {
    title: { es: "Datos", en: "Data" },
    skills: [
      { name: "SQL Server", Icon: MicrosoftSQLServer },
      { name: "MySQL", Icon: MySQL },
      { name: "Supabase", Icon: Supabase },
      { name: "Power BI" },
    ],
  },
  {
    title: { es: "DevOps y herramientas", en: "DevOps and tools" },
    skills: [
      { name: "Git", Icon: Git },
      { name: "GitHub", Icon: GitHub },
      { name: "Bitbucket" },
      { name: "Docker" },
      { name: "CI/CD" },
      { name: "IIS" },
      { name: "Windows Server" },
      { name: "Linux", Icon: Linux },
      { name: "Hostinger" },
      { name: "Postman" },
      { name: "Jest" },
      { name: "n8n" },
    ],
  },
  {
    title: { es: "Otros", en: "Other" },
    skills: [
      { name: "C++", Icon: Cpp },
      { name: "Python", Icon: Python },
      { name: "Figma", Icon: Figma },
      { name: "Scrum" },
      { name: "Kanban" },
      { name: "Claude" },
    ],
  },
]

export const languages: {
  name: Localized
  level: Localized
  proof: { title: Localized; detail: Localized }[]
}[] = [
  {
    name: { es: "Inglés", en: "English" },
    level: { es: "C1, avanzado", en: "C1, advanced" },
    proof: [
      {
        title: { es: "Certificado EF SET, 64/100", en: "EF SET certificate, 64/100" },
        detail: { es: "EF SET, mayo de 2026", en: "EF SET, May 2026" },
      },
      {
        title: { es: "Diploma de inglés, nivel Superior", en: "English diploma, Superior level" },
        detail: {
          es: "Academia Europea (AE Virtual Class), noviembre de 2026",
          en: "Academia Europea (AE Virtual Class), November 2026",
        },
      },
    ],
  },
  { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" }, proof: [] },
]

type Experience = {
  title: Localized
  company: Localized
  period: Localized
  points: Localized[]
}

export const experience: Experience[] = [
  {
    title: { es: "Consultora funcional", en: "Functional consultant" },
    company: { es: "Produsoft S.A., remoto", en: "Produsoft S.A., remote" },
    period: { es: "Dic 2026 – Presente", en: "Dec 2026 – Present" },
    points: [
      {
        es: "Analizo solicitudes de clientes frente a lo que Softland ERP ya hace y las clasifico como configuración, error o desarrollo nuevo.",
        en: "I analyze client requests against what Softland ERP already does and classify them as configuration, defect or new work.",
      },
      {
        es: "Doy seguimiento a cada caso en ClickUp, desde la solicitud hasta la aprobación del cliente.",
        en: "I track each case in ClickUp, from the request to client sign-off.",
      },
      {
        es: "Apoyo las pruebas funcionales, las pruebas con usuarios y la salida a producción de 8 productos.",
        en: "I support functional testing, user acceptance testing and go-live for 8 products.",
      },
    ],
  },
  {
    title: { es: "Desarrolladora de software web .NET", en: ".NET web software developer" },
    company: { es: "Produsoft S.A., remoto", en: "Produsoft S.A., remote" },
    period: { es: "Nov 2026 – Dic 2026", en: "Nov 2026 – Dec 2026" },
    points: [
      {
        es: "Desarrollé y di soporte a 3 productos web que extienden Softland ERP, con C#, ASP.NET MVC, WebForms y Entity Framework.",
        en: "Developed and supported 3 web products that extend Softland ERP, using C#, ASP.NET MVC, WebForms and Entity Framework.",
      },
      {
        es: "Creé y optimicé procedimientos almacenados, vistas, funciones y triggers en SQL Server, sobre la base del ERP y la de cada producto.",
        en: "Created and optimized stored procedures, views, functions and triggers in SQL Server, across the ERP and product databases.",
      },
      {
        es: "Trabajé en un módulo de asientos contables de nómina.",
        en: "Worked on a payroll journal entry module.",
      },
    ],
  },
  {
    title: { es: "Desarrolladora full stack, práctica profesional", en: "Full stack developer, internship" },
    company: { es: "Agencia de desarrollo web, remoto", en: "Web development agency, remote" },
    period: { es: "Jul 2026 – Nov 2026", en: "Jul 2026 – Nov 2026" },
    points: [
      {
        es: "Desarrollé un gestor de tareas programadas con NestJS, Angular y MySQL que centraliza procesos antes dispersos en scripts.",
        en: "Built a scheduled task manager with NestJS, Angular and MySQL that centralizes processes previously scattered across scripts.",
      },
      {
        es: "Hice que las tareas se agreguen, cambien o retiren sin reiniciar la aplicación y sin ejecuciones duplicadas.",
        en: "Made tasks possible to add, change or remove without restarting the application or running twice.",
      },
      {
        es: "Integré APIs de terceros y acceso por roles con JWT, y mantuve más de 450 pruebas automatizadas.",
        en: "Integrated third-party APIs and role-based access with JWT, and maintained more than 450 automated tests.",
      },
    ],
  },
  {
    title: { es: "Ingeniera de software, proyecto con cliente", en: "Software engineer, client project" },
    company: { es: "Cámara de Ganaderos de Hojancha", en: "Hojancha Cattle Ranchers Association" },
    period: { es: "Ene 2025 – Jun 2026", en: "Jan 2025 – Jun 2026" },
    points: [
      {
        es: "Participé en una plataforma de más de 9 módulos que digitalizó procesos de presupuesto y administración que eran manuales.",
        en: "Contributed to a platform of more than 9 modules that digitized manual budget and administrative processes.",
      },
      {
        es: "Implementé control de acceso por roles, informes en PDF y Excel y formularios para asociados y voluntarios.",
        en: "Implemented role-based access, PDF and Excel reports, and forms for members and volunteers.",
      },
      {
        es: "Levanté requerimientos con el personal administrativo durante 18 meses.",
        en: "Gathered requirements with administrative staff over 18 months.",
      },
    ],
  },
  {
    title: { es: "Tutora académica", en: "Academic tutor" },
    company: { es: "Universidad Nacional de Costa Rica", en: "National University of Costa Rica" },
    period: { es: "Feb 2024 – Jun 2026", en: "Feb 2024 – Jun 2026" },
    points: [
      {
        es: "Di tutorías a más de 150 estudiantes en Matemática para Informática, Cálculo, Álgebra Lineal y Fundamentos de Informática con C++.",
        en: "Tutored more than 150 students in Mathematics for Computing, Calculus, Linear Algebra and Computing Fundamentals with C++.",
      },
    ],
  },
  {
    title: { es: "Practicante de soporte técnico", en: "Technical support intern" },
    company: { es: "Municipalidad de Hojancha", en: "Hojancha Municipality" },
    period: { es: "Oct 2022 – Dic 2022", en: "Oct 2022 – Dec 2022" },
    points: [
      {
        es: "Atendí a más de 20 usuarios internos y di mantenimiento preventivo a más de 15 equipos.",
        en: "Supported more than 20 internal users and did preventive maintenance on more than 15 workstations.",
      },
    ],
  },
]

type Education = {
  title: Localized
  institution: Localized
  period: string
  detail: Localized
}

export const education: Education[] = [
  {
    title: { es: "Bachillerato en Ingeniería en Sistemas de Información", en: "Bachelor in Information Systems Engineering" },
    institution: { es: "Universidad Nacional de Costa Rica", en: "National University of Costa Rica" },
    period: "2023 – 2026",
    detail: { es: "Terminado, pendiente la graduación. Promedio 9,56 de 10", en: "Completed, graduation pending. GPA 9.56 out of 10" },
  },
  {
    title: { es: "Diplomado en Programación de Aplicaciones Informáticas", en: "Diploma in Application Programming" },
    institution: { es: "Universidad Nacional de Costa Rica", en: "National University of Costa Rica" },
    period: "2025",
    detail: { es: "Promedio 9,55 de 10", en: "GPA 9.55 out of 10" },
  },
  {
    title: { es: "Técnico Medio en Informática Empresarial", en: "Technical Degree in Business Informatics" },
    institution: { es: "Colegio Técnico Profesional de Hojancha", en: "Hojancha Technical High School" },
    period: "2022",
    detail: { es: "Nota de graduación 97,08 de 100", en: "Graduation grade 97.08 out of 100" },
  },
]

//Certifications

export type Certification = {
  title: string
  organization: string
  year: string
  /** Enlace para verificar el certificado, si existe */
  url?: string
}

export const certifications: Certification[] = [
  {
    title: "ExpoJoven X Edición – Categoría: Ideas de Negocios",
    organization: "Colegio Técnico Profesional de Hojancha / MEP",
    year: "2017",
  },
  {
    title: "Historias Digitales",
    organization: "TIC-as Centroamérica / Google",
    year: "2018",
  },
  {
    title: "Jóvenes Innovadores – Expo Ingeniería 2018",
    organization: "Colegio Técnico Profesional de Hojancha / MEP",
    year: "2018",
  },
  {
    title: "Construyamos Justicia: Red de Jóvenes Líderes",
    organization: "CONAMAJ / Fundación Omar Dengo",
    year: "2019",
  },
  {
    title: "Taller STEAM (40 horas)",
    organization: "Genius Lab",
    year: "2019",
  },
  {
    title: "IT Essentials: PC Hardware and Software",
    organization: "Cisco Networking Academy",
    year: "2021",
  },
  {
    title: "NDG Linux Unhatched",
    organization: "Cisco Networking Academy",
    year: "2022",
  },
  {
    title: "CCNAv7: Introduction to Networks",
    organization: "Cisco Networking Academy",
    year: "2022",
  },
  {
    title: "Introduction to Cybersecurity",
    organization: "Cisco Networking Academy",
    year: "2022",
  },
  {
    title: "NDG Linux Essentials",
    organization: "Cisco Networking Academy",
    year: "2022",
  },
  {
    title: "CCNAv7: Switching, Routing, and Wireless Essentials",
    organization: "Cisco Networking Academy",
    year: "2022",
  },
  {
    title: "CCNAv7: Bridging",
    organization: "Cisco Networking Academy",
    year: "2022",
  },
  {
    title: "Introducción a la Ciencia de Datos",
    organization: "Cisco Networking Academy",
    year: "2023",
  },
  {
    title: "Introduction to IoT",
    organization: "Cisco Networking Academy",
    year: "2024",
  },
  {
    title: "Conciencia Digital",
    organization: "Cisco Networking Academy",
    year: "2024",
  },
  {
    title: "JavaScript Essentials 1",
    organization: "Cisco Networking Academy",
    year: "2024",
  },
  {
    title: "Fundamentos de Python 1",
    organization: "Cisco Networking Academy",
    year: "2025",
  },
  {
    title: "Operating Systems Basics",
    organization: "Cisco Networking Academy",
    year: "2025",
  },
  {
    title: "Scrum Fundamentals Certified (SFC™)",
    organization: "SCRUMstudy",
    year: "2025",
  },
  {
    title: "Cybersecurity Fundamentals",
    organization: "Palo Alto Networks",
    year: "2026",
  },
  {
    title: "De Datos a Decisiones: Domina Power BI + IA (40 horas)",
    organization: "Universidad Nacional de Costa Rica",
    year: "2026",
  },
  {
    title: "EF SET English Certificate, 64/100 (C1)",
    organization: "EF SET",
    year: "2026",
  },
  {
    title: "Diploma de inglés, nivel Superior",
    organization: "Academia Europea (AE Virtual Class)",
    year: "2026",
  },
]
