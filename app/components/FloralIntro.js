'use client';

import { useEffect, useState } from 'react';
import Flower from './Flower';

const TIPOS = ['cerezo', 'margarita', 'rosa'];
const PALETAS = [
  { p: '#ff8fab', c: '#ffd166' },
  { p: '#ff6b9d', c: '#ffe08a' },
  { p: '#ffffff', c: '#ffd166' },
  { p: '#e8497a', c: '#ffe08a' },
  { p: '#ffa6c1', c: '#fff3b0' },
  { p: '#d8a7e0', c: '#ffe08a' },
];

function buildFlowers() {
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  // menos flores (más grandes) en móvil para que cargue rápido sin dejar huecos
  const COLS = isMobile ? 6 : 8;
  const ROWS = isMobile ? 9 : 12;
  const base = isMobile ? 60 : 52;
  const arr = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const tipo = TIPOS[Math.floor(Math.random() * TIPOS.length)];
      const pal = PALETAS[Math.floor(Math.random() * PALETAS.length)];
      arr.push({
        tipo,
        pal,
        left: (c + 0.5) / COLS * 100 + (Math.random() - 0.5) * 8,
        top: (r + 0.5) / ROWS * 100 + (Math.random() - 0.5) * 6,
        size: base + Math.random() * 34,
        rot: (Math.random() - 0.5) * 30,
        dur: 3 + Math.random() * 3,
        delay: Math.random() * 2,
      });
    }
  }
  return arr;
}

function Half({ side, flowers }) {
  return (
    <div className={`mural-half ${side}`}>
      {flowers.map((f, i) => (
        <span
          key={i}
          className="flower"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: `${f.size}px`,
            transform: `translate(-50%, -50%) rotate(${f.rot}deg)`,
          }}
        >
          <span className="sway" style={{ animationDuration: `${f.dur}s`, animationDelay: `${f.delay}s` }}>
            <Flower type={f.tipo} petal={f.pal.p} center={f.pal.c} />
          </span>
        </span>
      ))}
    </div>
  );
}

export default function FloralIntro({ onOpen }) {
  // se generan en el cliente (evita desajustes de hidratación por Math.random)
  const [left, setLeft] = useState([]);
  const [right, setRight] = useState([]);
  const [opening, setOpening] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    setLeft(buildFlowers());
    setRight(buildFlowers());
  }, []);

  function abrir() {
    if (opening) return;
    setOpening(true);
    onOpen?.();
    setTimeout(() => setGone(true), 1400);
  }

  if (gone) return null;

  return (
    <div className={`floral-intro ${opening ? 'opening' : ''}`} onClick={abrir}>
      <Half side="left" flowers={left} />
      <Half side="right" flowers={right} />
      <div className="mural-center">
        <div className="mural-flower">
          <Flower type="cerezo" petal="#ff6b9d" center="#ffffff" />
        </div>
        <p className="mural-text">Toca para abrir</p>
        <span className="mural-hint">✨ una sorpresa para ti ✨</span>
      </div>
    </div>
  );
}
