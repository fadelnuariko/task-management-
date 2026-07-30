# Product Requirements Document

## Advanced Task Management PLN

| Atribut | Nilai |
|---|---|
| Status | Draft hasil brainstorming |
| Organisasi sasaran | PLN dan stakeholder terkait |
| Platform | Web dan aplikasi mobile native |
| Fokus | Manajemen seluruh jenis pekerjaan lintas individu, tim, unit, dan pihak eksternal |

## 1. Ringkasan Produk

Advanced Task Management PLN adalah platform manajemen pekerjaan perusahaan untuk mengatur, melaksanakan, memantau, menyetujui, dan mengaudit segala jenis pekerjaan. Produk tidak dibatasi pada pemeliharaan aset kelistrikan.

Cakupan kegiatan dapat meliputi:

- Preventif
- Korektif
- Prediktif
- Insidental atau darurat
- Operasional
- Teknis
- Administratif
- Proyek
- Audit dan kepatuhan
- K3 dan lingkungan
- Kegiatan lain yang dikonfigurasi organisasi

Satu model task universal menjadi fondasi. Variasi kebutuhan ditangani melalui template, konfigurasi bukti, approval, SLA, prioritas, peserta, dan jadwal.

## 2. Tujuan

- Menyatukan pengelolaan pekerjaan lintas stakeholder.
- Menjaga penanggung jawab setiap pekerjaan tetap jelas.
- Memudahkan kolaborasi individu, tim, unit, dan pihak eksternal.
- Memantau progres, deadline, SLA, approval, dan bukti secara terpusat.
- Mendukung pekerjaan lapangan saat koneksi buruk.
- Menyediakan histori aktivitas dan audit trail yang dapat dipercaya.
- Memberikan informasi operasional dan manajerial yang dapat ditindaklanjuti.

## 3. Prinsip Produk

- **Universal:** task dapat mewakili segala jenis pekerjaan.
- **Fleksibel:** field dan aturan khusus hanya diterapkan ketika diperlukan.
- **Akuntabel:** setiap task memiliki satu owner aktif sebagai penanggung jawab akhir.
- **Kolaboratif:** pekerjaan dapat melibatkan banyak pihak dan subtask.
- **Configurable:** organisasi, workflow, SLA, prioritas, bukti, dan watermark tidak di-hardcode.
- **Scoped:** akses ditentukan oleh role dan lingkup organisasi.
- **Auditable:** perubahan penting memiliki actor, timestamp, alasan, dan histori.
- **Offline-capable:** aktivitas lapangan utama tetap berjalan tanpa jaringan.

## 4. Pengguna dan Stakeholder

### 4.1 Tipe pengguna

- Pegawai PLN
- Tenaga alih daya
- Vendor atau kontraktor
- Mitra
- Auditor
- Stakeholder eksternal lainnya

### 4.2 Peran dalam task

Peran task tidak harus sama dengan jabatan organisasi.

| Peran | Tanggung jawab |
|---|---|
| Pemberi task | Membuat dan menetapkan pekerjaan |
| Owner | Penanggung jawab akhir; hanya satu owner aktif |
| Koordinator | Mengatur distribusi dan pelaksanaan, opsional |
| Kolaborator | Ikut mengerjakan task |
| Observer | Memantau dan berkomentar sesuai akses |
| Approver | Memverifikasi pekerjaan jika diwajibkan |
| PIC subtask | Bertanggung jawab atas subtask tertentu |

## 5. Organisasi dan Otorisasi

Struktur organisasi bersifat dinamis tanpa nama level PLN yang di-hardcode.

```text
Organisasi
└── Unit
    ├── Subunit tanpa batas level
    ├── Tim
    ├── Jabatan
    └── Anggota
```

Ketentuan:

- Unit dapat memiliki parent dan child.
- Tim dapat terdiri dari anggota lintas unit.
- Pengguna dapat memiliki beberapa keanggotaan.
- Jabatan tidak otomatis menentukan izin.
- Hak akses ditentukan oleh kombinasi role dan scope organisasi.
- Scope dapat berupa diri sendiri, tim, unit, unit beserta turunannya, beberapa unit, atau seluruh organisasi.
- Perubahan struktur tidak menghapus histori task.
- Snapshot unit, jabatan, dan assignment disimpan pada transaksi penting.

