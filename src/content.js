import {
  Brain, BriefcaseBusiness, Building2, HardHat, HeartHandshake, Leaf, MessagesSquare,
  Network, Presentation, ShieldCheck, Sprout, UsersRound,
} from 'lucide-react'

export const brand = {
  name: 'Nexo Humano',
  slogan: 'El nexo que impulsa el cambio',
  logo: '/images/nexo-humano.webp',
}

export const contact = {
  number: '51945399063',
  displayNumber: '+51 945 399 063',
  general: 'Hola, Nexo Humano. Me gustaría conversar sobre el bienestar de mi equipo.',
  business: 'Hola, Nexo Humano. Me gustaría conocer sus propuestas de salud mental corporativa y bienestar para mi empresa.',
}

export function whatsappLink(message = contact.general) {
  return `https://wa.me/${contact.number}?text=${encodeURIComponent(message)}`
}

export const navigation = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'enfoque', label: 'Nuestro enfoque' },
  { id: 'contacto', label: 'Contacto' },
]

export const photos = {
  hero: {
    name: 'conversacion',
    width: 1440,
    height: 960,
    alt: 'Profesionales conversan alrededor de una mesa en una oficina luminosa',
    source: 'https://www.pexels.com/photo/photo-of-people-near-cork-board-3184652/',
  },
  about: {
    name: 'acompanamiento',
    width: 1120,
    height: 747,
    alt: 'Una facilitadora guía una conversación con un equipo en una sala de reuniones',
    source: 'https://www.pexels.com/photo/photo-of-woman-standing-in-front-of-people-3184322/',
  },
}

export const hero = {
  label: 'Salud mental corporativa y ocupacional',
  title: 'Personas saludables,',
  accent: 'organizaciones fuertes.',
  description: 'Impulsamos el bienestar emocional de las personas y el desarrollo de organizaciones más saludables, humanas y sostenibles.',
  note: 'El bienestar comienza con las personas',
}

export const values = [
  { icon: HeartHandshake, title: 'Bienestar de las personas', description: 'Cuidamos la dimensión emocional del trabajo.' },
  { icon: ShieldCheck, title: 'Prevención y acompañamiento', description: 'Promovemos el cuidado oportuno de los equipos.' },
  { icon: Network, title: 'Desarrollo organizacional', description: 'Impulsamos una cultura laboral más humana.' },
]

export const about = {
  label: 'Conoce Nexo Humano',
  title: 'Conectamos el bienestar humano con el crecimiento de las organizaciones.',
  description: 'En Nexo Humano creemos que el bienestar emocional de las personas es una parte fundamental del desarrollo de las organizaciones. Nuestro enfoque busca integrar la salud mental corporativa y ocupacional en la construcción de entornos laborales más saludables, conscientes y humanos.',
}

export const servicesIntro = {
  label: 'Soluciones para organizaciones',
  title: 'El bienestar de tu equipo comienza aquí.',
  description: 'Explora diferentes formas de promover la salud mental y el bienestar emocional dentro de tu organización.',
}

export const services = [
  { icon: Brain, title: 'Salud mental corporativa', description: 'Promoción del bienestar emocional y desarrollo de entornos laborales que prioricen a las personas.' },
  { icon: BriefcaseBusiness, title: 'Salud mental ocupacional', description: 'Enfoques orientados al bienestar psicológico de los colaboradores en su entorno de trabajo.' },
  { icon: ShieldCheck, title: 'Prevención de riesgos psicosociales', description: 'Propuestas orientadas a identificar y prevenir factores que puedan afectar el bienestar emocional en el trabajo.' },
  { icon: Presentation, title: 'Talleres y capacitaciones', description: 'Espacios de aprendizaje sobre bienestar emocional, manejo del estrés, comunicación y desarrollo de habilidades personales.' },
  { icon: MessagesSquare, title: 'Acompañamiento psicológico', description: 'Propuestas de orientación y acompañamiento emocional adaptadas a las necesidades de los colaboradores.' },
  { icon: Sprout, title: 'Bienestar organizacional', description: 'Iniciativas orientadas a fortalecer las relaciones laborales, la convivencia y una cultura organizacional saludable.' },
]

export const wellbeing = {
  title: 'El bienestar emocional también es parte del éxito empresarial.',
  goals: [
    { icon: Leaf, title: 'Promover ambientes laborales saludables' },
    { icon: MessagesSquare, title: 'Fortalecer la comunicación entre equipos' },
    { icon: ShieldCheck, title: 'Prevenir factores de estrés laboral' },
    { icon: HeartHandshake, title: 'Impulsar una cultura centrada en las personas' },
  ],
}

export const approach = {
  label: 'Trabajamos contigo',
  title: 'Cada organización es diferente.',
  steps: [
    { title: 'Escuchamos', description: 'Conocemos las necesidades y el contexto de la organización.' },
    { title: 'Identificamos', description: 'Exploramos oportunidades de mejora relacionadas con el bienestar laboral.' },
    { title: 'Diseñamos', description: 'Planteamos una propuesta adaptada a las necesidades de la empresa.' },
    { title: 'Acompañamos', description: 'Promovemos acciones orientadas al bienestar y desarrollo organizacional.' },
  ],
}

export const audience = {
  title: 'Soluciones pensadas para quienes lideran organizaciones.',
  groups: [
    { icon: Building2, title: 'Empresas y organizaciones' },
    { icon: UsersRound, title: 'Áreas de Recursos Humanos' },
    { icon: HardHat, title: 'Equipos de Seguridad y Salud en el Trabajo' },
    { icon: Network, title: 'Líderes y responsables de equipos' },
  ],
}

export const invitation = {
  title: 'Construyamos juntos una organización más saludable.',
  description: 'Conversemos sobre las necesidades de tu empresa y exploremos cómo impulsar el bienestar de tus colaboradores.',
}

export const contactIntro = {
  title: 'Empecemos una conversación.',
  description: 'Si representas a una empresa u organización, escríbenos para conocer nuestras propuestas de bienestar laboral.',
}
