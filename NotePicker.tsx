import { useState } from 'react'
import { Heart, ArrowLeft, Sparkles } from 'lucide-react'
import { Category, Note, nextNote } from '../lib/data'
type Props = { cat: Category; notes: Note[]; favs: Note[]; onToggle: (n: Note) => void; onBack: () => void }
export default function NotePicker({ cat, notes, favs, onToggle, onBack }: Props) {
  const pool = notes.filter(n => n.category_id === cat.id)
  const [note, setNote] = useState<Note | null>(null), [key, setKey] = useState(0), [busy, setBusy] = useState(false)
  const bg = cat.color === '#087F52' ? '#B9E4CC' : cat.color
  const pick = () => { if (busy) return; setBusy(true); setTimeout(() => { setNote(nextNote(cat.id, pool)); setKey(k => k + 1); setBusy(false) }, 650) }
  const isFav = !!note && favs.some(f => f.id === note.id)
  const Back = <button onClick={onBack} className="btn"><ArrowLeft size={20} /> Back to My Jar</button>
  return (
    <section className="mx-auto max-w-xl space-y-5 p-5">
      <div>{Back}</div>
      <h2 className="text-center font-hand text-4xl font-bold text-hiero">{cat.label}</h2>
      {busy ? (
        <svg viewBox="0 0 36 24" className="pick mx-auto my-10 w-40 drop-shadow-xl" aria-label="Picking a note"><rect width="36" height="24" rx="3" fill={bg} /><path d="M0 0L18 12 36 0" fill="#fff" opacity=".4" /></svg>
      ) : !note ? (
        <div className="py-6 text-center"><p className="mb-4">Tap the button and I will pull a note out of the jar for you.</p>
          <button onClick={pick} disabled={!pool.length} className="btn text-xl disabled:opacity-40">Pick a Note</button>
          {!pool.length && <p className="mt-3 text-sm">No notes here yet. Add some in /admin.</p>}
        </div>
      ) : (
        <div key={key} className="unfold rounded-md p-6 text-center shadow-xl" style={{ background: bg }} aria-live="polite">
          <p className="font-hand text-3xl leading-snug text-slate-800">{note.body}</p>
          <Sparkles className="float mx-auto mt-3 text-hiero" />
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button onClick={pick} className="btn-light">Give Me Another</button>
            <button onClick={() => onToggle(note)} className="btn">
              <Heart size={16} fill={isFav ? 'currentColor' : 'none'} /> {isFav ? 'Kept (tap to undo)' : 'Keep This Note'}</button>
          </div>
        </div>)}
      {note && !busy && <div className="text-center">{Back}</div>}
    </section>)
}
