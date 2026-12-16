# Realtime Search Scraper

**Realtime Search Scraper** adalah aplikasi web statis (100% HTML, CSS, dan JavaScript murni) untuk menelusuri berita terkini serta jurnal dan artikel ilmiah secara langsung dari browser, dirancang khusus agar dapat di-hosting gratis menggunakan **GitHub Repository + GitHub Pages + GitHub Actions** tanpa backend, tanpa server eksternal, dan tanpa database.

---

## Fitur Utama

1. **Pencarian On-Demand Real-Time**
   - Pencarian hanya dijalankan saat pengguna menekan tombol **SEARCH** (tidak ada crawler latar belakang, scheduler, atau database).
   - Menggunakan `AbortController` dengan batas waktu (*timeout*), pembatasan permintaan paralel (*concurrency limit*), dan tombol **Batalkan**.
   - Cache sementara di memori browser selama sesi berlangsung agar perpindahan filter berjalan cepat.

2. **Smart Context Expansion (Hybrid Lokal Indonesia & Inggris)**
   - Memperluas kata kunci secara otomatis sebelum pencarian menggunakan pendekatan hybrid lokal di JavaScript:
     - Kamus sinonim & konteks bilingual (Indonesia & Inggris).
     - Analisis token dan normalisasi imbuhan sederhana.
     - Pemetaan padanan istilah lintas bahasa dan variasi kognat.
     - *Fallback* ke kata kunci asli + variasi kontekstual jika topik belum ada di kamus.
   - Contoh: pencarian `conflict` otomatis diperluas ke `konflik`, `perang`, `konflik bersenjata`, `invasi`, `geopolitik`, `sengketa wilayah`, `war`, `armed conflict`, `geopolitical conflict`, dan istilah terkait lainnya.

3. **Filter Kategori**
   - **SEMUA**: Menggabungkan hasil Google News RSS dan OpenAlex API.
   - **BERITA**: Mengambil berita dari Google News RSS (prioritas berita Indonesia & berita internasional relevan).
   - **JURNAL / ARTIKEL ILMIAH**: Mengambil publikasi akademik dari OpenAlex API.

4. **Sistem Anti-Duplikat**
   - Menghapus hasil ganda berdasarkan URL kanonik (membersihkan parameter pelacakan `utm_*`, `fbclid`, `gclid`), DOI ternormalisasi, dan judul yang telah dinormalisasi.
   - Artikel berbeda dengan beberapa kata yang sama tetap dipertahankan.

5. **Skor Relevansi (0–100)**
   - Menghitung skor relevansi berdasarkan kecocokan kata kunci utama, sinonim, konteks, judul, deskripsi/abstrak, kesegaran berita, atau sitasi akademik, lalu mengurutkan hasil dari skor tertinggi.

6. **Keamanan & Desain Responsif**
   - Pencegahan XSS melalui sanitasi URL (`http://` / `https://`) dan rendering teks aman menggunakan DOM API (`textContent`).
   - Tanpa API key rahasia di kode frontend.
   - Desain responsif untuk Android, iPhone, Tablet, dan Desktop.

---

## Sumber Data

1. **Google News RSS**
   - Mengambil berita terkini berbahasa Indonesia (`hl=id&gl=ID&ceid=ID:id`) dan berita internasional relevan (`hl=en-US&gl=US&ceid=US:en`).
2. **OpenAlex API**
   - Mengambil jurnal ilmiah, artikel penelitian, penulis, tahun terbit, nama jurnal, abstrak, DOI, dan tautan publikasi asli melalui endpoint publik `https://api.openalex.org/works`.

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

## Batasan Teknis GitHub Pages, CORS, dan Keandalan Sumber

1. **GitHub Pages Bersifat Statis**
   - GitHub Pages hanya menyajikan file HTML, CSS, dan JavaScript statis. Semua permintaan API dilakukan langsung dari browser pengguna.
2. **OpenAlex API (Request Queue + Rate Limiter + Retry-After + Fallback 0-Kredit)**
   - OpenAlex mengirim header `Access-Control-Allow-Origin: *`, sehingga dapat diakses langsung dari GitHub Pages tanpa proxy.
   - Setiap permintaan melewati **antrean serial (maksimal 1 request aktif)** dengan jeda minimal antar-request, **exponential backoff** terbatas (maks. 2x retry), penghormatan header **`Retry-After`**, deduplikasi permintaan in-flight identik, cache berbasis query, serta fallback 0-kredit (`/autocomplete/works` + lookup `/works/<ID>`) bila kuota harian IP anonim terkena HTTP 429.
3. **Google News RSS, CORS, dan Isolasi Kegagalan (*Fault Isolation*)**
   - Server `news.google.com/rss` tidak mengirimkan header CORS untuk `fetch` langsung dari browser.
   - Proxy CORS publik (`rss2json`, `allorigins`, `codetabs`) sering mengalami pembatasan laju (HTTP 503 dari Google News search RSS) atau *timeout*.
   - Setiap adapter memvalidasi payload secara ketat (tidak menganggap HTTP 200 otomatis valid bila berisi halaman HTML/error) dan mengisolasi kegagalan agar hasil **OpenAlex** tetap tampil meskipun Google News sedang bermasalah (begitu pula sebaliknya).
   - **Rekomendasi Proxy Gratis Khusus (Opsional, 100% Free Tier)**: Jika ingin keandalan tinggi untuk Google News RSS di GitHub Pages, Anda dapat men-deploy **Cloudflare Workers** gratis (100.000 request/hari) sebagai CORS proxy pribadi (~15 baris kode JS) lalu mengatur `window.RSS_CUSTOM_PROXY_URL = "https://worker-anda.workers.dev/?url={url}";` sebelum `app.js` dimuat.
   - **Tanpa Data Palsu**: Aplikasi tidak akan pernah mengarang hasil ketika sumber gagal atau memperlakukan error sebagai hasil kosong.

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
