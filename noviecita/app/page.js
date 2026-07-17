'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Background from './components/Background';
import Flower from './components/Flower';
import FloralIntro from './components/FloralIntro';
import Invite from './components/Invite';
import DatePlanner from './components/DatePlanner';
import LockScreen from './components/LockScreen';
import Ask from './components/Ask';
import YesScreen from './components/YesScreen';

const variants = {
  initial: { opacity: 0, y: 40, scale: 0.94, filter: 'blur(6px)' },
  animate: { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' },
  exit: { opacity: 0, y: -30, scale: 0.94, filter: 'blur(6px)' },
};

export default function Home() {
  const [phase, setPhase] = useState('invite'); // invite | planner | lock | ask | yes
  const [muralOpen, setMuralOpen] = useState(false);

  const mostrarCandado = muralOpen && (phase === 'invite' || phase === 'planner');

  return (
    <>
      <Background />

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
            // el blur NO usa resorte (el rebote generaba blur() negativo e invalido)
            filter: { type: 'tween', duration: 0.45, ease: 'easeOut' },
          }}
        >
          {phase === 'invite' && <Invite onYes={() => setPhase('planner')} />}
          {phase === 'planner' && <DatePlanner />}
          {phase === 'lock' && (
            <LockScreen onUnlock={() => setPhase('ask')} onBack={() => setPhase('planner')} />
          )}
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
