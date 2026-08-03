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

- [x] Login internal PLN.
- [x] Login stakeholder eksternal.
- [x] Selector persona demo: pelaksana, koordinator, approver, manajemen, admin, vendor.
- [x] State invalid, locked/inactive, loading, dan bantuan akses.
- [x] Tidak meminta atau menyimpan kredensial nyata.

## B2. Pemilihan scope aktif

**Route:** `/select-scope`

- [x] Pilih organisasi, unit, tim, atau assignment aktif.
- [x] Tampilkan role dan masa berlaku scope.
- [x] Hierarki organisasi mudah dipahami tanpa hardcode level PLN.
- [x] State satu scope, banyak scope, dan akses kedaluwarsa.

## B3. Dashboard Saya

**Route:** `/dashboard`

- [x] Task aktif, hari ini, overdue, menunggu tindakan, dan mendekati SLA.
- [x] Bukti belum lengkap dan update progres jatuh tempo.
- [x] Subtask pribadi.
- [x] Notifikasi terbaru.
- [x] Status antrean offline.
- [x] Quick action relevan tanpa memenuhi layar.
- [x] Hierarki tindakan harian, KPI operasional, task prioritas, aktivitas terbaru, dan status sinkronisasi diperjelas.
- [x] CTA Update menggunakan wizard terhubung dan Sync center dapat diakses langsung.

## B4. Dashboard Tim/Unit

**Route:** `/dashboard/team`

- [x] Task tanpa PIC.
- [x] Distribusi status/prioritas.
- [x] Task kritis dan SLA risk.
- [x] Beban kerja anggota.
- [x] Task tanpa update terbaru.
- [x] Kendala, approval tertunda, distribusi internal/vendor.
- [x] Filter unit, tim, periode, kategori, dan prioritas.
- [x] Distribusi status, komposisi prioritas, kapasitas anggota, risiko tim, dan internal/vendor memiliki hierarchy visual operasional.
- [x] Filter dashboard dan reset memberi feedback tanpa reload.

## B5. Dashboard Manajemen

**Route:** `/dashboard/management`

- [x] Total aktif/selesai dan ketepatan waktu.
- [x] Kepatuhan SLA.
- [x] Tren task masuk versus selesai.
- [x] Backlog, task kritis, dan unit berisiko.
- [x] Waktu respons/penyelesaian.
- [x] Jenis pekerjaan dominan.
- [x] Peta wilayah sebagai visual statis yang accessible.
- [x] Drill-down organisasi dinamis.
- [x] Executive health summary, target/tren KPI, peringkat unit berisiko, dan insight portfolio ditampilkan ringkas.
- [x] Visual wilayah dapat dialihkan antara peta accessible dan daftar.

## B6. Dashboard Approval

**Route:** `/dashboard/approvals`

- [x] Queue approval berdasarkan prioritas, umur, dan SLA.
- [x] Bukti yang harus diperiksa.
- [x] Riwayat revisi.
- [x] Aksi review yang menuju detail approval.
- [x] KPI queue, pencarian lokal, filter prioritas/SLA, sorting, empty state, dan tiga record approval konsisten.
- [x] Table desktop berubah menjadi card layout pada viewport sempit.

### Verifikasi Fase B

- [x] Seluruh route merespons HTTP 200 dan memenuhi acceptance test.
- [x] Login, scope, dashboard, queue approval, dan review approval browser-verified melalui Cloudflare Tunnel.
- [x] Alur persona melewati pemilihan scope; tab internal/eksternal memfilter persona secara operabel.
- [x] Queue approval menuju detail review nyata dengan bukti, riwayat, checklist, dan keputusan simulasi.
- [x] Tidak ada page-level horizontal overflow; tabel approval scroll internal.
- [x] Active navigation, accessible map, Google Material Symbols, focus, dan touch target terverifikasi.
- [x] Fase B mobile terhubung: login persona, pemilihan scope, beranda, approval, notifikasi, profil, serta handoff mobile/web.
- [x] Dashboard mobile role-aware tersedia untuk Saya, Tim, dan Manajemen dengan KPI, risiko, workload, tren, dan role switching.
- [x] Build lulus; suite terbaru 36 test dengan 938 assertion lulus.

