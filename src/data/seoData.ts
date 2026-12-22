import {
  BLOG_ARTICLES,
  CAFE_INFO,
  IMAGES,
  MENU_SECTIONS,
  PAGE_PATHS,
  PAGE_SEO,
  SITE_URL,
  getBlogPostPath,
  type BlogArticle,
  type PageId,
} from './museData';

export interface FaqItem {
  question: string;
  answer: string;
}

export const PAGE_FAQS: Partial<Record<Exclude<PageId, 'not-found'>, FaqItem[]>> = {
  home: [
    {
      question: 'Where is Muse Cafe located in Kalyan?',
      answer:
        'Muse Cafe is located near Birla College, behind Saffron Saga, in Kalyan West, Maharashtra 421301.',
    },
    {
      question: 'What are Muse Cafe’s opening hours?',
      answer:
        'Muse Cafe is open daily from 10:00 AM to 11:30 PM, serving slow morning coffee, all-day plates, and late-night desserts.',
    },
    {
      question: 'Can I book a table at Muse Cafe in advance?',
      answer:
        'Yes. You can reserve indoor AC or outdoor palm patio seating online for 2 to 8+ guests through the Book a Table page, with a 15-minute hold past your selected slot.',
    },
  ],
  menu: [
    {
      question: 'How much does coffee cost at Muse Cafe in Kalyan?',
      answer:
        'Coffee and manual brews start at ₹119 for a Double Espresso and range up to ₹290 for a Tiramisu Latte, with V60 pourovers at ₹249 / ₹279 and Jaggery Cold Foam at ₹250.',
    },
    {
      question: 'Does Muse Cafe serve matcha and non-coffee drinks?',
      answer:
        'Yes. Muse Cafe whisks ceremonial Berry Matcha (₹269), Birthday Matcha (₹289), and roasted Hojicha (₹279) to order, alongside Cookie Crumble Frappes (₹249).',
    },
    {
      question: 'What food and desserts are available at Muse Cafe?',
      answer:
        'The kitchen serves Truffle Fries, Truffle & Avo Sourdough, Pesto Sando and Nashville Burgers with paneer or chicken options, plus Inhouse Tiramisu, House Croissants, and Affogato.',
    },
  ],
  about: [
    {
      question: 'What makes Muse Cafe different from other cafes in Kalyan?',
      answer:
        'Muse Cafe pairs a manual brew bar—including V60 pourovers and jaggery cold foam—with freshly whisked ceremonial matcha and scratch-made sourdough plates in Kalyan West.',
    },
    {
      question: 'Is Muse Cafe suitable for slow mornings and late-night hangouts?',
      answer:
        'Yes. Weekday mornings offer a calm indoor AC gallery wall for quiet coffee or work, while the palm patio stays lit until 11:30 PM for evening catch-ups.',
    },
  ],
  blog: [
    {
      question: 'What topics does the Muse Cafe Kalyan blog cover?',
      answer:
        'The Muse Cafe Journal shares local guides on cafes in Kalyan for work and study, specialty coffee and cold brews, budget-friendly date-night ideas, espresso pairings, and hosting group meetups.',
    },
  ],
  contact: [
    {
      question: 'Where can I park when visiting Muse Cafe in Kalyan West?',
      answer:
        'Two-wheeler parking and limited street car parking are available beside the Saffron Saga lane near Birla College.',
    },
    {
      question: 'How do I contact Muse Cafe for directions or group inquiries?',
      answer:
        'Use the contact form on this page, open Google Maps directions, or reach out using the phone/WhatsApp contact details listed in the address card.',
    },
  ],
  'book-a-table': [
    {
      question: 'How long does Muse Cafe hold a reserved table?',
      answer:
        'Reserved tables are held for 15 minutes past your chosen time slot across both Indoor AC and Outdoor Palm Patio seating.',
    },
    {
      question: 'Are walk-ins welcome without a reservation?',
      answer:
        'Yes. Walk-in seating is always open for solo coffee runs and small casual visits alongside advance table bookings for groups.',
    },
  ],
};

function getOrganizationNode() {
  return {
    '@type': 'CafeOrCoffeeShop',
    '@id': `${SITE_URL}/#organization`,
    name: CAFE_INFO.name,
    description:
      'Cozy specialty coffee house in Kalyan West serving manual brews, whisked matcha, sourdough plates, desserts, and late-night patio seating.',
    url: `${SITE_URL}/`,
    image: `${SITE_URL}${IMAGES.eveningPatio.src}`,
    telephone: CAFE_INFO.phoneDisplay,
    priceRange: '₹₹',
    servesCuisine: ['Coffee', 'Specialty Matcha', 'Cafe', 'Bakery', 'Desserts'],
    acceptsReservations: 'True',
    areaServed: {
      '@type': 'City',
      name: 'Kalyan',
    },
    address: {
      '@type': 'PostalAddress',
      streetAddress: CAFE_INFO.streetAddress,
      addressLocality: CAFE_INFO.city,
      addressRegion: CAFE_INFO.region,
      postalCode: CAFE_INFO.postalCode,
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
    hasMenu: `${SITE_URL}${PAGE_PATHS.menu}`,
    sameAs: [CAFE_INFO.socialHref],
    potentialAction: {
      '@type': 'ReserveAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}${PAGE_PATHS['book-a-table']}`,
        actionPlatform: [
          'http://schema.org/DesktopWebPlatform',
          'http://schema.org/MobileWebPlatform',
        ],
      },
      result: {
        '@type': 'Reservation',
        name: 'Table Reservation at Muse Cafe',
      },
    },
  };
}

