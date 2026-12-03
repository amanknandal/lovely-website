export const pick = a => a[Math.floor(Math.random() * a.length)];
const mk = (cls, txt, x, y, vars = {}) => {
  const s = document.createElement('span');
  s.className = cls; s.textContent = txt;
  s.style.left = x + 'px'; s.style.top = y + 'px';
  Object.entries(vars).forEach(([k, v]) => s.style.setProperty(k, v));
  document.body.appendChild(s);
  s.addEventListener('animationend', () => s.remove());
  setTimeout(() => s.remove(), 4500);
};
export const burst = (x, y, n = 6) => { for (let i = 0; i < n; i++) mk('pt', pick(['💗', '💖', '✨', '♡', '🌸', '🎀']), x, y, { '--dx': Math.random() * 140 - 70 + 'px', '--dy': -(35 + Math.random() * 100) + 'px' }); };
export const confetti = (n = 40) => { for (let i = 0; i < n; i++) mk('cf', pick(['💗', '✨', '🌸', '⭐', '💜', '🎀', '🦋']), Math.random() * innerWidth, -20, { '--dx': Math.random() * 180 - 90 + 'px', '--t': 2 + Math.random() * 2.5 + 's' }); };
export const toast = msg => { const d = document.createElement('div'); d.className = 'toast'; d.textContent = msg; document.body.appendChild(d); setTimeout(() => d.remove(), 2600); };
let ctx, timer;
const ac = () => ctx || (ctx = new (window.AudioContext || window.webkitAudioContext)());
const tone = (f, d, v) => { try { const c = ac(), o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(v, c.currentTime); g.gain.exponentialRampToValueAtTime(.0001, c.currentTime + d); o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + d); } catch {} };
export const sfx = (f = 880) => tone(f, .18, .08);
export const setMusic = on => { clearInterval(timer); if (on) { try { ac().resume(); } catch {} const notes = [523, 659, 784, 880, 784, 659, 587, 698]; let i = 0; timer = setInterval(() => tone(notes[i++ % notes.length], .9, .025), 650); } };
export const spark = (x, y) => mk('sp', pick(['✨', '💗', '⭐', '🦋']), x, y, { '--dx': Math.random() * 30 - 15 + 'px' });
