import { describe, it, expect } from 'vitest';
import { load, ldOf } from './helpers';
import { formatHours } from '../../src/lib/hours';
import { siteConfig } from '../../src/site.config';

describe.each(['en', 'ar'] as const)('review fixes (%s)', (lang) => {
  // Launch (14 Dec 2026): the intro and process are published; the owner can still edit them (round-3 Q2.5).
  it('publishes the services page intro and process without placeholder marks', () => {
    const root = load(`/${lang}/services/`);
    expect(root.querySelector('.page-head .lead')?.getAttribute('data-placeholder')).toBeUndefined();
    expect(root.querySelectorAll('.process li')).toHaveLength(5);
    expect(root.querySelector('.process-block')?.closest('[data-placeholder]')).toBeNull();
  });

  it('shows opening hours generated from the same config as the structured data', () => {
    expect(load(`/${lang}/contact/`).querySelector('[data-hours]')!.text.trim()).toBe(formatHours(lang, siteConfig.hours));
  });

  it('links to a Maps search for the building, and leaves the unconfirmed coordinates out', () => {
    const root = load(`/${lang}/contact/`);
    const link = root.querySelector('main a[href^="https://www.google.com/maps/search/"]')!;
    expect(link.getAttribute('href')).toContain('Alnahda+Real+Estate+Company+Building');
    expect(root.querySelector('main [data-placeholder]')).toBeNull();
    const org = ldOf(root).find((o) => ([] as string[]).concat(o['@type']).includes('Organization'));
    expect(org?.geo).toBeUndefined();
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
