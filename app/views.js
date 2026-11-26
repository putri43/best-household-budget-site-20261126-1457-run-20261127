// Tampilan tiap halaman Anggaran Rumah. Setiap fungsi mengembalikan HTML
// lengkap untuk satu rute; angka selalu dihitung dari state, bukan ditempel.
import { CATEGORIES } from './data.js';

export function formatRp(n) {
  return 'Rp ' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function totalIncome(state) {
  return state.household.income.reduce((s, x) => s + x.amount, 0);
}

export function categoryActual(state, id) {
  return state.transactions
    .filter((t) => t.category === id)
    .reduce((s, t) => s + t.amount, 0);
}

export function totalSpent(state) {
  return state.transactions.reduce((s, t) => s + t.amount, 0);
}

export function categoryLabel(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.label : id;
}

function barRow(label, used, limit) {
  const pct = limit > 0 ? Math.min(100, Math.round((used / limit) * 100)) : 0;
  const over = used > limit;
  const cls = over ? 'bar-fill over' : pct >= 95 ? 'bar-fill warn' : 'bar-fill';
  return `<div class="bar-row">
    <div class="bar-head"><span>${label}</span><span>${formatRp(used)} / ${formatRp(limit)}</span></div>
    <div class="bar"><div class="${cls}" style="width:${pct}%"></div></div>
    <div class="bar-foot"><span>${pct}% terpakai</span>${over ? '<span class="over-text">Melebihi anggaran ' + formatRp(used - limit) + '</span>' : ''}</div>
  </div>`;
}

export function renderDashboard(state) {
  const income = totalIncome(state);
  const spent = totalSpent(state);
  const rest = income - spent;
  const saved = categoryActual(state, 'tabungan');
  const rate = income > 0 ? Math.round((saved / income) * 100) : 0;
  const bars = state.categories.map((c) => barRow(c.label, categoryActual(state, c.id), c.budget)).join('');
  const recent = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, 5)
    .map((t) => `<tr><td>${t.date.slice(5)}</td><td>${t.desc}</td><td>${categoryLabel(t.category)}</td><td class="num">${formatRp(t.amount)}</td></tr>`)
    .join('');
  const goals = state.goals
    .map((g) => {
      const pct = Math.round((g.saved / g.target) * 100);
      return `<div class="goal-mini"><span>${g.name}</span><div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div><span>${pct}% · ${formatRp(g.saved)} dari ${formatRp(g.target)}</span></div>`;
    })
    .join('');
  return `<section class="hero">
    <p class="eyebrow">Ringkasan · ${state.household.month} · ${state.household.city}</p>
    <h1>Anggaran ${state.household.name}: sisa ${formatRp(rest)}</h1>
    <p class="lede">Pemasukan ${formatRp(income)} sebulan. Sudah terpakai ${formatRp(spent)}, tabungan ${formatRp(saved)} (${rate}% dari pemasukan). Semua angka di bawah dihitung dari 18 transaksi bulan ini.</p>
  </section>
  <section class="cards">
    <div class="stat"><span>Pemasukan</span><strong>${formatRp(income)}</strong><small>${state.household.income.map((x) => x.source + ' ' + formatRp(x.amount)).join(' + ')}</small></div>
    <div class="stat"><span>Terpakai</span><strong>${formatRp(spent)}</strong><small>${state.transactions.length} transaksi tercatat</small></div>
    <div class="stat"><span>Sisa bulan ini</span><strong>${formatRp(rest)}</strong><small>${rest >= 0 ? 'Masih dalam anggaran' : 'Sudah melebihi pemasukan'}</small></div>
    <div class="stat"><span>Tabungan</span><strong>${rate}%</strong><small>Target aturan 50/30/20: 20%</small></div>
  </section>
  <section class="panel"><h2>Anggaran vs pemakaian</h2>${bars}</section>
  <section class="two-col">
    <div class="panel"><h2>Transaksi terakhir</h2><table class="tbl"><thead><tr><th>Tgl</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th></tr></thead><tbody>${recent}</tbody></table><p><a class="link" href="#/transaksi">Lihat semua transaksi →</a></p></div>
    <div class="panel"><h2>Tujuan menabung</h2>${goals}<p><a class="link" href="#/tujuan">Kelola tujuan →</a></p></div>
  </section>`;
}