function getWebSiteNode() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: CAFE_INFO.name,
    description: PAGE_SEO.home.description,
    inLanguage: 'en-IN',
    publisher: {
      '@id': `${SITE_URL}/#organization`,
    },
  };
}

function buildFaqNode(pageUrl: string, faqs: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${pageUrl}#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

function buildBreadcrumbNode(
  pageUrl: string,
  items: { name: string; url: string }[]
) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${pageUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function buildMenuNode() {
  return {
    '@type': 'Menu',
    '@id': `${SITE_URL}${PAGE_PATHS.menu}#menu`,
    name: 'Muse Cafe Kalyan Menu',
    url: `${SITE_URL}${PAGE_PATHS.menu}`,
    hasMenuSection: MENU_SECTIONS.map((section) => ({
      '@type': 'MenuSection',
      name: section.title,
      hasMenuItem: section.items.map((item) => {
        const numericPrice = item.price.match(/\d+/)?.[0];
        return {
          '@type': 'MenuItem',
          name: item.name,
          description: item.description,
          ...(numericPrice
            ? {
                offers: {
                  '@type': 'Offer',
                  price: numericPrice,
                  priceCurrency: 'INR',
                },
              }
            : {}),
        };
      }),
    })),
  };
}

export function buildPageJsonLd(
  page: PageId,
  article?: BlogArticle
): Record<string, unknown> | null {
  if (page === 'not-found') return null;

  if (page === 'blog' && article) {
    const canonical = `${SITE_URL}${getBlogPostPath(article.id)}`;
    const image = article.image ?? IMAGES.berryMatcha;
    return {
      '@context': 'https://schema.org',
      '@graph': [
        getWebSiteNode(),
        getOrganizationNode(),
        buildBreadcrumbNode(canonical, [
          { name: 'Home', url: `${SITE_URL}/` },
          { name: 'Blog', url: `${SITE_URL}${PAGE_PATHS.blog}` },
          { name: article.title, url: canonical },
        ]),
        {
          '@type': 'BlogPosting',
          '@id': `${canonical}#article`,
          headline: article.title,
          description: article.seoDescription,
          image: `${SITE_URL}${image.src}`,
          datePublished: article.publishedDate,
          dateModified: article.publishedDate,
          inLanguage: 'en-IN',
          isPartOf: {
            '@id': `${SITE_URL}/#website`,
          },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonical,
          },
          author: {
            '@id': `${SITE_URL}/#organization`,
          },
          publisher: {
            '@id': `${SITE_URL}/#organization`,
          },
          keywords: article.mainKeyword,
        },
      ],
    };
  }

  const pageUrl = PAGE_SEO[page].canonical;
  const faqs = PAGE_FAQS[page] ?? [];
  const graph: Record<string, unknown>[] = [
    getWebSiteNode(),
    getOrganizationNode(),
  ];

  if (page === 'menu') {
    graph.push(
      buildBreadcrumbNode(pageUrl, [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Menu', url: pageUrl },
      ]),
      buildMenuNode()
    );
  } else if (page === 'about') {
    graph.push(
      buildBreadcrumbNode(pageUrl, [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'About Us', url: pageUrl },
      ]),
      {
        '@type': 'AboutPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: PAGE_SEO.about.title,
        description: PAGE_SEO.about.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      }
    );
  } else if (page === 'blog') {
    graph.push(
      buildBreadcrumbNode(pageUrl, [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Blog', url: pageUrl },
      ]),
      {
        '@type': 'Blog',
        '@id': `${pageUrl}#blog`,
        url: pageUrl,
        name: 'The Muse Cafe Journal',
        description: PAGE_SEO.blog.description,
        publisher: { '@id': `${SITE_URL}/#organization` },
        blogPost: BLOG_ARTICLES.map((post) => ({
          '@type': 'BlogPosting',
          headline: post.title,
          url: `${SITE_URL}${getBlogPostPath(post.id)}`,
          datePublished: post.publishedDate,
        })),
      }
    );
  } else if (page === 'contact') {
    graph.push(
      buildBreadcrumbNode(pageUrl, [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Location & Contact', url: pageUrl },
      ]),
      {
        '@type': 'ContactPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: PAGE_SEO.contact.title,
        description: PAGE_SEO.contact.description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': `${SITE_URL}/#organization` },
      }
    );
  } else if (page === 'book-a-table') {
    graph.push(
      buildBreadcrumbNode(pageUrl, [
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Book a Table', url: pageUrl },
      ]),
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: PAGE_SEO['book-a-table'].title,
        description: PAGE_SEO['book-a-table'].description,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
      }
    );
  }

  if (faqs.length > 0) {
    graph.push(buildFaqNode(pageUrl, faqs));
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
