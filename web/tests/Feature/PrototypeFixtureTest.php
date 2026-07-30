<?php

namespace Tests\Feature;

use Tests\TestCase;

class PrototypeFixtureTest extends TestCase
{
    public function test_fixture_covers_every_prototype_domain_without_database(): void
    {
        $fixture = config('prototype');

        $this->assertIsArray($fixture);
        $this->assertSame(
            ['organizations', 'units', 'teams', 'users', 'vendors', 'tasks', 'subtasks', 'comments', 'updates', 'files', 'approvals', 'sla', 'notifications', 'personas', 'scopes', 'dashboard'],
            array_keys($fixture),
        );

        foreach ($fixture as $records) {
            $this->assertNotEmpty($records);
        }

        $this->assertSame(
            ['preventif', 'korektif', 'administratif', 'proyek', 'k3', 'darurat', 'vendor'],
            array_values(array_unique(array_column($fixture['tasks'], 'category'))),
        );
    }
}
