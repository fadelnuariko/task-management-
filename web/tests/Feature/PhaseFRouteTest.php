<?php

namespace Tests\Feature;

use Tests\TestCase;

class PhaseFRouteTest extends TestCase
{
    public function test_notification_center_has_unread_filters_deep_links_and_states(): void
    {
        $r = $this->get(route('prototype.notifications'));

        foreach (['Pusat tindakan','Belum dibaca','Tandai semua dibaca','Assignment','Mention','Komentar','Bukti','SLA','Approval','Jadwal','Perubahan penting','Belum ada hasil','Gagal memuat'] as $text) {
            $r->assertOk()->assertSee($text);
        }

        $r->assertSee('data-notification-row', false)
            ->assertSee('data-notification-filter', false)
            ->assertSee('data-mark-all-read', false)
            ->assertSee('/tasks/TSK-26002', false)
            ->assertSee('/approvals/APR-001', false)
            ->assertDontSee('href="#"', false);
    }

    public function test_preferences_protect_critical_sla_and_explain_push_as_future(): void
    {
        $r = $this->get(route('prototype.notifications'));

        foreach (['Preferensi notifikasi','Assignment baru','Komentar dan mention','Bukti dan approval','Jadwal','SLA kritis','Tidak dapat dimatikan','Fitur lanjutan','Push notification','Belum aktif pada prototype'] as $text) {
            $r->assertOk()->assertSee($text);
        }

        $r->assertSee('data-notification-preference', false)
            ->assertSee('data-critical-preference', false)
            ->assertSee('disabled', false);
    }

    public function test_topbar_dropdown_and_realtime_toast_surfaces_exist(): void
    {
        $r = $this->get(route('prototype.notifications'));

        $r->assertSee('data-notification-trigger', false)
            ->assertSee('data-notification-dropdown', false)
            ->assertSee('data-notification-toast', false)
            ->assertSee('Notifikasi baru')->assertSee('Lihat semua notifikasi');
    }

    public function test_mobile_notification_center_is_complete_and_operational(): void
    {
        $r = $this->get(route('prototype.mobile.notifications'));

        foreach (['Notifikasi','belum dibaca','Tandai semua dibaca','SLA','Approval','Assignment','Mention','Push notification','Fitur lanjutan'] as $text) {
            $r->assertOk()->assertSee($text);
        }

        $r->assertSee('data-mobile-notification-row', false)
            ->assertSee('data-mobile-notification-filter', false)
            ->assertSee('/mobile/tasks/TSK-26002', false)
            ->assertSee('/mobile/approvals/APR-001', false);
    }
}
