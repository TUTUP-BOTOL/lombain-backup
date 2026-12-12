
"use client";

import { useEffect, useMemo, useState } from "react";
import type { AdminConfig, AdminRecord } from "@/lib/admin-data";
import { loadRecords, saveRecords } from "@/lib/admin-storage";
import { createId, exportCSV, formatCurrency } from "@/lib/admin-utils";
import { ManagementTable } from "./management-table";

export function PageTitle({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="page-heading">
      <div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  detail,
  icon,
}: {
  label: string;
  value: string | number;
  detail: string;
  icon: string;
}) {
  return (
    <div className="stat-card">
      <div className="stat-card-top">
        <span>{label}</span>
        <span className="stat-icon">{icon}</span>
      </div>
      <strong>{value}</strong>
      <small>{detail}</small>
    </div>
  );
}

export function StatusBadge({ value }: { value?: string }) {
  const normalized = (value || "Belum ada").toLowerCase();
  let color = "neutral";

  if (["aktif", "berhasil", "diterima", "selesai"].includes(normalized)) {
    color = "success";
  } else if (["menunggu", "draft"].includes(normalized)) {
    color = "warning";
  } else if (
    ["gagal", "ditolak", "diblokir", "nonaktif", "dibatalkan", "kedaluwarsa"].includes(normalized)
  ) {
    color = "danger";
  }

  return <span className={`status-badge ${color}`}>{value || "Belum ada"}</span>;
}

function RecordForm({
  config,
  initial,
  onCancel,
  onSave,
}: {
  config: AdminConfig;
  initial?: AdminRecord;
  onCancel: () => void;
  onSave: (record: AdminRecord) => void;
}) {
  const [form, setForm] = useState<AdminRecord>(initial || { id: createId() });

  function update(name: string, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  return (
    <div className="modal-backdrop" onMouseDown={onCancel}>
      <form
        className="modal-card"
        onSubmit={(event) => {
          event.preventDefault();
          onSave(form);
        }}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="modal-heading">
          <div>
            <h2>{initial ? `Edit ${config.singular}` : `Tambah ${config.singular}`}</h2>
            <p>Lengkapi informasi pada formulir berikut.</p>
          </div>
          <button type="button" className="icon-button" onClick={onCancel} aria-label="Tutup">×</button>
        </div>

        <div className="form-grid">
          {config.fields.map((field) => (
            <label className={field.type === "textarea" ? "form-field full" : "form-field"} key={field.name}>
              <span>{field.label}{field.required ? " *" : ""}</span>
              {field.type === "textarea" ? (
                <textarea
                  value={form[field.name] || ""}
                  required={field.required}
                  onChange={(event) => update(field.name, event.target.value)}
                  rows={4}
                />
              ) : field.type === "select" ? (
                <select
                  value={form[field.name] || field.options?.[0] || ""}
                  required={field.required}
                  onChange={(event) => update(field.name, event.target.value)}
                >
                  {field.options?.map((option) => <option key={option}>{option}</option>)}
                </select>
              ) : (
                <input
                  type={field.type || "text"}
                  value={form[field.name] || ""}
                  required={field.required}
                  min={field.type === "number" ? 0 : undefined}
                  onChange={(event) => update(field.name, event.target.value)}
                />
              )}
            </label>
          ))}
        </div>

        <div className="modal-actions">
          <button type="button" className="button button-secondary" onClick={onCancel}>Batal</button>
          <button type="submit" className="button button-primary">Simpan</button>
        </div>
      </form>
    </div>
  );
}

export function AdminCrudPage({ config }: { config: AdminConfig }) {
  const [records, setRecords] = useState<AdminRecord[]>(config.initialData);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [editing, setEditing] = useState<AdminRecord | undefined>();
  const [showForm, setShowForm] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const saved = loadRecords(config.storageKey, config.initialData);
    queueMicrotask(() => setRecords(saved));
  }, [config]);

  const statusOptions = useMemo(() => {
    const values = Array.from(
      new Set(records.map((record) => record.status).filter(Boolean)),
    );
    return values;
  }, [records]);

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();

    return records.filter((record) => {
      const matchesSearch = config.searchKeys.some((key) =>
        String(record[key] || "").toLowerCase().includes(query),
      );
      const matchesFilter = filter === "Semua" || record.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [records, search, filter, config]);

  function persist(next: AdminRecord[]) {
    setRecords(next);
    saveRecords(config.storageKey, next);
  }

  function saveRecord(record: AdminRecord) {
    const exists = records.some((item) => item.id === record.id);
    const next = exists
      ? records.map((item) => item.id === record.id ? record : item)
      : [record, ...records];

    persist(next);
    setShowForm(false);
    setEditing(undefined);
    setNotice(exists ? "Data berhasil diperbarui." : "Data berhasil ditambahkan.");
  }

  function deleteRecord(id: string) {
    const confirmed = window.confirm("Yakin ingin menghapus data ini?");
    if (!confirmed) return;

    persist(records.filter((record) => record.id !== id));
    setNotice("Data berhasil dihapus.");
  }

  function openEdit(record: AdminRecord) {
    setEditing(record);
    setShowForm(true);
  }

  function openAdd() {
    setEditing(undefined);
    setShowForm(true);
  }

  return (
    <>
      <PageTitle title={config.title} description={config.description} />

      <div className="content-card">
        <div className="toolbar">
          <div className="toolbar-search">
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={`Cari ${config.singular.toLowerCase()}...`}
              aria-label={`Cari ${config.singular}`}
            />
          </div>

          <div className="toolbar-actions">
            <select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter status">
              <option value="Semua">Semua status</option>
              {statusOptions.map((status) => <option key={status} value={status}>{status}</option>)}
            </select>
            <button
              className="button button-secondary"
              onClick={() => exportCSV(config.storageKey, filtered, config.columns)}
            >
              ↓ Ekspor CSV
            </button>
            <button className="button button-primary" onClick={openAdd}>
              + Tambah {config.singular}
            </button>
          </div>
        </div>

        {notice && (
          <div className="notice" role="status">
            {notice}
            <button onClick={() => setNotice("")} aria-label="Tutup pemberitahuan">×</button>
          </div>
        )}

        <div className="table-summary">
          Menampilkan <strong>{filtered.length}</strong> dari <strong>{records.length}</strong> data
        </div>

        <ManagementTable
          columns={config.columns}
          rows={filtered}
          onEdit={openEdit}
          onDelete={deleteRecord}
        />
      </div>

      {showForm && (
        <RecordForm
          config={config}
          initial={editing}
          onCancel={() => {
            setShowForm(false);
            setEditing(undefined);
          }}
          onSave={saveRecord}
        />
      )}
    </>
  );
}

export function formatValue(key: string, value?: string): string {
  if (key === "biaya" || key === "nominal") return formatCurrency(value || "0");
  return value || "—";
}
