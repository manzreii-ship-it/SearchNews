# Realtime Search Scraper

**Realtime Search Scraper** adalah aplikasi web statis (100% HTML, CSS, dan JavaScript murni) untuk menelusuri berita terkini serta jurnal dan artikel ilmiah secara langsung dari browser, dirancang khusus agar dapat di-hosting gratis menggunakan **GitHub Repository + GitHub Pages + GitHub Actions** tanpa backend, tanpa server eksternal, dan tanpa database.

---

## Fitur Utama

1. **Pencarian On-Demand & Pengambilan Per Batch (`25 / 50 / 75 / 100 DATA`)**
   - Pencarian hanya dijalankan saat pengguna menekan tombol **SEARCH** (tidak ada crawler latar belakang, scheduler, atau database).
   - Mendukung pilihan ukuran batch **25 DATA**, **50 DATA**, **75 DATA**, dan **100 DATA**, serta tombol **AMBIL BATCH BERIKUTNYA** untuk melanjutkan ke Batch 2, Batch 3, dan seterusnya tanpa mengulang item yang sudah tampil.
   - Menggunakan paginasi nyata (`page` & `per-page` di OpenAlex API, serta antrean gelombang feed & edisi non-berulang `newsFeedCursor` di Google News RSS) dan menyimpan state batch terpisah per kategori (**SEMUA**, **BERITA**, **JURNAL / ARTIKEL ILMIAH**).
   - Menggunakan `AbortController` dengan batas waktu (*timeout*), pembatasan permintaan paralel (*concurrency limit*), dan tombol **Batalkan**.

2. **Smart Context Expansion (Hybrid Lokal Indonesia & Inggris)**
   - Memperluas kata kunci secara otomatis sebelum pencarian menggunakan pendekatan hybrid lokal di JavaScript:
     - Kamus sinonim & konteks bilingual (Indonesia & Inggris).
     - Analisis token dan normalisasi imbuhan sederhana.
     - Pemetaan padanan istilah lintas bahasa dan variasi kognat.
     - *Fallback* ke kata kunci asli + variasi kontekstual jika topik belum ada di kamus.
   - Contoh: pencarian `conflict` otomatis diperluas ke `konflik`, `perang`, `konflik bersenjata`, `konflik militer`, `sengketa wilayah`, `geopolitik`, `war`, `armed conflict`, `military conflict`, `territorial dispute`, `geopolitical conflict`, `international conflict`, dan istilah terkait lainnya.

3. **Filter Kategori & Isolasi State Batch**
   - **SEMUA**: Menggabungkan hasil Google News RSS dan OpenAlex API.
   - **BERITA**: Mengambil berita dari Google News RSS (prioritas berita Indonesia & berita internasional relevan).
   - **JURNAL / ARTIKEL ILMIAH**: Mengambil publikasi akademik dari OpenAlex API.
   - Masing-masing kategori memiliki state batch independen dan penyaringan ketat agar artikel jurnal tidak masuk ke tab Berita maupun sebaliknya.

4. **Sistem Anti-Duplikat Lintas Batch**
   - Menghapus hasil ganda baik dalam 1 batch maupun antar Batch 1, 2, 3... berdasarkan DOI ternormalisasi, GUID, URL kanonik (membersihkan parameter pelacakan `utm_*`, `fbclid`, `gclid`), dan kemiripan judul (`Jaccard >= 0.90`).
   - Duplikat yang dilewati dilaporkan secara transparan pada status batch dan tidak dihitung sebagai hasil baru.

5. **Skor Relevansi (0–100)**
   - Menghitung skor relevansi berdasarkan kecocokan kata kunci utama, sinonim, konteks, judul, deskripsi/abstrak, kesegaran berita, atau sitasi akademik, lalu mengurutkan hasil dari skor tertinggi.

6. **Keamanan & Desain Responsif**
   - Pencegahan XSS melalui sanitasi URL (`http://` / `https://`) dan rendering teks aman menggunakan DOM API (`textContent`).
   - Tanpa API key rahasia di kode frontend.
   - Desain responsif untuk Android, iPhone, Tablet, dan Desktop.

---

## Sumber Data

1. **Google News RSS**
   - Mengambil berita terkini berbahasa Indonesia (`hl=id&gl=ID&ceid=ID:id`), internasional (`hl=en-US&gl=US&ceid=US:en`, `en-SG`, `en-GB`), serta operator rentang waktu (`when:7d`, `when:30d`, `when:1y`).
2. **OpenAlex API**
   - Mengambil jurnal ilmiah, artikel penelitian, penulis, tahun terbit, nama jurnal, abstrak, DOI, dan tautan publikasi asli melalui endpoint publik `https://api.openalex.org/works` dengan paginasi `page` dan `per-page`.

---

## Struktur Folder