---

# Fase C — Task Operasional

## C1. Daftar task

**Route:** `/tasks`

- [x] Tab: Saya, Tim, Unit, Dibuat Saya, Dipantau.
- [x] Desktop table dan mobile cards.
- [x] Search serta filter status, jenis, prioritas, unit, owner, SLA, approval, bukti, vendor, dan periode.
- [x] Saved-filter visual.
- [x] Sorting dan pagination statis.
- [x] Bulk selection visual untuk web.
- [x] State loading, empty, error, offline cache, dan unauthorized.

## C2. Antrean unit/tim

**Route:** `/tasks/inbox`

- [x] Task baru untuk unit/tim.
- [x] Terima, klaim, disposisi, tolak/kembalikan, alihkan, dan delegasi sementara.
- [x] Dialog alasan wajib untuk tolak atau pengalihan.
- [x] Owner aktif menjadi jelas setelah aksi simulasi.

## C3. Buat task

**Route:** `/tasks/create`

- [x] Pilih manual atau template.
- [x] Judul, deskripsi, tujuan, output, kategori.
- [x] Target individu, tim, atau unit.
- [x] Owner, koordinator, kolaborator, observer.
- [x] Unit/wilayah/proyek/aset/kontrak/lokasi opsional.
- [x] Prioritas manual, terhitung, hybrid, dan alasan override.
- [x] Jadwal sekali atau berulang fleksibel.
- [x] Deadline, kalender SLA, dan eskalasi.
- [x] Persyaratan bukti per tahap.
- [x] Approval tanpa/tunggal/bertingkat.
- [x] Klasifikasi akses dan visibilitas eksternal.
- [x] Preview sebelum ditugaskan.
- [x] Validasi, loading, error, dan draft visual.

## C4. Detail task — overview

**Route:** `/tasks/{id}`

- [x] Header: ID, status, prioritas, SLA, owner, target, klasifikasi.
- [x] Tujuan, output, deskripsi, konteks opsional.
- [x] Peserta dan tanggung jawab.
- [x] Ringkasan progres, deadline, checklist, subtask, bukti, approval.
- [x] Aksi sesuai persona dan lifecycle.
- [x] Label overdue, blocked, paused, external, dan offline-pending.
- [x] Mobile sticky primary action aman.

## C5. Detail task — timeline dan komentar

**Route:** `/tasks/{id}/activity`

- [x] Feed terpadu membedakan update pekerjaan, komentar, dan aktivitas sistem.
- [x] Buat update bebas atau structured: progres, capaian, kendala, rencana, bantuan.
- [x] Komentar thread, reply, mention, attachment, reaction, decision marker.
- [x] Visibilitas: semua peserta, internal PLN, approver.
- [x] Edit marker; aktivitas sistem tidak mempunyai edit/delete.
- [x] Filter jenis aktivitas.

## C6. Detail task — subtask dan checklist

**Route:** `/tasks/{id}/work-items`

- [x] Daftar subtask berurutan tanpa dependency graph.
- [x] PIC, kolaborator, status, deadline, prioritas, bukti, approval.
- [x] Tambah/edit/reorder simulasi.
- [x] Checklist wajib dan opsional.
- [x] Progres induk manual, otomatis, dan berbobot sebagai variasi fixture.
- [x] Penjelasan kenapa task induk belum dapat selesai.

## C7. Detail task — bukti dan file

**Route:** `/tasks/{id}/evidence`

- [x] Persyaratan bukti per tahap dan progress kelengkapan.
- [x] Foto, video, audio, PDF, dokumen, spreadsheet, arsip, form, tanda tangan, file teknis.
- [x] Preview format aman; state format tidak dapat dipreview.
- [x] Metadata: pengunggah, waktu, lokasi, ukuran, hash/integrity visual, visibilitas.
- [x] State upload, scanning, aman, karantina, gagal, dan retry.
- [x] Permintaan bukti tambahan dan penolakan bukti dengan alasan.

