# Backlog Prototype — Advanced Task Management PLN

> Turunan dari `PRD.md`. Dokumen ini mengatur pembuatan prototype responsif berbasis Laravel Blade + Tailwind CSS dengan data statis. Tidak memakai database, API, autentikasi nyata, queue, object storage, GPS nyata, atau sinkronisasi nyata.

## 1. Sasaran

Membuat prototype yang:

- Mencakup seluruh kapabilitas utama dalam `PRD.md`.
- Menunjukkan alur end-to-end untuk stakeholder internal dan eksternal.
- Responsif pada desktop, tablet, dan mobile.
- Dapat dinavigasi seperti aplikasi nyata.
- Menggunakan data contoh statis yang konsisten antarlayar.
- Menampilkan state normal, loading, empty, error, offline, dan unauthorized.
- Cukup realistis untuk validasi bisnis, UX, dan handoff implementasi.

## 2. Batasan Prototype

### Termasuk

- Laravel Blade
- Tailwind CSS v4
- Vite
- Data fixture statis dari PHP/array
- JavaScript native minimal untuk drawer, modal, tab, dropdown, filter demo, dan perubahan state lokal
- Simulasi web desktop dan pengalaman mobile lapangan
- Navigasi antarlayar
- Form dan validasi visual
- Simulasi kamera, GPS, watermark, upload, offline queue, approval, dan notifikasi

### Tidak termasuk

- Database dan migration domain
- Login/SSO nyata
- Backend CRUD nyata
- API dan integrasi PLN
- Penyimpanan file nyata
- Kamera/GPS perangkat nyata
- Service worker dan sinkronisasi offline nyata
- Push notification nyata
- Malware scan, enkripsi, dan hash file nyata
- Email, WhatsApp, Teams, atau SMS
- Dependency graph antartask
- Workflow paralel atau expression engine
- AI/prediksi

## 3. Prinsip Implementasi

- Satu shell web reusable.
- Satu shell mobile reusable.
- Satu sumber fixture statis; hindari data berbeda tanpa alasan.
- Komponen Blade untuk elemen berulang.
- Native HTML/CSS/JS sebelum package tambahan.
- Tidak membuat satu halaman baru hanya untuk state trivial; gunakan query parameter atau kontrol demo-state.
- Seluruh aksi prototype harus jujur: tampil sebagai simulasi, bukan seolah tersimpan permanen.
- Kontrol minimum 44 × 44 px pada mobile.
- Tabel lebar harus scroll di dalam container, bukan membuat halaman overflow.
- Status tidak mengandalkan warna saja.
- Seluruh ikon interaktif memiliki `aria-label` atau label terlihat.

## 4. Status Backlog

- `[ ]` Belum dibuat
- `[~]` Sudah dibuat dan static check lulus; browser verification belum
- `[x]` Browser-verified
- `[!]` Terblokir; alasan wajib dicatat

Item hanya boleh `[x]` setelah diuji melalui aplikasi yang disajikan, bukan dari inspeksi source.

## 5. Viewport Verifikasi

| Target | Ukuran minimum |
|---|---:|
| Mobile kecil | 360 × 800 |
| Mobile umum | 390 × 844 |
| Tablet | 768 × 1024 |
| Desktop | 1440 × 900 |

Semua layar utama wajib diverifikasi pada `390 × 844` dan `1440 × 900`. Shell serta layar kompleks wajib juga diuji pada `360 × 800` dan `768 × 1024`.

---

# Fase A — Fondasi

## A1. Fixture dan arsitektur prototype

- [x] Buat satu fixture statis konsisten untuk organisasi, unit, tim, pengguna, vendor, task, subtask, komentar, update, file, approval, SLA, dan notifikasi.
- [x] Sediakan minimal task preventif, korektif, administratif, proyek, K3, darurat, dan vendor.
- [x] Sediakan task dengan variasi: tanpa bukti, bukti wajib, tanpa approval, approval tunggal, approval bertingkat, overdue, offline-pending, dan selesai.
- [x] Buat helper route/view sederhana; tanpa repository/service abstraction yang belum diperlukan.
- [x] Tambahkan penanda global `Prototype — data tidak disimpan`.

## A2. Design system

