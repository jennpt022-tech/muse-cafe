import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import {
  BLOG_ARTICLES,
  CAFE_JSON_LD,
  PAGE_PATHS,
  PAGE_SEO,
  SITE_URL,
  getBlogPostJsonLd,
  getBlogPostSeo,
  type PageId,
} from './data/museData.ts';

export {
  BLOG_ARTICLES,
  CAFE_JSON_LD,
  PAGE_PATHS,
  PAGE_SEO,
  SITE_URL,
  getBlogPostJsonLd,
  getBlogPostSeo,
};

export function renderPage(page: PageId, blogSlug?: string | null): string {
  return renderToString(<App initialPage={page} initialBlogSlug={blogSlug} />);
}
