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
  Icon: React.ElementType
}

export  const technicalSkills: Skill[] = [
    { name: "C++", Icon: Cpp },
    { name: "C#", Icon: CSharp },
    { name: "JavaScript", Icon: JavaScript },
    { name: "TypeScript", Icon: TypeScript },
    { name: "React", Icon: ReactIcon },
    { name: "Node.js", Icon: Nodejs },
    { name: "HTML5", Icon: HTML5 },
    { name: "CSS3", Icon: CSSNew },
    // { name: "Tailwind CSS", Icon: Tailwind }, // Icon not available
    { name: "SQL", Icon: MicrosoftSQLServer },
    { name: "MySQL", Icon: MySQL },
    { name: "Git", Icon: Git },
    { name: "GitHub", Icon: GitHub },
    { name: "Figma", Icon: Figma },
    // { name: "Arduino", Icon: Arduino }, // Icon not available
     { name: "NestJS", Icon: NestJS },
    { name: ".NET", Icon: MicrosoftNET },
    { name: "Python", Icon: Python }, 
    { name: "Linux", Icon: Linux },
    { name: "Supabase", Icon: Supabase },
  ]

export const experience = [
  {
    titleEs: "Ingeniera de Software",
    titleEn: "Software Engineer",
    companyEs: "Cámara de Ganaderos de Hojancha",
    companyEn: "Hojancha Cattle Ranchers Association",
    periodEs: "Ene 2025 – Jun 2026",
    periodEn: "Jan 2025 – Jun 2026",
    descriptionEs:
      "Colaboré en el desarrollo de una plataforma web de gestión presupuestaria utilizando arquitectura moderna. Implementé control automatizado de partidas, generación de reportes financieros y formularios digitales seguros para asociados y voluntarios. También participé en la implementación de control de acceso basado en roles (RBAC) y en el levantamiento de requerimientos con stakeholders.",
    descriptionEn:
      "Contributed to the development of a web-based budget management platform using modern web architecture. Implemented automated budget controls, financial reporting, and secure digital forms for members and volunteers. Also participated in RBAC implementation and requirements gathering with stakeholders.",
  },

  {
    titleEs: "Tutora académica",
    titleEn: "Academic Tutor",
    companyEs: "Universidad Nacional de Costa Rica",
    companyEn: "National University of Costa Rica",
    periodEs: "Feb 2024 – Presente",
    periodEn: "Feb 2024 – Present",
    descriptionEs:
      "Brindo tutorías en cursos de matemática y programación como Matemática para Informática, Cálculo, Álgebra Lineal y Fundamentos de Informática. Apoyo a estudiantes en resolución de problemas, pensamiento lógico y desarrollo de programas en C++.",
    descriptionEn:
      "Provide tutoring in mathematics and programming courses such as Mathematics for Computer Science, Calculus, Linear Algebra and Computer Science fundamentals. Support students in problem solving, logical thinking and C++ programming.",
  },

  {
    titleEs: "Practicante en Municipalidad de Hojancha",
    titleEn: "Intern at Hojancha Municipality",
    companyEs: "Municipalidad de Hojancha",
    companyEn: "Hojancha Municipality",
    periodEs: "Oct 2022 – Nov 2022",
    periodEn: "Oct 2022 – Nov 2022",
    descriptionEs:
      "Participé en actividades de apoyo administrativo, además del soporte técnico y preventivo de equipos informáticos. Colaboré en la implementación de soluciones tecnológicas para mejorar la eficiencia operativa.",
    descriptionEn:
      "Participated in administrative support activities, as well as technical and preventive support for computer equipment. Collaborated in implementing technological solutions to improve operational efficiency.",
  }
]

export const education = [
  {
    titleEs: "Bachillerato en Ingeniería en Sistemas de Información",
    titleEn: "Bachelor in Information Systems Engineering",
    institutionEs: "Universidad Nacional de Costa Rica",
    institutionEn: "National University of Costa Rica",
    periodEs: "2023 – 2027",
    periodEn: "2023 – 2027",
    descriptionEs:
      "Formación en desarrollo de software, estructuras de datos, bases de datos, arquitectura de computadoras y programación web.",
    descriptionEn:
      "Education focused on software development, data structures, databases, computer architecture and web programming.",
  },

  {
    titleEs: "Diplomado en Programación de Aplicaciones Informáticas",
    titleEn: "Diploma in Application Programming",
    institutionEs: "Universidad Nacional de Costa Rica",
    institutionEn: "National University of Costa Rica",
    periodEs: "2025",
    periodEn: "2025",
    descriptionEs:
      "Programa enfocado en fundamentos de programación, desarrollo de aplicaciones y arquitectura de software.",
    descriptionEn:
      "Program focused on programming fundamentals, application development and software architecture.",
  },

  {
    titleEs: "Técnico Medio en Informática Empresarial",
    titleEn: "Technical Degree in Business Informatics",
    institutionEs: "Colegio Técnico Profesional de Hojancha",
    institutionEn: "Hojancha Technical High School",
    periodEs: "2020 – 2022",
    periodEn: "2020 – 2022",
    descriptionEs:
      "Formación técnica en soporte informático, redes, programación básica y herramientas empresariales.",
    descriptionEn:
      "Technical training in IT support, networking, basic programming and business software tools.",
  }
]

//Certifications

export type Certification = {
  title: string
  organization: string
  year: string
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
]
