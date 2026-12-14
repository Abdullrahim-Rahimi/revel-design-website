import { describe, it, expect, vi, afterEach } from 'vitest';

// site.config reads the environment when it is imported, so each case imports a fresh copy.
async function envFor(vars: Record<string, string | undefined>) {
  vi.resetModules();
  for (const [k, v] of Object.entries(vars)) vi.stubEnv(k, v as string);
  return (await import('../../src/site.config')).siteConfig.deployEnv;
}

afterEach(() => vi.unstubAllEnvs());

describe('deploy environment', () => {
  it('builds Vercel production deployments (rvl.design) as production', async () => {
    expect(await envFor({ DEPLOY_ENV: '', VERCEL_ENV: 'production' })).toBe('production');
  });
  it('keeps Vercel preview deployments and local builds in preview', async () => {
    expect(await envFor({ DEPLOY_ENV: '', VERCEL_ENV: 'preview' })).toBe('preview');
    expect(await envFor({ DEPLOY_ENV: '', VERCEL_ENV: '' })).toBe('preview');
  });
  it('lets DEPLOY_ENV override Vercel', async () => {
    expect(await envFor({ DEPLOY_ENV: 'production', VERCEL_ENV: 'preview' })).toBe('production');
    expect(await envFor({ DEPLOY_ENV: 'preview', VERCEL_ENV: 'production' })).toBe('preview');
  });
});
