import { useState } from 'react'
import { Mail, MailOpen } from 'lucide-react'
import { Letter } from '../lib/data'
export default function OpenWhen({ letters }: { letters: Letter[] }) {
  const [open, setOpen] = useState<string | null>(null)
  return (
    <section className="mx-auto max-w-md p-5">
      <h2 className="mb-4 text-center font-hand text-4xl text-hiero">Open When...</h2>
      <div className="grid grid-cols-2 gap-3">
        {letters.map(l => (
          <button key={l.id} onClick={() => setOpen(open === l.id ? null : l.id)} aria-expanded={open === l.id}
            className="rounded-lg bg-cream p-3 text-left shadow transition active:scale-95">
            {open === l.id ? <MailOpen className="text-hiero" /> : <Mail className="text-sky" />}
            <span className="mt-1 block font-bold">{l.occasion}</span>
          </button>))}
      </div>
      {letters.filter(l => l.id === open).map(l => (
        <div key={l.id} className="unfold mt-5 rounded-md bg-cream p-6 shadow-xl"><p className="font-hand text-2xl leading-relaxed">{l.body}</p></div>))}
    </section>)
}
