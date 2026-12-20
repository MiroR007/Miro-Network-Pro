const { chromium } = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.route('**/*', route => {
      const url = route.request().url();
      return /^(file:|data:|blob:)/.test(url) ? route.continue() : route.abort();
    });
    await page.goto(pathToFileURL(path.resolve('Miro-Preview.html')).href);
    await page.waitForFunction(() => window.demo === true && typeof window.miroSetLanguage === 'function' && typeof showTab === 'function');
    await page.evaluate(() => window.miroSetLanguage('en'));
    await page.waitForTimeout(500);
    const screens = [['dashboard','Dashboard'],['devices','Device management'],['filtering','Website policies'],['logs','Event log'],['guest','Guest network'],['speed','Internet speed test']];
    for (const [tab, title] of screens) {
      await page.evaluate(tab => showTab(tab), tab);
      await page.waitForTimeout(700);
      if (await page.locator('html').getAttribute('dir') !== 'ltr') throw Error('English direction not applied');
      if (errors.length) throw Error(errors.join('; '));
      await page.screenshot({path: 'docs/preview-' + tab + '.png', animations: 'disabled', fullPage: false});
    }
    const gallery = screens.map(([tab,title]) => '### '+title+'\n\n!['+title+'](docs/preview-'+tab+'.png)').join('\n\n');
    const readme = fs.readFileSync('README.md', 'utf8');
    fs.writeFileSync('README.md', readme.replace(/<!-- PREVIEW_GALLERY_START -->[\s\S]*?<!-- PREVIEW_GALLERY_END -->/, '<!-- PREVIEW_GALLERY_START -->\n'+gallery+'\n<!-- PREVIEW_GALLERY_END -->'));
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode = 1; });
