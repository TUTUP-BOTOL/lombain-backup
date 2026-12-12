
"use client";

import { AdminCrudPage } from "@/components/admin/admin-ui";
import { pendaftaranConfig } from "@/lib/admin-data";

export default function PendaftaranPage() {
  return <AdminCrudPage config={pendaftaranConfig} />;
}
