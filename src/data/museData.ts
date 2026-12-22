export type PageId =
  | 'home'
  | 'menu'
  | 'about'
  | 'blog'
  | 'contact'
  | 'book-a-table'
  | 'not-found';

export type MenuCategory = 'all' | 'coffee' | 'matcha' | 'food' | 'desserts';

export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || 'https://musecafe-kalyan.vercel.app'
).replace(/\/+$/, '');

export const PAGE_PATHS: Record<Exclude<PageId, 'not-found'>, string> = {
  home: '/',
  menu: '/menu',
  about: '/about',
  blog: '/blog',
  contact: '/contact',
  'book-a-table': '/book-a-table',
};

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
}

export const IMAGES = {
  eveningPatio: {
    src: '/images/muse-cafe-kalyan-evening-patio.jpg',
    width: 1280,
    height: 714,
    alt: 'Muse Cafe evening courtyard patio in Kalyan West with warm fairy lights, terracotta arches, and palm seating',
  },
  latteMatcha: {
    src: '/images/muse-cafe-kalyan-latte-matcha.jpg',
    width: 1280,
    height: 714,
    alt: 'Iced tiramisu coffee latte and ceremonial matcha latte served side by side at Muse Cafe in Kalyan',
  },
  archedPatio: {
    src: '/images/muse-cafe-kalyan-arched-patio.jpg',
    width: 1280,
    height: 714,
    alt: 'Arched terracotta entrance opening to the palm patio at Muse Cafe Kalyan West',
  },
  berryMatcha: {
    src: '/images/muse-cafe-kalyan-berry-matcha.jpg',
    width: 960,
    height: 720,
    alt: 'Layered iced berry matcha latte with bamboo whisk on a ceramic coaster at Muse Cafe Kalyan',
  },
  storefrontNight: {
    src: '/images/muse-cafe-kalyan-storefront-night.jpg',
    width: 1280,
    height: 714,
    alt: 'Muse Cafe Kalyan West storefront illuminated with warm amber lights at night',
  },
} as const satisfies Record<string, ImageAsset>;

export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  includeJsonLd?: boolean;
  robots?: string;
}

export const PAGE_SEO: Record<PageId, PageSeo> = {
  home: {
    title: 'Cafe in Kalyan | Muse Cafe',
    description:
      'Looking for a cozy cafe in Kalyan? Visit Muse Cafe for specialty coffee, fresh bites, and relaxed vibes. Reserve your table today.',
    canonical: `${SITE_URL}/`,
    ogImage: `${SITE_URL}${IMAGES.eveningPatio.src}`,
    includeJsonLd: true,
  },
  menu: {
    title: 'Cafe Menu in Kalyan | Muse Cafe',
    description:
      'Explore the Muse Cafe menu in Kalyan—artisan coffee, loaded sandwiches, desserts, and refreshing coolers. Check prices and order in-house.',
    canonical: `${SITE_URL}/menu`,
    ogImage: `${SITE_URL}${IMAGES.latteMatcha.src}`,
  },
  about: {
    title: 'About Muse Cafe Kalyan | Our Story',
    description:
      'Discover the story behind Muse Cafe in Kalyan. Built for slow mornings, creative conversations, and community hangouts.',
    canonical: `${SITE_URL}/about`,
    ogImage: `${SITE_URL}${IMAGES.archedPatio.src}`,
  },
  blog: {
    title: 'Cafe Blog Kalyan | Coffee & Guides | Muse Cafe',
    description:
      'Read the Muse Cafe blog for coffee guides, date-night ideas, and weekend hangout spots in Kalyan.',
    canonical: `${SITE_URL}/blog`,
    ogImage: `${SITE_URL}${IMAGES.berryMatcha.src}`,
  },
  contact: {
    title: 'Muse Cafe Kalyan Address & Timings',
    description:
      'Find Muse Cafe in Kalyan with directions, opening hours, parking tips, and phone/WhatsApp contact details.',
    canonical: `${SITE_URL}/contact`,
    ogImage: `${SITE_URL}${IMAGES.storefrontNight.src}`,
    includeJsonLd: true,
  },
  'book-a-table': {
    title: 'Book a Table in Kalyan | Muse Cafe',
    description:
      'Book a table at Muse Cafe in Kalyan for brunch, catch-ups, or celebrations. Instant reservation confirmation.',
    canonical: `${SITE_URL}/book-a-table`,
    ogImage: `${SITE_URL}${IMAGES.eveningPatio.src}`,
  },
  'not-found': {
    title: 'Page Not Found | Muse Cafe Kalyan',
    description:
      'This page could not be found. Return to Muse Cafe in Kalyan to explore our menu, coffee guides, or book a table.',
    canonical: `${SITE_URL}/404`,
    ogImage: `${SITE_URL}${IMAGES.eveningPatio.src}`,
    robots: 'noindex, follow',
  },
};

