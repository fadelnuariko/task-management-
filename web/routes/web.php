<?php

use Illuminate\Support\Facades\Route;

Route::view('/account', 'account.index', ['prototype' => config('prototype')])->name('prototype.account');
Route::view('/flows', 'flows.matrix', ['prototype' => config('prototype'), 'flow' => 'catalog'])->name('prototype.flows');
Route::view('/flows/{flow}', 'flows.matrix', ['prototype' => config('prototype')])->name('prototype.flows.show');

Route::get('/demo/error/{code}', function (int $code) {
    abort_unless(in_array($code, [403, 404, 419, 500, 503], true), 404);
    return response()->view('errors.prototype', ['code' => $code], $code);
});

Route::get('/access-state/{state}', function (string $state) {
    abort_unless(in_array($state, ['reassigned', 'revoked'], true), 404);
    return response()->view('errors.access-state', ['state' => $state], $state === 'revoked' ? 403 : 200);
});

Route::view('/', 'welcome', [
    'prototype' => config('prototype'),
])->name('prototype.home');

foreach ([
    '/mobile/login' => ['login', 'prototype.mobile.login'],
    '/mobile/select-scope' => ['scope', 'prototype.mobile.scope'],
    '/mobile' => ['home', 'prototype.mobile'],
    '/mobile/team' => ['team-dashboard', 'prototype.mobile.team'],
    '/mobile/management' => ['management-dashboard', 'prototype.mobile.management'],
    '/mobile/update' => ['update-wizard', 'prototype.mobile.update-wizard'],
    '/mobile/tasks' => ['tasks', 'prototype.mobile.tasks'],
    '/mobile/tasks/{id}/update' => ['update', 'prototype.mobile.task.update'],
    '/mobile/tasks/{id}/work-items' => ['work', 'prototype.mobile.task.work'],
    '/mobile/tasks/{id}/camera' => ['camera', 'prototype.mobile.task.camera'],
    '/mobile/tasks/{id}/files' => ['files', 'prototype.mobile.task.files'],
    '/mobile/tasks/{id}/evidence' => ['evidence', 'prototype.mobile.task.evidence'],
    '/mobile/tasks/{id}/activity' => ['activity', 'prototype.mobile.task.activity'],
    '/mobile/tasks/{id}/sla' => ['sla', 'prototype.mobile.task.sla'],
    '/mobile/tasks/{id}/complete' => ['complete', 'prototype.mobile.task.complete'],
    '/mobile/tasks/{id}' => ['task', 'prototype.mobile.task.show'],
    '/mobile/approvals' => ['approvals', 'prototype.mobile.approvals'],
    '/mobile/approvals/{approval}' => ['approval', 'prototype.mobile.approval.review'],
    '/mobile/notifications' => ['notifications', 'prototype.mobile.notifications'],
    '/mobile/profile' => ['profile', 'prototype.mobile.profile'],
    '/mobile/sync' => ['sync', 'prototype.mobile.sync'],
] as $uri => [$page, $name]) {
    Route::view($uri, 'mobile.flow', [
        'prototype' => config('prototype'),
        'page' => $page,
    ])->name($name);
}

foreach ([
    '/login' => ['entry.login', 'prototype.login'],
    '/select-scope' => ['entry.scope', 'prototype.scope'],
    '/dashboard' => ['dashboard.personal', 'prototype.dashboard'],
    '/dashboard/team' => ['dashboard.team', 'prototype.dashboard.team'],
    '/dashboard/management' => ['dashboard.management', 'prototype.dashboard.management'],
    '/dashboard/approvals' => ['dashboard.approvals', 'prototype.dashboard.approvals'],
    '/approvals' => ['dashboard.approvals', 'prototype.approvals'],
    '/notifications' => ['notifications.index', 'prototype.notifications'],
] as $uri => [$view, $name]) {
    Route::view($uri, $view, ['prototype' => config('prototype')])->name($name);
}

Route::view('/approvals/{approval}', 'dashboard.approval-review', [
    'prototype' => config('prototype'),
])->name('prototype.approval.review');

foreach ([
    '/admin/organization' => 'organization',
    '/admin/users' => 'users',
    '/admin/external-organizations' => 'external',
    '/admin/task-templates' => 'templates',
    '/admin/workflows' => 'workflows',
    '/admin/sla' => 'sla',
    '/admin/priorities' => 'priorities',
    '/admin/evidence-presets' => 'evidence',
    '/admin/governance' => 'governance',
] as $uri => $adminPage) {
    Route::view($uri, 'admin.configuration', ['prototype' => config('prototype'), 'adminPage' => $adminPage])
        ->name('prototype.admin.'.$adminPage);
}

foreach ([
    '/reports' => 'catalog',
    '/reports/tasks' => 'tasks',
    '/reports/sla' => 'sla',
    '/audit' => 'audit',
] as $uri => $reportPage) {
    Route::view($uri, 'reports.workspace', ['prototype' => config('prototype'), 'reportPage' => $reportPage])
        ->name('prototype.reports.'.$reportPage);
}

foreach ([
    '/tasks' => ['tasks.index', 'prototype.tasks'],
    '/tasks/inbox' => ['tasks.inbox', 'prototype.tasks.inbox'],
    '/tasks/create' => ['tasks.create', 'prototype.tasks.create'],
    '/tasks/{id}/activity' => ['tasks.activity', 'prototype.tasks.activity'],
    '/tasks/{id}/work-items' => ['tasks.work-items', 'prototype.tasks.work-items'],
    '/tasks/{id}/evidence' => ['tasks.evidence', 'prototype.tasks.evidence'],
    '/tasks/{id}/sla' => ['tasks.sla', 'prototype.tasks.sla'],
    '/tasks/{id}/complete' => ['tasks.complete', 'prototype.tasks.complete'],
    '/tasks/{id}' => ['tasks.show', 'prototype.tasks.show'],
] as $uri => [$view, $name]) {
    Route::view($uri, $view, ['prototype' => config('prototype')])->name($name);
}
