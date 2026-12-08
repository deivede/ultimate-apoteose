import React from 'react';

/**
 * Vetor monocromático alongado e simétrico (amarelo claro #fff5ba) visto de cima
 * do Sambódromo da Marquês de Sapucaí (Rio de Janeiro), alinhado à grade 5x5:
 * - Eixo central da Apoteose e Passarela (Coluna 3): x = 500 (pista x = 414..586)
 * - Arco da Apoteose (Oscar Niemeyer com coluna central): y = 6..106
 * - Arquibancadas superiores unidas e retas (Linhas 1–2): y = 114..394 (Esquerda x=198..368, Direita x=632..802)
 * - Frisas ampliadas (largura 42) com divisórias de boxes: Esquerda x=368..410, Direita x=590..632
 * - Recuo da Bateria (Linha 3, esquerda): x = 16..414, y = 400..536
 * - Área do Samba-Enredo (Linha 3, direita): x = 590..802, y = 400..536
 * - Arquibancadas inferiores unidas (Linhas 4–5): y = 544..826 (ambos os lados)
 * - Holofotes figurativos com fachos de luz em todas as arquibancadas
 */
function FloodlightFixture({ x, y, side = 'left' }) {
  const isLeft = side === 'left';
  // Facho de luz apontando para o centro da Passarela
  const conePath = isLeft
    ? `M ${x + 5} ${y - 7} L ${x + 150} ${y - 36} L ${x + 150} ${y + 36} L ${x + 5} ${y + 7} Z`
    : `M ${x - 5} ${y - 7} L ${x - 150} ${y - 36} L ${x - 150} ${y + 36} L ${x - 5} ${y + 7} Z`;

  return (
    <g>
      {/* Facho de luz suave apontado para a passarela */}
      <path
        d={conePath}
        fill={isLeft ? 'url(#lightBeamLeft)' : 'url(#lightBeamRight)'}
        opacity="0.62"
      />
      {/* Base/torre do holofote na cobertura da arquibancada */}
      <rect
        x={isLeft ? x - 6 : x - 2}
        y={y - 12}
        width="8"
        height="24"
        rx="2"
        fill="#8a7629"
        stroke="#6d5c1e"
        strokeWidth="0.9"
      />
      {/* Barra frontal com 3 refletores */}
      <rect
        x={isLeft ? x + 1 : x - 6}
        y={y - 10}
        width="5"
        height="20"
        rx="1.5"
        fill="#b8a34c"
        stroke="#8a7629"
        strokeWidth="0.8"
      />
      <circle cx={isLeft ? x + 4.2 : x - 4.2} cy={y - 6} r="2.1" fill="#fffef5" stroke="#8a7629" strokeWidth="0.7" />
      <circle cx={isLeft ? x + 4.2 : x - 4.2} cy={y} r="2.1" fill="#fffef5" stroke="#8a7629" strokeWidth="0.7" />
      <circle cx={isLeft ? x + 4.2 : x - 4.2} cy={y + 6} r="2.1" fill="#fffef5" stroke="#8a7629" strokeWidth="0.7" />
    </g>
  );
}

