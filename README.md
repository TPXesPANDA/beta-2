# Point Table Pro (React + Vite + Supabase)

1. npm install
2. Copy .env.example to .env and paste your Supabase URL and anon key.
3. Run setup.sql once in Supabase > SQL Editor.
4. npm run dev to try it. npm run build creates the dist folder to upload to your host.

Login is required: there is no local mode. Users sign in (email or Google) before the app opens.

Make yourself admin after signing up (SQL Editor):
update public.profiles set is_admin = true where email = 'you@example.com';
