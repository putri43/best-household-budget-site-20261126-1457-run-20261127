// Anggaran Rumah — program penyerahan (Node 22, pustaka standar saja).
// Situsnya adalah berkas statis di app/ (HTML, CSS, modul JS, tanpa build
// step dan tanpa permintaan jaringan). Program ini menyerahkan situs itu:
// menyalin app/ dan screenshots/ dari samping berkas ini ke /output lalu
// menulis /output/dossier.json, ringkasan yang dibaca juri (tangkapan layar,
// berkas first load beserta ukurannya, dan sumber), memakai pustaka
// make.fun yang sudah divendor. Biarkan vendor/makefun-frontend.ts apa
// adanya: penilai membangun ulang dossier dengan salinan yang sama dan
// membandingkan keduanya byte demi byte.
//
// Di luar penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Batas penilai untuk dossier: teks paling banyak 163840 byte, paling
// banyak 4 tangkapan layar @ 262144 byte, app/ paling banyak 993 berkas
// dan 16 MiB — sama seperti yang dipakai gerbang kompetisi.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
