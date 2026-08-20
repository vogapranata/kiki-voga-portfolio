# Kiki Voga Portfolio — Audit Patch

## Yang diperbaiki

1. Animated background dibuat lebih terlihat: 4 moving gradient orbs, moving grid, dan mouse parallax desktop.
2. Layer background dirapikan agar tidak tertutup wrapper utama.
3. Duplicate popstate listener di App.tsx dihapus.
4. Contact form disamakan dengan aturan Supabase RLS: nama min. 2, email valid, pesan 10–5000 karakter.
5. Default budget contact diperbaiki agar cocok dengan option select.
6. Custom cursor tidak lagi memasang ulang event listener setiap kali visibility berubah.
7. SEO canonical memakai VITE_SITE_URL bila tersedia; dynamic favicon setting didukung.
8. Dark-mode class dipasang sebelum React render untuk mengurangi flash light-theme saat reload.
9. Admin Settings sekarang benar-benar menyediakan upload Logo dan Favicon + Dribbble field.
10. Navbar memakai logo dari CMS jika diisi.
11. Upload gambar diberi guard maksimal 12 file/batch dan 25 MB/file sebelum optimasi.
12. seed.sql dibuat non-destructive: menjalankan seed lagi tidak akan menimpa data CMS yang sudah diedit.
13. Duplicate success toast untuk update settings dikurangi.

## Cara pakai

Extract ZIP ini ke folder root project `portfolio_work` dan pilih Replace All.

Setelah itu jalankan:

```bash
npm run lint
npm run dev
```

Kalau sudah oke:

```bash
git add .
git commit -m "Improve animated background and production stability"
git push origin main
```

Vercel akan redeploy otomatis.

## Catatan

- Jangan jalankan `seed.sql` lagi hanya untuk menerapkan patch frontend. Perubahan seed hanya membuat file lebih aman untuk penggunaan ke depan.
- Jika OS/browser mengaktifkan `prefers-reduced-motion`, background sengaja tidak bergerak demi accessibility. Di Windows, cek Settings > Accessibility > Visual effects > Animation effects jika ingin memastikan animasi diizinkan.
- `accent_color` masih disimpan di CMS, tetapi mayoritas komponen Tailwind masih memakai palet blue bawaan. Mengubah seluruh aksen menjadi dinamis membutuhkan refactor design token terpisah.
- CMS mutations masih optimistic: UI berubah dulu lalu request Supabase berjalan. Jika koneksi gagal, toast error muncul tetapi state lokal belum otomatis rollback. Ini bukan blocker, tetapi bisa ditingkatkan jika website akan dijadikan template komersial.
- Contact form punya honeypot + RLS validation, tetapi belum punya IP/server-side rate limiting. Untuk traffic besar/spam berat, sebaiknya nanti pakai server endpoint/Turnstile.
