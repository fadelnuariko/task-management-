<?php

namespace Tests\Feature;

use Tests\TestCase;

class PhaseERouteTest extends TestCase
{
    public function test_approval_list_has_complete_filters_states_table_and_mobile_cards(): void
    {
        $r = $this->get(route('prototype.approvals'));

        foreach (['Antrean persetujuan','Menunggu','Terlambat','Direvisi','Selesai','Prioritas','SLA','Unit','Pengaju','Tahap approval','Desktop table','Mobile cards'] as $text) {
            $r->assertOk()->assertSee($text);
        }

        $r->assertSee('data-approval-search', false)
            ->assertSee('data-approval-status', false)
            ->assertSee('data-approval-unit', false)
            ->assertSee('data-approval-requester', false)
            ->assertSee('data-approval-stage', false)
            ->assertSee('data-approval-row', false)
            ->assertSee('/approvals/APR-001', false)
            ->assertDontSee('href="#"', false);
    }

    public function test_approval_review_has_task_result_requirements_evidence_timeline_and_prior_decisions(): void
    {
        $r = $this->get(route('prototype.approval.review', ['approval' => 'APR-001']));

        foreach (['Ringkasan task','Hasil pekerjaan','Checklist persyaratan','Bukti pekerjaan','Metadata foto','Timeline pekerjaan','Revisi terdahulu','APR-001','TSK-26002'] as $text) {
            $r->assertOk()->assertSee($text);
        }

        foreach (['Setujui','Minta revisi','Minta bukti','Tolak','Alasan keputusan'] as $text) {
            $r->assertSee($text);
        }
    }

    public function test_approval_review_covers_single_multilevel_delegation_and_sla_states(): void
    {
        $r = $this->get(route('prototype.approval.review', ['approval' => 'APR-001']));

        foreach (['Approval bertingkat','Tahap 1 dari 2','Approval tunggal','Delegated approver','Sari Wulandari','Dimas Aditya','SLA approval','45 menit','Escalation'] as $text) {
            $r->assertOk()->assertSee($text);
        }

        $r->assertSee('data-approval-decision', false)
            ->assertSee('data-approval-reason', false)
            ->assertSee('data-approval-confirm', false)
            ->assertSee('data-delegation-state', false);
    }

    public function test_mobile_approval_list_and_review_are_operational(): void
    {
        $this->get(route('prototype.mobile.approvals'))
            ->assertOk()->assertSee('Menunggu')->assertSee('Terlambat')
            ->assertSee('Direvisi')->assertSee('Selesai')
            ->assertSee('/mobile/approvals/APR-001', false);

        $this->get(route('prototype.mobile.approval.review', ['approval' => 'APR-001']))
            ->assertOk()->assertSee('Checklist persyaratan')
            ->assertSee('Minta bukti')->assertSee('Tahap 1 dari 2')
            ->assertSee('data-mobile-approval-decision', false);
    }
}
