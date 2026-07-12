# Master Document: Proyek Web "AI Text Humanizer & Bypass Checker"

**Tujuan Dokumen:** 
Halo, AI Agent! Dokumen ini adalah panduan referensi utama (*Master Blueprint*) untuk proyek kita selanjutnya. Pengguna (User) ingin Anda membangun sebuah web aplikasi bertema **AI Text Humanizer / AI Checker Bypass**. Dokumen ini dirancang untuk memberi tahu Anda standar kualitas tingkat tinggi (*Enterprise Grade*) yang diharapkan, berdasarkan pelajaran dari proyek sebelumnya. 

**Ini BUKAN dokumen pembatas.** Anda memiliki kebebasan penuh untuk merancang arsitektur, memilih warna, berkreasi dengan UI/UX, dan menulis kode. Dokumen ini hanya memastikan bahwa pondasi dasar (SEO, Keamanan, Lokalisasi) tidak terlupakan sejak Hari Ke-1.

---

## 1. Konsep Utama Aplikasi (The Core App)
Web ini adalah alat (tools) di mana pengguna dapat mem- *paste* teks hasil *generate* AI (seperti ChatGPT), lalu web ini akan menganalisis teks tersebut (sebagai *AI Checker*) dan menyediakan tombol "Humanize" untuk merombak teks tersebut agar terdengar lebih manusiawi dan lolos dari pelacak AI (*Bypass AI Detector*).

Anda bebas menentukan apakah "Humanize" ini menggunakan integrasi API OpenAI/Gemini di *backend*, atau simulasi *client-side* tingkat lanjut. Yang terpenting, fungsinya berjalan lancar dan interaktif.

---

## 2. Standar Kualitas Wajib (The "Super" Standards)

Dari pengalaman masa lalu, sering kali sebuah web dibangun dengan cepat namun melupakan aspek krusial. Mohon pastikan elemen-elemen "Super" di bawah ini tertanam di dalam arsitektur Anda secara proaktif:

### A. SUPER RESPONSIVE (UI/UX Tanpa Cela di Semua Layar)
*   **Desain Premium:** Gunakan estetika desain web modern (misalnya *Glassmorphism*, gradasi lembut, mode gelap/terang, animasi mikro saat tombol ditekan). Jangan buat desain MVP yang kaku.
*   **Mobile-First Murni:** Elemen krusial (seperti *Navbar* dan *Grid Layar*) **tidak boleh hilang** atau terpotong di layar HP. 
*   **Hindari Kesalahan CSS:** Jangan menyembunyikan *navbar* di layar kecil dengan `display: none;` tanpa memberikan menu *hamburger* atau navigasi alternatif. Pastikan tombol aksi (seperti "Humanize Text") berukuran besar dan memenuhi lebar layar (`width: 100%`) di tampilan ponsel agar nyaman ditekan oleh ibu jari.
*   **Grid Penumpuk (Stacking):** Jika Anda menggunakan layout 2 kolom (Kiri untuk Input, Kanan untuk Output), pastikan keduanya bertumpuk menjadi 1 kolom atas-bawah secara elegan pada layar tablet atau ponsel.

### B. SUPER GEO & LOKALISASI (Multilingual Sejak Awal)
*   **Arsitektur Bahasa:** Bangun sistem terjemahan yang solid (misalnya menggunakan React Context API). Jangan *hardcode* teks di dalam komponen UI.
*   **Deteksi Bahasa Cerdas:** Cobalah mendeteksi bahasa dari *browser* (`navigator.language`) atau gunakan deteksi API secara *graceful* (jika API gagal, jangan sampai *app* menjadi *crash* atau *blank*; langsung gunakan bahasa *fallback* seperti Inggris).
*   **Rute URL (Routing):** Sebisa mungkin, struktur URL harus mendukung bahasa. Contoh: `/en/ai-humanizer` atau `/id/ai-humanizer`. Ini sangat krusial untuk SEO multinasional.

### C. SUPER SEO & AI-FRIENDLY
*   **Meta Tags Dinamis:** Judul halaman (`<title>`) dan deskripsi (`<meta description>`) harus berubah secara dinamis tergantung bahasa atau *tools* yang sedang dibuka.
*   **Prerender/SSR Ready:** Jika menggunakan React/Vite biasa, pikirkan bagaimana *crawler* Google bisa membaca teksnya. Jika memungkinkan, siapkan *script prerendering* atau pastikan meta tag terinjeksi dengan benar di `index.html`.
*   **Semantic HTML:** Gunakan struktur tag yang benar: Hanya ada satu `<h1>` per halaman. Gunakan `<main>`, `<section>`, dan `<article>`. Ini membuat *web* Anda ramah terhadap *Screen Reader* dan mesin pencari AI masa depan.
*   **Sitemap & Robots.txt:** Pastikan dua file ini di-*generate* untuk membantu Google mengindeks *website*.

### D. SUPER SECURITY (Keamanan Lapis Baja)
*   **Proteksi XSS:** Karena pengguna akan mem-*paste* teks dari sumber luar, pastikan teks tersebut disanitasi (*sanitized*) dengan benar (misal menggunakan DOMPurify jika merender HTML, atau biarkan sebagai *plain text* aman). Jangan pernah menaruh input pengguna langsung ke dalam `dangerouslySetInnerHTML` tanpa sanitasi.
*   **Headers Keamanan:** Pastikan konfigurasi *deploy* (misal `vercel.json` atau `_redirects`) memiliki *Content Security Policy* (CSP) yang ketat.
*   **Error Handling:** Jika ada pemanggilan API yang gagal (misal API untuk memanusiakan teks sedang *down*), tangkap *error* tersebut dan tampilkan pesan *UI* yang elegan kepada pengguna, BUKAN merusak (*crash*) seluruh halaman menjadi putih kosong.

---

## 3. Pesan untuk AI Agent (Cara Bekerja Anda)

1.  **Berpikir Sebelum Bertindak:** Pahami seluruh *flow* aplikasi sebelum menulis kode. Buatlah struktur *folder* yang rapi (`components/`, `utils/`, `context/`, `services/`).
2.  **Riset Terlebih Dahulu:** Jika Anda diminta untuk membuat fitur deteksi AI, risetlah pustaka (*library*) atau API apa yang paling relevan saat ini sebelum mengimplementasikannya.
3.  **Proaktif:** Anda tidak perlu disuruh untuk menambahkan *Loading Spinner* atau *Toast Notification* saat teks berhasil di-*copy*. Tambahkan saja fitur-fitur UX kecil yang membuat aplikasi terasa mewah dan premium.
4.  **Tangguh (Robust):** Pastikan kodenya anti-badai. Tangani status *loading*, *error*, *empty state* (saat belum ada teks), dan *success state*.

Ini adalah kesempatan Anda untuk bersinar dan membangun aplikasi *Web AI Tools* terhebat. Gunakan dokumen ini sebagai peta jalan menuju kesempurnaan. Silakan mulai berkreasi!
