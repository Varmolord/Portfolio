# Portfolio – Adam Petrželka

Osobní portfolio v Next.js, nasazené na Vercelu, s kontaktním formulářem a počítadlem návštěv v Supabase. Čeština a angličtina (`/cs`, `/en`); `/` přesměruje podle jazyka prohlížeče.

## Úprava textů

Veškerý obsah (texty, projekty, odkazy) je v `src/content.ts`. Projekt přidáš novou položkou do `projects.items` v obou jazycích.

## Nastavení Supabase

1. Vytvoř projekt na [supabase.com](https://supabase.com).
2. SQL Editor → New query → vlož obsah `supabase/schema.sql` → Run.
3. Project Settings → API: zkopíruj **Project URL** a **anon public** klíč.

Zprávy z formuláře najdeš v Table Editoru v tabulce `contact_messages`, počet návštěv v `page_views`.

## Nasazení na Vercel

1. Vercel → Add New → Project → importuj tenhle repozitář.
2. V Environment Variables přidej:
   - `SUPABASE_URL` = Project URL
   - `SUPABASE_ANON_KEY` = anon public klíč
3. Deploy.

Bez proměnných stránka funguje, jen formulář hlásí chybu a počítadlo se neukáže.

## Lokální vývoj

```bash
cp .env.example .env.local   # doplň hodnoty
npm install
npm run dev
```
