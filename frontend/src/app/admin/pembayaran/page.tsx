
"use client";

import { AdminCrudPage } from "@/components/admin/admin-ui";
import { pembayaranConfig } from "@/lib/admin-data";

export default function PembayaranPage() {
  return <AdminCrudPage config={pembayaranConfig} />;
}
