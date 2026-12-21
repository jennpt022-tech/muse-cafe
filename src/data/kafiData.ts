export type PageId =
  | 'home'
  | 'menu'
  | 'about'
  | 'blog'
  | 'contact'
  | 'reservation';

export type MenuCategory = 'all' | 'coffee' | 'matcha' | 'food' | 'desserts';

export const IMAGES = {
  nightPatio: '/src/assets/images/kafi_night_patio_1797829877630.jpg',
  icedDuo: '/src/assets/images/kafi_iced_duo_1797829878250.jpg',
  archedPatio: '/src/assets/images/kafi_arched_patio_1797829877376.jpg',
  berryMatcha: '/src/assets/images/kafi_berry_matcha_1797829879564.jpg',
  storefrontNight: '/src/assets/images/kafi_storefront_night_1797829879133.jpg',
} as const;

export const CAFE_INFO = {
  name: 'kafi house',
  address:
    'Near Birla College, behind Saffron Saga, Kalyan West, Maharashtra 421301',
  hours: 'Daily · 10:00 AM – 11:30 PM',
  social: '@kafi_house_',
  footerLeft: 'KAFI HOUSE · NEAR BIRLA COLLEGE, KALYAN WEST',
  footerRight: '10:00 AM – 11:30 PM · @KAFI_HOUSE_',
} as const;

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
  index: string;
  label: string;
  title: string;
  description: string;
  targetCategory: Exclude<MenuCategory, 'all'>;
}

export const STORY_PILLARS: StoryPillar[] = [
  {
    index: '01 · Coffee',
    label: '01 · Coffee',
    title: 'Manual Brew Bar',
    description:
      'From 18-hour cold brews to rum-barrel aged V60s and house jaggery cold foam.',
    targetCategory: 'coffee',
  },
  {
    index: '02 · Matcha',
    label: '02 · Matcha',
    title: 'Whisked to Order',
    description:
      'Ceremonial matcha and roasted hojicha whisked fresh with oat or almond milk options.',
    targetCategory: 'matcha',
  },
  {
    index: '03 · Kitchen',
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
  title: string;
  excerpt: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  body: string[];
  notes: { label: string; value: string }[];
  relatedCategory: MenuCategory;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'whisk-every-matcha-bowl',
    category: 'Matcha Bar',
    readTime: '3 min read',
    title: 'Why we whisk every matcha bowl to order.',
    excerpt:
      'No pre-mixed syrups or shortcuts—just a bamboo chasen, 75°C water, ceremonial grade leaves, and house berry compote layered fresh for every glass.',
    featured: true,
    image: IMAGES.berryMatcha,
    imageAlt: 'Berry Matcha on flower coaster',
    body: [
      'Most cafes treat matcha like a powder to shake into cold milk and forget. Once you leave brewed matcha sitting in a squeeze bottle, its bright vegetal sweetness oxidizes within twenty minutes and turns flat and bitter.',
      'Behind our bar in Kalyan West, every glass begins with sifted ceremonial-grade green tea measured into a stoneware chawan, hit with 75°C water, and whisked in brisk M-shaped strokes with a bamboo chasen until a tight micro-foam forms.',
      'For the Berry Matcha, we simmer fresh berries down with a touch of raw sugar each morning, spoon the compote onto chilled ice, pour creamy milk slowly over the back of a spoon, and crown it with the warm emerald froth right before it reaches your table.',
    ],
    notes: [
      { label: 'Water Temp', value: '75°C' },
      { label: 'Whisk Tool', value: '80-prong bamboo chasen' },
      { label: 'Pair With', value: 'House Croissant · ₹219' },
    ],
    relatedCategory: 'matcha',
  },
  {
    id: 'v60-vs-aeropress',
    category: 'Manual Brews',
    readTime: '4 min',
    title: 'V60 vs. AeroPress: pick your cup',
    excerpt:
      'How our orange blossom and rum-barrel aged beans taste across different brewers.',
    body: [
      'Choosing a manual brew comes down to the texture you want in your cup. Our Hario V60 pours produce crisp, tea-like clarity that lets floral notes—especially our orange blossom single-origin—shine cleanly from hot sip to cool finish.',
      'If you lean toward syrupy sweetness and heavier body, the AeroPress gives our rum-barrel aged lot a rounder mouthfeel with toasted caramel and warm spice lingering on the palate.',
      'Ask the bar for either roast hot or flash-chilled over clear ice. Same beans, completely different moods.',
    ],
    notes: [
      { label: 'V60 Ratio', value: '1:16 pour-over' },
      { label: 'Roast Highlight', value: 'Orange Blossom & Rum-Barrel' },
      { label: 'Price', value: '₹249 / ₹279' },
    ],
    relatedCategory: 'coffee',
  },
  {
    id: 'thecha-three-cheese-sando',
    category: 'Kitchen',
    readTime: '2 min',
    title: 'Behind the Thecha Three Cheese Sando',
    excerpt:
      'Pairing spicy Maharashtrian peanut thecha with three melty cheeses on sourdough.',
    body: [
      'We wanted a toastie that felt unmistakably local to Maharashtra without losing the crunch and pull of a classic cafe sando. Roasted green chillies, garlic, and crushed peanuts come together in a coarse mortar-pounded thecha that cuts straight through rich cheese.',
      'Layering sharp cheddar, creamy mozzarella, and aged parmesan between buttered slices of naturally leavened sourdough gives every bite heat, nuttiness, and a blistered golden crust.',
      'Try it alongside an iced Jaggery Cold Foam—the sweet caramel finish balances the chilli warmth effortlessly.',
    ],
    notes: [
      { label: 'Bread', value: 'Country sourdough' },
      { label: 'Heat Level', value: 'Medium smoky chilli' },
      { label: 'Best Pairing', value: 'Jaggery Cold Foam · ₹250' },
    ],
    relatedCategory: 'food',
  },
  {
    id: 'late-night-hangout-kalyan',
    category: 'Kalyan',
    readTime: '3 min',
    title: 'Building a late-night hangout near Birla College',
    excerpt:
      'Why we keep the espresso machine running and fairy lights glowing until 11:30 PM.',
    body: [
      'Too often, great specialty coffee closes up right when the neighborhood finally slows down. We built Kafi House behind Saffron Saga near Birla College to stay lively past sunset—when friends wrap up lectures, remote workers close their laptops, and everyone just wants a good table outdoors.',
      'By 7 PM, the courtyard lights warm up the terracotta walls, playlists settle into mellow grooves, and orders shift smoothly from iced matcha and cold brew to Nashville Burgers, Truffle Fries, and late-night Affogatos.',
      'Whether you come for a solo espresso at noon or a table of six at ten, there is always a seat waiting.',
    ],
    notes: [
      { label: 'Hours', value: '10:00 AM – 11:30 PM daily' },
      { label: 'Seating', value: 'Indoor AC & Palm Patio' },
      { label: 'Location', value: 'Near Birla College, Kalyan West' },
    ],
    relatedCategory: 'desserts',
  },
];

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
