import React from 'react';

export default function CardVisualizer({ selectedCard, selectedSlotConfig, isOverview }) {
  // Cores dinâmicas
  const accentColor = selectedSlotConfig?.accentColor || '#eab308';
  const badgeColor = selectedSlotConfig?.badgeColor || '#ca8a04';

  return (
    <div className="card-visualizer">
      {/* Moldura de topo com luz e badge */}
      <div className="visualizer-header">
        <div className="badge-role" style={{ backgroundColor: badgeColor }}>
          {selectedSlotConfig ? selectedSlotConfig.name : 'Visão Geral da Escola'}
        </div>
        {selectedCard && (
          <div className="rarity-pill">
            <span className="sparkle">★</span> {selectedCard.rarity}
          </div>
        )}
      </div>

      {/* Conteúdo Gráfico SVG Ilustrado */}
      <div className="visualizer-stage">
        <div className="stage-glow" style={{ background: `radial-gradient(circle, ${accentColor}33 0%, transparent 70%)` }} />
        
        {/* Renderiza arte vetorial rica de acordo com o slot/card */}
        {renderGraphic(selectedCard, selectedSlotConfig, isOverview)}

        {/* Efeito de partículas de confete animadas */}
        <div className="confetti-layer">
          <div className="confetti c1"></div>
          <div className="confetti c2"></div>
          <div className="confetti c3"></div>
          <div className="confetti c4"></div>
        </div>
      </div>

      {/* Rodapé da ilustração com selo de nota ou status */}
      <div className="visualizer-footer">
        {selectedCard ? (
          <div className="footer-card-info">
            <div className="card-artist-title">{selectedCard.title}</div>
            <div className="card-score-tag">
              <span className="score-label">NOTA DO PROFISSIONAL</span>
              <span className="score-value">{selectedCard.notaGeral.toFixed(1)}</span>
            </div>
          </div>
        ) : (
          <div className="footer-placeholder">
            <span>{selectedSlotConfig ? `Local vago: ${selectedSlotConfig.name}` : 'Selecione uma ala ou carta'}</span>
            <span className="drag-hint">Arraste uma carta da gaveta abaixo para escalar</span>
          </div>
        )}
      </div>
    </div>
  );
}

