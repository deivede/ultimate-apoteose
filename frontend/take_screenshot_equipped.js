import puppeteer from 'puppeteer-core';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outputPath = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d\\preview_equipped.png';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  // Clica na primeira carta (Rosa de Albuquerque) para selecionar e ver os atributos completos
  const firstCard = await page.$('.deck-card-item');
  if (firstCard) {
    await firstCard.click();
    await new Promise(r => setTimeout(r, 400));
  }

  // Clica no botão "Escalar no Desfile" no painel direito
  const equipBtn = await page.$('.btn-action.equip');
  if (equipBtn) {
    await equipBtn.click();
    await new Promise(r => setTimeout(r, 400));
  }

  // Clica na carta do Tinguinha da Viola (Intérprete) e equipa também
  const cards = await page.$$('.deck-card-item');
  if (cards.length > 3) {
    await cards[3].click(); // Tinguinha
    await new Promise(r => setTimeout(r, 400));
    const btn2 = await page.$('.btn-action.equip');
    if (btn2) {
      await btn2.click();
      await new Promise(r => setTimeout(r, 400));
    }
  }

  // Clica no Mestre Lourival (Bateria) para inspecionar seus atributos
  const mestreCard = await page.evaluateHandle(() => {
    const items = Array.from(document.querySelectorAll('.deck-card-item'));
    return items.find(el => el.textContent.includes('Lourival'));
  });
  if (mestreCard && mestreCard.asElement()) {
    await mestreCard.asElement().click();
    await new Promise(r => setTimeout(r, 600));
  }

  await page.screenshot({ path: outputPath, fullPage: false });
  console.log('Equipped screenshot saved to:', outputPath);
  await browser.close();
}

main().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
