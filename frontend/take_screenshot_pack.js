import puppeteer from 'puppeteer-core';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outputPack = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d\\preview_eafc_pack.png';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 950 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  // Clica no modo EA FC
  const eaModeBtn = await page.$('.ea-mode-btn');
  if (eaModeBtn) {
    await eaModeBtn.click();
    await new Promise(r => setTimeout(r, 500));
  }

  // Clica na aba "Abrir Pacotes"
  const tabs = await page.$$('.ea-tab-btn');
  if (tabs.length > 2) {
    await tabs[2].click();
    await new Promise(r => setTimeout(r, 500));
  }

  // Clica em "Abrir Pacote Ouro Especial"
  const openPackBtn = await page.$('.ea-btn-open-pack');
  if (openPackBtn) {
    await openPackBtn.click();
    // Espera a animação de walkout terminar (2.5s)
    await new Promise(r => setTimeout(r, 2600));
  }

  await page.screenshot({ path: outputPack, fullPage: false });
  console.log('Saved pack reveal preview:', outputPack);

  await browser.close();
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
