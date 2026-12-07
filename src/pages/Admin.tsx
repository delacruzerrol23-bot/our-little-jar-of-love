import { useEffect, useState, FormEvent } from 'react'
import { Trash2 } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { Category, PLACEHOLDER } from '../lib/data'

export default function Admin() {
  const [authed, setAuthed] = useState(false), [err, setErr] = useState('')
  useEffect(() => { supabase?.auth.getSession().then(({ data }) => setAuthed(!!data.session)) }, [])
  if (!supabase) return <p className="p-6">Add your Supabase keys to <code>.env</code> to use the admin panel.</p>
  const login = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = new FormData(e.currentTarget)
    const { error } = await supabase!.auth.signInWithPassword({ email: String(f.get('email')), password: String(f.get('password')) })
    error ? setErr(error.message) : setAuthed(true)
  }
  if (!authed) return (
    <form onSubmit={login} className="mx-auto mt-20 flex max-w-xs flex-col gap-3 p-4">
      <h1 className="font-hand text-3xl text-hiero">Admin</h1>
      <input name="email" type="email" required placeholder="Email" className="rounded border p-2" />
      <input name="password" type="password" required placeholder="Password" className="rounded border p-2" />
      <button className="rounded bg-hiero p-2 font-bold text-white">Sign in</button>{err && <p role="alert" className="text-sm text-red-600">{err}</p>}
    </form>)
  return <Dashboard onOut={() => { supabase!.auth.signOut(); setAuthed(false) }} />
}

function Dashboard({ onOut }: { onOut: () => void }) {
  const db = supabase!
  const [cats, setCats] = useState<Category[]>(PLACEHOLDER.categories)
  const [notes, setNotes] = useState<any[]>([]), [intro, setIntro] = useState('')
  const load = async () => {
    setCats((await db.from('categories').select('*').order('sort')).data || PLACEHOLDER.categories)
    setNotes((await db.from('notes').select('*').order('created_at', { ascending: false })).data || [])
    setIntro((await db.from('settings').select('value').eq('key', 'intro_message').maybeSingle()).data?.value || '')
  }
  useEffect(() => { load() }, [])
  const add = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const form = e.currentTarget, f = new FormData(form)
    await db.from('notes').insert({ category_id: f.get('cat'), body: f.get('body') }); form.reset(); load()
  }
  return (
    <main className="mx-auto max-w-2xl space-y-6 p-4">
      <header className="flex justify-between"><h1 className="font-hand text-3xl text-hiero">Jar dashboard</h1><button onClick={onOut}>Sign out</button></header>
      <section className="space-y-2"><h2 className="font-bold">Intro message</h2>
        <textarea value={intro} onChange={e => setIntro(e.target.value)} className="w-full rounded border p-2" rows={3} />
        <button onClick={() => db.from('settings').upsert({ key: 'intro_message', value: intro })} className="rounded bg-hiero px-3 py-1 text-white">Save changes</button></section>
      <form onSubmit={add} className="space-y-2"><h2 className="font-bold">Add a note</h2>
        <select name="cat" className="w-full rounded border p-2">{cats.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}</select>
        <textarea name="body" required className="w-full rounded border p-2" rows={3} /><button className="rounded bg-hiero px-3 py-1 text-white">Add note</button></form>
      <ul className="space-y-2">{notes.map(n => (
        <li key={n.id} className="flex items-start justify-between gap-2 rounded bg-white p-3 shadow">
          <span><b className="text-xs">{n.category_id}</b><br />{n.body}</span>
          <button aria-label="Delete note" onClick={async () => { await db.from('notes').delete().eq('id', n.id); load() }}><Trash2 size={18} /></button></li>))}</ul>
      <p className="text-sm">Preview at <a className="underline" href="/" target="_blank">the home page</a>; changes save to Supabase instantly.</p>
    </main>)
}
