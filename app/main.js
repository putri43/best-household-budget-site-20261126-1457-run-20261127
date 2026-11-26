// Router dan semua interaksi Anggaran Rumah. State adalah salinan data
// contoh; setiap aksi (tambah/hapus transaksi, geser kalkulator, tambah
// tabungan) menghitung ulang angka dan menggambar ulang halaman itu.
import { CATEGORIES, GOALS, HOUSEHOLD, TRANSACTIONS } from './data.js';
import {
  categoryActual,
  formatRp,
  renderCalculator,
  renderDashboard,
  renderGoals,
  renderGuide,
  renderTransactions,
  totalIncome,
  totalSpent,
} from './views.js';

const state = {
  household: structuredClone(HOUSEHOLD),
  categories: structuredClone(CATEGORIES),
  transactions: structuredClone(TRANSACTIONS),
  goals: structuredClone(GOALS),
};

const app = document.getElementById('app');
const routes = {
  '': renderDashboard,
  kalkulator: renderCalculator,
  transaksi: renderTransactions,
  tujuan: renderGoals,
  panduan: renderGuide,
};

function currentRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return routes[hash] ? hash : '';
}

function render() {
  const route = currentRoute();
  app.innerHTML = routes[route](state);
  document.querySelectorAll('nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
  if (route === 'kalkulator') wireCalculator();
  if (route === 'transaksi') wireTransactions();
  if (route === 'tujuan') wireGoals();
  window.scrollTo(0, 0);
}

function wireCalculator() {
  const incomeEl = document.getElementById('calc-income');
  const needEl = document.getElementById('calc-need');
  const wantEl = document.getElementById('calc-want');
  const saveEl = document.getElementById('calc-save');

  function readPct() {
    const need = Number(needEl.value);
    const want = Number(wantEl.value);
    const save = Number(saveEl.value);
    return { need, want, save, total: need + want + save };
  }

  function update() {
    const income = Math.max(0, Number(incomeEl.value) || 0);
    const { need, want, save, total } = readPct();
    document.getElementById('pct-need').textContent = need + '%';
    document.getElementById('pct-want').textContent = want + '%';
    document.getElementById('pct-save').textContent = save + '%';
    const needRp = Math.round((income * need) / 100);
    const wantRp = Math.round((income * want) / 100);
    const saveRp = Math.round((income * save) / 100);
    document.getElementById('calc-result').innerHTML =
      `<div class="calc-line"><span>Kebutuhan (${need}%)</span><strong>${formatRp(needRp)}</strong></div>` +
      `<div class="calc-line"><span>Keinginan (${want}%)</span><strong>${formatRp(wantRp)}</strong></div>` +
      `<div class="calc-line"><span>Tabungan (${save}%)</span><strong>${formatRp(saveRp)}</strong></div>`;
    const totalEl = document.getElementById('calc-total');
    const verdictEl = document.getElementById('calc-verdict');
    if (total !== 100) {
      totalEl.textContent = 'Pembagianmu ' + total + '% — harus tepat 100%.';
      totalEl.className = 'calc-total bad';
      verdictEl.textContent = '';
      return;
    }
    totalEl.textContent = 'Pembagian tepat 100% dari ' + formatRp(income) + '.';
    totalEl.className = 'calc-total good';
    verdictEl.textContent =
      save >= 20
        ? 'Sesuai aturan 50/30/20: tabunganmu ' + save + '% sudah aman.'
        : save >= 10
          ? 'Tabunganmu ' + save + '% — masih di bawah 20%. Kurangi keinginan sedikit.'
          : 'Tabunganmu cuma ' + save + '%. Dana darurat harus didahulukan.';
  }

  [incomeEl, needEl, wantEl, saveEl].forEach((el) => {
    el.addEventListener('input', update);
  });
  document.getElementById('calc-use-real').addEventListener('click', () => {
    incomeEl.value = totalIncome(state);
    update();
  });
  update();
}

function wireTransactions() {
  const filterEl = document.getElementById('tx-filter');
  const bodyEl = document.getElementById('tx-body');
  const countEl = document.getElementById('tx-count');

  function refresh() {
    const f = filterEl.value;
    let shown = 0;
    bodyEl.querySelectorAll('tr').forEach((tr) => {
      const show = f === 'semua' || tr.dataset.cat === f;
      tr.style.display = show ? '' : 'none';
      if (show) shown += 1;
    });
    const total = state.transactions
      .filter((t) => f === 'semua' || t.category === f)
      .reduce((s, t) => s + t.amount, 0);
    countEl.textContent = shown + ' transaksi ditampilkan · total ' + formatRp(total);
  }

  filterEl.addEventListener('change', refresh);
  bodyEl.addEventListener('click', (ev) => {
    const btn = ev.target.closest('[data-del]');
    if (!btn) return;
    const [date, desc, amount] = btn.dataset.del.split('|');
    const i = state.transactions.findIndex(
      (t) => t.date === date && t.desc === desc && String(t.amount) === amount,
    );
    if (i >= 0) state.transactions.splice(i, 1);
    render();
  });
  document.getElementById('tx-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.target);
    const amount = Number(fd.get('amount'));
    if (!fd.get('desc') || !(amount > 0)) return;
    state.transactions.push({
      date: String(fd.get('date')),
      desc: String(fd.get('desc')).trim(),
      category: String(fd.get('category')),
      amount,
    });
    document.getElementById('tx-msg').textContent =
      'Tersimpan: ' + String(fd.get('desc')).trim() + ' ' + formatRp(amount) + '. Total bulan ini sekarang ' + formatRp(totalSpent(state)) + '.';
    render();
  });
  refresh();
}

function wireGoals() {
  document.querySelectorAll('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const g = state.goals.find((x) => x.id === btn.dataset.add);
      if (!g) return;
      g.saved = Math.min(g.target, g.saved + 100000);
      render();
    });
  });
  document.getElementById('goal-form').addEventListener('submit', (ev) => {
    ev.preventDefault();
    const fd = new FormData(ev.target);
    const target = Number(fd.get('target'));
    const saved = Math.max(0, Number(fd.get('saved')) || 0);
    if (!fd.get('name') || !(target > 0)) return;
    state.goals.push({
      id: 'g' + Date.now(),
      name: String(fd.get('name')).trim(),
      target,
      saved: Math.min(saved, target),
      note: 'Dibuat ' + new Date().toLocaleDateString('id-ID'),
    });
    render();
  });
}

window.addEventListener('hashchange', render);
render();
