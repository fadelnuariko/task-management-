<?php

namespace Tests\Feature;

use Tests\TestCase;

class PhaseHRouteTest extends TestCase
{
    public function test_report_catalog_is_complete_filterable_and_exportable(): void
    {
        $r=$this->get('/reports')->assertOk()->assertViewIs('reports.workspace');
        foreach(['Pusat laporan','Rekap task','Kepatuhan SLA','Beban kerja','Produktivitas tim/unit','Riwayat progres','Bukti pekerjaan','Approval dan revisi','Task berulang','Kinerja vendor','Audit trail','Kategori','Unit','Wilayah','Periode','Prioritas','Status','Saved filter','Scheduled internal report','PDF','Excel','CSV'] as $text) $r->assertSee($text);
        $r->assertSee('data-report-card',false)->assertSee('data-report-search',false)->assertSee('data-report-export',false)->assertDontSee('href="#"',false);
    }

    public function test_operational_report_has_summary_charts_drilldown_breakdowns_and_states(): void
    {
        $r=$this->get('/reports/tasks')->assertOk();
        foreach(['Laporan operasional','Ringkasan kinerja','Task masuk vs selesai','Status 142 task periode ini','Kategori pekerjaan','Kinerja unit','Prioritas','Kepatuhan SLA','Rincian task'] as $text) $r->assertSee($text);
        $r->assertSee('data-report-chart',false)->assertSee('data-report-table',false)->assertDontSee('data-report-demo-state',false);
        $qa=$this->get('/reports/tasks?qa=1')->assertOk();
        foreach(['Kosong','Memuat','Galat','Tanpa akses'] as $text) $qa->assertSee($text);
        $qa->assertSee('data-report-state',false);
    }

    public function test_sla_report_is_balanced_and_avoids_misleading_individual_ranking(): void
    {
        $r=$this->get('/reports/sla')->assertOk();
        foreach(['Laporan SLA','Kepatuhan SLA','Waktu respons','Waktu penyelesaian','Waktu approval','Active time','Paused time','Alasan breach','Perbandingan unit dan vendor','kompleksitas pekerjaan','Tidak menggunakan ranking individu'] as $text) $r->assertSee($text);
    }

    public function test_audit_is_immutable_scoped_masked_and_detailed(): void
    {
        $r=$this->get('/audit')->assertOk();
        foreach(['Audit trail','Actor','Objek','Event','Unit','Waktu','Sensitivity','Before','After','Timestamp','Reason','Device / source','Immutable','Scoped','Masked'] as $text) $r->assertSee($text);
        $r->assertSee('data-audit-row',false)->assertSee('data-audit-detail',false)->assertDontSee('Edit event')->assertDontSee('Hapus event');
    }

    public function test_phase_h_backlog_is_browser_verified(): void
    {
        $backlog=file_get_contents(base_path('../backlog_prototype.md'));
        $phase=explode('# Fase I',explode('# Fase H',$backlog,2)[1],2)[0];

        $this->assertStringNotContainsString('- [ ]', $phase);
        $this->assertStringContainsString('browser-verified melalui Cloudflare Tunnel', $phase);
    }
}
