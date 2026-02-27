import React, { useState } from 'react';
import './App.css';

function App() {
  const [status, setStatus] = useState('invite'); // 'invite' | 'confirmed'

  const handleConfirm = () => {
    setStatus('confirmed');
  };

  const handleDeny = (e) => {
    // Easter egg: Tenta clickar mas não consegue
    e.preventDefault();
    alert("-ops! Esse botão está com problema. Só aceitamos SIM! 🥃");
  };

  return (
    <div className="app-container">
      <div className="content-card">
        
        {/* HEADER DA FESTA */}
        <header className="header">
          <div className="date-badge">
            <span>14</span>
            <span>MARÇO</span>
          </div>
          <h1>ANIVERSÁRIO DO <span className="highlight">Caiky</span></h1>
          <p className="subtitle">🎉Cada convidado paga um shot para o aniversariante 🎉</p>
        </header>

        {/* INFORMAÇÕES */}
        {status === 'invite' ? (
          <div className="info-section">
            <p className="vibe-text">
              Convido você para comemorar meu aniversário
            </p>

            <div className="details">
              <div className="detail-item">
                <span className="icon">📍</span>
                <p>Bar Teodoro - Av generalissimo Deodoro</p>
              </div>
              <div className="detail-item">
                <span className="icon">⏰</span>
                <p>A partir das 19:30</p>
              </div>
              <div className="detail-item">
                <span className="icon">🍻 </span>
                <p> Cerveja não vai faltar</p>
              </div>
            </div>

            <div className="age-warning">
              ⚠️ After na  pulse club
            </div>

            {/* BOTÕES DE RESPOSTA */}
            <div className="actions">
              <button 
                className="btn-yes" 
                onClick={handleConfirm}
              >
                EU VOU! 🥃
              </button>

              <button 
                className="btn-no" 
                disabled 
                onClick={handleDeny}
                title="Essa opção foi desabilitada pelo organizador"
              >
                NÃO VOU (Indisponível)
              </button>
            </div>
            
            <p className="disclaimer">* Não aceitamos não.</p>
          </div>
        ) : (
          /* TELA DE CONFIRMAÇÃO */
          <div className="success-section animate__animated animate__fadeIn">
            <h2>🎉 PRESENÇA CONFIRMADA! 🎉</h2>
            <p className="success-msg">
              Aí sim! Já vai preparando o fígado.<br/>
              Traga sua própria cadeira e o baldinho.
            </p>
            <div className="party-icons">
              🥃 🍻 🔥 💃
            </div>
            <button className="btn-reset" onClick={() => setStatus('invite')}>
              Tchau, eu desisti.
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;