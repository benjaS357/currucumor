'use client';

import RunawayButton from './RunawayButton';

export default function Ask({ onYes }) {
  return (
    <div className="card ask-card">
      <div className="big-emoji">🥺</div>
      <h1 className="title ask-title">¿Quieres ser mi novia?</h1>
      <div className="ask-buttons">
        <button type="button" className="btn-yes" onClick={onYes}>¡Sí! 💖</button>
        <RunawayButton>No 😅</RunawayButton>
      </div>
    </div>
  );
}
