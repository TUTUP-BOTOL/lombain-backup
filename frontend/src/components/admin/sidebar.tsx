
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menu = [
  { href: "/admin", label: "Dashboard", icon: "▦" },
  { href: "/admin/lomba", label: "Manajemen Lomba", icon: "🏆" },
  { href: "/admin/pendaftaran", label: "Pendaftaran", icon: "📝" },
  { href: "/admin/peserta", label: "Peserta", icon: "👥" },
  { href: "/admin/pembayaran", label: "Pembayaran", icon: "💳" },
  { href: "/admin/pengguna", label: "Pengguna", icon: "⚙" },
  { href: "/admin/laporan", label: "Laporan", icon: "📊" },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: "🔧" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <Link href="/admin" className="brand">
        <span className="brand-mark">L</span>
        <span>Lomba<span className="brand-accent">In</span></span>
      </Link>

      <div className="sidebar-label">MENU UTAMA</div>
      <nav className="sidebar-nav">
        {menu.map((item) => {
          const active = item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`sidebar-link ${active ? "active" : ""}`}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span>{item.label}</span>
              {active && <span className="active-indicator" />}
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <strong>Butuh bantuan?</strong>
          <span>Hubungi pengelola sistem jika mengalami kendala.</span>
        </div>
        <div className="sidebar-version">LombaIn Admin · Frontend</div>
      </div>
    </aside>
  );
}