## 6. Model Task

### 6.1 Informasi inti

Setiap task dapat memiliki:

- Judul, deskripsi, tujuan, dan keluaran
- Jenis atau kategori kegiatan
- Pembuat dan owner
- Target penugasan
- Kolaborator dan observer
- Unit, wilayah, proyek, aset, kontrak, pelanggan, atau lokasi terkait secara opsional
- Prioritas dan dasar penentuannya
- Jadwal, deadline, dan SLA
- Subtask dan checklist
- Instruksi atau SOP
- Persyaratan bukti
- Persyaratan approval
- Risiko dan kendala
- Biaya atau material secara opsional
- Dokumen dan lampiran
- Timeline aktivitas dan audit trail

### 6.2 Bentuk task

- Manual atau ad-hoc
- Dibuat dari template
- Sekali terjadwal
- Berulang: harian, mingguan, bulanan, tahunan, interval, hari kerja, atau pola khusus
- Dibuat otomatis dari kejadian atau integrasi di masa depan

Perubahan template atau jadwal berikutnya tidak mengubah histori task yang sudah terbentuk.

### 6.3 Penugasan

Task dapat ditugaskan kepada:

- Individu
- Tim
- Unit

Task untuk tim atau unit dapat:

- Langsung aktif
- Memerlukan penerimaan
- Diklaim anggota
- Didisposisikan koordinator
- Ditolak atau dikembalikan dengan alasan
- Dialihkan ke unit, tim, atau individu lain
- Didelegasikan sementara

Setelah diterima atau didisposisikan, satu owner aktif harus jelas. Semua perpindahan tercatat dalam audit trail.

### 6.4 Subtask

Subtask mendukung:

- PIC dan kolaborator sendiri
- Deadline, prioritas, status, dan urutan
- Checklist
- Bukti wajib
- Approval opsional
- Komentar dan timeline sendiri

Progres induk dapat manual, otomatis dari jumlah subtask, atau berbobot. Task induk tidak dapat selesai jika subtask wajib, bukti wajib, atau approval wajib belum terpenuhi.

### 6.5 Relasi antartask di luar scope

Versi awal tidak membutuhkan:

- Dependency graph antartask
- Task penghambat
- Task terkait
- Penanda duplikat
- Rantai tindak lanjut formal

Urutan pekerjaan cukup menggunakan urutan subtask, checklist, status, dan instruksi owner.

## 7. Timeline, Komentar, dan Aktivitas

Setiap task dan subtask memiliki ruang kolaborasi serta activity feed kronologis.

### 7.1 Update pekerjaan

Update dapat memuat:

- Status dan persentase progres
- Ringkasan aktivitas
- Capaian
- Kendala
- Rencana berikutnya
- Permintaan bantuan atau eskalasi
- Dokumen dan bukti
- Lokasi serta waktu aktivitas

Format update dapat bebas atau diwajibkan mengikuti field tertentu oleh template/task.

### 7.2 Komentar

- Komentar dan balasan berbentuk thread
- `@mention` pengguna atau tim
- Lampiran
- Reaksi sederhana
- Penanda keputusan
- Visibilitas internal atau lintas stakeholder
- Komentar yang diedit memiliki penanda

### 7.3 Activity feed

Activity feed membedakan secara visual:

- Update pekerjaan
- Percakapan atau komentar
- Aktivitas sistem

Aktivitas sistem dan audit tidak dapat diedit atau dihapus.

## 8. Bukti dan Lampiran

### 8.1 Kebijakan bukti

Bukti bersifat situasional dan dikonfigurasi per task/template:

- Tidak wajib
- Wajib saat update progres
- Wajib saat penyelesaian
- Wajib pada tahapan tertentu
- Wajib saat approval

