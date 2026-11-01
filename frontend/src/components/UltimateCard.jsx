import React, { useState, useRef } from 'react';

export default function UltimateCard({
  card,
  size = 'medium', // 'small', 'medium', 'large'
  interactive = true,
  onClick,
  isSelected = false
}) {
  const cardRef = useRef(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  if (!card) return null;

  const handleMouseMove = (e) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    setRotate({ x: rotateX, y: rotateY });
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.35
    });
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setRotate({ x: 0, y: 0 });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      className={`ea-card-wrapper size-${size} ${isSelected ? 'is-selected' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onClick && onClick(card)}
      style={{
        transform: `perspective(900px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`
      }}
    >
      <div className={`ea-card type-${card.cardType}`}>
        {/* Camada Holográfica de Brilho Dinâmico */}
        <div
          className="ea-card-glare"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255, 255, 255, 0.8) 0%, rgba(255, 255, 255, 0) 65%)`,
            opacity: glare.opacity
          }}
        />

        {/* Moldura Superior e Fundo Decorativo */}
        <div className="ea-card-bg-pattern" />

        {/* Canto Superior Esquerdo: OVR, POS, PAÍS, CLUBE */}
        <div className="ea-card-left-column">
          <span className="ea-ovr">{card.rating}</span>
          <span className="ea-pos">{card.position}</span>
          <span className="ea-nation" title="Brasil">
            {card.nation}
          </span>
          <div
            className="ea-school-crest"
            style={{ backgroundColor: card.schoolCrestColor || '#eab308' }}
            title={card.schoolName}
          >
            <span>⚜</span>
          </div>
        </div>

        {/* Arte Central / Retrato do Sambista */}
        <div className="ea-card-art-stage">
          <div className="ea-card-avatar-wrap">
            {renderAvatarIllustration(card.avatarSvgType, card.role)}
          </div>
        </div>

        {/* Placa do Nome do Jogador */}
        <div className="ea-card-name-plate">
          <span className="ea-player-name">{card.cardName}</span>
        </div>

        {/* Linha Divisória Metálica */}
        <div className="ea-card-divider">
          <div className="ea-divider-line"></div>
          <div className="ea-divider-gem">◆</div>
          <div className="ea-divider-line"></div>
        </div>

        {/* Grid dos 6 Atributos Estilo FUT */}
        <div className="ea-card-stats-grid">
          {card.stats.map((stat) => (
            <div key={stat.label} className="ea-stat-cell">
              <span className="ea-stat-val">{stat.val}</span>
              <span className="ea-stat-lbl">{stat.label}</span>
            </div>
          ))}
        </div>

        {/* Barra Inferior com PlayStyle+ e Química */}
        <div className="ea-card-footer">
          {card.playStyle && (
            <div className="ea-playstyle-badge" title={card.playStyleDesc}>
              <span className="ea-ps-icon">★</span>
              <span className="ea-ps-text">{card.playStyle}</span>
            </div>
          )}

          <div className="ea-chem-diamonds" title={`Química: ${card.chemistry}/3`}>
            {[1, 2, 3].map((diamond) => (
              <span
                key={diamond}
                className={`ea-diamond ${diamond <= card.chemistry ? 'active' : ''}`}
              >
                ◆
              </span>
            ))}
          </div>
        </div>

        {/* Selo da Raridade no Topo */}
        <div className="ea-card-rarity-tag">{card.rarityLabel}</div>
      </div>
    </div>
  );
}