- [x] Definisikan warna brand PLN, warna netral, status, spacing, radius, shadow, typography, dan focus ring.
- [x] Buat komponen tombol, input, select, textarea, checkbox, radio, switch, badge, avatar, card, alert, tabs, tooltip, dropdown, modal, drawer, toast, pagination, skeleton, dan empty state.
- [x] Buat pola status: Draft, Ditugaskan, Dikerjakan, Menunggu Approval, Perlu Revisi, Selesai, Ditolak, Ditunda, Terhambat, Terlambat, dan Dibatalkan.
- [x] Buat pola prioritas dinamis: Kritis, Tinggi, Sedang, Rendah.
- [x] Gunakan Google Material Symbols Rounded secara konsisten; hapus ikon emoji/simbol teks.
- [x] Pastikan kontras, focus-visible, reduced motion, dan touch target.

### Verifikasi Fase A

- [x] Route `/` dan `/mobile` browser-verified melalui origin dan Cloudflare Tunnel.
- [x] Asset CSS/JS publik menggunakan HTTPS dan merespons HTTP 200.
- [x] Google Material Symbols ter-load dan ter-render.
- [x] Tidak ada page-level horizontal overflow.
- [x] Build lulus; 8 test dengan 87 assertion lulus.

## A3. Shell web

- [x] Sidebar desktop dengan grup navigasi berbasis fungsi.
- [x] Topbar: pencarian, scope aktif, notifikasi, profil.
- [x] Drawer navigasi mobile.
- [x] Breadcrumb, judul halaman, contextual actions.
- [x] Sidebar/drawer menunjukkan halaman aktif melalui `aria-current="page"`.
- [x] Sidebar tetap dapat di-scroll pada viewport pendek.

## A4. Shell mobile operasional

- [x] Header ringkas dengan koneksi/sync state.
- [x] Bottom navigation: Beranda, Task, Buat/Update, Notifikasi, Profil.
- [x] Safe-area support.
- [x] Sticky action tidak menutup konten.
- [x] Mode online, offline, syncing, dan sync-failed terlihat jelas.

---

# Fase B — Entry dan Beranda

## B1. Login simulasi

**Route:** `/login`

- [ ] Login internal PLN.
- [ ] Login stakeholder eksternal.
- [ ] Selector persona demo: pelaksana, koordinator, approver, manajemen, admin, vendor.
- [ ] State invalid, locked/inactive, loading, dan bantuan akses.
- [ ] Tidak meminta atau menyimpan kredensial nyata.

## B2. Pemilihan scope aktif

**Route:** `/select-scope`

- [ ] Pilih organisasi, unit, tim, atau assignment aktif.
- [ ] Tampilkan role dan masa berlaku scope.
- [ ] Hierarki organisasi mudah dipahami tanpa hardcode level PLN.
- [ ] State satu scope, banyak scope, dan akses kedaluwarsa.

## B3. Dashboard Saya

**Route:** `/dashboard`

- [ ] Task aktif, hari ini, overdue, menunggu tindakan, dan mendekati SLA.
- [ ] Bukti belum lengkap dan update progres jatuh tempo.
- [ ] Subtask pribadi.
- [ ] Notifikasi terbaru.
- [ ] Status antrean offline.
- [ ] Quick action relevan tanpa memenuhi layar.

## B4. Dashboard Tim/Unit

**Route:** `/dashboard/team`

- [ ] Task tanpa PIC.
- [ ] Distribusi status/prioritas.
- [ ] Task kritis dan SLA risk.
- [ ] Beban kerja anggota.
- [ ] Task tanpa update terbaru.
- [ ] Kendala, approval tertunda, distribusi internal/vendor.
- [ ] Filter unit, tim, periode, kategori, dan prioritas.

## B5. Dashboard Manajemen

**Route:** `/dashboard/management`

- [ ] Total aktif/selesai dan ketepatan waktu.
- [ ] Kepatuhan SLA.
- [ ] Tren task masuk versus selesai.
- [ ] Backlog, task kritis, dan unit berisiko.
- [ ] Waktu respons/penyelesaian.
- [ ] Jenis pekerjaan dominan.
- [ ] Peta wilayah sebagai visual statis yang accessible.
- [ ] Drill-down organisasi dinamis.