function renderGraphic(card, slot, isOverview) {
  const role = card?.role || slot?.id;

  if (role === 'carnavalesco') {
    return (
      <svg className="art-svg" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="carnGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        {/* Aura de Fundo */}
        <circle cx="160" cy="160" r="110" fill="url(#carnGrad)" opacity="0.15" />
        <circle cx="160" cy="160" r="85" stroke="url(#goldGrad)" strokeWidth="2" strokeDasharray="6 6" />

        {/* Prancheta / Moldura de Escultura */}
        <rect x="70" y="80" width="180" height="150" rx="16" fill="#1e1b4b" stroke="#a855f7" strokeWidth="3" />
        <rect x="85" y="95" width="150" height="120" rx="10" fill="#0f172a" />

        {/* Croqui de Carro Alegórico */}
        <path d="M100 185 L130 140 L160 160 L190 130 L220 185 Z" fill="url(#goldGrad)" opacity="0.8" />
        <circle cx="160" cy="130" r="18" fill="#ec4899" />
        <circle cx="160" cy="130" r="12" fill="#fbbf24" />

        {/* Máscara Carnavalesca Flutuante */}
        <g transform="translate(110, 50)">
          <path d="M0 25 C15 5 35 5 50 25 C65 5 85 5 100 25 C85 50 60 55 50 45 C40 55 15 50 0 25 Z" fill="url(#goldGrad)" stroke="#fff" strokeWidth="2" />
          <ellipse cx="28" cy="27" rx="8" ry="5" fill="#0f172a" />
          <ellipse cx="72" cy="27" rx="8" ry="5" fill="#0f172a" />
          {/* Penachos */}
          <path d="M50 5 Q50 -25 70 -35 Q55 -15 50 5" fill="#ec4899" />
          <path d="M45 5 Q35 -30 20 -40 Q40 -15 45 5" fill="#8b5cf6" />
          <path d="M55 5 Q65 -30 80 -40 Q60 -15 55 5" fill="#06b6d4" />
        </g>

        {/* Pincel Dourado */}
        <line x1="210" y1="210" x2="260" y2="260" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
        <polygon points="260,260 270,270 255,275" fill="#ec4899" />
        <circle cx="160" cy="250" r="6" fill="#fbbf24" />
      </svg>
    );
  }

  if (role === 'interprete') {
    return (
      <svg className="art-svg" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="micGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r="115" fill="url(#micGrad)" opacity="0.12" />

        {/* Ondas Sonoras Radiais */}
        <path d="M70 160 A90 90 0 0 1 250 160" stroke="#38bdf8" strokeWidth="3" strokeDasharray="8 8" opacity="0.6" />
        <path d="M95 160 A65 65 0 0 1 225 160" stroke="#60a5fa" strokeWidth="3" opacity="0.8" />
        <path d="M120 160 A40 40 0 0 1 200 160" stroke="#93c5fd" strokeWidth="4" />

        {/* Cavaquinho Silhueta de Fundo */}
        <g transform="translate(80, 70) rotate(-25)" opacity="0.4">
          <ellipse cx="60" cy="80" rx="30" ry="40" fill="#d97706" />
          <ellipse cx="60" cy="50" rx="20" ry="25" fill="#d97706" />
          <circle cx="60" cy="65" r="12" fill="#0f172a" />
          <rect x="56" y="-30" width="8" height="75" fill="#b45309" />
        </g>

        {/* Microfone Clássico Dourado & Cromado */}
        <rect x="142" y="80" width="36" height="65" rx="18" fill="#f8fafc" stroke="#38bdf8" strokeWidth="3" />
        <line x1="142" y1="95" x2="178" y2="95" stroke="#94a3b8" strokeWidth="2" />
        <line x1="142" y1="110" x2="178" y2="110" stroke="#94a3b8" strokeWidth="2" />
        <line x1="142" y1="125" x2="178" y2="125" stroke="#94a3b8" strokeWidth="2" />

        {/* Suporte do Microfone */}
        <path d="M130 115 C130 165 190 165 190 115" stroke="#cbd5e1" strokeWidth="4" fill="none" />
        <rect x="156" y="155" width="8" height="85" fill="#64748b" />
        <circle cx="160" cy="245" r="35" fill="#334155" stroke="#38bdf8" strokeWidth="3" />

        {/* Notas Musicais */}
        <text x="210" y="90" fill="#38bdf8" fontSize="28" fontWeight="bold">♪</text>
        <text x="75" y="110" fill="#fbbf24" fontSize="36" fontWeight="bold">♫</text>
        <text x="235" y="145" fill="#ec4899" fontSize="24" fontWeight="bold">♬</text>
      </svg>
    );
  }

  if (role === 'diretor_harmonia') {
    return (
      <svg className="art-svg" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="harmGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r="115" fill="url(#harmGrad)" opacity="0.12" />

        {/* Cronômetro Oficial da LIESA / Sapucaí */}
        <circle cx="160" cy="160" r="80" fill="#064e3b" stroke="#34d399" strokeWidth="6" />
        <circle cx="160" cy="160" r="68" fill="#022c22" />
        
        {/* Marcadores de Tempo */}
        <circle cx="160" cy="100" r="4" fill="#34d399" />
        <circle cx="220" cy="160" r="4" fill="#34d399" />
        <circle cx="160" cy="220" r="4" fill="#34d399" />
        <circle cx="100" cy="160" r="4" fill="#34d399" />

        {/* Ponteiro em 65 minutos (tempo de ouro) */}
        <line x1="160" y1="160" x2="195" y2="125" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        <circle cx="160" cy="160" r="8" fill="#fbbf24" />

        {/* Display Digital de Tempo */}
        <rect x="130" y="180" width="60" height="22" rx="4" fill="#064e3b" />
        <text x="160" y="196" fill="#34d399" fontSize="13" fontFamily="monospace" textAnchor="middle" fontWeight="bold">65:00</text>

        {/* Botão Superior do Cronômetro */}
        <rect x="150" y="65" width="20" height="15" fill="#34d399" rx="3" />
        <path d="M142 70 C142 55 178 55 178 70" stroke="#34d399" strokeWidth="3" fill="none" />

        {/* Apito de Diretor Dourado */}
        <g transform="translate(60, 205) rotate(15)">
          <path d="M0 10 L35 10 C45 10 55 20 55 30 C55 40 45 50 35 50 C25 50 15 40 15 30 L0 30 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
          <circle cx="35" cy="30" r="10" fill="#b45309" />
          <line x1="0" y1="20" x2="15" y2="20" stroke="#fef08a" strokeWidth="3" />
        </g>
      </svg>
    );
  }

  if (role === 'coreografo') {
    return (
      <svg className="art-svg" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="coreoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#ec4899" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r="115" fill="url(#coreoGrad)" opacity="0.12" />

        {/* Tripé / Truque Cenográfico */}
        <polygon points="160,50 90,240 230,240" fill="#2e1065" stroke="#a855f7" strokeWidth="3" />
        <polygon points="160,85 115,225 205,225" fill="#3b0764" />

        {/* Bailarinos da Comissão de Frente em Ação */}
        {/* Dançarino Central */}
        <circle cx="160" cy="120" r="12" fill="#fbbf24" />
        <path d="M160 132 L160 175 L145 205 M160 175 L175 205" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
        <path d="M135 145 Q160 135 185 145" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />

        {/* Asas e Brilho Teatral */}
        <path d="M160 135 Q210 110 240 140 Q205 170 160 150" fill="url(#coreoGrad)" opacity="0.8" />
        <path d="M160 135 Q110 110 80 140 Q115 170 160 150" fill="url(#coreoGrad)" opacity="0.8" />

        {/* Efeito Mágico de Fumaça & Estrelas */}
        <circle cx="210" cy="95" r="4" fill="#f43f5e" />
        <circle cx="110" cy="95" r="4" fill="#a855f7" />
        <circle cx="160" cy="70" r="6" fill="#fbbf24" />
        <text x="140" y="270" fill="#c084fc" fontSize="14" fontWeight="bold">COMISSÃO DE FRENTE</text>
      </svg>
    );
  }

  if (role === 'mestre_bateria') {
    return (
      <svg className="art-svg" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="drumGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r="115" fill="url(#drumGrad)" opacity="0.15" />

        {/* Surdo de Primeira Gigante */}
        <ellipse cx="160" cy="115" rx="70" ry="25" fill="#fef3c7" stroke="#d97706" strokeWidth="4" />
        <path d="M90 115 L90 205 C90 225 230 225 230 205 L230 115" fill="#78350f" stroke="#d97706" strokeWidth="4" />
        <ellipse cx="160" cy="205" rx="70" ry="20" fill="#451a03" stroke="#d97706" strokeWidth="3" />

        {/* Tirantes de Afinação do Surdo */}
        <line x1="105" y1="125" x2="105" y2="210" stroke="#fbbf24" strokeWidth="3" />
        <line x1="135" y1="135" x2="135" y2="220" stroke="#fbbf24" strokeWidth="3" />
        <line x1="160" y1="140" x2="160" y2="225" stroke="#fbbf24" strokeWidth="3" />
        <line x1="185" y1="135" x2="185" y2="220" stroke="#fbbf24" strokeWidth="3" />
        <line x1="215" y1="125" x2="215" y2="210" stroke="#fbbf24" strokeWidth="3" />

        {/* Baquetas Cruzadas Douradas */}
        <line x1="85" y1="65" x2="225" y2="185" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
        <circle cx="85" cy="65" r="14" fill="#fbbf24" stroke="#78350f" strokeWidth="2" />
        <line x1="235" y1="65" x2="95" y2="185" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" />
        <circle cx="235" cy="65" r="14" fill="#fbbf24" stroke="#78350f" strokeWidth="2" />

        {/* Tamborim Flutuante */}
        <g transform="translate(195, 175) rotate(20)">
          <ellipse cx="30" cy="20" rx="30" ry="12" fill="#38bdf8" stroke="#0284c7" strokeWidth="3" />
          <path d="M0 20 L0 35 C0 45 60 45 60 35 L60 20" fill="#0369a1" />
        </g>
      </svg>
    );
  }

  if (role === 'casal_ms_pb') {
    return (
      <svg className="art-svg" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="flagGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" />
            <stop offset="100%" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="pavilhãoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#15803d" />
          </linearGradient>
        </defs>
        <circle cx="160" cy="160" r="115" fill="url(#flagGrad)" opacity="0.15" />

        {/* Mastro da Bandeira */}
        <line x1="120" y1="50" x2="120" y2="260" stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" />
        <circle cx="120" cy="45" r="10" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />

        {/* Pavilhão Sagrado Esvoaçante */}
        <path d="M123 55 Q170 35 220 70 Q250 90 270 75 L260 165 Q220 185 180 145 Q150 160 123 140 Z" fill="url(#pavilhãoGrad)" stroke="#fbbf24" strokeWidth="3" />
        
        {/* Brasão no Pavilhão */}
        <circle cx="195" cy="110" r="22" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
        <polygon points="195,95 200,105 212,107 203,115 205,126 195,120 185,126 187,115 178,107 190,105" fill="#15803d" />

        {/* Leque do Mestre-Sala */}
        <g transform="translate(60, 160) rotate(-20)">
          <path d="M10 50 A45 45 0 0 1 70 50 Z" fill="#06b6d4" stroke="#fbbf24" strokeWidth="2" />
          <line x1="40" y1="50" x2="20" y2="20" stroke="#fef08a" strokeWidth="2" />
          <line x1="40" y1="50" x2="40" y2="10" stroke="#fef08a" strokeWidth="2" />
          <line x1="40" y1="50" x2="60" y2="20" stroke="#fef08a" strokeWidth="2" />
        </g>

        {/* Resplendor e Plumas */}
        <path d="M110 80 Q70 60 60 90 Q85 95 110 80" fill="#38bdf8" />
        <path d="M110 95 Q60 85 50 115 Q80 115 110 95" fill="#a855f7" />
      </svg>
    );
  }

  // Visão Geral / Sambódromo da Marquês de Sapucaí
  return (
    <svg className="art-svg" viewBox="0 0 320 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#0b0f19" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
      </defs>
      <rect width="320" height="320" rx="16" fill="url(#skyGrad)" />

      {/* Lua Cheia do Carnaval */}
      <circle cx="250" cy="65" r="28" fill="#fef08a" opacity="0.9" filter="drop-shadow(0 0 15px rgba(254, 240, 138, 0.6))" />

      {/* Holofotes da Passarela */}
      <polygon points="50,130 0,280 120,280" fill="#38bdf8" opacity="0.15" />
      <polygon points="270,130 200,280 320,280" fill="#fbbf24" opacity="0.15" />

      {/* Pista do Sambódromo da Marquês de Sapucaí */}
      <polygon points="40,280 120,180 200,180 280,280" fill="#334155" stroke="#fbbf24" strokeWidth="3" />
      <line x1="160" y1="180" x2="160" y2="280" stroke="#ffffff" strokeWidth="3" strokeDasharray="8 8" />

      {/* Arquibancadas e Camarotes */}
      <rect x="25" y="190" width="70" height="60" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      <rect x="225" y="190" width="70" height="60" fill="#1e293b" stroke="#475569" strokeWidth="2" />
      
      {/* Público / Pontos de Luz */}
      <circle cx="45" cy="205" r="3" fill="#fbbf24" />
      <circle cx="65" cy="215" r="3" fill="#ec4899" />
      <circle cx="75" cy="230" r="3" fill="#38bdf8" />
      <circle cx="245" cy="205" r="3" fill="#38bdf8" />
      <circle cx="265" cy="220" r="3" fill="#fbbf24" />

      {/* Letreiro Central */}
      <text x="160" y="240" fill="#fbbf24" fontSize="16" fontWeight="bold" textAnchor="middle" letterSpacing="2">PASSARELA DO SAMBA</text>
      <text x="160" y="260" fill="#94a3b8" fontSize="12" textAnchor="middle">Selecione uma posição abaixo</text>
    </svg>
  );
}
