<?php

namespace Database\Seeders;

use App\Models\Instruktur;
use App\Models\User;
use Illuminate\Database\Seeder;

class InstrukturUserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $users = [
            [
                'username' => 'dwi',
                'email' => 'dwi@bbppmpvbmti.local',
                'password' => 'instruktur123',
                'role' => 'instruktur',
                'nama_instruktur' => 'Dwi Saputra',
                'no_hp' => '081234567891',
                'alamat' => 'Bandung',
            ],
            [
                'username' => 'ferry',
                'email' => 'ferry@bbppmpvbmti.local',
                'password' => 'instruktur123',
                'role' => 'instruktur',
                'nama_instruktur' => 'Ferry Prasetyo',
                'no_hp' => '081234567892',
                'alamat' => 'Cimahi',
            ],
        ];

        foreach ($users as $item) {
            $user = User::updateOrCreate(
                ['username' => $item['username']],
                [
                    'email' => $item['email'],
                    'password' => $item['password'],
                    'role' => $item['role'],
                ]
            );

            Instruktur::updateOrCreate(
                ['id_user' => $user->id],
                [
                    'nama_instruktur' => $item['nama_instruktur'],
                    'email' => $item['email'],
                    'no_hp' => $item['no_hp'],
                    'alamat' => $item['alamat'],
                ]
            );
        }
    }
}
