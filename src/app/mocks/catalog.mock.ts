import { Banner, Category, Product, UserProfile } from '../models/catalog.models';

const reviewBase = [
  {
    id: 'r1',
    author: 'Marina S.',
    rating: 5,
    title: 'Acabamento impecavel',
    comment: 'Vestiu perfeitamente e a textura e extremamente sofisticada.',
    date: '2026-04-10'
  },
  {
    id: 'r2',
    author: 'Paula A.',
    rating: 5,
    title: 'Entrega visual premium',
    comment: 'A peca tem caimento elegante e fica linda em producoes minimalistas.',
    date: '2026-03-28'
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'cat-1',
    name: 'Roupas',
    slug: 'roupas',
    image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=80',
    description: 'Alfaiataria leve, vestidos fluidos e staples femininos.'
  },
  {
    id: 'cat-2',
    name: 'Joias',
    slug: 'joias',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=900&q=80',
    description: 'Banho dourado suave e design delicado com presenca editorial.'
  },
  {
    id: 'cat-3',
    name: 'Acessorios',
    slug: 'acessorios',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=80',
    description: 'Bolsas, cintos e detalhes que elevam a producao.'
  },
  {
    id: 'cat-4',
    name: 'Novidades',
    slug: 'novidades',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    description: 'Lancamentos com curadoria para um closet contemporaneo.'
  }
];

export const BANNERS: Banner[] = [
  {
    id: 'ban-1',
    eyebrow: 'Colecao capsule 2026',
    title: 'Elegancia suave para dias que pedem presenca.',
    subtitle: 'Tecidos nobres, cortes limpos e tons atemporais em uma selecao pensada para mulheres que compram pela experiencia.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1400&q=80',
    ctaLabel: 'Explorar colecao',
    ctaLink: '/produtos'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Vestido Aurora Midi',
    slug: 'vestido-aurora-midi',
    category: 'roupas',
    tags: ['vestido', 'festa', 'premium'],
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 589.9,
    oldPrice: 689.9,
    installmentText: '6x de R$ 98,31 sem juros',
    description: 'Vestido midi com cintura marcada, decote suave e movimento fluido para ocasioes especiais.',
    details: ['Tecido acetinado premium', 'Forro interno leve', 'Fechamento posterior invisivel'],
    colors: ['Areia', 'Champagne', 'Preto'],
    sizes: ['PP', 'P', 'M', 'G'],
    isNew: true,
    rating: 4.9,
    reviews: reviewBase
  },
  {
    id: 'prod-2',
    name: 'Blazer Serena Linho',
    slug: 'blazer-serena-linho',
    category: 'roupas',
    tags: ['alfaiataria', 'office'],
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 429.9,
    installmentText: '5x de R$ 85,98 sem juros',
    description: 'Blazer em linho com corte reto e toque macio para composicoes refinadas no dia a dia.',
    details: ['Modelagem estruturada', 'Botao forrado', 'Bolsos frontais'],
    colors: ['Nude', 'Off white'],
    sizes: ['P', 'M', 'G'],
    rating: 4.8,
    reviews: reviewBase
  },
  {
    id: 'prod-3',
    name: 'Colar Lumi Dourado',
    slug: 'colar-lumi-dourado',
    category: 'joias',
    tags: ['joias', 'dourado'],
    image: 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 219.9,
    installmentText: '4x de R$ 54,97 sem juros',
    description: 'Colar delicado com banho dourado suave e caimento elegante para sobreposicoes.',
    details: ['Banho dourado suave', 'Fecho regulavel', 'Design minimalista'],
    colors: ['Dourado'],
    sizes: ['Unico'],
    rating: 4.7,
    reviews: reviewBase
  },
  {
    id: 'prod-4',
    name: 'Bolsa Atelier Mini',
    slug: 'bolsa-atelier-mini',
    category: 'acessorios',
    tags: ['bolsa', 'couro'],
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 379.9,
    installmentText: '5x de R$ 75,98 sem juros',
    description: 'Bolsa compacta em textura premium, alca estruturada e ferragens douradas discretas.',
    details: ['Fechamento magnetico', 'Compartimento interno', 'Ferragens acetinadas'],
    colors: ['Caramelo', 'Preto'],
    sizes: ['Unico'],
    isNew: true,
    rating: 4.9,
    reviews: reviewBase
  },
  {
    id: 'prod-5',
    name: 'Saia Celeste Plissada',
    slug: 'saia-celeste-plissada',
    category: 'roupas',
    tags: ['saia', 'feminino'],
    image: 'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 269.9,
    installmentText: '4x de R$ 67,47 sem juros',
    description: 'Saia plissada com caimento leve e textura refinada.',
    details: ['Cintura alta', 'Elasticidade confortavel'],
    colors: ['Rose', 'Baunilha'],
    sizes: ['P', 'M', 'G'],
    rating: 4.6,
    reviews: reviewBase
  },
  {
    id: 'prod-6',
    name: 'Brinco Essencia',
    slug: 'brinco-essencia',
    category: 'joias',
    tags: ['brinco', 'minimalista'],
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=900&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=1200&q=80'
    ],
    price: 149.9,
    installmentText: '3x de R$ 49,96 sem juros',
    description: 'Brinco delicado para compor producoes sofisticadas com discricao.',
    details: ['Banho hipoalergenico', 'Leve e confortavel'],
    colors: ['Dourado'],
    sizes: ['Unico'],
    rating: 4.8,
    reviews: reviewBase
  }
];

export const USER_MOCK: UserProfile = {
  id: 'usr-1',
  name: 'Helena Monteiro',
  email: 'helena@unica.com.br',
  phone: '(11) 99888-1234',
  tier: 'Cliente Atelier',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&q=80'
};