## B6. Dashboard Approval

**Route:** `/dashboard/approvals`

- [ ] Queue approval berdasarkan prioritas, umur, dan SLA.
- [ ] Bukti yang harus diperiksa.
- [ ] Riwayat revisi.
- [ ] Aksi review yang menuju detail approval.

---

# Fase C — Task Operasional

## C1. Daftar task

**Route:** `/tasks`

- [ ] Tab: Saya, Tim, Unit, Dibuat Saya, Dipantau.
- [ ] Desktop table dan mobile cards.
- [ ] Search serta filter status, jenis, prioritas, unit, owner, SLA, approval, bukti, vendor, dan periode.
- [ ] Saved-filter visual.
- [ ] Sorting dan pagination statis.
- [ ] Bulk selection visual untuk web.
- [ ] State loading, empty, error, offline cache, dan unauthorized.

## C2. Antrean unit/tim

**Route:** `/tasks/inbox`

- [ ] Task baru untuk unit/tim.
- [ ] Terima, klaim, disposisi, tolak/kembalikan, alihkan, dan delegasi sementara.
- [ ] Dialog alasan wajib untuk tolak atau pengalihan.
- [ ] Owner aktif menjadi jelas setelah aksi simulasi.

## C3. Buat task

**Route:** `/tasks/create`

- [ ] Pilih manual atau template.
- [ ] Judul, deskripsi, tujuan, output, kategori.
- [ ] Target individu, tim, atau unit.
- [ ] Owner, koordinator, kolaborator, observer.
- [ ] Unit/wilayah/proyek/aset/kontrak/lokasi opsional.
- [ ] Prioritas manual, terhitung, hybrid, dan alasan override.
- [ ] Jadwal sekali atau berulang fleksibel.
- [ ] Deadline, kalender SLA, dan eskalasi.
- [ ] Persyaratan bukti per tahap.
- [ ] Approval tanpa/tunggal/bertingkat.
- [ ] Klasifikasi akses dan visibilitas eksternal.
- [ ] Preview sebelum ditugaskan.
- [ ] Validasi, loading, error, dan draft visual.

## C4. Detail task — overview

**Route:** `/tasks/{id}`

- [ ] Header: ID, status, prioritas, SLA, owner, target, klasifikasi.
- [ ] Tujuan, output, deskripsi, konteks opsional.
- [ ] Peserta dan tanggung jawab.
- [ ] Ringkasan progres, deadline, checklist, subtask, bukti, approval.
- [ ] Aksi sesuai persona dan lifecycle.
- [ ] Label overdue, blocked, paused, external, dan offline-pending.
- [ ] Mobile sticky primary action aman.

## C5. Detail task — timeline dan komentar

**Route:** `/tasks/{id}/activity`

- [ ] Feed terpadu membedakan update pekerjaan, komentar, dan aktivitas sistem.
- [ ] Buat update bebas atau structured: progres, capaian, kendala, rencana, bantuan.
- [ ] Komentar thread, reply, mention, attachment, reaction, decision marker.
- [ ] Visibilitas: semua peserta, internal PLN, approver.
- [ ] Edit marker; aktivitas sistem tidak mempunyai edit/delete.
- [ ] Filter jenis aktivitas.

## C6. Detail task — subtask dan checklist

**Route:** `/tasks/{id}/work-items`

- [ ] Daftar subtask berurutan tanpa dependency graph.
- [ ] PIC, kolaborator, status, deadline, prioritas, bukti, approval.
- [ ] Tambah/edit/reorder simulasi.
- [ ] Checklist wajib dan opsional.
- [ ] Progres induk manual, otomatis, dan berbobot sebagai variasi fixture.
- [ ] Penjelasan kenapa task induk belum dapat selesai.

## C7. Detail task — bukti dan file

**Route:** `/tasks/{id}/evidence`

- [ ] Persyaratan bukti per tahap dan progress kelengkapan.
- [ ] Foto, video, audio, PDF, dokumen, spreadsheet, arsip, form, tanda tangan, file teknis.
- [ ] Preview format aman; state format tidak dapat dipreview.
- [ ] Metadata: pengunggah, waktu, lokasi, ukuran, hash/integrity visual, visibilitas.
- [ ] State upload, scanning, aman, karantina, gagal, dan retry.
- [ ] Permintaan bukti tambahan dan penolakan bukti dengan alasan.

