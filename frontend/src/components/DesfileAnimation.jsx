import React, { useState, useEffect, useMemo, useRef } from 'react';
import { getSchoolSlug } from './SchoolLogoCSS';
import SambodromoCanvas from './SambodromoCanvas';
import { SCHOOL_PALETTES, buildCommentaryTimeline } from '../utils/desfileNarracao';

export default function DesfileAnimation({ playerResult, onFinishToApuracao, onClose }) {
  const [progress, setProgress] = useState(0);
  const [speedMultiplier, setSpeedMultiplier] = useState(1);
  const chatEndRef = useRef(null);

  const schoolName = playerResult?.escolaNome || 'Sua Escola';
  const slug = getSchoolSlug(schoolName);
  const palette = SCHOOL_PALETTES[slug] || SCHOOL_PALETTES['default-escola'];
  const isFinished = progress >= 100;

  const commentaryEvents = useMemo(
    () => buildCommentaryTimeline(playerResult),
    [playerResult]
  );

  // Animação suave e cadenciada do desfile (0 -> 100%)
  useEffect(() => {
    if (isFinished) return;

    const tickMs = 50;
    // Em 1x leva ~38 segundos para a escola evoluir pela Marquês de Sapucaí
    const increment = (100 / (38000 / tickMs)) * speedMultiplier;

    const timer = setInterval(() => {
      setProgress((prev) => Math.min(100, prev + increment));
    }, tickMs);

    return () => clearInterval(timer);
  }, [isFinished, speedMultiplier]);

  const visibleMessages = useMemo(
    () => commentaryEvents.filter((ev) => progress >= ev.at),
    [commentaryEvents, progress]
  );

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [visibleMessages.length]);

  return (
    <div className="desfile-stage-wrapper">
      <div className="desfile-top-bar">
        <div className="desfile-title-group">
          <span className="desfile-live-dot" />
          <span className="desfile-live-badge">AO VIVO NA SAPUCAÍ</span>
          <h2 className="desfile-school-heading">{schoolName}</h2>
        </div>

        <div className="desfile-top-controls">
          <button
            type="button"
            className={`desfile-speed-btn ${speedMultiplier === 1 ? 'active' : ''}`}
            onClick={() => setSpeedMultiplier(1)}
          >
            1x
          </button>
          <button
            type="button"
            className={`desfile-speed-btn ${speedMultiplier === 2.5 ? 'active' : ''}`}
            onClick={() => setSpeedMultiplier(2.5)}
          >
            2.5x ⚡
          </button>
          {!isFinished && (
            <button
              type="button"
              className="desfile-skip-btn"
              onClick={() => setProgress(100)}
            >
              ⏭ Finalizar Desfile
            </button>
          )}
          <button type="button" className="tv-close-btn" onClick={onClose} title="Fechar">
            ✕
          </button>
        </div>
      </div>

      <div className="desfile-split-body">
        <div className="desfile-avenue-panel">
          <SambodromoCanvas palette={palette} progress={progress} />

          <div className="desfile-progress-footer">
            <span className="desfile-progress-label">
              {isFinished ? '🏁 Desfile Concluído na Apoteose!' : '🥁 Escola evoluindo na avenida...'}
            </span>
            <div className="desfile-progress-track">
              <div
                className="desfile-progress-fill"
                style={{ width: `${Math.min(100, progress)}%` }}
              />
            </div>
            <span className="desfile-progress-pct">{Math.round(progress)}%</span>
          </div>
        </div>

        <aside className="desfile-commentary-panel">
          <div className="commentary-header">
            <span className="commentary-mic-icon">🎙️</span>
            <div>
              <h3>Comentários da Avenida</h3>
              <span>Transmissão direta da Sapucaí</span>
            </div>
          </div>

          <div className="commentary-messages-feed">
            {visibleMessages.map((msg, idx) => (
              <div key={idx} className="commentary-bubble">
                <p className="bubble-text">{msg.text}</p>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>

          <div className="commentary-footer">
            {isFinished ? (
              <button
                type="button"
                className="btn-go-to-apuracao"
                onClick={onFinishToApuracao}
              >
                🏆 Seguir para a Apuração na TV →
              </button>
            ) : (
              <div className="commentary-waiting-hint">
                Aguarde a escola cruzar a Apoteose para abrir os envelopes...
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
