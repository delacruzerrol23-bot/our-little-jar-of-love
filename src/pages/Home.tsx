import { useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import * as Icons from 'lucide-react'
import { Heart, Home as HomeIcon, Mail, Gift, ArrowLeft } from 'lucide-react'
import { useContent, favorites, Category, Note } from '../lib/data'
import NotePicker from '../components/NotePicker'
import OpenWhen from '../components/OpenWhen'
import DailyEnvelope from '../components/DailyEnvelope'
import { Decor, Chibi } from '../components/Decor'
import Jar from '../components/Jar'

type View = 'landing' | 'jar' | 'cat' | 'letters' | 'daily' | 'favs'
const ICONS = Icons as unknown as Record<string, LucideIcon>
export default function Home() {
  const c = useContent()
  const [view, setView] = useState<View>('landing')
  const [cat, setCat] = useState<Category | null>(null)
  const [favs, setFavs] = useState<Note[]>(() => favorites.all())
  const toggle = (n: Note) => setFavs(favorites.toggle(n))

  if (view === 'landing') return (
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-b from-sky via-cloud to-ice px-6 pb-10 pt-8 text-center">
      <Decor />
      <div className="relative z-10 mx-auto max-w-xl">
        <p className="mb-2 text-xs">Version 2</p><Jar className="float mx-auto w-48 md:w-60" />
        <h1 className="mt-2 font-hand text-5xl font-bold text-hiero md:text-6xl">Our Little Jar of Love</h1>
        <p className="mt-1 text-lg">A little collection of everything I want you to know.</p>
        <p className="mx-auto mt-5 font-hand text-2xl leading-snug">{c.intro}</p>
        <button onClick={() => setView('jar')} className="btn float mt-8 px-10 text-xl">
          Open Your Jar <Heart size={18} fill="currentColor" /></button>
        <div className="mt-8 flex items-end justify-center gap-2">
          <Chibi color="#087F52" hair="#334155" label="Placeholder chibi of you" />
          <Heart className="mb-14 text-hiero" size={22} fill="currentColor" />
          <Chibi color="#A8D8F0" hair="#8B5E3C" label="Placeholder chibi of her" />
        </div>
      </div>
    </main>)

  const tabs: [View, string, LucideIcon][] = [['jar', 'Jar', HomeIcon], ['letters', 'Open When', Mail], ['daily', 'Today', Gift], ['favs', 'Favorites', Heart]]
  return (
    <main className="relative min-h-screen bg-gradient-to-b from-cloud to-ice pb-28">
      <Decor />
      <div className="relative z-10">
        <header className="flex items-center justify-between px-5 pt-5">
          <button onClick={() => setView('landing')} className="btn-light"><ArrowLeft size={16} /> Cover</button>
          <span className="font-hand text-2xl font-bold text-hiero">Our Little Jar of Love</span>
        </header>
        {view === 'jar' && (
          <section className="mx-auto grid max-w-3xl gap-3 p-5 md:grid-cols-2">
            <div className="text-center md:col-span-2"><p className="font-hand text-3xl text-hiero md:text-4xl">What do you need today?</p><p>Tap a card to open that part of your jar.</p></div>
            {c.categories.map(k => { const I = ICONS[k.icon] || Heart; const dark = k.color === '#087F52'; return (
              <button key={k.id} onClick={() => { setCat(k); setView('cat') }} className="flex w-full items-center gap-4 rounded-3xl border-2 border-white p-4 text-left shadow-md transition active:scale-95"
                style={{ background: k.color, color: dark ? '#fff' : '#1e293b' }}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-white/70 text-hiero"><I size={24} /></span>
                <span className="flex-1"><b className="block text-lg leading-tight">{k.label}</b><span className="text-sm opacity-80">{c.notes.filter(n => n.category_id === k.id).length} notes</span></span>
              </button>) })}
          </section>)}
        {view === 'cat' && cat && <NotePicker cat={cat} notes={c.notes} favs={favs} onToggle={toggle} onBack={() => setView('jar')} />}
        {view === 'letters' && <OpenWhen letters={c.letters} />}
        {view === 'daily' && <DailyEnvelope notes={c.notes} favs={favs} onToggle={toggle} />}
        {view === 'favs' && (
          <section className="mx-auto max-w-xl space-y-3 p-5">
            <h2 className="text-center font-hand text-4xl font-bold text-hiero">Notes I'm keeping</h2>
            {favs.map(n => (
              <div key={n.id} className="rounded-md bg-cream p-4 shadow"><p className="font-hand text-2xl">{n.body}</p>
                <button onClick={() => toggle(n)} className="btn-light mt-3"><Heart size={16} fill="currentColor" /> Remove</button></div>))}
            {!favs.length && <p className="text-center">Tap Keep This Note on any note and it will live here.</p>}
          </section>)}
      </div>
      <nav className="fixed inset-x-3 bottom-3 z-20 mx-auto flex max-w-xl justify-around gap-1 rounded-3xl border-2 border-hiero/40 bg-white p-2 shadow-xl" aria-label="Main">
        {tabs.map(([id, label, I]) => { const on = view === id || (id === 'jar' && view === 'cat'); return (
          <button key={id} onClick={() => setView(id)} aria-current={on ? 'page' : undefined}
            className={`relative flex min-h-[3.5rem] flex-1 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-2 text-xs font-bold md:text-sm ${on ? 'bg-hiero text-white' : 'text-hiero'}`}>
            <I size={24} />{label}
            {id === 'favs' && favs.length > 0 && <span className="absolute -right-1 -top-1 grid min-w-[18px] place-items-center rounded-full bg-sky px-1 text-[10px] text-slate-800">{favs.length}</span>}
          </button>) })}
      </nav>
    </main>)
}