## C8. Detail task — SLA dan riwayat perubahan

**Route:** `/tasks/{id}/sla`

- [ ] Timeline penerimaan, respons, mulai, update, selesai, approval, revisi.
- [ ] Kalender kerja/24×7 dan pause/resume beralasan.
- [ ] Tahap pengingat 75%, 90%, 100%, 120% sebagai contoh configurable.
- [ ] Target eskalasi dinamis.
- [ ] Riwayat perubahan deadline, owner, PIC, prioritas, SLA, scope, dan persyaratan.
- [ ] Nilai sebelum/sesudah, actor, timestamp, alasan.

## C9. Penyelesaian task

**Route:** `/tasks/{id}/complete`

- [ ] Ringkasan persyaratan selesai.
- [ ] Blocker: subtask, checklist, bukti, atau approval belum lengkap.
- [ ] Mode langsung selesai.
- [ ] Mode ajukan approval.
- [ ] Konfirmasi dan hasil simulasi.

---

# Fase D — Mobile Lapangan dan Offline

## D1. Mobile task list

**Route:** `/mobile/tasks`

- [ ] Task tersinkron, task hari ini, kritis, dan pending action.
- [ ] Filter ringkas dan pencarian.
- [ ] Indikator freshness data.
- [ ] Empty, stale-cache, offline, dan sync-error.

## D2. Mobile task detail

**Route:** `/mobile/tasks/{id}`

- [ ] Informasi operasional prioritas pertama.
- [ ] Instruksi, peserta, subtask, checklist, bukti, update.
- [ ] Tombol besar: Mulai, Update, Ambil Bukti, Ajukan Selesai.
- [ ] Navigasi satu tangan dan tanpa overflow.

## D3. Update progres offline

**Route:** `/mobile/tasks/{id}/update`

- [ ] Update bebas dan structured.
- [ ] Progres, capaian, kendala, rencana, bantuan.
- [ ] Lampiran dan lokasi.
- [ ] Save draft lokal visual.
- [ ] Status tersimpan, pending sync, gagal, retry, dan conflict.

## D4. Kamera dan bukti foto

**Route:** `/mobile/tasks/{id}/camera`

- [ ] Simulasi kamera langsung; tidak ada galeri.
- [ ] Permission explanation tanpa meminta permission nyata.
- [ ] GPS acquiring, akurat, tidak akurat, gagal, dan mock-location-risk.
- [ ] Timestamp perangkat dan status verifikasi server.
- [ ] Preview watermark configurable.
- [ ] Watermark: logo/unit, ID task, pengguna, waktu, koordinat, akurasi, alamat, proyek/aset/lokasi, teks khusus.
- [ ] Foto asli dan versi watermark dijelaskan.
- [ ] Retake, simpan offline, kirim, dan exception beralasan.

## D5. Unggah file mobile

**Route:** `/mobile/tasks/{id}/files`

- [ ] Capture video/audio dan pilih dokumen/file sesuai kebijakan.
- [ ] Batas tipe, jumlah, ukuran, serta keterangan wajib.
- [ ] Queue, progress, pause, retry, cancel, scan, quarantine.
- [ ] Preview unsupported-file state.

## D6. Sync center

**Route:** `/mobile/sync`

- [ ] Ringkasan online/offline/syncing.
- [ ] Queue update, komentar, status, foto, dan file.
- [ ] Item berhasil, pending, gagal, conflict.
- [ ] Retry satu item dan retry semua.
- [ ] Konflik menampilkan versi lokal/server serta pilihan aman tanpa simulasi data loss.

---

# Fase E — Approval

## E1. Daftar approval

**Route:** `/approvals`

- [ ] Filter menunggu, overdue, direvisi, selesai.
- [ ] Prioritas, SLA, unit, pengaju, dan tahap approval.
- [ ] Desktop table dan mobile cards.

## E2. Review approval

**Route:** `/approvals/{id}`

