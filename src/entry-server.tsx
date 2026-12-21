import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { CAFE_JSON_LD, PAGE_SEO, type PageId } from './data/museData.ts';

export { CAFE_JSON_LD, PAGE_SEO };

export function renderPage(page: PageId): string {
  return renderToString(<App initialPage={page} />);
}
