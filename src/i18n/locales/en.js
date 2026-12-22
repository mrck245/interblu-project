// English
export default {
  // Nombre del estudio en este idioma (título de la pestaña, copyright, logo)
  brand: 'Interblü',
  meta: {
    description:
      'Interblü, an independent studio in Chiriquí, Panama. Video games and tools for creators.',
    home: 'Home',
    games: 'Games',
    software: 'Software',
    devlog: 'Devlog',
    about: 'About',
    contact: 'Contact',
    notFound: 'Page not found',
  },
  nav: {
    home: 'Home',
    games: 'Games',
    software: 'Software',
    devlog: 'Devlog',
    about: 'About',
    contact: 'Contact',
    menu: 'Menu',
    primary: 'Main',
    homeLink: 'Interblü, go to home page',
    skip: 'Skip to content',
    language: 'Language',
  },
  footer: {
    tagline: 'Video games and tools for creators.',
    location: 'Chiriquí, Panama.',
    rights: 'All rights reserved.',
  },
  common: {
    readMore: 'Read more',
    release: 'Release',
    status: 'Status',
    statuses: {
      available: 'Available',
      inDevelopment: 'In development',
      prototype: 'Prototype',
    },
  },
  home: {
    eyebrow: 'Independent studio',
    title: 'We make video games and tools for creators.',
    lead: 'Interblü is an independent studio based in Chiriquí, Panama. Here we share our games, our software and a record of their development.',
    ctaGames: 'View games',
    ctaSoftware: 'View software',
    scrollHint: 'Go to the next section',
    featuredEyebrow: 'Main game',
    viewSheet: 'View {title} details',
    updatesEyebrow: 'Devlog',
    updatesTitle: 'Latest updates',
    viewAll: 'View all',
    catalogEyebrow: 'Catalog',
    otherTitle: 'Other games',
  },
  games: {
    eyebrow: 'Catalog',
    title: 'Games',
    lead: 'Games by Interblü, in development and in the prototype stage.',
  },
  software: {
    eyebrow: 'Software',
    title: 'Tools for creators',
    lead: 'Software by Interblü for people who make video games, digital art and other projects.',
    open: 'Open {title}',
    followDevlog: 'Follow the development',
  },
  game: {
    back: 'All games',
    downloadDemo: 'Download the free demo on itch.io',
    demoTitle: 'Playable demo',
    demoPlay: 'Play the demo',
    demoSize: 'About a 50 MB download: it only loads when you press the button.',
    demoPerf: 'The web version may have performance issues. For smooth play, download the demo.',
    demoFullscreen: 'Fullscreen',
    demoFrame: '{title} demo',
    unavailableBefore: 'This game is not available yet. News will be published in the',
    unavailableLink: 'devlog',
    unavailableAfter: '.',
    updates: 'Updates',
  },
  devlog: {
    eyebrow: 'Development log',
    title: 'Devlog',
    lead: 'Updates and notes on the development of our projects.',
    empty: 'No entries have been published yet.',
    back: 'Devlog',
    onlySpanish: 'This entry is only available in Spanish.',
  },
  about: {
    eyebrow: 'About',
    title: 'About Interblü',
    paragraphs: [
      'Interblü is an independent studio founded in October 2025 in Chiriquí, Panama. We develop video games and software tools for creators.',
      'Our goal is to create games with a clear artistic identity and tools that are useful and easy to use. We document development openly in our devlog so that players, creators and collaborators can follow the progress of each project.',
    ],
    teamTitle: 'Team',
    roles: {
      programming: 'Programming and game design',
      art: 'Art and graphic design',
    },
  },
  contact: {
    eyebrow: 'Contact',
    title: 'Contact channels',
    lead: 'For inquiries, collaboration proposals or feedback on our games and tools, you can reach us by email or through our social media.',
    email: 'Email',
    social: 'Social media',
  },
  notFound: {
    title: 'Page not found',
    lead: 'The address does not exist or the page has been moved.',
    cta: 'Go to home page',
  },
  gamesData: {
    tulips: {
      localTitle: '',
      release: 'February 2027 (estimated)',
      demoNote: 'For Windows, Linux and Android. Includes all 60 languages.',
      summary:
        'Top-down pixel art adventure. Available in 60 languages, with an estimated release in February 2027.',
      description: [
        "TULIPS is Interblü's main project, currently in development: a top-down pixel art adventure with hand-drawn environments.",
        'The game is available in 60 languages. We are currently evaluating the addition of new game modes.',
      ],
      features: ['Hand-made pixel art', '60 languages', 'Free-for-all mode'],
      screenshots: [
        'TULIPS title screen',
        'The character shoots at frogs in the meadow',
        'A wave of green and pink frogs in a lilac field',
        'Level complete: the portal opens',
        'Menu for choosing the character’s look',
        'The same path with a pale cream-toned palette',
        'A group of frogs surrounding the character in the lilac field',
      ],
    },
    'foreign-waltz': {
      // Adaptación provisional del título (vacía: el original ya está en inglés)
      localTitle: '',
      release: '',
      summary: 'Project in the prototype stage.',
      description: [
        'Foreign Waltz is in the prototype stage. We will publish progress in the devlog.',
      ],
      features: [],
      screenshots: [
        'Foreign Waltz logo',
        'Map of a town with houses, trees and a police station',
        'A crossroads with a roundabout',
      ],
    },
  },
  toolsData: {
    pixelatto: {
      localTitle: '',
      summary:
        'Turns a TTF or OTF font into a pixel art font while keeping the ligatures, accents and joined letters of its script.',
      features: [
        'Runs in the browser, nothing to install',
        'Your font never leaves your device',
        'Latin, Arabic, Japanese, Hindi and other scripts',
        'Download as TTF',
      ],
      coverAlt: 'Pixelatto: the word “pixel” in six scripts, in its original font and in pixel art',
      demoAlt: 'Converting a font in Pixelatto, from the “Convert” button to the result',
    },
    tike: {
      localTitle: '',
      summary:
        'A writing app for Android, designed for video game narrative and for anyone who writes. It keeps the text on the phone, calculates statistics for each section and exports to Markdown, Word and PDF.',
      features: [
        'For Android, in Spanish and English',
        'The text never leaves the phone: no cloud, no sync',
        'Plain text: each section is a .md file',
        'Statistics and style impressions for each section',
        'Export to Markdown, Word and PDF',
      ],
      coverAlt: 'Tike: the white squid logo on a spruce green background',
    },
  },
}
