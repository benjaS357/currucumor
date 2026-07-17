'use client';

import { useState } from 'react';

// Clave: 5 / 6 / 2026 a las 6:34 PM
const CLAVE = { dia: '5', mes: '6', anio: '2026', hora: '6', min: '34', period: 'PM' };

const rango = (from, to, pad = false) => {
  const out = [];
  for (let i = from; i <= to; i++) {
    out.push({ value: String(i), label: pad ? String(i).padStart(2, '0') : String(i) });
  }
  return out;
};

const DIAS = rango(1, 31);
const MESES = rango(1, 12);
const ANIOS = rango(2026, 2030);
const HORAS = rango(1, 12);
const MINS = rango(0, 59, true);

export default function LockScreen({ onUnlock, onBack }) {
  const [v, setV] = useState({ dia: '1', mes: '1', anio: '2026', hora: '1', min: '00', period: 'AM' });
  const [error, setError] = useState(false);

  const set = (k) => (e) => setV((s) => ({ ...s, [k]: e.target.value }));

  function entrar() {
    const ok = Object.keys(CLAVE).every((k) => v[k] === CLAVE[k]);
    if (ok) {
      setError(false);
      onUnlock();
    } else {
      setError(false);
      // reinicia la animación de error
      requestAnimationFrame(() => setError(true));
    }
  }

  return (
    <div className="card">
      <h1 className="title">Espacio secreto 🔐</h1>
      <p className="subtitle">
        Para entrar tienes que adivinar <em>la fecha y hora</em> exacta…
        <br />(piensa en un momento muy especial 😉)
      </p>

      <div className="lock-grid">
        <div className="lock-field">
          <label>Día</label>
          <select className="field" value={v.dia} onChange={set('dia')}>
            {DIAS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="lock-field">
          <label>Mes</label>
          <select className="field" value={v.mes} onChange={set('mes')}>
            {MESES.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="lock-field">
          <label>Año</label>
          <select className="field" value={v.anio} onChange={set('anio')}>
            {ANIOS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="lock-field">
          <label>Hora</label>
          <select className="field" value={v.hora} onChange={set('hora')}>
            {HORAS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="lock-field">
          <label>Minuto</label>
          <select className="field" value={v.min} onChange={set('min')}>
            {MINS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </div>
        <div className="lock-field">
          <label>AM / PM</label>
          <select className="field" value={v.period} onChange={set('period')}>
            <option value="AM">AM</option>
            <option value="PM">PM</option>
          </select>
        </div>
      </div>

      <button type="button" className="btn-primary" onClick={entrar}>Entrar 💗</button>
      {error && <p className="error" key={Math.random()}>Mmm… esa no es 🙈 Inténtalo otra vez</p>}
      <button type="button" className="back-link" onClick={onBack}>← Volver</button>
    </div>
  );
}
