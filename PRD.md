# Product Requirements Document (PRD): Personal Professional Portfolio Website

**Nama Produk:** Ahmad Farhan — Professional Portfolio Website

**Pemilik:** Ahmad Farhan

**Target Build Environment:** Google Antigravity (Agentic IDE)

**Framework Utama:** Next.js (App Router) + TypeScript + Tailwind CSS

**Status:** Ready for Development (Revisi: Tanpa Pencapaian PIC & Sekretariat)

---

## 1. Ringkasan Eksekutif & Tujuan Produk

Website ini berfungsi sebagai pusat identitas profesional Ahmad Farhan yang menggabungkan keahlian lintas disiplin: **Web Development & Maintenance, Graphic Design, Video Editing & Live Production, serta AI-Assisted Workflows**. Website dirancang dengan estetika modern, presisi tipografi tinggi, dan mikro-interaksi halus agar langsung membangun kredibilitas di hadapan klien freelance, agensi, maupun kolaborator proyek.

**Tujuan Utama:**

1. Menampilkan portofolio terkurasi secara visual (Web, Desain, Video/Live Production, AI Workflows) dalam satu pengalaman navigasi yang mulus.
2. Mempertegas positioning profesional: **Design | Web Maintainer | Editor | AI Enthusiast**.
3. Mendorong konversi langsung (inquiry proyek, kolaborasi, atau konsultasi) melalui jalur kontak yang cepat dan jelas.
4. Menyediakan fondasi kode modular di Next.js yang mudah dikembangkan dan dikelola melalui Google Antigravity.

---

## 2. Profil Profesional & Positioning (Scope Konten)

Seluruh konten dibatasi strictly pada **keahlian, karya, dan rekam jejak profesional di bidang web, desain, multimedia, dan AI** (tanpa riwayat perkuliahan maupun peran kepanitiaan/sekretariat).

| Elemen | Detail Konten |
| --- | --- |
| **Nama & Brand** | Ahmad Farhan |
| **Headline / Tagline** | Design | Web Maintainer | Editor | AI Enthusiast |
| **Lokasi** | Palembang, Indonesia (Tersedia untuk proyek remote & kolaborasi) |
| **Pilar Layanan** | 1. Web Development & Maintenance<br>

<br>2. Graphic & Live-Streaming Design<br>

<br>3. Video Shooting, Editing & Live Broadcast<br>

<br>4. AI Prompting & Digital Workflow Automation |
| **Fokus Rekam Jejak** | • Pengembangan & pemeliharaan website institusi, portal registrasi event, dan Moodle LMS<br>

<br>• Desain grafis event & paket visual *live streaming* (IG, YouTube, TikTok)<br>

<br>• Produksi video (*shooting*, *editing*, CapCut Pro template) & operasional *live event*<br>

<br>• Implementasi *AI prompting* dan automasi *workflow* digital |

---

## 3. Arsitektur Teknis & Referensi Library

### Tech Stack Utama

* **Framework:** Next.js 15+ (App Router, Server Components, Image Optimization).
* **Bahasa:** TypeScript (strict mode).
* **Styling:** Tailwind CSS v4 + `clsx` + `tailwind-merge`.
* **Animasi:** Motion (`motion/react` / Framer Motion).
* **Ikon:** `lucide-react`.
* **Deployment:** Vercel.

### Integrasi Referensi UI & Motion

1. **Aceternity UI (`[https://ui.aceternity.com/](https://ui.aceternity.com/)`)**
* Diinstal via `shadcn` CLI atau langsung melalui MCP/agent di Antigravity.
* Komponen yang diprioritaskan:
* **Background Beams / Aurora Background:** Latar belakang Hero Section yang bersih namun berkarakter.
* **Bento Grid:** Menampilkan pilar layanan dan keahlian lintas disiplin secara asimetris.
* **3D Card Effect / Card Hover Effect:** Kartu showcase portofolio proyek.
* **Tracing Beam / Tabs:** Menampilkan alur keahlian dan rekam jejak proyek secara terstruktur.
* **Floating Dock:** Navigasi melayang minimalis untuk akses cepat antar-section atau tautan sosial.
* **Compare Slider / Preview Slider:** Opsional untuk showcase *before-after* desain atau video editing.




2. **Layout Referensi (`jiro.build/components/fintech/fintech-landing-page-salar`)**
* Digunakan sebagai acuan ritme *landing page*, struktur *spacing*, hierarki tipografi, dan gaya kartu bergaya modern/fintech yang bersih dan kredibel.
* *[Slot Penyesuaian]:* Tempelkan cuplikan kode atau struktur section dari halaman Salar ke Antigravity saat fase *scaffolding* UI agar proporsi grid dan palet warnanya identik.


