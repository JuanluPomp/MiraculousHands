import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const knowledgeEntries = [
  // --- TERAPEUTA ---
  {
    category: 'terapeuta',
    title: 'Nicol Pompa — Perfil profesional',
    content:
      'Nicol Pompa es la terapeuta principal de Manos Milagrosas. Cuenta con 20 años de experiencia en terapias físicas, holísticas y emocionales. Su enfoque es completamente personalizado: cada paciente recibe una terapia diseñada para su situación específica, no un protocolo genérico. Nicol se caracteriza por su trato amable, honesto y respetuoso. Su filosofía es la sanación del cuerpo, la mente y la energía como un todo integrado.',
    tags: ['terapeuta', 'nicol', 'experiencia', 'perfil', 'profesional'],
  },

  // --- SERVICIOS FÍSICOS ---
  {
    category: 'servicios',
    title: 'Fibromialgia',
    content:
      'Manos Milagrosas ofrece tratamiento especializado para fibromialgia. Nicol trabaja con técnicas de terapia manual y holística para aliviar el dolor generalizado, la fatiga y los puntos sensibles característicos de esta condición. El tratamiento es personalizado según la intensidad y los puntos de dolor de cada paciente.',
    tags: ['fibromialgia', 'dolor', 'muscular', 'crónico', 'terapia'],
  },
  {
    category: 'servicios',
    title: 'Dolor de espalda',
    content:
      'Tratamiento para dolor de espalda en sus diferentes formas: lumbalgia, dorsalgia y cervicalgia. Nicol utiliza masajes terapéuticos, técnicas de liberación miofascial y alineación postural para identificar y trabajar la causa raíz del dolor, no solo el síntoma.',
    tags: ['espalda', 'lumbalgia', 'cervical', 'dolor', 'postura'],
  },
  {
    category: 'servicios',
    title: 'Ciática',
    content:
      'Terapia enfocada en el nervio ciático — ideal para quienes experimentan dolor que baja desde la espalda baja hacia la pierna, adormecimiento o sensación de electricidad. Nicol trabaja la descompresión del nervio y la relajación de los músculos que lo comprimen, especialmente el piriforme.',
    tags: ['ciática', 'nervio', 'pierna', 'dolor', 'lumbar'],
  },
  {
    category: 'servicios',
    title: 'Piernas cansadas y circulación',
    content:
      'Terapia de drenaje y activación circulatoria para piernas pesadas, hinchadas o con sensación de cansancio. Nicol aplica técnicas de masaje de drenaje linfático y estimulación circulatoria que alivian la sensación de pesadez y mejoran el retorno venoso.',
    tags: ['piernas', 'cansancio', 'circulación', 'drenaje', 'hinchazón'],
  },
  {
    category: 'servicios',
    title: 'Columna vertebral — problemas y lesiones',
    content:
      'Atención terapéutica para condiciones de columna como escoliosis leve, hernias discales, contracturas, espondilitis y otras lesiones o enfermedades. El trabajo de Nicol es complementario al tratamiento médico y busca aliviar el dolor, mejorar la movilidad y fortalecer la zona.',
    tags: ['columna', 'hernia', 'disco', 'escoliosis', 'vertebral', 'lesión'],
  },
  {
    category: 'servicios',
    title: 'Migraña y cefalea',
    content:
      'Tratamiento manual para migraña y dolores de cabeza tensionales. Nicol trabaja la liberación de la tensión en el cuello, los trapecios y el cráneo mediante técnicas de cráneo-sacral y masaje terapéutico, con resultados notables en la frecuencia e intensidad de los episodios.',
    tags: ['migraña', 'cefalea', 'cabeza', 'dolor', 'tensión', 'cuello'],
  },
  {
    category: 'servicios',
    title: 'Tobillos y rodillas',
    content:
      'Terapia de rehabilitación y fortalecimiento para esguinces, tendinitis, artrosis leve y otras afecciones de tobillos y rodillas. Se trabaja la movilidad articular, la reducción de la inflamación y el fortalecimiento de los tejidos de soporte.',
    tags: ['tobillo', 'rodilla', 'esguince', 'articulación', 'rehabilitación'],
  },
  {
    category: 'servicios',
    title: 'Espolón calcáneo y Tendón de Aquiles',
    content:
      'Tratamiento especializado para el dolor de talón por espolón calcáneo y para lesiones o tendinitis del tendón de Aquiles. Nicol combina masaje de tejido profundo, técnicas de liberación y ejercicios de estiramiento para reducir el dolor y mejorar la función.',
    tags: ['espolón', 'calcáneo', 'talón', 'aquiles', 'tendón', 'pie'],
  },
  {
    category: 'servicios',
    title: 'Insomnio',
    content:
      'Terapia de relajación profunda para personas con dificultad para dormir. Nicol trabaja con técnicas de masaje relajante, equilibrio energético y técnicas holísticas que calman el sistema nervioso y favorecen un sueño reparador. Muchos pacientes reportan mejoras significativas desde las primeras sesiones.',
    tags: ['insomnio', 'sueño', 'descanso', 'relajación', 'estrés', 'ansiedad'],
  },

  // --- SERVICIOS HOLÍSTICOS ---
  {
    category: 'holístico',
    title: 'Reiki — Sanación energética y emocional',
    content:
      'El Reiki es una terapia de canalización de energía que trabaja el bienestar físico, emocional y espiritual. Nicol es practicante certificada con amplia experiencia. Durante la sesión, el paciente permanece recostado completamente vestido mientras Nicol trabaja los centros energéticos del cuerpo. Es especialmente efectivo para el estrés, la ansiedad, el agotamiento emocional y como complemento de cualquier tratamiento de salud.',
    tags: ['reiki', 'energía', 'holístico', 'emocional', 'chakra', 'espiritual'],
  },
  {
    category: 'holístico',
    title: 'Terapia holística integral',
    content:
      'Una terapia que combina múltiples enfoques — físico, energético y emocional — en una sola sesión, diseñada específicamente para lo que el cuerpo del paciente necesita en ese momento. Es la terapia más personalizada que ofrece Manos Milagrosas y es ideal para quienes buscan un abordaje completo de su bienestar.',
    tags: ['holístico', 'integral', 'personalizado', 'bienestar', 'energía', 'cuerpo'],
  },

  // --- PRECIOS ---
  {
    category: 'precios',
    title: 'Lista de precios de servicios',
    content:
      'Precios de Manos Milagrosas:\n- Terapia desde: $300 MXN\n- Terapia de eliminación del dolor: $1,000 MXN\n- Alineación: $300 MXN\n- Rehabilitación física (30 minutos): $600 MXN\n- Masaje — sesión de una hora: $800 MXN\n- Terapia de Reiki: $3,000 MXN\n- Servicio a domicilio: costo variable según zona\n\nNota importante: los precios pueden variar según la evaluación inicial de Nicol, ya que cada terapia es completamente personalizada para cada paciente.',
    tags: ['precios', 'costo', 'tarifa', 'precio', 'sesión', 'cuánto'],
  },

  // --- DOMICILIO ---
  {
    category: 'domicilio',
    title: 'Servicio a domicilio',
    content:
      'Manos Milagrosas ofrece servicio a domicilio — una de sus características más valoradas. Nicol puede desplazarse al hogar del paciente para realizar la terapia en un entorno conocido y cómodo, ideal para personas con movilidad reducida, adultos mayores, o quienes simplemente prefieren la comodidad de su hogar. El costo del servicio a domicilio varía según la zona de Tijuana. Para confirmar disponibilidad y costo, se recomienda contactar directamente a través de WhatsApp o el formulario de cita.',
    tags: ['domicilio', 'casa', 'hogar', 'desplazamiento', 'visita', 'movilidad'],
  },

  // --- UBICACIÓN Y CONTACTO ---
  {
    category: 'ubicacion',
    title: 'Ubicación y contacto — Tijuana, BC',
    content:
      'Manos Milagrosas está ubicado en Tijuana, Baja California, México. Para agendar una cita, obtener la dirección exacta del consultorio o preguntar sobre el servicio a domicilio, se puede contactar directamente a través del formulario de cita en el sitio web o por WhatsApp. Nicol atiende de lunes a sábado en horarios a coordinar según disponibilidad.',
    tags: ['ubicación', 'tijuana', 'dirección', 'contacto', 'cita', 'horario', 'whatsapp'],
  },
];

async function main() {
  console.log('Iniciando seed de la base de conocimiento...');

  // Limpiar entradas existentes para hacer el seed idempotente
  await prisma.knowledgeEntry.deleteMany();

  for (const entry of knowledgeEntries) {
    await prisma.knowledgeEntry.create({ data: entry });
  }

  console.log(`Seed completo: ${knowledgeEntries.length} entradas de conocimiento cargadas.`);
}

main()
  .catch((err) => {
    console.error('Error en seed:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
