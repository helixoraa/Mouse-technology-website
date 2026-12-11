import fs from 'node:fs';
import path from 'node:path';
import type { Plugin } from 'vite';
import type { OutputAsset, OutputBundle, OutputChunk } from 'rollup';
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, SHARE_IMAGE, SITE_NAME } from '../src/lib/seo-defaults';
import { PRIVATE_PATH_PREFIXES, PUBLIC_ROUTES } from '../src/lib/routes';
import { applyPageMeta, loadPageMeta, loadSnapshotPageMeta, type PageMetaResult } from './page-seo';

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeXml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** sitemap.xml: every public page. Blog posts are sections of /blog (no URL of their own), so they are not listed. */
export function buildSitemap(siteUrl: string): string {
  const urls = PUBLIC_ROUTES.map(({ path }) => `  <url><loc>${escapeXml(siteUrl + path)}</loc></url>`).join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

/** robots.txt: allow everything except the admin area and the API, and point to the sitemap. */
export function buildRobots(siteUrl: string): string {
  const disallow = PRIVATE_PATH_PREFIXES.map((p) => `Disallow: ${p}`).join('\n');
  return `User-agent: *\nAllow: /\n${disallow}\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

/** The page paths (without "/") that the hosting config must route to the app; "/" is served by index.html itself. */
const routedPages = () => PUBLIC_ROUTES.map((r) => r.path.slice(1)).filter(Boolean);

/**
 * Unknown URLs return a real 404 because the hosting config routes only the known pages to the app (vercel.json
 * rewrites, nginx.conf location). Fail the build if either list differs from src/lib/routes.ts, so a new page can't
 * silently 404 in production.
 */
export function checkHostingRoutes(clientDir: string) {
  const expected = routedPages().sort().join('|');
  const sources: [string, RegExp][] = [
    [path.resolve(clientDir, '../vercel.json'), /"source":\s*"\/:page\(([^)]+)\)"/],
    [path.resolve(clientDir, 'nginx.conf'), /location ~ \^\/\(([^)]+)\)/],
  ];
  for (const [file, pattern] of sources) {
    if (!fs.existsSync(file)) continue;
    const found = fs.readFileSync(file, 'utf8').match(pattern)?.[1];
    const actual = found?.split('|').sort().join('|');
    if (actual !== expected) {
      throw new Error(
        `${path.basename(file)}: the public page list (${found ?? 'not found'}) must match src/lib/routes.ts (${routedPages().join('|')})`,
      );
    }
  }
}

const CANONICAL_TAG = /<link rel="canonical" href="[^"]*" \/>/;
const OG_URL_TAG = /<meta property="og:url" content="[^"]*" \/>/;

/**
 * The HTML for one public page: index.html with that page's canonical URL and og:url, so crawlers get the right
 * canonical without running JavaScript. Written to <page>/index.html; the hosting config rewrites /<page> to it.
 */
export function buildPageHtml(indexHtml: string, siteUrl: string, pagePath: string): string {
  if (!CANONICAL_TAG.test(indexHtml) || !OG_URL_TAG.test(indexHtml)) {
    throw new Error('maouaj-seo: index.html must contain the canonical link and og:url meta tags');
  }
  const url = escapeHtml(siteUrl + pagePath);
  return indexHtml
    .replace(CANONICAL_TAG, `<link rel="canonical" href="${url}" />`)
    .replace(OG_URL_TAG, `<meta property="og:url" content="${url}" />`);
}

/**
 * The app shell marked noindex, without canonical or og:url. Used for 404.html (hosts serve it with status 404 for
 * every unknown URL) and admin/index.html (the admin portal must never be indexed or claim the home page's canonical).
 */
/** The page component file of each public page (App.tsx lazy-loads ./pages/<Name>Page). */
const PAGE_FILE: Record<string, string> = {
  home: 'HomePage',
  products: 'ProductsPage',
  projects: 'ProjectsPage',
  vision: 'VisionPage',
  about: 'AboutPage',
  team: 'TeamPage',
  blog: 'BlogPage',
  contact: 'ContactPage',
  privacy: 'PrivacyPage',
  terms: 'TermsPage',
};

/**
 * Preload hints for one public page, so the browser does not wait for the main bundle before asking for the rest:
 * the page's own lazy chunk (+ the chunks it imports) and the API responses every page renders with (site settings,
 * the homepage sections used by the shared closing sections, and the page's own sections). The fetches use
 * credentials: 'include', hence crossorigin="use-credentials" so the preloaded responses are reused.
 */
export function buildPreloads(bundle: OutputBundle, page: string, withApi: boolean): string {
  const tags: string[] = [];
  const entry = Object.values(bundle).find(
    (c): c is OutputChunk => c.type === 'chunk' && !!c.facadeModuleId?.replace(/\\/g, '/').endsWith(`/pages/${PAGE_FILE[page]}.tsx`),
  );
  if (entry) {
    const main = Object.values(bundle).find((c): c is OutputChunk => c.type === 'chunk' && c.isEntry);
    const skip = new Set([main?.fileName, ...(main?.imports ?? [])]);
    for (const f of [entry.fileName, ...entry.imports])
      if (!skip.has(f)) tags.push(`<link rel="modulepreload" crossorigin href="/${f}" />`);
  }
  if (withApi)
    for (const api of new Set(['/api/site', '/api/pages/home', `/api/pages/${page}`]))
      tags.push(`<link rel="preload" href="${api}" as="fetch" crossorigin="use-credentials" />`);
  return tags.map((t) => `    ${t}\n`).join('');
}

export function buildNoindexHtml(indexHtml: string): string {
  return indexHtml
    .replace(/\s*<link rel="canonical"[^>]*>/, '')
    .replace(/\s*<meta property="og:url"[^>]*>/, '')
    .replace(/(<meta name="viewport"[^>]*>)/, '$1\n    <meta name="robots" content="noindex" />');
}

/**
 * Build-time SEO output:
 * - fills the {{TOKENS}} in index.html with SITE_URL and the defaults from src/lib/seo-defaults.ts, so the HTML that
 *   crawlers and link-preview bots receive (they don't run JavaScript) already has title, description, og:* and twitter:*;
 * - emits robots.txt and sitemap.xml (SITE_URL + src/lib/routes.ts) as real files next to index.html;
 * - emits <page>/index.html for every public page with its own canonical URL and og:url (see buildPageHtml);
 * - writes each page's CMS title and description into its HTML (index.html for the home page), read once per build
 *   with a read-only query (see build/page-seo.ts); without the database it uses per-page fallbacks and warns;
 *   (static version: from src/content/static-content.json instead);
 * - emits 404.html and admin/index.html (noindex shells) and checks that vercel.json / nginx.conf route exactly the public pages (see checkHostingRoutes).
 */
export function seoPlugin(siteUrl: string, clientDir: string, options: { staticContent?: boolean } = {}): Plugin {
  const tokens: Record<string, string> = {
    SITE_URL: siteUrl,
    PAGE_URL: `${siteUrl}/`,
    SITE_NAME,
    DEFAULT_TITLE,
    DEFAULT_DESCRIPTION,
    SHARE_IMAGE_URL: `${siteUrl}${SHARE_IMAGE.path}`,
    SHARE_IMAGE_WIDTH: String(SHARE_IMAGE.width),
    SHARE_IMAGE_HEIGHT: String(SHARE_IMAGE.height),
    SHARE_IMAGE_ALT: SHARE_IMAGE.alt,
  };
  let isBuild = false;
  let pageMeta: PageMetaResult | undefined;
  return {
    name: 'maouaj-seo',
    enforce: 'post',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    async buildStart() {
      checkHostingRoutes(clientDir);
      if (!isBuild) return; // dev server: <Seo> sets the titles in the browser
      // SEO_SOURCE=snapshot: for builds that can't reach the database (server Docker image); the site itself stays live.
      pageMeta =
        options.staticContent || process.env.SEO_SOURCE === 'snapshot'
          ? loadSnapshotPageMeta(path.resolve(clientDir, 'src/content/static-content.json'))
          : await loadPageMeta(process.env.DATABASE_URL);
      if (pageMeta.warning) console.warn(`\n[maouaj-seo] WARNING: ${pageMeta.warning}.`);
      const rows = PUBLIC_ROUTES.map(({ path: p, page }) => `  ${p.padEnd(16)} ${pageMeta!.pages[page].title}`);
      console.log(
        `[maouaj-seo] Page titles in the HTML (${{ cms: 'from the CMS', snapshot: 'from the static snapshot', fallback: 'fallback' }[pageMeta.source]}):\n${rows.join('\n')}`,
      );
    },
    transformIndexHtml: {
      order: 'pre',
      handler: (html) =>
        html.replace(/\{\{([A-Z_]+)\}\}/g, (match, key: string) => {
          if (!(key in tokens)) throw new Error(`index.html: unknown token ${match}`);
          return escapeHtml(tokens[key]);
        }),
    },
    generateBundle(_options, bundle) {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: buildRobots(siteUrl) });
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: buildSitemap(siteUrl) });
      const index = bundle['index.html'] as OutputAsset | undefined;
      if (!index) throw new Error('maouaj-seo: index.html missing from the bundle');
      const html = String(index.source);
      const meta = pageMeta?.pages;
      if (!meta) throw new Error('maouaj-seo: page titles were not loaded');
      // API preloads only where the API is on this origin (not in the static version, which has no API).
      const withApi = !options.staticContent && !process.env.VITE_API_URL;
      const preload = (h: string, page: string) => h.replace(/\n\s*<\/head>/, `\n${buildPreloads(bundle, page, withApi)}  </head>`);
      for (const { path: pagePath, page } of PUBLIC_ROUTES) {
        if (pagePath === '/') {
          index.source = preload(applyPageMeta(html, meta[page]), page); // index.html itself already carries the home canonical
          continue;
        }
        const pageHtml = preload(applyPageMeta(buildPageHtml(html, siteUrl, pagePath), meta[page]), page);
        this.emitFile({ type: 'asset', fileName: `${pagePath.slice(1)}/index.html`, source: pageHtml });
      }
      // 404 and admin keep the site-wide default title and description.
      const noindex = buildNoindexHtml(html);
      this.emitFile({ type: 'asset', fileName: '404.html', source: noindex });
      this.emitFile({ type: 'asset', fileName: 'admin/index.html', source: noindex });
    },
  };
}
