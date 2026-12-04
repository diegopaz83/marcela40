import { CONFIG } from '../config.js';

export const $ = (s, el = document) => el.querySelector(s);
export const $$ = (s, el = document) => [...el.querySelectorAll(s)];
export const params = new URLSearchParams(location.search);
export const SIMULADO = CONFIG.modo !== 'firebase' || params.get('modo') === 'simulado';

/* Rellena textos marcados con data-c="clave" desde CONFIG */
export function rellenar(root = document) {
  $$('[data-c]', root).forEach(el => { el.textContent = CONFIG[el.dataset.c]; });
}

/* Marcela bailando: cambia de cuadro cada 420 ms */
export function bailar(contenedor, base = '../img/') {
  const imgs = Array.from({ length: 8 }, (_, i) => {
    const im = new Image();
    im.src = `${base}marcela-0${i + 1}.webp`;
    im.alt = '';
    contenedor.appendChild(im);
    return im;
  });
  let f = 0;
  imgs[0].classList.add('on');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  setInterval(() => { imgs[f].classList.remove('on'); f = (f + 1) % 8; imgs[f].classList.add('on'); }, 420);
}

/* Confeti dorado */
export function confeti(contenedor, n = 12) {
  const colores = ['#D9B25F', '#F3DDA0', '#FFFFFF', '#B8893B'];
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span');
    s.style.left = (4 + (92 / n) * i) + '%';
    s.style.background = colores[i % 4];
    s.style.animationDelay = (-(i * 1.37) % 5.5) + 's';
    if (i % 3 === 0) s.style.width = '5px';
    contenedor.appendChild(s);
  }
}

/* ---------- Firebase (se carga solo si hace falta) ---------- */
const V = 'https://www.gstatic.com/firebasejs/10.12.2';
let _fb = null;
export async function fb() {
  if (_fb) return _fb;
  const [app, fs, st, au] = await Promise.all([
    import(`${V}/firebase-app.js`), import(`${V}/firebase-firestore.js`),
    import(`${V}/firebase-storage.js`), import(`${V}/firebase-auth.js`),
  ]);
  const a = app.initializeApp(CONFIG.firebase);
  _fb = { fs, st, au, db: fs.getFirestore(a), storage: st.getStorage(a), auth: au.getAuth(a) };
  return _fb;
}

/* Estadísticas públicas del juego: { total, apodos:{}, tiempos:{} } */
export async function leerJuego() {
  if (SIMULADO) return { total: 12, apodos: { Jenny: 5, Marzo: 3, Marzito: 2, Marce: 2 }, tiempos: { toda_la_vida: 5, uuu: 4, mas_de_10: 2, poquito: 1 } };
  const { fs, db } = await fb();
  const snap = await fs.getDoc(fs.doc(db, 'stats', 'juego'));
  const d = snap.exists() ? snap.data() : {};
  return { total: d.total || 0, apodos: d.apodos || {}, tiempos: d.tiempos || {} };
}

/* Inicio de sesión con Google (pared y panel) */
export async function sesion(alCambiar) {
  if (SIMULADO) { alCambiar({ email: 'simulado@ejemplo.com', displayName: 'Modo simulado' }); return { entrar() {}, salir() {} }; }
  const { au, auth } = await fb();
  au.onAuthStateChanged(auth, u => alCambiar(u));
  try { await au.getRedirectResult(auth); } catch (e) { console.warn(e); }
  const proveedor = new au.GoogleAuthProvider();
  return {
    async entrar() {
      try { await au.signInWithPopup(auth, proveedor); }
      catch (e) { if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') await au.signInWithRedirect(auth, proveedor); else throw e; }
    },
    salir: () => au.signOut(auth),
  };
}

export const tipoGlobo = i => ['g', 'n', 'c'][i % 3];
