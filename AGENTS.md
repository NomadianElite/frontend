<!-- bmad:context -->
<!-- Verified 2026-11-05 against edf1079. Managed by bmad-project-context; edits inside this block are replaced on refresh. Keep anything you want preserved outside the markers. -->

## nomadian-frontend

Landing page Nomadian (nomadianelite.com). Vue 3 + TypeScript + Vite, Tailwind 3, vue-i18n (en/id/ar), bun, deploy ke Cloudflare Pages. Satu repo git dari polyrepo `nomadian/`; webapp ada di `nomadian-elite/`, smart contract Solana di `program/`.

## Policy

- Commit boleh di `dev`; jangan tambahkan trailer `Co-Authored-By` di pesan commit.
- Jangan commit atau push ke `master` — dilindungi; perubahan masuk lewat PR dari `dev`.
- Jangan push kecuali diminta di prompt.
- Jangan deploy (`just push`, `just push-dev`, `just deploy-email`, `just deploy-functions`, `just set-resend-secret`, `bun run deploy`, `wrangler`, `supabase functions deploy` / `supabase secrets`) kecuali prompt user mengizinkannya secara eksplisit. `just push` langsung ke produksi.
- Jangan tulis secret di file ter-track (justfile, kode, SQL); baca dari env var, nilai lokal di `.env.local` (di-ignore).
- Jangan ubah `src/pages/StrategiesPage.vue` atau aktifkan route `/strategies` di `src/main.ts` — dibekukan.
- Early-access di-pause: jangan pasang lagi form email atau pemakaian `src/lib/supabase.ts` di halaman mana pun, dan jangan hapus `src/lib/supabase.ts` maupun `supabase/`.

## Where things are

- Route: `src/main.ts`; halaman: `src/pages/`; teks UI: `src/locales/{en,id,ar}.json`; design token: `tailwind.config.js`, `src/styles/main.css`.
- Saat mengubah markup/styling `.vue`, `tailwind.config.js`, atau `src/styles/main.css`: ikuti `.rizilab/rules/ui-main-guide.md`, `color-palette.md`, `note-usability.md`, dan `vue-styleguide.md`.
- Abaikan `.rizilab/persona.xml` dan `.rizilab/audit/` — bukan aturan repo ini.

## Running and verifying

- Verifikasi dengan `bun run build` (`vue-tsc -b` + `vite build`); belum ada test.
- Jangan pakai `just qa` atau `just lint` — gagal karena eslint belum terpasang maupun dikonfigurasi; untuk type-check saja pakai `just typecheck` (`vue-tsc -b`).
- Edit `vite.config.ts`, bukan `vite.config.js`/`vite.config.d.ts` — keduanya hasil emit `vue-tsc -b`, dan Vite memuat `.js` duluan; jalankan `bun run build` sebelum `bun run dev` agar perubahan config berlaku.

## Conventions that differ from defaults

- `en.json` sumber utama: tambah/ubah key di sana dulu, lalu di `id.json` dan `ar.json` dengan struktur key identik. Jangan hardcode teks di template; pakai `t()` / `tm()`.
- Logika ganti bahasa, tema, dan `dir` (RTL untuk `ar`) disalin di tiap file `src/pages/`; ubah di satu halaman berarti ubah juga di `LandingPage`, `AboutPage`, dan `PhilosophyPage`.

<!-- /bmad:context -->
