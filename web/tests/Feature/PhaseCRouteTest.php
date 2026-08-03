<?php

namespace Tests\Feature;

use Tests\TestCase;

class PhaseCRouteTest extends TestCase
{
    public function test_task_list_is_complete_and_responsive(): void
    {
        $r = $this->get(route('prototype.tasks'));
        foreach (['Saya','Tim','Unit','Dibuat saya','Dipantau','Filter tersimpan','Status','Jenis','Prioritas','Penanggung jawab','SLA','Persetujuan','Bukti','Vendor','Periode','data-desktop-table','data-mobile-cards','Memuat','Kosong','Galat','Cache offline','Tanpa akses'] as $text) $r->assertOk()->assertSee($text, false);
    }

    public function test_inbox_supports_every_assignment_action_and_reason_dialog(): void
    {
        $r = $this->get(route('prototype.tasks.inbox'));
        foreach (['Terima','Klaim','Disposisi','Tolak / Kembalikan','Alihkan','Delegasi sementara','Owner aktif','Alasan wajib','data-assignment-dialog'] as $text) $r->assertOk()->assertSee($text, false);
    }

    public function test_create_task_covers_the_full_prd_configuration(): void
    {
        $r = $this->get(route('prototype.tasks.create'));
        foreach (['Manual','Template','Judul','Deskripsi','Tujuan','Output','Individu','Tim','Unit','Owner','Koordinator','Kolaborator','Observer','Wilayah','Proyek','Aset','Kontrak','Lokasi','Manual','Terhitung','Hybrid','Override','Berulang','Kalender SLA','Eskalasi','Bukti','Tanpa approval','Approval tunggal','Approval bertingkat','Klasifikasi','Live preview','Draft','Validasi','Loading','Error'] as $text) $r->assertOk()->assertSee($text);
    }

    public function test_task_overview_has_identity_context_progress_and_lifecycle_actions(): void
    {
        $r = $this->get(route('prototype.tasks.show', 'TSK-26002'));
        foreach (['TSK-26002','Menunggu Approval','Tinggi','SLA','Owner','Target','Internal','Tujuan','Output','Deskripsi','Peserta','Progres','Deadline','Checklist','Subtask','Bukti','Approval','Overdue','Blocked','Paused','External','Offline pending','data-sticky-task-action'] as $text) $r->assertOk()->assertSee($text, false);
    }

    public function test_activity_supports_structured_updates_threads_visibility_and_immutable_system_events(): void
    {
        $r = $this->get(route('prototype.tasks.activity', 'TSK-26002'));
        foreach (['Update pekerjaan','Komentar','Aktivitas sistem','Progres','Capaian','Kendala','Rencana berikutnya','Permintaan bantuan','Reply','@mention','Attachment','Reaction','Keputusan','Semua peserta','Internal PLN','Approver','Diedit','Tidak dapat diedit atau dihapus','Filter aktivitas'] as $text) $r->assertOk()->assertSee($text);
    }

    public function test_work_items_are_ordered_and_explain_completion_blockers(): void
    {
        $r = $this->get(route('prototype.tasks.work-items', 'TSK-26002'));
        foreach (['Urutan','PIC','Kolaborator','Status','Deadline','Prioritas','Bukti','Approval','Tambah subtask','Edit','Reorder','Checklist wajib','Checklist opsional','Manual','Otomatis','Berbobot','Task induk belum dapat selesai','Tanpa dependency graph'] as $text) $r->assertOk()->assertSee($text);
    }

    public function test_evidence_covers_formats_metadata_security_and_review_states(): void
    {
        $r = $this->get(route('prototype.tasks.evidence', 'TSK-26002'));
        foreach (['Kelengkapan bukti','Foto','Video','Audio','PDF','Dokumen','Spreadsheet','Arsip','Form','Tanda tangan','File teknis','Tidak dapat dipreview','Pengunggah','Waktu','Lokasi','Ukuran','Hash','Visibilitas','Uploading','Scanning','Aman','Karantina','Gagal','Retry','Minta bukti tambahan','Tolak bukti','Alasan wajib'] as $text) $r->assertOk()->assertSee($text);
    }

    public function test_sla_has_full_timeline_calendar_escalation_and_audit_values(): void
    {
        $r = $this->get(route('prototype.tasks.sla', 'TSK-26002'));
        foreach (['Penerimaan','Respons','Mulai','Update','Selesai','Approval','Revisi','Kalender kerja','24×7','Pause','Resume','75%','90%','100%','120%','Target eskalasi','Deadline','Owner','PIC','Prioritas','SLA','Scope','Persyaratan','Sebelum','Sesudah','Actor','Timestamp','Alasan'] as $text) $r->assertOk()->assertSee($text);
    }

    public function test_phase_c_navigation_and_simulation_hooks_are_connected(): void
    {
        foreach (['prototype.tasks', 'prototype.tasks.inbox', 'prototype.tasks.create'] as $route) {
            $this->get(route($route))->assertOk()->assertDontSee('href="#"', false);
        }

        $this->get(route('prototype.tasks'))
            ->assertSee('data-task-filter', false)->assertSee('data-bulk-select-all', false)
            ->assertSee('data-sort-tasks', false)->assertSee('data-saved-filter', false);
        $this->get(route('prototype.tasks.inbox'))
            ->assertSee('data-reason-confirm', false)->assertSee('data-assignment-feedback', false);
        $this->get(route('prototype.tasks.create'))
            ->assertSee('data-segment-group', false)->assertSee('data-task-preview', false);
        $this->get(route('prototype.tasks.activity', 'TSK-26002'))
            ->assertSee('data-activity-filter', false)->assertSee('data-composer-mode', false);
    }

    public function test_completion_supports_blockers_direct_and_approval_modes(): void
    {
        $r = $this->get(route('prototype.tasks.complete', 'TSK-26002'));
        foreach (['Ringkasan persyaratan','Subtask','Checklist','Bukti','Approval','Blocker','Langsung selesai','Ajukan approval','Konfirmasi','Hasil simulasi'] as $text) $r->assertOk()->assertSee($text);
    }
}
