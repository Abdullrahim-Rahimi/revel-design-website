import { describe, it, expect } from 'vitest';
import { load, ldOf } from './helpers';
import { formatHours } from '../../src/lib/hours';
import { siteConfig } from '../../src/site.config';

describe.each(['en', 'ar'] as const)('review fixes (%s)', (lang) => {
  // Launch (14 Dec 2026): the intro and process are published. Round 3 (Q2.5): the process is the owner's own.
  it('publishes the services page intro and process without placeholder marks', () => {
    const root = load(`/${lang}/services/`);
    expect(root.querySelector('.page-head .lead')?.getAttribute('data-placeholder')).toBeUndefined();
    expect(root.querySelectorAll('.process li')).toHaveLength(5);
    expect(root.querySelector('.process-block')?.closest('[data-placeholder]')).toBeNull();
  });

  it('shows opening hours generated from the same config as the structured data', () => {
    expect(load(`/${lang}/contact/`).querySelector('[data-hours]')!.text.trim()).toBe(formatHours(lang, siteConfig.hours));
  });

  // Round 3 (Q4.1): the owner sent the office pin, so the link opens it and the coordinates are published.
  it('links to the owner\'s Maps pin and publishes its coordinates', () => {
    const root = load(`/${lang}/contact/`);
    expect(root.querySelector(`main a[href="${siteConfig.mapsUrl}"]`)).not.toBeNull();
    expect(root.querySelector('main [data-placeholder]')).toBeNull();
    const org = ldOf(root).find((o) => ([] as string[]).concat(o['@type']).includes('Organization'));
    expect(org?.geo).toEqual({ '@type': 'GeoCoordinates', latitude: 29.373811, longitude: 47.989785 });
  });

  it('gives the language switch an accessible name that matches its visible text', () => {
    const sw = load(`/${lang}/`).querySelector('a[data-lang-switch]')!;
    expect(sw.getAttribute('aria-label')).toBeUndefined();
  });
});

describe('Arabic project headings use Arabic punctuation', () => {
  it('joins title and location with an Arabic comma', () => {
    const root = load('/ar/projects/the-veil/');
    expect(root.querySelector('h1')!.text).toContain('، ');
    expect(root.querySelector('h1')!.text).not.toContain(', ');
    expect(root.querySelector('title')!.text).not.toContain(', ');
  });
});

describe('fixed-ratio image frames', () => {
  it('pass the page\'s scoped-style attribute through the placeholder wrapper, so crops apply', () => {
    const root = load('/en/projects/the-veil/');
    for (const sel of ['.hero', '.g-item']) {
      const el = root.querySelector(sel)!;
      expect(Object.keys(el.attributes).some((a) => a.startsWith('data-astro-cid-'))).toBe(true);
    }
    const media = load('/en/services/').querySelector('section[data-service] .media')!;
    expect(Object.keys(media.attributes).some((a) => a.startsWith('data-astro-cid-'))).toBe(true);
  });
});
