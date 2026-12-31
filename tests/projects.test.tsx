import { existsSync } from 'node:fs';
import { isValidElement } from 'react';
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { getFinishedGallery } from '../src/content/case-study-schema';
import { PROJECTS } from '../src/data/projects';

describe('portfolio projects', () => {
  it('has unique project ids and complete case-study content', () => {
    const ids = PROJECTS.map((project) => project.id);

    expect(new Set(ids).size).toBe(ids.length);
    expect(PROJECTS.length).toBeGreaterThan(0);

    for (const project of PROJECTS) {
      expect(project.id.trim()).not.toBe('');
      expect(project.title.trim()).not.toBe('');
      expect(project.summary.trim()).not.toBe('');
      expect(project.role.trim()).not.toBe('');
      expect(project.year.trim()).not.toBe('');
      expect(project.tools.trim()).not.toBe('');
      expect(project.objective.trim()).not.toBe('');
      expect(project.challenge.trim()).not.toBe('');
      expect(project.solution.trim()).not.toBe('');
      expect(project.outcome.trim()).not.toBe('');
      expect(project.learnings.trim()).not.toBe('');
      expect(project.gallery.length).toBeGreaterThan(0);
      expect(isValidElement(project.artwork())).toBe(true);

      for (const item of project.gallery) {
        expect(item.label.trim()).not.toBe('');
        expect(item.bg.trim()).not.toBe('');
      }
    }
  });

  it('only references media files that exist', () => {
    for (const project of PROJECTS) {
      const artwork = [project.artwork(), 'thumbnailArtwork' in project ? project.thumbnailArtwork() : null];
      const sources = artwork.flatMap((node) => [...renderToStaticMarkup(node).matchAll(/src="([^"]+)"/g)].map((match) => match[1]));
      sources.push(...getFinishedGallery(project.gallery).map((item) => item.media.src));
      for (const source of sources) expect(existsSync(`public${source}`), source).toBe(true);
    }
  });

  it('includes the Map Infographic case study with the supplied industry coverage', () => {
    const mapProject = PROJECTS.find((project) => project.id === 'map-infographic');

    expect(mapProject).toBeDefined();
    expect(mapProject).toMatchObject({
      title: 'Map Infographic',
      year: '2026',
      role: 'Product Designer',
      tools: 'Adobe Illustrator',
    });
    expect(mapProject?.objective).toContain('Food Processing, Mining, and Packaging');
    expect(mapProject?.detailSections?.[0].points).toHaveLength(3);
  });
});
