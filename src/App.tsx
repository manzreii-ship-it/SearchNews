/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { Search, X, ExternalLink, Download, AlertTriangle } from 'lucide-react';
import {
  expandQueryContext,
  fetchNextBatch,
  getBatchSessionOutcome,
  sanitizeText,
  startBatchSearch,
  type BatchSearchOutcome,
  type BatchSize,
  type ExpandedContext,
  type FilterMode,
  type SearchResultItem
} from './searchEngine';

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
  const [lastQuery, setLastQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [validationMsg, setValidationMsg] = useState('');
  const [previewContext, setPreviewContext] = useState<ExpandedContext | null>(null);
  const [outcome, setOutcome] = useState<BatchSearchOutcome | null>(null);
  const [fatalError, setFatalError] = useState('');

  const abortRef = useRef<AbortController | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function handleReset() {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    setQuery('');
    setLastQuery('');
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
    setLastQuery(cleaned);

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

  async function handleFetchNextBatch() {
    if (!lastQuery || isLoading || isLoadingMore) return;

    if (abortRef.current) {
      abortRef.current.abort();
    }
    const controller = new AbortController();
    abortRef.current = controller;

    setIsLoadingMore(true);
    setFatalError('');

    try {
      const result = await fetchNextBatch(lastQuery, filter, batchSize, controller.signal);
      if (controller.signal.aborted) return;

      abortRef.current = null;
      setIsLoadingMore(false);
      setOutcome(result);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setIsLoadingMore(false);
        return;
      }
      setIsLoadingMore(false);
      setFatalError(err instanceof Error ? err.message : 'Terjadi kesalahan jaringan saat mengambil batch berikutnya.');
    }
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
    setFilter(nextFilter);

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

  const partialWarning =
    outcome && (outcome.newsError || outcome.journalError) && outcome.items.length > 0
      ? outcome.newsError && outcome.journalError
        ? `Status Sumber — Berita (Google News RSS): Gagal (${outcome.newsError}) · Jurnal (OpenAlex API): Gagal (${outcome.journalError}). Menampilkan hasil tersimpan dari batch sebelumnya.`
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
                  placeholder="Ketik kata kunci, misal: conflict, AI, climate change, ekonomi..."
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
                  Jumlah data per batch
                </label>
                <select
                  id="batch-size-select"
                  aria-label="Jumlah data per batch"
                  value={batchSize}
                  onChange={(e) => setBatchSize(Number(e.target.value) as BatchSize)}
                  disabled={isLoading || isLoadingMore}
                  className="min-h-[48px] px-3.5 py-3 bg-white border border-[#CBC5B9] rounded-[10px] text-[13.5px] font-semibold text-[#18181B] whitespace-nowrap cursor-pointer focus:border-[#1E3A8A] focus:outline-none disabled:opacity-65"
                >
                  {BATCH_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt} DATA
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
          <section aria-label="Hasil Pencarian">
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
                    Menjalankan pencarian real-time (Batch #1 · Target {batchSize} DATA)...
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
                  Pilih ukuran batch (25, 50, 75, atau 100 DATA) lalu tekan tombol <strong>SEARCH</strong>. Hasil dari Google News RSS (prioritas berita Indonesia &amp; global relevan) dan OpenAlex API akan digabung, dibersihkan dari duplikat lintas batch, lalu diberi skor relevansi 0&ndash;100.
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

            {/* Results Meta & Cards */}
            {!isLoading && outcome && outcome.items.length > 0 && (
              <>
                <div className="pb-3.5 mb-4.5 border-b border-[#E4E0D8] space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5">
                    <p className="text-[14.5px] font-semibold text-[#18181B] tabular-nums">
                      Batch #{outcome.batchNumber} (Target {outcome.targetBatchSize} DATA) &middot; Total {outcome.totalFound} hasil (+{outcome.newItemsCount} baru di batch ini)
                      {' '}dalam {(outcome.durationMs / 1000).toFixed(2).replace('.', ',')} detik
                    </p>
                    <p className="text-[13px] text-[#71717A]">
                      Diurutkan berdasarkan skor relevansi tertinggi
                    </p>
                  </div>

                  <p className="text-[13px] text-[#52525B] tabular-nums">
                    <span>
                      Rincian:{' '}
                      {[
                        outcome.newsStatus !== 'skipped'
                          ? outcome.newsError
                            ? 'Berita: Gagal'
                            : `Berita: ${outcome.newsCount} hasil`
                          : '',
                        outcome.journalStatus !== 'skipped'
                          ? outcome.journalError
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
                        ? 'Tersedia batch berikutnya'
                        : `Sumber habis (${outcome.exhaustedSources.join(', ') || 'semua sumber'})`}
                    </span>
                  </p>

                  {outcome.shortfallNote && (
                    <p className="text-[13px] text-[#92400E] font-medium">
                      {outcome.shortfallNote}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-4" aria-live="polite">
                  {outcome.items.map((item) => (
                    <article
                      key={`${item.category}-${item.id}-${item.url}`}
                      className="p-4.5 sm:p-6 bg-white border border-[#E4E0D8] hover:border-[#CBC5B9] rounded-[10px] shadow-2xs transition-colors"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1.5 mb-2.5">
                        <div className="flex flex-wrap items-center gap-1.5 text-[13px] text-[#71717A]">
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

                {/* Next Batch Controls */}
                <div className="mt-6 pt-5 border-t border-[#E4E0D8] flex flex-wrap items-center justify-between gap-4">
                  <div className="text-[13.5px] text-[#52525B] tabular-nums">
                    {isLoadingMore ? (
                      <span className="inline-flex items-center gap-2.5 font-medium text-[#18181B]">
                        <span
                          className="w-4 h-4 border-2 border-[#E4E0D8] border-t-[#1E3A8A] rounded-full animate-spin inline-block"
                          aria-hidden="true"
                        />
                        Mengambil Batch #{outcome.batchNumber + 1} (Target {batchSize} DATA)...
                      </span>
                    ) : outcome.hasMore ? (
                      <span>
                        Menampilkan {outcome.totalFound} hasil tersimpan (Batch #{outcome.batchNumber}). Hasil batch sebelumnya tetap dipertahankan.
                      </span>
                    ) : (
                      <span className="font-medium text-[#52525B]">
                        Semua data yang tersedia dari sumber ({outcome.exhaustedSources.join(', ') || 'sumber aktif'}) telah habis.
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {isLoadingMore ? (
                      <button
                        type="button"
                        onClick={handleCancel}
                        className="min-h-[44px] px-4.5 py-2 border border-[#CBC5B9] rounded-[10px] bg-white hover:bg-[#F1EFE9] text-[13.5px] font-semibold text-[#18181B] cursor-pointer"
                      >
                        Batalkan
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleFetchNextBatch}
                        disabled={!outcome.hasMore}
                        className={`min-h-[48px] px-6 py-3 rounded-[10px] text-[13.5px] font-semibold tracking-[0.02em] whitespace-nowrap transition-colors ${
                          outcome.hasMore
                            ? 'bg-[#1E3A8A] hover:bg-[#172554] text-white cursor-pointer'
                            : 'bg-[#F1EFE9] text-[#71717A] border border-[#E4E0D8] cursor-not-allowed'
                        }`}
                      >
                        {outcome.hasMore
                          ? `AMBIL BATCH BERIKUTNYA (${batchSize} DATA)`
                          : 'SUMBER HABIS'}
                      </button>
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
