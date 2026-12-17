import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { DIST } from './helpers';

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );
}

/** Every place on a page where the brand name appears without the rest of it. */
function bareNames(html: string, pattern: RegExp): string[] {
  return [...html.matchAll(pattern)].map((m) => html.slice(Math.max(0, m.index! - 40), m.index! + 40));
}

// Owner's rule (17-18 Dec 2026): the name is never shortened, in English or Arabic.
describe('brand name is always written in full', () => {
  const files = htmlFiles(DIST);

  it('finds the built pages', () => {
    expect(files.length).toBeGreaterThan(20);
  });

  it.each(files.map((f) => [relative(DIST, f), f]))('%s', (_name, file) => {
    const html = readFileSync(file, 'utf8');
    expect(bareNames(html, /Revēl(?!\s+Architecture)/g)).toEqual([]);
    expect(bareNames(html, /رڤيل(?!\s+للتصميم المعماري)/g)).toEqual([]);
  });
});
