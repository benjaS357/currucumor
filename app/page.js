'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { AnimatePresence, motion } from 'framer-motion';
import Background from './components/Background';
import Flower from './components/Flower';
import FloralIntro from './components/FloralIntro';
import Invite from './components/Invite';

// Pantallas que no se ven al inicio: se cargan solo cuando hacen falta
// (reduce mucho el JS inicial en móvil; canvas-confetti solo llega con el "Sí")
const DatePlanner = dynamic(() => import('./components/DatePlanner'), { ssr: false });
const LockScreen = dynamic(() => import('./components/LockScreen'), { ssr: false });
const QuoteScene = dynamic(() => import('./components/QuoteScene'), { ssr: false });
const Ask = dynamic(() => import('./components/Ask'), { ssr: false });
const YesScreen = dynamic(() => import('./components/YesScreen'), { ssr: false });

const variants = {
  initial: { opacity: 0, y: 40, scale: 0.94, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -30, scale: 0.94, filter: 'blur(6px)' },
};

export default function Home() {
  const [phase, setPhase] = useState('invite'); // invite | planner | lock | quote | ask | yes
  const [muralOpen, setMuralOpen] = useState(false);

  const mostrarCandado = muralOpen && (phase === 'invite' || phase === 'planner');

  return (
    <>
      <Background />

      {phase === 'quote' && <div className="quote-dim" aria-hidden />}

      <AnimatePresence mode="wait">
        <motion.main
          key={phase}
          className="app"
          variants={variants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{
            type: 'spring',
            stiffness: 130,
            damping: 20,
            filter: { type: 'tween', duration: 0.45, ease: 'easeOut' },
          }}
        >
          {phase === 'invite' && <Invite onYes={() => setPhase('planner')} />}
          {phase === 'planner' && <DatePlanner />}
          {phase === 'lock' && (
            <LockScreen onUnlock={() => setPhase('quote')} onBack={() => setPhase('planner')} />
          )}
          {phase === 'quote' && <QuoteScene onContinue={() => setPhase('ask')} />}
          {phase === 'ask' && <Ask onYes={() => setPhase('yes')} />}
          {phase === 'yes' && <YesScreen />}
        </motion.main>
      </AnimatePresence>

      {mostrarCandado && (
        <button
          type="button"
          className="secret-flower"
          aria-label="•"
          title=""
          onClick={() => setPhase('lock')}
        >
          <Flower type="cerezo" petal="#ff8fab" center="#ffe08a" />
        </button>
      )}

      <FloralIntro onOpen={() => setMuralOpen(true)} />
    </>
  );
}
