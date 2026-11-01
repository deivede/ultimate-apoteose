import puppeteer from 'puppeteer-core';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outputSquad = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d\\preview_eafc_squad.png';
const outputGallery = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d\\preview_eafc_gallery.png';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 950 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  // Clica no botão "Modo EA FC" no topo
  const eaModeBtn = await page.$('.ea-mode-btn');
  if (eaModeBtn) {
    await eaModeBtn.click();
    await new Promise(r => setTimeout(r, 600));
  }

  // Screenshot 1: Formação Tática (Pitch View)
  await page.screenshot({ path: outputSquad, fullPage: false });
  console.log('Saved squad preview:', outputSquad);

  // Clica na aba "Galeria de Cartas"
  const tabs = await page.$$('.ea-tab-btn');
  if (tabs.length > 1) {
    await tabs[1].click(); // Galeria de Cartas
    await new Promise(r => setTimeout(r, 600));
  }

  // Screenshot 2: Galeria de Cartas com os estilos EA FC
  await page.screenshot({ path: outputGallery, fullPage: false });
  console.log('Saved gallery preview:', outputGallery);

  await browser.close();
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
