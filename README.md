# bebiby.com

Static storefront + admin panel. Data lives in Supabase (project `bebiby`).

- `index.html` — built site (do not edit by hand)
- `src/` — sources; run `python3 src/build.py` then copy `src/bebiby-site.html` to `index.html`
- `supabase.js` — supabase-js UMD bundle (v2.49.1)
- Admin panel: `/#/panel` (only e-mails listed in `public.admins`)