function renderAvatarIllustration(avatarType, role) {
  switch (role) {
    case 'carnavalesco':
      return (
        <svg viewBox="0 0 160 160" className="ea-svg-render">
          <circle cx="80" cy="80" r="60" fill="url(#carnFUTGrad)" opacity="0.3" />
          <path d="M40 70 Q80 20 120 70 Q80 120 40 70 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="3" />
          <circle cx="65" cy="70" r="7" fill="#0f172a" />
          <circle cx="95" cy="70" r="7" fill="#0f172a" />
          <path d="M80 35 Q80 -5 100 -15" stroke="#ec4899" strokeWidth="5" strokeLinecap="round" />
          <path d="M75 35 Q65 -5 50 -15" stroke="#8b5cf6" strokeWidth="5" strokeLinecap="round" />
          <path d="M85 35 Q95 -5 110 -10" stroke="#06b6d4" strokeWidth="5" strokeLinecap="round" />
          <line x1="100" y1="90" x2="135" y2="125" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round" />
        </svg>
      );
    case 'interprete':
      return (
        <svg viewBox="0 0 160 160" className="ea-svg-render">
          <circle cx="80" cy="80" r="60" fill="#38bdf8" opacity="0.2" />
          <rect x="66" y="35" width="28" height="50" rx="14" fill="#f8fafc" stroke="#38bdf8" strokeWidth="3" />
          <path d="M58 60 C58 95 102 95 102 60" stroke="#94a3b8" strokeWidth="4" fill="none" />
          <rect x="76" y="90" width="8" height="50" fill="#64748b" />
          <circle cx="80" cy="140" r="22" fill="#334155" stroke="#38bdf8" strokeWidth="2" />
          <text x="110" y="50" fill="#38bdf8" fontSize="22" fontWeight="bold">♫</text>
          <text x="35" y="65" fill="#fbbf24" fontSize="20" fontWeight="bold">♪</text>
        </svg>
      );
    case 'diretor_harmonia':
      return (
        <svg viewBox="0 0 160 160" className="ea-svg-render">
          <circle cx="80" cy="80" r="55" fill="#064e3b" stroke="#34d399" strokeWidth="4" />
          <circle cx="80" cy="80" r="45" fill="#022c22" />
          <line x1="80" y1="80" x2="105" y2="55" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <circle cx="80" cy="80" r="6" fill="#fbbf24" />
          <rect x="72" y="16" width="16" height="12" fill="#34d399" rx="2" />
          <path d="M68 20 C68 8 92 8 92 20" stroke="#34d399" strokeWidth="2" fill="none" />
          <text x="80" y="105" fill="#34d399" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold">65:00</text>
        </svg>
      );
    case 'coreografo':
      return (
        <svg viewBox="0 0 160 160" className="ea-svg-render">
          <circle cx="80" cy="80" r="60" fill="#8b5cf6" opacity="0.25" />
          <circle cx="80" cy="50" r="11" fill="#fbbf24" />
          <path d="M80 62 L80 100 L68 128 M80 100 L92 128" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <path d="M60 76 Q80 66 100 76" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <path d="M80 65 Q115 45 135 65 Q110 85 80 75" fill="#a855f7" opacity="0.8" />
          <path d="M80 65 Q45 45 25 65 Q50 85 80 75" fill="#ec4899" opacity="0.8" />
          <circle cx="115" cy="40" r="4" fill="#f43f5e" />
        </svg>
      );
    case 'mestre_bateria':
      return (
        <svg viewBox="0 0 160 160" className="ea-svg-render">
          <circle cx="80" cy="80" r="60" fill="#f59e0b" opacity="0.25" />
          <ellipse cx="80" cy="65" rx="42" ry="16" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
          <path d="M38 65 L38 115 C38 130 122 130 122 115 L122 65" fill="#78350f" stroke="#d97706" strokeWidth="3" />
          <line x1="48" y1="70" x2="48" y2="120" stroke="#fbbf24" strokeWidth="2" />
          <line x1="80" y1="75" x2="80" y2="125" stroke="#fbbf24" strokeWidth="2" />
          <line x1="112" y1="70" x2="112" y2="120" stroke="#fbbf24" strokeWidth="2" />
          <line x1="35" y1="35" x2="125" y2="115" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
          <line x1="125" y1="35" x2="35" y2="115" stroke="#f59e0b" strokeWidth="5" strokeLinecap="round" />
        </svg>
      );
    case 'casal_ms_pb':
      return (
        <svg viewBox="0 0 160 160" className="ea-svg-render">
          <circle cx="80" cy="80" r="60" fill="#06b6d4" opacity="0.25" />
          <line x1="60" y1="20" x2="60" y2="140" stroke="#fbbf24" strokeWidth="4" strokeLinecap="round" />
          <path d="M62 25 Q95 10 130 35 Q145 50 140 70 L130 100 Q95 80 62 85 Z" fill="#10b981" stroke="#fbbf24" strokeWidth="2" />
          <circle cx="102" cy="55" r="14" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
          <path d="M25 100 A25 25 0 0 1 60 100 Z" fill="#06b6d4" stroke="#fbbf24" strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 160 160" className="ea-svg-render">
          <circle cx="80" cy="80" r="50" fill="#fbbf24" />
          <text x="80" y="90" fontSize="30" textAnchor="middle">🎭</text>
        </svg>
      );
  }
}