export const CAFE_INFO = {
  name: 'Muse Cafe',
  wordmark: 'muse cafe',
  streetAddress: 'Near Birla College, behind Saffron Saga',
  city: 'Kalyan West',
  region: 'Maharashtra',
  postalCode: '421301',
  address:
    'Near Birla College, behind Saffron Saga, Kalyan West, Maharashtra 421301',
  hours: 'Daily · 10:00 AM – 11:30 PM',
  phoneDisplay: '+91 98201 44120',
  phoneHref: 'tel:+919820144120',
  whatsappHref: 'https://wa.me/919820144120',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Birla+College+Kalyan+West+Maharashtra+421301',
  parking: 'Two-wheeler & limited street car parking beside Saffron Saga lane.',
  social: '@musecafe_kalyan',
  socialHref: 'https://www.instagram.com/musecafe_kalyan/',
  footerLeft: 'MUSE CAFE · NEAR BIRLA COLLEGE, KALYAN WEST',
  footerRight: '10:00 AM – 11:30 PM · @MUSECAFE_KALYAN',
} as const;

export const CAFE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'CafeOrCoffeeShop',
  name: 'Muse Cafe',
  description:
    'Cozy specialty coffee house in Kalyan West serving manual brews, whisked matcha, sourdough plates, desserts, and late-night patio seating.',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}${IMAGES.eveningPatio.src}`,
  telephone: '+91-98201-44120',
  priceRange: '₹₹',
  servesCuisine: ['Coffee', 'Specialty Matcha', 'Cafe', 'Bakery', 'Desserts'],
  acceptsReservations: 'True',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Near Birla College, behind Saffron Saga',
    addressLocality: 'Kalyan West',
    addressRegion: 'Maharashtra',
    postalCode: '421301',
    addressCountry: 'IN',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '10:00',
      closes: '23:30',
    },
  ],
  sameAs: ['https://www.instagram.com/musecafe_kalyan/'],
};

export interface HouseFavorite {
  id: string;
  name: string;
  price: string;
  description: string;
  category: Exclude<MenuCategory, 'all'>;
}

export const HOUSE_FAVORITES: HouseFavorite[] = [
  {
    id: 'truffle-fries',
    name: 'Truffle Fries',
    price: '₹229',
    description:
      'Golden crinkle-cut fries tossed in truffle oil and aged parmesan.',
    category: 'food',
  },
  {
    id: 'nashville-burger',
    name: 'Nashville Burger',
    price: '₹269',
    description:
      'Crispy paneer or chicken patty glazed in spicy Nashville oil & slaw.',
    category: 'food',
  },
  {
    id: 'inhouse-tiramisu',
    name: 'Inhouse Tiramisu',
    price: '₹319',
    description:
      'Layers of espresso-soaked sponge, whipped mascarpone, and cocoa.',
    category: 'desserts',
  },
  {
    id: 'pesto-sando',
    name: 'Pesto Sando',
    price: '₹249',
    description:
      'House basil pesto, melty cheese, and grilled paneer or chicken.',
    category: 'food',
  },
];

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
}

export interface MenuSection {
  id: Exclude<MenuCategory, 'all'>;
  title: string;
  columns: 2 | 3;
  items: MenuItem[];
}

export const MENU_TABS: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'coffee', label: 'Coffee & Brews' },
  { id: 'matcha', label: 'Matcha & Frappes' },
  { id: 'food', label: 'Plates & Sandos' },
  { id: 'desserts', label: 'Desserts' },
];

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: 'coffee',
    title: 'Coffee & Manual Brews',
    columns: 2,
    items: [
      {
        id: 'double-espresso',
        name: 'Double Espresso',
        description: 'Rich, bold double shot of house-roasted espresso.',
        price: '₹119',
      },
      {
        id: 'tiramisu-latte',
        name: 'Tiramisu Latte',
        description: 'Double espresso iced latte with mascarpone cold foam.',
        price: '₹290',
      },
      {
        id: 'jaggery-cold-foam',
        name: 'Jaggery Cold Foam',
        description: 'Iced double espresso topped with house jaggery foam.',
        price: '₹250',
      },
      {
        id: 'v60-pourover',
        name: 'V60 Pourover',
        description: 'Classic orange blossom or rum-barrel aged beans.',
        price: '₹249 / ₹279',
      },
    ],
  },
  {
    id: 'matcha',
    title: 'Whisked Matcha & Frappes',
    columns: 2,
    items: [
      {
        id: 'berry-matcha',
        name: 'Berry Matcha',
        description: 'Freshly whisked matcha with berry puree & milk.',
        price: '₹269',
      },
      {
        id: 'birthday-matcha',
        name: 'Birthday Matcha',
        description: 'Whisked matcha topped with sweet butter cold foam.',
        price: '₹289',
      },
      {
        id: 'cookie-crumble-frappe',
        name: 'Cookie Crumble Frappe',
        description: 'Blended coffee frappe loaded with cookie crunch.',
        price: '₹249',
      },
      {
        id: 'hojicha',
        name: 'Hojicha',
        description: 'Roasted green tea whisked with chilled creamy milk.',
        price: '₹279',
      },
    ],
  },
  {
    id: 'food',
    title: 'Plates, Sourdough & Burgers',
    columns: 2,
    items: [
      {
        id: 'menu-truffle-fries',
        name: 'Truffle Fries',
        description: 'Golden crinkle-cut fries with truffle oil & parmesan.',
        price: '₹229',
      },
      {
        id: 'menu-pesto-sando',
        name: 'Pesto Sando',
        description: 'House basil pesto, melty cheese & paneer or chicken.',
        price: '₹249 / ₹279',
      },
      {
        id: 'menu-nashville-burger',
        name: 'Nashville Burger',
        description:
          'Crispy paneer or chicken patty with spicy glaze & slaw.',
        price: '₹269 / ₹289',
      },
      {
        id: 'truffle-avo-sourdough',
        name: 'Truffle & Avo Sourdough',
        description: 'Sourdough topped with avocado, truffle & balsamic.',
        price: '₹289',
      },
    ],
  },
  {
    id: 'desserts',
    title: 'Bakery & Desserts',
    columns: 3,
    items: [
      {
        id: 'menu-inhouse-tiramisu',
        name: 'Inhouse Tiramisu',
        description: 'Coffee-soaked mascarpone & cocoa.',
        price: '₹319',
      },
      {
        id: 'house-croissant',
        name: 'House Croissant',
        description: 'Flaky, buttery croissant baked fresh.',
        price: '₹219',
      },
      {
        id: 'affogato',
        name: 'Affogato',
        description: 'Double espresso over vanilla bean scoop.',
        price: '₹225',
      },
    ],
  },
];

export interface StoryPillar {
  label: string;
  title: string;
  description: string;
  targetCategory: Exclude<MenuCategory, 'all'>;
}

export const STORY_PILLARS: StoryPillar[] = [
  {
    label: '01 · Coffee',
    title: 'Manual Brew Bar',
    description:
      'From 18-hour cold brews to rum-barrel aged V60s and house jaggery cold foam.',
    targetCategory: 'coffee',
  },
  {
    label: '02 · Matcha',
    title: 'Whisked to Order',
    description:
      'Ceremonial matcha and roasted hojicha whisked fresh with oat or almond milk options.',
    targetCategory: 'matcha',
  },
  {
    label: '03 · Kitchen',
    title: 'Comfort Plates',
    description:
      'Thecha three-cheese sandos, crispy Nashville burgers, and espresso-soaked tiramisu.',
    targetCategory: 'food',
  },
];

export interface BlogArticle {
  id: string;
  category: string;
  readTime: string;
  publishedDate: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  excerpt: string;
  mainKeyword: string;
  featured?: boolean;
  image?: ImageAsset;
  body: string[];
  notes: { label: string; value: string }[];
  relatedPage: Exclude<PageId, 'not-found'>;
  relatedCategory?: MenuCategory;
  relatedCta: string;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'best-cafes-kalyan-work-study',
    category: 'Work & Study',
    readTime: '4 min read',
    publishedDate: '2026-12-20',
    title: 'Best Cafes in Kalyan for Work, Study & Slow Mornings',
    seoTitle: 'Best Cafes in Kalyan for Work & Study | Muse Cafe',
    seoDescription:
      'Discover the best cafes in Kalyan for work, study, and slow mornings. Find quiet seating, steady Wi-Fi, and specialty coffee at Muse Cafe.',
    excerpt:
      'Looking for cafes in Kalyan for work or a quiet cafe in Kalyan with steady Wi-Fi, calm playlists, and proper coffee? Here is how to pick the right table for deep focus.',
    mainKeyword: 'cafes in kalyan for work',
    featured: true,
    image: IMAGES.berryMatcha,
    body: [
      'Finding reliable cafes in Kalyan for work or exam prep usually comes down to three essentials: quiet daytime seating, dependable power access, and coffee that stays balanced while you work through long hours.',
      'At Muse Cafe near Birla College, weekday mornings from 10:00 AM to 4:00 PM offer the calmest atmosphere for solo laptops, creative sketching, and small study sessions. Our indoor AC gallery wall keeps ambient noise low while serving fresh whisked matcha and manual V60 pours.',
      'When you are comparing a wifi cafe in Kalyan, aim for off-peak brunch hours, pair a Jaggery Cold Foam or Berry Matcha with a flaky croissant, and reserve a window table ahead of weekend deadlines.',
    ],
    notes: [
      { label: 'Focus Hours', value: 'Weekdays · 10 AM – 4 PM' },
      { label: 'Atmosphere', value: 'Quiet seating & Wi-Fi' },
      { label: 'Best Seat', value: 'Indoor AC Gallery Wall' },
    ],
    relatedPage: 'book-a-table',
    relatedCta: 'Reserve a work table',
  },
  {
    id: 'specialty-coffee-cold-brews-kalyan',
    category: 'Specialty Coffee',
    readTime: '4 min read',
    publishedDate: '2026-12-18',
    title: 'A Local’s Guide to Specialty Coffee & Cold Brews in Kalyan',
    seoTitle: 'Specialty Coffee & Cold Brews in Kalyan | Muse Cafe',
    seoDescription:
      'A local guide to specialty coffee in Kalyan—from V60 pourovers to iced Tiramisu Latte and Jaggery Cold Foam at Muse Cafe.',
    excerpt:
      'From V60 pourovers to smooth cold coffee in Kalyan, explore what makes specialty coffee in Kalyan worth skipping instant syrup for.',
    mainKeyword: 'specialty coffee in kalyan',
    image: IMAGES.latteMatcha,
    body: [
      'Specialty coffee in Kalyan has grown far beyond heavy sugar-laden shakes. Start with tasting notes: a classic V60 pourover highlights floral orange blossom or rich rum-barrel character, while a Double Espresso keeps chocolatey crema front and center.',
      'Prefer chilled drinks? For standout cold coffee in Kalyan, try our iced Tiramisu Latte crowned with mascarpone cold foam or the Jaggery Cold Foam—naturally sweetened without drowning the espresso.',
      'If you are hunting for the best coffee shop in Kalyan to build a weekly tasting habit, ask our baristas about roast pairings before ordering your cup.',
    ],
    notes: [
      { label: 'Signature Pour', value: 'V60 Pourover · ₹249 / ₹279' },
      { label: 'Iced Pick', value: 'Jaggery Cold Foam · ₹250' },
      { label: 'Roast Profile', value: 'Orange Blossom & Rum-Barrel' },
    ],
    relatedPage: 'menu',
    relatedCategory: 'coffee',
    relatedCta: 'Explore coffee menu',
  },
  {
    id: 'budget-date-night-kalyan-cafe',
    category: 'Date Night',
    readTime: '3 min read',
    publishedDate: '2026-12-15',
    title: 'Budget-Friendly Date Night & Hangout Ideas at a Kalyan Cafe',
    seoTitle: 'Date Night & Hangout Ideas in Kalyan | Muse Cafe',
    seoDescription:
      'Plan a cozy, budget-friendly date night at Muse Cafe in Kalyan with patio fairy lights, shared plates, and late-night desserts.',
    excerpt:
      'Warm fairy lights, palm patio seating, and shared plates under ₹1,000—discover why a cozy couple cafe in Kalyan beats crowded malls.',
    mainKeyword: 'couple cafe in kalyan',
    image: IMAGES.eveningPatio,
    body: [
      'Planning a relaxed evening at a couple cafe in Kalyan does not require a steep dinner bill. Skip the rush after 7:00 PM and book an outdoor palm patio table where warm fairy lights set an unhurried, romantic cafe mood.',
      'Share a basket of Truffle Fries (₹229), split a Pesto Sando (₹249), and pair two chilled drinks—like Berry Matcha and Tiramisu Latte—for a complete evening under ₹1,100.',
      'Among late-night hangout spots in Kalyan, keeping doors open until 11:30 PM lets you linger over Inhouse Tiramisu long after dinner traffic clears.',
    ],
    notes: [
      { label: 'Evening Vibe', value: 'Patio lights · 7 PM – 11:30 PM' },
      { label: 'Combo Idea', value: 'Fries + Sando + 2 drinks' },
      { label: 'Location', value: 'Near Birla College, Kalyan' },
    ],
    relatedPage: 'book-a-table',
    relatedCta: 'Book a patio table',
  },
  {
    id: 'espresso-pairings-croissants-desserts',
    category: 'Pairings & Kitchen',
    readTime: '3 min read',
    publishedDate: '2026-12-12',
    title: 'What to Pair With Your Espresso: Croissants, Sandwiches & Desserts',
    seoTitle: 'What to Pair With Espresso in Kalyan | Muse Cafe',
    seoDescription:
      'Pair bold espresso shots with flaky croissants, savory sandos, and desserts in Kalyan at Muse Cafe near Birla College.',
    excerpt:
      'Match bold shots with flaky breakfast cafe plates, savory cafe snacks in Kalyan, and rich late-night desserts in Kalyan.',
    mainKeyword: 'cafe snacks in kalyan',
    image: IMAGES.archedPatio,
    body: [
      'Bitterness and richness balance each other best on the plate. A bright Double Espresso cuts cleanly through the buttery layers of a warm House Croissant (₹219), making it an easy breakfast cafe Kalyan ritual.',
      'For savory cafe snacks in Kalyan during afternoon catch-ups, the spicy Nashville Burger and herb-forward Pesto Sando stand up well to iced coffee and Hojicha lattes.',
      'Finish on a classic note with desserts in Kalyan made to pair with espresso: our Inhouse Tiramisu (₹319) or a freshly poured Affogato over vanilla bean ice cream.',
    ],
    notes: [
      { label: 'Morning Bite', value: 'House Croissant · ₹219' },
      { label: 'Savory Plate', value: 'Pesto Sando · ₹249 / ₹279' },
      { label: 'Sweet Finish', value: 'Inhouse Tiramisu · ₹319' },
    ],
    relatedPage: 'menu',
    relatedCategory: 'desserts',
    relatedCta: 'See snacks & desserts',
  },
  {
    id: 'host-birthdays-brunches-meetups-kalyan',
    category: 'Group Meetups',
    readTime: '3 min read',
    publishedDate: '2026-12-08',
    title: 'How to Host Small Birthdays, Brunches & Group Meetups in Kalyan',
    seoTitle: 'Host Birthdays & Brunches in Kalyan | Muse Cafe',
    seoDescription:
      'Tips for hosting small birthdays, brunches, and group meetups at Muse Cafe in Kalyan—table booking, seating, and group spreads.',
    excerpt:
      'Planning a relaxed celebration at a party cafe in Kalyan? Here is how table booking and group dining work for 4 to 8+ guests.',
    mainKeyword: 'party cafe in kalyan',
    image: IMAGES.storefrontNight,
    body: [
      'Intimate milestones feel warmer at a cozy party cafe in Kalyan than in loud banquet halls. Whether you are planning a Sunday brunch, college farewell, or small birthday dinner, reserve your table early so we can join seating together.',
      'For smooth table booking in Kalyan, pick your preferred slot—11:30 AM for sunlit brunch or 07:30 PM and 09:30 PM for evening patio lighting—and note your group size (4, 6, or 8+ guests).',
      'Group dining in Kalyan works effortlessly when you build a table spread: Truffle & Avo Sourdough, Nashville Burgers, Cookie Crumble Frappes, and an Affogato or Tiramisu round to celebrate.',
    ],
    notes: [
      { label: 'Group Sizes', value: '4, 6, or 8+ guests' },
      { label: 'Hold Window', value: '15 mins past slot time' },
      { label: 'Prime Slots', value: '11:30 AM & 07:30 PM' },
    ],
    relatedPage: 'contact',
    relatedCta: 'Ask about group seating',
  },
];

export function getBlogPostPath(slug: string): string {
  return `/blog/${slug}`;
}

export function getBlogPostBySlug(slug: string | null | undefined): BlogArticle | undefined {
  if (!slug) return undefined;
  return BLOG_ARTICLES.find((article) => article.id === slug);
}

export function getBlogPostSeo(article: BlogArticle): PageSeo {
  const canonical = `${SITE_URL}${getBlogPostPath(article.id)}`;
  const image = article.image ?? IMAGES.berryMatcha;
  return {
    title: article.seoTitle,
    description: article.seoDescription,
    canonical,
    ogImage: `${SITE_URL}${image.src}`,
  };
}

export function getBlogPostJsonLd(article: BlogArticle) {
  const canonical = `${SITE_URL}${getBlogPostPath(article.id)}`;
  const image = article.image ?? IMAGES.berryMatcha;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.seoDescription,
    image: `${SITE_URL}${image.src}`,
    datePublished: article.publishedDate,
    dateModified: article.publishedDate,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonical,
    },
    author: {
      '@type': 'Organization',
      name: 'Muse Cafe',
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Muse Cafe',
      url: `${SITE_URL}/`,
    },
    keywords: article.mainKeyword,
  };
}

export const TIME_SLOTS = ['11:30 AM', '04:00 PM', '07:30 PM', '09:30 PM'] as const;

export const GUEST_OPTIONS = [
  '2 Guests',
  '4 Guests',
  '6 Guests',
  '8+ Group',
] as const;

export const SEATING_OPTIONS = [
  'Indoor AC (Gallery Wall)',
  'Outdoor Palm Patio',
] as const;

export interface SavedReservation {
  id: string;
  date: string;
  guests: string;
  timeSlot: string;
  seating: string;
  name: string;
  phone: string;
  createdAt: string;
}
