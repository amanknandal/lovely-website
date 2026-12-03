import { useEffect, useMemo, useRef, useState } from 'react';
import Cat from './Cat';
import * as C from './config';
import { burst, confetti, pick, setMusic, sfx, toast, spark } from './fx';

const CATS = { white: ['#fff', '#ffc2d9'], black: ['#3a3340', '#8a6fa8', '#ffe27a'], pink: ['#ffb6cf', '#ff8fb1'], orange: ['#ffc58a', '#ff9f68'] };
const Hearts = ({ n = 16 }) => { const h = useMemo(() => Array.from({ length: n }, (_, i) => ({ i, l: Math.random() * 100, d: 8 + Math.random() * 10, s: 14 + Math.random() * 22, dl: -Math.random() * 14, e: pick(['💗', '💖', '✨', '⭐', '♡']) })), [n]); return <div className="bg" aria-hidden>{h.map(x => <span key={x.i} style={{ left: x.l + '%', fontSize: x.s, animationDuration: x.d + 's', animationDelay: x.dl + 's' }}>{x.e}</span>)}<i className="cloud c1" /><i className="cloud c2" /><i className="cloud c3" /></div>; };

function Welcome({ onOpen }) {
  return (<div className="welcome"><Hearts n={32} />
    <div className="welcome-stickers" aria-hidden><span>🎀</span><span>🌸</span><span>💞</span></div>
    <div className="welcome-kicker">for the sweetest person ever</div>
    <h1 className="script">{C.WELCOME_TITLE}</h1><p>{C.WELCOME_SUB}</p>
    <div className="hero-cat"><span className="tiny-crown">♛</span><Cat c="#fff" size={220} className="big" /><span className="hero-heart h1">💗</span><span className="hero-heart h2">✨</span></div>
    <button className="glow" onClick={() => { sfx(784); setMusic(true); confetti(50); burst(innerWidth / 2, innerHeight / 2, 24); onOpen(); }}>Open Your Surprise ♡</button></div>);
}

function Cats({ onDone }) {
  const [n, setN] = useState(0);
  const r = () => { setN(x => x + 1); if (n === 3) onDone(); };
  return (<><h2 className="script">Meet the Gang</h2><p className="hint">Tap a head for hearts, tap a body to make them jump ♡</p>
    <div className="row"><Cat {...{ c: CATS.white[0], a: CATS.white[1] }} onReact={r} /><Cat c={CATS.black[0]} a={CATS.black[1]} eye={CATS.black[2]} mood="surprised" onReact={r} /><Cat c={CATS.pink[0]} a={CATS.pink[1]} mood="sleepy" stripe onReact={r} /><Cat c={CATS.orange[0]} a={CATS.orange[1]} eye="#6fcf97" stripe size={90} onReact={r} /></div></>);
}

function Letter({ onDone }) {
  const [open, setOpen] = useState(false), [show, setShow] = useState(false), [n, setN] = useState(0);
  const text = C.LETTER;
  useEffect(() => { if (!open) return; const t = setTimeout(() => setShow(true), 1000); return () => clearTimeout(t); }, [open]);
  useEffect(() => { if (!show) return; const id = setInterval(() => setN(x => { if (x >= text.length) { clearInterval(id); onDone(); return x; } return x + 1; }), 35); return () => clearInterval(id); }, [show]);
  return (<><h2 className="script">Someone has a little letter for you...</h2>
    <div className={`env ${open ? 'open' : ''}`} onClick={() => { setOpen(true); sfx(587); burst(innerWidth / 2, innerHeight / 2, 10); }} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && setOpen(true)}><div className="flap" /><div className="pocket" /><span className="seal">♡</span></div>
    {show && <div className="letter">{text.slice(0, n)}<span className="caret">|</span><div className="sig">{n >= text.length && `— ${C.YOUR_NAME}`}</div></div>}</>);
}

