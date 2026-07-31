<?php

namespace Tests\Feature;

use Tests\TestCase;

class PhaseGRouteTest extends TestCase
{
    public static function routes(): array
    {
        return [
            'organization' => ['/admin/organization',['Hierarki organisasi','Berada di bawah','Unit di bawahnya','Tim lintas unit','Struktur besar','Unauthorized','Histori tetap aman']],
            'users' => ['/admin/users',['Pengguna internal dan eksternal','Multiple membership','Subtree','Multi-unit','Expired','Revoked']],
            'external' => ['/admin/external-organizations',['Vendor dan stakeholder','Kontrak','Koordinator','Masa akses','Klasifikasi','ownership organisasi']],
            'templates' => ['/admin/task-templates',['Template task','Metadata','Subtask','Checklist','Preview task','Draft','Published','Archived','Snapshot']],
            'workflows' => ['/admin/workflows',['Workflow approval','Tanpa approval','Satu tahap','Bertingkat','Delegation','Escalation','plain-language','parallel branch']],
            'sla' => ['/admin/sla',['Policy SLA','Respons','Mulai','Update','Selesai','Approval','Revisi','Tertahan','Timezone','24×7','Darurat','threshold']],
            'priorities' => ['/admin/priorities',['Matriks prioritas','Manual','Calculated','Hybrid','Automatic-required','Dampak','Urgensi','Kalkulator rekomendasi','Alasan override']],
            'evidence' => ['/admin/evidence-presets',['Preset bukti','Tipe file','Kamera','GPS','Timestamp','Watermark','Transparansi','Live preview','Desktop','Mobile']],
            'governance' => ['/admin/governance',['Klasifikasi dan retensi','Internal','Kolaborasi Eksternal','Terbatas','Rahasia','Quarantine','Retention','Archive','Deletion','Audit ekspor']],
        ];
    }

    public function test_all_phase_g_routes_render_complete_operational_admin_shell(): void
    {
        foreach (self::routes() as [$uri,$texts]) {
            $response = $this->get($uri)->assertOk()->assertViewIs('admin.configuration');
            foreach ($texts as $text) $response->assertSee($text);
            $response->assertSee('data-admin-action', false)->assertSee('data-admin-state', false)->assertDontSee('href="#"', false);
        }
    }

    public function test_admin_routes_cover_search_edit_preview_and_prototype_states(): void
    {
        $this->get('/admin/organization')->assertSee('data-admin-search', false)->assertSee('data-tree-node', false)->assertSee('data-admin-dialog', false);
        $this->get('/admin/task-templates')->assertSee('data-template-tab', false)->assertSee('data-template-preview', false)->assertSee('data-version-state', false);
        $this->get('/admin/workflows')->assertSee('data-workflow-step', false)->assertSee('data-workflow-preview', false);
        $this->get('/admin/evidence-presets')->assertSee('data-watermark-preview', false)->assertSee('data-preview-device', false);
        $this->get('/admin/priorities')->assertSee('data-priority-calculator', false)->assertSee('data-priority-result', false);
    }
}
