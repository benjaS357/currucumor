'use client';

import { motion } from 'framer-motion';

/* Invincible — máscara azul completa, lentes blancos angulares, traje azul y amarillo */
function Invincible() {
  return (
    <svg viewBox="0 0 120 134" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="invBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f92f2" />
          <stop offset="1" stopColor="#1f5cc0" />
        </linearGradient>
        <linearGradient id="invYel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd94a" />
          <stop offset="1" stopColor="#efb01c" />
        </linearGradient>
        <linearGradient id="invMask" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f92f2" />
          <stop offset="1" stopColor="#234f9e" />
        </linearGradient>
      </defs>
      {/* cuerpo */}
      <path d="M10 134 Q12 84 40 76 L80 76 Q108 84 110 134 Z" fill="url(#invBody)" />
      {/* paneles amarillos laterales */}
      <path d="M10 134 Q12 86 37 78 L45 106 Q22 112 18 134 Z" fill="url(#invYel)" />
      <path d="M110 134 Q108 86 83 78 L75 106 Q98 112 102 134 Z" fill="url(#invYel)" />
      {/* costura central */}
      <path d="M60 80 L60 134" stroke="#173f86" strokeWidth="2" opacity="0.45" />
      {/* cuello */}
      <rect x="50" y="62" width="20" height="18" rx="4" fill="#e2a878" />
      <rect x="50" y="62" width="20" height="6" fill="#c98a5e" opacity="0.45" />
      {/* cabeza (piel) */}
      <circle cx="60" cy="44" r="31" fill="#f2c6a0" />
      {/* máscara azul (cubre arriba, deja boca/mentón) */}
      <path d="M29 46 Q29 13 60 13 Q91 13 91 46 Q91 55 87 59 L72 55 Q60 51 48 55 L33 59 Q29 55 29 46 Z" fill="url(#invMask)" />
      {/* piezas laterales de la máscara */}
      <path d="M29 47 Q30 63 41 73 L47 60 Q37 57 33 59 Q30 55 29 47 Z" fill="url(#invMask)" />
      <path d="M91 47 Q90 63 79 73 L73 60 Q83 57 87 59 Q90 55 91 47 Z" fill="url(#invMask)" />
      {/* lentes blancos angulares */}
      <path d="M37 45 L53 39 L54 47 L39 52 Z" fill="#fff" stroke="#12325f" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M83 45 L67 39 L66 47 L81 52 Z" fill="#fff" stroke="#12325f" strokeWidth="1.6" strokeLinejoin="round" />
      {/* nariz + sonrisa */}
      <path d="M57 59 Q60 62 63 59" stroke="#c98a5e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M51 66 Q60 72 69 66" stroke="#9c5a34" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      {/* brillo de la máscara */}
      <path d="M40 23 Q54 17 66 21" stroke="#9ecbff" strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

/* Atom Eve — pelo rojo, traje rosa y blanco, destellos de energía */
function Eve() {
  return (
    <svg viewBox="0 0 120 134" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="eveBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff7cb2" />
          <stop offset="1" stopColor="#ef4d93" />
        </linearGradient>
        <linearGradient id="eveHair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff6f42" />
          <stop offset="1" stopColor="#d83a22" />
        </linearGradient>
      </defs>
      {/* cuerpo */}
      <path d="M10 134 Q12 84 40 76 L80 76 Q108 84 110 134 Z" fill="url(#eveBody)" />
      {/* panel blanco */}
      <path d="M46 78 L60 134 L74 78 Q60 74 46 78 Z" fill="#fff" opacity="0.9" />
      {/* cuello en V */}
      <path d="M40 76 L60 90 L80 76 Q60 72 40 76 Z" fill="#ffd0e2" />
      {/* cuello */}
      <rect x="50" y="62" width="20" height="18" rx="4" fill="#e2a878" />
      <rect x="50" y="62" width="20" height="6" fill="#c98a5e" opacity="0.45" />
      {/* pelo de atrás */}
      <path d="M24 58 Q15 14 60 11 Q105 14 96 58 Q99 30 60 27 Q21 30 24 58 Z" fill="url(#eveHair)" />
      {/* cabeza */}
      <circle cx="60" cy="44" r="30" fill="#f2c6a0" />
      {/* flequillo */}
      <path d="M31 41 Q30 15 60 15 Q90 15 89 41 Q84 27 74 25 Q78 34 71 37 Q66 26 60 26 Q54 26 52 35 Q49 28 46 25 Q36 27 31 41 Z" fill="url(#eveHair)" />
      {/* mechones laterales */}
      <path d="M30 40 Q25 60 34 72 L41 50 Q34 45 30 40 Z" fill="url(#eveHair)" />
      <path d="M90 40 Q95 60 86 72 L79 50 Q86 45 90 40 Z" fill="url(#eveHair)" />
      {/* ojos */}
      <ellipse cx="50" cy="46" rx="4" ry="5.4" fill="#3a2a2a" />
      <ellipse cx="70" cy="46" rx="4" ry="5.4" fill="#3a2a2a" />
      <circle cx="51.5" cy="44" r="1.5" fill="#fff" />
      <circle cx="71.5" cy="44" r="1.5" fill="#fff" />
      {/* pestañas */}
      <path d="M45 42 Q47 40 49.5 41" stroke="#3a2a2a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      <path d="M70.5 41 Q73 40 75 42" stroke="#3a2a2a" strokeWidth="1.4" fill="none" strokeLinecap="round" />
      {/* rubor */}
      <circle cx="42" cy="54" r="4.6" fill="#ff8fb5" opacity="0.5" />
      <circle cx="78" cy="54" r="4.6" fill="#ff8fb5" opacity="0.5" />
      {/* sonrisa */}
      <path d="M52 58 Q60 64 68 58" stroke="#9c5a34" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* destellos de energía rosa */}
      <g fill="#ff9ec4">
        <path d="M16 38 l1.6 4 4 1.6 -4 1.6 -1.6 4 -1.6 -4 -4 -1.6 4 -1.6 Z" />
        <circle cx="104" cy="34" r="2.2" />
        <circle cx="13" cy="66" r="1.6" />
        <path d="M104 62 l1.2 3 3 1.2 -3 1.2 -1.2 3 -1.2 -3 -3 -1.2 3 -1.2 Z" />
      </g>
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
          className="hero hero-inv"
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
          className="hero hero-eve"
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
