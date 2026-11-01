import React from 'react';

export default function CardDetails({
  selectedCard,
  selectedSlotConfig,
  isSlotEquipped,
  onEquipCard,
  onUnequipCard
}) {
  // Se nada estiver selecionado ou se for um slot vago
  if (!selectedCard) {
    if (selectedSlotConfig) {
      return (
        <div className="card-details empty-slot-view">
          <div className="slot-empty-banner">
            <span className="slot-icon-large">⚡</span>
            <h2>{selectedSlotConfig.name}</h2>
            <span className="slot-category-tag">{selectedSlotConfig.category}</span>
          </div>

          <div className="slot-details-body">
            <p className="slot-purpose-desc">{selectedSlotConfig.description}</p>
            
            <div className="impact-box">
              <h4>Quesitos Julgados por esta Posição:</h4>
              <div className="quesito-tags">
                {selectedSlotConfig.quesitos.map((q) => (
                  <span key={q} className="quesito-pill">
                    ★ {q}
                  </span>
                ))}
              </div>
            </div>

            <div className="hint-card-selection">
              <div className="hint-badge">Dica Estratégica</div>
              <p>
                Arraste uma carta de <strong>{selectedSlotConfig.name}</strong> da gaveta inferior até o espaço demarcado abaixo para montar sua escola. Profissionais com notas mais altas geram bônus de harmonia e diminuem chances de penalidades dos jurados.
              </p>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="card-details empty-general-view">
        <div className="general-status-header">
          <h2>Montagem do Desfile</h2>
          <p className="subtitle">Selecione uma posição ou profissional para inspecionar</p>
        </div>

        <div className="instructions-panel">
          <div className="instruction-step">
            <span className="step-num">1</span>
            <div>
              <strong>Escolha seus 6 Mestres</strong>
              <p>Escale Carnavalesco, Intérprete, Harmonia, Coreógrafo, Bateria e Casal de Mestre-Sala.</p>
            </div>
          </div>

          <div className="instruction-step">
            <span className="step-num">2</span>
            <div>
              <strong>Arraste e Solte</strong>
              <p>Use o mouse ou o dedo no celular para posicionar cada carta nos locais vagos.</p>
            </div>
          </div>

          <div className="instruction-step">
            <span className="step-num">3</span>
            <div>
              <strong>Maximize a Pontuação</strong>
              <p>Busque as sinergias perfeitas para alcançar os sonhados 30 notas 10 na apuração!</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Se houver uma carta selecionada
  const { attributes, impactQuesitos, specialSkill, sinergia, bio } = selectedCard;

  return (
    <div className="card-details">
      {/* Cabeçalho da Carta */}
      <div className="card-details-header">
        <div className="card-title-group">
          <span className="card-role-label">
            {selectedSlotConfig?.name || selectedCard.role.toUpperCase()}
          </span>
          <h2 className="card-artist-name">{selectedCard.name}</h2>
          <span className="card-artist-epithet">"{selectedCard.title}"</span>
        </div>

        <div className="card-quick-stats">
          <div className="stat-circle">
            <span className="stat-num">{selectedCard.notaGeral.toFixed(1)}</span>
            <span className="stat-label">NOTA</span>
          </div>
          <div className="cost-tag">
            <span>R$ {selectedCard.cost.toLocaleString('pt-BR')}</span>
          </div>
        </div>
      </div>

      <div className="details-scrollable">
        {/* Atributos Principais com Barras */}
        <div className="section-block">
          <h3 className="section-title">
            <span>📊</span> Atributos Técnicos
          </h3>
          <div className="attributes-grid">
            {Object.entries(attributes).map(([attrKey, attrVal]) => (
              <div key={attrKey} className="attribute-row">
                <div className="attribute-info">
                  <span className="attr-name">{formatAttributeName(attrKey)}</span>
                  <span className="attr-val">{attrVal}</span>
                </div>
                <div className="attr-bar-bg">
                  <div
                    className="attr-bar-fill"
                    style={{
                      width: `${attrVal}%`,
                      backgroundColor: getAttrColor(attrVal)
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Impacto Direto nos Quesitos */}
        <div className="section-block">
          <h3 className="section-title">
            <span>🎯</span> Bônus nos Quesitos Oficiais
          </h3>
          <div className="quesito-bonus-list">
            {Object.entries(impactQuesitos).map(([quesito, bonus]) => (
              <div key={quesito} className="bonus-chip">
                <span className="quesito-name">{quesito}</span>
                <span className="quesito-value">{bonus}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Habilidade Especial e Sinergia */}
        <div className="section-block special-skills">
          <div className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">✨</span>
              <strong>Efeito de Pista</strong>
            </div>
            <p className="skill-text">{specialSkill}</p>
          </div>

          {sinergia && (
            <div className="synergy-card">
              <div className="skill-header">
                <span className="skill-icon">🔗</span>
                <strong>Sinergia de Escola</strong>
              </div>
              <p className="skill-text">{sinergia}</p>
            </div>
          )}
        </div>

        {/* Biografia / Lore */}
        {bio && (
          <div className="section-block lore-block">
            <h3 className="section-title">
              <span>📜</span> Trajetória no Samba
            </h3>
            <p className="bio-text">"{bio}"</p>
          </div>
        )}
      </div>

      {/* Ações da Carta */}
      <div className="card-actions-bar">
        {isSlotEquipped ? (
          <button
            type="button"
            className="btn-action unequip"
            onClick={() => onUnequipCard(selectedCard.role)}
          >
            <span>✕</span> Desescalar da Escola
          </button>
        ) : (
          <button
            type="button"
            className="btn-action equip"
            onClick={() => onEquipCard(selectedCard)}
          >
            <span>✓</span> Escalar no Desfile
          </button>
        )}
      </div>
    </div>
  );
}

function formatAttributeName(key) {
  const map = {
    criatividade: 'Criatividade',
    luxo: 'Luxo e Riqueza',
    acabamento: 'Acabamento',
    pontualidade: 'Pontualidade de Entrega',
    potenciaVocal: 'Potência Vocal',
    afinado: 'Afinação',
    carisma: 'Carisma com a Sapucaí',
    folegoPista: 'Fôlego de Desfile',
    disciplina: 'Disciplina de Pista',
    cantoDasAlas: 'Canto das Alas',
    controleCronometro: 'Controle de Tempo',
    lideranca: 'Liderança',
    impactoVisual: 'Impacto Visual',
    precisaoTecnica: 'Precisão Coreográfica',
    originalidade: 'Originalidade',
    efeitoSurpresa: 'Efeito Surpresa / Truque',
    cadencia: 'Cadência e Firmeza',
    ousadiaBossas: 'Ousadia nas Bossas',
    afinacaoSurdos: 'Afinação dos Surdos',
    firmezaDirecao: 'Comando de Ritmistas',
    sincronismo: 'Sincronismo do Casal',
    posturaElegancia: 'Elegância e Nobreza',
    giroBandeira: 'Desfraldamento do Pavilhão',
    cumplicidade: 'Cumplicidade e Harmonia'
  };
  return map[key] || key;
}

function getAttrColor(val) {
  if (val >= 98) return '#10b981'; // esmeralda
  if (val >= 94) return '#3b82f6'; // safira
  if (val >= 90) return '#f59e0b'; // dourado
  return '#ec4899'; // magenta
}
