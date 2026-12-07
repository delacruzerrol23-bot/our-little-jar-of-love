import type { CSSProperties } from 'react'
import { Heart } from 'lucide-react'
type P = { className?: string; style?: CSSProperties }
const Cloud = ({ className, style }: P) => (
  <svg viewBox="0 0 120 60" className={className} style={style} fill="#fff" aria-hidden><circle cx="35" cy="38" r="20" /><circle cx="62" cy="28" r="26" /><circle cx="88" cy="40" r="18" /><rect x="25" y="38" width="75" height="20" rx="10" /></svg>)
const Star = ({ className, style }: P) => (
  <svg viewBox="0 0 24 24" className={className} style={style} fill="#fff" aria-hidden><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6z" /></svg>)
const Vine = ({ className }: P) => (
  <svg viewBox="0 0 120 200" className={className} fill="none" aria-hidden>
    <path d="M10 200C20 150 70 130 60 80S40 20 60 0" stroke="#087F52" strokeWidth="3" strokeLinecap="round" />
    {[[22, 165, -30], [52, 135, 40], [62, 100, -40], [50, 62, 35], [52, 28, -35]].map(([x, y, r], i) =>
      <ellipse key={i} cx={x} cy={y} rx="14" ry="6.5" transform={`rotate(${r} ${x} ${y})`} fill={i % 2 ? '#B9E4CC' : '#087F52'} />)}
  </svg>)
const hearts = ['6%', '22%', '38%', '55%', '70%', '84%', '93%']
const stars: [string, string, string][] = [['12%', '8%', '0s'], ['80%', '12%', '1s'], ['50%', '22%', '2s'], ['25%', '45%', '.5s'], ['90%', '55%', '1.5s'], ['8%', '70%', '2.5s']]

export function Decor() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden>
      <Cloud className="drift absolute -left-6 top-8 w-32 opacity-90" />
      <Cloud className="drift absolute -right-8 top-36 w-44 opacity-80" style={{ animationDelay: '-5s' }} />
      <Cloud className="drift absolute bottom-40 left-[-20px] w-36 opacity-70" style={{ animationDelay: '-8s' }} />
      {stars.map(([l, t, d], i) => <Star key={i} className="twinkle absolute w-4" style={{ left: l, top: t, animationDelay: d }} />)}
      {hearts.map((l, i) => <Heart key={i} size={14 + (i % 3) * 5} fill={['#A8D8F0', '#B9E4CC', '#DCD5F5'][i % 3]} stroke="none"
        className="rise absolute bottom-0" style={{ left: l, animationDelay: `${i * 2}s`, animationDuration: `${12 + (i % 4) * 3}s` }} />)}
      <Vine className="absolute bottom-16 left-0 w-16 opacity-80" />
      <Vine className="absolute bottom-16 right-0 w-16 -scale-x-100 opacity-80" />
    </div>)
}
export function Chibi({ color, hair, label }: { color: string; hair: string; label: string }) {
  return (
    <svg viewBox="0 0 80 100" className="w-20" role="img" aria-label={label}>
      <rect x="22" y="58" width="36" height="34" rx="14" fill={color} /><circle cx="40" cy="38" r="26" fill="#FFF1E6" />
      <path d="M14 36C14 14 66 14 66 36 56 26 24 26 14 36Z" fill={hair} />
      <circle cx="31" cy="42" r="3" fill="#334155" /><circle cx="49" cy="42" r="3" fill="#334155" />
      <circle cx="25" cy="50" r="4" fill="#F9C6D0" opacity=".8" /><circle cx="55" cy="50" r="4" fill="#F9C6D0" opacity=".8" />
      <path d="M35 51Q40 56 45 51" stroke="#334155" strokeWidth="2" fill="none" strokeLinecap="round" /></svg>)
}
