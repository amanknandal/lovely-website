import { useId, useState } from 'react';
import { CAT_MESSAGES } from './config';
import { burst, pick, sfx } from './fx';

export default function Cat({ c = '#fff', a = '#ffc2d9', eye = '#7ec8f0', stripe, size = 120, mood = 'happy', onReact, flip, hug, say: fixedSay, className = '' }) {
  const [say, setSay] = useState('');
  const [jump, setJump] = useState(false);
  const [blush, setBlush] = useState(false);
  const u = useId().replace(/:/g, '');
  const hl = 'h' + u;
  const sh = 's' + u;
  const talk = () => {
    setSay(pick(CAT_MESSAGES));
    window.setTimeout(() => setSay(''), 2400);
    onReact?.();
  };
  const head = e => {
    e.stopPropagation();
    burst(e.clientX, e.clientY, 12);
    sfx(988);
    setBlush(true);
    window.setTimeout(() => setBlush(false), 900);
    talk();
  };
  const body = () => {
    setJump(true);
    sfx(660);
    window.setTimeout(() => setJump(false), 650);
    talk();
  };
  const st = c === '#fff' ? '#e6d2de' : 'rgba(60,30,60,.22)';
  const Eye = ({ x }) => <g><ellipse cx={x} cy="58" rx="8.5" ry="10.5" fill="#fff"/><ellipse cx={x} cy="59" rx="7" ry="9.5" fill={eye}/><ellipse cx={x} cy="59.5" rx="3.6" ry="6.6" fill="#2a1a2e"/><circle cx={x-2.5} cy="54.5" r="3" fill="#fff"/><circle cx={x+2.5} cy="64" r="1.5" fill="#fff" opacity=".9"/><path d={`M${x-8.5} 56 q8.5 -9 17 0`} fill="none" stroke="#2a1a2e" strokeWidth="1.6" opacity=".45"/></g>;
  const Shade = ({ cx, cy, rx, ry }) => <><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${hl})`}/><ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${sh})`}/></>;
  return <div className={`cat ${jump ? 'jump' : ''} ${hug ? 'hug' : ''} ${blush ? 'blushing' : ''} ${className}`} style={{ width: size, transform: flip ? 'scaleX(-1)' : undefined }}>
    {(say || fixedSay) && <div className="bubble" style={{ transform: flip ? 'translateX(-50%) scaleX(-1)' : undefined }}>{say || fixedSay}</div>}
    <svg viewBox="0 0 140 150" onClick={body} role="img" aria-label="cute animated kitten">
      <defs><radialGradient id={hl} cx=".35" cy=".28" r=".7"><stop offset="0" stopColor="#fff" stopOpacity=".6"/><stop offset="1" stopColor="#fff" stopOpacity="0"/></radialGradient><radialGradient id={sh} cx=".5" cy=".45" r=".6"><stop offset=".6" stopColor="#6b3a63" stopOpacity="0"/><stop offset="1" stopColor="#6b3a63" stopOpacity=".3"/></radialGradient></defs>
      <ellipse cx="70" cy="147" rx="42" ry="4" fill="#9b6a96" opacity=".2"/>
      <g className="tail"><path d="M108 130 C142 132 140 90 120 96" fill="none" stroke={c} strokeWidth="14" strokeLinecap="round"/><path d="M108 127 C136 128 134 94 120 99" fill="none" stroke="#fff" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round"/></g>
      <g className="breathe"><ellipse cx="70" cy="112" rx="40" ry="33" fill={c} stroke={st} strokeWidth="1.5"/><Shade cx={70} cy={112} rx={40} ry={33}/><ellipse cx="70" cy="122" rx="20" ry="17" fill="#fff" opacity=".35"/>
        {stripe && <g stroke="rgba(0,0,0,.18)" strokeWidth="3" strokeLinecap="round" fill="none"><path d="M34 102 q7 3 5 12M106 102 q-7 3 -5 12M40 126 q6 0 7 6M100 126 q-6 0 -7 6"/></g>}
        <ellipse cx="54" cy="136" rx="10" ry="12" fill={c} stroke={st} strokeWidth="1.5"/><Shade cx={54} cy={136} rx={10} ry={12}/><g className="wave"><ellipse cx="86" cy="136" rx="10" ry="12" fill={c} stroke={st} strokeWidth="1.5"/><Shade cx={86} cy={136} rx={10} ry={12}/><path d="M82 142 v4 M86 142 v5 M90 142 v4" stroke={st} strokeWidth="1.2"/></g><path d="M50 142 v4 M54 142 v5 M58 142 v4" stroke={st} strokeWidth="1.2"/><path d="M44 92 Q70 108 96 92" fill="none" stroke={a} strokeWidth="6" strokeLinecap="round"/><circle cx="70" cy="102" r="5.5" fill="#ffd76a" stroke="#e9b84a"/><circle cx="68.5" cy="100" r="1.6" fill="#fff"/></g>
      <g className="headg" onClick={head} style={{ cursor: 'pointer' }}><g className="ear l"><path d="M26 50 L28 8 L60 34Z" fill={c} stroke={st} strokeWidth="1.5" strokeLinejoin="round"/><path d="M33 40 L34 18 L52 33Z" fill={a}/><path d="M38 34 l2 -8 M44 34 l1 -6" stroke="#fff" strokeOpacity=".6" strokeWidth="1.2"/></g><g className="ear r"><path d="M114 50 L112 8 L80 34Z" fill={c} stroke={st} strokeWidth="1.5" strokeLinejoin="round"/><path d="M107 40 L106 18 L88 33Z" fill={a}/><path d="M102 34 l-2 -8 M96 34 l-1 -6" stroke="#fff" strokeOpacity=".6" strokeWidth="1.2"/></g>
        <path d="M26 66 l-10 3 l9 3 l-8 6 l13 -2Z" fill={c} stroke={st} strokeWidth="1.2" strokeLinejoin="round"/><path d="M114 66 l10 3 l-9 3 l8 6 l-13 -2Z" fill={c} stroke={st} strokeWidth="1.2" strokeLinejoin="round"/><ellipse cx="70" cy="58" rx="46" ry="38" fill={c} stroke={st} strokeWidth="1.5"/><Shade cx={70} cy={58} rx={46} ry={38}/>
        {stripe && <g stroke="rgba(0,0,0,.2)" strokeWidth="3" strokeLinecap="round" fill="none"><path d="M70 22 v11 M59 24 l2 9 M81 24 l-2 9"/></g>}
        {mood === 'sleepy' ? <g stroke="#2a1a2e" strokeWidth="2.6" fill="none" strokeLinecap="round"><path d="M41 58 q9 8 18 0M81 58 q9 8 18 0M41 58 l-3 3M99 58 l3 3"/></g> : <g className="eyes"><Eye x={50}/><Eye x={90}/></g>}
        <ellipse cx="34" cy="74" rx="8" ry="5" fill="#ff8fb8" opacity={blush ? '.95' : '.5'}/><ellipse cx="106" cy="74" rx="8" ry="5" fill="#ff8fb8" opacity={blush ? '.95' : '.5'}/><g className="freckles" fill="#d99bb0" opacity=".55"><circle cx="42" cy="82" r="1"/><circle cx="47" cy="84" r=".8"/><circle cx="98" cy="82" r="1"/><circle cx="93" cy="84" r=".8"/></g><path d="M64 69 q6 -3 12 0 q-1 6 -6 8 q-5 -2 -6 -8Z" fill="#ff7fa6"/><ellipse cx="68" cy="69.5" rx="2" ry="1" fill="#fff" opacity=".7"/>{mood === 'surprised' ? <ellipse cx="70" cy="85" rx="3.5" ry="4.5" fill="#c4527a"/> : <path d="M70 77 v3 M70 80 q-5 6 -11 1 M70 80 q5 6 11 1" fill="none" stroke="#6b3a63" strokeWidth="1.8" strokeLinecap="round"/>}<g stroke="#9b7a94" strokeOpacity=".6" strokeWidth="1.2" fill="none" strokeLinecap="round"><path d="M30 74 q-14 -4 -22 -2M30 79 q-14 1 -22 5M110 74 q14 -4 22 -2M110 79 q14 1 22 5"/></g></g>
      {mood === 'sleepy' && <g className="zzs" fill="#b07cff" fontWeight="700"><text className="zz" x="112" y="30" fontSize="16">z</text><text className="zz z2" x="122" y="16" fontSize="12">z</text></g>}
    </svg>
  </div>;
}
