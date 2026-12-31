import type { Project } from '../types/project';

const LAND = [
  'M35 69l24-20 39-7 21 12 28-3 17 18 28 3 18 15-14 18-25 2-11 17-24 8-7 21-17 4-10-16-22-3-10-18-20-7-10-21-18-5-5-18 18-10z',
  'M216 58l18-13 27 5 12 13 24 4 12 20-10 15-20 4-8 17-19-2-11-16-17-5-11-18 3-24z',
  'M329 65l25-12 31 4 20-9 38 10 19 17 28 4 13 17-17 12-24-4-13 14-20-3-14 19-18-6-13-18-22-4-7-15-23-2-10-14-18-1-12-9z',
  'M274 128l17-7 19 9 9 19-11 25-17 12-13-13-12-28 8-17z',
  'M130 160l21-8 24 5 14 13-13 10-25-2-21-8v-10z',
];

/** Presents each project's work the way a product shot would: one object, plenty of room. */
export default function ProjectVisual({ project, eager = false }: { project: Project; eager?: boolean }) {
  const loading = eager ? 'eager' : 'lazy';

  switch (project.id) {
    case 'digital-kiosk':
      return <img className="visual-photo visual-kiosk" src="/case-studies/digital-kiosk/images/digital-kiosk-primary.webp" alt="Touchscreen kiosk showing a drum motor product page" width={2000} height={1267} loading={loading} />;
    case 'interlink-physiotherapy':
      return <img className="visual-photo visual-storefront" src="/case-studies/interlink-physiotherapy/images/interlink-storefront.webp" alt="Interlink Physiotherapy sign above a clinic storefront" width={1800} height={1200} loading={loading} />;
    case 'trade-show-inventory-app':
      return (
        <div className="visual-display">
          <img src="/case-studies/trade-show-inventory-app/images/trade-show-inventory-main.webp" alt="Trade show inventory table with status labels for each item" width={2000} height={1125} loading={loading} />
        </div>
      );
    case 'marketing-inventory-app':
      return (
        <div className="visual-phone">
          <img src="/case-studies/marketing-inventory-app/images/marketing-inventory-items.webp" alt="Marketing inventory list on a phone, showing pens and their quantities" width={804} height={1748} loading={loading} />
        </div>
      );
    case 'website-migration-redesign':
      return (
        <div className="visual-pages" role="img" aria-label="Illustration of forty small pages becoming one clear page">
          <div className="visual-pages-grid">{Array.from({ length: 40 }, (_, index) => <i key={index} />)}</div>
          <div className="visual-page"><b /><span /><span /><div><i /><i /><i /></div></div>
        </div>
      );
    case 'map-infographic':
      return (
        <div className="visual-map">
          <svg viewBox="20 35 480 160" role="img" aria-label="Illustrative map, not client location data">
            {LAND.map((path) => <path key={path} d={path} />)}
          </svg>
          <ul>
            <li style={{ color: '#93315e' }}><span>Food Processing</span></li>
            <li style={{ color: '#147d73' }}><span>Mining</span></li>
            <li style={{ color: '#d18435' }}><span>Packaging</span></li>
          </ul>
          <small>Illustrative preview, not client location data</small>
        </div>
      );
    default:
      return <div className="visual-fallback">{project.artwork()}</div>;
  }
}