Konfigurasi dapat menentukan jenis, jumlah minimum/maksimum, ukuran, keterangan, lokasi, tahap unggah, dan pihak yang memverifikasi.

Task tidak dapat melewati tahap yang mensyaratkan bukti jika bukti belum lengkap.

### 8.2 Jenis file

Sistem menerima seluruh jenis file sesuai kebijakan keamanan, termasuk:

- Foto
- Video dan audio
- PDF dan dokumen
- Spreadsheet
- Arsip
- Form dan checklist
- Tanda tangan digital
- File teknis lainnya

Semua jenis file dapat disimpan, tetapi preview hanya disediakan untuk format aman yang didukung.

### 8.3 Keamanan file

- Validasi MIME dan ekstensi
- Batas ukuran sesuai kebijakan
- Pemindaian malware
- Hash integritas
- Penyimpanan privat dan terenkripsi
- File berbahaya dikarantina
- Audit unggah, unduh, perubahan, dan penghapusan
- Retensi berdasarkan kebijakan organisasi

## 9. Bukti Foto Lapangan

Jika template/task mewajibkan foto tervalidasi:

- Foto wajib diambil langsung melalui kamera aplikasi.
- Pemilihan dari galeri dinonaktifkan.
- Timestamp, GPS, akurasi, identitas pengguna, dan ID task direkam otomatis.
- Watermark diterapkan otomatis.
- Metadata tidak dapat diedit pelaksana.
- Foto asli dan versi ber-watermark disimpan.
- Hash file digunakan untuk pemeriksaan integritas.

Saat offline, foto diberi status `Belum diverifikasi server`. Saat sinkron, server memeriksa integritas, selisih waktu, dan metadata. GPS gagal atau tidak akurat mengikuti kebijakan: pengiriman ditolak atau memerlukan pengecualian beralasan oleh role berwenang.

Deteksi mock location, root, atau jailbreak menjadi indikator risiko; bukan jaminan pencegahan mutlak.

### 9.1 Watermark configurable

Preset watermark dapat mengatur:

- Logo dan nama organisasi/unit
- ID atau judul task
- Nama pengguna
- Tanggal dan waktu
- Koordinat dan akurasi GPS
- Alamat hasil geocoding
- Proyek, aset, atau lokasi
- Teks khusus
- Posisi, ukuran, tema, transparansi, dan format tanggal

Admin membuat preset. Pembuat task memilih preset. Elemen wajib organisasi tidak dapat dihapus. Konfigurasi disimpan sebagai snapshot pada task.

## 10. Approval

Approval bersifat opsional per task/template.

### 10.1 Mode

1. **Tanpa approval:** task langsung selesai setelah persyaratan terpenuhi.
2. **Approval tunggal:** penyelesaian menunggu satu approver.
3. **Approval bertingkat:** beberapa tahap berurutan jika diperlukan.

Approver dapat:

- Menyetujui
- Menolak dengan alasan
- Meminta revisi atau bukti tambahan

Konfigurasi meliputi approver, urutan tahap, bukti wajib, batas waktu, delegasi, dan kebijakan eskalasi. Workflow menyimpan step instance dan histori tindakan; tidak hanya satu kolom status.

### 10.2 Lifecycle dasar

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Ditugaskan
    Ditugaskan --> Dikerjakan
    Dikerjakan --> Selesai: Tanpa approval
    Dikerjakan --> MenungguApproval: Dengan approval
    MenungguApproval --> Selesai: Disetujui
    MenungguApproval --> PerluRevisi: Revisi diminta
    PerluRevisi --> Dikerjakan
    MenungguApproval --> Ditolak
    Draft --> Dibatalkan
    Ditugaskan --> Dibatalkan
    Dikerjakan --> Ditunda
    Ditunda --> Dikerjakan
