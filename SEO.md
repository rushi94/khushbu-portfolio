# Search visibility checklist

Technical SEO is in place, but rankings depend on the deployed site, useful portfolio content, and trust signals outside the code. No implementation can guarantee a first-page position for broad searches.

## Configure at deployment

Builds use `https://lifeofkhushbudesigns.com/` as the canonical public origin. If the domain changes, set `VITE_SITE_URL` to the new HTTPS origin, including a trailing slash, or update the default in `scripts/generate-seo-assets.mjs`. The build writes the homepage content into `dist/index.html` so crawlers and AI tools can read it without running JavaScript. It also generates a static HTML page for every project under `dist/case-studies/`, then writes canonical links and absolute social preview URLs to those pages, plus `dist/sitemap.xml` and the sitemap line in `dist/robots.txt`. Projects marked `hiddenOnHome` are left out of the sitemap. Do not use a test or example domain in production.

## Submit and monitor

1. Verify the production domain in Google Search Console and Bing Webmaster Tools.
2. Submit `https://lifeofkhushbudesigns.com/sitemap.xml` in both services.
3. Use URL Inspection to request indexing of the homepage after deployment and check for crawl/rendering issues.
4. Check indexing and search query reports over time; use impressions and click-through rate to refine the page title and description.
5. Share the live portfolio link from the existing LinkedIn profile and other professional profiles. Keep the name, role, location, and link consistent.

## Content strategy

- Keep the portfolio publicly accessible, fast, mobile-friendly, and crawlable. Avoid accidentally password-protecting it or blocking it in hosting settings.
- Keep location signals concise and accurate in relevant page metadata. The portfolio identifies Toronto and the GTA; avoid long city-name lists, hidden keyword blocks, and near-identical city landing pages, which can look like doorway pages and provide little value.
- Add real project images with descriptive alt text and keep case-study descriptions specific about the problem, design decisions, tools, and outcomes.
- Keep case-study content substantive and accurate. Each project now has a stable, shareable URL with its own title, description, canonical URL, and structured data, and project cards link directly to those pages. Check after deployment that the host serves nested `index.html` files at `/case-studies/<project-id>/` rather than rewriting all requests to the homepage.
- Never add invented client locations, testimonials, metrics, credentials, or keyword-stuffed hidden text.
