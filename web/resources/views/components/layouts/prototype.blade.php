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
<body class="prototype-body">
<a class="skip-link" href="#main-content">Lewati ke konten</a>
<div class="prototype-banner" role="status">Prototype — data tidak disimpan</div>
<div class="app-shell" data-web-shell>
    <aside class="sidebar" aria-label="Navigasi utama">
        <div class="brand"><span class="brand-mark material-symbols-rounded" aria-hidden="true">bolt</span><span><strong>PLN Task</strong><small>Enterprise Workspace</small></span></div>
        <nav class="sidebar-nav">
            <p class="nav-label">Workspace</p>
            <a href="/" aria-current="page">Dashboard</a><a href="#components">Task</a><a href="#statuses">Approval</a><a href="#mobile-preview">Notifikasi</a>
            <p class="nav-label">Pengelolaan</p>
            <a href="#components">Organisasi</a><a href="#components">Template</a><a href="#components">SLA & Prioritas</a>
            <p class="nav-label">Insight</p>
            <a href="#components">Laporan</a><a href="#components">Audit Trail</a>
        </nav>
        <div class="sidebar-footer"><span class="avatar">RP</span><span><strong>Raka Pratama</strong><small>Pelaksana · Area Barat</small></span></div>
    </aside>

    <div class="app-main">
        <header class="topbar">
            <button class="icon-button mobile-menu" type="button" data-drawer-open aria-controls="mobile-drawer" aria-expanded="false" aria-label="Buka navigasi"><span class="material-symbols-rounded" aria-hidden="true">menu</span></button>
            <label class="search"><span class="sr-only">Cari</span><input type="search" placeholder="Cari task, unit, atau pengguna…"></label>
            <button class="scope-button" type="button">Area Barat <span class="material-symbols-rounded" aria-hidden="true">expand_more</span></button>
            <button class="icon-button" type="button" aria-label="Notifikasi, 3 belum dibaca"><span class="material-symbols-rounded" aria-hidden="true">notifications</span><span class="notification-dot">3</span></button>
            <span class="avatar">RP</span>
        </header>
        <main id="main-content" class="content">{{ $slot }}</main>
    </div>
</div>

<div id="mobile-drawer" class="drawer-backdrop" data-mobile-drawer data-component="drawer" hidden>
    <aside class="drawer-panel" role="dialog" aria-modal="true" aria-label="Navigasi mobile">
        <div class="drawer-head"><strong>PLN Task</strong><button class="icon-button" data-drawer-close aria-label="Tutup navigasi"><span class="material-symbols-rounded" aria-hidden="true">close</span></button></div>
        <nav><a href="/" aria-current="page">Dashboard</a><a href="#components">Task</a><a href="#statuses">Approval</a><a href="#mobile-preview">Notifikasi</a><a href="#components">Administrasi</a></nav>
    </aside>
</div>
<div class="toast" data-component="toast" role="status" hidden><strong>Simulasi berhasil</strong><span>Perubahan tidak disimpan.</span></div>
</body>
</html>
