import React from 'react';

export default function TopNavigation({
  school,
  remainingBudget,
  totalScore,
  equippedCount,
  totalSlots,
  onOpenRules,
  onStartDesfile,
  onResetFormation,
  onOpenUltimateTeam
}) {
  const isComplete = equippedCount === totalSlots;

  return (
    <header className="top-navigation">
      {/* Lado Esquerdo: Identidade da Escola */}
      <div className="nav-brand">
        <div className="brand-crest">
          <span className="crest-symbol">⚜</span>
        </div>
        <div className="brand-info">
          <h1 className="school-title">{school.nome}</h1>
          <div className="school-meta">
            <span className="badge-league">{school.prestígio}</span>
            <span className="dot-separator">•</span>
            <span className="meta-colors">{school.cores}</span>
          </div>
        </div>
      </div>

      {/* Centro: Recursos e Indicadores do Jogo */}
      <div className="nav-stats">
        {/* Orçamento */}
        <div className="stat-pill budget">
          <span className="pill-icon">💰</span>
          <div className="pill-content">
            <span className="stat-caption">ORÇAMENTO</span>
            <span className="stat-value">R$ {remainingBudget.toLocaleString('pt-BR')}</span>
          </div>
        </div>

        {/* Comunidade */}
        <div className="stat-pill community">
          <span className="pill-icon">🥁</span>
          <div className="pill-content">
            <span className="stat-caption">COMUNIDADE</span>
            <span className="stat-value">{school.comunidade}%</span>
          </div>
        </div>

        {/* Média / Nota Geral Estimada */}
        <div className="stat-pill score">
          <span className="pill-icon">🏆</span>
          <div className="pill-content">
            <span className="stat-caption">NOTA ESTIMADA</span>
            <span className="stat-value score-highlight">
              {equippedCount > 0 ? (totalScore / equippedCount).toFixed(2) : '---'}
            </span>
          </div>
        </div>

        {/* Vagas Preenchidas */}
        <div className="stat-pill slots-progress">
          <span className="pill-icon">🎭</span>
          <div className="pill-content">
            <span className="stat-caption">ESCALAÇÃO</span>
            <span className="stat-value">
              {equippedCount}/{totalSlots}
            </span>
          </div>
        </div>
      </div>

      {/* Lado Direito: Ações Gerais e Avanço para o Desfile */}
      <div className="nav-actions">
        <button
          type="button"
          className="btn-nav-outline ea-mode-btn"
          title="Ver as cartas em estilo EA FC Ultimate Team"
          onClick={onOpenUltimateTeam}
        >
          <span className="ea-tag-icon">⚽</span>
          <span className="btn-text">Modo EA FC</span>
        </button>

        <button
          type="button"
          className="btn-nav-outline"
          title="Ver Regulamento e Pontuações"
          onClick={onOpenRules}
        >
          <span>📜</span> <span className="btn-text">Regras</span>
        </button>

        <button
          type="button"
          className="btn-nav-outline reset-btn"
          title="Limpar todos os slots"
          onClick={onResetFormation}
        >
          <span>↺</span> <span className="btn-text">Limpar</span>
        </button>

        <button
          type="button"
          className={`btn-nav-primary ${isComplete ? 'ready-pulse' : 'incomplete'}`}
          onClick={onStartDesfile}
        >
          <span>✨</span>
          <span className="btn-text">
            {isComplete ? 'Desfilar na Sapucaí!' : 'Desfile (Em Aberto)'}
          </span>
        </button>
      </div>
    </header>
  );
}
