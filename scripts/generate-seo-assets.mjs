import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { createServer } from 'vite';

// The live address, so every build gets a sitemap and canonical links. Set VITE_SITE_URL to override it.
const rawSiteUrl = process.env.VITE_SITE_URL || process.env.SITE_URL || 'https://lifeofkhushbudesigns.com/';
let siteUrl;
if (rawSiteUrl) {
  try {
    siteUrl = new URL(rawSiteUrl);
    if (!['http:', 'https:'].includes(siteUrl.protocol)) throw new Error('Expected an HTTP(S) URL.');
  } catch (error) {
    console.error(`SEO: Invalid VITE_SITE_URL: ${error.message}`);
    process.exit(1);
  }
}

if (siteUrl) {
  siteUrl.hash = '';
  siteUrl.search = '';
  siteUrl.pathname = `${siteUrl.pathname.replace(/\/+$/, '')}/`;
}
const canonicalUrl = siteUrl?.href;
const xmlEscape = (value) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const htmlEscape = (value) => xmlEscape(value).replaceAll('"', '&quot;').replaceAll("'", '&#39;');
const outputDirectory = resolve('dist');
const htmlPath = resolve(outputDirectory, 'index.html');
let html = await readFile(htmlPath, 'utf8');

const socialImageUrl = canonicalUrl
  ? new URL('assets/portfolio-social-card.png', canonicalUrl).href
  : '/assets/portfolio-social-card.png';
if (canonicalUrl) {
  html = html
    .replace(/\s*<link rel="canonical" href="[^"]*"\s*\/?\s*>/gi, '')
    .replace(/\s*<meta property="og:url" content="[^"]*"\s*\/?\s*>/gi, '')
    .replace(/\s*<meta property="og:image" content="[^"]*"\s*\/?\s*>/gi, '')
    .replace(/\s*<meta name="twitter:card" content="[^"]*"\s*\/?\s*>/gi, '')
    .replace(/\s*<meta name="twitter:image" content="[^"]*"\s*\/?\s*>/gi, '');
  html = html.replace(
    '</head>',
    `    <link rel="canonical" href="${htmlEscape(canonicalUrl)}" />\n    <meta property="og:url" content="${htmlEscape(canonicalUrl)}" />\n    <meta property="og:image" content="${htmlEscape(socialImageUrl)}" />\n    <meta name="twitter:card" content="summary_large_image" />\n    <meta name="twitter:image" content="${htmlEscape(socialImageUrl)}" />\n  </head>`,
  );
  await writeFile(htmlPath, html);
} else {
  console.warn('SEO: Static case-study pages generated; set VITE_SITE_URL to add absolute canonical URLs and a production sitemap.');
}

