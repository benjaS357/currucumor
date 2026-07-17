'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

// Botón "No" que huye del mouse por cercanía y SIEMPRE se mantiene visible.
// Al empezar a huir se "portea" a document.body para que position:fixed
// sea relativo a la pantalla (no al contenedor animado por Framer Motion).
const W = 130;
const H = 54;
const PAD = 18;

export default function RunawayButton({ children, className = '' }) {
  const btnRef = useRef(null);
  const [mounted, setMounted] = useState(false);
  const [fleeing, setFleeing] = useState(false);
  const [pos, setPos] = useState({ left: 0, top: 0 });

  useEffect(() => setMounted(true), []);

  function posicionAleatoria() {
    const maxX = Math.max(PAD, window.innerWidth - W - PAD);
    const maxY = Math.max(PAD, window.innerHeight - H - PAD);
    return {
      left: Math.round(PAD + Math.random() * (maxX - PAD)),
      top: Math.round(PAD + Math.random() * (maxY - PAD)),
    };
  }

  function huir() {
    if (!fleeing) {
      // arranca desde su posición actual para que no dé un salto brusco
      const r = btnRef.current && btnRef.current.getBoundingClientRect();
      if (r) setPos({ left: Math.round(r.left), top: Math.round(r.top) });
      setFleeing(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setPos(posicionAleatoria())));
    } else {
      setPos(posicionAleatoria());
    }
  }

  // detectar cercanía del mouse para escapar ANTES de que lo toquen
  useEffect(() => {
    function onMove(e) {
      const el = btnRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      if (Math.hypot(e.clientX - cx, e.clientY - cy) < 130) huir();
    }
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [fleeing]);

  const btn = (
    <button
      ref={btnRef}
      type="button"
      className={`btn-no ${className} ${fleeing ? 'runaway' : ''}`}
      style={fleeing ? { left: pos.left + 'px', top: pos.top + 'px' } : undefined}
      onClick={(e) => { e.preventDefault(); huir(); }}
      onMouseEnter={huir}
      onTouchStart={() => huir()}
      aria-label="No"
    >
      {children}
    </button>
  );

  // mientras huye, se renderiza en el body (fuera del contenedor animado)
  return fleeing && mounted ? createPortal(btn, document.body) : btn;
}
