import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { setTimeout } from 'node:timers/promises';
import { chromium, devices, firefox } from 'playwright';

const url = 'http://127.0.0.1:4179';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview',
  '--host', '127.0.0.1', '--port', '4179', '--strictPort'], { stdio: 'inherit' });

async function ready() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    if (server.exitCode !== null) throw new Error('Vite preview exited');
    try {
      if ((await fetch(url)).ok) return;
    } catch {
      await setTimeout(100);
    }
  }
  throw new Error('Vite preview did not start');
}

async function assertFits(page) {
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth
    <= document.documentElement.clientWidth), true, 'Horizontal page overflow');
}

try {
  await ready();
  for (const [browserType, settings] of [
    [chromium, { ...devices['Pixel 7'], viewport: { width: 320, height: 700 } }],
    [firefox, { viewport: { width: 1280, height: 800 } }],
  ]) {
    const browser = await browserType.launch();
    try {
      const page = await browser.newPage({ ...settings, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(url);
      const projectCards = page.locator('#work article');
      await projectCards.last().waitFor();
      assert.equal(await projectCards.count(), 3);
      assert.equal(await page.locator('a[href="#"], a[href$="@example.com"]').count(), 0);
      await assertFits(page);

      await page.keyboard.press('Tab');
      const focus = await page.evaluate(() => {
        const element = document.activeElement;
        return element && element.matches(':focus-visible')
          && getComputedStyle(element).outlineStyle !== 'none';
      });
      assert.equal(focus, true, 'Keyboard focus must be visible');

      await page.getByRole('button', { name: 'Przełącz język na polski' }).click();
      assert.equal(await page.locator('html').getAttribute('lang'), 'pl');
      await assertFits(page);
      for (const [id, title, demo] of [
        ['movie-rag', 'MovieRAG', 'https://movierag.grela.dev/'],
        ['netfilmx', 'NetFilmx', 'https://netfilmx.grela.dev/'],
        ['smakosz-web-app', 'Smakosz', 'https://smakosz.grela.dev/'],
      ]) {
        await page.locator(`#work a[href="#project-${id}"]`).click();
        await page.getByRole('heading', { name: title, exact: true }).waitFor();
        await page.reload();
        await page.getByRole('heading', { name: 'Mój wkład' }).waitFor();
        const demoLink = page.locator('main header').getByRole('link', { name: /Otwórz demo/ });
        assert.equal(await demoLink.getAttribute('href'), demo);
        assert.ok(await demoLink.evaluate(element => element.getBoundingClientRect().bottom <= window.innerHeight));
        await assertFits(page);
        await page.getByRole('button', { name: /Projekty/ }).click();
      }

      await page.goto(url + '/#project-smakosz-web-app');
      await page.getByText('Praca inżynierska i demo w portfolio').waitFor();
      await page.locator('a[href="https://github.com/SzczepanGrela/SmakoszWebApp"]').waitFor();
      await page.getByRole('button', { name: 'Switch language to English' }).click();
      await page.getByText('Engineering thesis and portfolio demo').waitFor();
      await page.locator('main header').getByRole('link', { name: /Open demo/ }).waitFor();
      await assertFits(page);

      await page.goto(url + '/#project-unknown');
      await page.getByRole('heading', { name: /unknown/ }).waitFor();
      assert.deepEqual(errors, []);
      console.log(browserType.name(), 'portfolio browser checks passed');
    } finally {
      await browser.close();
    }
  }
} finally {
  server.kill();
}