3. **Page & View Transitions (`transitions.dev`)**
* Digunakan untuk transisi antar-halaman (misalnya dari halaman utama ke detail studi kasus proyek) agar terasa seperti aplikasi native tanpa *hard reload*.
* *[Slot Penyesuaian]:* Integrasikan utilitas transisi dari `transitions.dev` (atau Next.js View Transitions API sebagai *fallback*) pada wrapper `layout.tsx` dan komponen `<Link>`.



---

## 4. Arsitektur Informasi & Spesifikasi Section

Struktur website menggunakan pendekatan **Single-Page Primary Experience** dengan halaman detail dinamis (`/projects/[slug]`) untuk studi kasus mendalam.

### Section 1: Navigation Bar

* **Tipe:** Minimalist sticky header (glassmorphism halus saat di-scroll) + opsi **Floating Dock** (Aceternity UI) di bagian bawah pada tampilan desktop.
* **Item Menu:** Home, Services, Work, Experience, Contact.
* **CTA Primer:** Tombol *"Let's Collaborate"* atau *"Hire Me"* yang mengarah ke section Contact.

### Section 2: Hero Section

* **Tujuan:** Menjelaskan siapa Farhan dan nilai profesionalnya dalam 3 detik pertama.
* **Elemen:**
* Status badge aktif: `Available for Projects & Collaborations`.
* Headline utama (tipografi besar, tegas): *"Building Web Experiences, Visual Systems & Digital Stories."*
* Sub-headline: *"Ahmad Farhan — Design | Web Maintainer | Editor | AI Enthusiast."*
* Dua tombol aksi: **View Selected Work** (primer) & **Contact Me** (sekunder).
* Visual latar: **Background Beams** atau **Hero Highlight** dari Aceternity UI dengan sentuhan *clean fintech aesthetic*.



### Section 3: Core Expertise (Bento Grid)

Menggunakan komponen **Bento Grid** (Aceternity UI) untuk merangkum 4 kapabilitas utama tanpa terasa seperti teks panjang:

1. **Web Development & Maintenance:** Pengembangan website institusi, portal registrasi event, Moodle LMS, serta *software & hardware maintenance* (Next.js, Laravel, CodeIgniter, MySQL, Google Apps Script).
2. **Visual & Live-Stream Design:** Desain grafis event, *brand identity*, serta paket visual *live streaming* untuk Instagram, YouTube, dan TikTok (Photoshop, Canva).
3. **Video Production & Live Broadcast:** *Shooting*, *video editing*, pembuatan template CapCut Pro, serta operasional siaran langsung multi-kamera dengan OBS Studio.
4. **AI Prompting & Digital Workflows:** Pemanfaatan AI untuk efisiensi produksi konten, automasi *workflow*, dan pengembangan produk digital.

### Section 4: Selected Work / Portfolio Showcase

* **Filter Kategori Interaktif:** `All` | `Web Dev` | `Design` | `Video & Live` | `AI & Digital`.
* **Komponen:** Grid kartu menggunakan **3D Card Effect** atau **Wobble Card** (Aceternity UI).
* **Isi Setiap Kartu:** Thumbnail rasio 16:9, judul proyek, kategori badge, ringkasan 1 baris, dan *tech/tools tag*.
* **Halaman Detail (`/projects/[slug]`):** Menampilkan peran, tantangan, solusi, hasil/dampak, galeri visual/embed video, dan tombol kunjungi situs (contoh awal: portal `alazharcairoplg.sch.id`, `alazharcairoungaran.sch.id`, sistem asesmen/LMS, desain *overlay* live streaming, dan proyek produksi video).

### Section 5: Professional Experience & Highlights

Menggunakan komponen **Tracing Beam** (Aceternity UI) yang berfokus murni pada kontribusi teknis dan kreatif:

* **Web Development & System Maintenance:** Membangun, mengembangkan, dan menjaga performa website institusi, portal pendaftaran event, dan platform asesmen Moodle LMS, serta menangani pemeliharaan *software* dan *hardware* secara berkala.
* **Event & Live-Streaming Visual Design:** Merancang sistem visual untuk berbagai acara, kebutuhan publikasi media sosial, serta paket *overlay* dan aset grafis *live streaming* di Instagram, YouTube, dan TikTok.
* **Video Shooting, Editing & Live Production:** Memproduksi konten video dari tahap *shooting* hingga *editing* akhir, merancang template CapCut Pro, serta mengoperasikan siaran langsung acara (*live broadcast*) dengan OBS Studio.
* **AI-Assisted Workflows & Digital Automation:** Mengintegrasikan *AI prompting* dan *scripting* (Google Apps Script) untuk mempercepat alur kerja kreatif, operasional, dan pengembangan produk digital.

