<?php

namespace Tests\Feature;

use Tests\TestCase;

class MobilePhaseBCFlowTest extends TestCase
{
    public function test_mobile_phase_b_entry_scope_dashboard_and_approval_are_connected(): void
    {
        $routes = [
            'prototype.mobile.login' => ['Masuk prototype', '/mobile/select-scope'],
            'prototype.mobile.scope' => ['Pilih scope kerja', '/mobile'],
            'prototype.mobile' => ['3 tindakan prioritas', '/mobile/tasks'],
            'prototype.mobile.approvals' => ['Approval saya', '/mobile/approvals/APR-001'],
            'prototype.mobile.approval.review' => ['Review approval', '/tasks/TSK-26002'],
            'prototype.mobile.notifications' => ['Notifikasi', '/mobile/tasks/TSK-26002'],
            'prototype.mobile.profile' => ['Profil dan scope', '/mobile/select-scope'],
            'prototype.mobile.team' => ['Dashboard tim', '/mobile/management'],
            'prototype.mobile.management' => ['Dashboard manajemen', '/mobile/team'],
        ];

        foreach ($routes as $name => [$text, $link]) {
            $this->get(route($name, str_contains($name, 'review') ? ['approval' => 'APR-001'] : []))
                ->assertOk()->assertSee($text)->assertSee($link, false)->assertDontSee('href="#"', false);
        }
    }

    public function test_mobile_phase_c_task_flow_is_complete_and_connected(): void
    {
        $routes = [
            'prototype.mobile.tasks' => ['Task lapangan', '/mobile/tasks/TSK-26002'],
            'prototype.mobile.task.show' => ['Perbaikan anomali pemutus tenaga', '/mobile/update?task=TSK-26002'],
            'prototype.mobile.task.update' => ['Update progres', '/mobile/tasks/TSK-26002/evidence'],
            'prototype.mobile.task.work' => ['Subtask dan checklist', '/mobile/tasks/TSK-26002'],
            'prototype.mobile.task.evidence' => ['Bukti lapangan', '/mobile/tasks/TSK-26002/complete'],
            'prototype.mobile.task.activity' => ['Aktivitas task', '/tasks/TSK-26002/activity'],
            'prototype.mobile.task.sla' => ['SLA task', '/tasks/TSK-26002/sla'],
            'prototype.mobile.task.complete' => ['Ajukan penyelesaian', '/mobile/approvals'],
            'prototype.mobile.sync' => ['Sync center', '/mobile/tasks/TSK-26002'],
        ];

        foreach ($routes as $name => [$text, $link]) {
            $params = str_contains($name, 'task.') ? ['id' => 'TSK-26002'] : [];
            $this->get(route($name, $params))->assertOk()->assertSee($text)
                ->assertSee($link, false)->assertDontSee('href="#"', false)
                ->assertSee('data-mobile-shell', false);
        }
    }

    public function test_bottom_update_opens_task_first_wizard(): void
    {
        $this->get(route('prototype.mobile'))
            ->assertSee('href="/mobile/update"', false);

        $this->get(route('prototype.mobile.update-wizard'))
            ->assertOk()->assertSee('Pilih task yang diperbarui')
            ->assertSee('data-update-wizard', false)
            ->assertSee('data-wizard-step="1"', false)
            ->assertSee('data-wizard-step="4"', false)
            ->assertSee('data-wizard-fields="Progres"', false)
            ->assertSee('data-wizard-fields="Status"', false)
            ->assertSee('data-wizard-fields="Catatan"', false)
            ->assertSee('data-wizard-fields="Bukti"', false)
            ->assertSee('data-wizard-attachment', false)
            ->assertSee('Offline ditangani otomatis')
            ->assertDontSee('Simpan ke antrean jika offline')
            ->assertSee('Simpan update');
    }

    public function test_mobile_actions_have_local_simulation_hooks_and_web_handoffs(): void
    {
        $this->get(route('prototype.mobile.task.update', ['id' => 'TSK-26002']))
            ->assertSee('data-mobile-submit', false)->assertSee('data-offline-queue', false);
        $this->get(route('prototype.mobile.task.evidence', ['id' => 'TSK-26002']))
            ->assertSee('capture="environment"', false)->assertSee('data-capture-simulation', false);
        $this->get(route('prototype.mobile.sync'))
            ->assertSee('data-sync-retry', false)->assertSee('Pending action');
        $this->get(route('prototype.mobile.task.show', ['id' => 'TSK-26002']))
            ->assertSee('/tasks/TSK-26002', false)->assertSee('Buka versi web')
            ->assertSee('/mobile/update?task=TSK-26002&amp;type=Progres', false)
            ->assertSee('/mobile/update?task=TSK-26002&amp;type=Status', false)
            ->assertSee('/mobile/update?task=TSK-26002&amp;type=Bukti', false)
            ->assertSee('Belum dapat ajukan selesai')->assertDontSee('>Mulai<', false);
    }
}
