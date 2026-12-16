import * as XLSX from 'xlsx';
import type { SearchResultItem } from './searchEngine';

export type ExportScope = 'CURRENT_PAGE' | 'ALL_COLLECTED';
export type ExportFormat = 'csv' | 'xlsx';

export const EXPORT_HEADERS: readonly string[] = [
  'No',
  'Judul',
  'Kategori',
  'Sumber',
  'Penulis',
  'Tanggal Publikasi',
  'Tahun',
  'DOI',
  'URL',
  'Deskripsi',
  'Skor Relevansi'
];

export function formatExportDateCell(item: SearchResultItem): string {
  if (item.publicationDate && /^\d{4}-\d{2}-\d{2}/.test(item.publicationDate)) {
    return item.publicationDate.slice(0, 10);
  }
  if (item.publicationYear) {
    return String(item.publicationYear);
  }
  return 'Tanggal tidak tersedia';
}

export function sanitizeCsvTextCell(value: string): string {
  const str = String(value ?? '');
  // Cegah formula injection saat dibuka di Excel/Sheets tanpa merusak URL
  if (/^[=+\t\r]/.test(str) || (/^-/.test(str) && !/^-\d/.test(str))) {
    return `'${str}`;
  }
  return str;
}

export function escapeCsvField(value: string | number | null | undefined): string {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildExportRows(
  items: SearchResultItem[],
  startNumber = 1
): Array<Array<string | number>> {
  return items.map((item, idx) => {
    const authors =
      Array.isArray(item.authors) && item.authors.length > 0 ? item.authors.join('; ') : '-';
    const source = item.sourceName || item.journalName || '-';
    const doi = item.doi || '-';
    const year = item.publicationYear ?? '';
    const pubDate = formatExportDateCell(item);

    return [
      startNumber + idx,
      item.title || '',
      item.categoryLabel || (item.category === 'JOURNAL' ? 'Jurnal & Artikel Ilmiah' : 'Berita'),
      source,
      authors,
      pubDate,
      year,
      doi,
      item.url || '',
      item.description || '',
      typeof item.relevanceScore === 'number' ? item.relevanceScore : 0
    ];
  });
}

export function generateCsvContent(items: SearchResultItem[], startNumber = 1): string {
  const headerLine = EXPORT_HEADERS.map((h) => escapeCsvField(h)).join(',');
  const dataRows = buildExportRows(items, startNumber).map((row) =>
    row
      .map((cell, colIdx) => {
        if (typeof cell === 'number') return String(cell);
        // Biarkan URL kolom (indeks 8) tetap murni agar dapat diklik langsung
        const safeText = colIdx === 8 ? String(cell) : sanitizeCsvTextCell(String(cell));
        return escapeCsvField(safeText);
      })
      .join(',')
  );

  // Prepend UTF-8 BOM agar karakter Indonesia tampil benar di Microsoft Excel
  return '\uFEFF' + [headerLine, ...dataRows].join('\r\n');
}

export function generateXlsxBuffer(
  items: SearchResultItem[],
  options?: { sheetName?: string; startNumber?: number }
): Uint8Array {
  const startNumber = options?.startNumber ?? 1;
  const rows = buildExportRows(items, startNumber);
  const aoa: Array<Array<string | number>> = [[...EXPORT_HEADERS], ...rows];

  const ws = XLSX.utils.aoa_to_sheet(aoa);
  ws['!cols'] = [
    { wch: 6 },   // No
    { wch: 52 },  // Judul
    { wch: 24 },  // Kategori
    { wch: 28 },  // Sumber
    { wch: 32 },  // Penulis
    { wch: 18 },  // Tanggal Publikasi
    { wch: 8 },   // Tahun
    { wch: 28 },  // DOI
    { wch: 54 },  // URL
    { wch: 64 },  // Deskripsi
    { wch: 15 }   // Skor Relevansi
  ];

  // Lampirkan hyperlink pada kolom URL (kolom I) dan DOI (kolom H jika tersedia)
  for (let i = 0; i < items.length; i++) {
    const excelRow = i + 2;
    const item = items[i];
    if (item.url) {
      const urlRef = `I${excelRow}`;
      if (ws[urlRef]) {
        ws[urlRef].l = { Target: item.url, Tooltip: item.url };
      }
    }
    const doiHref = item.doiUrl || (item.doi ? `https://doi.org/${item.doi}` : '');
    if (doiHref && item.doi) {
      const doiRef = `H${excelRow}`;
      if (ws[doiRef]) {
        ws[doiRef].l = { Target: doiHref, Tooltip: doiHref };
      }
    }
  }

  const rawSheetName = (options?.sheetName || 'SearchNews').replace(/[\\/?*[\]:]/g, ' ').trim();
  const safeSheetName = (rawSheetName || 'SearchNews').slice(0, 31);

  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, safeSheetName);

  const rawArray = XLSX.write(wb, { bookType: 'xlsx', type: 'array' }) as ArrayBuffer | Uint8Array;
  return rawArray instanceof Uint8Array ? rawArray : new Uint8Array(rawArray);
}

export function formatKeywordForFilename(rawQuery: string): string {
  const cleaned = String(rawQuery || '')
    .trim()
    .replace(/[^a-zA-Z0-9\s_-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return 'Pencarian';

  const words = cleaned.split(' ').filter(Boolean).slice(0, 5);
  return words
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join('_');
}

export function buildExportFilename(params: {
  query: string;
  scope: ExportScope;
  pageNumber: number;
  format: ExportFormat;
  date?: Date;
}): string {
  const kw = formatKeywordForFilename(params.query);
  const d = params.date ?? new Date();
  const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const scopePart = params.scope === 'CURRENT_PAGE' ? `_Hal${params.pageNumber}` : '_Semua';
  return `SearchNews_${kw}${scopePart}_${dateStr}.${params.format}`;
}

export function triggerFileDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 1500);
}

export function downloadSearchExport(params: {
  items: SearchResultItem[];
  query: string;
  scope: ExportScope;
  pageNumber: number;
  format: ExportFormat;
  startNumber?: number;
}): string {
  const filename = buildExportFilename({
    query: params.query,
    scope: params.scope,
    pageNumber: params.pageNumber,
    format: params.format
  });

  if (params.format === 'csv') {
    const csv = generateCsvContent(params.items, params.startNumber ?? 1);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    triggerFileDownload(blob, filename);
    return filename;
  }

  const xlsxBytes = generateXlsxBuffer(params.items, {
    sheetName: params.scope === 'CURRENT_PAGE' ? `Halaman ${params.pageNumber}` : 'Semua Hasil',
    startNumber: params.startNumber ?? 1
  });
  const arrayBuffer = xlsxBytes.buffer.slice(
    xlsxBytes.byteOffset,
    xlsxBytes.byteOffset + xlsxBytes.byteLength
  ) as ArrayBuffer;
  const blob = new Blob([arrayBuffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  });
  triggerFileDownload(blob, filename);
  return filename;
}
