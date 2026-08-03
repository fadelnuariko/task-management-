<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <title>{{ $title ?? 'Advanced Task Management PLN' }}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400,0,0&display=swap" rel="stylesheet">
    @vite(['resources/css/app.css', 'resources/js/app.js'])
</head>
<body class="prototype-body" @if(request('demo_state')) data-global-demo-state="{{request('demo_state')}}" @endif>
<a class="skip-link" href="#main-content">Lewati ke konten</a>
<div class="prototype-banner" role="status">Prototype — data tidak disimpan</div>
<div class="app-shell" data-web-shell>
    <aside class="sidebar" aria-label="Navigasi utama">
        <div class="brand"><span class="brand-mark material-symbols-rounded" aria-hidden="true">bolt</span><span><strong>PLN Task</strong><small>Enterprise Workspace</small></span></div>
        <nav class="sidebar-nav" aria-label="Menu aplikasi">
            <p class="nav-label">Workspace</p>
            <a href="/dashboard" @if(request()->is('dashboard')) aria-current="page" @endif>Dashboard Saya</a><a href="/dashboard/team" @if(request()->is('dashboard/team')) aria-current="page" @endif>Dashboard Tim</a><a href="/dashboard/management" @if(request()->is('dashboard/management')) aria-current="page" @endif>Manajemen</a><a href="/dashboard/approvals" @if(request()->is('dashboard/approvals') || request()->is('approvals*')) aria-current="page" @endif>Approval</a><a href="/tasks" @if(request()->is('tasks*')) aria-current="page" @endif>Task</a><a href="/notifications" @if(request()->is('notifications')) aria-current="page" @endif>Notifikasi</a>
            <p class="nav-label">Pengelolaan</p>
            <a href="/admin/organization" @if(request()->is('admin/organization') || request()->is('admin/users') || request()->is('admin/external-organizations')) aria-current="page" @endif>Organisasi</a><a href="/admin/task-templates" @if(request()->is('admin/task-templates') || request()->is('admin/workflows')) aria-current="page" @endif>Template</a><a href="/admin/sla" @if(request()->is('admin/sla') || request()->is('admin/priorities')) aria-current="page" @endif>SLA & Prioritas</a><a href="/admin/governance" @if(request()->is('admin/evidence-presets') || request()->is('admin/governance')) aria-current="page" @endif>Tata Kelola</a>
            <p class="nav-label">Insight</p>
            <a href="/reports" @if(request()->is('reports*')) aria-current="page" @endif>Laporan</a><a href="/audit" @if(request()->is('audit')) aria-current="page" @endif>Audit Trail</a><a href="/flows" @if(request()->is('flows*')) aria-current="page" @endif>Alur E2E</a><a href="/mobile"><span class="material-symbols-rounded" aria-hidden="true">smartphone</span>Mobile view</a>
        </nav>
        <a class="sidebar-footer" href="/account" @if(request()->is('account')) aria-current="page" @endif><span class="avatar">RP</span><span><strong>Raka Pratama</strong><small>Pelaksana · Area Barat</small></span></a>
    </aside>

    <div class="app-main">
        <header class="topbar">
            <button class="icon-button mobile-menu" type="button" data-drawer-open aria-controls="mobile-drawer" aria-expanded="false" aria-label="Buka navigasi"><span class="material-symbols-rounded" aria-hidden="true">menu</span></button>
            <label class="search"><span class="sr-only">Cari</span><input type="search" placeholder="Cari tugas, unit, atau pengguna…"></label>
            <button class="scope-button" type="button" aria-label="Cakupan aktif: Area Barat">Area Barat <span class="material-symbols-rounded" aria-hidden="true">expand_more</span></button>
            <button class="icon-button" type="button" aria-label="Notifikasi, 5 belum dibaca" aria-expanded="false" data-notification-trigger><span class="material-symbols-rounded" aria-hidden="true">notifications</span><span class="notification-dot" data-topbar-unread>5</span></button>
            <a class="avatar" href="/account" aria-label="Buka akun Raka Pratama">RP</a>
            <aside class="notification-dropdown" data-notification-dropdown hidden aria-label="Notifikasi terbaru"><header><div><b>Notifikasi baru</b><small>5 belum dibaca</small></div><button class="text-button" data-dropdown-mark-read>Tandai dibaca</button></header><a href="/tasks/TSK-26002/sla"><span class="material-symbols-rounded" aria-hidden="true">warning</span><span><b>SLA mencapai 90%</b><small>TSK-26002 · 2 menit</small></span></a><a href="/approvals/APR-001"><span class="material-symbols-rounded" aria-hidden="true">approval</span><span><b>Persetujuan menunggu</b><small>APR-001 · 8 menit</small></span></a><a href="/tasks/TSK-26001"><span class="material-symbols-rounded" aria-hidden="true">assignment_ind</span><span><b>Penugasan baru</b><small>TSK-26001 · 24 menit</small></span></a><footer><a href="/notifications">Lihat semua notifikasi <span class="material-symbols-rounded" aria-hidden="true">arrow_forward</span></a></footer></aside>
        </header>
        <main id="main-content" class="content">{{ $slot }}</main>
        @if(request('demo_state'))
        <section class="global-demo-state" data-demo-state-overlay aria-live="polite"><span class="material-symbols-rounded">{{request('demo_state')==='loading'?'hourglass_top':(request('demo_state')==='empty'?'inbox':(request('demo_state')==='offline'?'cloud_off':(request('demo_state')==='unauthorized'?'lock':'error')))}}</span><div><b>{{ucfirst(request('demo_state'))}}</b><small>Global prototype state · query repeatable</small></div><a href="{{request()->url()}}">Tutup</a></section>
        @endif
    </div>
