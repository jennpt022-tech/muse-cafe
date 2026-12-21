import { useCallback, useEffect, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import type { MenuCategory, PageId } from './data/kafiData';
import { AboutPage } from './pages/AboutPage';
import { BlogPage } from './pages/BlogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { ReservationPage } from './pages/ReservationPage';

const PAGE_TITLES: Record<PageId, string> = {
  home: 'Kafi House — Coffee, Matcha & Late Nights in Kalyan West',
  menu: 'Menu — Kafi House',
  about: 'About Us — Kafi House',
  blog: 'Blog — Kafi House',
  contact: 'Location & Contact — Kafi House',
  reservation: 'Reserve a Table — Kafi House',
};

const VALID_PAGES = new Set<PageId>([
  'home',
  'menu',
  'about',
  'blog',
  'contact',
  'reservation',
]);

function readPageFromHash(): PageId {
  const hash = window.location.hash.replace(/^#\/?/, '').trim() as PageId;
  return VALID_PAGES.has(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(readPageFromHash);
  const [menuCategory, setMenuCategory] = useState<MenuCategory>('all');

  useEffect(() => {
    document.title = PAGE_TITLES[currentPage];
  }, [currentPage]);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(readPageFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((page: PageId, category?: MenuCategory) => {
    if (page === 'menu' && category) {
      setMenuCategory(category);
    }
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.location.hash = page;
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
          />
        )}
        {currentPage === 'about' && <AboutPage onNavigate={navigate} />}
        {currentPage === 'blog' && <BlogPage onNavigate={navigate} />}
        {currentPage === 'contact' && <ContactPage />}
        {currentPage === 'reservation' && <ReservationPage />}
      </main>

      <SiteFooter onNavigate={navigate} />
    </div>
  );
}
