<?php

return [
    'organizations' => [
        ['id' => 'org-pln', 'name' => 'PLN', 'type' => 'internal'],
    ],
    'units' => [
        ['id' => 'unit-distribusi', 'organization_id' => 'org-pln', 'parent_id' => null, 'name' => 'Unit Distribusi'],
        ['id' => 'unit-area-barat', 'organization_id' => 'org-pln', 'parent_id' => 'unit-distribusi', 'name' => 'Area Barat'],
    ],
    'teams' => [
        ['id' => 'team-operasi', 'name' => 'Tim Operasi Lapangan', 'unit_ids' => ['unit-area-barat']],
    ],
    'users' => [
        ['id' => 'user-raka', 'name' => 'Raka Pratama', 'type' => 'internal', 'unit_id' => 'unit-area-barat'],
        ['id' => 'user-sari', 'name' => 'Sari Wulandari', 'type' => 'internal', 'unit_id' => 'unit-distribusi'],
        ['id' => 'user-bima', 'name' => 'Bima Santoso', 'type' => 'external', 'vendor_id' => 'vendor-nusantara'],
    ],
    'vendors' => [
        ['id' => 'vendor-nusantara', 'name' => 'PT Mitra Energi Nusantara', 'access_until' => '2026-12-31'],
    ],
    'tasks' => [
        ['id' => 'TSK-26001', 'title' => 'Inspeksi rutin panel distribusi', 'category' => 'preventif', 'status' => 'dikerjakan', 'priority' => 'sedang', 'owner_id' => 'user-raka', 'evidence' => 'required', 'approval' => 'single', 'sla_state' => 'safe'],
        ['id' => 'TSK-26002', 'title' => 'Perbaikan anomali pemutus tenaga', 'category' => 'korektif', 'status' => 'menunggu_approval', 'priority' => 'tinggi', 'owner_id' => 'user-raka', 'evidence' => 'required', 'approval' => 'multi', 'sla_state' => 'risk'],
        ['id' => 'TSK-26003', 'title' => 'Rekap tindak lanjut rapat operasi', 'category' => 'administratif', 'status' => 'selesai', 'priority' => 'rendah', 'owner_id' => 'user-sari', 'evidence' => 'none', 'approval' => 'none', 'sla_state' => 'met'],
        ['id' => 'TSK-26004', 'title' => 'Persiapan peningkatan kapasitas gardu', 'category' => 'proyek', 'status' => 'ditugaskan', 'priority' => 'sedang', 'owner_id' => 'user-sari', 'evidence' => 'completion', 'approval' => 'single', 'sla_state' => 'safe'],
        ['id' => 'TSK-26005', 'title' => 'Safety briefing pekerjaan ketinggian', 'category' => 'k3', 'status' => 'terlambat', 'priority' => 'kritis', 'owner_id' => 'user-raka', 'evidence' => 'required', 'approval' => 'single', 'sla_state' => 'breached'],
        ['id' => 'TSK-26006', 'title' => 'Pemulihan suplai pascagangguan', 'category' => 'darurat', 'status' => 'dikerjakan', 'priority' => 'kritis', 'owner_id' => 'user-raka', 'evidence' => 'required', 'approval' => 'none', 'sla_state' => 'risk'],
        ['id' => 'TSK-26007', 'title' => 'Penggantian terminasi kabel oleh mitra', 'category' => 'vendor', 'status' => 'dikerjakan', 'priority' => 'tinggi', 'owner_id' => 'user-bima', 'evidence' => 'required', 'approval' => 'multi', 'sla_state' => 'safe', 'sync_state' => 'pending'],
    ],
    'subtasks' => [
        ['id' => 'SUB-001', 'task_id' => 'TSK-26002', 'title' => 'Identifikasi penyebab', 'owner_id' => 'user-raka', 'status' => 'selesai'],
        ['id' => 'SUB-002', 'task_id' => 'TSK-26002', 'title' => 'Pengujian hasil perbaikan', 'owner_id' => 'user-bima', 'status' => 'dikerjakan'],
    ],
    'comments' => [
        ['id' => 'COM-001', 'task_id' => 'TSK-26002', 'user_id' => 'user-sari', 'visibility' => 'internal', 'body' => 'Pastikan hasil pengujian dilampirkan sebelum approval.'],
    ],
    'updates' => [
        ['id' => 'UPD-001', 'task_id' => 'TSK-26002', 'user_id' => 'user-raka', 'progress' => 75, 'summary' => 'Perbaikan utama selesai, menunggu pengujian akhir.'],
    ],
    'files' => [
        ['id' => 'FILE-001', 'task_id' => 'TSK-26002', 'name' => 'bukti-panel-watermark.jpg', 'type' => 'photo', 'scan_state' => 'safe', 'gps' => '-6.200000, 106.816666'],
    ],
    'approvals' => [
        ['id' => 'APR-001', 'task_id' => 'TSK-26002', 'step' => 1, 'approver_id' => 'user-sari', 'status' => 'pending'],
    ],
    'sla' => [
        ['id' => 'SLA-001', 'task_id' => 'TSK-26002', 'response_due' => '2026-07-30 10:00', 'completion_due' => '2026-07-30 18:00', 'progress' => 90],
    ],
    'notifications' => [
        ['id' => 'NOT-001', 'user_id' => 'user-raka', 'type' => 'sla', 'title' => 'SLA task mendekati batas', 'read' => false, 'task_id' => 'TSK-26002'],
    ],
    'personas' => [
        ['name' => 'Pelaksana', 'slug' => 'pelaksana', 'type' => 'internal', 'icon' => 'engineering', 'user' => 'Raka Pratama', 'destination' => '/dashboard'],
        ['name' => 'Koordinator', 'slug' => 'koordinator', 'type' => 'internal', 'icon' => 'groups', 'user' => 'Sari Wulandari', 'destination' => '/dashboard/team'],
        ['name' => 'Approver', 'slug' => 'approver', 'type' => 'internal', 'icon' => 'approval', 'user' => 'Sari Wulandari', 'destination' => '/dashboard/approvals'],
        ['name' => 'Manajemen', 'slug' => 'manajemen', 'type' => 'internal', 'icon' => 'monitoring', 'user' => 'Dimas Aditya', 'destination' => '/dashboard/management'],
        ['name' => 'Admin', 'slug' => 'admin', 'type' => 'internal', 'icon' => 'admin_panel_settings', 'user' => 'Nadia Putri', 'destination' => '/dashboard/team'],
        ['name' => 'Vendor', 'slug' => 'vendor', 'type' => 'external', 'icon' => 'handyman', 'user' => 'Bima Santoso', 'destination' => '/dashboard'],
    ],
    'scopes' => [
        ['name' => 'Diri sendiri', 'path' => 'PLN / Unit Distribusi / Area Barat / Raka Pratama', 'role' => 'Pelaksana', 'until' => 'Permanen', 'state' => 'active'],
        ['name' => 'Tim Operasi Lapangan', 'path' => 'PLN / Unit Distribusi / Area Barat / Tim Operasi Lapangan', 'role' => 'Koordinator', 'until' => '31 Desember 2026', 'state' => 'active'],
        ['name' => 'Assignment Vendor', 'path' => 'PT Mitra Energi Nusantara / TSK-26007', 'role' => 'Vendor', 'until' => '30 Juli 2026', 'state' => 'expired'],
    ],
    'dashboard' => [
        'personal' => ['active' => 4, 'today' => 2, 'overdue' => 1, 'action' => 2, 'sla_risk' => 2, 'offline' => 1],
        'team' => ['unassigned' => 3, 'critical' => 2, 'sla_risk' => 4, 'stale' => 5, 'blocked' => 2, 'approval' => 3],
        'management' => ['active' => 128, 'completed' => 342, 'on_time' => '91%', 'sla' => '94%', 'response' => '18 menit', 'resolution' => '7,4 jam'],
    ],
];
