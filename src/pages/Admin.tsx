import { useEffect, useState, FormEvent } from 'react'
import { Trash2, Save, Plus } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { Category, Content, Table, loadContent, save, localMode, resetLocal } from '../lib/data'

const inp = 'w-full rounded-xl border border-sky bg-white p-3'
const btn = 'inline-flex items-center gap-2 rounded-full bg-hiero px-5 py-3 font-bold text-white shadow active:scale-95'
type Run = (fn: () => Promise<void>, ok?: string) => Promise<void>

export default function Admin() {
  const [authed, setAuthed] = useState(localMode), [err, setErr] = useState('')
  useEffect(() => { supabase?.auth.getSession().then(({ data }) => setAuthed(!!data.session)) }, [])
  const login = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = new FormData(e.currentTarget)
    const { error } = await supabase!.auth.signInWithPassword({ email: String(f.get('email')), password: String(f.get('password')) })
    if (error) setErr(error.message); else setAuthed(true)
  }
  if (!authed) return (
    <form onSubmit={login} className="mx-auto mt-20 flex max-w-xs flex-col gap-3 p-4">
      <h1 className="font-hand text-4xl text-hiero">Admin sign in</h1>
      <input name="email" type="email" required placeholder="Email" className={inp} />
      <input name="password" type="password" required placeholder="Password" className={inp} />
      <button className={btn}>Sign in</button>{err && <p role="alert" className="text-sm text-red-600">{err}</p>}
    </form>)
  return <Dashboard onOut={() => { supabase?.auth.signOut(); setAuthed(localMode) }} />
}

function Dashboard({ onOut }: { onOut: () => void }) {
  const [c, setC] = useState<Content | null>(null), [tab, setTab] = useState<'notes' | 'letters' | 'intro'>('notes'), [msg, setMsg] = useState(''), [intro, setIntro] = useState('')
  const load = () => loadContent(true).then(d => { setC(d); setIntro(d.intro) })
  useEffect(() => { load() }, [])
  const run: Run = async (fn, ok = 'Saved') => { await fn(); setMsg(ok); await load(); setTimeout(() => setMsg(''), 2000) }
  if (!c) return <p className="p-6">Loading...</p>
  return (
    <main className="mx-auto max-w-2xl space-y-4 p-4 pb-20">
      <header className="flex items-center justify-between"><h1 className="font-hand text-4xl font-bold text-hiero">Jar dashboard</h1>
        <span className="flex gap-3 text-sm font-bold text-hiero"><a href="/" className="underline">View website</a>{!localMode && <button onClick={onOut}>Sign out</button>}</span></header>
      {localMode && <div className="rounded-2xl bg-lav p-4 text-sm">Local mode: your edits save only in this browser, so your girlfriend can't see them yet. Connect Supabase (see README) to publish for her.
        <button onClick={() => { resetLocal(); load() }} className="ml-2 font-bold underline">Reset to samples</button></div>}
      {msg && <p role="status" className="fixed left-1/2 top-4 z-30 -translate-x-1/2 rounded-full bg-hiero px-5 py-2 font-bold text-white shadow-lg">{msg}</p>}
      <div className="flex gap-2">{(['notes', 'letters', 'intro'] as const).map(t => (
        <button key={t} onClick={() => setTab(t)} className={`rounded-full px-4 py-2 font-bold shadow ${tab === t ? 'bg-hiero text-white' : 'bg-white text-hiero'}`}>{{ notes: 'Notes', letters: 'Open When', intro: 'Intro message' }[t]}</button>))}</div>
      {tab === 'intro' ? (
        <div className="space-y-3"><textarea value={intro} onChange={e => setIntro(e.target.value)} rows={5} className={inp} aria-label="Intro message" />
          <button onClick={() => run(() => save.intro(intro))} className={btn}><Save size={16} /> Save changes</button></div>
      ) : (<>
        <AddForm t={tab} cats={c.categories} run={run} />
        <ul className="space-y-3">{(tab === 'notes' ? c.notes : c.letters).map(r => <Row key={r.id} t={tab} row={r} cats={c.categories} run={run} />)}</ul>
        {!(tab === 'notes' ? c.notes : c.letters).length && <p>Nothing here yet. Add the first one above.</p>}
      </>)}
    </main>)
}

function AddForm({ t, cats, run }: { t: Table; cats: Category[]; run: Run }) {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const form = e.currentTarget, f = new FormData(form), body = String(f.get('body'))
    run(() => save.upsert(t, t === 'notes' ? { category_id: String(f.get('a')), body } : { occasion: String(f.get('a')), body }), 'Added'); form.reset()
  }
  return (
    <form onSubmit={submit} className="space-y-2 rounded-2xl bg-cream p-4 shadow">
      <h2 className="font-bold">{t === 'notes' ? 'Add a note' : 'Add an Open When letter'}</h2>
      {t === 'notes' ? <select name="a" className={inp}>{cats.map(k => <option key={k.id} value={k.id}>{k.label}</option>)}</select>
        : <input name="a" required placeholder="Open when she..." className={inp} />}
      <textarea name="body" required rows={3} placeholder="Write it here" className={inp} />
      <button className={btn}><Plus size={16} /> Add</button>
    </form>)
}

function Row({ t, row, cats, run }: { t: Table; row: any; cats: Category[]; run: Run }) {
  const [d, setD] = useState(row), dirty = JSON.stringify(d) !== JSON.stringify(row)
  return (
    <li className="space-y-2 rounded-2xl bg-white p-4 shadow">
      {t === 'notes' ? <select value={d.category_id} onChange={e => setD({ ...d, category_id: e.target.value })} className={inp}>{cats.map(k => <option key={k.id} value={k.id}>{k.label}</option>)}</select>
        : <input value={d.occasion} onChange={e => setD({ ...d, occasion: e.target.value })} className={inp} aria-label="Open when" />}
      <textarea value={d.body} rows={3} onChange={e => setD({ ...d, body: e.target.value })} className={inp} aria-label="Message" />
      <div className="flex gap-2">
        <button disabled={!dirty} onClick={() => run(() => save.upsert(t, d))} className={btn + ' disabled:opacity-40'}><Save size={16} /> Save changes</button>
        <button onClick={() => confirm('Delete this?') && run(() => save.remove(t, row.id), 'Deleted')} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 font-bold text-red-600 ring-1 ring-red-300"><Trash2 size={16} /> Delete</button>
      </div>
    </li>)
}