```

Status `Terhambat` dan `Terlambat` dapat menjadi indikator operasional tanpa merusak histori lifecycle.

## 11. SLA dan Eskalasi

SLA dikonfigurasi per task/template berdasarkan jenis, prioritas, unit, kalender, atau kontrak.

### 11.1 Komponen SLA

- Waktu penerimaan
- Waktu respons pertama
- Waktu mulai
- Frekuensi update progres
- Waktu penyelesaian
- Waktu approval
- Waktu revisi
- Batas task tertahan

### 11.2 Kalender

- Jam kerja unit
- Hari libur
- Zona waktu
- Operasional `24/7`
- Kalender keadaan darurat
- Pause/resume resmi dengan alasan

### 11.3 Eskalasi

Eskalasi dapat dipicu pada persentase SLA atau saat breach. Target dapat berupa individu, jabatan, tim, unit, parent unit, atau pemberi task.

Ketentuan:

- Override SLA memerlukan izin dan alasan.
- Reassignment tidak mereset SLA tanpa kebijakan eksplisit.
- Waktu approval dapat memiliki SLA sendiri.
- Pause, resume, perubahan, dan breach tercatat.

## 12. Prioritas

Prioritas mendukung:

- Manual
- Terhitung otomatis
- Hybrid: rekomendasi sistem dengan override beralasan
- Otomatis wajib untuk kategori tertentu

Faktor yang dapat dikonfigurasi:

- Keselamatan dan K3
- Dampak pelanggan
- Gangguan operasi
- Urgensi
- Nilai aset atau layanan
- Risiko finansial
- Risiko hukum atau kepatuhan
- Wilayah atau jumlah pihak terdampak
- Kedekatan deadline
- Potensi eskalasi dan reputasi

Nama level, warna, rentang skor, SLA, dan aturan eskalasi bersifat dinamis. Sistem menampilkan skor serta dasar rekomendasi.

## 13. Akses Pihak Eksternal

Pengguna eksternal hanya melihat:

- Task dan subtask yang ditugaskan atau dibagikan
- Dokumen yang dibuka untuk mereka
- Komentar dengan visibilitas eksternal
- Bukti, form, dan approval sesuai peran

Klasifikasi task:

- Internal
- Kolaborasi eksternal
- Terbatas
- Rahasia

Komentar dan dokumen dapat dibatasi untuk semua peserta, internal PLN saja, atau approver saja.

Akses eksternal dapat dibatasi berdasarkan organisasi, kontrak, masa aktif, dan scope. Pencabutan akun tidak menghapus histori. Task tetap dimiliki organisasi/unit, bukan akun individu.

## 14. Platform

### 14.1 Web

Fokus web:

- Administrasi organisasi, pengguna, role, dan scope
- Konfigurasi template, workflow, SLA, prioritas, dan watermark
- Pembuatan serta distribusi task
- Monitoring lintas unit
- Approval
- Dashboard, laporan, ekspor, dan audit

### 14.2 Mobile native

Fokus mobile:

- Task pribadi, tim, dan unit
- Klaim, penerimaan, dan disposisi
- Update progres dan komentar
- Subtask dan checklist
- Kamera, GPS, timestamp, watermark, dan unggah bukti
- Approval cepat
- Notifikasi internal
- Sinkronisasi offline

Tidak semua fungsi administrasi web perlu disalin ke mobile.

## 15. Offline Mobile

### 15.1 Fitur offline

- Membaca task yang telah tersinkron
- Membuka instruksi, detail, subtask, dan checklist
- Menulis update dan komentar
- Mengubah progres/status yang diizinkan
- Mengambil foto, GPS, dan bukti
- Mengisi form
- Menyimpan draft penyelesaian

### 15.2 Sinkronisasi

- Antrean sinkron otomatis
- Status `Tersimpan`, `Menunggu Sinkron`, dan `Gagal`
- Retry manual
- Idempotency untuk mencegah aktivitas/unggahan ganda
- Timestamp aktivitas asli dipertahankan
- Konflik ditampilkan kepada pengguna

Internet tetap diperlukan untuk mengambil data baru, approval final, perubahan assignment/SLA/persyaratan, dan administrasi organisasi.

## 16. Notifikasi Internal

Kanal MVP hanya di dalam aplikasi:

- Notification center
- Badge belum dibaca
- Toast untuk kejadian langsung
- Inbox dan filter notifikasi
- Tautan langsung ke objek terkait

Pemicu utama:

- Task baru
- Assignment, disposisi, klaim, atau pengalihan
- `@mention`, komentar, atau balasan
- Permintaan revisi atau bukti
- Mendekati atau melanggar SLA
- Pengajuan dan hasil approval
- Deadline dan task berulang
- Perubahan penting task

Pengguna dapat mengatur notifikasi nonkritis. Notifikasi SLA kritis tidak dapat dimatikan. Email, WhatsApp, Teams, dan SMS tidak termasuk scope awal.

## 17. Dashboard

### 17.1 Dashboard Saya

- Task aktif dan hari ini
- Mendekati atau melewati deadline
- Menunggu tindakan
- Update progres yang jatuh tempo
- Bukti belum lengkap
- Subtask pribadi
- Notifikasi terbaru
- Status sinkronisasi offline

### 17.2 Dashboard Tim/Unit

- Task belum memiliki PIC
- Distribusi status dan prioritas
- Task kritis
- Mendekati atau melanggar SLA
- Beban kerja anggota
- Task tanpa update terbaru
- Kendala yang dilaporkan
- Approval tertunda
- Distribusi internal dan vendor

### 17.3 Dashboard Manajemen

- Pekerjaan aktif dan selesai
- Penyelesaian tepat waktu
- Kepatuhan SLA
- Tren task masuk dan selesai
- Backlog serta task kritis
- Unit dengan backlog tinggi
- Waktu respons dan penyelesaian
- Jenis pekerjaan dominan
- Peta pekerjaan berdasarkan wilayah
- Drill-down sesuai hierarki organisasi dinamis

### 17.4 Dashboard Approval

- Daftar menunggu approval
- Prioritas dan usia pengajuan
- Bukti yang harus diperiksa
- Riwayat revisi
- SLA approval
- Aksi setujui, revisi, atau tolak

## 18. Laporan

Laporan awal:

- Rekap task
- Kepatuhan SLA
- Beban dan distribusi pekerjaan
- Produktivitas tim/unit
- Riwayat progres
- Bukti pekerjaan
- Approval dan revisi
- Task berulang
- Kinerja vendor
- Audit trail
- Rekap kategori, unit, wilayah, periode, dan prioritas

Output dapat berupa tampilan web, PDF, Excel, atau CSV. Filter dapat disimpan. KPI bersifat configurable per unit; jumlah task selesai tidak boleh menjadi satu-satunya ukuran kinerja individu karena kompleksitas pekerjaan berbeda.

## 19. Audit, Keamanan, dan Tata Kelola

- Seluruh query dibatasi berdasarkan role dan scope.
- Data eksternal dibatasi ke task yang dibagikan.
- Audit trail bersifat immutable untuk aktivitas sistem dan tindakan penting.
- Perubahan deadline, PIC, owner, scope, prioritas, SLA, bukti, approval, serta peserta menyimpan nilai sebelum/sesudah, actor, waktu, dan alasan jika diwajibkan.
- File dan media tersimpan privat; akses menggunakan otorisasi sementara.
- Data dilindungi saat transit dan saat tersimpan sesuai kebijakan PLN.
- Kebijakan retensi, backup, pemulihan, arsip, dan penghapusan harus ditetapkan sebelum produksi.
- Ekspor dan pembacaan data sensitif dapat diaudit.
- Akun, sesi, dan perangkat mengikuti kebijakan keamanan organisasi.

## 20. Scope Awal yang Direkomendasikan

### Termasuk

- Organisasi dinamis dan scoped authorization
- Task manual, template, terjadwal, dan berulang
- Assignment individu, tim, dan unit
- Owner, kolaborator, observer, approver, dan subtask
- Timeline, komentar, mention, lampiran, dan audit
- Bukti configurable
- Kamera langsung dengan GPS, timestamp, dan watermark configurable
- Dukungan penyimpanan seluruh jenis file secara aman
- Approval opsional dan bertingkat sederhana
- SLA, kalender, eskalasi, dan prioritas manual/terhitung
- Web operasional/admin
- Mobile native dengan fitur lapangan offline
- Notifikasi internal
- Empat dashboard utama dan laporan dasar
- Akses terbatas pengguna eksternal

### Ditunda sampai kebutuhan terbukti

- Dependency graph dan relasi formal antartask
- Kanal notifikasi eksternal
- Workflow paralel atau expression engine kompleks
- AI untuk prediksi atau rekomendasi
- Integrasi sistem PLN tertentu
- Penilaian kinerja otomatis berbasis AI
- Preview seluruh format file

## 21. Acceptance Criteria Tingkat Produk

1. Admin dapat membentuk hierarki unit dinamis tanpa perubahan kode.
2. Pengguna hanya dapat melihat dan bertindak pada task sesuai role dan scope aktif.
3. Task dapat ditugaskan kepada unit, tim, atau individu lalu memiliki satu owner aktif.
4. Task dapat dikerjakan beberapa kolaborator dan memiliki subtask dengan PIC masing-masing.
5. Pembuat task dapat menentukan apakah bukti dan approval diwajibkan.
6. Task tidak dapat selesai ketika subtask, bukti, checklist, atau approval wajib belum terpenuhi.
7. Approval dapat dilewati, dilakukan satu tahap, atau beberapa tahap berurutan.
8. Update, komentar, perubahan status, perubahan assignment, dan approval tampil dalam activity feed yang dapat dibedakan.
9. Aktivitas sistem dan histori tindakan penting tidak dapat diedit atau dihapus.
10. SLA menghitung kalender yang dikonfigurasi serta menghasilkan pengingat dan eskalasi.
11. Prioritas dapat dipilih manual atau dihitung berdasarkan matriks configurable; override tercatat dengan alasan.
12. Mobile dapat menjalankan aktivitas lapangan utama tanpa koneksi lalu menyinkronkannya tanpa duplikasi.
13. Foto tervalidasi hanya dapat diambil dari kamera dan memuat timestamp, GPS, serta watermark sesuai snapshot konfigurasi.
14. File yang tidak dapat dipreview tetap dapat disimpan jika lolos kebijakan keamanan.
15. Pengguna eksternal tidak dapat melihat data internal di luar task dan dokumen yang dibagikan.
16. Dashboard menampilkan tindakan yang perlu dilakukan, bukan hanya statistik.
17. Web dan mobile menampilkan status sinkronisasi, kegagalan, serta tindakan pemulihan secara jelas.

## 22. Keputusan yang Masih Terbuka

- Nama resmi produk
- Unit PLN untuk pilot pertama
- SSO dan identity provider PLN
- Sistem PLN yang perlu diintegrasikan
- Kebutuhan multi-tenant atau satu organisasi
- Teknologi web, backend, mobile, database, dan object storage
- Kebijakan klasifikasi data dan retensi
- Batas ukuran serta tipe file per kategori
- Akurasi GPS minimum dan aturan pengecualian
- Detail tanda tangan digital
- Kebutuhan push notification perangkat
- Target jumlah pengguna, task, media, dan transaksi
- SLA availability, disaster recovery, dan lokasi hosting
- KPI pilot dan definisi keberhasilan

## 23. Alur Utama

```mermaid
flowchart TD
    A[Buat task manual/template/jadwal] --> B[Tentukan penerima, owner, SLA, bukti, approval]
    B --> C[Ditugaskan ke unit, tim, atau individu]
    C --> D[Diterima, diklaim, atau didisposisikan]
    D --> E[Dikerjakan secara kolaboratif]
    E --> F[Update, komentar, subtask, checklist, bukti]
    F --> G{Persyaratan selesai lengkap?}
    G -- Tidak --> E
    G -- Ya --> H{Perlu approval?}
    H -- Tidak --> I[Selesai]
    H -- Ya --> J[Menunggu approval]
    J -- Disetujui --> I
    J -- Revisi --> E
    J -- Ditolak --> K[Ditolak]
```

---

Dokumen ini merangkum keputusan brainstorming. Belum menjadi spesifikasi teknis final atau komitmen scope pengadaan.