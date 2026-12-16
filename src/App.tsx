/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  Search,
  X,
  ExternalLink,
  Download,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  FileSpreadsheet
} from 'lucide-react';
import {
  clearLocalSearchState,
  expandQueryContext,
  fetchNextBatch,
  getBatchSessionOutcome,
  loadLocalSearchState,
  normalizeBatchSize,
  sanitizeText,
  saveLocalSearchState,
  startBatchSearch,
  type BatchSearchOutcome,
  type BatchSize,
  type ExpandedContext,
  type FilterMode,
  type SearchResultItem
} from './searchEngine';
import {
  downloadSearchExport,
  type ExportFormat,
  type ExportScope
} from './exportUtils';

const EXAMPLE_QUERIES = ['conflict', 'perang', 'AI', 'climate change', 'ekonomi'];
const BATCH_OPTIONS: readonly BatchSize[] = [25, 50, 75, 100];

function formatDisplayDate(item: SearchResultItem): string {
  if (item.publicationDate && /^\d{4}-\d{2}-\d{2}/.test(item.publicationDate)) {
    const parsed = new Date(item.publicationDate);
    if (!Number.isNaN(parsed.getTime())) {
      return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      }).format(parsed);
    }
  }
  if (item.publicationYear) return String(item.publicationYear);
  return 'Tanggal tidak tersedia';
}

