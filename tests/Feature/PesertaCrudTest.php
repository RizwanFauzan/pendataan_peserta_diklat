<?php

namespace Tests\Feature;

use App\Models\Peserta;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PesertaCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_update_and_delete_peserta(): void
    {
        $admin = User::create([
            'username' => 'peserta-admin',
            'email' => 'peserta-admin@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $createResponse = $this->actingAs($admin)->post('/peserta', [
            'nama_peserta' => 'Peserta Satu',
            'email' => 'peserta1@example.com',
            'no_hp' => '081111111111',
            'alamat' => 'Bandung',
            'instansi' => 'SMK 1',
        ]);

        $createResponse->assertRedirect('/peserta');
        $this->assertDatabaseHas('pesertas', [
            'nama_peserta' => 'Peserta Satu',
            'email' => 'peserta1@example.com',
        ]);

        $peserta = Peserta::firstOrFail();

        $updateResponse = $this->actingAs($admin)->put('/peserta/'.$peserta->id_peserta, [
            'nama_peserta' => 'Peserta Satu Update',
            'email' => 'peserta1-update@example.com',
            'no_hp' => '082222222222',
            'alamat' => 'Cimahi',
            'instansi' => 'SMK 2',
        ]);

        $updateResponse->assertRedirect('/peserta');
        $this->assertDatabaseHas('pesertas', [
            'id_peserta' => $peserta->id_peserta,
            'nama_peserta' => 'Peserta Satu Update',
            'email' => 'peserta1-update@example.com',
        ]);

        $deleteResponse = $this->actingAs($admin)->delete('/peserta/'.$peserta->id_peserta);

        $deleteResponse->assertRedirect('/peserta');
        $this->assertDatabaseMissing('pesertas', [
            'id_peserta' => $peserta->id_peserta,
        ]);
    }
}
