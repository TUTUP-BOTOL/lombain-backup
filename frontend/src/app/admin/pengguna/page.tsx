
"use client";

import { AdminCrudPage } from "@/components/admin/admin-ui";
import { penggunaConfig } from "@/lib/admin-data";

export default function PenggunaPage() {
  return <AdminCrudPage config={penggunaConfig} />;
}
