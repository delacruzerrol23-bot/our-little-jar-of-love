import { useEffect, useState } from 'react'
import { supabase } from './supabase'
export type Category = { id: string; label: string; color: string; icon: string }
export type Note = { id: string; category_id: string; body: string }
export type Letter = { id: string; occasion: string; title?: string; body: string }

export const PLACEHOLDER = {
  intro: "Hi, my love! I made this little place just for you. Whenever you need a smile, a reminder, or just a little piece of me, there's always a note waiting for you here.",
  categories: [
    { id: 'reasons', label: 'Reasons Why I Love You', color: '#A8D8F0', icon: 'Heart' },
    { id: 'memories', label: 'Remember When...', color: '#B9E4CC', icon: 'Camera' },
    { id: 'quotes', label: 'Quotes & Lyrics', color: '#DCD5F5', icon: 'Music' },
    { id: 'future', label: 'We Have to Do This!', color: '#087F52', icon: 'MapPin' },
    { id: 'misc', label: 'Miscellaneous', color: '#DDF3FC', icon: 'Sparkles' },
  ] as Category[],
  notes: [
    ['reasons', 'The way you laugh at your own jokes before the punchline.'], ['reasons', 'You make ordinary days feel like little adventures.'], ['reasons', 'You remember the tiny things I say. It means more than you know.'],
    ['memories', 'Remember when we got lost and ended up finding the best snack ever?'], ['memories', 'Remember our first long call? I did not want it to end.'],
    ['quotes', '"You are my favorite place to go when my mind searches for peace."'], ['quotes', 'A song that reminds me of you: (add yours here)'],
    ['future', 'We have to try that dessert place you keep talking about.'], ['future', 'We have to watch the sunset somewhere new together.'],
    ['misc', 'Inside joke reminder: you know the one. 🌿'], ['misc', 'Random compliment: your smile fixes my whole day.'],
  ].map(([category_id, body], i) => ({ id: 'p' + i, category_id, body })) as Note[],
  letters: [
    ['Misses me', 'Close your eyes. I am right there, holding your hand.'], ['Feels sad', 'It is okay to feel this. I am proud of you, and I am here.'],
    ['Feels tired', 'Rest. You do not have to earn it.'], ['Feels insecure', 'You are enough, exactly as you are.'],
    ['Needs motivation', 'You have done harder things than this. I believe in you.'], ["Can't sleep", 'Breathe slow. Tomorrow can wait. I am thinking of you.'],
    ['Needs reassurance', 'I choose you. Today, tomorrow, and on the messy days too.'], ['Has a bad day', 'Bad day, but you still have me. Let me make it softer.'],
  ].map(([occasion, body], i) => ({ id: 'l' + i, occasion, body })) as Letter[],
}

export type Content = typeof PLACEHOLDER
export const localMode = !supabase
const LS = 'jar:local'
type Local = { intro?: string; notes?: Note[]; letters?: Letter[] }
const getL = (): Local => { try { return JSON.parse(localStorage.getItem(LS) || '{}') } catch { return {} } }
const setL = (l: Local) => localStorage.setItem(LS, JSON.stringify(l))

// raw=true (admin) shows only real database rows; visitors fall back to placeholders when a table is empty.
export async function loadContent(raw = false): Promise<Content> {
  if (!supabase) { const l = getL(); return { ...PLACEHOLDER, intro: l.intro ?? PLACEHOLDER.intro, notes: l.notes ?? PLACEHOLDER.notes, letters: l.letters ?? PLACEHOLDER.letters } }
  const [c, n, l, s] = await Promise.all([
    supabase.from('categories').select('*').order('sort'), supabase.from('notes').select('*').order('created_at'),
    supabase.from('letters').select('*').order('sort'), supabase.from('settings').select('*')])
  const intro = s.data?.find(r => r.key === 'intro_message')?.value
  const pick = <T,>(rows: T[] | null, f: T[]): T[] => (rows?.length || raw ? rows || [] : f)
  return { intro: intro || (raw ? '' : PLACEHOLDER.intro), categories: c.data?.length ? c.data : PLACEHOLDER.categories,
    notes: pick(n.data, PLACEHOLDER.notes), letters: pick(l.data, PLACEHOLDER.letters) }
}
export function useContent() {
  const [d, setD] = useState<Content>(PLACEHOLDER)
  useEffect(() => { loadContent().then(setD) }, [])
  return d
}
export type Table = 'notes' | 'letters'
export const save = {
  async intro(v: string) { if (supabase) await supabase.from('settings').upsert({ key: 'intro_message', value: v }); else setL({ ...getL(), intro: v }) },
  async upsert(t: Table, row: Record<string, any>) {
    if (supabase) { const { id, ...rest } = row; if (id) await supabase.from(t).update(rest).eq('id', id); else await supabase.from(t).insert(rest); return }
    const l = getL(); const list: any[] = [...(l[t] ?? PLACEHOLDER[t])]; const i = list.findIndex(x => x.id === row.id)
    if (i >= 0) list[i] = { ...list[i], ...row }; else list.push({ ...row, id: 'x' + Date.now() })
    setL({ ...l, [t]: list })
  },
  async remove(t: Table, id: string) {
    if (supabase) { await supabase.from(t).delete().eq('id', id); return }
    const l = getL(); setL({ ...l, [t]: [...(l[t] ?? PLACEHOLDER[t])].filter((x: any) => x.id !== id) })
  },
}
export const resetLocal = () => localStorage.removeItem(LS)

const read = <T,>(k: string, f: T): T => { try { return JSON.parse(localStorage.getItem(k) || '') as T } catch { return f } }
const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage unavailable */ } }

export const favorites = {
  all: () => read<Note[]>('jar:favs', []),
  toggle(n: Note) { const a = this.all(); const next = a.some(x => x.id === n.id) ? a.filter(x => x.id !== n.id) : [...a, n]; write('jar:favs', next); return next },
}
export const daily = {
  today: () => new Date().toLocaleDateString('en-CA'),
  opened: () => read<{ date: string; note: Note } | null>('jar:daily', null),
  save: (note: Note) => write('jar:daily', { date: daily.today(), note }),
}
// Shuffle-bag: never repeats a note until the whole pool has been shown.
export function nextNote(cat: string, pool: Note[]): Note | null {
  if (!pool.length) return null
  const key = 'jar:seen:' + cat
  let seen = read<string[]>(key, []).filter(id => pool.some(n => n.id === id))
  if (seen.length >= pool.length) seen = []
  const left = pool.filter(n => !seen.includes(n.id))
  const pick = left[Math.floor(Math.random() * left.length)]
  write(key, [...seen, pick.id]); return pick
}
