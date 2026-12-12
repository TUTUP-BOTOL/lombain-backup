
"use client";

import type { AdminRecord } from "@/lib/admin-data";
import { StatusBadge } from "./admin-ui";

type Column = { key: string; label: string };

export function ManagementTable({
  columns,
  rows,
  onEdit,
  onDelete,
}: {
  columns: Column[];
  rows: AdminRecord[];
  onEdit: (record: AdminRecord) => void;
  onDelete: (id: string) => void;
}) {
  function displayValue(key: string, value?: string) {
    if (!value) return "—";
    if (key === "biaya" || key === "nominal") {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(Number(value) || 0);
    }
    return value;
  }

  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((column) => <th key={column.key}>{column.label}</th>)}
            <th className="action-column">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length + 1} className="empty-state">
                <strong>Data tidak ditemukan</strong>
                <span>Coba ubah kata pencarian atau filter.</span>
              </td>
            </tr>
          ) : rows.map((row) => (
            <tr key={row.id}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.key === "status" ? (
                    <StatusBadge value={row[column.key]} />
                  ) : (
                    displayValue(column.key, row[column.key])
                  )}
                </td>
              ))}
              <td>
                <div className="table-actions">
                  <button className="table-action edit" onClick={() => onEdit(row)}>Edit</button>
                  <button className="table-action delete" onClick={() => onDelete(row.id)}>Hapus</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
