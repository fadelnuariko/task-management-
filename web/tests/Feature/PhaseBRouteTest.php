<?php

namespace Tests\Feature;

use Tests\TestCase;

class PhaseBRouteTest extends TestCase
{
    public function test_login_is_a_credential_free_demo_entry_with_all_personas_and_states(): void
    {
        $response = $this->get(route('prototype.login'));

        $response->assertOk()->assertViewIs('entry.login')
            ->assertSee('Login internal PLN')->assertSee('Stakeholder eksternal')
            ->assertSee('Tidak meminta atau menyimpan kredensial nyata');

        foreach (['Pelaksana', 'Koordinator', 'Approver', 'Manajemen', 'Admin', 'Vendor'] as $persona) {
            $response->assertSee($persona);
        }

        foreach (['data-state="invalid"', 'data-state="locked"', 'data-state="loading"', 'Bantuan akses'] as $state) {
            $response->assertSee($state, false);
        }
    }

    public function test_login_personas_follow_the_scope_selection_flow_and_tabs_are_operable(): void
    {
        $response = $this->get(route('prototype.login'));

        $response->assertOk()
            ->assertSee('data-persona-type="internal"', false)
            ->assertSee('data-persona-type="external"', false)
            ->assertSee('data-entry-tab="internal"', false)
            ->assertSee('data-entry-tab="external"', false)
            ->assertSee('/select-scope?persona=pelaksana', false)
            ->assertSee('/select-scope?persona=vendor', false);
    }

    public function test_scope_selector_explains_dynamic_hierarchy_roles_and_access_states(): void
    {
        $response = $this->get(route('prototype.scope'));

        $response->assertOk()->assertViewIs('entry.scope')
            ->assertSee('Organisasi / Unit / Tim / Assignment')
            ->assertSee('Role aktif')->assertSee('Berlaku sampai')
            ->assertSee('Satu scope')->assertSee('Banyak scope')
            ->assertSee('Akses kedaluwarsa')->assertSee('data-scope-tree', false);
    }

    public function test_personal_dashboard_covers_prd_operational_signals(): void
    {
        $response = $this->get(route('prototype.dashboard'));

        foreach (['Task aktif', 'Jatuh tempo hari ini', 'Terlambat', 'Menunggu tindakan', 'Mendekati SLA', 'Bukti belum lengkap', 'Update progres jatuh tempo', 'Subtask pribadi', 'Aktivitas terbaru', 'Sinkronisasi', 'Perbarui task'] as $content) {
            $response->assertOk()->assertSee($content);
        }

        $response->assertSee('3 tindakan prioritas hari ini')->assertSee('/mobile/update', false);
    }

    public function test_team_dashboard_covers_distribution_workload_risk_and_filters(): void
    {
        $response = $this->get(route('prototype.dashboard.team'));

        foreach (['Task tanpa PIC', 'Distribusi pekerjaan', 'Prioritas', 'Task kritis', 'SLA risk', 'Beban kerja anggota', 'Tanpa update terbaru', 'Kendala', 'Approval tertunda', 'Internal / vendor', 'Unit', 'Tim', 'Periode', 'Kategori'] as $content) {
            $response->assertOk()->assertSee($content);
        }

        $response->assertSee('data-dashboard-filter', false)->assertSee('data-dashboard-reset', false);
    }

    public function test_management_dashboard_covers_all_prd_metrics_and_accessible_map(): void
    {
        $response = $this->get(route('prototype.dashboard.management'));

        foreach (['Total aktif', 'Total selesai', 'Ketepatan waktu', 'Kepatuhan SLA', 'Task masuk vs selesai', 'Backlog', 'Task kritis', 'Unit berisiko', 'Waktu respons', 'Waktu penyelesaian', 'Jenis pekerjaan dominan', 'Drill-down organisasi'] as $content) {
            $response->assertOk()->assertSee($content);
        }

        $response->assertSee('aria-label="Peta wilayah statis"', false);
        $response->assertSee('Kesehatan operasional')->assertSee('data-map-list-toggle', false);
    }

    public function test_approval_dashboard_covers_queue_evidence_revision_and_review(): void
    {
        $response = $this->get(route('prototype.dashboard.approvals'));

        foreach (['Antrean persetujuan', 'Prioritas', 'Diajukan', 'Sisa SLA', 'Bukti', 'Aktivitas persetujuan terbaru', 'Review'] as $content) {
            $response->assertOk()->assertSee($content);
        }

        $response->assertSee(route('prototype.approval.review', ['approval' => 'APR-001']), false)
            ->assertSee('data-approval-search', false)->assertSee('data-approval-filter', false)
            ->assertSee('data-approval-sort', false)->assertSee('data-approval-row', false);
    }

    public function test_approval_review_is_a_real_detail_destination(): void
    {
        $this->get(route('prototype.approval.review', ['approval' => 'APR-001']))
            ->assertOk()->assertViewIs('dashboard.approval-review')
            ->assertSee('APR-001')->assertSee('Bukti pekerjaan')
            ->assertSee('Timeline pekerjaan')->assertSee('Kembali ke antrean');
    }
}
