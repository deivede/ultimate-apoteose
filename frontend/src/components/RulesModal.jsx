import React from 'react';

export default function RulesModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal-dialog">
        <div className="modal-header">
          <div className="modal-title-wrap">
            <span className="modal-icon">📜</span>
            <div>
              <h3>Manual & Regulamento da LIESA</h3>
              <p>Regras Oficiais para a Montagem da Escola de Samba</p>
            </div>
          </div>
          <button type="button" className="btn-close-modal" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body rules-content">
          <h4>Os 6 Pilares da Escola:</h4>
          <ol className="rules-list">
            <li>
              <strong>1. Carnavalesco:</strong> Responsável pela concepção do enredo, alegorias e fantasias. Define a identidade visual e o impacto estético na avenida.
            </li>
            <li>
              <strong>2. Intérprete Oficial:</strong> A voz que conduz o samba. Determina o contágio das arquibancadas e a afinação musical.
            </li>
            <li>
              <strong>3. Diretor de Harmonia:</strong> O maestro do tempo e da pista. Garante que os componentes cantem com vigor e impede buracos entre as alas.
            </li>
            <li>
              <strong>4. Coreógrafo da Comissão de Frente:</strong> O cartão de visitas da escola. Apresenta o enredo com dança teatral e efeitos cênicos surpreendentes.
            </li>
            <li>
              <strong>5. Mestre de Bateria:</strong> O comandante do coração do desfile. Rege os tamborins, caixas e surdos com bossas e paradões ousados.
            </li>
            <li>
              <strong>6. Casal de Mestre-Sala e Porta-Bandeira:</strong> A nobreza do samba. Conduzem e protegem o pavilhão sagrado com dança graciosa e cortejo respeitoso.
            </li>
          </ol>

          <h4>Como Jogar:</h4>
          <p>
            • No <strong>Computador</strong>: Clique e arraste a carta da gaveta inferior até a vaga correspondente.
            <br />
            • No <strong>Celular</strong>: Toque e arraste com o dedo até a vaga, ou toque na carta e clique no botão "Escalar no Desfile".
            <br />
            • Gerencie seu orçamento para não estourar o caixa da agremiação!
          </p>

          <div className="modal-actions-after">
            <button type="button" className="btn-action-close" onClick={onClose}>
              Entendido!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
