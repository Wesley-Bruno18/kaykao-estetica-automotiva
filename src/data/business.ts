export type Service = {
  id: string
  name: string
  description: string
  message: string
  icon: 'sparkles' | 'disc' | 'headlight' | 'shield' | 'droplets' | 'spray' | 'refresh' | 'seat'
  enabled: boolean
  image?: BusinessImage
}

export type BusinessImage = {
  src: string
  srcSet?: string
  alt: string
  illustrative: boolean
  position?: string
  width?: number
  height?: number
}

export type GalleryItem = {
  id: string
  title: string
  category: string
  image: BusinessImage | null
}

export type Comparison = {
  id: string
  service: string
  before: BusinessImage | null
  after: BusinessImage | null
}

export type Review = {
  id: string
  name: string
  rating: number
  text: string
  verified: boolean
}

export type Hours = Record<number, { open: string; close: string } | null>

// Fonte única dos dados comerciais. Não preencher links ou depoimentos por suposição.
export const business = {
  name: 'Kaykão',
  fullName: 'Kaykão Estética Automotiva',
  tagline: 'Estética automotiva',
  whatsapp: '5521992630330',
  phoneDisplay: '(21) 99263-0330',
  instagramUrl: 'https://www.instagram.com/kaykaopolimentos/',
  googleReviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Kayk%C3%A3o%20Est%C3%A9tica%20Automotiva%2C%20Tv.%20Santa%20In%C3%AAs%2C%2014%2C%20Santa%20Cruz%2C%20Rio%20de%20Janeiro%2C%20RJ%2C%2023550-362%2C%20%2821%29%2099263-0330',
  timezone: 'America/Sao_Paulo',
  address: {
    street: 'Tv. Santa Inês, 14',
    neighborhood: 'Santa Cruz',
    city: 'Rio de Janeiro',
    state: 'RJ',
    postalCode: '23550-362',
    country: 'BR',
  },
  copy: {
    heroTitle: 'SEU CARRO COM CARA DE ZERO.',
    heroDescription: 'Polimento, higienização, vitrificação e lavagem detalhada em Santa Cruz, RJ.',
    servicesDescription: 'Do polimento à higienização interna, para carros e motos.',
    about:
      'A Kaykão é o lugar pra quem gosta do carro ou da moto bem cuidados. Cada material é tratado com o produto certo, em espaço preparado e com profissional especializado.',
  },
  // Números transcritos do briefing. Só aparecem sem ressalva após confirmação.
  google: { rating: 5.0, count: 102, confirmed: false },
  // 0 = domingo, 1 = segunda ... 6 = sábado. Não considera feriados.
  hours: {
    0: null,
    1: null,
    2: { open: '08:00', close: '18:00' },
    3: { open: '08:00', close: '18:00' },
    4: { open: '08:00', close: '18:00' },
    5: { open: '08:00', close: '18:00' },
    6: { open: '08:00', close: '15:00' },
  } as Hours,
  images: {
    hero: {
      src: '/images/encontro-rabony.webp',
      srcSet: '/images/encontro-rabony-400.webp 400w, /images/encontro-rabony.webp 640w',
      alt: 'Integrantes da Kaykão com Ao Raboni em frente a um carro vermelho.',
      illustrative: false,
      width: 640,
      height: 735,
    },
    about: {
      src: '/images/profissional-polindo.webp',
      alt: 'Profissional da Kaykão utilizando uma politriz sobre uma superfície preta.',
      illustrative: false,
      width: 562,
      height: 1000,
    },
    contact: {
      src: '/images/sedan-cinza.webp',
      alt: 'Sedã cinza na oficina da Kaykão, sobre o piso verde e preto.',
      illustrative: false,
      position: 'center 60%',
      width: 961,
      height: 1000,
    },
  } satisfies Record<string, BusinessImage>,
  services: [
    {
      id: 'polimento-comercial',
      name: 'Polimento comercial',
      description:
        'Inclui lavagem completa, descontaminação da pintura, isolamento das partes sensíveis e polimento para reduzir até 65% dos riscos passíveis de remoção, devolvendo brilho e proteção à pintura.',
      message: 'um polimento comercial',
      icon: 'sparkles',
      enabled: true,
      image: {
        src: '/images/polimento-bmw-480.webp',
        alt: 'Profissional da Kaykão polindo o capô de uma BMW.',
        illustrative: false,
        position: 'center 35%',
      },
    },
    {
      id: 'polimento-tecnico',
      name: 'Polimento técnico',
      description:
        'O processo inclui lavagem técnica, descontaminação e análise da pintura, definição do setup, polimento técnico e finalização com selante ou cera.',
      message: 'um polimento técnico',
      icon: 'disc',
      enabled: true,
      image: {
        src: '/images/profissional-polindo-480.webp',
        alt: 'Detalhe do profissional da Kaykão utilizando uma politriz.',
        illustrative: false,
        position: 'center 65%',
      },
    },
    {
      id: 'polimento-farol',
      name: 'Polimento de farol',
      description: 'Sai o amarelado, volta a transparência.',
      message: 'um polimento de farol',
      icon: 'headlight',
      enabled: true,
      image: {
        src: '/images/farol-depois.webp',
        alt: 'Farol transparente após o polimento na Kaykão.',
        illustrative: false,
        position: 'center',
      },
    },
    {
      id: 'vitrificacao-farol',
      name: 'Vitrificação de farol',
      description: 'Proteção para o farol continuar claro.',
      message: 'uma vitrificação de farol',
      icon: 'shield',
      enabled: true,
      image: {
        src: '/images/farol-depois.webp',
        alt: 'Detalhe do farol de um veículo atendido na Kaykão.',
        illustrative: false,
        position: '70% center',
      },
    },
    {
      id: 'lavagem-tradicional',
      name: 'Lavagem tradicional',
      description:
        'Lavagem completa do veículo, aspiração interna, limpeza do painel e finalização com acabamento e condicionador de pneus — a conhecida geral.',
      message: 'uma lavagem tradicional',
      icon: 'droplets',
      enabled: true,
      image: {
        src: '/images/lavagem-oficina-480.webp',
        alt: 'Carro coberto de espuma durante uma lavagem na Kaykão.',
        illustrative: false,
        position: '70% center',
      },
    },
    {
      id: 'lavagem-tecnica',
      name: 'Lavagem técnica',
      description:
        'Inclui pré-lavagem, limpeza detalhada de cantos, emblemas e áreas não alcançadas na lavagem tradicional, descontaminação da pintura, revitalização dos plásticos internos e externos, aplicação de cera e condicionador de pneus.',
      message: 'uma lavagem técnica',
      icon: 'spray',
      enabled: true,
      image: {
        src: '/images/lavagem-oficina-480.webp',
        alt: 'Profissional lavando um carro na oficina da Kaykão.',
        illustrative: false,
        position: '60% center',
      },
    },
    {
      id: 'lavagem-manutencao',
      name: 'Lavagem de manutenção',
      description: 'Para quem já cuida e quer manter assim.',
      message: 'uma lavagem de manutenção',
      icon: 'refresh',
      enabled: true,
      image: {
        src: '/images/sedan-cinza-480.webp',
        alt: 'Sedã cinza com pintura brilhante na oficina da Kaykão.',
        illustrative: false,
        position: 'center 60%',
      },
    },
    {
      id: 'higienizacao-interna',
      name: 'Higienização interna completa',
      description:
        'Limpeza completa de teto, colunas, cintos de segurança, painel, forros de porta, bancos, porta-malas e carpete, com revitalização dos plásticos internos.',
      message: 'uma higienização interna completa',
      icon: 'seat',
      enabled: true,
    },
    {
      id: 'lavagem-motor',
      name: 'Lavagem de motor',
      description:
        'Limpeza técnica do motor para melhorar a estética, facilitar a manutenção e finalizar com aplicação de verniz específico para motores.',
      message: 'uma lavagem de motor',
      icon: 'refresh',
      enabled: true,
      image: {
        src: '/images/motor-480.webp',
        alt: 'Cofre do motor de um Chevrolet limpo na oficina da Kaykão.',
        illustrative: false,
        position: 'center',
      },
    },
    {
      id: 'vitrificacao-pintura',
      name: 'Vitrificação de pintura',
      description: 'Proteção para a pintura e o brilho do seu veículo.',
      message: 'uma vitrificação de pintura',
      icon: 'shield',
      enabled: false,
    },
  ] satisfies Service[],
  comparisons: [
    // Fotos da referência confirmadas pelo usuário em 21/11/2026.
    {
      id: 'farol',
      service: 'Polimento de farol',
      before: {
        src: '/images/farol-antes.webp',
        alt: 'Farol do carro prata antes do polimento na Kaykão, com a lente amarelada e opaca.',
        illustrative: false,
      },
      after: {
        src: '/images/farol-depois.webp',
        alt: 'O mesmo farol após o polimento na Kaykão, com a lente transparente.',
        illustrative: false,
      },
    },
  ] as Comparison[],
  gallery: [
    {
      id: 'encontro-rabony',
      title: 'Encontro com Ao Raboni',
      category: 'Registro da equipe',
      image: {
        src: '/images/encontro-rabony.webp',
        srcSet: '/images/encontro-rabony-400.webp 400w, /images/encontro-rabony.webp 640w',
        alt: 'Integrantes da Kaykão com Ao Raboni em frente a um carro vermelho.',
        illustrative: false,
        width: 640,
        height: 735,
      },
    },
    {
      id: 'fusca',
      title: 'Fusca azul',
      category: 'Clássicos bem cuidados',
      image: {
        src: '/images/fusca-azul.webp',
        srcSet: '/images/fusca-azul-480.webp 480w, /images/fusca-azul.webp 750w',
        alt: 'Fusca azul e branco na oficina da Kaykão.',
        illustrative: false,
        width: 750,
        height: 1000,
      },
    },
    {
      id: 'moto',
      title: 'Duas rodas, mesmo cuidado',
      category: 'Estética para motos',
      image: {
        src: '/images/moto-honda.webp',
        srcSet: '/images/moto-honda-480.webp 480w, /images/moto-honda.webp 1600w',
        alt: 'Moto Honda cinza e laranja na oficina da Kaykão.',
        illustrative: false,
        width: 1600,
        height: 900,
      },
    },
    {
      id: 'polimento',
      title: 'Polimento em ação',
      category: 'Cuidado com cada detalhe',
      image: {
        src: '/images/profissional-polindo.webp',
        srcSet:
          '/images/profissional-polindo-480.webp 480w, /images/profissional-polindo.webp 562w',
        alt: 'Profissional da Kaykão utilizando uma politriz.',
        illustrative: false,
        width: 562,
        height: 1000,
      },
    },
    {
      id: 'motor',
      title: 'Cofre do motor',
      category: 'Um olhar de perto',
      image: {
        src: '/images/motor.webp',
        srcSet: '/images/motor-480.webp 480w, /images/motor.webp 750w',
        alt: 'Cofre do motor de um Chevrolet com o capô aberto na oficina.',
        illustrative: false,
        width: 750,
        height: 1000,
      },
    },
    {
      id: 'lavagem',
      title: 'Lavagem na oficina',
      category: 'Cuidado em cada etapa',
      image: {
        src: '/images/lavagem-oficina.webp',
        srcSet: '/images/lavagem-oficina-480.webp 480w, /images/lavagem-oficina.webp 1600w',
        alt: 'Profissional da Kaykão lavando um carro coberto de espuma.',
        illustrative: false,
        width: 1600,
        height: 900,
      },
    },
    {
      id: 'sedan',
      title: 'Brilho em cada detalhe',
      category: 'Na oficina da Kaykão',
      image: {
        src: '/images/sedan-cinza.webp',
        srcSet: '/images/sedan-cinza-480.webp 480w, /images/sedan-cinza.webp 961w',
        alt: 'Sedã cinza com pintura brilhante na oficina da Kaykão.',
        illustrative: false,
        width: 961,
        height: 1000,
      },
    },
    {
      id: 'bmw',
      title: 'Polimento na BMW',
      category: 'Registro em evento automotivo',
      image: {
        src: '/images/polimento-bmw.webp',
        srcSet: '/images/polimento-bmw-480.webp 480w, /images/polimento-bmw.webp 750w',
        alt: 'Profissional da Kaykão polindo uma BMW em um evento automotivo.',
        illustrative: false,
        width: 750,
        height: 1000,
      },
    },
  ] as GalleryItem[],
  // Avaliações reais verificadas nos links do Google Maps enviados pela empresa em 27/11/2026.
  reviews: [
    {
      id: 'lsilva',
      name: 'LSilva',
      rating: 5,
      text: 'Serviço excepcional, profissionais com excelência. Sempre tive medo de lavar motor e um certo receio, mas a equipe me deixou super tranquilo e tive um resultado mega satisfatório. Atendimento fora de série! E Serviço nota 10. Estão de parabéns',
      verified: true,
    },
    {
      id: 'paulo-roberto',
      name: 'Paulo Roberto',
      rating: 5,
      text: 'Fui recebido pelo Marcos, Profissional de alta qualidade, atencioso, cuidadoso, fez um ótimo serviço no farol do meu carro.Super indico!',
      verified: true,
    },
    {
      id: 'romulo-viana',
      name: 'Romulo Viana',
      rating: 5,
      text: 'Serviço excelente! Minha moto saiu nova, parece ateyque saiu da concessionária agora. Bom demais!',
      verified: true,
    },
  ] as Review[],
}

export const fullAddress = `${business.address.street}, ${business.address.neighborhood}, ${business.address.city}, ${business.address.state}, ${business.address.postalCode}`
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`
