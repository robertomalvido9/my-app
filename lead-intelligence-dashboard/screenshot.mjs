import puppeteer from 'puppeteer';
import { writeFileSync } from 'fs';

const browser = await puppeteer.launch({
  headless: true,
  args: ['--no-sandbox', '--disable-setuid-sandbox'],
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });

await page.goto('http://localhost:3000', { waitUntil: 'networkidle0', timeout: 30000 });

// Give Recharts time to render
await new Promise(r => setTimeout(r, 1500));

const buffer = await page.screenshot({ type: 'png', fullPage: false });
writeFileSync('dashboard-screenshot.png', buffer);
console.log('Screenshot saved to dashboard-screenshot.png');

await browser.close();
