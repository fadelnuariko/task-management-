<?php

namespace Tests\Feature;

use Tests\TestCase;

class PhaseJFlowTest extends TestCase
{
    public static function flows(): array
    {
        return [
            'individual'=>['Task individual tanpa approval',['Login pelaksana','Dashboard','Buka task','Mulai','Update','Checklist','Selesai']],
            'disposition'=>['Task unit dengan disposisi',['Login koordinator','Inbox unit','Terima','Disposisi','Owner aktif','Monitor progres']],
            'collaborative'=>['Task kolaboratif dengan subtask',['Task induk','Kolaborator','Subtask PIC berbeda','Progres induk','Blocker penyelesaian']],
            'evidence'=>['Task bukti wajib',['Persyaratan bukti','Kamera','GPS','Timestamp','Watermark','Pending sync','Synced','Lengkap']],
            'approval'=>['Task approval bertingkat',['Ajukan approval','Revisi tahap 1','Perbaiki pengajuan','Setuju tahap 1','Setuju tahap 2','Selesai']],
            'sla'=>['SLA dan eskalasi',['Mendekati SLA','Reminder','Breached','Eskalasi','Dashboard manajemen','Audit diperbarui']],
            'vendor'=>['Vendor eksternal',['Login vendor','Task dibagikan','Komentar eksternal','Unggah bukti','Konten internal dibatasi']],
            'conflict'=>['Offline conflict',['Mobile offline','Update dan foto','Antrean sync','Conflict','Resolusi','Status akhir']],
            'recurring'=>['Recurring task',['Template dan jadwal','Preview instance','Snapshot sendiri','Histori lama tidak berubah']],
        ];
    }

    public function test_flow_catalog_contains_all_nine_connected_scenarios(): void
    {
        $r=$this->get('/flows')->assertOk()->assertViewIs('flows.matrix')->assertSee('Matriks alur end-to-end');
        foreach(self::flows() as $key=>[$title]) $r->assertSee($title)->assertSee('/flows/'.$key,false);
        $r->assertDontSee('href="#"',false);
    }

    public function test_every_flow_has_complete_linked_steps_and_visual_outcomes(): void
    {
        foreach(self::flows() as $key=>[$title,$steps]) {
            $r=$this->get('/flows/'.$key)->assertOk()->assertSee($title)->assertSee('data-flow-step',false)->assertSee('Hasil akhir jelas');
            foreach($steps as $step) $r->assertSee($step);
            $r->assertDontSee('href="#"',false);
        }
    }

    public function test_every_flow_step_internal_link_resolves(): void
    {
        foreach(self::flows() as $key=>[$title]) {
            $html=$this->get('/flows/'.$key)->getContent();
            preg_match_all('/href="(\/[^"]+)"/',$html,$matches);
            foreach(array_unique($matches[1]) as $url) $this->assertContains($this->get(html_entity_decode($url))->getStatusCode(), [200,403]);
        }
    }
}
