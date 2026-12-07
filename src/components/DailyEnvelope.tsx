import { useState } from 'react'
import { Mail } from 'lucide-react'
import { Note, daily, nextNote } from '../lib/data'
export default function DailyEnvelope({ notes }: { notes: Note[] }) {
  const [rec, setRec] = useState(() => { const o = daily.opened(); return o && o.date === daily.today() ? o.note : null })
  const open = () => { const n = nextNote('daily', notes); if (n) { daily.save(n); setRec(n) } }
  return (
    <section className="mx-auto max-w-md p-5 text-center">
      <h2 className="font-hand text-4xl text-hiero">A Little Something for Today</h2>
      {rec ? <div className="unfold mt-4 rounded-md bg-cream p-6 shadow-xl"><p className="font-hand text-3xl">{rec.body}</p><p className="mt-3 text-sm">Come back tomorrow for another ♡</p></div>
        : <button onClick={open} className="float mt-4 rounded-lg bg-cream p-8 shadow-xl"><Mail size={48} className="mx-auto text-hiero" /><span className="mt-2 block font-bold">Break the seal</span></button>}
    </section>)
}