/** Árvore detalhada em planta baixa (copa recortada multi-lobos, nervuras e sombra) */
function TreeTopDown({ x, y, r = 9 }) {
  const s = r / 10;
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`} opacity="0.9">
      {/* Sombra suave projetada */}
      <circle cx="2.2" cy="2.4" r="9.6" fill="#dfd07a" opacity="0.55" />
      {/* Copa orgânica em 6 lobos */}
      <path
        d="M 0 -10 C 3.5 -10.5, 6.5 -8.5, 7.5 -5.5 C 10.5 -4, 11 0, 9 3 C 10 6.5, 7.2 9.5, 3.8 9.2 C 1.8 11, -2.2 11, -4 9 C -7.5 9.2, -10 6.2, -9 2.8 C -11 -0.2, -10.2 -4.2, -7.2 -5.8 C -6.2 -8.8, -3.2 -10.5, 0 -10 Z"
        fill="#eadb86"
        stroke="#a6903d"
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      {/* Iluminação superior-esquerda da folhagem */}
      <path
        d="M -6.2 -3.2 C -5.5 -6.8, -2 -8.2, 1.8 -7.4 C 4.2 -6.8, 5.8 -4.8, 5.4 -2.6 C 2.2 -4.4, -2.5 -4.2, -6.2 -3.2 Z"
        fill="#f7ecab"
        opacity="0.75"
      />
      {/* Lobos internos sutis e galhos centrais */}
      <circle cx="-3" cy="-2.2" r="3.1" fill="none" stroke="#c4b05c" strokeWidth="0.75" />
      <circle cx="3.2" cy="1.8" r="3.4" fill="none" stroke="#c4b05c" strokeWidth="0.75" />
      <path
        d="M 0 0 L -3.5 -3.5 M 0 0 L 4 -2.2 M 0 0 L -1.5 4.2 M 0 0 L 3.2 3.2"
        stroke="#b49e49"
        strokeWidth="0.7"
        strokeLinecap="round"
        opacity="0.75"
      />
      <circle cx="0" cy="0" r="1.4" fill="#9a8535" />
    </g>
  );
}

/** Edificação detalhada em planta baixa: telhado de 4 águas ('hip'), pátio interno ('courtyard') ou cobertura plana ('flat') */
function RoofBlock({ x, y, w, h, variant = 'hip', courtyard = false }) {
  const mode = courtyard ? 'courtyard' : variant;
  const inset = Math.min(w, h) * 0.24;

  return (
    <g opacity="0.88">
      {/* Sombra da edificação */}
      <rect x={x + 2} y={y + 2} width={w} height={h} rx="2" fill="#e0d07c" opacity="0.55" />
      {/* Corpo principal */}
      <rect x={x} y={y} width={w} height={h} rx="2" fill="#f3e596" stroke="#b39e4b" strokeWidth="1.15" />

      {mode === 'hip' && (
        <>
          {/* Textura sutil de telhas */}
          <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx="1.5" fill="url(#roofTiles)" opacity="0.55" />
          {/* Águas do telhado (cumeeira + 4 espigões) */}
          {w >= h ? (
            <>
              <line x1={x + inset} y1={y + h / 2} x2={x + w - inset} y2={y + h / 2} stroke="#9e8938" strokeWidth="1.2" />
              <line x1={x} y1={y} x2={x + inset} y2={y + h / 2} stroke="#b8a34c" strokeWidth="0.95" />
              <line x1={x} y1={y + h} x2={x + inset} y2={y + h / 2} stroke="#b8a34c" strokeWidth="0.95" />
              <line x1={x + w} y1={y} x2={x + w - inset} y2={y + h / 2} stroke="#b8a34c" strokeWidth="0.95" />
              <line x1={x + w} y1={y + h} x2={x + w - inset} y2={y + h / 2} stroke="#b8a34c" strokeWidth="0.95" />
            </>
          ) : (
            <>
              <line x1={x + w / 2} y1={y + inset} x2={x + w / 2} y2={y + h - inset} stroke="#9e8938" strokeWidth="1.2" />
              <line x1={x} y1={y} x2={x + w / 2} y2={y + inset} stroke="#b8a34c" strokeWidth="0.95" />
              <line x1={x + w} y1={y} x2={x + w / 2} y2={y + inset} stroke="#b8a34c" strokeWidth="0.95" />
              <line x1={x} y1={y + h} x2={x + w / 2} y2={y + h - inset} stroke="#b8a34c" strokeWidth="0.95" />
              <line x1={x + w} y1={y + h} x2={x + w / 2} y2={y + h - inset} stroke="#b8a34c" strokeWidth="0.95" />
            </>
          )}
        </>
      )}

      {mode === 'courtyard' && (
        <>
          {/* Platibanda interna */}
          <rect x={x + 3.5} y={y + 3.5} width={w - 7} height={h - 7} rx="1" fill="none" stroke="#c8b562" strokeWidth="0.8" />
          {/* Pátio central com canteiro */}
          <rect
            x={x + w * 0.27}
            y={y + h * 0.27}
            width={w * 0.46}
            height={h * 0.46}
            rx="1.5"
            fill="#fff8cf"
            stroke="#b8a34c"
            strokeWidth="0.9"
          />
          <circle cx={x + w * 0.5} cy={y + h * 0.5} r={Math.min(w, h) * 0.1} fill="#e8d882" stroke="#b8a34c" strokeWidth="0.7" />
          {/* Casa de máquinas / caixa d'água no canto da laje */}
          <rect x={x + 5.5} y={y + 5.5} width={Math.min(12, w * 0.2)} height={Math.min(8, h * 0.18)} rx="1" fill="#e5d57e" stroke="#a6903d" strokeWidth="0.7" />
        </>
      )}

      {mode === 'flat' && (
        <>
          {/* Platibanda e juntas da laje */}
          <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx="1" fill="#f7eb9f" stroke="#c8b562" strokeWidth="0.85" />
          {/* Claraboias / faixas de iluminação zenital */}
          <rect x={x + 8} y={y + 7} width={w * 0.34} height={Math.max(4, h * 0.16)} rx="1" fill="#fffbe4" stroke="#b8a34c" strokeWidth="0.75" />
          <rect x={x + 8} y={y + h - 7 - Math.max(4, h * 0.16)} width={w * 0.34} height={Math.max(4, h * 0.16)} rx="1" fill="#fffbe4" stroke="#b8a34c" strokeWidth="0.75" />
          {/* Unidades técnicas / caixa d'água */}
          <rect x={x + w - 18} y={y + 7} width={11} height={9} rx="1" fill="#e4d47c" stroke="#a6903d" strokeWidth="0.75" />
          <circle cx={x + w - 12.5} cy={y + h - 11} r="4.2" fill="#e4d47c" stroke="#a6903d" strokeWidth="0.75" />
        </>
      )}
    </g>
  );
}

export default function SambodromoMapSVG() {
  const upperFrisaDividers = [142, 170, 198, 226, 254, 282, 310, 338, 366];
  const lowerFrisaDividers = [572, 600, 628, 656, 684, 712, 740, 768, 796];
  const upperLightsY = [160, 254, 348];
  const lowerLightsY = [590, 685, 780];

  return (
    <svg
      className="sambodromo-map-svg"
      viewBox="0 0 1000 840"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        {/* Degraus verticais alinhados das arquibancadas */}
        <pattern
          id="grandstandSteps"
          width="10"
          height="10"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="0" x2="0" y2="10" stroke="#cbb866" strokeWidth="1" opacity="0.65" />
        </pattern>
        {/* Marcação sutil de piso do Recuo da Bateria */}
        <pattern
          id="recuoGrid"
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="9" cy="9" r="1.1" fill="#cbb866" opacity="0.55" />
        </pattern>
        {/* Textura arquitetônica de telhas para edificações do entorno */}
        <pattern
          id="roofTiles"
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <line x1="0" y1="3" x2="6" y2="3" stroke="#c8b562" strokeWidth="0.65" opacity="0.6" />
        </pattern>
        {/* Gradientes dos fachos de luz dos holofotes */}
        <linearGradient id="lightBeamLeft" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#fffef0" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#fffef0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lightBeamRight" x1="100%" y1="50%" x2="0%" y2="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
          <stop offset="55%" stopColor="#fffef0" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#fffef0" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Base monocromática amarelo claro (#fff5ba) */}
      <rect x="0" y="0" width="1000" height="840" fill="#fff5ba" />

      {/* ==================== ENTORNO EXTERNO SIMÉTRICO (COLUNAS 1 E 5) ==================== */}
      <g stroke="#d4c170" strokeWidth="1.2" fill="none">
        {/* Via externa esquerda (separa o Sambódromo da área externa na Coluna 1) */}
        <rect x="176" y="0" width="18" height="398" fill="#f3e48e" stroke="none" />
        <line x1="176" y1="0" x2="176" y2="398" stroke="#cab766" strokeWidth="1.3" />
        <line x1="194" y1="0" x2="194" y2="398" stroke="#cab766" strokeWidth="1.3" />
        <line x1="185" y1="8" x2="185" y2="390" stroke="#d6c474" strokeWidth="1" strokeDasharray="8 8" />

        <rect x="176" y="538" width="18" height="302" fill="#f3e48e" stroke="none" />
        <line x1="176" y1="538" x2="176" y2="840" stroke="#cab766" strokeWidth="1.3" />
        <line x1="194" y1="538" x2="194" y2="840" stroke="#cab766" strokeWidth="1.3" />
        <line x1="185" y1="546" x2="185" y2="832" stroke="#d6c474" strokeWidth="1" strokeDasharray="8 8" />

        {/* Via externa direita (espelho simétrico) */}
        <rect x="806" y="0" width="18" height="840" fill="#f3e48e" stroke="none" />
        <line x1="806" y1="0" x2="806" y2="840" stroke="#cab766" strokeWidth="1.3" />
        <line x1="824" y1="0" x2="824" y2="840" stroke="#cab766" strokeWidth="1.3" />
        <line x1="815" y1="8" x2="815" y2="832" stroke="#d6c474" strokeWidth="1" strokeDasharray="8 8" />

        {/* Quadras externas esquemáticas */}
        <rect x="14" y="16" width="150" height="88" rx="4" fill="#f8ec9f" />
        <rect x="14" y="116" width="150" height="128" rx="4" fill="#f8ec9f" />
        <rect x="14" y="256" width="150" height="134" rx="4" fill="#f8ec9f" />
        <rect x="14" y="544" width="150" height="126" rx="4" fill="#f8ec9f" />

        <rect x="836" y="16" width="150" height="88" rx="4" fill="#f8ec9f" />
        <rect x="836" y="116" width="150" height="128" rx="4" fill="#f8ec9f" />
        <rect x="836" y="256" width="150" height="134" rx="4" fill="#f8ec9f" />
        <rect x="836" y="402" width="150" height="132" rx="4" fill="#f8ec9f" />
        <rect x="836" y="544" width="150" height="126" rx="4" fill="#f8ec9f" />
        <rect x="836" y="684" width="150" height="140" rx="4" fill="#f8ec9f" />

        {/* Área demarcada FORA DO SAMBÓDROMO (Linha 5, Coluna 1 — Diretor de Carnaval) */}
        <rect
          x="14"
          y="684"
          width="154"
          height="140"
          rx="6"
          fill="#fff9d6"
          stroke="#b8a34c"
          strokeWidth="1.4"
          strokeDasharray="5 4"
        />
      </g>

      {/* ==================== CENOGRAFIAS SIMPLES & ÁRVORES AO REDOR DO SAMBÓDROMO ==================== */}
      <g>
        {/* --- TOPO ESQUERDO & DIREITO (Bosque discreto ao redor da Praça da Apoteose) --- */}
        <TreeTopDown x={224} y={36} r={11} />
        <TreeTopDown x={256} y={28} r={9} />
        <TreeTopDown x={286} y={42} r={10} />
        <TreeTopDown x={240} y={66} r={10} />
        <TreeTopDown x={274} y={76} r={8.5} />
        <TreeTopDown x={312} y={72} r={9.5} />

        <TreeTopDown x={776} y={36} r={11} />
        <TreeTopDown x={744} y={28} r={9} />
        <TreeTopDown x={714} y={42} r={10} />
        <TreeTopDown x={760} y={66} r={10} />
        <TreeTopDown x={726} y={76} r={8.5} />
        <TreeTopDown x={688} y={72} r={9.5} />

        {/* --- LADO ESQUERDO (Estácio / Av. Salvador de Sá) --- */}
        {/* Quadra 1 (topo esq): casarões de 4 águas + pátio + árvores */}
        <RoofBlock x={24} y={26} w={62} h={30} variant="hip" />
        <RoofBlock x={94} y={26} w={58} h={30} variant="hip" />
        <RoofBlock x={24} y={64} w={84} h={30} courtyard />
        <TreeTopDown x={136} y={78} r={9.5} />

        {/* Quadra 2 (esq): edificações variadas + pátio arborizado */}
        <RoofBlock x={24} y={128} w={74} h={46} courtyard />
        <RoofBlock x={106} y={128} w={48} h={46} variant="hip" />
        <RoofBlock x={24} y={184} w={56} h={48} variant="flat" />
        <TreeTopDown x={108} y={200} r={10} />
        <TreeTopDown x={136} y={214} r={8.5} />
        <TreeTopDown x={100} y={224} r={7.5} />

        {/* Quadra 3 (esq, acima do Recuo): galpão de alegorias + casarão + jardim */}
        <RoofBlock x={24} y={268} w={128} h={34} variant="flat" />
        <RoofBlock x={24} y={310} w={68} h={36} variant="hip" />
        <TreeTopDown x={118} y={326} r={10} />
        <TreeTopDown x={142} y={346} r={8.5} />
        <TreeTopDown x={52} y={366} r={9} />
        <TreeTopDown x={84} y={370} r={8} />

        {/* Quadra 4 (esq, abaixo do Recuo): praça arborizada com caminhos radiais, fonte e bancos */}
        <g stroke="#d4c170" strokeWidth="1" opacity="0.8">
          <line x1={26} y1={606} x2={150} y2={606} />
          <line x1={88} y1={554} x2={88} y2={658} />
          <line x1={46} y1={568} x2={130} y2={644} />
          <line x1={130} y1={568} x2={46} y2={644} />
        </g>
        <circle cx={88} cy={606} r={30} fill="#fff9d6" stroke="#b8a34c" strokeWidth="1.2" />
        <circle cx={88} cy={606} r={22} fill="none" stroke="#d4c170" strokeWidth="0.9" strokeDasharray="4 3" />
        <circle cx={88} cy={606} r={10} fill="#efe194" stroke="#9e8938" strokeWidth="1" />
        <circle cx={88} cy={606} r={4} fill="#fffef5" stroke="#b8a34c" strokeWidth="0.8" />
        {/* Bancos da praça */}
        <rect x={80} y={578} width={16} height={3} rx="1" fill="#b8a34c" />
        <rect x={80} y={631} width={16} height={3} rx="1" fill="#b8a34c" />
        <TreeTopDown x={38} y={566} r={9.5} />
        <TreeTopDown x={138} y={566} r={9.5} />
        <TreeTopDown x={38} y={646} r={9.5} />
        <TreeTopDown x={138} y={646} r={9.5} />

        {/* Faixas de pedestre sutis nas avenidas laterais */}
        <g fill="#fffbe4" opacity="0.75">
          {[178, 182, 186, 190].map((cx) => (
            <React.Fragment key={`cwl_${cx}`}>
              <rect x={cx} y={108} width="2" height="7" />
              <rect x={cx} y={388} width="2" height="7" />
              <rect x={cx} y={542} width="2" height="7" />
            </React.Fragment>
          ))}
          {[808, 812, 816, 820].map((cx) => (
            <React.Fragment key={`cwr_${cx}`}>
              <rect x={cx} y={108} width="2" height="7" />
              <rect x={cx} y={396} width="2" height="7" />
              <rect x={cx} y={542} width="2" height="7" />
              <rect x={cx} y={678} width="2" height="7" />
            </React.Fragment>
          ))}
        </g>

        {/* Fileira discreta de árvores na calçada esquerda */}
        <TreeTopDown x={170} y={144} r={6.5} />
        <TreeTopDown x={170} y={216} r={6.5} />
        <TreeTopDown x={170} y={288} r={6.5} />
        <TreeTopDown x={170} y={356} r={6.5} />
        <TreeTopDown x={170} y={572} r={6.5} />
        <TreeTopDown x={170} y={638} r={6.5} />

        {/* --- LADO DIREITO (Cidade Nova / Terreirão do Samba / Praça Onze) --- */}
        {/* Quadra 1 (topo dir): anexo cultural / Museu do Samba + jardim */}
        <RoofBlock x={848} y={26} w={74} h={64} courtyard />
        <TreeTopDown x={950} y={40} r={10} />
        <TreeTopDown x={962} y={70} r={9} />
        <TreeTopDown x={936} y={78} r={8} />

        {/* Quadra 2 (dir): edificações baixas + pátio */}
        <RoofBlock x={848} y={128} w={54} h={52} variant="hip" />
        <RoofBlock x={910} y={128} w={64} h={52} courtyard />
        <RoofBlock x={848} y={188} w={88} h={42} variant="flat" />
        <TreeTopDown x={960} y={210} r={9.5} />

        {/* Quadra 3 (dir): alameda arborizada + casario */}
        <RoofBlock x={906} y={268} w={68} h={48} variant="hip" />
        <RoofBlock x={906} y={326} w={68} h={50} courtyard />
        <TreeTopDown x={866} y={286} r={10} />
        <TreeTopDown x={874} y={322} r={9} />
        <TreeTopDown x={862} y={358} r={10} />

        {/* Quadra 4 (dir, ao lado do Samba-Enredo): Terreirão do Samba (concha acústica, tendas e mesas) */}
        <rect x={848} y={414} width={126} height={108} rx="4" fill="#fff9d6" stroke="#b8a34c" strokeWidth="1.2" />
        {/* Concha acústica do palco com nervuras */}
        <path d="M 880 420 L 942 420 L 936 436 A 26 14 0 0 1 886 436 Z" fill="#eadb86" stroke="#9e8938" strokeWidth="1.1" />
        <line x1={911} y1={420} x2={911} y2={444} stroke="#b8a34c" strokeWidth="0.8" />
        <line x1={895} y1={420} x2={901} y2={442} stroke="#b8a34c" strokeWidth="0.8" />
        <line x1={927} y1={420} x2={921} y2={442} stroke="#b8a34c" strokeWidth="0.8" />
        {/* Roda / pátio central com guarda-sóis das mesas */}
        <circle cx={911} cy={472} r={20} fill="none" stroke="#cbb866" strokeWidth="1" strokeDasharray="4 3" />
        <circle cx={874} cy={460} r={5.5} fill="#f7ecab" stroke="#b8a34c" strokeWidth="0.8" />
        <circle cx={948} cy={460} r={5.5} fill="#f7ecab" stroke="#b8a34c" strokeWidth="0.8" />
        <circle cx={874} cy={482} r={5.5} fill="#f7ecab" stroke="#b8a34c" strokeWidth="0.8" />
        <circle cx={948} cy={482} r={5.5} fill="#f7ecab" stroke="#b8a34c" strokeWidth="0.8" />
        <TreeTopDown x={862} y={506} r={7.5} />
        <TreeTopDown x={960} y={506} r={7.5} />
        <text
          x={911}
          y={515}
          textAnchor="middle"
          fontSize="6.5"
          fontWeight="800"
          letterSpacing="1"
          fill="#8f7a2c"
          opacity="0.78"
        >
          TERREIRÃO
        </text>

        {/* Quadra 5 (dir): Estação Praça Onze / Metrô com cobertura nervurada e acessos */}
        <RoofBlock x={848} y={556} w={126} h={38} variant="flat" />
        <g stroke="#b8a34c" strokeWidth="0.8" opacity="0.85">
          {[868, 888, 908, 928, 948].map((rx) => (
            <line key={`metro_${rx}`} x1={rx} y1={559} x2={rx} y2={591} />
          ))}
        </g>
        {/* Escadarias de acesso à estação */}
        <rect x={854} y={596} width={22} height={8} fill="#efe194" stroke="#b8a34c" strokeWidth="0.8" />
        <rect x={946} y={596} width={22} height={8} fill="#efe194" stroke="#b8a34c" strokeWidth="0.8" />
        <TreeTopDown x={866} y={630} r={10} />
        <TreeTopDown x={900} y={640} r={9} />
        <TreeTopDown x={934} y={630} r={10} />
        <TreeTopDown x={962} y={646} r={8} />

        {/* Quadra 6 (base dir): Praça Onze arborizada com rotatória e prédios */}
        <circle cx={882} cy={742} r={27} fill="#fff9d6" stroke="#b8a34c" strokeWidth="1.2" />
        <circle cx={882} cy={742} r={19} fill="none" stroke="#d4c170" strokeWidth="0.9" strokeDasharray="3 3" />
        <TreeTopDown x={882} y={742} r={10.5} />
        <RoofBlock x={922} y={696} w={52} h={52} variant="hip" />
        <RoofBlock x={922} y={756} w={52} h={54} courtyard />
        <TreeTopDown x={854} y={796} r={8.5} />
        <TreeTopDown x={888} y={802} r={9} />

        {/* Fileira discreta de árvores na calçada direita */}
        <TreeTopDown x={830} y={72} r={6.5} />
        <TreeTopDown x={830} y={168} r={6.5} />
        <TreeTopDown x={830} y={264} r={6.5} />
        <TreeTopDown x={830} y={360} r={6.5} />
        <TreeTopDown x={830} y={468} r={6.5} />
        <TreeTopDown x={830} y={596} r={6.5} />
        <TreeTopDown x={830} y={724} r={6.5} />
      </g>

      {/* ==================== PRAÇA & ARCO DA APOTEOSE (TOPO — EIXO x=500) ==================== */}
      <g>
        {/* Esplanada semicircular da Praça da Apoteose */}
        <path
          d="M 332 108 C 332 22, 412 8, 500 8 C 588 8, 668 22, 668 108 L 634 116 L 366 116 Z"
          fill="#fff9d6"
          stroke="#c8b562"
          strokeWidth="1.5"
        />
        {/* Anéis escalonados da Praça da Apoteose */}
        <path d="M 366 104 A 134 62 0 0 1 634 104" fill="none" stroke="#d4c170" strokeWidth="1.2" />
        <path
          d="M 392 104 A 108 48 0 0 1 608 104"
          fill="none"
          stroke="#cbb866"
          strokeWidth="1.2"
          strokeDasharray="5 4"
        />
        {/* Linhas radiais do piso da Praça */}
        <g stroke="#dfd084" strokeWidth="1" opacity="0.8">
          <line x1="500" y1="106" x2="500" y2="28" />
          <line x1="500" y1="106" x2="432" y2="38" />
          <line x1="500" y1="106" x2="568" y2="38" />
          <line x1="500" y1="106" x2="380" y2="66" />
          <line x1="500" y1="106" x2="620" y2="66" />
        </g>

        {/* Monumental Arco da Apoteose (Oscar Niemeyer — arco parabólico com coluna central e pedestal) */}
        <g>
          <path
            d="M 388 94 C 426 48, 456 14, 500 14 C 544 14, 574 48, 612 94 L 600 94 C 566 50, 538 26, 518 28 C 506 29, 502 41, 502 52 L 502 70 L 498 70 L 498 52 C 498 41, 494 29, 482 28 C 462 26, 434 50, 400 94 Z"
            fill="#d9c675"
            transform="translate(0, 2)"
            opacity="0.65"
          />
          <path
            d="M 388 92 C 426 46, 456 12, 500 12 C 544 12, 574 46, 612 92 L 600 92 C 566 48, 538 24, 518 26 C 506 27, 502 39, 502 50 L 502 68 L 498 68 L 498 50 C 498 39, 494 27, 482 26 C 462 24, 434 48, 400 92 Z"
            fill="#fffef5"
            stroke="#8a7629"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 468 70 L 532 70 L 518 81 L 588 81 L 588 92 L 412 92 L 412 81 L 482 81 Z"
            fill="#fffef5"
            stroke="#8a7629"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* ==================== PASSARELA DO SAMBÓDROMO (CENTRO EXATO x=500) ==================== */}
      <g>
        {/* Pista principal (Avenida Marquês de Sapucaí) */}
        <rect
          x="414"
          y="108"
          width="172"
          height="732"
          fill="#fffbe4"
          stroke="#b8a34c"
          strokeWidth="2"
        />
        {/* Guias laterais da pista */}
        <line x1="426" y1="108" x2="426" y2="840" stroke="#dfd084" strokeWidth="1.2" />
        <line x1="574" y1="108" x2="574" y2="840" stroke="#dfd084" strokeWidth="1.2" />
        {/* Linha tracejada central da avenida */}
        <line
          x1="500"
          y1="120"
          x2="500"
          y2="832"
          stroke="#d2bf6c"
          strokeWidth="1.5"
          strokeDasharray="12 10"
        />
        {/* Faixa transversal da entrada da Praça da Apoteose */}
        <line x1="414" y1="116" x2="586" y2="116" stroke="#b8a34c" strokeWidth="2" />
      </g>

      {/* ==================== ARQUIBANCADAS UNIDAS + FRISAS LARGAS — LADO ESQUERDO ==================== */}
      <g stroke="#b8a34c" strokeWidth="1.6">
        {/* Arquibancada Superior Esquerda (reta e unida, Linhas 1–2, logo após a Apoteose) */}
        <rect x="198" y="114" width="170" height="280" rx="4" fill="#f3e595" />
        <rect x="198" y="114" width="170" height="280" rx="4" fill="url(#grandstandSteps)" />
        {/* Frisas Superiores Esquerdas (espaço ampliado: largura 42 com boxes) */}
        <rect x="368" y="114" width="42" height="280" fill="#fbf2be" stroke="#c8b562" strokeWidth="1.3" />
        <line x1="389" y1="114" x2="389" y2="394" stroke="#dfd084" strokeWidth="1" />
        {upperFrisaDividers.map((fy) => (
          <line key={`ufl_${fy}`} x1="368" y1={fy} x2="410" y2={fy} stroke="#dfd084" strokeWidth="1" />
        ))}

        {/* Arquibancada Inferior Esquerda (unida, Linhas 4–5, abaixo do Recuo da Bateria) */}
        <rect x="198" y="544" width="170" height="282" rx="4" fill="#f3e595" />
        <rect x="198" y="544" width="170" height="282" rx="4" fill="url(#grandstandSteps)" />
        {/* Frisas Inferiores Esquerdas (largura 42 com boxes) */}
        <rect x="368" y="544" width="42" height="282" fill="#fbf2be" stroke="#c8b562" strokeWidth="1.3" />
        <line x1="389" y1="544" x2="389" y2="826" stroke="#dfd084" strokeWidth="1" />
        {lowerFrisaDividers.map((fy) => (
          <line key={`lfl_${fy}`} x1="368" y1={fy} x2="410" y2={fy} stroke="#dfd084" strokeWidth="1" />
        ))}
      </g>

      {/* ==================== RECUO DA BATERIA REALISTA (LINHA 3 — DEPOIS DA ARQUIBANCADA SUPERIOR) ==================== */}
      <g>
        {/* Baía profunda escavada entre a arquibancada superior e a inferior com chanfros na pista */}
        <path
          d="M 414 400 L 384 406 L 16 406 L 16 530 L 384 530 L 414 536 Z"
          fill="#f7eb9f"
          stroke="#9e8938"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Muro acústico traseiro e paredes com pilares estruturais */}
        <rect x="16" y="406" width="9" height="124" fill="#c9b45e" stroke="#9e8938" strokeWidth="1" />
        <rect x="16" y="406" width="368" height="7" fill="#dfd084" stroke="none" />
        <rect x="16" y="523" width="368" height="7" fill="#dfd084" stroke="none" />
        <g fill="#b8a34c">
          <rect x="64" y="406" width="8" height="7" />
          <rect x="136" y="406" width="8" height="7" />
          <rect x="208" y="406" width="8" height="7" />
          <rect x="280" y="406" width="8" height="7" />
          <rect x="352" y="406" width="8" height="7" />
          <rect x="64" y="523" width="8" height="7" />
          <rect x="136" y="523" width="8" height="7" />
          <rect x="208" y="523" width="8" height="7" />
          <rect x="280" y="523" width="8" height="7" />
          <rect x="352" y="523" width="8" height="7" />
        </g>

        {/* Piso interno pintado do Recuo */}
        <rect
          x="30"
          y="417"
          width="350"
          height="102"
          rx="5"
          fill="#fffbe0"
          stroke="#c8b562"
          strokeWidth="1.3"
          strokeDasharray="6 4"
        />
        <rect x="30" y="417" width="350" height="102" rx="5" fill="url(#recuoGrid)" />

        {/* Faixas curvas e setas de entrada/saída da bateria */}
        <path
          d="M 422 526 C 402 526, 392 516, 382 504"
          fill="none"
          stroke="#b8a34c"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        <path
          d="M 422 410 C 402 410, 392 420, 382 432"
          fill="none"
          stroke="#b8a34c"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        <polyline
          points="389,504 381,502 384,511"
          fill="none"
          stroke="#9e8938"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="415,406 423,410 415,414"
          fill="none"
          stroke="#9e8938"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* ==================== ARQUIBANCADAS UNIDAS + FRISAS LARGAS — LADO DIREITO ==================== */}
      <g stroke="#b8a34c" strokeWidth="1.6">
        {/* Frisas Superiores Direitas (espelho exato: largura 42 com boxes) */}
        <rect x="590" y="114" width="42" height="280" fill="#fbf2be" stroke="#c8b562" strokeWidth="1.3" />
        <line x1="611" y1="114" x2="611" y2="394" stroke="#dfd084" strokeWidth="1" />
        {upperFrisaDividers.map((fy) => (
          <line key={`ufr_${fy}`} x1="590" y1={fy} x2="632" y2={fy} stroke="#dfd084" strokeWidth="1" />
        ))}
        {/* Arquibancada Superior Direita (reta e unida, Linhas 1–2) */}
        <rect x="632" y="114" width="170" height="280" rx="4" fill="#f3e595" />
        <rect x="632" y="114" width="170" height="280" rx="4" fill="url(#grandstandSteps)" />

        {/* Área oposta ao Recuo (Linha 3 — Samba-Enredo) */}
        <rect x="590" y="404" width="212" height="128" rx="4" fill="#f7eb9f" />
        <rect
          x="600"
          y="415"
          width="192"
          height="106"
          rx="5"
          fill="#fffbe0"
          stroke="#c8b562"
          strokeWidth="1.2"
          strokeDasharray="6 4"
        />

        {/* Frisas Inferiores Direitas (espelho exato: largura 42 com boxes) */}
        <rect x="590" y="544" width="42" height="282" fill="#fbf2be" stroke="#c8b562" strokeWidth="1.3" />
        <line x1="611" y1="544" x2="611" y2="826" stroke="#dfd084" strokeWidth="1" />
        {lowerFrisaDividers.map((fy) => (
          <line key={`lfr_${fy}`} x1="590" y1={fy} x2="632" y2={fy} stroke="#dfd084" strokeWidth="1" />
        ))}
        {/* Arquibancada Inferior Direita (unida, Linhas 4–5) */}
        <rect x="632" y="544" width="170" height="282" rx="4" fill="#f3e595" />
        <rect x="632" y="544" width="170" height="282" rx="4" fill="url(#grandstandSteps)" />
      </g>

      {/* ==================== HOLOFOTES FIGURATIVOS EM TODAS AS ARQUIBANCADAS ==================== */}
      <g>
        {upperLightsY.map((ly) => (
          <React.Fragment key={`ul_${ly}`}>
            <FloodlightFixture x={202} y={ly} side="left" />
            <FloodlightFixture x={798} y={ly} side="right" />
          </React.Fragment>
        ))}
        {lowerLightsY.map((ly) => (
          <React.Fragment key={`ll_${ly}`}>
            <FloodlightFixture x={202} y={ly} side="left" />
            <FloodlightFixture x={798} y={ly} side="right" />
          </React.Fragment>
        ))}
      </g>

      {/* ==================== RÓTULOS ARQUITETÔNICOS DISCRETOS ==================== */}
      <g
        fill="#8f7a2c"
        fontFamily="system-ui, -apple-system, sans-serif"
        fontWeight="800"
        letterSpacing="1.8"
        opacity="0.72"
      >
        <text x="500" y="104" textAnchor="middle" fontSize="8.5">
          PRAÇA DA APOTEOSE
        </text>
        <text x="206" y="539" textAnchor="middle" fontSize="8.5">
          RECUO DA BATERIA
        </text>
        <text x="696" y="539" textAnchor="middle" fontSize="8.5">
          ARQUIBANCADA • SAMBA
        </text>
        <text x="91" y="678" textAnchor="middle" fontSize="8">
          FORA DO SAMBÓDROMO
        </text>
        <text
          x="389"
          y="254"
          textAnchor="middle"
          fontSize="7.5"
          opacity="0.65"
          transform="rotate(-90 389 254)"
        >
          FRISAS
        </text>
        <text
          x="611"
          y="254"
          textAnchor="middle"
          fontSize="7.5"
          opacity="0.65"
          transform="rotate(90 611 254)"
        >
          FRISAS
        </text>
        <text
          x="422"
          y="676"
          textAnchor="middle"
          fontSize="8.5"
          transform="rotate(-90 422 676)"
        >
          MARQUÊS DE SAPUCAÍ
        </text>
      </g>
    </svg>
  );
}
