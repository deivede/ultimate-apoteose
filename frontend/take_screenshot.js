import puppeteer from 'puppeteer-core';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const outSetup = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d\\snapshot_apuracao_setup.png';
const outTv = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d\\snapshot_apuracao_tv.png';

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

  // Preenche o deck
  const autoFillBtn = await page.$('.btn-autofill-deck');
  if (autoFillBtn) {
    await autoFillBtn.click();
    await new Promise((r) => setTimeout(r, 250));
  }

  await page.evaluate(() => {
    const t = document.querySelector('.game-toast, [class*="toast"]');
    if (t) t.style.display = 'none';
  });

  // 1. Abre o modal de Apuração -> Cai primeiro na tela Pré-Apuração (Seletor de notas 10)
  const openBtn = await page.$('.btn-open-apuracao, .btn-nav-apuracao');
  if (openBtn) {
    await openBtn.click();
    await new Promise((r) => setTimeout(r, 400));
  }

  await page.screenshot({ path: outSetup, fullPage: false });
  console.log('Snapshot Pré-Apuração salvo em:', outSetup);

  // 2. Clica em "Iniciar Apuração Nota a Nota"
  const startBtn = await page.$('.btn-start-tv-broadcast');
  if (startBtn) {
    await startBtn.click();
    await new Promise((r) => setTimeout(r, 100));
  }

  // Acelera para "Quase Automático" até chegar no fim do 3º Quesito (BATERIA = 144 notas)
  const speedBtns = await page.$$('.tv-speed-btn');
  if (speedBtns.length >= 4) {
    await speedBtns[3].click(); // Turbo
    await page.waitForFunction(
      () => {
        const tabs = document.querySelectorAll('.tv-tab-btn');
        if (tabs.length < 2) return false;
        const m = tabs[1].textContent.match(/\((\d+)\//);
        return m && Number(m[1]) >= 143;
      },
      { timeout: 8000, polling: 30 }
    );
    const playPauseBtn = await page.$('.tv-play-btn');
    if (playPauseBtn) await playPauseBtn.click(); // Pausa
  }

  // Seleciona o 3º quesito (BATERIA)
  const qPills = await page.$$('.tv-quesito-pill');
  if (qPills.length >= 3) {
    await qPills[2].click();
    await new Promise((r) => setTimeout(r, 200));
  }

  await page.screenshot({ path: outTv, fullPage: false });
  console.log('Snapshot TV Apuração salvo em:', outTv);

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