export default function App() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterMode>('ALL');
  const [batchSize, setBatchSize] = useState<BatchSize>(25);
  const [currentPage, setCurrentPage] = useState(1);
  const [exportScope, setExportScope] = useState<ExportScope>('CURRENT_PAGE');
  const [exportNotice, setExportNotice] = useState('');
  const [lastQuery, setLastQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [validationMsg, setValidationMsg] = useState('');
  const [previewContext, setPreviewContext] = useState<ExpandedContext | null>(null);
  const [outcome, setOutcome] = useState<BatchSearchOutcome | null>(null);
  const [fatalError, setFatalError] = useState('');

  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const resultsTopRef = useRef<HTMLElement | null>(null);

  // Pulihkan sesi lokal terakhir saat halaman dimuat ulang (tanpa database, cache browser sementara)
  useEffect(() => {
    const restored = loadLocalSearchState();
    if (!restored || !restored.query) return;

    const restoredFilter: FilterMode =
      restored.filter === 'NEWS' || restored.filter === 'JOURNAL' ? restored.filter : 'ALL';
    const restoredSize = normalizeBatchSize(restored.batchSize);
    const existingOutcome = getBatchSessionOutcome(restored.query, restoredFilter);

    setQuery(restored.query);
    setLastQuery(restored.query);
    setFilter(restoredFilter);
    setBatchSize(restoredSize);
    setPreviewContext(expandQueryContext(restored.query));

    if (existingOutcome) {
      const maxPage = Math.max(1, Math.ceil(existingOutcome.items.length / restoredSize));
      setCurrentPage(Math.min(Math.max(1, restored.currentPage || 1), maxPage));
      setOutcome(existingOutcome);
    }
  }, []);

  // Sinkronkan perubahan state hasil & halaman ke penyimpanan lokal sementara
  useEffect(() => {
    if (!lastQuery || !outcome) return;
    saveLocalSearchState({
      query: lastQuery,
      filter,
      batchSize,
      currentPage
    });
  }, [lastQuery, filter, batchSize, currentPage, outcome]);

  function handleReset() {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    clearLocalSearchState();
    setQuery('');
    setLastQuery('');
    setCurrentPage(1);
    setExportNotice('');
    setIsLoading(false);
    setIsLoadingMore(false);
    setValidationMsg('');
    setPreviewContext(null);
    setOutcome(null);
    setFatalError('');
  }

  async function runInitialBatch(rawText: string, activeFilter: FilterMode, activeBatchSize: BatchSize) {
    const cleaned = sanitizeText(rawText);
    if (!cleaned) {
      setValidationMsg('Masukkan kata kunci terlebih dahulu sebelum menekan SEARCH.');
      inputRef.current?.focus();
      return;
    }
    if (cleaned.length < 2) {
      setValidationMsg('Kata kunci minimal 2 karakter.');
      inputRef.current?.focus();
      return;
    }

    setValidationMsg('');
    setFatalError('');
    setExportNotice('');
    setLastQuery(cleaned);
    setCurrentPage(1);

    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setPreviewContext(expandQueryContext(cleaned));
    setIsLoading(true);
    setIsLoadingMore(false);
    setOutcome(null);

    try {
      const result = await startBatchSearch(cleaned, activeFilter, activeBatchSize, controller.signal);
      if (controller.signal.aborted) return;

      abortRef.current = null;
      setIsLoading(false);

      const allFailed =
        (activeFilter === 'ALL' && result.newsError && result.journalError) ||
        (activeFilter === 'NEWS' && result.newsError) ||
        (activeFilter === 'JOURNAL' && result.journalError);

      if (allFailed && result.items.length === 0) {
        setFatalError(
          result.newsError && result.journalError
            ? `${result.newsError}. ${result.journalError}`
            : result.newsError || result.journalError || 'Gagal mengambil data.'
        );
        return;
      }

      setCurrentPage(1);
      setOutcome(result);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setIsLoading(false);
        return;
      }
      setIsLoading(false);
      setFatalError(err instanceof Error ? err.message : 'Terjadi kesalahan jaringan saat mengambil data.');
    }
  }

  function scrollToResultsTop() {
    resultsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handlePreviousPage() {
    if (!outcome || isLoading || isLoadingMore) return;
    if (currentPage <= 1) return;
    setCurrentPage((prev) => Math.max(1, prev - 1));
    setExportNotice('');
    scrollToResultsTop();
  }

  async function handleNextPage() {
    if (!outcome || !lastQuery || isLoading || isLoadingMore) return;

    const totalLoadedPages = Math.max(1, Math.ceil(outcome.items.length / batchSize));
    if (currentPage < totalLoadedPages) {
      setCurrentPage(currentPage + 1);
      setExportNotice('');
      scrollToResultsTop();
      return;
    }

    if (!outcome.hasMore) return;

    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoadingMore(true);
    setFatalError('');
    setExportNotice('');

    try {
      const result = await fetchNextBatch(lastQuery, filter, batchSize, controller.signal);
      if (controller.signal.aborted) return;

      abortRef.current = null;
      setIsLoadingMore(false);
      setOutcome(result);

      const nextLoadedPages = Math.max(1, Math.ceil(result.items.length / batchSize));
      if (nextLoadedPages > currentPage) {
        setCurrentPage(currentPage + 1);
        scrollToResultsTop();
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setIsLoadingMore(false);
        return;
      }
      setIsLoadingMore(false);
      setFatalError(err instanceof Error ? err.message : 'Terjadi kesalahan jaringan saat mengambil data berikutnya.');
    }
  }

  function handlePageSizeChange(nextSize: BatchSize) {
    setBatchSize(nextSize);
    setCurrentPage(1);
    setExportNotice('');
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runInitialBatch(query, filter, batchSize);
  }

  function handleFilterChange(nextFilter: FilterMode) {
    if (nextFilter === filter) return;
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setIsLoading(false);
    setIsLoadingMore(false);
    setExportNotice('');
    setFilter(nextFilter);
    setCurrentPage(1);

    if (lastQuery) {
      setFatalError('');
      const existingOutcome = getBatchSessionOutcome(lastQuery, nextFilter);
      if (existingOutcome) {
        const allFailed =
          (nextFilter === 'ALL' && existingOutcome.newsError && existingOutcome.journalError) ||
          (nextFilter === 'NEWS' && existingOutcome.newsError) ||
          (nextFilter === 'JOURNAL' && existingOutcome.journalError);
        if (allFailed && existingOutcome.items.length === 0) {
          setOutcome(null);
          setFatalError(
            existingOutcome.newsError && existingOutcome.journalError
              ? `${existingOutcome.newsError}. ${existingOutcome.journalError}`
              : existingOutcome.newsError || existingOutcome.journalError || 'Gagal mengambil data.'
          );
        } else {
          setOutcome(existingOutcome);
        }
      } else {
        runInitialBatch(lastQuery, nextFilter, batchSize);
      }
    }
  }

  function handleCancel() {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
      setIsLoading(false);
      setIsLoadingMore(false);
    }
  }

  function handleExport(format: ExportFormat) {
    if (!outcome || outcome.items.length === 0) return;
    const totalLoaded = Math.max(1, Math.ceil(outcome.items.length / batchSize));
    const safePg = Math.min(currentPage, totalLoaded);
    const startIdx = (safePg - 1) * batchSize;
    const pageSlice = outcome.items.slice(startIdx, startIdx + batchSize);

    const itemsToExport = exportScope === 'CURRENT_PAGE' ? pageSlice : outcome.items;
    const startNum = exportScope === 'CURRENT_PAGE' ? startIdx + 1 : 1;

    const filename = downloadSearchExport({
      items: itemsToExport,
      query: lastQuery || query || 'pencarian',
      scope: exportScope,
      pageNumber: safePg,
      format,
      startNumber: startNum
    });
    setExportNotice(
      `Berhasil mengekspor ${itemsToExport.length} baris ke ${filename} (${
        exportScope === 'CURRENT_PAGE' ? `Halaman ${safePg}` : 'Seluruh hasil terkumpul'
      }).`
    );
  }

  const totalItems = outcome?.items.length ?? 0;
  const totalLoadedPages = Math.max(1, Math.ceil(totalItems / batchSize));
  const safePage = Math.min(currentPage, totalLoadedPages);
  const pageStartIdx = (safePage - 1) * batchSize;
  const pageEndIdx = Math.min(totalItems, pageStartIdx + batchSize);
  const visibleItems = outcome ? outcome.items.slice(pageStartIdx, pageEndIdx) : [];

  const canGoPrev = safePage > 1 && !isLoading && !isLoadingMore;
  const canGoNext = Boolean(outcome && (safePage < totalLoadedPages || outcome.hasMore) && !isLoading && !isLoadingMore);

  const partialWarning =
    outcome && (outcome.newsError || outcome.journalError) && outcome.items.length > 0
      ? outcome.newsError && outcome.journalError
        ? `Status Sumber — Berita (Google News RSS): Gagal (${outcome.newsError}) · Jurnal (OpenAlex API): Gagal (${outcome.journalError}). Menampilkan hasil tersimpan dari pengambilan sebelumnya.`
        : outcome.newsError
          ? `Status Sumber — Berita (Google News RSS): Gagal (${outcome.newsError}) · Jurnal (OpenAlex): Berhasil (${outcome.journalCount} hasil).`
          : `Status Sumber — Jurnal (OpenAlex API): Gagal (${outcome.journalError}) · Berita (Google News RSS): Berhasil (${outcome.newsCount} hasil).`
      : '';

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7F4] text-[#18181B]">
      {/* Header */}
      <header className="bg-white border-b border-[#E4E0D8]">
        <div className="max-w-[960px] mx-auto px-4 sm:px-5 min-h-[64px] flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2.5 min-h-[44px] text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1E3A8A] rounded-md"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect x="1.5" y="1.5" width="25" height="25" rx="6" stroke="#18181B" strokeWidth="1.75" />
              <circle cx="12.5" cy="12.5" r="5" stroke="#1E3A8A" strokeWidth="1.75" />
              <path d="M16.25 16.25L20.5 20.5" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="font-[family-name:var(--font-display)] text-[1.15rem] font-semibold tracking-tight text-[#18181B]">
              Realtime Search Scraper
            </span>
          </button>

          <p className="hidden sm:block text-[13px] text-[#71717A] whitespace-nowrap">
            Google News RSS &middot; OpenAlex API
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-7 sm:py-9 pb-14">
        <div className="max-w-[960px] mx-auto px-4 sm:px-5">
          {/* Hero & Search Controls */}
          <section aria-label="Panel Pencarian" className="mb-7">
            <div className="mb-6">
              <h1 className="font-[family-name:var(--font-display)] text-[clamp(1.75rem,3.6vw,2.5rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[#18181B] max-w-[24ch] [text-wrap:balance] mb-2.5">
                Telusuri berita terkini dan publikasi ilmiah secara langsung.
              </h1>
              <p className="text-[15px] text-[#52525B] max-w-[68ch] leading-relaxed">
                Masukkan satu kata kunci untuk mencari berita Indonesia &amp; internasional serta literatur akademik. Kata kunci diperluas secara otomatis menggunakan kamus sinonim &amp; analisis token lokal (Indonesia/Inggris).
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate className="flex flex-col sm:flex-row items-stretch gap-2.5 mb-4">
              <label htmlFor="search-input" className="sr-only">
                Kata kunci pencarian
              </label>
              <div className="relative flex-1 flex items-center bg-white border border-[#CBC5B9] rounded-[10px] focus-within:border-[#1E3A8A] focus-within:ring-3 focus-within:ring-[#1E3A8A]/12 transition-colors">
                <Search className="w-5 h-5 text-[#71717A] absolute left-3.5 pointer-events-none" aria-hidden="true" />
                <input
                  ref={inputRef}
                  id="search-input"
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    if (validationMsg) setValidationMsg('');
                  }}
                  placeholder="Ketik kata kunci, misal: conflict, ekonomi, perang, teknologi..."
                  autoComplete="off"
                  maxLength={160}
                  className="w-full min-h-[48px] pl-11 pr-10 py-3 bg-transparent text-[16px] text-[#18181B] placeholder:text-[#71717A] focus:outline-none [&::-webkit-search-cancel-button]:appearance-none"
                />
                {query.trim().length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                    aria-label="Hapus kata kunci"
                    className="absolute right-2 w-8 h-8 rounded-md text-[#71717A] hover:bg-[#F1EFE9] hover:text-[#18181B] inline-flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="flex items-stretch gap-2.5 shrink-0">
                <label htmlFor="batch-size-select" className="sr-only">
                  Ukuran halaman (data per halaman)
                </label>
                <select
                  id="batch-size-select"
                  aria-label="Ukuran halaman (data per halaman)"
                  value={batchSize}
                  onChange={(e) => handlePageSizeChange(Number(e.target.value) as BatchSize)}
                  disabled={isLoading || isLoadingMore}
                  className="min-h-[48px] px-3.5 py-3 bg-white border border-[#CBC5B9] rounded-[10px] text-[13.5px] font-semibold text-[#18181B] whitespace-nowrap cursor-pointer focus:border-[#1E3A8A] focus:outline-none disabled:opacity-65"
                >
                  {BATCH_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt} DATA / HAL
                    </option>
                  ))}
                </select>

                <button
                  type="submit"
                  disabled={isLoading || isLoadingMore}
                  className="flex-1 sm:flex-initial min-h-[48px] px-7 py-3 rounded-[10px] bg-[#1E3A8A] hover:bg-[#172554] disabled:opacity-65 text-white text-[14px] font-semibold tracking-[0.03em] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  SEARCH
                </button>
              </div>
            </form>

            {/* Filter & Quick Examples */}
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3.5">
              <div
                role="group"
                aria-label="Filter kategori hasil"
                className="w-full sm:w-auto inline-flex flex-wrap gap-1 p-1 bg-[#F1EFE9] border border-[#E4E0D8] rounded-[10px]"
              >
                {(
                  [
                    { id: 'ALL', label: 'SEMUA' },
                    { id: 'NEWS', label: 'BERITA' },
                    { id: 'JOURNAL', label: 'JURNAL / ARTIKEL ILMIAH' }
                  ] as const
                ).map((tab) => {
                  const active = filter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleFilterChange(tab.id)}
                      aria-pressed={active}
                      className={`flex-1 sm:flex-initial min-h-[44px] sm:min-h-[38px] px-3 sm:px-3.5 py-2 rounded-md text-[12.5px] sm:text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        active
                          ? 'bg-white text-[#1E3A8A] shadow-xs'
                          : 'text-[#52525B] hover:text-[#18181B]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#71717A]" aria-label="Contoh kata kunci">
                <span>Contoh:</span>
                {EXAMPLE_QUERIES.map((ex, idx) => (
                  <React.Fragment key={ex}>
                    {idx > 0 && <span aria-hidden="true">&middot;</span>}
                    <button
                      type="button"
                      onClick={() => {
                        setQuery(ex);
                        runInitialBatch(ex, filter, batchSize);
                      }}
                      className="py-1 px-0.5 text-[#52525B] hover:text-[#1E3A8A] font-medium underline decoration-[#CBC5B9] hover:decoration-[#1E3A8A] underline-offset-3 cursor-pointer"
                    >
                      {ex}
                    </button>
                  </React.Fragment>
                ))}
              </div>
            </div>

            {validationMsg && (
              <p role="alert" className="mt-3 text-[14px] font-medium text-[#991B1B]">
                {validationMsg}
              </p>
            )}
          </section>

          {/* Results Area */}
          <section ref={resultsTopRef} aria-label="Hasil Pencarian">
            {/* Context Expansion Summary */}
            {previewContext && (
              <div className="mb-4 px-4.5 py-3.5 bg-white border border-[#E4E0D8] rounded-[10px]">
                <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[13.5px]">
                  <span className="font-semibold text-[#18181B]">
                    Ekspansi Konteks Lokal (Kamus Sinonim &amp; Token ID/EN):
                  </span>
                  <span className="text-[#52525B]">
                    {previewContext.allExpandedTerms.length > 0
                      ? previewContext.allExpandedTerms.slice(0, 14).join(', ')
                      : `${previewContext.original} (menggunakan kueri asli & variasi kontekstual)`}
                  </span>
                </div>
              </div>
            )}

            {/* Partial Error Alert */}
            {partialWarning && (
              <div
                role="status"
                className="mb-4 px-4.5 py-3.5 rounded-[10px] border border-[#FDE68A] bg-[#FFFBEB] text-[#92400E] text-[14px] flex items-start gap-2.5"
              >
                <AlertTriangle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{partialWarning}</span>
              </div>
            )}

            {/* Loading State (Initial Batch) */}
            {isLoading && (
              <div
                role="status"
                aria-live="polite"
                className="mb-5 p-6 bg-white border border-[#E4E0D8] rounded-[10px] flex flex-wrap items-center gap-4"
              >
                <div
                  className="w-6 h-6 border-2.5 border-[#E4E0D8] border-t-[#1E3A8A] rounded-full animate-spin shrink-0"
                  aria-hidden="true"
                />
                <div className="flex-1 min-w-[220px]">
                  <p className="font-[family-name:var(--font-display)] text-[1.1rem] font-semibold text-[#18181B]">
                    Menjalankan pencarian real-time (Halaman 1 · Target {batchSize} DATA)...
                  </p>
                  <p className="text-[14px] text-[#52525B]">
                    Memperluas konteks kueri dan mengambil data dari Google News RSS &amp; OpenAlex API.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="min-h-[40px] px-4 py-2 border border-[#CBC5B9] rounded-md bg-white hover:bg-[#F1EFE9] text-[13.5px] font-semibold text-[#18181B] cursor-pointer"
                >
                  Batalkan
                </button>
              </div>
            )}

            {/* Initial Idle State */}
            {!isLoading && !outcome && !fatalError && (
              <div className="p-6 sm:p-7 bg-white border border-[#E4E0D8] rounded-[10px]">
                <h2 className="font-[family-name:var(--font-display)] text-[1.2rem] font-semibold text-[#18181B] mb-1.5">
                  Siap mencari berita dan artikel ilmiah
                </h2>
                <p className="text-[14.5px] text-[#52525B] max-w-[65ch]">
                  Pilih ukuran halaman (25, 50, 75, atau 100 DATA) lalu tekan tombol <strong>SEARCH</strong>. Hasil dari Google News RSS dan OpenAlex API akan dikumpulkan per halaman tanpa duplikasi dan dapat diekspor ke CSV maupun Excel (.XLSX).
                </p>
              </div>
            )}

            {/* Error State */}
            {!isLoading && fatalError && (
              <div
                role="alert"
                className="p-6 bg-[#FEF2F2] border border-[#FECACA] rounded-[10px]"
              >
                <h2 className="font-[family-name:var(--font-display)] text-[1.2rem] font-semibold text-[#991B1B] mb-1.5">
                  Gagal mengambil data pencarian
                </h2>
                <p className="text-[14.5px] text-[#991B1B] mb-4 max-w-[65ch]">{fatalError}</p>
                <button
                  type="button"
                  onClick={() => runInitialBatch(lastQuery, filter, batchSize)}
                  className="min-h-[40px] px-4 py-2 border border-[#FECACA] rounded-md bg-white hover:bg-[#FEF2F2] text-[13.5px] font-semibold text-[#991B1B] cursor-pointer"
                >
                  Coba Lagi
                </button>
              </div>
            )}

            {/* Empty State */}
            {!isLoading && outcome && outcome.items.length === 0 && (
              <div className="p-6 sm:p-7 bg-white border border-[#E4E0D8] rounded-[10px]">
                <h2 className="font-[family-name:var(--font-display)] text-[1.2rem] font-semibold text-[#18181B] mb-1.5">
                  Tidak ada hasil yang cocok
                </h2>
                <p className="text-[14.5px] text-[#52525B] max-w-[65ch]">
                  {outcome.shortfallNote ||
                    'Coba gunakan kata kunci yang lebih umum, ubah filter ke SEMUA, atau periksa ejaan kata kunci Anda.'}
                </p>
              </div>
            )}

            {/* Results Meta, Export Toolbar & Cards */}
            {!isLoading && outcome && outcome.items.length > 0 && (
              <>
                <div className="pb-4 mb-4.5 border-b border-[#E4E0D8] space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                    <p className="text-[14.5px] font-semibold text-[#18181B] tabular-nums">
                      Halaman {safePage} / {totalLoadedPages}
                      {outcome.hasMore ? '+' : ''} (Data {pageStartIdx + 1}&ndash;{pageEndIdx}) &middot; Total {outcome.totalFound} hasil terkumpul (Batch #{outcome.batchNumber})
                      {' '}dalam {(outcome.durationMs / 1000).toFixed(2).replace('.', ',')} detik
                    </p>
                    <p className="text-[13px] text-[#71717A]">
                      Cache sesi lokal browser (tanpa database)
                    </p>
                  </div>

                  <p className="text-[13px] text-[#52525B] tabular-nums">
                    <span>
                      Rincian:{' '}
                      {[
                        outcome.newsStatus !== 'skipped'
                          ? outcome.newsError && outcome.newsCount === 0
                            ? 'Berita: Gagal'
                            : `Berita: ${outcome.newsCount} hasil`
                          : '',
                        outcome.journalStatus !== 'skipped'
                          ? outcome.journalError && outcome.journalCount === 0
                            ? 'Jurnal OpenAlex: Gagal'
                            : `Jurnal OpenAlex: ${outcome.journalCount} hasil`
                          : ''
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </span>
                    {' · '}
                    <span>
                      Duplikat dilewati: {outcome.batchDuplicatesSkipped} batch ini ({outcome.removedDuplicates} total)
                    </span>
                    {outcome.sourcesSucceeded.length > 0 && (
                      <>
                        {' · '}
                        <span>Sumber berhasil: {outcome.sourcesSucceeded.join(', ')}</span>
                      </>
                    )}
                    {outcome.sourcesFailed.length > 0 && (
                      <>
                        {' · '}
                        <span className="text-[#991B1B]">Sumber gagal: {outcome.sourcesFailed.join(', ')}</span>
                      </>
                    )}
                    {' · '}
                    <span>
                      {outcome.hasMore
                        ? 'Data berikutnya tersedia (klik NEXT)'
                        : `Data berikutnya tidak tersedia (${outcome.exhaustedSources.join(', ') || 'semua sumber habis'})`}
                    </span>
                  </p>

                  {outcome.shortfallNote && (
                    <p className="text-[13px] text-[#92400E] font-medium">
                      {outcome.shortfallNote}
                    </p>
                  )}

                  {/* Export Toolbar (CSV & Excel XLSX) */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 bg-white border border-[#E4E0D8] rounded-[10px] p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <label htmlFor="export-scope-select" className="text-[12.5px] font-semibold text-[#18181B] whitespace-nowrap">
                        Cakupan Export:
                      </label>
                      <select
                        id="export-scope-select"
                        value={exportScope}
                        onChange={(e) => {
                          setExportScope(e.target.value as ExportScope);
                          setExportNotice('');
                        }}
                        className="min-h-[40px] px-3 py-1.5 bg-[#F8F7F4] border border-[#CBC5B9] rounded-md text-[13px] font-medium text-[#18181B] cursor-pointer focus:border-[#1E3A8A] focus:outline-none"
                      >
                        <option value="CURRENT_PAGE">
                          EXPORT HALAMAN INI (Hal {safePage}: Data {pageStartIdx + 1}&ndash;{pageEndIdx})
                        </option>
                        <option value="ALL_COLLECTED">
                          EXPORT SELURUH HASIL TERKUMPUL ({outcome.totalFound} data)
                        </option>
                      </select>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleExport('csv')}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 border border-[#CBC5B9] rounded-md bg-white hover:bg-[#F1EFE9] text-[12.5px] font-semibold text-[#18181B] whitespace-nowrap cursor-pointer transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>EXPORT CSV</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleExport('xlsx')}
                        className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 min-h-[40px] px-3.5 py-2 border border-[#14532D] rounded-md bg-[#F0FDF4] hover:bg-[#14532D] text-[#14532D] hover:text-white text-[12.5px] font-semibold whitespace-nowrap cursor-pointer transition-colors"
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>EXPORT EXCEL (.XLSX)</span>
                      </button>
                    </div>
                  </div>

                  {exportNotice && (
                    <p role="status" className="text-[13px] font-medium text-[#14532D]">
                      {exportNotice}
                    </p>
                  )}
                </div>

                {/* Visible Page Cards */}
                <div className="flex flex-col gap-4" aria-live="polite">
                  {visibleItems.map((item, idx) => (
                    <article
                      key={`${item.category}-${item.id}-${item.url}-${pageStartIdx + idx}`}
                      className="p-4.5 sm:p-6 bg-white border border-[#E4E0D8] hover:border-[#CBC5B9] rounded-[10px] shadow-2xs transition-colors"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 mb-2.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#71717A]">
                          <span className="font-[family-name:var(--font-mono)] text-[12px] text-[#71717A] tabular-nums">
                            #{pageStartIdx + idx + 1}
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span
                            className={`font-semibold ${
                              item.category === 'JOURNAL' ? 'text-[#14532D]' : 'text-[#1E3A8A]'
                            }`}
                          >
                            {item.categoryLabel}
                          </span>
                          <span aria-hidden="true">&middot;</span>
                          <span className="font-medium text-[#52525B]">{item.sourceName}</span>
                          <span aria-hidden="true">&middot;</span>
                          <span>{formatDisplayDate(item)}</span>
                        </div>
                        <span className="font-[family-name:var(--font-mono)] text-[13px] font-medium text-[#18181B] tabular-nums whitespace-nowrap">
                          Relevansi {item.relevanceScore}/100
                        </span>
                      </div>

                      <h2 className="font-[family-name:var(--font-display)] text-[1.22rem] font-semibold leading-[1.35] text-[#18181B] mb-2.5">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#1E3A8A] hover:underline underline-offset-3"
                        >
                          {item.title}
                        </a>
                      </h2>

                      <p className="text-[15px] text-[#52525B] leading-[1.62] max-w-[72ch]">
                        {item.description}
                      </p>

                      {item.category === 'JOURNAL' && (
                        <dl className="mt-3.5 pt-3 border-t border-[#E4E0D8] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-2 text-[13.5px]">
                          {item.authors.length > 0 && (
                            <div className="text-[#52525B]">
                              <span className="font-semibold text-[#18181B]">Penulis: </span>
                              <span>
                                {item.authors.length > 3
                                  ? `${item.authors.slice(0, 3).join(', ')}, dkk.`
                                  : item.authors.join(', ')}
                              </span>
                            </div>
                          )}
                          {item.journalName && (
                            <div className="text-[#52525B]">
                              <span className="font-semibold text-[#18181B]">Jurnal: </span>
                              <span>{item.journalName}</span>
                            </div>
                          )}
                          {item.publicationYear && (
                            <div className="text-[#52525B]">
                              <span className="font-semibold text-[#18181B]">Tahun: </span>
                              <span className="tabular-nums">{item.publicationYear}</span>
                            </div>
                          )}
                          {item.doi && (
                            <div className="text-[#52525B] min-w-0">
                              <span className="font-semibold text-[#18181B]">DOI: </span>
                              <span className="font-[family-name:var(--font-mono)] text-[12.5px] break-all">
                                {item.doi}
                              </span>
                            </div>
                          )}
                        </dl>
                      )}

                      <div className="mt-4 flex flex-wrap items-center gap-3.5">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[40px] px-4 py-2 border border-[#1E3A8A] rounded-md bg-[#EFF4FF] hover:bg-[#1E3A8A] text-[#1E3A8A] hover:text-white text-[13px] font-semibold tracking-[0.02em] whitespace-nowrap transition-colors"
                        >
                          <span>BACA SUMBER</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>

                        {item.category === 'JOURNAL' && item.doiUrl && item.doiUrl !== item.url && (
                          <a
                            href={item.doiUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[13px] font-medium text-[#52525B] hover:text-[#1E3A8A] underline underline-offset-3"
                          >
                            Tautan DOI
                          </a>
                        )}
                      </div>
                    </article>
                  ))}
                </div>

                {/* Pagination PREVIOUS | HALAMAN X / Y | NEXT */}
                <div className="mt-6 pt-5 border-t border-[#E4E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-[13.5px] text-[#52525B] tabular-nums">
                    {isLoadingMore ? (
                      <span className="inline-flex items-center gap-2.5 font-medium text-[#18181B]">
                        <span
                          className="w-4 h-4 border-2 border-[#E4E0D8] border-t-[#1E3A8A] rounded-full animate-spin inline-block"
                          aria-hidden="true"
                        />
                        Mengambil data berikutnya (Target {batchSize} DATA)...
                      </span>
                    ) : (
                      <span>
                        Data {pageStartIdx + 1}&ndash;{pageEndIdx} dari {outcome.totalFound} terkumpul.{' '}
                        {!outcome.hasMore && safePage >= totalLoadedPages
                          ? 'Data berikutnya tidak tersedia.'
                          : 'Hasil halaman sebelumnya tetap tersimpan.'}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {isLoadingMore ? (
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="min-h-[44px] px-4.5 py-2 border border-[#CBC5B9] rounded-[10px] bg-white hover:bg-[#F1EFE9] text-[13.5px] font-semibold text-[#18181B] cursor-pointer"
                      >
                        Batalkan
                      </button>
                    ) : (
                      <nav aria-label="Navigasi Halaman" className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-2">
                        <button
                          type="button"
                          onClick={handlePreviousPage}
                          disabled={!canGoPrev}
                          className={`inline-flex items-center justify-center gap-1 min-h-[44px] px-4 py-2 rounded-[10px] border text-[13px] font-semibold tracking-[0.02em] whitespace-nowrap transition-colors ${
                            canGoPrev
                              ? 'bg-white border-[#CBC5B9] hover:bg-[#F1EFE9] text-[#18181B] cursor-pointer'
                              : 'bg-[#F1EFE9] border-[#E4E0D8] text-[#71717A] cursor-not-allowed opacity-70'
                          }`}
                        >
                          <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                          <span>PREVIOUS</span>
                        </button>

                        <span className="px-3 py-2 text-[13px] font-semibold text-[#18181B] font-[family-name:var(--font-mono)] tabular-nums whitespace-nowrap">
                          HALAMAN {safePage} / {totalLoadedPages}
                          {outcome.hasMore ? '+' : ''}
                        </span>

                        <button
                          type="button"
                          onClick={handleNextPage}
                          disabled={!canGoNext}
                          className={`inline-flex items-center justify-center gap-1 min-h-[44px] px-4.5 py-2 rounded-[10px] text-[13px] font-semibold tracking-[0.02em] whitespace-nowrap transition-colors ${
                            canGoNext
                              ? 'bg-[#1E3A8A] hover:bg-[#172554] text-white cursor-pointer'
                              : 'bg-[#F1EFE9] text-[#71717A] border border-[#E4E0D8] cursor-not-allowed'
                          }`}
                        >
                          <span>NEXT</span>
                          <ChevronRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </nav>
                    )}
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E4E0D8] bg-white py-4.5">
        <div className="max-w-[960px] mx-auto px-4 sm:px-5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[#71717A]">
          <p>
            Realtime Search Scraper &middot; Aplikasi statis tanpa backend &amp; tanpa database &middot; Google News RSS &amp; OpenAlex API
          </p>
          <a
            href={`${import.meta.env.BASE_URL}Realtime_Search_Scraper_GitHub_Pages.zip`}
            download="Realtime_Search_Scraper_GitHub_Pages.zip"
            className="inline-flex items-center gap-1.5 font-medium text-[#1E3A8A] hover:underline underline-offset-3 whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Unduh ZIP GitHub Pages</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
