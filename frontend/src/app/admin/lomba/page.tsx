
"use client";

import { AdminCrudPage } from "@/components/admin/admin-ui";
import { lombaConfig } from "@/lib/admin-data";

export default function LombaPage() {
  return <AdminCrudPage config={lombaConfig} />;
}
