<?php

namespace Tests\Feature;

use DOMDocument;
use Tests\TestCase;

class PhaseKVerificationTest extends TestCase
{
    public static function pages(): array
    {
        return [
            '/', '/login', '/select-scope', '/dashboard', '/dashboard/team', '/dashboard/management', '/dashboard/approvals',
            '/tasks', '/tasks/inbox', '/tasks/create', '/tasks/TSK-26002', '/tasks/TSK-26002/activity', '/tasks/TSK-26002/work-items',
            '/tasks/TSK-26002/evidence', '/tasks/TSK-26002/sla', '/tasks/TSK-26002/complete', '/approvals', '/approvals/APR-001',
            '/notifications', '/account', '/reports', '/reports/tasks', '/reports/sla', '/audit', '/flows', '/flows/evidence',
            '/admin/organization', '/admin/users', '/admin/external-organizations', '/admin/task-templates', '/admin/workflows',
            '/admin/sla', '/admin/priorities', '/admin/evidence-presets', '/admin/governance', '/mobile', '/mobile/login',
            '/mobile/select-scope', '/mobile/team', '/mobile/management', '/mobile/tasks', '/mobile/tasks/TSK-26002', '/mobile/update',
            '/mobile/tasks/TSK-26002/update', '/mobile/tasks/TSK-26002/work-items', '/mobile/tasks/TSK-26002/camera',
            '/mobile/tasks/TSK-26002/files', '/mobile/tasks/TSK-26002/evidence', '/mobile/tasks/TSK-26002/activity',
            '/mobile/tasks/TSK-26002/sla', '/mobile/tasks/TSK-26002/complete', '/mobile/approvals', '/mobile/approvals/APR-001',
            '/mobile/notifications', '/mobile/profile', '/mobile/sync',
        ];
    }

    public function test_every_primary_page_is_healthy_structured_and_built(): void
    {
        foreach (self::pages() as $url) {
            $response = $this->get($url)->assertOk()->assertDontSee('href="#"', false);
            $html = $response->getContent();
            $dom = new DOMDocument();
            @$dom->loadHTML($html);
            $this->assertCount(1, $dom->getElementsByTagName('h1'), "$url must have exactly one h1");
            $this->assertCount(1, $dom->getElementsByTagName('main'), "$url must have exactly one main landmark");
            $this->assertStringContainsString('/build/assets/app-', $html, "$url must load built Vite assets");
        }
    }

    public function test_all_internal_links_from_primary_pages_resolve(): void
    {
        $links = [];
        foreach (self::pages() as $url) {
            preg_match_all('/href="(\/[^"#?]*)/', $this->get($url)->getContent(), $matches);
            $links = [...$links, ...$matches[1]];
        }
        foreach (array_unique($links) as $url) {
            $this->assertContains($this->get(html_entity_decode($url))->getStatusCode(), [200, 403], "Dead internal link: $url");
        }
    }

    public function test_navigation_accessibility_and_system_states_are_present(): void
    {
        $shell = $this->get('/dashboard')->assertOk();
        foreach (['id="main-content"', 'aria-label="Navigasi utama"', 'aria-current="page"', 'data-mobile-drawer'] as $hook) {
            $shell->assertSee($hook, false);
        }
        $css = file_get_contents(resource_path('css/app.css'));
        $js = file_get_contents(resource_path('js/app.js'));
        $this->assertStringContainsString(':focus-visible', $css);
        $this->assertStringContainsString('prefers-reduced-motion:reduce', $css);
        $this->assertStringContainsString("event.key === 'Escape'", $js);
        foreach (['loading', 'empty', 'error', 'offline', 'unauthorized'] as $state) {
            $this->get('/dashboard?demo_state='.$state)->assertOk()->assertSee(ucfirst($state));
        }
    }

    public function test_prototype_is_static_and_discloses_non_persistence(): void
    {
        $routes = file_get_contents(base_path('routes/web.php'));
        $fixture = file_get_contents(config_path('prototype.php'));
        $this->assertStringNotContainsString('DB::', $routes);
        $this->assertStringNotContainsString('Model::', $routes);
        $this->assertStringContainsString('tasks', $fixture);
        $this->get('/tasks/create')->assertSee('tidak dipersistenkan');
        $this->get('/mobile/update')->assertSee('Offline ditangani otomatis');
    }
}