## C8. Detail task — SLA dan riwayat perubahan

**Route:** `/tasks/{id}/sla`

- [x] Timeline penerimaan, respons, mulai, update, selesai, approval, revisi.
- [x] Kalender kerja/24×7 dan pause/resume beralasan.
- [x] Tahap pengingat 75%, 90%, 100%, 120% sebagai contoh configurable.
- [x] Target eskalasi dinamis.
- [x] Riwayat perubahan deadline, owner, PIC, prioritas, SLA, scope, dan persyaratan.
- [x] Nilai sebelum/sesudah, actor, timestamp, alasan.

## C9. Penyelesaian task

**Route:** `/tasks/{id}/complete`

- [x] Ringkasan persyaratan selesai.
- [x] Blocker: subtask, checklist, bukti, atau approval belum lengkap.
- [x] Mode langsung selesai.
- [x] Mode ajukan approval.
- [x] Konfirmasi dan hasil simulasi.

### Verifikasi Fase C

- [x] Seluruh sembilan route Fase C merespons HTTP 200 dan memenuhi acceptance test.
- [x] Daftar, overview, inbox, bukti, dan SLA browser-verified melalui Cloudflare Tunnel.
- [x] Desktop table, mobile card breakpoint, sticky mobile action, dialog alasan, dan internal table scroll terverifikasi.
- [x] Tidak ada page-level horizontal overflow; active navigation dan Google Material Symbols valid.
- [x] Seluruh navigasi Fase C bebas dead-link; daftar, inbox, builder, activity, dan completion terhubung end-to-end.
- [x] Search, bulk selection, sorting, saved-filter feedback, segmented controls, activity filters, assignment feedback, dan dialog alasan berfungsi.
- [x] Fase C mobile terhubung: list, detail, update offline, work items, bukti kamera/file, activity, SLA, completion, approval, dan sync center.
- [x] Seluruh mobile task menyediakan handoff konsisten ke detail/audit web terkait.
- [x] Build lulus; suite terbaru 29 test dengan 698 assertion lulus.

---

# Fase D — Mobile Lapangan dan Offline

## D1. Mobile task list

**Route:** `/mobile/tasks`

- [x] Task tersinkron, task hari ini, kritis, dan pending action.
- [x] Filter ringkas dan pencarian.
- [x] Indikator freshness data.
- [x] Empty, stale-cache, offline, dan sync-error.

## D2. Mobile task detail

**Route:** `/mobile/tasks/{id}`

- [x] Informasi operasional prioritas pertama.
- [x] Instruksi, peserta, subtask, checklist, bukti, update.
- [x] Aksi kontekstual terhubung ke wizard: Update progres, Ubah status, Tambah bukti, dan pemeriksaan syarat selesai.
- [x] Aksi yang tidak valid terhadap lifecycle disembunyikan; pengajuan selesai diblokir dengan alasan terukur.
- [x] Navigasi satu tangan dan tanpa overflow.

## D3. Update progres offline

**Route:** `/mobile/tasks/{id}/update`

- [x] Update bebas dan structured.
- [x] Progres, capaian, kendala, rencana, bantuan.
- [x] Lampiran dan lokasi.
- [x] Save draft lokal visual.
- [x] Status tersimpan, pending sync, gagal, retry, dan conflict.

## D3A. Wizard update global

**Route:** `/mobile/update`

- [x] Bottom navigation Update membuka wizard: pilih task, pilih jenis, isi, konfirmasi.
- [x] Shortcut detail task dapat preselect task dan jenis update.
- [x] Form adaptif untuk Progres, Status, Catatan, dan Bukti.
- [x] Bukti mendukung kamera serta attachment foto, video, audio, dan dokumen.
- [x] Offline queue otomatis; pengguna tidak perlu memilih penyimpanan antrean.
- [x] Validasi per jenis dan ringkasan konfirmasi sebelum simulasi simpan.

