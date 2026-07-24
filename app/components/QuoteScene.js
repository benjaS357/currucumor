'use client';

import { motion } from 'framer-motion';

/* Invincible (traje azul y amarillo, antifaz) */
function Invincible() {
  return (
    <svg viewBox="0 0 100 108" xmlns="http://www.w3.org/2000/svg">
      {/* hombros / traje */}
      <path d="M6 108 Q8 74 30 66 L70 66 Q92 74 94 108 Z" fill="#2a7ae0" />
      {/* detalle amarillo hombros */}
      <path d="M6 108 Q8 76 26 68 L30 84 Q16 90 12 108 Z" fill="#ffcf33" />
      <path d="M94 108 Q92 76 74 68 L70 84 Q84 90 88 108 Z" fill="#ffcf33" />
      {/* cuello */}
      <rect x="42" y="54" width="16" height="16" fill="#e7b083" />
      {/* cuello en V amarillo */}
      <path d="M30 66 L50 82 L70 66 Q60 62 50 62 Q40 62 30 66 Z" fill="#ffcf33" />
      {/* cabeza */}
      <circle cx="50" cy="38" r="25" fill="#f2c6a0" />
      {/* pelo negro */}
      <path d="M24 36 Q22 10 50 10 Q78 10 76 36 Q69 25 50 25 Q31 25 24 36 Z" fill="#171717" />
      <path d="M24 36 Q23 46 27 52 L31 40 Z" fill="#171717" />
      <path d="M76 36 Q77 46 73 52 L69 40 Z" fill="#171717" />
      {/* antifaz azul */}
      <path d="M26 37 Q50 30 74 37 L74 46 Q50 41 26 46 Z" fill="#2358b0" />
      {/* ojos (lentes blancos) */}
      <path d="M34 42 q7 -4 12 0 q-6 3 -12 0 Z" fill="#ffffff" />
      <path d="M54 42 q7 -4 12 0 q-6 3 -12 0 Z" fill="#ffffff" />
      {/* sonrisa */}
      <path d="M43 51 Q50 56 57 51" stroke="#a3623a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* Atom Eve (traje rosa y blanco, pelo rojo) */
function Eve() {
  return (
    <svg viewBox="0 0 100 108" xmlns="http://www.w3.org/2000/svg">
      {/* hombros / traje */}
      <path d="M6 108 Q8 74 30 66 L70 66 Q92 74 94 108 Z" fill="#ff5fa0" />
      {/* detalle blanco */}
      <path d="M40 66 L50 108 L60 66 Q50 62 40 66 Z" fill="#ffffff" />
      {/* cuello */}
      <rect x="42" y="54" width="16" height="16" fill="#e7b083" />
      {/* cuello en V blanco */}
      <path d="M30 66 L50 82 L70 66 Q60 62 50 62 Q40 62 30 66 Z" fill="#ffd9e6" />
      {/* cabeza */}
      <circle cx="50" cy="38" r="25" fill="#f2c6a0" />
      {/* pelo rojo */}
      <path d="M22 44 Q18 12 50 10 Q82 12 78 44 Q80 30 68 24 Q60 19 50 19 Q40 19 32 24 Q20 30 22 44 Z" fill="#e8492f" />
      <path d="M22 44 Q19 56 27 62 L33 48 Z" fill="#e8492f" />
      <path d="M78 44 Q81 56 73 62 L67 48 Z" fill="#e8492f" />
      {/* diadema */}
      <path d="M27 27 Q50 18 73 27 L73 32 Q50 24 27 32 Z" fill="#ff9ec4" />
      {/* ojos */}
      <ellipse cx="42" cy="41" rx="3.4" ry="4.4" fill="#3a2a2a" />
      <ellipse cx="58" cy="41" rx="3.4" ry="4.4" fill="#3a2a2a" />
      {/* brillo ojos */}
      <circle cx="43.2" cy="39.6" r="1.1" fill="#fff" />
      <circle cx="59.2" cy="39.6" r="1.1" fill="#fff" />
      {/* rubor */}
      <circle cx="35" cy="48" r="4" fill="#ff8fb5" opacity="0.55" />
      <circle cx="65" cy="48" r="4" fill="#ff8fb5" opacity="0.55" />
      {/* sonrisa */}
      <path d="M44 50 Q50 55 56 50" stroke="#a3623a" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export default function QuoteScene({ onContinue }) {
  return (
    <motion.div
      className="card quote-card"
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="heroes">
        <motion.div
          className="hero"
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
        >
          <Invincible />
        </motion.div>

        <motion.div
          className="heart-between"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.6, type: 'spring', stiffness: 200 }}
        >
          💗
        </motion.div>

        <motion.div
          className="hero"
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
        >
          <Eve />
        </motion.div>
      </div>

      <div className="quote-text">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.7 }}
        >
          Si sientes por mí la mitad de lo que siento por ti…..
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.0, duration: 0.7 }}
        >
          entonces……
        </motion.p>
        <motion.p
          className="quote-strong"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.9, duration: 0.7 }}
        >
          hay que intentarlo.
        </motion.p>
      </div>

      <motion.span
        className="quote-attr"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.6, duration: 0.6 }}
      >
        — Invincible
      </motion.span>

      <motion.button
        type="button"
        className="btn-primary quote-btn"
        onClick={onContinue}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 4.0, duration: 0.6 }}
      >
        Continuar 💫
      </motion.button>
    </motion.div>
  );
}
