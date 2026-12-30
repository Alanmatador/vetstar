/**
 * CONTENIDO DEL SITIO — VETSTAR
 * ------------------------------------------------------------
 * Todo el texto editable vive en este archivo. Para cambiar
 * horarios, servicios, promociones o reseñas NO hace falta tocar
 * los componentes: solo edita aquí y vuelve a publicar.
 */

export const negocio = {
  nombre: 'VetStar',
  eslogan: 'Atención veterinaria con trato humano',
  descripcion:
    'Clínica veterinaria en Tlalnepantla, Estado de México. Consultas, vacunación, cirugía y seguimiento con un trato cercano para ti y tu mascota.',
  telefono: '55 7169 3405',
  telefonoE164: '+525571693405',
  whatsapp: '525571693405', // formato para wa.me: código de país + número, sin espacios ni "+"
  mensajeWhatsApp: 'Hola VetStar, me gustaría agendar una cita para mi mascota.',
  email: '', // POR CONFIRMAR — si existe, se muestra en Contacto
  direccion: {
    calle: 'Toltecas 31',
    colonia: 'Acueducto Tenayuca',
    cp: '54150',
    municipio: 'Tlalnepantla de Baz',
    estado: 'Estado de México',
    pais: 'MX',
  },
  plusCode: 'GRJP+39 Tlalnepantla, Estado de México',
  geo: { lat: 19.5302, lng: -99.1647 }, // POR CONFIRMAR — aproximado; tomar el exacto desde Google Maps
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=VetStar+Toltecas+31+Acueducto+Tenayuca+Tlalnepantla',
  mapsEmbed:
    'https://www.google.com/maps?q=Toltecas+31,+Acueducto+Tenayuca,+54150+Tlalnepantla,+M%C3%A9x.&output=embed',
  redes: {
    facebook: 'https://www.facebook.com/vetstar7',
  },
  calificacion: { valor: 4.8, total: 82 },
};

export const navegacion = [
  { href: '#servicios', texto: 'Servicios' },
  { href: '#nosotros', texto: 'Nosotros' },
  { href: '#horarios', texto: 'Horarios' },
  { href: '#promociones', texto: 'Promociones' },
  { href: '#resenas', texto: 'Reseñas' },
  { href: '#contacto', texto: 'Contacto' },
];

// POR CONFIRMAR — lista de servicios y precios reales con el cliente.
export const servicios = [
  { icono: '🩺', titulo: 'Consulta general', texto: 'Revisión completa, diagnóstico y explicación clara de cada opción de tratamiento.' },
  { icono: '💉', titulo: 'Vacunación', texto: 'Esquemas de vacunación para cachorros, gatitos y refuerzos para adultos.' },
  { icono: '🪱', titulo: 'Desparasitación', texto: 'Control interno y externo de parásitos adaptado a la edad y peso de tu mascota.' },
  { icono: '🏥', titulo: 'Cirugía', texto: 'Esterilización y cirugías de tejidos blandos con seguimiento puntual de la recuperación.' },
  { icono: '🔬', titulo: 'Laboratorio', texto: 'Análisis clínicos para un diagnóstico más preciso y rápido.' },
  { icono: '✂️', titulo: 'Estética', texto: 'Baño y corte para que tu mascota se vea y se sienta bien.' },
];

export const acercaDe = {
  titulo: 'Acerca de VetStar',
  parrafos: [
    'En VetStar creemos que cada mascota merece ser atendida con paciencia, respeto y profesionalismo. Por eso explicamos cada diagnóstico de forma clara y buscamos siempre la opción más justa para ti.',
    'Nuestras instalaciones se mantienen limpias y preparadas para que tu visita sea tranquila, desde la consulta hasta la recuperación.',
  ],
  valores: ['Trato humano', 'Explicaciones claras', 'Precios justos', 'Seguimiento puntual'],
};

// POR CONFIRMAR — nombre completo, cédula y foto del equipo.
export const equipo = [
  {
    nombre: 'Dr. Abraham',
    cargo: 'Médico veterinario',
    bio: 'Atiende cada caso con paciencia y da seguimiento cercano a cada paciente, antes y después de una cirugía.',
    foto: '/images/equipo-placeholder.svg',
  },
];

// POR CONFIRMAR — solo se conoce que abre a las 11:00 a. m.
// Formato 24 h. Usa null para "Cerrado".
export const horarios: { dia: string; abre: string | null; cierra: string | null }[] = [
  { dia: 'Lunes', abre: '11:00', cierra: '20:00' },
  { dia: 'Martes', abre: '11:00', cierra: '20:00' },
  { dia: 'Miércoles', abre: '11:00', cierra: '20:00' },
  { dia: 'Jueves', abre: '11:00', cierra: '20:00' },
  { dia: 'Viernes', abre: '11:00', cierra: '20:00' },
  { dia: 'Sábado', abre: '11:00', cierra: '17:00' },
  { dia: 'Domingo', abre: null, cierra: null },
];

// POR CONFIRMAR — promociones vigentes reales. "vigencia" es texto libre.
export const promociones = [
  { titulo: 'Paquete cachorro', texto: 'Primera consulta + esquema inicial de vacunas a precio especial.', vigencia: 'Válido todo el mes', destacado: true },
  { titulo: 'Esterilización', texto: 'Pregunta por nuestra campaña de esterilización para perros y gatos.', vigencia: 'Cupo limitado', destacado: false },
  { titulo: 'Desparasitación', texto: '10 % de descuento al desparasitar a dos o más mascotas.', vigencia: 'Lunes a viernes', destacado: false },
];

// Reseñas públicas de Google Maps. Se muestra nombre + inicial
// del apellido por privacidad. Pedir permiso al cliente para usarlas.
export const resenas = [
  {
    autor: 'Eloisa C.',
    estrellas: 5,
    fecha: 'Hace 6 meses',
    texto:
      'Excelente atención y profesionalismo. Desde que llegamos nos hicieron sentir en confianza, trataron a mi perrito con mucha paciencia. Explicó todo de manera clara y buscó la mejor opción de manera justa. Las instalaciones son limpias. Sin duda una veterinaria totalmente recomendable. Gracias al doctor Abraham.',
  },
  {
    autor: 'Andrea A.',
    estrellas: 5,
    fecha: 'Hace 9 meses',
    texto:
      'Excelente atención y trato muy humano. El doctor es muy amable tanto con las mascotas como con los dueños. Operó a mi perrita y hasta ahora todo ha salido muy bien, además, dio seguimiento puntual a su recuperación. Sin duda, súper recomendado 🐕',
  },
];