const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
try {
  const { PROJECTS } = await vite.ssrLoadModule('/src/data/projects.tsx');
  const { default: CaseStudyPage } = await vite.ssrLoadModule('/src/pages/CaseStudyPage.tsx');
  const { default: PortfolioPage } = await vite.ssrLoadModule('/src/pages/PortfolioPage.tsx');
  const { StaticAppRouter } = await vite.ssrLoadModule('/src/routing/AppRouter.tsx');
  const assetFiles = await readdir(resolve(outputDirectory, 'assets'));
  const cssFiles = assetFiles.filter((file) => file.endsWith('.css'));
  const appScript = assetFiles.find((file) => /^index-.*\.js$/.test(file));
  if (!appScript) throw new Error('Could not find the built React entry script for case-study pages.');
  const cssLinks = cssFiles.map((file) => `<link rel="stylesheet" href="/assets/${htmlEscape(file)}" />`).join('\n    ');
  const projectUrls = [];

  // Put the homepage content in the HTML for crawlers and AI tools that do not run JavaScript.
  // The host also serves this file for unknown URLs, so main.tsx replaces the markup instead of hydrating it.
  const homeContent = renderToString(createElement(
    StaticAppRouter,
    { initialLocation: '/' },
    createElement(PortfolioPage),
  )).replace('<div inert="">', '<div>');
  const emptyRoot = '<div id="root"></div>';
  if (!html.includes(emptyRoot)) throw new Error('Could not find the empty root element in the built homepage.');
  // Without JavaScript the logo intro would never open, the headline would never type and scrolled sections would stay transparent.
  const noScriptStyles = '<noscript><style>.logo-intro{display:none}.scroll-reveal{opacity:1;transform:none}h1 .invisible{visibility:visible}</style></noscript>';
  html = html
    .replace('</head>', () => `  ${noScriptStyles}\n  </head>`)
    .replace(emptyRoot, () => `<div id="root" data-prerendered="home">${homeContent}</div>`);
  await writeFile(htmlPath, html);

  for (const project of PROJECTS) {
    const relativePageUrl = `/case-studies/${project.id}/`;
    const pageUrl = canonicalUrl ? new URL(relativePageUrl.slice(1), canonicalUrl).href : relativePageUrl;
    const pageContent = renderToString(createElement(
      StaticAppRouter,
      { initialLocation: relativePageUrl },
      createElement(CaseStudyPage, { project }),
    ));
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.title,
      description: project.summary,
      creator: { '@type': 'Person', name: 'Khushbu Patel', jobTitle: 'UX/UI and Graphic Designer' },
      dateCreated: project.year,
      genre: project.category,
      keywords: [project.role, project.tools, 'UX/UI design', 'graphic design', 'Toronto'].join(', '),
      url: pageUrl,
    };
    const title = `${project.title} | UX/UI & Graphic Design Case Study | Khushbu Patel`;
    const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta name="author" content="Khushbu Patel" />
    <meta name="description" content="${htmlEscape(`${project.title}: ${project.summary} Case study by Toronto-based UX/UI and graphic designer Khushbu Patel.`)}" />
    <meta property="og:type" content="article" />
    <meta property="og:locale" content="en_CA" />
    <meta property="og:site_name" content="Khushbu Patel Design Portfolio" />
    <meta property="og:title" content="${htmlEscape(`${project.title} | Khushbu Patel`)}" />
    <meta property="og:description" content="${htmlEscape(project.summary)}" />
    ${canonicalUrl ? `<meta property="og:url" content="${htmlEscape(pageUrl)}" />` : ''}
    <meta property="og:image" content="${htmlEscape(socialImageUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${htmlEscape(`${project.title} | Khushbu Patel`)}" />
    <meta name="twitter:description" content="${htmlEscape(project.summary)}" />
    <meta name="twitter:image" content="${htmlEscape(socialImageUrl)}" />
    ${canonicalUrl ? `<link rel="canonical" href="${htmlEscape(pageUrl)}" />` : ''}
    <link rel="icon" type="image/png" href="/assets/favicon.png" />
    ${cssLinks}
    <title>${htmlEscape(title)}</title>
    <script type="application/ld+json" data-route-structured-data="true">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>
  </head>
  <body>
    <div id="root" data-prerendered="case-study">${pageContent}</div>
    <script type="module" src="/assets/${htmlEscape(appScript)}"></script>
  </body>
</html>`;

    const projectDirectory = resolve(outputDirectory, 'case-studies', project.id);
    await mkdir(projectDirectory, { recursive: true });
    await writeFile(resolve(projectDirectory, 'index.html'), page);
    // Projects hidden on the landing page keep their page but are not submitted to search engines.
    if (!project.hiddenOnHome) projectUrls.push(pageUrl);
  }

  if (canonicalUrl) {
    const sitemapUrls = [canonicalUrl, ...projectUrls]
      .map((url) => `  <url><loc>${xmlEscape(url)}</loc><changefreq>monthly</changefreq></url>`)
      .join('\n');
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
    await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap);
    await writeFile(resolve(outputDirectory, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap.xml', canonicalUrl).href}\n`);
    console.log(`SEO: Generated ${PROJECTS.length} case-study pages and sitemap for ${canonicalUrl}`);
  } else {
    await writeFile(resolve(outputDirectory, 'robots.txt'), 'User-agent: *\nAllow: /\n');
    console.log(`SEO: Generated ${PROJECTS.length} static case-study pages.`);
  }
} finally {
  await vite.close();
}