## D4. Kamera dan bukti foto

**Route:** `/mobile/tasks/{id}/camera`

- [x] Simulasi kamera langsung; tidak ada galeri.
- [x] Permission explanation tanpa meminta permission nyata.
- [x] GPS acquiring, akurat, tidak akurat, gagal, dan mock-location-risk.
- [x] Timestamp perangkat dan status verifikasi server.
- [x] Preview watermark configurable.
- [x] Watermark: logo/unit, ID task, pengguna, waktu, koordinat, akurasi, alamat, proyek/aset/lokasi, teks khusus.
- [x] Foto asli dan versi watermark dijelaskan.
- [x] Retake, simpan offline, kirim, dan exception beralasan.

## D5. Unggah file mobile

**Route:** `/mobile/tasks/{id}/files`

- [x] Capture video/audio dan pilih dokumen/file sesuai kebijakan.
- [x] Batas tipe, jumlah, ukuran, serta keterangan wajib.
- [x] Queue, progress, pause, retry, cancel, scan, quarantine.
- [x] Preview unsupported-file state.

## D6. Sync center

**Route:** `/mobile/sync`

- [x] Ringkasan online/offline/syncing.
- [x] Queue update, komentar, status, foto, dan file.
- [x] Item berhasil, pending, gagal, conflict.
- [x] Retry satu item dan retry semua.
- [x] Konflik menampilkan versi lokal/server serta pilihan aman tanpa simulasi data loss.

### Verifikasi Fase D

- [x] Seluruh route Fase D memenuhi acceptance test dan saling terhubung.
- [x] Kamera, watermark, upload queue, sync retry, dan resolusi konflik browser-verified.
- [x] Tidak ada dead-link atau page-level horizontal overflow pada route yang diperiksa.
- [x] Header mobile, review approval, Sync center, task detail, dan Update wizard telah dipoles serta browser-verified.
- [x] Build lulus; suite terbaru 36 test dengan 938 assertion lulus.

---

# Fase E — Approval

## E1. Daftar approval

**Route:** `/approvals`

- [x] Filter menunggu, overdue, direvisi, selesai.
- [x] Prioritas, SLA, unit, pengaju, dan tahap approval.
- [x] Desktop table dan mobile cards.

## E2. Review approval

**Route:** `/approvals/{id}`

- [x] Ringkasan task dan hasil pekerjaan.
- [x] Checklist persyaratan.
- [x] Bukti, metadata foto, timeline, dan revisi terdahulu.
- [x] Setujui, minta revisi/bukti, tolak.
- [x] Alasan wajib untuk revisi dan penolakan.
- [x] Approval tunggal dan bertingkat.
- [x] State delegated approver dan SLA approval.

### Verifikasi Fase E

- [x] Route `/approvals`, `/approvals/{id}`, `/mobile/approvals`, dan `/mobile/approvals/{id}` saling terhubung.
- [x] Search, KPI/status filter, filter multi-dimensi, sorting, reset, dan empty state berfungsi.
- [x] Decision flow memvalidasi alasan wajib, menjelaskan konsekuensi, meminta konfirmasi, dan memberi feedback audit.
- [x] Delegation, approval bertingkat/tunggal, SLA, escalation, bukti, dan riwayat revisi browser-verified.
- [x] Desktop dan mobile tidak memiliki page-level horizontal overflow; touch target keputusan minimal 44 px.
- [x] Build lulus; suite terbaru 40 test dengan 1026 assertion lulus.

---

# Fase F — Notifikasi

## F1. Notification center

**Route:** `/notifications`

- [x] Unread badge dan tandai dibaca.
- [x] Filter assignment, mention, komentar, bukti, SLA, approval, jadwal, perubahan penting.
- [x] Deep-link ke objek terkait.
- [x] Preference notifikasi nonkritis.
- [x] Notifikasi SLA kritis tidak dapat dimatikan.
- [x] Empty dan error state.

## F2. Notification surfaces

