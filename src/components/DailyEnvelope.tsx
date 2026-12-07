import { useState } from 'react'
import { Mail, Heart } from 'lucide-react'
import { Note, daily, nextNote } from '../lib/data'
export default function DailyEnvelope({ notes, favs, onToggle }: { notes: Note[]; favs: Note[]; onToggle: (n: Note) => void }) {
  const [rec, setRec] = useState(() => { const o = daily.opened(); return o && o.date === daily.today() ? o.note : null })
  const open = () => { const n = nextNote('daily', notes); if (n) { daily.save(n); setRec(n) } }
  const isFav = !!rec && favs.some(f => f.id === rec.id)
  return (
    <section className="mx-auto max-w-xl p-5 text-center">
      <h2 className="font-hand text-4xl font-bold text-hiero">A Little Something for Today</h2>
      {rec ? <div className="unfold mt-5 rounded-md bg-cream p-6 shadow-xl"><p className="font-hand text-3xl">{rec.body}</p>
        <button onClick={() => onToggle(rec)} className="btn mt-4"><Heart size={16} fill={isFav ? 'currentColor' : 'none'} /> {isFav ? 'Kept (tap to undo)' : 'Keep This Note'}</button>
        <p className="mt-3 text-sm">Come back tomorrow for another one.</p></div>
        : <button onClick={open} className="float mt-6 rounded-2xl border-4 border-hiero bg-cream p-10 shadow-xl"><Mail size={56} className="mx-auto text-hiero" /><span className="mt-3 block text-lg font-bold">Tap to open today's note</span></button>}
    </section>)
}
