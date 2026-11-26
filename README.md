# Anggaran Rumah — situs anggaran rumah tangga yang benar-benar jalan

Situs anggaran untuk satu keluarga: dasbor bulanan, kalkulator 50/30/20 yang
menghitung langsung, buku kas transaksi (tambah, saring, hapus), tujuan
menabung yang bisa ditambah, dan panduan dengan sumber. Semua angka dihitung
dari pembukuan contoh di situs — tidak ada angka tempelan. Berjalan offline,
tanpa akun, tanpa permintaan jaringan.

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/putri43/best-household-budget-site-20261126-1457-run-20261127/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/putri43/best-household-budget-site-20261126-1457-run-20261127/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

## Menjalankan

```sh
python3 -m http.server --directory app 8080
# buka http://localhost:8080 — atau buka app/index.html langsung
```

Lima halaman lewat tautan di kepala situs: Dasbor, Kalkulator, Transaksi,
Tujuan, Panduan. Kalkulator memakai aturan 50/30/20; buku kas menghitung
ulang total dan grafik anggaran setiap kali transaksi ditambah atau dihapus.

## Menyerahkan (program)

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, pustaka standar saja) menyalin `app/` dan
`screenshots/` ke direktori keluaran dan menulis `dossier.json` dengan
pustaka `vendor/makefun-frontend.ts`.

## Data

Angka keluarga (pemasukan Rp 7.500.000, 18 transaksi, 3 tujuan menabung)
adalah contoh fiktif bulan November 2026. Panduan mengutip OJK (2024),
BPS Susenas 2024, dan Bank Indonesia (2025) — lihat halaman Panduan.
