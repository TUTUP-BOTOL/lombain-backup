
"use client";

import { usePathname } from "next/navigation";

const titles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/lomba": "Manajemen Lomba",
  "/admin/pendaftaran": "Manajemen Pendaftaran",
  "/admin/peserta": "Manajemen Peserta",
  "/admin/pembayaran": "Manajemen Pembayaran",
  "/admin/pengguna": "Manajemen Pengguna",
  "/admin/pengaturan": "Pengaturan Admin",
  "/admin/laporan": "Laporan",
};

export function Header() {
  const pathname = usePathname();
  const title = titles[pathname] || "Admin";

  return (
    <header className="topbar">
      <div className="breadcrumb">
        <span>Admin</span>
        <span className="breadcrumb-separator">/</span>
        <strong>{title}</strong>
      </div>

      <div className="topbar-right">
        <span className="admin-online">
          <i />
          Admin Online
        </span>

        <div className="admin-avatar" title="Administrator">
          A
        </div>

        <div className="admin-profile">
          <strong>Administrator</strong>
          <span>Admin</span>
        </div>
      </div>
    </header>
  );
}
