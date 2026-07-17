/* ============================================================
   Un date especial 💕
   ============================================================ */

/* ---------- util: cambiar de pantalla ---------- */
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  // el candado solo se ve en la invitación y el planeador
  const lock = document.getElementById('toSecret');
  const mostrar = (id === 'screenInvite' || id === 'screenDate');
  lock.classList.toggle('hidden', !mostrar);
}

/* ============================================================
   Intro — mural de flores que se abre
   ============================================================ */
(function muralFlores() {
  const intro = document.getElementById('floralIntro');

  /* --- flores dibujadas en SVG --- */
  // flor de cerezo: 5 pétalos
  function cerezo(p, c) {
    let s = '';
    for (let i = 0; i < 5; i++)
      s += `<ellipse cx="40" cy="20" rx="12" ry="18" fill="${p}" transform="rotate(${i * 72} 40 40)"/>`;
    return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${s}<circle cx="40" cy="40" r="9" fill="${c}"/></svg>`;
  }
  // margarita: muchos pétalos finos
  function margarita(p, c) {
    let s = '';
    const n = 12;
    for (let i = 0; i < n; i++)
      s += `<ellipse cx="40" cy="13" rx="5" ry="16" fill="${p}" transform="rotate(${i * 360 / n} 40 40)"/>`;
    return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${s}<circle cx="40" cy="40" r="11" fill="${c}"/></svg>`;
  }
  // rosa / camelia: pétalos en capas
  function rosa(p, c) {
    let s = '';
    for (let i = 0; i < 6; i++)
      s += `<ellipse cx="40" cy="23" rx="12" ry="15" fill="${p}" transform="rotate(${i * 60} 40 40)"/>`;
    for (let i = 0; i < 5; i++)
      s += `<ellipse cx="40" cy="30" rx="8" ry="11" fill="#ffffff" opacity="0.28" transform="rotate(${i * 72 + 30} 40 40)"/>`;
    return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">${s}<circle cx="40" cy="40" r="7" fill="${c}"/></svg>`;
  }
  const tipos = [cerezo, margarita, rosa];
  const paletas = [
    { p: '#ff8fab', c: '#ffd166' },
    { p: '#ff6b9d', c: '#ffe08a' },
    { p: '#ffffff', c: '#ffd166' },
    { p: '#e8497a', c: '#ffe08a' },
    { p: '#ffa6c1', c: '#fff3b0' },
    { p: '#d8a7e0', c: '#ffe08a' },
  ];

  // llena cada mitad con una cuadrícula densa de flores (sin huecos)
  const COLS = 9;   // columnas por mitad
  const ROWS = 14;  // filas
  ['muralLeft', 'muralRight'].forEach(id => {
    const half = document.getElementById(id);
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const f = document.createElement('span');
        const tipo = tipos[Math.floor(Math.random() * tipos.length)];
        const pal = paletas[Math.floor(Math.random() * paletas.length)];
        f.innerHTML = tipo(pal.p, pal.c);
        // centro de la celda + un poco de desorden para que se vea natural
        const jx = (Math.random() - 0.5) * 8;
        const jy = (Math.random() - 0.5) * 6;
        f.style.left = (c + 0.5) / COLS * 100 + jx + '%';
        f.style.top = (r + 0.5) / ROWS * 100 + jy + '%';
        f.style.width = (48 + Math.random() * 38) + 'px';
        f.style.transform = `translate(-50%, -50%) rotate(${(Math.random() - 0.5) * 30}deg)`;
        const svg = f.querySelector('svg');
        svg.style.animationDuration = (3 + Math.random() * 3) + 's';
        svg.style.animationDelay = (Math.random() * 2) + 's';
        half.appendChild(f);
      }
    }
  });

  let abierto = false;
  function abrir() {
    if (abierto) return;
    abierto = true;
    intro.classList.add('opening');           // separa las mitades
    document.getElementById('toSecret').classList.remove('hidden'); // muestra el candado
    setTimeout(() => intro.classList.add('gone'), 1400); // se quita al terminar
  }
  intro.addEventListener('click', abrir);
})();

/* ============================================================
   Corazones flotando de fondo
   ============================================================ */
(function bgHearts() {
  const cont = document.getElementById('bgHearts');
  const emojis = ['💕', '💖', '💗', '🩷', '❤️', '💞'];
  for (let i = 0; i < 18; i++) {
    const s = document.createElement('span');
    s.textContent = emojis[i % emojis.length];
    s.style.left = Math.random() * 100 + '%';
    s.style.fontSize = (14 + Math.random() * 22) + 'px';
    s.style.animationDuration = (8 + Math.random() * 10) + 's';
    s.style.animationDelay = (Math.random() * 10) + 's';
    cont.appendChild(s);
  }
})();

/* ============================================================
   FASE 0 — ¿Quieres salir conmigo?
   ============================================================ */
document.getElementById('btnInviteYes').addEventListener('click', () => {
  showScreen('screenDate');
});

