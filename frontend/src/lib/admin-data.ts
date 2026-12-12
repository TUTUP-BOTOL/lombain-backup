
export type AdminRecord = {
  id: string;
  [key: string]: string;
};

export type FieldConfig = {
  name: string;
  label: string;
  type?: "text" | "number" | "email" | "date" | "textarea" | "select";
  required?: boolean;
  options?: string[];
};

export type AdminConfig = {
  title: string;
  description: string;
  singular: string;
  storageKey: string;
  searchKeys: string[];
  fields: FieldConfig[];
  columns: { key: string; label: string }[];
  initialData: AdminRecord[];
};

export const lombaConfig: AdminConfig = {
  title: "Manajemen Lomba",
  description: "Kelola informasi, jadwal, biaya, dan status lomba.",
  singular: "Lomba",
  storageKey: "lombain_lomba",
  searchKeys: ["nama", "kategori", "penyelenggara"],
  fields: [
    { name: "nama", label: "Nama lomba", required: true },
    { name: "kategori", label: "Kategori", type: "select", options: ["Akademik", "Teknologi", "Desain", "Olahraga", "Seni", "Lainnya"], required: true },
    { name: "penyelenggara", label: "Penyelenggara", required: true },
    { name: "tanggal", label: "Tanggal lomba", type: "date", required: true },
    { name: "deadline", label: "Batas pendaftaran", type: "date" },
    { name: "biaya", label: "Biaya pendaftaran (Rp)", type: "number", required: true },
    { name: "kuota", label: "Kuota peserta", type: "number" },
    { name: "status", label: "Status", type: "select", options: ["Aktif", "Draft", "Selesai", "Ditutup"] },
    { name: "poster", label: "URL poster" },
    { name: "deskripsi", label: "Deskripsi", type: "textarea" },
  ],
  columns: [
    { key: "nama", label: "Nama lomba" },
    { key: "kategori", label: "Kategori" },
    { key: "tanggal", label: "Tanggal" },
    { key: "biaya", label: "Biaya" },
    { key: "status", label: "Status" },
  ],
  initialData: [
    { id: "LMB001", nama: "Lomba Web Design", kategori: "Teknologi", penyelenggara: "Panitia LombaIn", tanggal: "2027-01-20", deadline: "2027-01-10", biaya: "50000", kuota: "100", status: "Aktif", poster: "", deskripsi: "Kompetisi desain website." },
    { id: "LMB002", nama: "Olimpiade Matematika", kategori: "Akademik", penyelenggara: "Panitia LombaIn", tanggal: "2027-02-15", deadline: "2027-02-01", biaya: "25000", kuota: "80", status: "Draft", poster: "", deskripsi: "Kompetisi matematika." },
  ],
};

export const pendaftaranConfig: AdminConfig = {
  title: "Manajemen Pendaftaran",
  description: "Kelola seluruh pendaftaran lomba dan informasi tim.",
  singular: "Pendaftaran",
  storageKey: "lombain_pendaftaran",
  searchKeys: ["kode", "nama", "lomba", "jenis", "status"],
  fields: [
    { name: "kode", label: "Kode pendaftaran", required: true },
    { name: "nama", label: "Nama pendaftar / ketua tim", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "lomba", label: "Nama lomba", required: true },
    { name: "jenis", label: "Jenis pendaftaran", type: "select", options: ["Individu", "Tim"] },
    { name: "anggota", label: "Jumlah anggota", type: "number" },
    { name: "tanggal", label: "Tanggal pendaftaran", type: "date" },
    { name: "status", label: "Status", type: "select", options: ["Menunggu", "Diterima", "Ditolak", "Dibatalkan"] },
  ],
  columns: [
    { key: "kode", label: "Kode" },
    { key: "nama", label: "Pendaftar" },
    { key: "lomba", label: "Lomba" },
    { key: "jenis", label: "Jenis" },
    { key: "tanggal", label: "Tanggal" },
    { key: "status", label: "Status" },
  ],
  initialData: [
    { id: "REG001", kode: "REG-001", nama: "Andi Saputra", email: "andi@example.com", lomba: "Lomba Web Design", jenis: "Individu", anggota: "1", tanggal: "2026-12-10", status: "Diterima" },
    { id: "REG002", kode: "REG-002", nama: "Budi Santoso", email: "budi@example.com", lomba: "Olimpiade Matematika", jenis: "Tim", anggota: "3", tanggal: "2026-12-11", status: "Menunggu" },
  ],
};

