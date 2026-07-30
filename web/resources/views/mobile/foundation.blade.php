<!DOCTYPE html>
<html lang="id">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Mobile Foundation · PLN Task</title><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,400,0,0&display=swap" rel="stylesheet">@vite(['resources/css/app.css','resources/js/app.js'])</head>
<body class="mobile-body">
<div class="mobile-prototype" data-mobile-shell>
    <div class="prototype-banner" role="status">Prototype — data tidak disimpan</div>
    <header class="mobile-header"><div><small>Selamat pagi</small><h1>Raka Pratama</h1></div><button class="icon-button" aria-label="Notifikasi"><span class="material-symbols-rounded" aria-hidden="true">notifications</span><span class="notification-dot">3</span></button></header>
    <section class="connection-card" aria-label="Status koneksi"><span class="connection online"><span class="material-symbols-rounded" aria-hidden="true">wifi</span> Online</span><span>Terakhir sinkron 08.42 WIB</span></section>
    <main class="mobile-content">
        <section class="hero-card"><p>Ringkasan pekerjaan</p><h2>5 task perlu perhatian</h2><div class="hero-stats"><span><strong>2</strong>Kritis</span><span><strong>2</strong>SLA risk</span><span><strong>1</strong>Pending sync</span></div></section>
        <section><div class="section-heading"><h2>Status sinkronisasi</h2><button class="text-button" data-sync-demo>Lihat demo</button></div><div class="sync-grid"><button class="sync-state active" data-sync="online"><strong>Online</strong><span>Semua tersinkron</span></button><button class="sync-state" data-sync="offline"><strong>Offline</strong><span>3 item menunggu</span></button><button class="sync-state" data-sync="syncing"><strong>Menyinkronkan</strong><span>2 dari 3 item</span></button><button class="sync-state" data-sync="failed"><strong>Sinkronisasi gagal</strong><span>Perlu retry</span></button></div></section>
        <section><div class="section-heading"><h2>Task prioritas</h2><a href="#">Lihat semua</a></div><article class="mobile-task"><span class="priority critical">Kritis</span><h3>Safety briefing pekerjaan ketinggian</h3><p>TSK-26005 · Hari ini, 10.00 WIB</p><div class="progress"><span style="width:75%"></span></div><button class="primary-button sticky-demo" data-demo-action>Update progres</button></article></section>
    </main>
    <nav class="bottom-nav" data-bottom-navigation aria-label="Navigasi bawah"><a href="#" aria-current="page"><span class="material-symbols-rounded" aria-hidden="true">home</span>Beranda</a><a href="#"><span class="material-symbols-rounded" aria-hidden="true">task_alt</span>Task</a><a class="bottom-primary" href="#"><span class="material-symbols-rounded" aria-hidden="true">add</span>Update</a><a href="#"><span class="material-symbols-rounded" aria-hidden="true">notifications</span>Notifikasi</a><a href="#"><span class="material-symbols-rounded" aria-hidden="true">account_circle</span>Profil</a></nav>
</div>
</body></html>
