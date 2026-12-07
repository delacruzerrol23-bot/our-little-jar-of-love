import { useState } from 'react'
import * as Icons from 'lucide-react'
import { useContent, favorites, Category } from '../lib/data'
import NotePicker from '../components/NotePicker'
import OpenWhen from '../components/OpenWhen'
import DailyEnvelope from '../components/DailyEnvelope'

type View = 'landing' | 'jar' | 'cat' | 'letters' | 'daily' | 'favs'
const ICONS = Icons as unknown as Record<string, React.ComponentType<{ size?: number }>>
export default function Home() {
  const c = useContent()
  const [view, setView] = useState<View>('landing')
  const [cat, setCat] = useState<Category | null>(null)
  const nav = (v: View, label: string) => <button onClick={() => setView(v)} className="shrink-0 rounded-full bg-white px-4 py-2 text-sm font-bold text-hiero shadow">{label}</button>

  if (view === 'landing') return (
    <main className="min-h-screen bg-gradient-to-b from-sky to-ice px-6 py-10 text-center">
      <div className="float mx-auto mb-6 h-56 w-40 rounded-b-[3rem] rounded-t-xl border-4 border-white/80 bg-white/40 p-3" role="img" aria-label="A glass jar full of folded notes">
        <div className="mt-24 flex flex-wrap gap-1">{['#A8D8F0','#B9E4CC','#DCD5F5','#087F52','#DDF3FC','#F8F8F0','#B9E4CC','#A8D8F0'].map((col, i) => <span key={i} className="h-6 w-8 rounded-sm shadow" style={{ background: col, transform: `rotate(${i * 25}deg)` }} />)}</div>
      </div>
      <h1 className="font-hand text-5xl text-hiero">Our Little Jar of Love</h1>
      <p className="mt-1 text-lg">A little collection of everything I want you to know.</p>
      <p className="mx-auto mt-5 max-w-sm font-hand text-2xl leading-snug">{c.intro}</p>
      <button onClick={() => setView('jar')} className="mt-8 rounded-full bg-hiero px-8 py-3 font-bold text-white shadow-lg">Open Your Jar ♡</button>
      {/* TODO: chibi placeholders; swap for settings.chibi_him / chibi_her image URLs */}
    </main>)

  return (
    <main className="min-h-screen pb-10">
      <nav className="sticky top-0 z-10 flex gap-2 overflow-x-auto bg-ice/90 p-3 backdrop-blur">
        {nav('jar', 'My Jar')}{nav('letters', 'Open When')}{nav('daily', 'Today')}{nav('favs', `Favorites (${favorites.all().length})`)}
      </nav>
      {view === 'jar' && (
        <section className="mx-auto grid max-w-md gap-3 p-5">
          {c.categories.map(k => { const I = ICONS[k.icon] || Icons.Heart; return (
            <button key={k.id} onClick={() => { setCat(k); setView('cat') }} className="flex items-center gap-3 rounded-2xl p-4 text-left shadow active:scale-95"
              style={{ background: k.color, color: k.color === '#087F52' ? '#fff' : '#1e293b' }}><I size={26} /><b>{k.label}</b></button>) })}
        </section>)}
      {view === 'cat' && cat && <NotePicker cat={cat} notes={c.notes} onBack={() => setView('jar')} />}
      {view === 'letters' && <OpenWhen letters={c.letters} />}
      {view === 'daily' && <DailyEnvelope notes={c.notes} />}
      {view === 'favs' && (
        <section className="mx-auto max-w-md space-y-3 p-5">
          {favorites.all().map(n => <p key={n.id} className="rounded-md bg-cream p-4 font-hand text-2xl shadow">{n.body}</p>)}
          {!favorites.all().length && <p className="text-center">Notes you keep ♡ will live here.</p>}
        </section>)}
    </main>)
}
