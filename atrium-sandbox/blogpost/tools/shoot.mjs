// usage: node shoot.mjs jobs.json outdir
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const [, , jobsFile, outDir] = process.argv;
const jobs = JSON.parse(fs.readFileSync(jobsFile, 'utf8'));
fs.mkdirSync(outDir, { recursive: true });
const browser = await puppeteer.launch({
  executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  headless: true,
  args: ['--hide-scrollbars'],
});
const HIDE = `[data-proposal-switcher]{display:none!important}
#cookie-law-info-bar,.cli-modal,.cky-consent-container,.cky-overlay,#cmplz-cookiebanner-container,.cmplz-cookiebanner,#borlabs-cookie,#BorlabsCookieBox,.borlabs-cookie,#moove_gdpr_cookie_info_bar,.cookie-notice-container,#cookie-notice,[id*="cookie" i][class*="banner" i]{display:none!important}
html,body{overflow:visible!important} #nl-badge-frame,iframe[id*="badge"]{display:none!important}`;
for (const j of jobs) {
  const page = await browser.newPage();
  const mobile = j.mobile ?? false;
  await page.setViewport({ width: j.w ?? (mobile ? 390 : 1440), height: j.h ?? (mobile ? 844 : 900), deviceScaleFactor: j.dpr ?? (mobile ? 2 : 1), isMobile: mobile, hasTouch: mobile });
  try {
    await page.goto(j.url, { waitUntil: 'networkidle2', timeout: 60000 });
  } catch (e) { console.error('load', j.out, e.message); }
  await page.addStyleTag({ content: HIDE + (j.css ?? '') }).catch(() => {});
  if (j.js) await page.evaluate(j.js).catch((e) => console.error('js', j.out, e.message));
  if (j.scrollTo) await page.evaluate((s) => document.querySelector(s)?.scrollIntoView({ block: 'start' }), j.scrollTo);
  await new Promise((r) => setTimeout(r, j.wait ?? 1500));
  const opts = { path: `${outDir}/${j.out}`, type: j.out.endsWith('.jpg') ? 'jpeg' : 'png' };
  if (opts.type === 'jpeg') opts.quality = 82;
  if (j.full) opts.fullPage = true;
  if (j.clip) opts.clip = j.clip;
  if (j.selector) {
    const el = await page.$(j.selector);
    if (el) { await el.screenshot(opts); console.log('ok', j.out); await page.close(); continue; }
    console.error('no selector', j.selector);
  }
  await page.screenshot(opts);
  console.log('ok', j.out);
  await page.close();
}
await browser.close();