- [x] Dropdown topbar.
- [x] Toast kejadian langsung.
- [x] Mobile notification list.
- [x] Permission/push device ditampilkan sebagai fitur lanjutan, bukan aktif.

### Verifikasi Fase F

- [x] Route `/notifications` dan `/mobile/notifications` terhubung dari sidebar, topbar, mobile bottom navigation, serta deep-link objek.
- [x] Search, KPI quick filter, type/period filter, reset, unread toggle, mark-all-read, empty, dan error/retry state berfungsi.
- [x] Dropdown topbar dan live toast memiliki tautan tindakan, close behavior, dan badge unread tersinkron pada simulasi.
- [x] Preferensi nonkritis dapat diubah; SLA kritis terkunci dan diberi penjelasan tata kelola.
- [x] Desktop/mobile browser-verified tanpa page-level horizontal overflow atau bottom-nav overlap; target tindakan minimal 44 px.
- [x] Build lulus; suite terbaru 44 test dengan 1108 assertion lulus.

---

# Fase G — Administrasi dan Konfigurasi

## G1. Organisasi dinamis

**Route:** `/admin/organization`

- [x] Hierarki organisasi tanpa batas level.
- [x] Master-detail parent/child.
- [x] Tambah/edit unit dan subunit simulasi.
- [x] Tim lintas unit.
- [x] State struktur besar, pencarian, empty, dan unauthorized.
- [x] Peringatan bahwa perubahan tidak menghapus histori task.

## G2. Pengguna, membership, dan scope

**Route:** `/admin/users`

- [x] Pengguna internal dan eksternal.
- [x] Multiple membership, jabatan, role, scope, masa aktif.
- [x] Scope diri, tim, unit, subtree, multi-unit, seluruh organisasi.
- [x] Akun aktif, inactive, expired, dan revoked.
- [x] Pencabutan tidak menghapus histori.

## G3. Vendor dan stakeholder eksternal

**Route:** `/admin/external-organizations`

- [x] Organisasi vendor/mitra, kontrak, koordinator, personel, masa akses.
- [x] Klasifikasi dan visibilitas data.
- [x] Pergantian personel tanpa kehilangan ownership organisasi.

## G4. Template task

**Route:** `/admin/task-templates`

- [x] List template berdasarkan kategori/unit/status.
- [x] Editor metadata, peserta, subtask, checklist, bukti, approval, SLA, prioritas, jadwal, klasifikasi.
- [x] Preview task hasil template.
- [x] Draft/published/archived visual.
- [x] Snapshot/versioning dijelaskan tanpa implementasi persistence.

## G5. Workflow approval

**Route:** `/admin/workflows`

- [x] Tanpa approval, satu tahap, dan bertingkat berurutan.
- [x] Step berdasarkan user, role/jabatan, tim, unit, atau scope.
- [x] Approve, revise, reject, delegation, SLA, dan escalation.
- [x] Preview alur plain-language.
- [x] Tidak menyediakan parallel branch atau expression engine.

## G6. SLA, kalender, dan eskalasi

**Route:** `/admin/sla`

- [x] Policy SLA berdasarkan kategori, prioritas, unit, kontrak.
- [x] Komponen respons, mulai, update, selesai, approval, revisi, tertahan.
- [x] Kalender kerja, libur, timezone, 24×7, dan darurat.
- [x] Eskalasi berdasarkan threshold ke target dinamis.

## G7. Matriks prioritas

**Route:** `/admin/priorities`

- [x] Manual, calculated, hybrid, automatic-required.
- [x] Faktor dampak dan urgensi configurable.
- [x] Rentang skor, nama, warna, SLA, eskalasi.
- [x] Kalkulator rekomendasi dan alasan override.

## G8. Preset bukti dan watermark

**Route:** `/admin/evidence-presets`

- [x] Aturan tipe file, jumlah, ukuran, tahap, keterangan, visibility.
- [x] Kamera/GPS/timestamp/watermark khusus foto.
- [x] Elemen watermark wajib/opsional.
- [x] Posisi, ukuran, tema, transparansi, format tanggal.
- [x] Live preview desktop/mobile.