### Section 6: Tools & Tech Stack Marquee

* **Komponen:** **Infinite Moving Cards** atau **Logo Cloud** (Aceternity UI) berkecepatan rendah dan halus.
* **Kelompok:**
* *Dev:* Next.js, React, Laravel, CodeIgniter, TypeScript, Tailwind CSS, MySQL, Google Apps Script, Vercel.
* *Creative & Broadcast:* Adobe Photoshop, CapCut Pro, Canva, OBS Studio, Remotion.
* *AI & Productivity:* AI Prompting Workflows, Antigravity.



### Section 7: Contact & Conversion CTA

* **Tujuan:** Memudahkan calon klien menghubungi tanpa hambatan.
* **Elemen:**
* Headline ajakan kerja sama yang singkat dan hangat.
* Form kontak ringkas (Nama, Email, Jenis Kebutuhan: Web / Design / Video & Live / Lainnya, Pesan) terhubung ke Resend / Formspree / API Route Next.js.
* Tautan langsung: Email, WhatsApp (opsional), LinkedIn, GitHub, YouTube, dan Threads.


* **Footer:** Minimalis, hak cipta `© 2026 Ahmad Farhan`, dan tombol *back to top*.

---

## 5. Sistem Desain Visual (Design System)

* **Tema Warna:** *Dark Mode Primary* (nuansa modern tech/fintech: latar `#09090B` / `zinc-950`, permukaan kartu `#18181B` / `zinc-900` dengan border tipis `white/10`, teks utama `#FAFAFA`, teks sekunder `#A1A1AA`, dan satu warna aksen tajam seperti *Electric Indigo* atau *Emerald* untuk CTA). Opsi *Light Mode toggle* bersifat sekunder.
* **Tipografi:**
* *Heading:* `Plus Jakarta Sans` atau `Geist Sans` (bobot 600–700, *tight tracking*).
* *Body:* `Inter` atau `Geist Sans` (bobot 400–500, *relaxed line-height*).
* *Label / Badge / Tag:* `Geist Mono` atau `JetBrains Mono` (ukuran kecil, *uppercase tracking*).


* **Prinsip Animasi:**
* Durasi mikro-interaksi 150ms–300ms dengan *easing* halus (`cubic-bezier(0.22, 1, 0.36, 1)`).
* Wajib mendukung `prefers-reduced-motion` untuk aksesibilitas.



---

## 6. Persyaratan Non-Fungsional

* **Performa:** Skor Lighthouse ≥ 90 untuk Performance, Accessibility, Best Practices, dan SEO. Semua gambar wajib menggunakan `next/image` (format WebP/AVIF).
* **Responsivitas:** *Mobile-first*, tata letak Bento Grid dan Tracing Beam otomatis beradaptasi rapi di layar ponsel (360px+), tablet, hingga desktop lebar (1440px+).
* **SEO & Metadata:** Metadata dinamis per halaman (`generateMetadata`), Open Graph image otomatis untuk pratinjau tautan di WhatsApp/LinkedIn/Threads, serta `sitemap.xml` dan `robots.txt`.
* **Kemudahan Update Konten:** Seluruh data proyek, pengalaman, dan *tools* disimpan terpusat di folder `src/data/` (format TypeScript/JSON atau MDX) sehingga bisa diperbarui tanpa menyentuh kode komponen UI.

---

## 7. Panduan Eksekusi Bertahap untuk Google Antigravity

1. **Fase 1 — Project Scaffolding:** Inisialisasi Next.js (App Router, TypeScript, Tailwind CSS), konfigurasi font (`next/font/google`), struktur folder (`src/components/ui`, `src/components/sections`, `src/data`, `src/app/projects/[slug]`), serta instalasi `motion` dan `lucide-react`.
2. **Fase 2 — Data Layer:** Buat file `src/data/profile.ts`, `src/data/projects.ts`, dan `src/data/experience.ts` berisi seluruh konten profesional di atas.
3. **Fase 3 — UI Components & Transitions:** Pasang komponen Aceternity UI yang dipilih, terapkan pola layout dari referensi Salar, dan pasang *page transition wrapper*.
4. **Fase 4 — Section Assembly:** Rakit halaman utama (`src/app/page.tsx`) dan halaman detail proyek (`src/app/projects/[slug]/page.tsx`).
5. **Fase 5 — Polish & Deploy:** Audit responsivitas mobile, optimasi aset media, pengujian form kontak, lalu deploy ke Vercel.