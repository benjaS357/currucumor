'use client';

import { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

export default function YesScreen() {
  const rainRef = useRef(null);

  useEffect(() => {
    const stopRain = lluviaCorazones(rainRef.current);
    const stopConfetti = celebrar();
    return () => {
      stopRain && stopRain();
      stopConfetti && stopConfetti();
    };
  }, []);

  return (
    <div className="card yes-card">
      <div className="big-emoji bounce">💞</div>
      <h1 className="title yes-title">¡Dijiste que SÍ!</h1>
      <p className="subtitle">
        Me hiciste la persona más feliz del mundo 🥹
        <br />Ya tenemos nuestro primer date planeado… ahora como novios 💑
      </p>
      <div className="hearts-rain" ref={rainRef} aria-hidden />
    </div>
  );
}

/* confeti profesional con corazones */
function celebrar() {
  const colors = ['#ff6b9d', '#e8497a', '#ffd166', '#ffffff', '#ffc2dd', '#c77dff'];
  let heart;
  try {
    heart = confetti.shapeFromText ? confetti.shapeFromText({ text: '💖', scalar: 2 }) : undefined;
  } catch (_) {
    heart = undefined;
  }

  // ráfaga central de corazones
  confetti({
    particleCount: 44,
    spread: 110,
    startVelocity: 42,
    origin: { y: 0.6 },
    colors,
    shapes: heart ? [heart] : undefined,
    scalar: heart ? 2 : 1,
  });

  // cañones laterales continuos por ~2.6s
  const end = Date.now() + 2600;
  let raf;
  (function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 65, startVelocity: 50, origin: { x: 0, y: 0.7 }, colors });
    confetti({ particleCount: 4, angle: 120, spread: 65, startVelocity: 50, origin: { x: 1, y: 0.7 }, colors });
    if (Date.now() < end) raf = requestAnimationFrame(frame);
  })();

  // estallidos retardados
  const t1 = setTimeout(() => confetti({ particleCount: 90, spread: 130, startVelocity: 45, origin: { y: 0.5 }, colors }), 550);
  const t2 = setTimeout(() => confetti({
    particleCount: 60, spread: 110, origin: { y: 0.65 },
    shapes: heart ? [heart] : undefined, scalar: heart ? 1.8 : 1, colors,
  }), 1100);

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(t1);
    clearTimeout(t2);
    confetti.reset && confetti.reset();
  };
}

/* lluvia de corazones (DOM) para ambiente continuo */
function lluviaCorazones(cont) {
  if (!cont) return;
  const emojis = ['💖', '💕', '💗', '🩷', '❤️', '💞', '💘', '✨'];
  let count = 0;
  const iv = setInterval(() => {
    const s = document.createElement('span');
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.left = Math.random() * 100 + '%';
    s.style.fontSize = (18 + Math.random() * 26) + 'px';
    s.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
    cont.appendChild(s);
    setTimeout(() => s.remove(), 5000);
    if (++count > 140) clearInterval(iv);
  }, 200);
  return () => clearInterval(iv);
}
