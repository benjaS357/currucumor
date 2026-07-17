'use client';

import { useEffect, useState } from 'react';

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio',
  'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

const ACTIVIDADES = [
  { emoji: '🎬', label: 'Cine' },
  { emoji: '🚶', label: 'Caminar y hablar' },
  { emoji: '🎢', label: 'Parque' },
  { emoji: '🎨', label: 'Algo artístico' },
  { emoji: '🎮', label: 'Arcade / juegos' },
  { emoji: '☕', label: 'Café tranqui' },
];
const COMIDAS = [
  { emoji: '🍕', label: 'Pizza' },
  { emoji: '🍣', label: 'Sushi' },
  { emoji: '🌮', label: 'Tacos' },
  { emoji: '🍔', label: 'Hamburguesas' },
  { emoji: '🍝', label: 'Pasta' },
  { emoji: '🍦', label: 'Postres / helado' },
];

// próximos 12 sábados desde hoy en adelante
function calcularSabados() {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);
  const d = new Date(hoy);
  d.setDate(d.getDate() + ((6 - d.getDay() + 7) % 7)); // 6 = sábado
  const out = [];
  for (let i = 0; i < 12; i++) {
    const f = new Date(d);
    f.setDate(d.getDate() + i * 7);
    out.push(`Sábado ${f.getDate()} de ${MESES[f.getMonth()]} de ${f.getFullYear()}`);
  }
  return out;
}

function estallidoCorazones(el) {
  const rect = el.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  const emojis = ['💖', '💕', '💗', '🩷', '✨', '💞'];
  const N = 16;
  for (let i = 0; i < N; i++) {
    const h = document.createElement('div');
    h.className = 'pop-heart';
    h.textContent = emojis[i % emojis.length];
    h.style.left = cx + 'px';
    h.style.top = cy + 'px';
    const angle = (Math.PI * 2 * i) / N + Math.random() * 0.5;
    const dist = 70 + Math.random() * 90;
    h.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
    h.style.setProperty('--dy', (Math.sin(angle) * dist - 40) + 'px');
    h.style.fontSize = (16 + Math.random() * 16) + 'px';
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 1100);
  }
}

const OUT = { 1: 'out-up', 2: 'out-spin', 3: 'out-shrink' };

export default function DatePlanner() {
  const [step, setStep] = useState(1);
  const [entering, setEntering] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [sel, setSel] = useState({ dia: '', actividad: '', comida: '' });
  const [sabados, setSabados] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => { setSabados(calcularSabados()); }, []);

  // animación de entrada de cada isla, luego vuelve a flotar
  useEffect(() => {
    if (step > 3) return;
    setEntering(true);
    const t = setTimeout(() => setEntering(false), 650);
    return () => clearTimeout(t);
  }, [step]);

  function avanzar(next) {
    setLeaving(true);
    setTimeout(() => { setLeaving(false); setStep(next); }, 550);
  }

  function elegirDia(e) {
    const dia = e.target.value;
    if (!dia) return;
    setSel((s) => ({ ...s, dia }));
    setTimeout(() => avanzar(2), 350);
  }
  function elegirActividad(item) {
    setSel((s) => ({ ...s, actividad: `${item.emoji} ${item.label}` }));
    setTimeout(() => avanzar(3), 450);
  }
  function elegirComida(item) {
    setSel((s) => ({ ...s, comida: `${item.emoji} ${item.label}` }));
    setTimeout(() => avanzar(4), 450);
  }

  const mensaje =
`Holaa 🥰 quiero salir contigo en nuestro date:

🗓️ Cuándo: ${sel.dia}
🎉 Qué haremos: ${sel.actividad}
🍽️ Qué comeremos: ${sel.comida}

¿Te animas? 💕`;

  async function copiar(e) {
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(mensaje);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = mensaje;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      ta.remove();
    }
    setCopied(true);
    estallidoCorazones(btn);
    setTimeout(() => setCopied(false), 2200);
  }

  const islandClass = `island ${entering ? 'entering' : ''} ${leaving ? 'leaving ' + OUT[step] : ''}`;

  return (
    <div className="islands">
      <h1 className="title islands-title">Planeemos nuestro date <span className="heart-pop">💕</span></h1>

      {step === 1 && (
        <section className={islandClass}>
          <div className="island-badge">1</div>
          <h2>¿Qué sábado te queda bien?</h2>
          <p className="hint">Solo sábados, de aquí en adelante ✨</p>
          <select className="field" defaultValue="" onChange={elegirDia}>
            <option value="" disabled>Elige un sábado…</option>
            {sabados.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </section>
      )}

      {step === 2 && (
        <section className={islandClass}>
          <div className="island-badge">2</div>
          <h2>¿Qué hacemos?</h2>
          <div className="options">
            {ACTIVIDADES.map((item) => (
              <div
                key={item.label}
                className={`opt ${sel.actividad === `${item.emoji} ${item.label}` ? 'selected' : ''}`}
                onClick={() => elegirActividad(item)}
              >
                <span className="emoji">{item.emoji}</span>
                <span className="label">{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {step === 3 && (
        <section className={islandClass}>
          <div className="island-badge">3</div>
          <h2>¿Qué comemos?</h2>
          <div className="options">
            {COMIDAS.map((item) => (
              <div
                key={item.label}
                className={`opt ${sel.comida === `${item.emoji} ${item.label}` ? 'selected' : ''}`}
                onClick={() => elegirComida(item)}
              >
                <span className="emoji">{item.emoji}</span>
                <span className="label">{item.label}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {step === 4 && (
        <div className="result">
          <p className="result-label">Copia esto y envíamelo 👇</p>
          <div className={`message-box ${copied ? 'copied-flash' : ''}`}>{mensaje}</div>
          <button type="button" className={`btn-secondary ${copied ? 'copied-pop' : ''}`} onClick={copiar}>
            {copied ? '✅ ¡Copiado! Envíamelo' : '📋 Copiar mensaje'}
          </button>
        </div>
      )}
    </div>
  );
}
