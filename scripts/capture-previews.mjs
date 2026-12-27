import { access, mkdir, rename, rm, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { PROJECTS } from '../src/data/portfolioData.js';

const output = new URL('../public/previews/', import.meta.url);
const viewport = { width: 1280, height: 800 };
const pages = {
  'movie-rag': { ready: '#examples-heading', images: 'main img' },
  netfilmx: { ready: '#film-catalogue-title', images: '.nfx-cinema-hero img, .nfx-film-grid img' },
  'smakosz-web-app': { ready: '.hero-section h1', background: '.hero-section' },
};

await mkdir(output, { recursive: true });
const browser = await chromium.launch();
try {
  for (const project of PROJECTS.filter(project => project.previewAlt)) {
    const config = pages[project.id];
    if (!config) throw new Error(`Missing screenshot configuration for ${project.id}`);

    const target = new URL(project.links.live);
    if (target.protocol !== 'https:' || !target.hostname.endsWith('.grela.dev') || target.username || target.password) {
      throw new Error(`Unexpected preview origin for ${project.id}`);
    }

    const file = new URL(`${project.id}.jpg`, output);
    const temp = new URL(`.${project.id}-${process.pid}.tmp`, output);
    const context = await browser.newContext({ viewport, reducedMotion: 'reduce', serviceWorkers: 'block' });
    try {
      await context.route('**/*', route => ['GET', 'HEAD', 'OPTIONS'].includes(route.request().method())
        ? route.continue()
        : route.abort());
      const page = await context.newPage();
      page.setDefaultTimeout(15000);
      const response = await page.goto(target.href, { waitUntil: 'domcontentloaded', timeout: 30000 });
      if (!response?.ok() || new URL(page.url()).origin !== target.origin) {
        throw new Error(`Unexpected response (${response?.status() ?? 'none'})`);
      }

      await page.locator(config.ready).waitFor();
      if (config.images) {
        await page.waitForFunction(selector => {
          const visibleImages = Array.from(document.querySelectorAll(selector)).filter(image => {
            const { top, bottom } = image.parentElement.getBoundingClientRect();
            return top < innerHeight && bottom > 0;
          });
          return visibleImages.length > 0 && visibleImages.every(image => image.complete && image.naturalWidth > 0);
        }, config.images);
      }
      if (config.background) {
        await page.waitForFunction(async selector => {
          const element = document.querySelector(selector);
          if (!element) return false;
          const placeholder = element.querySelector('canvas');
          if (placeholder && getComputedStyle(placeholder).opacity !== '0') return false;
          const source = element.style.backgroundImage.match(/url\("([^"]+)"\)/)?.[1];
          if (!source || !getComputedStyle(element).backgroundImage.includes(source)) return false;
          const image = new Image();
          image.src = source;
          try { await image.decode(); return image.naturalWidth >= 640; } catch { return false; }
        }, config.background);
      }

      await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const screenshot = await page.screenshot({
        type: 'jpeg', quality: 84, animations: 'disabled', timeout: 15000,
        style: config.background ? `${config.background} canvas { visibility: hidden; }` : undefined,
      });
      await writeFile(temp, screenshot);
      await rename(temp, file);
      console.log(`Captured ${project.id} (${screenshot.length} bytes)`);
    } catch (error) {
      const hasPrevious = await access(file).then(() => true, () => false);
      console.warn(`${project.id}: ${error.message}`);
      if (hasPrevious) console.warn('Kept the previous preview.');
      else process.exitCode = 1;
    } finally {
      await rm(temp, { force: true });
      await context.close();
    }
  }
} finally {
  await browser.close();
}
