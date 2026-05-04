<?php

namespace Database\Seeders;

use App\Models\ProgramDiklat;
use Illuminate\Database\Seeder;

class ProgramDiklatSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $programs = [
            [
                'nama_diklat' => 'Diklat Dasar PLC',
                'tanggal_mulai' => '2026-04-15',
                'tanggal_selesai' => '2026-04-20',
            ],
            [
                'nama_diklat' => 'Diklat Dasar CNC',
                'tanggal_mulai' => '2026-05-10',
                'tanggal_selesai' => '2026-05-16',
            ],
            [
                'nama_diklat' => 'Diklat IoT untuk Guru Kejuruan',
                'tanggal_mulai' => '2026-06-05',
                'tanggal_selesai' => '2026-06-11',
            ],
        ];

        foreach ($programs as $item) {
            ProgramDiklat::updateOrCreate(
                ['nama_diklat' => $item['nama_diklat']],
                $item
            );
        }
    }
}
