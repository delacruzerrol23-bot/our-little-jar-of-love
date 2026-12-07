import { useState } from 'react'
import { Heart, ArrowLeft, Sparkles } from 'lucide-react'
import { Category, Note, favorites, nextNote } from '../lib/data'

export default function NotePicker({ cat, notes, onBack }: { cat: Category; notes: Note[]; onBack: () => void }) {
  const pool = notes.filter(n => n.category_id === cat.id)
  const [note, setNote] = useState<Note | null>(null)
  const [key, setKey] = useState(0)
  const [kept, setKept] = useState(() => favorites.all())
  const pick = () => { setNote(nextNote(cat.id, pool)); setKey(k => k + 1) }
  const isFav = note && kept.some(f => f.id === note.id)
  return (
    <section className="mx-auto max-w-md p-5 text-center">
      <button onClick={onBack} className="mb-4 inline-flex items-center gap-1 text-hiero"><ArrowLeft size={18} /> Back to My Jar</button>
      <h2 className="font-hand text-4xl text-hiero">{cat.label}</h2>
      {!note ? (
        <div className="mt-8">
          <div className="mx-auto mb-6 grid w-56 grid-cols-4 gap-2" aria-hidden>
            {pool.slice(0, 8).map((n, i) => <div key={n.id} className="h-10 rounded-sm shadow" style={{ background: cat.color, transform: `rotate(${(i % 3) * 8 - 8}deg)` }} />)}
          </div>
          <button onClick={pick} disabled={!pool.length} className="rounded-full bg-hiero px-6 py-3 font-bold text-white shadow-lg active:scale-95 disabled:opacity-40">Pick a Note</button>
          {!pool.length && <p className="mt-3 text-sm">No notes here yet. Add some in /admin.</p>}
        </div>
      ) : (
        <div key={key} className="unfold mt-6 rounded-md p-6 shadow-xl" style={{ background: cat.color === '#087F52' ? '#B9E4CC' : cat.color }} aria-live="polite">
          <p className="font-hand text-3xl leading-snug text-slate-800">{note.body}</p>
          <Sparkles className="float mx-auto mt-3 text-hiero" />
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm font-bold">
            <button onClick={pick} className="rounded-full bg-white px-4 py-2">Give Me Another</button>
            <button onClick={() => setKept(favorites.toggle(note))} className="inline-flex items-center gap-1 rounded-full bg-hiero px-4 py-2 text-white">
              <Heart size={16} fill={isFav ? 'currentColor' : 'none'} /> {isFav ? 'Kept ♡' : 'Keep This Note ♡'}</button>
          </div>
        </div>
      )}
    </section>
  )
}
