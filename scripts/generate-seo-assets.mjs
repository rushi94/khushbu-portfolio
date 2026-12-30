import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';

const rawSiteUrl = process.env.VITE_SITE_URL ?? process.env.SITE_URL;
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
  ? new URL('assets/portfolio-social-card.svg', canonicalUrl).href
  : '/assets/portfolio-social-card.svg';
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
  const cssFiles = (await readdir(resolve(outputDirectory, 'assets'))).filter((file) => file.endsWith('.css'));
  const cssLinks = cssFiles.map((file) => `<link rel="stylesheet" href="/assets/${htmlEscape(file)}" />`).join('\n    ');
  const projectUrls = [];

  for (const project of PROJECTS) {
    const relativePageUrl = `/case-studies/${project.id}/`;
    const pageUrl = canonicalUrl ? new URL(relativePageUrl.slice(1), canonicalUrl).href : relativePageUrl;
    const artworkHtml = renderToStaticMarkup(createElement('div', {
      className: 'mb-10 aspect-video overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white',
      dangerouslySetInnerHTML: { __html: renderToStaticMarkup(project.artwork()) },
    }));
    const detailSectionsHtml = (project.detailSections ?? []).map((section) => `
      <section class="mb-10">
        <h2 class="mb-3 text-xl font-semibold">${htmlEscape(section.title)}</h2>
        <ul class="list-disc space-y-2 pl-6 text-[#52525B]">${section.points.map((point) => `<li>${htmlEscape(point)}</li>`).join('')}</ul>
      </section>`).join('');
    const galleryHtml = project.gallery.map((item) => item.media?.type === 'image'
      ? `<figure class="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white"><img class="aspect-video w-full object-contain" src="${htmlEscape(item.media.src)}" alt="${htmlEscape(item.media.alt)}" loading="lazy" /><figcaption class="p-3 text-sm text-[#52525B]">${htmlEscape(item.label)}</figcaption></figure>`
      : `<div class="flex aspect-video items-end rounded-xl border border-[#E5E7EB] bg-gradient-to-br ${htmlEscape(item.bg)} p-4"><p class="text-sm font-medium text-[#52525B]">${htmlEscape(item.label)}</p></div>`).join('\n');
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
    <script type="application/ld+json">${JSON.stringify(structuredData).replaceAll('<', '\\u003c')}</script>
  </head>
  <body class="min-h-screen bg-[#FAFAFA] text-[#111827] antialiased">
    <header class="border-b border-[#E5E7EB] bg-white px-4 py-4 sm:px-8"><a class="font-medium text-[#93315E]" href="/">Khushbu Patel <span class="text-[#71717A]">· Portfolio</span></a></header>
    <main class="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-16">
      <nav class="mb-6 text-sm text-[#71717A]" aria-label="Breadcrumb"><a href="/" class="hover:text-[#93315E]">Portfolio</a> <span aria-hidden="true">/</span> <span>${htmlEscape(project.title)}</span></nav>
      <article>
        <p class="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#93315E]">${htmlEscape(project.category)} · ${htmlEscape(project.year)}</p>
        <h1 class="mb-4 font-editorial text-4xl tracking-tight sm:text-6xl">${htmlEscape(project.title)}</h1>
        <p class="mb-8 max-w-4xl text-lg leading-relaxed text-[#52525B]">${htmlEscape(project.summary)}</p>
        ${artworkHtml}
        <dl class="mb-10 grid gap-5 border-y border-[#E5E7EB] py-6 sm:grid-cols-3">
          <div><dt class="text-xs uppercase tracking-wider text-[#71717A]">Role</dt><dd class="mt-1 font-medium">${htmlEscape(project.role)}</dd></div>
          <div><dt class="text-xs uppercase tracking-wider text-[#71717A]">Year</dt><dd class="mt-1 font-medium">${htmlEscape(project.year)}</dd></div>
          <div><dt class="text-xs uppercase tracking-wider text-[#71717A]">Tools</dt><dd class="mt-1 font-medium">${htmlEscape(project.tools)}</dd></div>
        </dl>
        <section class="mb-10"><h2 class="mb-3 text-xl font-semibold">Objective</h2><p class="leading-relaxed text-[#52525B]">${htmlEscape(project.objective)}</p></section>
        <div class="mb-10 grid gap-8 md:grid-cols-3">
          <section><h2 class="mb-3 text-xs font-bold uppercase tracking-wider text-[#93315E]">01 · Challenge</h2><p class="leading-relaxed text-[#52525B]">${htmlEscape(project.challenge)}</p></section>
          <section><h2 class="mb-3 text-xs font-bold uppercase tracking-wider text-[#93315E]">02 · Solution</h2><p class="leading-relaxed text-[#52525B]">${htmlEscape(project.solution)}</p></section>
          <section><h2 class="mb-3 text-xs font-bold uppercase tracking-wider text-[#93315E]">03 · Outcome</h2><p class="leading-relaxed text-[#52525B]">${htmlEscape(project.outcome)}</p></section>
        </div>
        ${detailSectionsHtml}
        <section class="mb-10 rounded-xl border border-[#E5E7EB] bg-white p-5"><h2 class="mb-2 text-xs font-bold uppercase tracking-wider text-[#93315E]">Key learnings</h2><p class="leading-relaxed text-[#52525B]">${htmlEscape(project.learnings)}</p></section>
        <section class="mb-12"><h2 class="mb-4 text-xs font-bold uppercase tracking-wider text-[#71717A]">Process &amp; screens</h2><div class="grid gap-4 sm:grid-cols-2">${galleryHtml}</div></section>
      </article>
      <a class="inline-flex rounded-full bg-[#93315E] px-5 py-3 text-sm font-medium text-white" href="/#work">Back to selected work</a>
    </main>
    <footer class="border-t border-[#E5E7EB] px-4 py-8 text-center text-sm text-[#71717A]">
      <p>Khushbu Patel · UX/UI and Graphic Designer · Toronto</p>
      <p class="mx-auto mt-2 max-w-3xl text-xs leading-relaxed">Open to design opportunities across the Greater Toronto Area, including Brampton, Mississauga, Scarborough, Markham, Vaughan, Richmond Hill, Oakville, Burlington, Pickering, Ajax, Whitby, and Oshawa, as well as nearby Southern Ontario communities such as Hamilton, Guelph, Kitchener-Waterloo, Barrie, and Peterborough within approximately 150 km. Remote and hybrid collaborations considered.</p>
    </footer>
  </body>
</html>`;

    const projectDirectory = resolve(outputDirectory, 'case-studies', project.id);
    await mkdir(projectDirectory, { recursive: true });
    await writeFile(resolve(projectDirectory, 'index.html'), page);
    projectUrls.push(pageUrl);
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
