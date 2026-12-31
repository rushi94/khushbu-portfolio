import { mkdir, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const escapeXml = (value) =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

const projects = {
  'digital-kiosk': ['Touch-Target Wireframe System', 'High-Contrast Accessibility States'],
  'grill-house': ['Menu Typography & Grid', 'Takeout Packaging Suite'],
  'interlink-physiotherapy': ['Logo Construction & Clear Space', 'Stationery & Patient Welcome Kit'],
  'website-migration-redesign': ['Before/After Sitemap Architecture', 'Responsive Component Library'],
  'trade-show-inventory-app': ['One-Handed Mobile Flow', 'Status Badge Token System'],
  'marketing-inventory-app': ['Inventory Dashboard', 'Approval Workflow'],
};

for (const [id, labels] of Object.entries(projects)) {
  for (let index = 0; index < labels.length; index++) {
    const slot = String(index + 1).padStart(2, '0');
    const label = escapeXml(labels[index]);
    const title = escapeXml(id.replaceAll('-', ' '));
    const safeLabel = escapeXml(labels[index]);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
        <rect width="1200" height="750" fill="#F7F5F2"/>
        <rect x="60" y="60" width="1080" height="630" rx="24" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="4"/>
        <rect x="60" y="60" width="1080" height="90" rx="24" fill="#93315E" fill-opacity="0.10"/>
        <circle cx="105" cy="105" r="12" fill="#93315E"/>
        <text x="145" y="115" font-family="Arial" font-size="30" font-weight="700" fill="#111827">${title}</text>
        <rect x="160" y="220" width="880" height="260" rx="18" fill="#F4F4F5" stroke="#D4D4D8" stroke-width="3" stroke-dasharray="14 10"/>
        <text x="600" y="335" text-anchor="middle" font-family="Arial" font-size="38" font-weight="600" fill="#52525B">${safeLabel}</text>
        <text x="600" y="390" text-anchor="middle" font-family="Arial" font-size="22" fill="#93315E">Replace with ${slot}.png or ${slot}.jpg</text>
      </svg>`;

    const directory = `public/case-studies/${id}/images`;
    const file = `${directory}/${slot}.png`;
    const preview = await sharp(Buffer.from(svg)).png().toBuffer();
    await mkdir(directory, { recursive: true });
    try {
      // "wx" refuses to replace an existing file, so real artwork is never overwritten.
      await writeFile(file, preview, { flag: 'wx' });
    } catch (error) {
      if (error.code !== 'EEXIST') throw error;
      console.log(`Skipped ${file}: it already exists.`);
    }
  }
}
