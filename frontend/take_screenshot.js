import puppeteer from 'puppeteer-core';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outMid = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d\\snapshot_desfile_meio.png';
const outEnd = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d\\snapshot_desfile_fim.png';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 960 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await new Promise((r) => setTimeout(r, 400));

  // Preenche o deck completo
  const autoFillBtn = await page.$('.btn-autofill-deck');
  if (autoFillBtn) {
    await autoFillBtn.click();
    await new Promise((r) => setTimeout(r, 250));
  }

  await page.evaluate(() => {
    const t = document.querySelector('.game-toast, [class*="toast"]');
    if (t) t.style.display = 'none';
  });

  // Abre o modal de Apuração (Tela Setup)
  const openBtn = await page.$('.btn-open-apuracao, .btn-nav-apuracao');
  if (openBtn) {
    await openBtn.click();
    await new Promise((r) => setTimeout(r, 300));
  }

  // Inicia o Desfile na Sapucaí!
  const startBtn = await page.$('.btn-start-tv-broadcast');
  if (startBtn) {
    await startBtn.click();
    await new Promise((r) => setTimeout(r, 200));
  }

  // Coloca em 2.5x para chegar rápido ao meio do desfile (~48%)
  const speedBtns = await page.$$('.desfile-speed-btn');
  if (speedBtns.length >= 2) {
    await speedBtns[1].click();
  }

  await page.waitForFunction(
    () => {
      const pctEl = document.querySelector('.desfile-progress-pct');
      if (!pctEl) return false;
      const val = parseInt(pctEl.textContent, 10);
      return val >= 46;
    },
    { timeout: 8000, polling: 50 }
  );

  // Snapshot 1: Meio do Desfile na Sapucaí (Carros Alegóricos + Alas + Comentários)
  await page.screenshot({ path: outMid, fullPage: false });
  console.log('Snapshot Meio do Desfile salvo em:', outMid);

  // Finaliza o desfile para mostrar a impressão final e o botão de Seguir para a Apuração
  const skipBtn = await page.$('.desfile-skip-btn');
  if (skipBtn) {
    await skipBtn.click();
    await new Promise((r) => setTimeout(r, 350));
  }

  await page.screenshot({ path: outEnd, fullPage: false });
  console.log('Snapshot Fim do Desfile salvo em:', outEnd);

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
