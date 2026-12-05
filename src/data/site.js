// Contenido editable de la página. Cambia textos y precios aquí.
export const WA_NUMBER = '573216111272'
export const waLink = (text = '') => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`
export const money = (n) => '$' + n.toLocaleString('es-CO')

export const navLinks = [
  ['#publico', 'Clientes'],
  ['#servicios', 'Servicios'],
  ['#escala', 'Escalabilidad'],
  ['#proceso', 'Proceso'],
  ['#tec', 'Tecnologías'],
  ['#precios', 'Precios'],
  ['#faq', 'FAQ'],
]

export const stats = [
  ['+50', 'Proyectos entregados'],
  ['100%', 'Código a tu medida'],
  ['24/7', 'Soporte y monitoreo'],
]

export const audience = [
  {
    icon: 'store',
    title: 'Pequeñas empresas',
    text: 'Digitaliza tu negocio con herramientas simples, accesibles y listas para crecer.',
    items: [
      'Sitios y tiendas en línea',
      'Gestión de clientes y pedidos',
      'Costos claros y por etapas',
    ],
  },
  {
    icon: 'build',
    title: 'Grandes empresas',
    text: 'Sistemas robustos, seguros e integrables con tu infraestructura actual.',
    items: ['Plataformas internas y dashboards', 'Integraciones y APIs', 'Alta disponibilidad'],
  },
  {
    icon: 'cap',
    title: 'Proyectos universitarios',
    text: 'Convierte tu trabajo académico en un producto con arquitectura profesional y escalable.',
    items: [
      'Arquitectura bien documentada',
      'Buenas prácticas de código',
      'Listo para presentar y crecer',
    ],
  },
]

export const services = [
  {
    icon: 'chart',
    title: 'Sistemas y dashboards',
    text: 'Paneles internos para controlar operaciones, ventas e indicadores en tiempo real.',
  },
  {
    icon: 'layers',
    title: 'Plataformas escalables',
    text: 'Arquitectura pensada para soportar más usuarios sin reescribir todo.',
  },
  {
    icon: 'cart',
    title: 'E-commerce',
    text: 'Tiendas en línea rápidas, seguras y con pagos integrados.',
  },
  {
    icon: 'code',
    title: 'APIs e integraciones',
    text: 'Conecta tus sistemas, servicios de terceros y aplicaciones móviles.',
  },
]

export const stages = [
  { title: 'MVP', text: 'Valida tu idea con lo esencial.', blocks: ['f'] },
  { title: 'Producto', text: 'Más funciones y primeros usuarios reales.', blocks: ['', '', 'f'] },
  {
    title: 'Plataforma',
    text: 'Módulos, roles, integraciones y métricas.',
    blocks: ['', '', '', '', 'f', 'f'],
  },
  {
    title: 'Escala total',
    text: 'Alta demanda, nube y despliegue continuo.',
    blocks: ['', '', '', '', 'f', 'f', '', '', '', ''],
  },
]

export const steps = [
  ['Descubrimiento', 'Entendemos tu negocio, objetivos y usuarios.'],
  ['Diseño', 'Prototipos y arquitectura antes de programar.'],
  ['Desarrollo', 'Construcción ágil con avances semanales.'],
  ['Entrega y soporte', 'Despliegue, capacitación y mejora continua.'],
]

export const techs = [
  'Vue.js',
  'Node.js',
  'Tailwind CSS',
  'PostgreSQL',
  'MongoDB',
  'Docker',
  'AWS / Nube',
  'REST APIs',
]

export const plans = [
  {
    name: 'Básico',
    price: 2500000,
    text: 'Para presentarte en línea.',
    items: ['Sitio de hasta 5 secciones', 'Diseño adaptable a móvil', 'Formulario de contacto'],
  },
  {
    name: 'Profesional',
    price: 7000000,
    hot: true,
    text: 'Para operar tu negocio.',
    items: [
      'Aplicación web a medida',
      'Panel de administración',
      'Login y roles de usuario',
      'Base de datos',
    ],
  },
  {
    name: 'Empresarial',
    price: null,
    text: 'Para crecer sin límites.',
    items: [
      'Arquitectura escalable',
      'Integraciones y APIs',
      'Despliegue en la nube',
      'Soporte prioritario',
    ],
  },
]

export const quote = {
  types: [
    { name: 'Sitio corporativo', price: 2500000 },
    { name: 'Tienda en línea', price: 5000000 },
    { name: 'Sistema o dashboard', price: 7000000 },
    { name: 'Plataforma escalable', price: 12000000 },
  ],
  features: [
    { name: 'Panel de administración', price: 1500000 },
    { name: 'Pagos en línea', price: 1200000 },
    { name: 'Login y roles', price: 1000000 },
    { name: 'APIs e integraciones', price: 2000000 },
  ],
  deadlines: [
    { name: 'Plazo normal', factor: 1 },
    { name: 'Entrega urgente', factor: 1.3 },
  ],
}

export const posts = [
  {
    icon: 'layers',
    tag: 'Arquitectura · 5 min',
    title: 'Cómo escalar tu aplicación sin reescribirla',
  },
  { icon: 'code', tag: 'Tecnología · 6 min', title: 'Vue o React: qué elegir para tu proyecto' },
  { icon: 'cap', tag: 'Estudiantes · 4 min', title: 'De proyecto universitario a producto real' },
]

export const faqs = [
  [
    '¿Cuánto cuesta un proyecto?',
    'Depende del alcance. Un sitio corporativo parte desde $2.500.000. Usa el cotizador para un estimado y te enviamos una propuesta formal.',
  ],
  [
    '¿Cuánto tarda el desarrollo?',
    'Lo definimos contigo según el alcance. Podemos trabajar por etapas con entregas visibles cada semana.',
  ],
  [
    '¿Qué pasa si mi proyecto crece?',
    'Construimos con arquitectura modular, así agregamos funciones y usuarios sin rehacer lo anterior.',
  ],
  [
    '¿Trabajan con proyectos universitarios?',
    'Sí. Te ayudamos con arquitectura, buenas prácticas y documentación para que tu proyecto pueda escalar.',
  ],
  [
    '¿Ofrecen soporte después de la entrega?',
    'Sí. Ofrecemos mantenimiento, monitoreo y mejoras continuas.',
  ],
]
