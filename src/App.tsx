import { useCallback, useEffect, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import {
  PAGE_PATHS,
  PAGE_SEO,
  getBlogPostBySlug,
  getBlogPostPath,
  getBlogPostSeo,
  type MenuCategory,
  type PageId,
} from './data/museData';
import { buildPageJsonLd } from './data/seoData';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ReservationPage } from './pages/ReservationPage';

const PATH_TO_PAGE: Record<string, Exclude<PageId, 'not-found'>> = {
  '/': 'home',
  '/index.html': 'home',
  '/menu': 'menu',
  '/about': 'about',
  '/blog': 'blog',
  '/contact': 'contact',
  '/book-a-table': 'book-a-table',
};

const VALID_MENU_CATEGORIES = new Set<MenuCategory>([
  'all',
  'coffee',
  'matcha',
  'food',
  'desserts',
]);

interface RouteState {
  page: PageId;
  blogSlug: string | null;
}

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  return cleaned || '/';
}

function readCategoryFromSearch(): MenuCategory {
  if (typeof window === 'undefined') return 'all';
  const param = new URLSearchParams(window.location.search).get('category');
  if (param && VALID_MENU_CATEGORIES.has(param as MenuCategory)) {
    return param as MenuCategory;
  }
  return 'all';
}

function readRouteFromLocation(): RouteState {
  if (typeof window === 'undefined') {
    return { page: 'home', blogSlug: null };
  }
  const normalized = normalizePath(window.location.pathname);

  if (normalized.startsWith('/blog/')) {
    const slug = normalized.slice('/blog/'.length);
    if (getBlogPostBySlug(slug)) {
      return { page: 'blog', blogSlug: slug };
    }
    return { page: 'not-found', blogSlug: null };
  }

  const matched = PATH_TO_PAGE[normalized];
  if (matched) {
    return { page: matched, blogSlug: null };
  }

  return { page: 'not-found', blogSlug: null };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function removeMeta(attr: 'name' | 'property', key: string) {
  const el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function syncJsonLd(payload: Record<string, unknown> | null) {
  const id = 'muse-cafe-json-ld';
  const existing = document.getElementById(id);
  if (payload) {
    const script = existing ?? document.createElement('script');
    script.id = id;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(payload);
    if (!existing) document.head.appendChild(script);
  } else if (existing) {
    existing.remove();
  }
}

interface AppProps {
  initialPage?: PageId;
  initialBlogSlug?: string | null;
}

export default function App({ initialPage, initialBlogSlug }: AppProps = {}) {
  const [route, setRoute] = useState<RouteState>(() => {
    if (initialPage) {
      return { page: initialPage, blogSlug: initialBlogSlug ?? null };
    }
    return readRouteFromLocation();
  });
  const [menuCategory, setMenuCategory] = useState<MenuCategory>(() =>
    initialPage ? 'all' : readCategoryFromSearch()
  );

  const activeArticle =
    route.page === 'blog' ? getBlogPostBySlug(route.blogSlug) : undefined;

  useEffect(() => {
    const seo = activeArticle
      ? getBlogPostSeo(activeArticle)
      : PAGE_SEO[route.page];
    const ogType = activeArticle ? 'article' : 'website';

    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertCanonical(seo.canonical);
    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', seo.title);
    upsertMeta('property', 'og:description', seo.description);
    upsertMeta('property', 'og:url', seo.canonical);
    upsertMeta('property', 'og:image', seo.ogImage);
    upsertMeta('name', 'twitter:title', seo.title);
    upsertMeta('name', 'twitter:description', seo.description);
    upsertMeta('name', 'twitter:image', seo.ogImage);

    if (seo.robots) {
      upsertMeta('name', 'robots', seo.robots);
    } else {
      removeMeta('name', 'robots');
    }

    syncJsonLd(buildPageJsonLd(route.page, activeArticle));
  }, [route.page, activeArticle]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(readRouteFromLocation());
      setMenuCategory(readCategoryFromSearch());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((page: PageId, category?: MenuCategory) => {
    if (page === 'not-found') {
      setRoute({ page: 'not-found', blogSlug: null });
      return;
    }
    const nextCategory =
      page === 'menu' ? (category ?? 'all') : menuCategory;
    if (page === 'menu') {
      setMenuCategory(nextCategory);
    }
    const basePath = PAGE_PATHS[page];
    const nextUrl =
      page === 'menu' && nextCategory !== 'all'
        ? `${basePath}?category=${nextCategory}`
        : basePath;
    setRoute({ page, blogSlug: null });
    if (`${normalizePath(window.location.pathname)}${window.location.search}` !== nextUrl) {
      window.history.pushState({ page, blogSlug: null }, '', nextUrl);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [menuCategory]);

  const handleMenuCategoryChange = useCallback((category: MenuCategory) => {
    setMenuCategory(category);
    const nextUrl =
      category === 'all'
        ? PAGE_PATHS.menu
        : `${PAGE_PATHS.menu}?category=${category}`;
    if (normalizePath(window.location.pathname) === PAGE_PATHS.menu) {
      window.history.replaceState({ page: 'menu', blogSlug: null }, '', nextUrl);
    }
  }, []);

  const openBlogPost = useCallback((slug: string) => {
    if (!getBlogPostBySlug(slug)) {
      setRoute({ page: 'not-found', blogSlug: null });
      return;
    }
    const targetPath = getBlogPostPath(slug);
    setRoute({ page: 'blog', blogSlug: slug });
    if (normalizePath(window.location.pathname) !== targetPath) {
      window.history.pushState({ page: 'blog', blogSlug: slug }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-charcoal text-sand font-body min-h-screen flex flex-col">
      <SiteHeader currentPage={route.page} onNavigate={navigate} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 md:px-8 py-10 md:py-12">
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
        {route.page === 'menu' && (
          <MenuPage
            activeCategory={menuCategory}
            onCategoryChange={handleMenuCategoryChange}
            onNavigate={navigate}
          />
        )}
        {route.page === 'about' && <AboutPage onNavigate={navigate} />}
        {route.page === 'blog' && activeArticle && (
          <BlogPostPage
            article={activeArticle}
            onNavigate={navigate}
            onOpenPost={openBlogPost}
          />
        )}
        {route.page === 'blog' && !activeArticle && (
          <BlogPage onNavigate={navigate} onOpenPost={openBlogPost} />
        )}
        {route.page === 'contact' && <ContactPage onNavigate={navigate} />}
        {route.page === 'book-a-table' && (
          <ReservationPage onNavigate={navigate} />
        )}
        {route.page === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