function Quiz({ onDone }) {
  const [i, setI] = useState(0), [r, setR] = useState(null);
  const q = C.QUIZ[i];
  if (!q) return <><h2 className="script">How Well Do You Know Us?</h2><Cat size={140} className="big" say="Perfect score, as always!" /><p>Every answer was right, {C.GIRLFRIEND_NAME} ♡</p></>;
  return (<><h2 className="script">How Well Do You Know Us?</h2><p className="hint">Question {i + 1} of {C.QUIZ.length}</p>
    <div className="card glass"><h3>{q.q}</h3>
      {r === null ? q.o.map(([t, rep]) => <button key={t} className="opt" onClick={() => { setR(rep); sfx(740); confetti(14); }}>{t}</button>)
        : <><Cat size={110} mood="happy" say={r} /><button className="glow" onClick={() => { setR(null); setI(i + 1); if (i + 1 >= C.QUIZ.length) onDone(); }}>{i + 1 >= C.QUIZ.length ? 'Finish ♡' : 'Next ♡'}</button></>}</div></>);
}

function Game({ onDone }) {
  const [hs, setHs] = useState([]), [score, setScore] = useState(0), id = useRef(0);
  useEffect(() => { if (score >= 10) return; const t = setInterval(() => setHs(h => [...h.slice(-12), { id: id.current++, x: 5 + Math.random() * 85 }]), 750); return () => clearInterval(t); }, [score]);
  const hit = (e, h) => { setHs(x => x.filter(y => y.id !== h.id)); burst(e.clientX, e.clientY, 4); sfx(880 + score * 40); setScore(s => { if (s + 1 === 10) { onDone(); confetti(60); } return s + 1; }); };
  return (<><h2 className="script">Catch the Hearts</h2><div className="score">💗 {score} / 10</div>
    <div className="arena glass">{score < 10 && hs.map(h => <button key={h.id} className="fall" style={{ left: h.x + '%' }} onPointerDown={e => hit(e, h)} onAnimationEnd={() => setHs(x => x.filter(y => y.id !== h.id))} aria-label="heart">💗</button>)}
      <div className="floor"><Cat size={70} /><Cat c="#3a3340" a="#8a6fa8" eye="#ffe27a" size={70} flip /></div>
      {score >= 10 && <div className="win"><h3>You collected 10 hearts, but you already have all of mine!</h3></div>}</div>
    <button className="glow" onClick={() => { setScore(0); setHs([]); }}>Restart ↺</button></>);
}

function Cards({ onDone }) {
  const [f, setF] = useState(new Set());
  const flip = (i, e) => { burst(e.clientX, e.clientY, 5); sfx(700 + i * 40); const s = new Set(f); s.add(i); setF(s); if (s.size === 5) { toast('You found enough reasons! (but there are more ♡)'); onDone(); } };
  return (<><h2 className="script">Little Things That Make You Special</h2><p className="hint">Tap the cards ♡</p>
    <div className="grid">{C.REASONS.map(([t, m], i) => <div key={t} className={`flip ${f.has(i) ? 'on' : ''}`} onClick={e => flip(i, e)}><div className="face front">💌<b>{t}</b></div><div className="face back">{m}</div></div>)}</div></>);
}

function Meter({ onDone }) {
  const [p, setP] = useState(0), [go, setGo] = useState(false);
  useEffect(() => { if (!go) return; const t = setInterval(() => setP(x => { if (x >= 1000) { clearInterval(t); onDone(); confetti(50); return 1000; } return x + 10; }), 60); return () => clearInterval(t); }, [go]);
  const msg = p >= 1000 ? 'ERROR! Love cannot be calculated.' : p >= 500 ? 'Completely in love.' : p >= 200 ? 'A little obsessed.' : p >= 100 ? 'Just getting started.' : '...';
  return (<><h2 className="script">How Much Do I Love You?</h2>
    <div className="meter"><div className="fill" style={{ width: Math.min(p, 100) + '%' }} /><span className="pct" style={{ transform: `scale(${1 + Math.min(p, 1000) / 800})` }}>{p}%</span></div>
    <p className="big-msg">{go ? msg : 'Press the button to find out'}</p>
    {!go && <button className="glow" onClick={() => { setGo(true); sfx(523); }}>Measure ♡</button>}
    {p >= 1000 && <div className="ring"><Cat size={130} mood="happy" />{[...Array(8)].map((_, i) => <span key={i} style={{ '--a': i * 45 + 'deg' }}>💗</span>)}</div>}</>);
}