</div>

<div id="mobile-drawer" class="drawer-backdrop" data-mobile-drawer data-component="drawer" hidden>
    <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Navigasi mobile">
        <div class="drawer-head"><strong>PLN Task</strong><button class="icon-button" data-drawer-close aria-label="Tutup navigasi"><span class="material-symbols-rounded" aria-hidden="true">close</span></button></div>
        <nav aria-label="Menu aplikasi mobile"><a href="/account" @if(request()->is('account')) aria-current="page" @endif>Akun saya</a><a href="/dashboard" @if(request()->is('dashboard')) aria-current="page" @endif>Dashboard Saya</a><a href="/dashboard/team" @if(request()->is('dashboard/team')) aria-current="page" @endif>Dashboard Tim</a><a href="/dashboard/management" @if(request()->is('dashboard/management')) aria-current="page" @endif>Manajemen</a><a href="/dashboard/approvals" @if(request()->is('dashboard/approvals') || request()->is('approvals*')) aria-current="page" @endif>Approval</a><a href="/tasks" @if(request()->is('tasks*')) aria-current="page" @endif>Task</a><a href="/notifications" @if(request()->is('notifications')) aria-current="page" @endif>Notifikasi</a><a href="/admin/organization" @if(request()->is('admin/*')) aria-current="page" @endif>Administrasi</a><a href="/reports" @if(request()->is('reports*')) aria-current="page" @endif>Laporan</a><a href="/audit" @if(request()->is('audit')) aria-current="page" @endif>Audit Trail</a><a href="/flows" @if(request()->is('flows*')) aria-current="page" @endif>Alur E2E</a><a href="/mobile"><span class="material-symbols-rounded" aria-hidden="true">smartphone</span>Mobile view</a></nav>
    </aside>
</div>
@if(request('qa'))
<aside class="qa-state-switcher" aria-label="Developer state switcher"><div><span class="material-symbols-rounded">bug_report</span><span><b>Developer state switcher</b><small>Prototype QA only</small></span></div><nav>@foreach(['normal','loading','empty','error','offline','unauthorized'] as $state)<a href="{{request()->url()}}{{ $state==='normal'?'?qa=1':'?qa=1&demo_state='.$state }}" @if(request('demo_state','normal')===$state) aria-current="true" @endif>{{ucfirst($state)}}</a>@endforeach</nav><button class="icon-button" data-qa-close aria-label="Tutup state switcher"><span class="material-symbols-rounded">close</span></button></aside>
@endif
<div class="toast" data-component="toast" role="status" hidden><strong>Simulasi berhasil</strong><span>Perubahan tidak disimpan.</span></div>
<div class="notification-live-toast" data-notification-toast role="status" hidden><span class="material-symbols-rounded">notifications_active</span><div><b>Notifikasi baru</b><span>SLA task TSK-26002 mencapai 90%.</span></div><a href="/tasks/TSK-26002/sla">Buka</a><button aria-label="Tutup" data-close-notification-toast><span class="material-symbols-rounded">close</span></button></div>
</body>
</html>