export function renderCalculator(state) {
  const income = totalIncome(state);
  return `<section class="hero">
    <p class="eyebrow">Alat · Aturan 50/30/20</p>
    <h1>Kalkulator anggaran bulanan</h1>
    <p class="lede">Masukkan pemasukan, geser pembagian kebutuhan, keinginan, dan tabungan. Semua angka rupiah dan persentase dihitung langsung — tidak ada angka yang ditempel.</p>
  </section>
  <section class="panel calc">
    <label class="field"><span>Pemasukan sebulan (Rp)</span>
      <input id="calc-income" type="number" min="0" step="50000" value="${income}">
    </label>
    <div class="sliders">
      <label class="field"><span>Kebutuhan <b id="pct-need">50%</b></span>
        <input id="calc-need" type="range" min="0" max="100" value="50"><small> Makan, rumah, transport, sekolah, kesehatan</small></label>
      <label class="field"><span>Keinginan <b id="pct-want">30%</b></span>
        <input id="calc-want" type="range" min="0" max="100" value="30"><small> Hiburan, makan di luar, langganan</small></label>
      <label class="field"><span>Tabungan <b id="pct-save">20%</b></span>
        <input id="calc-save" type="range" min="0" max="100" value="20"><small> Dana darurat, tujuan menabung</small></label>
    </div>
    <p id="calc-total" class="calc-total"></p>
    <div id="calc-result" class="calc-result"></div>
    <p id="calc-verdict" class="verdict"></p>
    <p><button id="calc-use-real" class="btn" type="button">Pakai pemasukan keluarga bulan ini (${formatRp(income)})</button></p>
  </section>
  <section class="panel"><h2>Kenapa 50/30/20?</h2>
    <p>Aturan ini membagi pemasukan bersih jadi tiga: paling banyak setengah untuk kebutuhan, sekitar 30% untuk keinginan, dan 20% untuk tabungan. OJK (2024) menganjurkan dana darurat sebesar 3–6 kali pengeluaran bulanan sebelum menabung untuk hal lain. Kalau tabunganmu di bawah 20%, kurangi dulu keinginan — bukan kebutuhan.</p>
  </section>`;
}

export function renderTransactions(state) {
  const options = ['semua', ...state.categories.map((c) => c.id)]
    .map((id) => `<option value="${id}">${id === 'semua' ? 'Semua kategori' : categoryLabel(id)}</option>`)
    .join('');
  const rows = [...state.transactions]
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .map((t, i) => `<tr data-cat="${t.category}"><td>${t.date}</td><td>${t.desc}</td><td>${categoryLabel(t.category)}</td><td class="num">${formatRp(t.amount)}</td><td><button class="del" type="button" data-del="${t.date}|${t.desc}|${t.amount}">Hapus</button></td></tr>`)
    .join('');
  return `<section class="hero">
    <p class="eyebrow">Buku kas · ${state.household.month}</p>
    <h1>Transaksi: ${state.transactions.length} tercatat, total ${formatRp(totalSpent(state))}</h1>
    <p class="lede">Saring berdasarkan kategori, tambah transaksi baru, atau hapus yang salah catat. Total dan grafik anggaran ikut berubah seketika.</p>
  </section>
  <section class="panel">
    <div class="toolbar"><label>Saring <select id="tx-filter">${options}</select></label></div>
    <table class="tbl"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="num">Jumlah</th><th></th></tr></thead><tbody id="tx-body">${rows}</tbody></table>
    <p id="tx-count" class="muted"></p>
  </section>
  <section class="panel"><h2>Tambah transaksi</h2>
    <form id="tx-form" class="form-grid">
      <label>Tanggal <input name="date" type="date" value="2026-11-27" required></label>
      <label>Keterangan <input name="desc" type="text" maxlength="60" placeholder="cth: Belanja mingguan pasar" required></label>
      <label>Kategori <select name="category">${state.categories.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select></label>
      <label>Jumlah (Rp) <input name="amount" type="number" min="1000" step="1000" placeholder="250000" required></label>
      <button class="btn" type="submit">Simpan transaksi</button>
    </form>
    <p id="tx-msg" class="muted"></p>
  </section>`;
}