- [ ] Ringkasan task dan hasil pekerjaan.
- [ ] Checklist persyaratan.
- [ ] Bukti, metadata foto, timeline, dan revisi terdahulu.
- [ ] Setujui, minta revisi/bukti, tolak.
- [ ] Alasan wajib untuk revisi dan penolakan.
- [ ] Approval tunggal dan bertingkat.
- [ ] State delegated approver dan SLA approval.

---

# Fase F — Notifikasi

## F1. Notification center

**Route:** `/notifications`

- [ ] Unread badge dan tandai dibaca.
- [ ] Filter assignment, mention, komentar, bukti, SLA, approval, jadwal, perubahan penting.
- [ ] Deep-link ke objek terkait.
- [ ] Preference notifikasi nonkritis.
- [ ] Notifikasi SLA kritis tidak dapat dimatikan.
- [ ] Empty dan error state.

## F2. Notification surfaces

- [ ] Dropdown topbar.
- [ ] Toast kejadian langsung.
- [ ] Mobile notification list.
- [ ] Permission/push device ditampilkan sebagai fitur lanjutan, bukan aktif.

---

# Fase G — Administrasi dan Konfigurasi

## G1. Organisasi dinamis

**Route:** `/admin/organization`

- [ ] Hierarki organisasi tanpa batas level.
- [ ] Master-detail parent/child.
- [ ] Tambah/edit unit dan subunit simulasi.
- [ ] Tim lintas unit.
- [ ] State struktur besar, pencarian, empty, dan unauthorized.
- [ ] Peringatan bahwa perubahan tidak menghapus histori task.

## G2. Pengguna, membership, dan scope

**Route:** `/admin/users`

- [ ] Pengguna internal dan eksternal.
- [ ] Multiple membership, jabatan, role, scope, masa aktif.
- [ ] Scope diri, tim, unit, subtree, multi-unit, seluruh organisasi.
- [ ] Akun aktif, inactive, expired, dan revoked.
- [ ] Pencabutan tidak menghapus histori.

## G3. Vendor dan stakeholder eksternal

**Route:** `/admin/external-organizations`

- [ ] Organisasi vendor/mitra, kontrak, koordinator, personel, masa akses.
- [ ] Klasifikasi dan visibilitas data.
- [ ] Pergantian personel tanpa kehilangan ownership organisasi.

## G4. Template task

**Route:** `/admin/task-templates`

- [ ] List template berdasarkan kategori/unit/status.
- [ ] Editor metadata, peserta, subtask, checklist, bukti, approval, SLA, prioritas, jadwal, klasifikasi.
- [ ] Preview task hasil template.
- [ ] Draft/published/archived visual.
- [ ] Snapshot/versioning dijelaskan tanpa implementasi persistence.

## G5. Workflow approval

**Route:** `/admin/workflows`

- [ ] Tanpa approval, satu tahap, dan bertingkat berurutan.
- [ ] Step berdasarkan user, role/jabatan, tim, unit, atau scope.
- [ ] Approve, revise, reject, delegation, SLA, dan escalation.
- [ ] Preview alur plain-language.
- [ ] Tidak menyediakan parallel branch atau expression engine.

## G6. SLA, kalender, dan eskalasi

**Route:** `/admin/sla`

- [ ] Policy SLA berdasarkan kategori, prioritas, unit, kontrak.
- [ ] Komponen respons, mulai, update, selesai, approval, revisi, tertahan.
- [ ] Kalender kerja, libur, timezone, 24×7, dan darurat.
- [ ] Eskalasi berdasarkan threshold ke target dinamis.

## G7. Matriks prioritas

**Route:** `/admin/priorities`

- [ ] Manual, calculated, hybrid, automatic-required.
- [ ] Faktor dampak dan urgensi configurable.
- [ ] Rentang skor, nama, warna, SLA, eskalasi.
- [ ] Kalkulator rekomendasi dan alasan override.

## G8. Preset bukti dan watermark

**Route:** `/admin/evidence-presets`

- [ ] Aturan tipe file, jumlah, ukuran, tahap, keterangan, visibility.
- [ ] Kamera/GPS/timestamp/watermark khusus foto.
- [ ] Elemen watermark wajib/opsional.
- [ ] Posisi, ukuran, tema, transparansi, format tanggal.
- [ ] Live preview desktop/mobile.

## G9. Klasifikasi dan retensi

