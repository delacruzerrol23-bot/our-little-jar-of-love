const cols = ['#A8D8F0', '#B9E4CC', '#DCD5F5', '#087F52', '#DDF3FC', '#F8F8F0']
export default function Jar({ className }: { className?: string }) {
  const body = 'M45 70Q30 80 30 105L30 225Q30 245 52 245L148 245Q170 245 170 225L170 105Q170 80 155 70Z'
  return (
    <svg viewBox="0 0 200 260" className={className} role="img" aria-label="A glass jar full of folded paper notes">
      <defs><clipPath id="jarclip"><path d={body} /></clipPath></defs>
      <ellipse cx="100" cy="252" rx="62" ry="6" fill="#087F52" opacity=".15" />
      <path d={body} fill="#fff" fillOpacity=".4" />
      <g clipPath="url(#jarclip)">
        {Array.from({ length: 26 }, (_, i) => (
          <g key={i} transform={`translate(${34 + ((i * 37) % 108)} ${100 + ((i * 53) % 135)}) rotate(${((i * 29) % 70) - 35})`}>
            <rect width="34" height="22" rx="3" fill={cols[i % 6]} stroke="#fff" strokeOpacity=".6" /><path d="M0 0L17 11 34 0" fill="#fff" opacity=".4" /></g>))}
      </g>
      <path d={body} fill="none" stroke="#fff" strokeWidth="4" /><rect x="40" y="52" width="6" height="150" rx="3" fill="#fff" opacity=".55" transform="translate(-4 20)" />
      <rect x="38" y="46" width="124" height="26" rx="9" fill="#087F52" /><rect x="38" y="46" width="124" height="8" rx="4" fill="#fff" opacity=".2" />
      <path d="M100 50C80 28 66 40 84 52Z M100 50C120 28 134 40 116 52Z" fill="#A8D8F0" stroke="#fff" strokeWidth="2" /><circle cx="100" cy="51" r="6" fill="#DDF3FC" stroke="#fff" strokeWidth="2" />
    </svg>)
}