function Surprise({ onDone }) {
  const [on, setOn] = useState(false), [k, setK] = useState(0);
  const hs = useMemo(() => Array.from({ length: 120 }, (_, i) => ({ l: Math.random() * 100, d: 4 + Math.random() * 5, dl: Math.random() * 4, s: 14 + Math.random() * 24, e: pick(['💗', '💖', '💕', '💞']) })), [k]);
  const go = () => { setOn(true); setK(x => x + 1); sfx(988); confetti(80); onDone(); };
  return (<><h2 className="script">One more thing...</h2>
    <button className="glow mystery" onClick={go}>Don't Click This...</button>
    {on && <div className="boom" key={k}>{hs.map((h, i) => <span key={i} style={{ left: h.l + '%', fontSize: h.s, animationDuration: h.d + 's', animationDelay: h.dl + 's' }}>{h.e}</span>)}
      <div className="sl"><Cat size={110} /></div><div className="sr"><Cat c="#3a3340" a="#8a6fa8" eye="#ffe27a" size={110} flip /></div><div className="su"><Cat c="#ffb6cf" a="#ff8fb1" size={100} /></div>
      <div className="boomtext"><h1 className="script">{C.SURPRISE_TITLE}</h1><p>{C.SURPRISE_SUB}</p>
        <button className="glow" onClick={go}>Replay ↺</button> <button className="glow alt" onClick={() => setOn(false)}>Back ♡</button></div></div>}</>);
}

function Final({ onDone, replay }) {
  const [hug, setHug] = useState(false);
  const stars = useMemo(() => Array.from({ length: 30 }, () => ({ l: Math.random() * 100, t: Math.random() * 60, d: Math.random() * 3 })), []);
  return (<div className="night">{stars.map((s, i) => <i key={i} className="star" style={{ left: s.l + '%', top: s.t + '%', animationDelay: s.d + 's' }} />)}<div className="moon" />
    <h2 className="script">{C.FINAL_TITLE}</h2><p>{C.FINAL_TEXT}</p>
    <div className="duo"><Cat size={130} hug={hug} /><Cat c="#3a3340" a="#8a6fa8" eye="#ffe27a" size={130} flip hug={hug} /></div>
    {hug && <h1 className="script hugtxt">BIGGEST HUG EVER!</h1>}
    <div><button className="glow" onClick={() => { setHug(true); onDone(); sfx(660); confetti(120); }}>Give Me A Virtual Hug ♡</button> <button className="glow alt" onClick={replay}>Replay ↺</button></div></div>);
}

const Decor = () => { const p = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ i, l: Math.random() * 100, d: 10 + Math.random() * 10, dl: -Math.random() * 15, s: 14 + Math.random() * 12 })), []); return (<div className="decor" aria-hidden><i className="blob b1" /><i className="blob b2" /><i className="blob b3" />{p.map(x => <span key={x.i} className="petal" style={{ left: x.l + '%', animationDuration: x.d + 's', animationDelay: x.dl + 's', fontSize: x.s }}>🌸</span>)}</div>); };
const Walker = () => <div className="walker"><Cat c="#ffc58a" a="#ff9f68" eye="#6fcf97" stripe size={64} /></div>;