export const pesertaConfig: AdminConfig = {
  title: "Manajemen Peserta",
  description: "Kelola data peserta dan informasi keikutsertaan.",
  singular: "Peserta",
  storageKey: "lombain_peserta",
  searchKeys: ["nama", "email", "asal", "telepon"],
  fields: [
    { name: "nama", label: "Nama lengkap", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "telepon", label: "Nomor telepon" },
    { name: "asal", label: "Asal sekolah / universitas" },
    { name: "lomba", label: "Lomba yang diikuti" },
    { name: "tanggal", label: "Tanggal bergabung", type: "date" },
    { name: "status", label: "Status", type: "select", options: ["Aktif", "Tidak aktif", "Diblokir"] },
  ],
  columns: [
    { key: "nama", label: "Nama peserta" },
    { key: "email", label: "Email" },
    { key: "asal", label: "Asal institusi" },
    { key: "lomba", label: "Lomba" },
    { key: "status", label: "Status" },
  ],
  initialData: [
    { id: "PST001", nama: "Andi Saputra", email: "andi@example.com", telepon: "081234567890", asal: "SMK Negeri 1", lomba: "Lomba Web Design", tanggal: "2026-12-10", status: "Aktif" },
    { id: "PST002", nama: "Budi Santoso", email: "budi@example.com", telepon: "081234567891", asal: "SMA Negeri 2", lomba: "Olimpiade Matematika", tanggal: "2026-12-11", status: "Aktif" },
  ],
};

export const pembayaranConfig: AdminConfig = {
  title: "Manajemen Pembayaran",
  description: "Pantau invoice, nominal transaksi, dan status pembayaran.",
  singular: "Pembayaran",
  storageKey: "lombain_pembayaran",
  searchKeys: ["invoice", "nama", "lomba", "metode", "status"],
  fields: [
    { name: "invoice", label: "Nomor invoice", required: true },
    { name: "nama", label: "Nama peserta", required: true },
    { name: "lomba", label: "Nama lomba", required: true },
    { name: "nominal", label: "Nominal (Rp)", type: "number", required: true },
    { name: "metode", label: "Metode pembayaran" },
    { name: "tanggal", label: "Tanggal transaksi", type: "date" },
    { name: "status", label: "Status", type: "select", options: ["Menunggu", "Berhasil", "Gagal", "Kedaluwarsa"] },
  ],
  columns: [
    { key: "invoice", label: "Invoice" },
    { key: "nama", label: "Peserta" },
    { key: "lomba", label: "Lomba" },
    { key: "nominal", label: "Nominal" },
    { key: "metode", label: "Metode" },
    { key: "status", label: "Status" },
  ],
  initialData: [
    { id: "PAY001", invoice: "INV-001", nama: "Andi Saputra", lomba: "Lomba Web Design", nominal: "50000", metode: "Transfer bank", tanggal: "2026-12-10", status: "Berhasil" },
    { id: "PAY002", invoice: "INV-002", nama: "Budi Santoso", lomba: "Olimpiade Matematika", nominal: "25000", metode: "QRIS", tanggal: "2026-12-11", status: "Menunggu" },
  ],
};

export const penggunaConfig: AdminConfig = {
  title: "Manajemen Pengguna",
  description: "Kelola akun pengguna dan hak akses sistem.",
  singular: "Pengguna",
  storageKey: "lombain_pengguna",
  searchKeys: ["nama", "email", "role", "status"],
  fields: [
    { name: "nama", label: "Nama lengkap", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "role", label: "Hak akses", type: "select", options: ["Admin", "Peserta", "Panitia"] },
    { name: "tanggal", label: "Tanggal dibuat", type: "date" },
    { name: "status", label: "Status akun", type: "select", options: ["Aktif", "Nonaktif", "Diblokir"] },
  ],
  columns: [
    { key: "nama", label: "Nama" },
    { key: "email", label: "Email" },
    { key: "role", label: "Hak akses" },
    { key: "tanggal", label: "Tanggal dibuat" },
    { key: "status", label: "Status" },
  ],
  initialData: [
    { id: "USR001", nama: "Administrator", email: "admin@example.com", role: "Admin", tanggal: "2026-12-01", status: "Aktif" },
    { id: "USR002", nama: "Andi Saputra", email: "andi@example.com", role: "Peserta", tanggal: "2026-12-10", status: "Aktif" },
  ],
};
