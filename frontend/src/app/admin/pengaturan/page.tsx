
"use client";

import { useState } from "react";
import { PageTitle } from "@/components/admin/admin-ui";

type Settings = {
  nama: string;
  email: string;
  namaPlatform: string;
  deskripsi: string;
  notifikasiPendaftaran: boolean;
  notifikasiPembayaran: boolean;
  notifikasiAkun: boolean;
};

const defaultSettings: Settings = {
  nama: "Administrator",
  email: "admin@example.com",
  namaPlatform: "LombaIn",
  deskripsi: "Platform informasi dan pendaftaran kompetisi.",
  notifikasiPendaftaran: true,
  notifikasiPembayaran: true,
  notifikasiAkun: false,
};

export default function PengaturanPage() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [message, setMessage] = useState("");

  function update<K extends keyof Settings>(key: K, value: Settings[K]) {
    setSettings((current) => ({ ...current, [key]: value }));
  }

  function saveSettings(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      localStorage.setItem("lombain_admin_settings", JSON.stringify(settings));
      setMessage("Pengaturan berhasil disimpan di browser ini.");
    } catch {
      setMessage("Pengaturan gagal disimpan.");
    }
  }

  function resetSettings() {
    setSettings(defaultSettings);
    localStorage.removeItem("lombain_admin_settings");
    setMessage("Pengaturan dikembalikan ke nilai awal.");
  }

  return (
    <>
      <PageTitle
        title="Pengaturan Admin"
        description="Atur informasi profil administrator dan preferensi dashboard."
      />

      <form className="settings-form" onSubmit={saveSettings}>
        <section className="content-card settings-section">
          <div className="section-heading">
            <div>
              <h2>Profil Administrator</h2>
              <p>Informasi profil yang ditampilkan pada dashboard.</p>
            </div>
            <span className="settings-section-icon">👤</span>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Nama administrator</span>
              <input value={settings.nama} onChange={(e) => update("nama", e.target.value)} required />
            </label>
            <label className="form-field">
              <span>Email administrator</span>
              <input type="email" value={settings.email} onChange={(e) => update("email", e.target.value)} required />
            </label>
          </div>
        </section>

        <section className="content-card settings-section">
          <div className="section-heading">
            <div>
              <h2>Informasi Platform</h2>
              <p>Informasi umum mengenai platform.</p>
            </div>
            <span className="settings-section-icon">🌐</span>
          </div>

          <div className="form-grid">
            <label className="form-field">
              <span>Nama platform</span>
              <input value={settings.namaPlatform} onChange={(e) => update("namaPlatform", e.target.value)} required />
            </label>
            <label className="form-field full">
              <span>Deskripsi platform</span>
              <textarea rows={3} value={settings.deskripsi} onChange={(e) => update("deskripsi", e.target.value)} />
            </label>
          </div>
        </section>

        <section className="content-card settings-section">
          <div className="section-heading">
            <div>
              <h2>Preferensi Notifikasi</h2>
              <p>Atur preferensi notifikasi pada antarmuka admin.</p>
            </div>
            <span className="settings-section-icon">🔔</span>
          </div>

          <div className="preference-list">
            <label className="preference-item">
              <span><strong>Notifikasi pendaftaran</strong><small>Preferensi pemberitahuan pendaftaran baru.</small></span>
              <input type="checkbox" checked={settings.notifikasiPendaftaran} onChange={(e) => update("notifikasiPendaftaran", e.target.checked)} />
            </label>
            <label className="preference-item">
              <span><strong>Notifikasi pembayaran</strong><small>Preferensi pemberitahuan transaksi pembayaran.</small></span>
              <input type="checkbox" checked={settings.notifikasiPembayaran} onChange={(e) => update("notifikasiPembayaran", e.target.checked)} />
            </label>
            <label className="preference-item">
              <span><strong>Notifikasi akun</strong><small>Preferensi pemberitahuan perubahan akun.</small></span>
              <input type="checkbox" checked={settings.notifikasiAkun} onChange={(e) => update("notifikasiAkun", e.target.checked)} />
            </label>
          </div>
        </section>

        {message && <div className="notice" role="status">{message}</div>}

        <div className="settings-actions">
          <button type="button" className="button button-secondary" onClick={resetSettings}>Kembalikan Default</button>
          <button type="submit" className="button button-primary">Simpan Pengaturan</button>
        </div>
      </form>
    </>
  );
}
