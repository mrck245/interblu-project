// Português
export default {
  // Nombre del estudio en este idioma (título de la pestaña, copyright, logo)
  brand: 'Interblü',
  meta: {
    description:
      'Interblü, estúdio independente em Chiriquí, Panamá. Videogames e ferramentas para criadores.',
    home: 'Início',
    games: 'Jogos',
    software: 'Software',
    devlog: 'Devlog',
    about: 'Sobre nós',
    contact: 'Contato',
    notFound: 'Página não encontrada',
  },
  nav: {
    home: 'Início',
    games: 'Jogos',
    software: 'Software',
    devlog: 'Devlog',
    about: 'Sobre nós',
    contact: 'Contato',
    menu: 'Menu',
    primary: 'Principal',
    homeLink: 'Interblü, ir para o início',
    skip: 'Pular para o conteúdo',
    language: 'Idioma',
  },
  footer: {
    tagline: 'Videogames e ferramentas para criadores.',
    location: 'Chiriquí, Panamá.',
    rights: 'Todos os direitos reservados.',
  },
  common: {
    readMore: 'Leia mais',
    release: 'Lançamento',
    status: 'Status',
    statuses: {
      available: 'Disponível',
      inDevelopment: 'Em desenvolvimento',
      prototype: 'Protótipo',
    },
  },
  home: {
    eyebrow: 'Estúdio independente',
    title: 'Desenvolvemos videogames e ferramentas para criadores.',
    lead: 'A Interblü é um estúdio independente sediado em Chiriquí, Panamá. Aqui publicamos nossos jogos, nosso software e o registro de seu desenvolvimento.',
    ctaGames: 'Ver jogos',
    ctaSoftware: 'Ver software',
    scrollHint: 'Ir para a próxima seção',
    featuredEyebrow: 'Jogo principal',
    viewSheet: 'Ver ficha de {title}',
    updatesEyebrow: 'Devlog',
    updatesTitle: 'Últimas atualizações',
    viewAll: 'Ver todas',
    catalogEyebrow: 'Catálogo',
    otherTitle: 'Outros jogos',
  },
  games: {
    eyebrow: 'Catálogo',
    title: 'Jogos',
    lead: 'Jogos da Interblü, em desenvolvimento e em fase de protótipo.',
  },
  software: {
    eyebrow: 'Software',
    title: 'Ferramentas para criadores',
    lead: 'Software da Interblü para quem cria videogames, arte digital e outros projetos.',
    open: 'Abrir {title}',
    followDevlog: 'Acompanhar o desenvolvimento',
  },
  game: {
    back: 'Todos os jogos',
    downloadDemo: 'Baixar a demo grátis no itch.io',
    demoTitle: 'Demo jogável',
    demoPlay: 'Jogar a demo',
    demoSize: 'Download de cerca de 50 MB: só carrega quando você clica no botão.',
    demoPerf:
      'A versão web pode ter problemas de desempenho. Para jogar com fluidez, baixe a demo.',
    demoFullscreen: 'Tela cheia',
    demoFrame: 'Demo de {title}',
    unavailableBefore: 'Este jogo ainda não está disponível. As novidades serão publicadas no',
    unavailableLink: 'devlog',
    unavailableAfter: '.',
    updates: 'Atualizações',
  },
  devlog: {
    eyebrow: 'Registro de desenvolvimento',
    title: 'Devlog',
    lead: 'Atualizações e notas sobre o desenvolvimento dos nossos projetos.',
    empty: 'Ainda não há publicações.',
    back: 'Devlog',
    onlySpanish: 'Esta publicação está disponível apenas em espanhol.',
  },
  about: {
    eyebrow: 'Sobre nós',
    title: 'Sobre a Interblü',
    paragraphs: [
      'A Interblü é um estúdio independente fundado em outubro de 2025 em Chiriquí, Panamá. Desenvolvemos videogames e ferramentas de software para criadores.',
      'Nosso objetivo é criar jogos com uma identidade artística clara e ferramentas úteis e fáceis de usar. Documentamos o desenvolvimento de forma aberta no devlog para que jogadores, criadores e colaboradores possam acompanhar o avanço de cada projeto.',
    ],
    teamTitle: 'Equipe',
    roles: {
      programming: 'Programação e game design',
      art: 'Arte e design gráfico',
    },
  },
  contact: {
    eyebrow: 'Contato',
    title: 'Canais de contato',
    lead: 'Para dúvidas, propostas de colaboração ou comentários sobre nossos jogos e ferramentas, você pode nos escrever por e-mail ou pelas nossas redes.',
    email: 'E-mail',
    social: 'Redes sociais',
  },
  notFound: {
    title: 'Página não encontrada',
    lead: 'O endereço não existe ou a página foi movida.',
    cta: 'Ir para o início',
  },
  gamesData: {
    tulips: {
      localTitle: '',
      release: 'Fevereiro de 2027 (estimado)',
      demoNote: 'Para Windows, Linux e Android. Inclui os 60 idiomas.',
      summary:
        'Aventura em pixel art com visão de cima. Disponível em 60 idiomas, com lançamento estimado para fevereiro de 2027.',
      description: [
        'TULIPS é o projeto principal da Interblü, atualmente em desenvolvimento: uma aventura em pixel art com visão de cima e cenários desenhados à mão.',
        'O jogo está disponível em 60 idiomas. No momento, estamos avaliando a inclusão de novos modos de jogo.',
      ],
      features: ['Pixel art feito à mão', '60 idiomas', 'Modo Free-for-all'],
      screenshots: [
        'Tela de título de TULIPS',
        'O personagem atira em sapos na pradaria',
        'Onda de sapos verdes e rosados em um campo lilás',
        'Fase concluída: o portal se abre',
        'Menu para escolher a aparência do personagem',
        'O mesmo caminho com uma paleta pálida em tons creme',
        'Grupo de sapos cercando o personagem no campo lilás',
      ],
    },
    'foreign-waltz': {
      // Adaptación provisional del título
      localTitle: 'Valsa estrangeira',
      release: '',
      summary: 'Projeto em fase de protótipo.',
      description: ['Foreign Waltz está em fase de protótipo. Publicaremos os avanços no devlog.'],
      features: [],
      screenshots: [
        'Logo de Foreign Waltz',
        'Mapa de uma cidade com casas, árvores e uma delegacia de polícia',
        'Um cruzamento com uma rotatória',
      ],
    },
  },
  toolsData: {
    pixelatto: {
      localTitle: '',
      summary:
        'Converte uma fonte TTF ou OTF em uma fonte pixel art e preserva as ligaduras, os acentos e a união das letras de sua escrita.',
      features: [
        'Funciona no navegador, sem instalar nada',
        'A fonte não sai do seu dispositivo',
        'Escrita latina, árabe, japonesa, hindi e outras',
        'Download em formato TTF',
      ],
      coverAlt: 'Pixelatto: a palavra “pixel” em seis escritas, na fonte original e em pixel art',
      demoAlt: 'Conversão de uma fonte no Pixelatto, do botão “Converter” ao resultado',
    },
    tike: {
      localTitle: '',
      summary:
        'Aplicativo de escrita para Android, pensado para a narrativa de jogos e para qualquer pessoa que escreva. Guarda o texto no celular, calcula estatísticas por seção e exporta para Markdown, Word e PDF.',
      features: [
        'Para Android, em espanhol e inglês',
        'O texto não sai do celular: sem nuvem e sem sincronização',
        'Texto simples: cada seção é um arquivo .md',
        'Estatísticas e impressões de estilo por seção',
        'Exportação para Markdown, Word e PDF',
      ],
      coverAlt: 'Tike: o logo da lula branca sobre um fundo verde-abeto',
      demoAlt: 'Tike no celular: o editor, as estatísticas, o tema escuro e os ajustes de aparência',
    },
  },
}
