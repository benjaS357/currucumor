'use client';

import RunawayButton from './RunawayButton';

export default function Invite({ onYes }) {
  return (
    <div className="card invite-card">
      <div className="big-emoji">🌸</div>
      <h1 className="title invite-title">¿Quieres salir conmigo?</h1>
      <p className="subtitle">Tengo algo especial planeado para nosotros 🥰</p>
      <div className="ask-buttons">
        <button type="button" className="btn-yes" onClick={onYes}>¡Sí quiero! 💕</button>
        <RunawayButton>No 😬</RunawayButton>
      </div>
    </div>
  );
}