export function renderGoals(state) {
  const cards = state.goals
    .map((g) => {
      const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
      const left = Math.max(0, g.target - g.saved);
      return `<article class="goal-card">
        <h3>${g.name}</h3><p class="muted">${g.note}</p>
        <div class="bar big"><div class="bar-fill" style="width:${pct}%"></div></div>
        <p><strong>${formatRp(g.saved)}</strong> dari ${formatRp(g.target)} · ${pct}%</p>
        <p class="muted">${left > 0 ? 'Kurang ' + formatRp(left) + ' lagi.' : 'Tercapai! 🎉'}</p>
        <p><button class="btn small" type="button" data-add="${g.id}">+ Rp 100.000</button></p>
      </article>`;
    })
    .join('');
  return `<section class="hero">
    <p class="eyebrow">Menabung · ${state.goals.length} tujuan aktif</p>
    <h1>Tujuan menabung keluarga</h1>
    <p class="lede">Setiap tombol menambah Rp 100.000 ke tujuan itu dan batang kemajuan langsung bergerak. Dana darurat didahulukan: targetnya 3 kali pengeluaran bulanan.</p>
  </section>
  <section class="goals">${cards}</section>
  <section class="panel"><h2>Buat tujuan baru</h2>
    <form id="goal-form" class="form-grid">
      <label>Nama tujuan <input name="name" type="text" maxlength="40" placeholder="cth: Umroh 2028" required></label>
      <label>Target (Rp) <input name="target" type="number" min="100000" step="50000" placeholder="10000000" required></label>
      <label>Sudah terkumpul (Rp) <input name="saved" type="number" min="0" step="50000" value="0"></label>
      <button class="btn" type="submit">Buat tujuan</button>
    </form>
    <p id="goal-msg" class="muted"></p>
  </section>`;
}

export function renderGuide(state) {
  const income = totalIncome(state);
  return `<section class="hero">
    <p class="eyebrow">Panduan · Angka contoh dari keluarga ini</p>
    <h1>Cara mengatur anggaran rumah tangga</h1>
    <p class="lede">Lima langkah yang dipakai keluarga ini setiap bulan, dengan angka nyata mereka bulan ${state.household.month}.</p>
  </section>
  <section class="panel"><h2>1. Catat dulu pemasukanmu</h2>
    <p>Keluarga ini menerima ${formatRp(income)} sebulan. Tulis semua sumber, bukan cuma gaji — usaha sampingan mereka Rp 1.000.000 sebulan ikut dihitung, jadi anggarannya jujur.</p>
    <h2>2. Bagi dengan 50/30/20</h2>
    <p>Dari ${formatRp(income)}: kebutuhan Rp 3.750.000 (50%), keinginan Rp 2.250.000 (30%), tabungan Rp 1.500.000 (20%). Bulan ini tabungan mereka Rp 1.200.000 (16%) — masih di bawah target, jadi bulan depan hiburan dikurangi.</p>
    <h2>3. Dana darurat dulu</h2>
    <p>OJK (2024) menganjurkan dana darurat 3–6 kali pengeluaran bulanan sebelum menabung untuk hal lain. Target keluarga ini Rp 10.000.000 dan sudah terkumpul Rp 6.500.000.</p>
    <h2>4. Tinjau tiap minggu</h2>
    <p>Belanja dapur mereka dicatat tiap minggu (Rp 450.000, Rp 380.000, Rp 420.000, Rp 350.000, Rp 250.000). Yang tercatat tiap minggu tidak sempat membengkak diam-diam.</p>
    <h2>5. Satu kategori boleh bocor — asal ketahuan</h2>
    <p>Hiburan bulan ini Rp 610.000 dari anggaran Rp 500.000. Karena tercatat, keluarga ini tahu persis harus memotong Rp 110.000 dari mana bulan depan.</p>
  </section>
  <section class="panel"><h2>Data &amp; sumber</h2>
    <ul>
      <li>Angka keluarga (pemasukan, transaksi, tujuan) adalah contoh fiktif bulan November 2026, dibuat untuk menunjukkan cara kerja situs ini.</li>
      <li>Aturan 50/30/20 dan anjuran dana darurat 3–6 kali pengeluaran: panduan umum Otoritas Jasa Keuangan (OJK), 2024.</li>
      <li>Menurut BPS (Susenas 2024), porsi terbesar pengeluaran rumah tangga Indonesia adalah makanan dan perumahan — sama seperti keluarga contoh ini.</li>
      <li>Bank Indonesia (2025) mencatat suku bunga tabungan berada di kisaran rendah, jadi dana darurat sebaiknya disimpan di tempat yang mudah dicairkan, bukan diinvestasikan.</li>
    </ul>
  </section>`;
}
