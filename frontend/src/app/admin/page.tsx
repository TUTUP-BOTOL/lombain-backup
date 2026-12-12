
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PageTitle, StatCard, StatusBadge } from "@/components/admin/admin-ui";
import type { AdminRecord } from "@/lib/admin-data";
import { loadRecords } from "@/lib/admin-storage";
import {
  lombaConfig,
  pendaftaranConfig,
  pesertaConfig,
  pembayaranConfig,
  penggunaConfig,
} from "@/lib/admin-data";

export default function AdminDashboard() {
  const [data, setData] = useState({
    lomba: lombaConfig.initialData,
    pendaftaran: pendaftaranConfig.initialData,
    peserta: pesertaConfig.initialData,
    pembayaran: pembayaranConfig.initialData,
    pengguna: penggunaConfig.initialData,
  });

  useEffect(() => {
    queueMicrotask(() => {
      setData({
        lomba: loadRecords(lombaConfig.storageKey, lombaConfig.initialData),
        pendaftaran: loadRecords(pendaftaranConfig.storageKey, pendaftaranConfig.initialData),
        peserta: loadRecords(pesertaConfig.storageKey, pesertaConfig.initialData),
        pembayaran: loadRecords(pembayaranConfig.storageKey, pembayaranConfig.initialData),
        pengguna: loadRecords(penggunaConfig.storageKey, penggunaConfig.initialData),
      });
    });
  }, []);

  const totalPendapatan = data.pembayaran
    .filter((item) => item.status === "Berhasil")
    .reduce((total, item) => total + Number(item.nominal || 0), 0);

  const recent: AdminRecord[] = [...data.pendaftaran]
    .sort((a, b) => (b.tanggal || "").localeCompare(a.tanggal || ""))
    .slice(0, 5);

  return (
    <>
      <PageTitle
        title="Dashboard Admin"
        description="Ringkasan aktivitas dan pengelolaan platform LombaIn."
      />

      <section className="welcome-panel">
        <div>
          <span className="welcome-eyebrow">ADMINISTRATOR</span>
          <h2>Selamat datang di LombaIn!</h2>
          <p>Kelola lomba, pendaftaran, peserta, dan pembayaran melalui dashboard ini.</p>
        </div>
        <div className="welcome-decoration">L</div>
      </section>

      <div className="stats-grid">
        <StatCard label="Total Lomba" value={data.lomba.length} detail="Data lomba tersimpan" icon="🏆" />
        <StatCard label="Pendaftaran" value={data.pendaftaran.length} detail="Total pendaftaran" icon="📝" />
        <StatCard label="Peserta" value={data.peserta.length} detail="Data peserta" icon="👥" />
        <StatCard label="Pengguna" value={data.pengguna.length} detail="Akun terdaftar" icon="⚙" />
      </div>

      <div className="dashboard-grid">
        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>Pendaftaran Terbaru</h2>
              <p>Data pendaftaran yang terakhir tercatat.</p>
            </div>
            <Link href="/admin/pendaftaran" className="text-link">Lihat semua →</Link>
          </div>

          <div className="recent-list">
            {recent.length === 0 ? (
              <p className="muted-text">Belum ada pendaftaran.</p>
            ) : recent.map((item) => (
              <div className="recent-item" key={item.id}>
                <div className="recent-avatar">{(item.nama || "P").charAt(0).toUpperCase()}</div>
                <div className="recent-info">
                  <strong>{item.nama}</strong>
                  <span>{item.lomba} · {item.tanggal}</span>
                </div>
                <StatusBadge value={item.status} />
              </div>
            ))}
          </div>
        </section>

        <section className="content-card revenue-card">
          <div className="section-heading">
            <div>
              <h2>Ringkasan Pembayaran</h2>
              <p>Total pembayaran berstatus berhasil.</p>
            </div>
            <span className="revenue-icon">Rp</span>
          </div>
          <div className="revenue-value">
            {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(totalPendapatan)}
          </div>
          <div className="revenue-meta">
            <span>{data.pembayaran.filter((item) => item.status === "Berhasil").length} transaksi berhasil</span>
            <span>{data.pembayaran.filter((item) => item.status === "Menunggu").length} menunggu</span>
          </div>
          <Link href="/admin/pembayaran" className="button button-secondary button-wide">Kelola pembayaran</Link>
        </section>
      </div>

      <section className="quick-links">
        <h2>Akses Cepat</h2>
        <div className="quick-link-grid">
          <Link href="/admin/lomba"><span>🏆</span><strong>Kelola Lomba</strong><small>Tambah dan edit lomba</small></Link>
          <Link href="/admin/pendaftaran"><span>📝</span><strong>Kelola Pendaftaran</strong><small>Atur data pendaftaran</small></Link>
          <Link href="/admin/peserta"><span>👥</span><strong>Kelola Peserta</strong><small>Atur informasi peserta</small></Link>
          <Link href="/admin/laporan"><span>📊</span><strong>Laporan</strong><small>Unduh data administrasi</small></Link>
        </div>
      </section>
    </>
  );
}
