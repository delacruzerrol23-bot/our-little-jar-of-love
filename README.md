# Our Little Jar of Love
React + TypeScript + Tailwind + Supabase.
1. `npm install`; copy `.env.example` to `.env` and add your Supabase URL + anon key.
2. Run `supabase/schema.sql` in the Supabase SQL editor; create your admin user; disable public sign-ups.
3. `npm run dev`, then visit `/admin` to sign in. Without keys the site runs on placeholder content.
4. Deploy (Netlify/Vercel/Lovable) with an SPA fallback so `/admin` resolves to `index.html`.

## Admin
- `/admin` works without Supabase in **local mode** (edits stay in your browser only, handy for trying things).
- With Supabase keys set, `/admin` requires your login and edits publish for everyone.
