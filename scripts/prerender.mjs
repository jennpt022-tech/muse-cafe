import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const ROOT_DIR = process.cwd();
const DIST_DIR = path.resolve(ROOT_DIR, 'dist');
const SSR_OUT_DIR = path.resolve(ROOT_DIR, 'dist-server');

const ROUTES = [
  { page: 'home', outFile: 'index.html' },
  { page: 'menu', outFile: 'menu/index.html' },
  { page: 'about', outFile: 'about/index.html' },
  { page: 'blog', outFile: 'blog/index.html' },
  { page: 'contact', outFile: 'contact/index.html' },
  { page: 'book-a-table', outFile: 'book-a-table/index.html' },
  { page: 'not-found', outFile: '404.html' },
];

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function replaceMetaTag(html, attr, key, content) {
  const escaped = escapeHtml(content);
  const pattern = new RegExp(
    `<meta\\s+[^>]*${attr}="${key}"[^>]*>`,
    'i'
  );
  const tag = `<meta ${attr}="${key}" content="${escaped}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

function replaceCanonical(html, href) {
  const escaped = escapeHtml(href);
  const pattern = /<link\s+[^>]*rel="canonical"[^>]*>/i;
  const tag = `<link rel="canonical" href="${escaped}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

async function run() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error('dist/index.html not found. Run vite build first.');
  }
  const template = fs.readFileSync(templatePath, 'utf-8');

  await build({
    logLevel: 'warn',
    build: {
      ssr: path.resolve(ROOT_DIR, 'src/entry-server.tsx'),
      outDir: SSR_OUT_DIR,
      emptyOutDir: true,
      rollupOptions: {
        output: {
          entryFileNames: 'entry-server.mjs',
        },
      },
    },
  });

  const serverEntryUrl = pathToFileURL(
    path.join(SSR_OUT_DIR, 'entry-server.mjs')
  ).href;
  const { renderPage, PAGE_SEO, CAFE_JSON_LD } = await import(serverEntryUrl);

  for (const route of ROUTES) {
    const seo = PAGE_SEO[route.page];
    const appHtml = renderPage(route.page);

    let html = template;
    html = html.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(seo.title)}</title>`
    );
    html = replaceMetaTag(html, 'name', 'description', seo.description);
    html = replaceCanonical(html, seo.canonical);
    html = replaceMetaTag(html, 'property', 'og:title', seo.title);
    html = replaceMetaTag(html, 'property', 'og:description', seo.description);
    html = replaceMetaTag(html, 'property', 'og:url', seo.canonical);
    html = replaceMetaTag(html, 'property', 'og:image', seo.ogImage);
    html = replaceMetaTag(html, 'name', 'twitter:title', seo.title);
    html = replaceMetaTag(html, 'name', 'twitter:description', seo.description);
    html = replaceMetaTag(html, 'name', 'twitter:image', seo.ogImage);

    if (seo.robots) {
      html = replaceMetaTag(html, 'name', 'robots', seo.robots);
    }

    const jsonLdBlock = seo.includeJsonLd
      ? `<script id="muse-cafe-json-ld" type="application/ld+json">${JSON.stringify(
          CAFE_JSON_LD
        )}</script>`
      : '';
    html = html.replace('<!--seo-json-ld-->', jsonLdBlock);
    html = html.replace('<!--app-html-->', appHtml);

    const outPath = path.join(DIST_DIR, route.outFile);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, 'utf-8');
  }

  fs.rmSync(SSR_OUT_DIR, { recursive: true, force: true });
  console.log(`Pre-rendered ${ROUTES.length} static SEO routes into dist/.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