function LittleSurprises({ onDone }) {
  const [message, setMessage] = useState('');
  const [opened, setOpened] = useState(false);
  const [hugs, setHugs] = useState(0);
  const notes = [
    'If I could bottle happiness, it would smell like your hugs. ♡',
    'Tiny reminder: you are loved more than all the stars. ✨',
    'You make ordinary days feel like my favourite story. 🌷',
    'If you were a flower, you would be the whole spring. 🌸',
    'I would choose you in every lifetime, in every universe. 💗',
    'You are my favourite notification and my safest place. 🎀',
    'Sending you one thousand tiny forehead kisses. 😽'
  ];
  const reveal = () => {
    setMessage(pick(notes));
    setOpened(true);
    setHugs(x => x + 1);
    confetti(18);
    sfx(784);
    if (!opened) onDone();
  };
  return (<><h2 className="script">A little pocket of happiness</h2>
    <p className="hint">There are tiny surprises hiding in here. Keep tapping. ♡</p>
    <div className="surprise-box glass">
      <div className="gift-wrap" onClick={reveal} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && reveal()} aria-label="Open a little surprise">
        <span className="gift-bow">🎀</span><span className="gift-icon">🎁</span><span className="gift-sparkle">✦</span>
      </div>
      <h3 className="script">A tiny gift for you</h3>
      <p>{message || 'Psst... tap the gift to unwrap a little love.'}</p>
      <div className="hug-counter">{Array.from({length: Math.min(hugs, 12)}, (_, i) => <span key={i}>💗</span>)}<small>{hugs ? `${hugs} little surprises opened` : 'Your hugs are waiting here'}</small></div>
      <button className="glow" onClick={reveal}>Open another surprise ♡</button>
    </div>
    <div className="floating-note">You + me + lots of cuddles = ♡</div></>);
}

const S = [Cats, Letter, Quiz, Game, Cards, Meter, LittleSurprises, Surprise, Final];
export default function App() {
  const [scene, setScene] = useState('welcome'), [un, setUn] = useState(1), [fin, setFin] = useState(new Set()), [mute, setMute] = useState(false), [top, setTop] = useState(false);
  const cur = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.classList.add('in')), { threshold: 0.12 });
    document.querySelectorAll('.sec > *').forEach((el, i) => { el.classList.add('rv'); el.style.transitionDelay = (i % 4) * 110 + 'ms'; io.observe(el); });
    return () => io.disconnect();
  }, [un, scene]);
  useEffect(() => {
    const click = e => burst(e.clientX, e.clientY, 2); const sc = () => { setTop(scrollY > 500); const r = document.documentElement; r.style.setProperty('--sy', scrollY); r.style.setProperty('--p', Math.min(1, scrollY / Math.max(1, r.scrollHeight - innerHeight))); };
    const mv = e => { if (Math.random() < 0.3) spark(e.clientX, e.clientY); if (cur.current) cur.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; };
    addEventListener('pointerdown', click); addEventListener('scroll', sc); addEventListener('pointermove', mv);
    return () => { removeEventListener('pointerdown', click); removeEventListener('scroll', sc); removeEventListener('pointermove', mv); };
  }, []);
  const finish = i => setFin(s => (s.has(i) ? s : new Set(s).add(i)));
  const unlock = i => { setUn(i + 1); setTimeout(() => document.getElementById('s' + i)?.scrollIntoView({ behavior: 'smooth' }), 100); };
  const replay = () => { setMusic(false); setMute(false); setScene('welcome'); setUn(1); setFin(new Set()); scrollTo(0, 0); };
  const open = () => { setScene('main'); toast(`Welcome, ${C.GIRLFRIEND_NAME} ♡`); };
  return (<>
    <div className="cursor" ref={cur}>💗</div><Decor />
    {scene === 'welcome' ? <Welcome onOpen={open} /> : <>
      <Hearts />
      <div className="progress"><div style={{ width: (fin.size / S.length) * 100 + '%' }} /><span className="ph" style={{ left: (fin.size / S.length) * 100 + '%' }}>💗</span></div><Walker />
      <button className="fab mute" onClick={() => { setMusic(mute); setMute(!mute); }} aria-label="toggle music">{mute ? '🔇' : '🎵'}</button>
      {top && <button className="fab up" onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} aria-label="back to top">↑</button>}
      <main>{S.slice(0, un).map((Sec, i) => <section id={'s' + i} key={i} className="sec"><Sec onDone={() => finish(i)} replay={replay} />
        {fin.has(i) && i === un - 1 && i < S.length - 1 && <button className="glow next" onClick={() => unlock(i + 1)}>Keep going ↓</button>}</section>)}</main></>}
  </>);
}
