import puppeteer from 'puppeteer-core';
import path from 'path';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outputPath = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d\\preview.png';

async function main() {
  console.log('Launching browser...');
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });

  console.log('Navigating to http://localhost:5173/ ...');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  // Espera 1 segundo para animações e renderização
  await new Promise(r => setTimeout(r, 1000));

  console.log('Taking screenshot...');
  await page.screenshot({ path: outputPath, fullPage: false });

  console.log('Screenshot saved to:', outputPath);
  await browser.close();
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
