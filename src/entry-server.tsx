import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import {
  BLOG_ARTICLES,
  PAGE_PATHS,
  PAGE_SEO,
  SITE_URL,
  getBlogPostSeo,
  type PageId,
} from './data/museData.ts';
import { buildPageJsonLd } from './data/seoData.ts';

export {
  BLOG_ARTICLES,
  PAGE_PATHS,
  PAGE_SEO,
  SITE_URL,
  buildPageJsonLd,
  getBlogPostSeo,
};

export function renderPage(page: PageId, blogSlug?: string | null): string {
  return renderToString(<App initialPage={page} initialBlogSlug={blogSlug} />);
}