```text
Realtime-Search-Scraper/
├── index.html
├── style.css
├── app.js
├── README.md
├── .nojekyll
└── .github/
    └── workflows/
        └── deploy.yml
```

---

## Batasan Teknis GitHub Pages, CORS, dan Alternatif Proxy Gratis

1. **GitHub Pages Bersifat Statis**
   - GitHub Pages hanya menyajikan file HTML, CSS, dan JavaScript statis. Semua permintaan API dilakukan langsung dari browser pengguna.
2. **OpenAlex API (Request Queue + Rate Limiter + Retry-After + Fallback 0-Kredit)**
   - OpenAlex mengirim header `Access-Control-Allow-Origin: *`, sehingga dapat diakses langsung dari GitHub Pages tanpa proxy.
   - Setiap permintaan melewati **antrean serial (maksimal 1 request aktif)** dengan jeda minimal antar-request, **exponential backoff** terbatas (maks. 2x retry), penghormatan header **`Retry-After`**, deduplikasi permintaan in-flight identik, cache berbasis query, serta fallback 0-kredit (`/autocomplete/works` + lookup `/works/<ID>`) bila kuota harian IP anonim terkena HTTP 429.
3. **Google News RSS, CORS, dan Isolasi Kegagalan (*Fault Isolation*)**
   - Server `news.google.com/rss` tidak mengirimkan header CORS untuk `fetch` langsung dari browser.
   - Proxy CORS publik (`rss2json`, `allorigins`, `codetabs`, `feed2json`) sering mengalami pembatasan laju (HTTP 429/503), kekurangan header CORS pada sebagian endpoint, atau *timeout*.
   - Aplikasi menerapkan cache URL RSS, deduplikasi permintaan paralel, retry terbatas + *exponential backoff*, validasi ketat payload XML/JSON (tidak pernah menganggap HTTP 200 halaman HTML sebagai RSS valid), dan isolasi kegagalan agar OpenAlex tetap tampil ketika Google News gagal.
   - **Alternatif Proxy Gratis Khusus & Batasannya**:
     - **Cloudflare Workers (Free Tier)**: Gratis hingga **100.000 request/hari** dengan kuota CPU 10 ms/request dan bandwidth wajar; sangat cocok untuk static site GitHub Pages guna meneruskan `https://news.google.com/rss/*` beserta header `Access-Control-Allow-Origin: *`. Cukup atur `window.RSS_CUSTOM_PROXY_URL = "https://worker-anda.workers.dev/?url={url}";` sebelum skrip aplikasi dimuat.
     - Batasan: proxy publik gratis tanpa akun pribadi (seperti `rss2json` anonim) umumnya dibatasi sekitar 10 item/feed & kuota harian per IP, sehingga jumlah artikel berita unik per batch menyesuaikan respons feed nyata yang tersedia.
   - **Tanpa Data Palsu**: Aplikasi tidak akan pernah mengarang hasil ketika sumber gagal atau menghasilkan jumlah di bawah target batch; selisih hasil dijelaskan jujur di status batch.

---

## Cara Membuat Repository GitHub & Mengunggah File

1. Buka [https://github.com](https://github.com) dan login ke akun GitHub Anda.
2. Klik ikon **+** di kanan atas lalu pilih **New repository**.
3. Isi nama repository, misalnya `Realtime-Search-Scraper`.
4. Pilih visibility **Public** (agar GitHub Pages gratis aktif langsung).
5. Klik **Create repository**.
6. Unggah seluruh isi folder `Realtime-Search-Scraper/` ke repository tersebut (pastikan struktur di root repository berisi `index.html`, `style.css`, `app.js`, `README.md`, `.nojekyll`, dan folder `.github/workflows/deploy.yml`) pada branch `main`.

---

## Cara Mengaktifkan GitHub Pages & Menjalankan GitHub Actions

1. Buka repository Anda di GitHub.
2. Masuk ke tab **Settings** -> menu sebelah kiri **Pages**.
3. Pada bagian **Build and deployment** -> **Source**, pilih **GitHub Actions**.
4. Setiap kali Anda melakukan `push` atau mengunggah file ke branch `main`, workflow `.github/workflows/deploy.yml` akan berjalan otomatis.
5. Anda juga bisa menjalankannya secara manual melalui tab **Actions** -> pilih **Deploy Static Site to GitHub Pages** -> klik **Run workflow**.

---

## Cara Mendapatkan URL Website

Setelah workflow GitHub Actions berstatus hijau (*Success*):
1. Buka tab **Actions** dan klik run workflow terbaru — URL website muncul di bawah step **Deploy to GitHub Pages**.
2. Atau buka **Settings** -> **Pages** — URL live website akan tampil di bagian atas halaman dengan format:
   `https://<username-github-anda>.github.io/Realtime-Search-Scraper/`
