// Data contoh rumah tangga untuk situs Anggaran Rumah.
// Semua angka adalah pembukuan satu keluarga fiktif (4 orang, Gorontalo)
// bulan November 2026. Angka aktual tiap kategori DIHITUNG dari daftar
// transaksi di bawah, jadi total di dasbor selalu cocok dengan rinciannya.
export const HOUSEHOLD = {
  name: 'Keluarga Rahma',
  members: 4,
  city: 'Gorontalo',
  month: 'November 2026',
  income: [
    { source: 'Gaji pokok', amount: 6500000 },
    { source: 'Usaha sampingan', amount: 1000000 },
  ],
};

// Anggaran bulanan per kategori (Rp). "actual" dihitung dari transaksi.
export const CATEGORIES = [
  { id: 'makanan', label: 'Makanan & dapur', budget: 2000000 },
  { id: 'rumah', label: 'Perumahan & listrik', budget: 1500000 },
  { id: 'transport', label: 'Transportasi', budget: 600000 },
  { id: 'pendidikan', label: 'Pendidikan anak', budget: 800000 },
  { id: 'kesehatan', label: 'Kesehatan', budget: 400000 },
  { id: 'hiburan', label: 'Hiburan & gaya hidup', budget: 500000 },
  { id: 'tabungan', label: 'Tabungan & dana darurat', budget: 1200000 },
  { id: 'lain', label: 'Lain-lain', budget: 500000 },
];

// Transaksi November 2026. Jumlah per kategori = aktual kategori itu.
export const TRANSACTIONS = [
  { date: '2026-11-02', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 450000 },
  { date: '2026-11-03', desc: 'Sewa rumah bulan November', category: 'rumah', amount: 1000000 },
  { date: '2026-11-04', desc: 'Bensin motor', category: 'transport', amount: 200000 },
  { date: '2026-11-05', desc: 'SPP sekolah anak', category: 'pendidikan', amount: 500000 },
  { date: '2026-11-07', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 380000 },
  { date: '2026-11-08', desc: 'Listrik + air', category: 'rumah', amount: 500000 },
  { date: '2026-11-09', desc: 'Beli obat & vitamin', category: 'kesehatan', amount: 150000 },
  { date: '2026-11-10', desc: 'Nonton + makan di luar', category: 'hiburan', amount: 350000 },
  { date: '2026-11-12', desc: 'Transfer ke tabungan', category: 'tabungan', amount: 1200000 },
  { date: '2026-11-13', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 420000 },
  { date: '2026-11-14', desc: 'Ongkos ojek online', category: 'transport', amount: 180000 },
  { date: '2026-11-15', desc: 'Buku & alat tulis anak', category: 'pendidikan', amount: 300000 },
  { date: '2026-11-16', desc: 'Langganan streaming', category: 'hiburan', amount: 260000 },
  { date: '2026-11-18', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 350000 },
  { date: '2026-11-19', desc: 'Servis motor ringan', category: 'transport', amount: 140000 },
  { date: '2026-11-21', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 250000 },
  { date: '2026-11-23', desc: 'Perbaiki kran bocor', category: 'lain', amount: 180000 },
  { date: '2026-11-25', desc: 'Pulsa & paket data', category: 'lain', amount: 140000 },
];

// Tujuan menabung keluarga. "saved" berubah lewat tombol di halaman Tujuan.
export const GOALS = [
  { id: 'darurat', name: 'Dana darurat', target: 10000000, saved: 6500000, note: 'Target 3x pengeluaran bulanan' },
  { id: 'liburan', name: 'Liburan keluarga', target: 5000000, saved: 2000000, note: 'Berangkat Juni 2027' },
  { id: 'motor', name: 'Motor baru', target: 15000000, saved: 3750000, note: 'Ganti motor lama 2016' },
];