## G9. Klasifikasi dan retensi

**Route:** `/admin/governance`

- [x] Klasifikasi Internal, Kolaborasi Eksternal, Terbatas, Rahasia.
- [x] Kebijakan file, preview, scan, quarantine, retention, archive, deletion.
- [x] Audit ekspor/pembacaan data sensitif sebagai konfigurasi visual.

### Verifikasi Fase G

- [x] Sembilan route administrasi merespons HTTP 200 dan saling terhubung melalui shell serta module navigation.
- [x] Search, state filter/reset, dialog simulasi, template tabs/preview, kalkulator prioritas, dan device preview berfungsi.
- [x] Organisasi, pengguna, vendor, template, approval, SLA, prioritas, bukti, dan governance memiliki hierarchy UI yang konsisten.
- [x] Desktop browser-verified tanpa page-level horizontal overflow; responsive rules tersedia untuk tablet/mobile.
- [x] Build lulus; acceptance test Fase G 2 test dengan 133 assertion lulus.

---

# Fase H — Laporan dan Audit

## H1. Pusat laporan

**Route:** `/reports`

- [x] Katalog laporan: task, SLA, workload, produktivitas, progres, bukti, approval, recurring task, vendor, audit.
- [x] Filter kategori, unit, wilayah, periode, prioritas, status.
- [x] Saved filter dan scheduled internal report sebagai simulasi.
- [x] Export PDF, Excel, CSV sebagai aksi prototype.

## H2. Detail laporan operasional

**Route:** `/reports/tasks`

- [x] Summary, chart statis, tabel drill-down.
- [x] Breakdown status, kategori, unit, prioritas, SLA.
- [x] Empty, loading, error, dan no-access.

## H3. Laporan SLA

**Route:** `/reports/sla`

- [x] Compliance, response time, completion time, approval time.
- [x] Active versus paused time.
- [x] Breach reasons dan unit/vendor comparison.
- [x] Hindari ranking individu hanya dari jumlah task selesai.

## H4. Audit trail

**Route:** `/audit`

- [x] Filter actor, objek, event, unit, waktu, dan sensitivity.
- [x] Before/after, timestamp, actor, reason, device/source visual.
- [x] Event immutable tidak memiliki edit/delete.
- [x] Detail audit tetap scoped dan masked.

### Verifikasi Fase H

- [x] Katalog, laporan operasional, laporan SLA, dan audit browser-verified melalui Cloudflare Tunnel.
- [x] Search katalog, drill-down, filter, demo-state, dan detail audit berfungsi.
- [x] Seluruh halaman memiliki satu `h1` dan tidak memiliki page-level horizontal overflow.
- [x] Asset publik merespons HTTP 200; console tidak memiliki error relevan.

---

# Fase I — Akun, Akses, dan State Sistem

## I1. Profil dan preferensi

**Route:** `/account`

- [x] Identitas, membership, role, scope, dan masa akses.
- [x] Preference notifikasi.
- [x] Daftar perangkat/sesi sebagai simulasi.

## I2. Error dan akses

- [x] Halaman 403 localized dan tidak membocorkan data.
- [x] Halaman 404 branded.
- [x] Halaman 419/session expired simulasi.
- [x] Halaman 500/maintenance simulasi.
- [x] State task sudah dialihkan atau akses sudah dicabut.

## I3. Global demo-state switcher

- [x] Developer-only switcher untuk normal/loading/empty/error/offline/unauthorized.
- [x] Tidak terlihat sebagai fitur produksi.
- [x] State dapat dipanggil melalui query string untuk QA yang repeatable.

---

# Fase J — Matriks Alur End-to-End

Setiap alur harus dapat diselesaikan melalui link dan kontrol prototype tanpa URL manual.

## J1. Task individual tanpa approval

- [x] Login pelaksana → dashboard → buka task → mulai → update → lengkapi checklist → selesai.

## J2. Task unit dengan disposisi

