<?php

namespace Tests\Feature;

use Tests\TestCase;

class PrototypeRouteTest extends TestCase
{
    public function test_home_route_uses_shared_prototype_fixture(): void
    {
        $response = $this->get(route('prototype.home'));

        $response->assertOk()
            ->assertViewIs('welcome')
            ->assertViewHas('prototype', fn (array $prototype) => $prototype === config('prototype'));
    }

    public function test_web_foundation_renders_complete_accessible_shell_and_design_system(): void
    {
        $response = $this->get(route('prototype.home'));

        $response->assertOk()
            ->assertSee('Prototype — data tidak disimpan')
            ->assertSee('aria-current="page"', false)
            ->assertSee('data-web-shell', false)
            ->assertSee('data-mobile-drawer', false)
            ->assertSee('data-component="button"', false)
            ->assertSee('data-component="input"', false)
            ->assertSee('data-component="select"', false)
            ->assertSee('data-component="textarea"', false)
            ->assertSee('data-component="checkbox"', false)
            ->assertSee('data-component="radio"', false)
            ->assertSee('data-component="switch"', false)
            ->assertSee('data-component="badge"', false)
            ->assertSee('data-component="avatar"', false)
            ->assertSee('data-component="card"', false)
            ->assertSee('data-component="alert"', false)
            ->assertSee('data-component="tabs"', false)
            ->assertSee('data-component="tooltip"', false)
            ->assertSee('data-component="dropdown"', false)
            ->assertSee('data-component="modal"', false)
            ->assertSee('data-component="drawer"', false)
            ->assertSee('data-component="toast"', false)
            ->assertSee('data-component="pagination"', false)
            ->assertSee('data-component="skeleton"', false)
            ->assertSee('data-component="empty-state"', false);

        foreach (['Draft', 'Ditugaskan', 'Dikerjakan', 'Menunggu Approval', 'Perlu Revisi', 'Selesai', 'Ditolak', 'Ditunda', 'Terhambat', 'Terlambat', 'Dibatalkan'] as $status) {
            $response->assertSee($status);
        }

        foreach (['Kritis', 'Tinggi', 'Sedang', 'Rendah'] as $priority) {
            $response->assertSee($priority);
        }
    }

    public function test_foundation_uses_google_material_symbols_instead_of_emoji_icons(): void
    {
        foreach ([route('prototype.home'), route('prototype.mobile')] as $url) {
            $response = $this->get($url);

            $response->assertOk()
                ->assertSee('fonts.googleapis.com/css2?family=Material+Symbols+Rounded', false)
                ->assertSee('material-symbols-rounded', false)
                ->assertDontSee('🔔', false)
                ->assertDontSee('☰', false);
        }
    }

    public function test_forwarded_https_generates_secure_vite_asset_urls(): void
    {
        $response = $this->withHeaders([
            'X-Forwarded-Proto' => 'https',
            'X-Forwarded-Host' => 'prototype.example.com',
            'X-Forwarded-Port' => '443',
        ])->get('/');

        $response->assertOk()
            ->assertSee('https://prototype.example.com/build/assets/', false)
            ->assertDontSee('http://prototype.example.com/build/assets/', false);
    }

    public function test_mobile_foundation_renders_operational_shell_and_all_sync_states(): void
    {
        $response = $this->get(route('prototype.mobile'));

        $response->assertOk()
            ->assertViewIs('mobile.flow')
            ->assertSee('data-mobile-shell', false)
            ->assertSee('data-bottom-navigation', false)
            ->assertSee('Beranda')
            ->assertSee('Task')
            ->assertSee('Update')
            ->assertSee('Notifikasi')
            ->assertSee('Profil')
            ->assertSee('Online')
            ->assertSee('Pusat sinkronisasi')
            ->assertSee('/mobile/sync', false)
            ->assertDontSee('href="#"', false);
    }
}
