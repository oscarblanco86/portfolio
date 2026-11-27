// Datos centrales del portfolio. Edita aquí y se actualiza en todo el sitio.

export const site = {
  name: 'Oscar', // TODO: nombre completo
  initials: 'O',
  role: 'Desarrollador Full-Stack',
  headline: 'Construyo productos web y móviles con IA integrada donde aporta valor de verdad.',
  intro:
    'Trabajo de punta a punta: desde la interfaz en React, Vue o Expo hasta APIs en Python y bases de datos en Postgres. Me interesa llevar la IA más allá del chat: búsqueda semántica, agentes con herramientas y flujos medibles con evaluaciones.',
  location: 'España', // TODO
  available: true,
  availabilityText: 'Disponible para nuevas oportunidades',
  email: 'tu-email@ejemplo.com', // TODO
  url: 'https://tu-portfolio.netlify.app', // TODO: dominio final (también en astro.config.mjs)
  cv: '/cv.pdf', // TODO: añade public/cv.pdf
  socials: {
    github: 'https://github.com/oscarblanco86',
    linkedin: 'https://www.linkedin.com/in/tu-usuario', // TODO
  },
};

export const quickFacts = [
  { value: 'Full-stack', label: 'Web, móvil y backend' },
  { value: 'IA aplicada', label: 'RAG · agentes · evals' },
  { value: 'En producción', label: 'Netlify · Supabase' },
];

export const approach = [
  {
    title: 'IA con criterio',
    text: 'Integro LLMs donde mejoran el producto: RAG sobre datos propios, tool use y agentes. Siempre con evaluaciones, control de costes y una alternativa cuando el modelo falla.',
  },
  {
    title: 'De punta a punta',
    text: 'Diseño el modelo de datos, la API y la interfaz. Entiendo cómo encajan las piezas y puedo moverme por todo el stack sin bloquear al equipo.',
  },
  {
    title: 'Producto desplegado',
    text: 'Un proyecto no está terminado hasta que está en producción: CI/CD, variables de entorno, auth, migraciones y monitorización.',
  },
  {
    title: 'Decisiones documentadas',
    text: 'Explico por qué elijo cada tecnología y qué compromisos acepto. Cada proyecto incluye un caso de estudio con arquitectura y aprendizajes.',
  },
];

export const stack = [
  { group: 'Frontend', items: ['React', 'Vue', 'Astro', 'TypeScript', 'HTML/CSS'] },
  { group: 'Móvil', items: ['Expo', 'React Native'] },
  { group: 'Backend', items: ['Python', 'FastAPI', 'Node.js', 'REST'] },
  { group: 'Datos & Cloud', items: ['Supabase', 'PostgreSQL', 'pgvector', 'Netlify'] },
  { group: 'IA', items: ['LLM APIs', 'RAG', 'Embeddings', 'Tool use / MCP', 'Evals'] },
  { group: 'Prácticas', items: ['Git', 'CI/CD', 'Testing', 'Accesibilidad'] },
];

// TODO: sustituye por tu experiencia real (laboral, freelance, formación o proyectos relevantes)
export const experience = [
  {
    period: '2024 — Actualidad',
    title: 'Desarrollador Full-Stack',
    org: 'Empresa / Freelance',
    text: 'Describe el impacto, no solo las tareas: qué construiste, para quién y con qué resultado medible.',
    tags: ['React', 'Supabase', 'Python'],
  },
  {
    period: '2022 — 2024',
    title: 'Desarrollador Frontend',
    org: 'Empresa',
    text: 'Un logro concreto por puesto vale más que una lista de responsabilidades.',
    tags: ['Vue', 'Netlify'],
  },
];