**Route:** `/admin/governance`

- [ ] Klasifikasi Internal, Kolaborasi Eksternal, Terbatas, Rahasia.
- [ ] Kebijakan file, preview, scan, quarantine, retention, archive, deletion.
- [ ] Audit ekspor/pembacaan data sensitif sebagai konfigurasi visual.

---

# Fase H — Laporan dan Audit

## H1. Pusat laporan

**Route:** `/reports`

- [ ] Katalog laporan: task, SLA, workload, produktivitas, progres, bukti, approval, recurring task, vendor, audit.
- [ ] Filter kategori, unit, wilayah, periode, prioritas, status.
- [ ] Saved filter dan scheduled internal report sebagai simulasi.
- [ ] Export PDF, Excel, CSV sebagai aksi prototype.

## H2. Detail laporan operasional

**Route:** `/reports/tasks`

- [ ] Summary, chart statis, tabel drill-down.
- [ ] Breakdown status, kategori, unit, prioritas, SLA.
- [ ] Empty, loading, error, dan no-access.

## H3. Laporan SLA

**Route:** `/reports/sla`

- [ ] Compliance, response time, completion time, approval time.
- [ ] Active versus paused time.
- [ ] Breach reasons dan unit/vendor comparison.
- [ ] Hindari ranking individu hanya dari jumlah task selesai.

## H4. Audit trail

**Route:** `/audit`

- [ ] Filter actor, objek, event, unit, waktu, dan sensitivity.
- [ ] Before/after, timestamp, actor, reason, device/source visual.
- [ ] Event immutable tidak memiliki edit/delete.
- [ ] Detail audit tetap scoped dan masked.

---

# Fase I — Akun, Akses, dan State Sistem

## I1. Profil dan preferensi

**Route:** `/account`

- [ ] Identitas, membership, role, scope, dan masa akses.
- [ ] Preference notifikasi.
- [ ] Daftar perangkat/sesi sebagai simulasi.

## I2. Error dan akses

- [ ] Halaman 403 localized dan tidak membocorkan data.
- [ ] Halaman 404 branded.
- [ ] Halaman 419/session expired simulasi.
- [ ] Halaman 500/maintenance simulasi.
- [ ] State task sudah dialihkan atau akses sudah dicabut.

## I3. Global demo-state switcher

- [ ] Developer-only switcher untuk normal/loading/empty/error/offline/unauthorized.
- [ ] Tidak terlihat sebagai fitur produksi.
- [ ] State dapat dipanggil melalui query string untuk QA yang repeatable.

---

# Fase J — Matriks Alur End-to-End

Setiap alur harus dapat diselesaikan melalui link dan kontrol prototype tanpa URL manual.

## J1. Task individual tanpa approval

- [ ] Login pelaksana → dashboard → buka task → mulai → update → lengkapi checklist → selesai.

## J2. Task unit dengan disposisi

- [ ] Login koordinator → inbox unit → terima → disposisi ke tim/individu → owner terlihat → monitor progres.

## J3. Task kolaboratif dengan subtask

- [ ] Task induk → kolaborator → subtask PIC berbeda → progres induk → blocker penyelesaian.

## J4. Task bukti wajib

- [ ] Task → persyaratan bukti → kamera → GPS/timestamp/watermark → pending sync → synced → lengkap.

## J5. Task approval bertingkat

- [ ] Pelaksana ajukan → approver pertama revisi → pelaksana memperbaiki → approver pertama setuju → approver kedua setuju → selesai.

## J6. SLA dan eskalasi

- [ ] Task mendekati SLA → reminder → breached → eskalasi → dashboard/manajemen dan audit diperbarui secara visual.

## J7. Vendor eksternal

- [ ] Login vendor → hanya task dibagikan → komentar eksternal → unggah bukti → tidak dapat melihat komentar/dokumen internal.

## J8. Offline conflict

- [ ] Mobile offline → update dan foto → antrean sync → conflict → resolusi → status akhir jelas.

## J9. Recurring task

- [ ] Admin template/jadwal → preview instance berikutnya → task instance memiliki snapshot sendiri → histori lama tidak berubah.

---

# Fase K — Verification Gate

## K1. Static checks

