import React, { useState } from 'react';

/**
 * Página inicial do jogo Ultimate Apoteose com login de teste e inscrição de novos jogadores.
 * Mantém um acesso discreto ao Modo Teste (sorteio livre) apenas para testes.
 */
export default function LoginScreen({ onAuthSuccess, onEnterTestMode }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [username, setUsername] = useState('jogador');
  const [password, setPassword] = useState('1234');
  const [nomeExibicao, setNomeExibicao] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload =
        mode === 'login'
          ? { username: username.trim(), password }
          : {
              username: username.trim(),
              password,
              nomeExibicao: (nomeExibicao || username).trim()
            };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setErrorMsg(data.error || 'Não foi possível concluir o acesso.');
        return;
      }

      onAuthSuccess(data);
    } catch {
      setErrorMsg('Falha na conexão com o servidor. Verifique se o backend Flask está ativo.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="login-page-shell">
      <div className="login-hero-card">
        <div className="login-brand-header">
          <div className="login-crest-badge">🎭</div>
          <h1 className="login-title">ULTIMATE APOTEOSE</h1>
          <p className="login-subtitle">
            Monte sua escola de samba, gerencie seu depósito de cartas e dispute a apuração na Sapucaí.
          </p>
        </div>

        {/* Alternador Login / Inscrição */}
        <div className="login-mode-tabs">
          <button
            type="button"
            className={`login-mode-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => {
              setMode('login');
              setErrorMsg('');
            }}
          >
            🔑 Entrar
          </button>
          <button
            type="button"
            className={`login-mode-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => {
              setMode('register');
              setUsername('');
              setPassword('');
              setNomeExibicao('');
              setErrorMsg('');
            }}
          >
            📝 Nova Inscrição
          </button>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {mode === 'register' && (
            <label className="login-field">
              <span>Nome de Exibição</span>
              <input
                type="text"
                value={nomeExibicao}
                onChange={(e) => setNomeExibicao(e.target.value)}
                placeholder="Ex: Mestre da Sapucaí"
                autoComplete="name"
              />
            </label>
          )}

          <label className="login-field">
            <span>Usuário</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Digite seu usuário"
              required
              autoComplete="username"
            />
          </label>

          <label className="login-field">
            <span>Senha</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Digite sua senha"
              required
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
          </label>

          {errorMsg && <div className="login-error-box">🚫 {errorMsg}</div>}

          <button type="submit" className="btn-login-submit" disabled={submitting}>
            {submitting
              ? '⏳ Acessando...'
              : mode === 'login'
              ? '🚪 Entrar no Depósito de Cartas'
              : '🎁 Inscrever-se e Receber Pacote Inicial'}
          </button>
        </form>

        {mode === 'login' && (
          <div className="login-test-hint">
            <span>Conta de teste pré-preenchida:</span>{' '}
            <strong>jogador</strong> / <strong>1234</strong>
          </div>
        )}

        <div className="login-footer-divider">
          <button
            type="button"
            className="btn-test-mode-link"
            onClick={onEnterTestMode}
            title="Acessar o modo antigo de sorteio livre apenas para testes"
          >
            🧪 Abrir Modo Teste (Sorteio Livre)
          </button>
        </div>
      </div>
    </div>
  );
}