/* el "No" de la invitación huye del mouse, no se deja tocar */
hacerHuir(document.getElementById('btnInviteNo'));

/* ============================================================
   Botón que huye del mouse (no se deja presionar)
   ============================================================ */
function hacerHuir(btn) {
  function huir() {
    btn.classList.add('runaway');
    const w = btn.offsetWidth || 120;
    const h = btn.offsetHeight || 50;
    const maxX = window.innerWidth - w - 20;
    const maxY = window.innerHeight - h - 20;
    const x = Math.max(10, Math.random() * maxX);
    const y = Math.max(10, Math.random() * maxY);
    btn.style.left = x + 'px';
    btn.style.top = y + 'px';
  }
  // PC: huye al acercarse el mouse
  btn.addEventListener('mouseover', huir);
  // por si acaso lo alcanza, igual escapa
  btn.addEventListener('click', e => { e.preventDefault(); huir(); });
  // Móvil: al tocarlo se va a otro lado y no cuenta como toque
  btn.addEventListener('touchstart', e => { e.preventDefault(); huir(); }, { passive: false });
}

/* ============================================================
   FASE 1 — Planear el date
   ============================================================ */

/* --- Sábados desde hoy en adelante --- */
(function fillSaturdays() {
  const sel = document.getElementById('selDay');
  const meses = ['enero','febrero','marzo','abril','mayo','junio','julio',
                 'agosto','septiembre','octubre','noviembre','diciembre'];
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  // primer sábado a partir de hoy (incluye hoy si es sábado)
  const d = new Date(hoy);
  const diff = (6 - d.getDay() + 7) % 7; // 6 = sábado
  d.setDate(d.getDate() + diff);

  for (let i = 0; i < 12; i++) {
    const fecha = new Date(d);
    fecha.setDate(d.getDate() + i * 7);
    const txt = `Sábado ${fecha.getDate()} de ${meses[fecha.getMonth()]} de ${fecha.getFullYear()}`;
    const opt = document.createElement('option');
    opt.value = txt;
    opt.textContent = txt;
    sel.appendChild(opt);
  }
})();

/* --- Actividades y comidas --- */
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

const seleccion = { dia: '', actividad: '', comida: '' };

/* --- transición entre islas: oculta una y muestra la siguiente --- */
function transicionIsla(actualId, siguienteId, alFinal) {
  const actual = document.getElementById(actualId);
  actual.classList.add('leaving');
  setTimeout(() => {
    actual.classList.add('hidden');
    actual.classList.remove('leaving');
    if (siguienteId) {
      const sig = document.getElementById(siguienteId);
      sig.classList.remove('hidden');
      sig.classList.add('entering');
      sig.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // al terminar de entrar, quitamos la clase para que vuelva a flotar
      setTimeout(() => sig.classList.remove('entering'), 650);
    }
    if (alFinal) alFinal();
  }, 600); // dura lo que la animación de salida
}

function buildOptions(containerId, list, key, onSelect) {
  const cont = document.getElementById(containerId);
  list.forEach(item => {
    const div = document.createElement('div');
    div.className = 'opt';
    div.innerHTML = `<span class="emoji">${item.emoji}</span><span class="label">${item.label}</span>`;
    div.addEventListener('click', () => {
      cont.querySelectorAll('.opt').forEach(o => o.classList.remove('selected'));
      div.classList.add('selected');
      seleccion[key] = `${item.emoji} ${item.label}`;
      // pequeña pausa para que vea su selección y luego avanza
      setTimeout(onSelect, 450);
    });
    cont.appendChild(div);
  });
}

/* Isla 2: al elegir actividad → pasa a la isla 3 */
buildOptions('optActivity', ACTIVIDADES, 'actividad', () => {
  transicionIsla('island2', 'island3');
});
/* Isla 3: al elegir comida → genera el mensaje */
buildOptions('optFood', COMIDAS, 'comida', () => {
  transicionIsla('island3', null, generarMensaje);
});

/* Isla 1: al elegir el sábado → pasa a la isla 2 */
document.getElementById('selDay').addEventListener('change', e => {
  seleccion.dia = e.target.value;
  setTimeout(() => transicionIsla('island1', 'island2'), 350);
});

/* --- Generar mensaje --- */
function generarMensaje() {
  const msg =
`Holaa 🥰 quiero salir contigo en nuestro date:

🗓️ Cuándo: ${seleccion.dia}
🎉 Qué haremos: ${seleccion.actividad}
🍽️ Qué comeremos: ${seleccion.comida}

¿Te animas? 💕`;

  document.getElementById('messageBox').textContent = msg;
  document.getElementById('result').classList.remove('hidden');
  document.getElementById('result').scrollIntoView({ behavior: 'smooth' });
}

