import { Project, SkillCategory, TimelineEvent } from './types';

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Frontend Technologies",
    skills: ["React.js", "Angular", "HTML5", "CSS3", "JavaScript (ES6+)"]
  },
  {
    title: "Backend Technologies & Frameworks",
    skills: ["Node.js", "Express.js", "NestJS", "Django", "FastAPI", "RESTful API Development"]
  },
  {
    title: "Databases & Data Management",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Firebase Firestore", "Database Design", "Query Optimization", "Indexing"]
  },
  {
    title: "ORM / ODM",
    skills: ["Prisma", "Mongoose", "Django ORM"]
  },
  {
    title: "Programming Languages",
    skills: ["JavaScript", "TypeScript", "Python", "C", "C++"]
  },
  {
    title: "Authentication & Security",
    skills: ["JWT Authentication", "Role-Based Access Control (RBAC)", "Secure API Design"]
  },
  {
    title: "Development Practices & Tools",
    skills: ["Git", "CRUD Operations", "Agile Methodology", "SDLC", "API Performance Optimization"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'admin-dashboard',
    title: 'Admin Dashboard & BMS',
    description: 'A role-based admin dashboard featuring secure JWT authentication and optimized CRUD operations. Integrated PostgreSQL and MongoDB using Prisma ORM for efficient data management.',
    techStack: ['React.js', 'NestJS', 'PostgreSQL', 'Prisma', 'JWT'],
    metrics: 'RBAC Implementation',
    type: 'Web',
  },
  {
    id: 'api-driven-apps',
    title: 'API-Driven Web Apps',
    description: 'Scalable backend services built with Django and FastAPI. Focused on high-performance REST APIs, secure authentication flows, and robust database persistence.',
    techStack: ['Django', 'FastAPI', 'Python', 'SQL'],
    metrics: 'High Performance APIs',
    type: 'Web',
  },
  {
    id: 'mechfinder',
    title: 'MechFinder',
    description: 'A geo-search platform connecting users with vehicle mechanics in real-time. Solves the breakdown crisis on rural Kerala roads.',
    techStack: ['HTML', 'JS', 'PHP', 'MySQL'],
    metrics: 'Active User Base',
    type: 'Web',
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    year: '2023 - Present',
    title: 'Software Developer',
    subtitle: 'Progressive Software Solutions',
    description: 'Developing full-stack web applications using React.js, Node.js, NestJS, and Django. Implemented secure backend services with JWT/RBAC and optimized database queries in an Agile environment.',
  },
  {
    year: '2020 - 2023',
    title: 'Bachelor of Computer Applications (BCA)',
    subtitle: "St. Mary's College",
    description: 'Foundational years dedicated to computer science mastery. Gained proficiency in C, C++, and core computer science concepts.',
  }
];

export const CONTACT_INFO = {
  phone: '9633867457',
  email: 'abijoy611@gmail.com',
  location: 'Irapuram, Kerala, India',
  dob: '29-11-2002'
};