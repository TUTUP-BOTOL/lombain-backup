
"use client";

import { useEffect, useState } from "react";
import { PageTitle } from "@/components/admin/admin-ui";
import {
  lombaConfig,
  pendaftaranConfig,
  pesertaConfig,
  pembayaranConfig,
  penggunaConfig,
} from "@/lib/admin-data";
import type { AdminRecord } from "@/lib/admin-data";
import { loadRecords } from "@/lib/admin-storage";
import { exportCSV } from "@/lib/admin-utils";

const reportConfigs = [
  { label: "Data Lomba", config: lombaConfig },
  { label: "Data Pendaftaran", config: pendaftaranConfig },
  { label: "Data Peserta", config: pesertaConfig },
  { label: "Data Pembayaran", config: pembayaranConfig },
  { label: "Data Pengguna", config: penggunaConfig },
];

export default function LaporanPage() {
  const [reports, setReports] = useState<Record<string, AdminRecord[]>>({});

  useEffect(() => {
    queueMicrotask(() => {
      const result: Record<string, AdminRecord[]> = {};

      reportConfigs.forEach(({ config }) => {
        result[config.storageKey] = loadRecords(config.storageKey, config.initialData);
      });

      setReports(result);
    });
  }, []);

  const total = Object.values(reports).reduce((sum, records) => sum + records.length, 0);

  function downloadAll() {
    const allRows = Object.entries(reports).flatMap(([category, rows]) =>
      rows.map((row) => ({ ...row, kategori_laporan: category })),
    );

    const keys = Array.from(new Set(allRows.flatMap((row) => Object.keys(row))));
    const columns = keys.map((key) => ({ key, label: key.replaceAll("_", " ") }));
    exportCSV("laporan-lombain-semua-data", allRows, columns);
  }

  return (
    <>
      <PageTitle
        title="Laporan Administrasi"
        description="Unduh rekap data administrasi LombaIn dalam format CSV."
      />

      <section className="report-summary">
        <div>
          <span>Total data yang tersedia</span>
          <strong>{total}</strong>
          <small>Gabungan seluruh kategori laporan</small>
        </div>
        <button className="button button-primary" onClick={downloadAll}>
          ↓ Unduh Semua Laporan
        </button>
      </section>

      <div className="report-grid">
        {reportConfigs.map(({ label, config }) => {
          const rows = reports[config.storageKey] || [];
          return (
            <article className="report-card" key={config.storageKey}>
              <div className="report-card-icon">📄</div>
              <h2>{label}</h2>
              <p>{rows.length} data tersedia untuk diunduh.</p>
              <button
                className="button button-secondary button-wide"
                disabled={rows.length === 0}
                onClick={() => exportCSV(config.storageKey, rows, config.columns)}
              >
                ↓ Unduh CSV
              </button>
            </article>
          );
        })}
      </div>

      <div className="info-panel">
        <strong>Informasi format laporan</strong>
        <p>File CSV dapat dibuka menggunakan Microsoft Excel, LibreOffice Calc, atau aplikasi spreadsheet lainnya. Laporan ini berisi data yang tersimpan di browser yang sedang digunakan.</p>
      </div>
    </>
  );
}
