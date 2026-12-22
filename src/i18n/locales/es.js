// Español: idioma por defecto y de respaldo.
// Los demás archivos de esta carpeta tienen exactamente la misma estructura.
// Si a un idioma le falta un texto, se muestra el de este archivo.
export default {
  // Nombre del estudio en este idioma (título de la pestaña, copyright, logo)
  brand: 'Interblü',
  meta: {
    description:
      'Interblü, estudio independiente en Chiriquí, Panamá. Videojuegos y herramientas para creadores.',
    home: 'Inicio',
    games: 'Juegos',
    software: 'Software',
    devlog: 'Devlog',
    about: 'Nosotros',
    contact: 'Contacto',
    notFound: 'Página no encontrada',
  },
  nav: {
    home: 'Inicio',
    games: 'Juegos',
    software: 'Software',
    devlog: 'Devlog',
    about: 'Nosotros',
    contact: 'Contacto',
    menu: 'Menú',
    primary: 'Principal',
    homeLink: 'Interblü, ir al inicio',
    skip: 'Saltar al contenido',
    language: 'Idioma',
  },
  footer: {
    tagline: 'Videojuegos y herramientas para creadores.',
    location: 'Chiriquí, Panamá.',
    rights: 'Todos los derechos reservados.',
  },
  common: {
    readMore: 'Leer más',
    release: 'Lanzamiento',
    status: 'Estado',
    statuses: {
      available: 'Disponible',
      inDevelopment: 'En desarrollo',
      prototype: 'Prototipo',
    },
  },
  home: {
    eyebrow: 'Estudio independiente',
    title: 'Desarrollamos videojuegos y herramientas para creadores.',
    lead: 'Interblü es un estudio independiente con sede en Chiriquí, Panamá. Aquí publicamos nuestros juegos, nuestro software y el registro de su desarrollo.',
    ctaGames: 'Ver juegos',
    ctaSoftware: 'Ver software',
    scrollHint: 'Ir a la siguiente sección',
    featuredEyebrow: 'Juego principal',
    viewSheet: 'Ver ficha de {title}',
    updatesEyebrow: 'Devlog',
    updatesTitle: 'Últimas actualizaciones',
    viewAll: 'Ver todas',
    catalogEyebrow: 'Catálogo',
    otherTitle: 'Otros juegos',
  },
  games: {
    eyebrow: 'Catálogo',
    title: 'Juegos',
    lead: 'Juegos de Interblü, en desarrollo y en fase de prototipo.',
  },
  software: {
    eyebrow: 'Software',
    title: 'Herramientas para creadores',
    lead: 'Software de Interblü para quienes crean videojuegos, arte digital y otros proyectos.',
    open: 'Abrir {title}',
    followDevlog: 'Seguir el desarrollo',
  },
  game: {
    back: 'Todos los juegos',
    downloadDemo: 'Descargar la demo gratis en itch.io',
    demoTitle: 'Demo jugable',
    demoPlay: 'Jugar la demo',
    demoSize: 'Descarga de unos 50 MB: solo se carga al pulsar el botón.',
    demoPerf:
      'La versión web puede tener problemas de rendimiento. Para jugar con fluidez, descarga la demo.',
    demoFullscreen: 'Pantalla completa',
    demoFrame: 'Demo de {title}',
    unavailableBefore: 'Este juego aún no está disponible. Las novedades se publicarán en el',
    unavailableLink: 'devlog',
    unavailableAfter: '.',
    updates: 'Actualizaciones',
  },
  devlog: {
    eyebrow: 'Registro de desarrollo',
    title: 'Devlog',
    lead: 'Actualizaciones y notas sobre el desarrollo de nuestros proyectos.',
    empty: 'Aún no hay entradas publicadas.',
    back: 'Devlog',
    onlySpanish: 'Esta entrada solo está disponible en español.',
  },
  about: {
    eyebrow: 'Nosotros',
    title: 'Sobre Interblü',
    paragraphs: [
      'Interblü es un estudio independiente fundado en octubre de 2025 en Chiriquí, Panamá. Desarrollamos videojuegos y herramientas de software para creadores.',
      'Nuestro objetivo es crear juegos con una identidad artística clara y herramientas útiles y fáciles de usar. Documentamos el desarrollo de forma abierta en el devlog para que jugadores, creadores y colaboradores puedan seguir el avance de cada proyecto.',
    ],
    teamTitle: 'Equipo',
    roles: {
      programming: 'Programación y diseño de juego',
      art: 'Arte y diseño gráfico',
    },
  },
  contact: {
    eyebrow: 'Contacto',
    title: 'Canales de contacto',
    lead: 'Para consultas, propuestas de colaboración o comentarios sobre nuestros juegos y herramientas, puede escribirnos por correo o a través de nuestras redes.',
    email: 'Correo electrónico',
    social: 'Redes',
  },
  notFound: {
    title: 'Página no encontrada',
    lead: 'La dirección no existe o la página fue trasladada.',
    cta: 'Ir al inicio',
  },
  // Textos de cada juego. La clave es el `slug` de src/data/games.js.
  gamesData: {
    tulips: {
      // Nombre del juego en este idioma, como subtítulo bajo TULIPS (vacío = no se muestra)
      localTitle: '',
      release: 'Febrero de 2027 (estimado)',
      demoNote: 'Para Windows, Linux y Android. Incluye los 60 idiomas.',
      summary:
        'Aventura en pixel art con vista cenital. Disponible en 60 idiomas, con lanzamiento estimado para febrero de 2027.',
      description: [
        'TULIPS es el proyecto principal de Interblü, actualmente en desarrollo: una aventura en pixel art con vista cenital y escenarios dibujados a mano.',
        'El juego está disponible en 60 idiomas. Actualmente estamos evaluando la incorporación de nuevos modos de juego.',
      ],
      features: ['Pixel art hecho a mano', '60 idiomas', 'Modo Free-for-all'],
      screenshots: [
        'Pantalla de título de TULIPS',
        'El personaje dispara a los sapos en la pradera',
        'Oleada de sapos verdes y rosados en un campo lila',
        'Nivel completado: se abre el portal',
        'Menú para elegir el aspecto del personaje',
        'El mismo sendero con una paleta pálida de tonos crema',
        'Grupo de sapos rodeando al personaje en el campo lila',
      ],
    },
    'foreign-waltz': {
      // Adaptación provisional del título
      localTitle: 'Vals extranjero',
      release: '',
      summary: 'Proyecto en fase de prototipo.',
      description: [
        'Foreign Waltz se encuentra en fase de prototipo. Publicaremos los avances en el devlog.',
      ],
      features: [],
      screenshots: [
        'Logo de Foreign Waltz',
        'Mapa de un pueblo con casas, árboles y una estación de policía',
        'Un cruce de caminos con una rotonda',
      ],
    },
  },
  // Textos de cada herramienta. La clave es el `slug` de src/data/tools.js.
  toolsData: {
    pixelatto: {
      localTitle: '',
      summary:
        'Convierte una fuente TTF u OTF en una fuente pixel art y conserva las ligaduras, los acentos y la unión de letras de su escritura.',
      features: [
        'Funciona en el navegador, sin instalar nada',
        'La fuente no sale de su equipo',
        'Escritura latina, árabe, japonesa, hindi y otras',
        'Descarga en formato TTF',
      ],
      coverAlt:
        'Pixelatto: la palabra «pixel» en seis escrituras, en su fuente original y en pixel art',
      demoAlt: 'Conversión de una fuente en Pixelatto, del botón «Convertir» al resultado',
    },
    tike: {
      localTitle: '',
      summary:
        'Aplicación de escritura para Android, pensada para la narrativa de videojuegos y para cualquier persona que escriba. Guarda el texto en el teléfono, calcula estadísticas por sección y exporta a Markdown, Word y PDF.',
      features: [
        'Para Android, en español e inglés',
        'El texto no sale del teléfono: sin nube ni sincronización',
        'Texto plano: cada sección es un archivo .md',
        'Estadísticas e impresiones de estilo por sección',
        'Exportación a Markdown, Word y PDF',
      ],
      coverAlt: 'Tike: el logo del calamar blanco sobre un fondo verde abeto',
      demoAlt: 'Tike en el teléfono: el editor, las estadísticas, el tema oscuro y los ajustes de apariencia',
    },
  },
}
