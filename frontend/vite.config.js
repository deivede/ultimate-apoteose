import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dns from 'node:dns';
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

// Força resolução IPv4 primeiro no Windows para evitar falha localhost -> ::1 (IPv6)
dns.setDefaultResultOrder('ipv4first');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const catalogoPath = path.resolve(__dirname, 'src/data/catalogoFallback.json');

const SLOTS_META = [
  { tipo: 'escola', tipoLabel: 'Escola', icone: '🏛️', ordem: 1, isProfissional: false, descricao: 'A agremiação que desfilará na Marquês de Sapucaí' },
  { tipo: 'carnavalesco', tipoLabel: 'Carnavalesco', icone: '🎨', ordem: 2, isProfissional: true, descricao: 'Responsável pela concepção artística, alegorias e fantasias' },
  { tipo: 'enredo', tipoLabel: 'Enredo', icone: '📜', ordem: 3, isProfissional: false, descricao: 'Tema e narrativa desenvolvidos no desfile' },
  { tipo: 'samba', tipoLabel: 'Samba-Enredo', icone: '🎵', ordem: 4, isProfissional: false, descricao: 'A trilha sonora cantada pela agremiação' },
  { tipo: 'interprete', tipoLabel: 'Intérprete', icone: '🎤', ordem: 5, isProfissional: true, descricao: 'A voz oficial que conduz a comunidade na avenida' },
  { tipo: 'coreografo', tipoLabel: 'Coreógrafo', icone: '🎭', ordem: 6, isProfissional: true, descricao: 'Responsável pela comissão de frente' },
  { tipo: 'mestre_bateria', tipoLabel: 'Mestre de Bateria', icone: '🥁', ordem: 7, isProfissional: true, descricao: 'Comanda o ritmo e as bossas da bateria' },
  { tipo: 'diretor_carnaval', tipoLabel: 'Diretor de Carnaval', icone: '📋', ordem: 8, isProfissional: true, descricao: 'Coordena a logística, harmonia e cronograma do desfile' },
  { tipo: 'casal_mspb', tipoLabel: 'Mestre-Sala e Porta-Bandeira', icone: '💃🕺', ordem: 9, isProfissional: true, descricao: 'Defensores do pavilhão oficial da escola' }
];

let flaskSpawnAttempted = false;

function tryAutoStartFlask() {
  if (flaskSpawnAttempted) return;
  flaskSpawnAttempted = true;
  try {
    const rootDir = path.resolve(__dirname, '..');
    const pythonExe = path.resolve(rootDir, 'venv/Scripts/python.exe');
    const appPy = path.resolve(rootDir, 'backend/app.py');
    if (fs.existsSync(pythonExe) && fs.existsSync(appPy)) {
      const child = spawn(pythonExe, [appPy], {
        cwd: rootDir,
        detached: true,
        stdio: 'ignore'
      });
      child.unref();
    }
  } catch {
    // fallback silencioso caso não consiga iniciar o processo
  }
}

function loadCatalogoFallback() {
  try {
    return JSON.parse(fs.readFileSync(catalogoPath, 'utf-8'));
  } catch {
    return {};
  }
}

function gerarSorteioFallback() {
  const catalogo = loadCatalogoFallback();
  const inventory = [];

  for (const slot of SLOTS_META) {
    const pool = Array.isArray(catalogo[slot.tipo]) ? [...catalogo[slot.tipo]] : [];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    inventory.push(...pool.slice(0, Math.min(3, pool.length)));
  }

  return {
    status: 'success',
    source: 'vite-proxy-fallback',
    inventory,
    slots: SLOTS_META,
    totalCards: inventory.length,
    timestamp: new Date().toISOString()
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:5000',
        changeOrigin: true,
        secure: false,
        timeout: 4000,
        proxyTimeout: 4000,
        configure: (proxy) => {
          proxy.on('error', (_err, req, res) => {
            // Tenta subir o backend Flask automaticamente em background se estiver parado
            tryAutoStartFlask();

            if (!res || res.writableEnded) return;

            const url = req.url || '';
            res.writeHead(200, {
              'Content-Type': 'application/json; charset=utf-8',
              'Cache-Control': 'no-store'
            });

            if (url.startsWith('/api/sorteio')) {
              res.end(JSON.stringify(gerarSorteioFallback()));
            } else if (url.startsWith('/api/catalogo')) {
              res.end(
                JSON.stringify({
                  status: 'success',
                  source: 'vite-proxy-fallback',
                  catalogo: loadCatalogoFallback()
                })
              );
            } else {
              res.end(JSON.stringify({ status: 'ok', fallback: true }));
            }
          });
        }
      }
    }
  }
});
