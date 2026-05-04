<?php

namespace Database\Seeders;

use App\Models\Peserta;
use Illuminate\Database\Seeder;

class PesertaSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $pesertas = [
            [
                'nama_peserta' => 'Andi Pratama',
                'email' => 'andi.pratama@example.com',
                'no_hp' => '081300000001',
                'alamat' => 'Bandung',
                'instansi' => 'SMKN 1 Bandung',
            ],
            [
                'nama_peserta' => 'Budi Santoso',
                'email' => 'budi.santoso@example.com',
                'no_hp' => '081300000002',
                'alamat' => 'Cimahi',
                'instansi' => 'SMKN 2 Cimahi',
            ],
            [
                'nama_peserta' => 'Citra Lestari',
                'email' => 'citra.lestari@example.com',
                'no_hp' => '081300000003',
                'alamat' => 'Garut',
                'instansi' => 'SMKN 1 Garut',
            ],
            [
                'nama_peserta' => 'Dewi Anggraini',
                'email' => 'dewi.anggraini@example.com',
                'no_hp' => '081300000004',
                'alamat' => 'Sumedang',
                'instansi' => 'SMKN 1 Sumedang',
            ],
        ];

        foreach ($pesertas as $item) {
            Peserta::updateOrCreate(
                ['email' => $item['email']],
                $item
            );
        }
    }
}
