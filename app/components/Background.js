'use client';

import { useEffect, useState } from 'react';
import Flower from './Flower';

const PALETAS = [
  { p: '#ff8fab', c: '#ffd166' },
  { p: '#ff6b9d', c: '#ffe08a' },
  { p: '#ffffff', c: '#ffd166' },
  { p: '#ffa6c1', c: '#fff3b0' },
  { p: '#d8a7e0', c: '#ffe08a' },
];
const TIPOS = ['cerezo', 'margarita', 'rosa'];

export default function Background() {
  const [petalos, setPetalos] = useState([]);
  const [destellos, setDestellos] = useState([]);

  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    const nPetalos = isMobile ? 9 : 18;
    const nDestellos = isMobile ? 10 : 22;
    // pétalos / flores cayendo
    setPetalos(
      Array.from({ length: nPetalos }).map(() => ({
        tipo: TIPOS[Math.floor(Math.random() * TIPOS.length)],
        pal: PALETAS[Math.floor(Math.random() * PALETAS.length)],
        left: Math.random() * 100,
        size: 16 + Math.random() * 26,
        dur: 9 + Math.random() * 10,
        delay: -Math.random() * 20,
        drift: (Math.random() - 0.5) * 220,
        spin: 180 + Math.random() * 540,
      }))
    );
    // destellos que titilan
    setDestellos(
      Array.from({ length: nDestellos }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 2 + Math.random() * 4,
        dur: 2 + Math.random() * 3,
        delay: Math.random() * 4,
      }))
    );
  }, []);

  return (
    <div className="bg" aria-hidden>
      {/* orbes de luz tipo aurora */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="orb orb-4" />
      <div className="orb orb-5" />

      {/* destellos */}
      <div className="sparkles">
        {destellos.map((d, i) => (
          <span
            key={i}
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: `${d.size}px`,
              height: `${d.size}px`,
              animationDuration: `${d.dur}s`,
              animationDelay: `${d.delay}s`,
            }}
          />
        ))}
      </div>

      {/* pétalos cayendo */}
      <div className="petals">
        {petalos.map((f, i) => (
          <span
            key={i}
            className="petal"
            style={{
              left: `${f.left}%`,
              width: `${f.size}px`,
              animationDuration: `${f.dur}s`,
              animationDelay: `${f.delay}s`,
              '--drift': `${f.drift}px`,
              '--spin': `${f.spin}deg`,
            }}
          >
            <Flower type={f.tipo} petal={f.pal.p} center={f.pal.c} />
          </span>
        ))}
      </div>
    </div>
  );
}