- [ ] Semua route prototype terdaftar dan merespons HTTP 200 sesuai persona/state yang valid.
- [ ] Semua halaman memiliki satu `h1`.
- [ ] Semua halaman memuat Vite CSS/JS.
- [ ] Navigasi aktif memakai `aria-current="page"`.
- [ ] Tidak ada link internal mati.
- [ ] Tidak ada secret atau data identitas sensitif nyata.
- [ ] Source tidak memuat dependency DB untuk fitur prototype.
- [ ] `npm run build` lulus.
- [ ] `php artisan test` lulus.

## K2. Browser desktop

- [ ] Seluruh layar utama diverifikasi pada 1440 × 900.
- [ ] Tidak ada clipping, overlap, atau page-level horizontal overflow.
- [ ] Table overflow terkurung dalam container.
- [ ] Drawer, modal, dropdown, tabs, filter, dan validation demo bekerja.
- [ ] Console tanpa error.

## K3. Browser mobile

- [ ] Seluruh layar utama diverifikasi pada 390 × 844.
- [ ] Layar kompleks diverifikasi pada 360 × 800.
- [ ] Touch target minimum 44 px.
- [ ] Bottom/sticky actions tidak menutup konten.
- [ ] Tidak ada horizontal overflow.
- [ ] Keyboard focus dan form tetap usable.

## K4. Tablet

- [ ] Shell dan layar kompleks diverifikasi pada 768 × 1024.
- [ ] Perubahan sidebar/drawer tidak menghasilkan layout setengah desktop yang rusak.

## K5. Accessibility

- [ ] Struktur landmark dan heading logis.
- [ ] Label form terhubung dengan control.
- [ ] Keyboard navigation dan focus-visible bekerja.
- [ ] Dialog mengelola fokus dan dapat ditutup dengan Escape.
- [ ] Status memiliki teks/icon, bukan warna saja.
- [ ] Kontras minimum terpenuhi.
- [ ] Reduced motion dihormati.

## K6. Coverage audit terhadap PRD

- [ ] Organisasi dinamis dan scoped authorization tercakup.
- [ ] Seluruh lifecycle task tercakup.
- [ ] Individu, tim, unit, kolaborator, subtask tercakup.
- [ ] Timeline, komentar, mention, file, dan audit tercakup.
- [ ] Bukti configurable serta foto GPS/timestamp/watermark tercakup.
- [ ] Approval opsional/bertingkat tercakup.
- [ ] SLA, kalender, eskalasi, dan prioritas tercakup.
- [ ] Web, mobile, offline, dan sync states tercakup.
- [ ] Notifikasi internal tercakup.
- [ ] Dashboard dan laporan tercakup.
- [ ] Pengguna eksternal dan visibilitas internal tercakup.
- [ ] Empty/loading/error/offline/unauthorized tercakup.

---

# Urutan Eksekusi

Kerjakan berurutan:

1. Fase A — Fondasi
2. Fase B — Entry dan beranda
3. Fase C — Task operasional
4. Fase D — Mobile dan offline
5. Fase E — Approval
6. Fase F — Notifikasi
7. Fase G — Administrasi
8. Fase H — Laporan dan audit
9. Fase I — Akun dan state sistem
10. Fase J — Alur end-to-end
11. Fase K — Verification gate

Selesaikan satu item, verifikasi sesuai levelnya, perbarui status, rangkum, lalu lanjut hanya setelah instruksi `Go` atau `Next`.

# Definition of Done Prototype

Prototype selesai ketika:

- Semua item scope memiliki layar atau state yang dapat dijangkau.
- Semua alur Fase J dapat dinavigasi end-to-end.
- Data contoh konsisten antarlayar.
- Semua layar utama lulus verifikasi desktop dan mobile.
- Seluruh state sistem utama tersedia.
- Tidak ada DB/API/integrasi nyata.
- Build dan test lulus.
- Coverage audit terhadap `PRD.md` lengkap.
- Seluruh item relevan berstatus `[x]`.

---

Dokumen ini adalah backlog prototype, bukan backlog implementasi produksi. Kelulusan prototype membuktikan cakupan dan UX yang dapat ditinjau; bukan keamanan, integritas data, performa produksi, atau kesiapan integrasi.