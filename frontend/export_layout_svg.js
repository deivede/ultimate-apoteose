import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const rootDir = 'C:\\Users\\Micro\\Documents\\antigravity\\noble-oppenheimer';
const artifactDir = 'C:\\Users\\Micro\\.gemini\\antigravity\\brain\\29b657dc-9993-4873-9e1d-48c9bc485e0d';

async function main() {
  const browser = await puppeteer.launch({
    executablePath: edgePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  const VIEW_W = 1440;
  const VIEW_H = 1060;
  await page.setViewport({ width: VIEW_W, height: VIEW_H });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  await new Promise(r => setTimeout(r, 600));

  // Oculta o toast flutuante temporário para o snapshot e o vetor ficarem com o layout limpo
  await page.evaluate(() => {
    const toast = document.querySelector('.game-toast, .toast-notification, [class*="toast"]');
    if (toast) toast.style.display = 'none';
  });

  // 1. Salva o snapshot PNG da página inicial completa
  const snapshotRootPath = path.join(rootDir, 'layout_snapshot.png');
  const snapshotArtifactPath = path.join(artifactDir, 'layout_snapshot.png');
  await page.screenshot({ path: snapshotRootPath, fullPage: false });
  fs.copyFileSync(snapshotRootPath, snapshotArtifactPath);
  console.log('Snapshot PNG salvo em:', snapshotRootPath);

  // 2. Extrai todos os elementos visíveis do DOM como objetos e grupos vetoriais SVG
  const svgContent = await page.evaluate((W, H) => {
    function esc(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    let idCounter = 1;
    function cleanId(prefix, label = '') {
      const slug = String(label || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-zA-Z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '')
        .slice(0, 32);
      return slug ? `${prefix}_${slug}_${idCounter++}` : `${prefix}_${idCounter++}`;
    }

    function rgbToHexOrRgba(colorStr) {
      if (!colorStr || colorStr === 'transparent' || colorStr === 'rgba(0, 0, 0, 0)') return null;
      return colorStr;
    }

    function getRect(el) {
      const r = el.getBoundingClientRect();
      return {
        x: Number(r.left.toFixed(2)),
        y: Number(r.top.toFixed(2)),
        w: Number(r.width.toFixed(2)),
        h: Number(r.height.toFixed(2)),
        cx: Number((r.left + r.width / 2).toFixed(2)),
        cy: Number((r.top + r.height / 2).toFixed(2))
      };
    }

    function isVisible(el, clipRect = null) {
      if (!el || el.nodeType !== 1) return false;
      const cs = window.getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden' || parseFloat(cs.opacity) === 0) return false;
      const r = getRect(el);
      if (r.w <= 0.5 || r.h <= 0.5) return false;
      if (r.y > H || r.x > W || r.y + r.h < 0 || r.x + r.w < 0) return false;
      // Oculta cartas do inventário que ficariam cortadas pela borda inferior da página
      if (el.classList.contains('carnaval-card') && r.y + r.h > H - 4) {
        return false;
      }
      if (clipRect) {
        if (r.y >= clipRect.y + clipRect.h - 8 || r.y + r.h <= clipRect.y + 4) return false;
        if (r.x >= clipRect.x + clipRect.w - 8 || r.x + r.w <= clipRect.x + 4) return false;
      }
      return true;
    }

    function renderBoxVector(el, idPrefix, label = '') {
      const r = getRect(el);
      const cs = window.getComputedStyle(el);
      const bg = rgbToHexOrRgba(cs.backgroundColor);
      const bgImage = cs.backgroundImage;
      const bwTop = parseFloat(cs.borderTopWidth) || 0;
      const bwBot = parseFloat(cs.borderBottomWidth) || 0;
      const bwLeft = parseFloat(cs.borderLeftWidth) || 0;
      const bwRight = parseFloat(cs.borderRightWidth) || 0;
      const bColor = rgbToHexOrRgba(cs.borderTopColor);
      const bStyle = cs.borderTopStyle;
      const rx = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, r.w / 2, r.h / 2);

      // Se o elemento tem background-clip: text (texto gradiente), não desenha retângulo de fundo!
      if (cs.webkitBackgroundClip === 'text' || cs.backgroundClip === 'text') {
        return '';
      }

      let fill = bg || 'none';
      if (bgImage && bgImage.includes('gradient')) {
        if (el.className.includes('btn-nav-apuracao') || el.textContent.includes('Executar Apuração')) {
          fill = 'url(#gradGreenBtn)';
        } else if (el.className.includes('btn-nav-action')) {
          fill = 'url(#gradAmberBtn)';
        } else if (el.classList.contains('carnaval-card')) {
          fill = '#ffffff';
        }
      }

      const hasBox = fill !== 'none' || (bwTop > 0 && bColor);
      const lines = [];

      if (hasBox && (bwTop === bwBot && bwTop === bwLeft && bwTop === bwRight)) {
        let attrs = `id="${cleanId(idPrefix, label)}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"`;
        if (rx > 0) attrs += ` rx="${rx.toFixed(1)}"`;
        attrs += ` fill="${esc(fill)}"`;
        if (bwTop > 0 && bColor) {
          attrs += ` stroke="${esc(bColor)}" stroke-width="${bwTop}"`;
          if (bStyle === 'dashed') attrs += ` stroke-dasharray="6 4"`;
        }
        lines.push(`<rect ${attrs} />`);
      } else {
        if (fill !== 'none') {
          let attrs = `id="${cleanId(idPrefix + '_Bg', label)}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"`;
          if (rx > 0) attrs += ` rx="${rx.toFixed(1)}"`;
          attrs += ` fill="${esc(fill)}"`;
          lines.push(`<rect ${attrs} />`);
        }
        if (bwBot > 0 && bwTop === 0 && rgbToHexOrRgba(cs.borderBottomColor)) {
          lines.push(`<line id="${cleanId(idPrefix + '_BorderBottom', label)}" x1="${r.x}" y1="${(r.y + r.h).toFixed(2)}" x2="${(r.x + r.w).toFixed(2)}" y2="${(r.y + r.h).toFixed(2)}" stroke="${esc(cs.borderBottomColor)}" stroke-width="${bwBot}" />`);
        }
        if (bwRight > 0 && bwTop === 0 && rgbToHexOrRgba(cs.borderRightColor)) {
          lines.push(`<line id="${cleanId(idPrefix + '_BorderRight', label)}" x1="${(r.x + r.w).toFixed(2)}" y1="${r.y}" x2="${(r.x + r.w).toFixed(2)}" y2="${(r.y + r.h).toFixed(2)}" stroke="${esc(cs.borderRightColor)}" stroke-width="${bwRight}" />`);
        }
        if (bwTop > 0 && bwBot === 0 && rgbToHexOrRgba(cs.borderTopColor)) {
          lines.push(`<line id="${cleanId(idPrefix + '_BorderTop', label)}" x1="${r.x}" y1="${r.y}" x2="${(r.x + r.w).toFixed(2)}" y2="${r.y}" stroke="${esc(cs.borderTopColor)}" stroke-width="${bwTop}" />`);
        }
      }

      return lines.join('\n');
    }

    function renderSlotEmptyHint(el, idPrefix) {
      const r = getRect(el);
      const cs = window.getComputedStyle(el);
      const fontSize = parseFloat(cs.fontSize) || 12;
      const fill = cs.color || '#64748b';
      const strongEl = el.querySelector('strong, b');
      const roleName = strongEl ? strongEl.innerText.trim() : '';

      const ty1 = Number((r.y + fontSize * 0.82).toFixed(2));
      const ty2 = Number((r.y + fontSize * 1.92).toFixed(2));

      return [
        `<text id="${cleanId(idPrefix + '_HintLine1', roleName)}" x="${r.cx}" y="${ty1}" fill="${esc(fill)}" font-family="Segoe UI, Inter, Roboto, Arial, sans-serif" font-size="${fontSize}" text-anchor="middle">Arraste ou clique numa carta de <tspan font-weight="700" fill="#475569">${esc(roleName)}</tspan></text>`,
        `<text id="${cleanId(idPrefix + '_HintLine2', roleName)}" x="${r.cx}" y="${ty2}" fill="${esc(fill)}" font-family="Segoe UI, Inter, Roboto, Arial, sans-serif" font-size="${fontSize}" text-anchor="middle">do inventário</text>`
      ].join('\n');
    }

    function renderDirectTextNodes(el, idPrefix) {
      const out = [];
      const cs = window.getComputedStyle(el);
      const fontSize = parseFloat(cs.fontSize) || 13;
      const fontWeight = cs.fontWeight || '400';
      let fill = cs.color || '#1e293b';
      if (cs.webkitBackgroundClip === 'text' || cs.backgroundClip === 'text' || el.classList.contains('brand-name')) {
        fill = '#ea580c';
      }
      const fontStyle = cs.fontStyle === 'italic' ? ' font-style="italic"' : '';
      const textTransform = cs.textTransform;

      for (const child of el.childNodes) {
        if (child.nodeType === 3) {
          let raw = child.nodeValue.replace(/\s+/g, ' ');
          if (!raw.trim()) continue;
          if (textTransform === 'uppercase') raw = raw.toUpperCase();

          const range = document.createRange();
          range.selectNodeContents(child);
          const rects = Array.from(range.getClientRects()).filter(rc => rc.width > 1 && rc.height > 1);

          if (rects.length === 1) {
            const rc = rects[0];
            const tx = Number(rc.left.toFixed(2));
            const ty = Number((rc.top + rc.height * 0.78).toFixed(2));
            out.push(`<text id="${cleanId(idPrefix + '_Text', raw.trim())}" x="${tx}" y="${ty}" fill="${esc(fill)}" font-family="Segoe UI, Inter, Roboto, Arial, sans-serif" font-size="${fontSize}" font-weight="${fontWeight}"${fontStyle}>${esc(raw.trim())}</text>`);
          } else if (rects.length > 1) {
            const words = raw.trim().split(' ');
            const perLine = Math.ceil(words.length / rects.length);
            rects.forEach((rc, idx) => {
              const slice = words.slice(idx * perLine, (idx + 1) * perLine).join(' ');
              if (!slice) return;
              const tx = Number(rc.left.toFixed(2));
              const ty = Number((rc.top + rc.height * 0.78).toFixed(2));
              out.push(`<text id="${cleanId(idPrefix + `_Line${idx + 1}`, slice)}" x="${tx}" y="${ty}" fill="${esc(fill)}" font-family="Segoe UI, Inter, Roboto, Arial, sans-serif" font-size="${fontSize}" font-weight="${fontWeight}"${fontStyle}>${esc(slice)}</text>`);
            });
          }
        }
      }

      if (el.tagName === 'INPUT' && el.placeholder) {
        const r = getRect(el);
        const plLeft = parseFloat(cs.paddingLeft) || 12;
        const tx = Number((r.x + plLeft).toFixed(2));
        const ty = Number((r.y + r.h / 2 + fontSize * 0.35).toFixed(2));
        out.push(`<text id="${cleanId(idPrefix + '_Placeholder', el.placeholder)}" x="${tx}" y="${ty}" fill="#94a3b8" font-family="Segoe UI, Inter, Roboto, Arial, sans-serif" font-size="${fontSize}" font-weight="400">${esc(el.placeholder)}</text>`);
      }

      return out.join('\n');
    }

    function walkSubtree(rootEl, groupPrefix, clipRect = null, indent = '      ') {
      if (!isVisible(rootEl, clipRect)) return '';
      const lines = [];
      const boxSvg = renderBoxVector(rootEl, groupPrefix, rootEl.className || rootEl.tagName);
      if (boxSvg) {
        boxSvg.split('\n').forEach(l => lines.push(indent + l));
      }

      if (rootEl.classList.contains('empty-slot-hint')) {
        const hintSvg = renderSlotEmptyHint(rootEl, groupPrefix);
        hintSvg.split('\n').forEach(l => lines.push(indent + l));
        return lines.join('\n');
      }

      const txtSvg = renderDirectTextNodes(rootEl, groupPrefix);
      if (txtSvg) {
        txtSvg.split('\n').forEach(l => lines.push(indent + l));
      }

      const cs = window.getComputedStyle(rootEl);
      let nextClip = clipRect;
      if (cs.overflowY === 'auto' || cs.overflowY === 'scroll' || cs.overflowX === 'auto' || cs.overflowX === 'hidden') {
        nextClip = getRect(rootEl);
      }

      for (const child of rootEl.children) {
        if (!isVisible(child, nextClip)) continue;
        const childClass = typeof child.className === 'string' ? child.className.split(' ')[0] : child.tagName;
        const shouldGroup =
          child.tagName === 'BUTTON' ||
          child.classList.contains('carnaval-card') ||
          child.classList.contains('deck-slot') ||
          child.classList.contains('stat-box') ||
          child.classList.contains('score-item') ||
          child.classList.contains('cat-tab');

        if (shouldGroup) {
          const label = child.innerText ? child.innerText.trim().split('\n')[0] : childClass;
          const gId = cleanId(childClass || 'Group', label);
          lines.push(`${indent}<g id="${gId}">`);
          const inner = walkSubtree(child, childClass || 'Obj', nextClip, indent + '  ');
          if (inner) lines.push(inner);
          lines.push(`${indent}</g>`);
        } else {
          const inner = walkSubtree(child, childClass || groupPrefix, nextClip, indent);
          if (inner) lines.push(inner);
        }
      }
      return lines.join('\n');
    }

    const svg = [];
    svg.push(`<?xml version="1.0" encoding="UTF-8" standalone="no"?>`);
    svg.push(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">`);
    svg.push(`  <defs>
    <linearGradient id="gradGreenBtn" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#10b981" />
      <stop offset="100%" stop-color="#059669" />
    </linearGradient>
    <linearGradient id="gradAmberBtn" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#d97706" />
    </linearGradient>
  </defs>`);

    // 1. Background Geral
    const bodyBg = window.getComputedStyle(document.body).backgroundColor || '#f8fafc';
    svg.push(`  <g id="01_Background_Canvas">`);
    svg.push(`    <rect id="Page_Canvas_Background" x="0" y="0" width="${W}" height="${H}" fill="${esc(bodyBg)}" />`);
    svg.push(`  </g>`);

    // 2. Top Navbar
    const navbar = document.querySelector('.game-navbar');
    if (navbar) {
      svg.push(`  <g id="02_Top_Navbar">`);
      svg.push(walkSubtree(navbar, 'Navbar', null, '    '));
      svg.push(`  </g>`);
    }

    // 3. Painel Esquerdo: Inventário de Cartas
    const invPanel = document.querySelector('.inventory-panel');
    if (invPanel) {
      svg.push(`  <g id="03_Left_Inventory_Panel">`);
      svg.push(walkSubtree(invPanel, 'Inventory', null, '    '));
      svg.push(`  </g>`);
    }

    // 4. Painel Direito: Deck do Carnaval (9 Espaços)
    const deckBoard = document.querySelector('.deck-board');
    if (deckBoard) {
      svg.push(`  <g id="04_Right_Deck_Board_9_Slots">`);
      svg.push(walkSubtree(deckBoard, 'DeckBoard', null, '    '));
      svg.push(`  </g>`);
    }

    svg.push(`</svg>`);
    return svg.join('\n');
  }, VIEW_W, VIEW_H);

  // 3. Salva em .svg e também em .ai (SVG estruturado compatível com Adobe Illustrator)
  const svgRootPath = path.join(rootDir, 'layout_pagina_inicial.svg');
  const aiRootPath = path.join(rootDir, 'layout_pagina_inicial.ai');
  const svgFrontendPath = path.join(rootDir, 'frontend', 'public', 'layout_pagina_inicial.svg');
  const svgArtifactPath = path.join(artifactDir, 'layout_pagina_inicial.svg');

  fs.writeFileSync(svgRootPath, svgContent, 'utf-8');
  fs.writeFileSync(aiRootPath, svgContent, 'utf-8');
  fs.writeFileSync(svgFrontendPath, svgContent, 'utf-8');
  fs.writeFileSync(svgArtifactPath, svgContent, 'utf-8');
  console.log('Arquivos vetoriais salvos:', svgRootPath, 'e', aiRootPath);

  // 4. Renderiza o arquivo SVG gerado no navegador para verificar visualmente a fidelidade
  const svgPage = await browser.newPage();
  await svgPage.setViewport({ width: VIEW_W, height: VIEW_H });
  await svgPage.goto(`file:///${svgRootPath.replace(/\\/g, '/')}`, { waitUntil: 'networkidle0' });
  const svgRenderCheckPath = path.join(artifactDir, 'svg_vector_preview.png');
  await svgPage.screenshot({ path: svgRenderCheckPath, fullPage: false });
  console.log('Preview de verificação do SVG salvo em:', svgRenderCheckPath);

  await browser.close();
}

main().catch(err => {
  console.error('Erro ao exportar layout vetorizado:', err);
  process.exit(1);
});
