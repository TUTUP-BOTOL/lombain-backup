
import type { ReactNode } from "react";
import { Sidebar } from "@/components/admin/sidebar";
import { Header } from "@/components/admin/header";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="admin-shell">
      <Sidebar />
      <div className="admin-main">
        <Header />
        <main className="admin-content">{children}</main>
        <footer className="admin-footer">
          © 2026 LombaIn. Admin Dashboard.
        </footer>
      </div>
    </div>
  );
}