/* --- Copiar mensaje --- */
document.getElementById('btnCopy').addEventListener('click', async () => {
  const text = document.getElementById('messageBox').textContent;
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    // fallback
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand('copy'); ta.remove();
  }
  const btn = document.getElementById('btnCopy');
  const original = btn.textContent;
  btn.textContent = '✅ ¡Copiado! Envíamelo';
  btn.classList.add('copied-pop');
  setTimeout(() => btn.classList.remove('copied-pop'), 500);

  // pulso en el mensaje
  const box = document.getElementById('messageBox');
  box.classList.add('copied-flash');
  setTimeout(() => box.classList.remove('copied-flash'), 700);

  // estallido de corazones desde el botón
  estallidoCorazones(btn);

  setTimeout(() => (btn.textContent = original), 2200);
});

/* estallido de corazones desde un elemento */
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

/* ============================================================
   FASE 2 — Página oculta con clave (por selección)
   Clave: 5 / 6 / 2026 a las 6:34 PM
   ============================================================ */
const CLAVE = { dia: '5', mes: '6', anio: '2026', hora: '6', min: '34', period: 'PM' };

(function fillLockSelectors() {
  const fill = (id, from, to, pad) => {
    const sel = document.getElementById(id);
    for (let i = from; i <= to; i++) {
      const v = pad ? String(i).padStart(2, '0') : String(i);
      const o = document.createElement('option');
      o.value = String(i);
      o.textContent = v;
      sel.appendChild(o);
    }
  };
  fill('lkDay', 1, 31, false);
  fill('lkMonth', 1, 12, false);
  // años
  const yr = document.getElementById('lkYear');
  for (let y = 2026; y <= 2030; y++) {
    const o = document.createElement('option'); o.value = String(y); o.textContent = y; yr.appendChild(o);
  }
  fill('lkHour', 1, 12, false);
  fill('lkMin', 0, 59, true);
})();

document.getElementById('toSecret').addEventListener('click', () => showScreen('screenLock'));
document.getElementById('backFromLock').addEventListener('click', () => showScreen('screenDate'));

document.getElementById('btnUnlock').addEventListener('click', () => {
  const got = {
    dia:    document.getElementById('lkDay').value,
    mes:    document.getElementById('lkMonth').value,
    anio:   document.getElementById('lkYear').value,
    hora:   document.getElementById('lkHour').value,
    min:    document.getElementById('lkMin').value,
    period: document.getElementById('lkPeriod').value,
  };
  const ok = Object.keys(CLAVE).every(k => got[k] === CLAVE[k]);
  if (ok) {
    document.getElementById('lockError').classList.add('hidden');
    showScreen('screenAsk');
  } else {
    document.getElementById('lockError').classList.remove('hidden');
  }
});

/* ============================================================
   FASE 3 — La pregunta: ¿Quieres ser mi novia?
   ============================================================ */
const btnNo = document.getElementById('btnNo');
const btnYes = document.getElementById('btnYes');

/* el "No" de la pregunta también huye del mouse */
hacerHuir(btnNo);

/* el SÍ acepta */
btnYes.addEventListener('click', () => {
  showScreen('screenYes');
  lanzarConfeti();
  lluviaCorazones();
});

/* ============================================================
   FASE 4 — Animaciones del SÍ
   ============================================================ */

/* lluvia de corazones (DOM) */
function lluviaCorazones() {
  const cont = document.getElementById('heartsRain');
  const emojis = ['💖','💕','💗','🩷','❤️','💞','💘','✨'];
  let count = 0;
  const iv = setInterval(() => {
    const s = document.createElement('span');
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.left = Math.random() * 100 + '%';
    s.style.fontSize = (18 + Math.random() * 26) + 'px';
    s.style.animationDuration = (2.5 + Math.random() * 2.5) + 's';
    cont.appendChild(s);
    setTimeout(() => s.remove(), 5000);
    if (++count > 120) clearInterval(iv);
  }, 180);
}

/* confeti (canvas) */
function lanzarConfeti() {
  const canvas = document.getElementById('confetti');
  canvas.style.display = 'block';
  const ctx = canvas.getContext('2d');
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  });

  const colors = ['#ff6b9d','#e8497a','#ffd166','#ff8fab','#ffffff','#ffc2dd'];
  const pieces = [];
  for (let i = 0; i < 160; i++) {
    pieces.push({
      x: Math.random() * W,
      y: Math.random() * -H,
      r: 4 + Math.random() * 6,
      c: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 4,
      vx: -1.5 + Math.random() * 3,
      rot: Math.random() * Math.PI,
      vr: -0.1 + Math.random() * 0.2,
    });
  }

  let frames = 0;
  (function draw() {
    ctx.clearRect(0, 0, W, H);
    pieces.forEach(p => {
      p.y += p.vy; p.x += p.vx; p.rot += p.vr;
      if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 1.6);
      ctx.restore();
    });
    if (++frames < 600) {
      requestAnimationFrame(draw);
    } else {
      canvas.style.display = 'none';
    }
  })();
}
