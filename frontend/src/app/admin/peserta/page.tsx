
"use client";

import { AdminCrudPage } from "@/components/admin/admin-ui";
import { pesertaConfig } from "@/lib/admin-data";

export default function PesertaPage() {
  return <AdminCrudPage config={pesertaConfig} />;
}
