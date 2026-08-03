<?php

namespace Tests\Feature;

use Tests\TestCase;

class PhaseIRouteTest extends TestCase
{
    public function test_account_covers_identity_access_preferences_and_sessions(): void
    {
        $r=$this->get('/account')->assertOk()->assertViewIs('account.index');
        foreach(['Akun saya','Raka Pratama','Membership','Role','Scope','Masa akses','Preferensi notifikasi','Perangkat dan sesi','Sesi saat ini','Cabut sesi','Simulasi'] as $text) $r->assertSee($text);
        $r->assertSee('data-account-preference',false)->assertSee('data-revoke-session',false)->assertDontSee('href="#"',false);
    }

    public function test_localized_error_pages_are_branded_and_safe(): void
    {
        foreach ([403=>'Akses tidak diizinkan',404=>'Halaman tidak ditemukan',419=>'Sesi telah berakhir',500=>'Layanan sedang bermasalah',503=>'Pemeliharaan terjadwal'] as $code=>$text) {
            $this->get('/demo/error/'.$code)->assertStatus($code)->assertSee($text)->assertSee('Kembali ke dashboard')->assertDontSee('Stack trace')->assertDontSee('SQLSTATE');
        }
    }

    public function test_reassigned_and_revoked_access_states_disclose_no_sensitive_data(): void
    {
        $this->get('/access-state/reassigned')->assertOk()->assertSee('Task sudah dialihkan')->assertSee('ownership baru')->assertDontSee('nomor telepon');
        $this->get('/access-state/revoked')->assertStatus(403)->assertSee('Akses sudah dicabut')->assertSee('Hubungi administrator')->assertDontSee('detail task sensitif');
    }

    public function test_qa_state_switcher_is_local_only_and_query_repeatable(): void
    {
        $this->get('/dashboard?qa=1')->assertOk()->assertSee('Developer state switcher')->assertSee('Normal')->assertSee('Offline')->assertSee('Unauthorized');
        $this->get('/dashboard')->assertOk()->assertDontSee('Developer state switcher');
        foreach(['loading','empty','error','offline','unauthorized'] as $state) $this->get('/dashboard?demo_state='.$state)->assertOk()->assertSee('data-global-demo-state="'.$state.'"',false);
    }
}
