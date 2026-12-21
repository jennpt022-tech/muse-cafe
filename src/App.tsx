import { useCallback, useEffect, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import {
  CAFE_JSON_LD,
  PAGE_PATHS,
  PAGE_SEO,
  type MenuCategory,
  type PageId,
} from './data/museData';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ReservationPage } from './pages/ReservationPage';

const PATH_TO_PAGE: Record<string, PageId> = {
  '/': 'home',
  '/index.html': 'home',
  '/menu': 'menu',
  '/about': 'about',
  '/blog': 'blog',
  '/contact': 'contact',
  '/book-a-table': 'book-a-table',
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const cleaned = pathname.replace(/\/+$/, '').toLowerCase();
  return cleaned || '/';
}

function readPageFromLocation(): PageId {
  if (typeof window === 'undefined') return 'home';
  const normalized = normalizePath(window.location.pathname);
  return PATH_TO_PAGE[normalized] ?? 'not-found';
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

function syncJsonLd(include: boolean) {
  const id = 'muse-cafe-json-ld';
  const existing = document.getElementById(id);
  if (include) {
    const script = existing ?? document.createElement('script');
    script.id = id;
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify(CAFE_JSON_LD);
    if (!existing) document.head.appendChild(script);
  } else if (existing) {
    existing.remove();
  }
}

interface AppProps {
  initialPage?: PageId;
}

export default function App({ initialPage }: AppProps = {}) {
  const [currentPage, setCurrentPage] = useState<PageId>(
    () => initialPage ?? readPageFromLocation()
  );
  const [menuCategory, setMenuCategory] = useState<MenuCategory>('all');

  useEffect(() => {
    const seo = PAGE_SEO[currentPage];
    document.title = seo.title;
    upsertMeta('name', 'description', seo.description);
    upsertCanonical(seo.canonical);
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
    syncJsonLd(Boolean(seo.includeJsonLd));
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(readPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((page: PageId, category?: MenuCategory) => {
    if (page === 'not-found') {
      setCurrentPage('not-found');
      return;
    }
    if (page === 'menu' && category) {
      setMenuCategory(category);
    }
    const targetPath = PAGE_PATHS[page];
    setCurrentPage(page);
    if (normalizePath(window.location.pathname) !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="bg-charcoal text-sand font-body min-h-screen flex flex-col">
      <SiteHeader currentPage={currentPage} onNavigate={navigate} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-6 md:px-8 py-10 md:py-12">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'menu' && (
          <MenuPage
            activeCategory={menuCategory}
            onCategoryChange={setMenuCategory}
            onNavigate={navigate}
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'blog' && <BlogPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage onNavigate={navigate} />}
        {currentPage === 'book-a-table' && (
          <ReservationPage onNavigate={navigate} />
        )}
        {currentPage === 'not-found' && <NotFoundPage onNavigate={navigate} />}
      </main>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
