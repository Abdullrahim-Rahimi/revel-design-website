import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, load, ldOf, readRaw } from './helpers';

// The owner's round-3 answers (questionnaire returned 21 Dec 2026) and the decisions taken on them.

function htmlFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? htmlFiles(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : [],
  );
}
/** Visible text only: scripts and styles removed. */
const textOf = (path: string) => {
  const main = load(path).querySelector('main')!;
  for (const code of main.querySelectorAll('script, style')) code.remove();
  return main.text;
};

describe('project names and stories', () => {
  it('writes Lightyard as one word, keeps V.2 and the address of the page', () => {
    const root = load('/en/projects/light-yard/');
    expect(root.querySelector('h1')!.text).toContain('Lightyard V.2');
    expect(readRaw('/en/projects/light-yard/')).not.toContain('Light Yard');
    expect(load('/ar/projects/light-yard/').querySelector('h1')!.text).toContain('لايت يارد V.2');
  });
  it.each(['en', 'ar'])('gives the Villa Mada pool courtyard and living room the owner\'s text (%s)', (lang) => {
    expect(textOf(`/${lang}/projects/villa-mada/`)).toContain(lang === 'en' ? 'The daily living area mirrors the arches' : 'تردّد صالة المعيشة اليومية الأقواس');
  });
  it.each(['en', 'ar'])('lists project management and supervision among Seavana\'s services (%s)', (lang) => {
    const hrefs = load(`/${lang}/projects/seavana-chalet/`).querySelectorAll('.facts a').map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual([`/${lang}/services/#villas`, `/${lang}/services/#interiors`, `/${lang}/services/#project-management`, `/${lang}/services/#supervision`]);
  });
  it.each(['en', 'ar'])('uses the owner\'s wording for the model slider (%s)', (lang) => {
    expect(load(`/${lang}/projects/villa-horizon/`).querySelector('[data-model-slider] .hint')!.text).toBe(
      lang === 'en' ? 'Move the slider to cut the 3D building model at each floor level.' : 'حرّك المؤشر لقطع نموذج المبنى ثلاثي الأبعاد عند مستوى كل دور.',
    );
  });
});

describe.each(['en', 'ar'] as const)('services in %s', (lang) => {
  const root = load(`/${lang}/services/`);
  it('shows the owner\'s five process steps, ending with supervision and project management', () => {
    const titles = root.querySelectorAll('.process h3').map((h) => h.text);
    expect(titles).toEqual(
      lang === 'en'
        ? ['Initial meeting', 'Site', 'Concept', 'Development', 'Supervision and project management']
        : ['اللقاء الأول', 'الموقع', 'التصميم المبدئي', 'التطوير', 'الإشراف وإدارة المشروع'],
    );
  });
  it('offers project management as a service of its own, next to supervision', () => {
    const pm = root.querySelector('#project-management')!;
    expect(pm.querySelector('h2')!.text).toBe(lang === 'en' ? 'Full-scope project management' : 'إدارة المشاريع المتكاملة');
    expect(root.querySelector('#supervision')).not.toBeNull();
  });
  it('describes the supervision report as photos and videos after each visit', () => {
    expect(root.querySelector('#supervision')!.text).toMatch(lang === 'en' ? /After each visit, we send you a short report in the form of photos and videos/ : /بالصور ومقاطع الفيديو/);
  });
  it('answers the permit, drawings and GCC questions once, for every service', () => {
    const block = root.querySelector('[data-working]')!;
    expect(block.querySelectorAll('details')).toHaveLength(3);
    const text = block.text;
    expect(text).toMatch(lang === 'en' ? /partner office submits them to Kuwait Municipality/ : /ويقدّمها مكتب شريك إلى بلدية الكويت/);
    expect(text).toMatch(lang === 'en' ? /Our own team/ : /فريقنا/);
    expect(text).toMatch(lang === 'en' ? /works across the GCC/ : /دول مجلس التعاون الخليجي/);
  });
  it('no longer offers commercial interiors', () => {
    expect(textOf(`/${lang}/services/`)).not.toMatch(lang === 'en' ? /commercial interior/i : /الداخلي التجاري|الداخلية التجارية|مساحة تجارية/);
    expect(textOf(`/${lang}/`)).not.toMatch(lang === 'en' ? /commercial interior/i : /الداخلي التجاري|الداخلية التجارية/);
  });
});

describe('prices are not published (decision of 22 Dec 2026)', () => {
  it.each(htmlFiles(DIST).map((f) => [f]))('%s', (file) => {
    const html = readFileSync(file, 'utf8');
    expect(html).not.toMatch(/\bK\.?W?D\b|KWD|دينار|د\.ك/);
  });
});

describe.each(['en', 'ar'] as const)('about and lead architect in %s', (lang) => {
  it('links to the Layali Al-Kuwait interview', () => {
    const a = load(`/${lang}/about/`).querySelector('a[data-answer-link]')!;
    expect(a.getAttribute('href')).toBe('https://www.youtube.com/watch?v=VCcDRDqkwCc&t=40s');
    expect(a.getAttribute('target')).toBe('_blank');
    expect(a.getAttribute('rel')).toContain('noopener');
  });
  it('says the firm works across the GCC, not that it hopes to work abroad', () => {
    const text = textOf(`/${lang}/about/`);
    expect(text).toMatch(lang === 'en' ? /across the GCC/ : /دول مجلس التعاون الخليجي/);
    expect(text).not.toMatch(lang === 'en' ? /aim to take on projects abroad/ : /نطمح إلى تنفيذ مشاريع خارج الكويت/);
  });
  it('explains how Husain starts a new project, in the owner\'s words', () => {
    expect(textOf(`/${lang}/lead-architect/`)).toMatch(lang === 'en' ? /schematic layouts and conceptual sketches/ : /المخططات الأولية والرسومات المفاهيمية/);
  });
  it('lists Kuwait and the GCC countries as the area served', () => {
    const org = ldOf(load(`/${lang}/`)).find((o) => ([] as string[]).concat(o['@type']).includes('Organization'));
    expect(org.areaServed).toHaveLength(6);
    expect(org.areaServed[0].name).toBe(lang === 'en' ? 'Kuwait' : 'الكويت');
  });
});

describe('logo', () => {
  it('uses the paths from the owner\'s Logo.ai, not a redrawing', () => {
    const svg = load('/en/').querySelector('header .brand svg')!;
    expect(svg.getAttribute('viewBox')).toBe('0 0 2503.93 682.89');
    expect(svg.toString()).toContain('M0 0-325.185-650.37-650.37 0');
    expect(svg.toString()).toContain('fill="#006859"');
  });
});