- [x] Login koordinator → inbox unit → terima → disposisi ke tim/individu → owner terlihat → monitor progres.

## J3. Task kolaboratif dengan subtask

- [x] Task induk → kolaborator → subtask PIC berbeda → progres induk → blocker penyelesaian.

## J4. Task bukti wajib

- [x] Task → persyaratan bukti → kamera → GPS/timestamp/watermark → pending sync → synced → lengkap.

## J5. Task approval bertingkat

- [x] Pelaksana ajukan → approver pertama revisi → pelaksana memperbaiki → approver pertama setuju → approver kedua setuju → selesai.

## J6. SLA dan eskalasi

- [x] Task mendekati SLA → reminder → breached → eskalasi → dashboard/manajemen dan audit diperbarui secara visual.

## J7. Vendor eksternal

- [x] Login vendor → hanya task dibagikan → komentar eksternal → unggah bukti → tidak dapat melihat komentar/dokumen internal.

## J8. Offline conflict

- [x] Mobile offline → update dan foto → antrean sync → conflict → resolusi → status akhir jelas.

## J9. Recurring task

- [x] Admin template/jadwal → preview instance berikutnya → task instance memiliki snapshot sendiri → histori lama tidak berubah.

---

# Fase K — Verification Gate

## K1. Static checks

- [x] Semua route prototype terdaftar dan merespons HTTP 200 sesuai persona/state yang valid.
- [x] Semua halaman memiliki satu `h1`.
- [x] Semua halaman memuat Vite CSS/JS.
- [x] Navigasi aktif memakai `aria-current="page"`.
- [x] Tidak ada link internal mati.
- [x] Tidak ada secret atau data identitas sensitif nyata.
- [x] Source tidak memuat dependency DB untuk fitur prototype.
- [x] `npm run build` lulus.
- [x] `php artisan test` lulus.

## K2. Browser desktop

- [x] Seluruh layar utama diverifikasi pada 1440 × 900.
- [x] Tidak ada clipping, overlap, atau page-level horizontal overflow.
- [x] Table overflow terkurung dalam container.
- [x] Drawer, modal, dropdown, tabs, filter, dan validation demo bekerja.
- [x] Console tanpa error.

## K3. Browser mobile

- [x] Seluruh layar utama diverifikasi pada 390 × 844.
- [x] Layar kompleks diverifikasi pada 360 × 800.
- [x] Touch target minimum 44 px.
- [x] Bottom/sticky actions tidak menutup konten.
- [x] Tidak ada horizontal overflow.
- [x] Keyboard focus dan form tetap usable.

## K4. Tablet

- [x] Shell dan layar kompleks diverifikasi pada 768 × 1024.
- [x] Perubahan sidebar/drawer tidak menghasilkan layout setengah desktop yang rusak.

## K5. Accessibility

- [x] Struktur landmark dan heading logis.
- [x] Label form terhubung dengan control.
- [x] Keyboard navigation dan focus-visible bekerja.
- [x] Dialog mengelola fokus dan dapat ditutup dengan Escape.
- [x] Status memiliki teks/icon, bukan warna saja.
- [x] Kontras minimum terpenuhi.
- [x] Reduced motion dihormati.

## K6. Coverage audit terhadap PRD

- [x] Organisasi dinamis dan scoped authorization tercakup.
- [x] Seluruh lifecycle task tercakup.
- [x] Individu, tim, unit, kolaborator, subtask tercakup.
- [x] Timeline, komentar, mention, file, dan audit tercakup.
- [x] Bukti configurable serta foto GPS/timestamp/watermark tercakup.
- [x] Approval opsional/bertingkat tercakup.
- [x] SLA, kalender, eskalasi, dan prioritas tercakup.
- [x] Web, mobile, offline, dan sync states tercakup.
- [x] Notifikasi internal tercakup.
- [x] Dashboard dan laporan tercakup.
- [x] Pengguna eksternal dan visibilitas internal tercakup.
- [x] Empty/loading/error/offline/unauthorized tercakup.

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