<?php

namespace Tests\Feature;

use Tests\TestCase;

class PhaseDRouteTest extends TestCase
{
    public function test_mobile_list_covers_operational_groups_freshness_and_states(): void
    {
        $r = $this->get(route('prototype.mobile.tasks'));
        foreach (['Task tersinkron','Hari ini','Kritis','Pending action','Terakhir sinkron','Fresh','Empty','Stale cache','Offline','Sync error'] as $text) $r->assertOk()->assertSee($text);
        $r->assertSee('data-mobile-task-filter', false)->assertSee('data-mobile-chip', false);
    }

    public function test_mobile_detail_prioritizes_field_work_and_large_actions(): void
    {
        $r = $this->get(route('prototype.mobile.task.show', ['id'=>'TSK-26002']));
        foreach (['Instruksi kerja','Peserta','Subtask','Checklist','Bukti','Update terakhir','Update progres','Ubah status','Tambah bukti','Belum dapat ajukan selesai'] as $text) $r->assertOk()->assertSee($text);
        $r->assertSee('/mobile/update?task=TSK-26002', false)->assertSee('/mobile/tasks/TSK-26002/files', false);
    }

    public function test_offline_update_covers_full_payload_and_every_sync_state(): void
    {
        $r = $this->get(route('prototype.mobile.task.update', ['id'=>'TSK-26002']));
        foreach (['Update bebas','Structured','Progres','Capaian','Kendala','Rencana','Permintaan bantuan','Lampiran','Lokasi','Save draft lokal','Tersimpan','Menunggu sinkron','Gagal','Retry','Conflict','Idempotency key','Timestamp aktivitas asli'] as $text) $r->assertOk()->assertSee($text);
        $r->assertSee('data-local-draft', false)->assertSee('data-update-state', false);
    }

    public function test_camera_covers_permission_gps_timestamp_watermark_and_exceptions(): void
    {
        $r = $this->get(route('prototype.mobile.task.camera', ['id'=>'TSK-26002']));
        foreach (['Kamera langsung','Tidak mengakses galeri','Penjelasan permission','GPS acquiring','Akurat','Tidak akurat','GPS gagal','Mock-location risk','Timestamp perangkat','Verifikasi server','Logo / unit','ID task','Pengguna','Koordinat','Akurasi','Alamat','Proyek / aset / lokasi','Teks khusus','Foto asli','Versi watermark','Retake','Simpan offline','Kirim','Exception beralasan'] as $text) $r->assertOk()->assertSee($text);
        $r->assertSee('capture="environment"', false)->assertSee('data-gps-state', false)->assertSee('data-camera-state', false);
    }

    public function test_mobile_files_cover_policy_queue_and_security_states(): void
    {
        $r = $this->get(route('prototype.mobile.task.files', ['id'=>'TSK-26002']));
        foreach (['Capture video','Capture audio','Pilih dokumen / file','Tipe diizinkan','Jumlah maksimum','Ukuran maksimum','Keterangan wajib','Queue','Progress','Pause','Retry','Cancel','Scanning','Quarantine','Preview tidak didukung'] as $text) $r->assertOk()->assertSee($text);
        $r->assertSee('data-upload-action', false)->assertSee('data-upload-queue', false);
    }

    public function test_sync_center_has_all_item_types_states_retries_and_safe_conflict_resolution(): void
    {
        $r = $this->get(route('prototype.mobile.sync'));
        foreach (['Online','Offline','Syncing','Update','Komentar','Status','Foto','File','Berhasil','Pending','Gagal','Conflict','Retry item','Retry semua','Versi lokal','Versi server','Pertahankan lokal','Gunakan server','Gabungkan aman','Tidak ada data yang dihapus otomatis'] as $text) $r->assertOk()->assertSee($text);
        $r->assertSee('data-sync-all', false)->assertSee('data-conflict-choice', false);
    }
}
