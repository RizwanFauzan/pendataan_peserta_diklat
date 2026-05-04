<?php

namespace Tests\Feature;

use App\Models\Peserta;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AccessControlTest extends TestCase
{
    use RefreshDatabase;

    public function test_instruktur_cannot_access_admin_create_route(): void
    {
        $instruktur = User::create([
            'username' => 'instruktur-test',
            'email' => 'instruktur-test@example.com',
            'password' => 'secret123',
            'role' => 'instruktur',
        ]);

        $response = $this->actingAs($instruktur)->get('/peserta/create');

        $response->assertRedirect('/dashboard');
        $response->assertSessionHas('error', 'Anda tidak memiliki akses ke halaman tersebut.');
    }

    public function test_admin_can_access_admin_create_route(): void
    {
        $admin = User::create([
            'username' => 'admin-test',
            'email' => 'admin-test@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $response = $this->actingAs($admin)->get('/peserta/create');

        $response->assertOk();
    }

    public function test_instruktur_cannot_create_peserta_and_gets_error_notification(): void
    {
        $instruktur = User::create([
            'username' => 'instruktur-write-test',
            'email' => 'instruktur-write-test@example.com',
            'password' => 'secret123',
            'role' => 'instruktur',
        ]);

        $response = $this->actingAs($instruktur)->post('/peserta', [
            'nama_peserta' => 'Akses Ditolak',
            'email' => 'blocked@example.com',
            'no_hp' => '081000000000',
            'alamat' => 'Bandung',
            'instansi' => 'SMK Blokir',
        ]);

        $response->assertRedirect('/dashboard');
        $response->assertSessionHas('error', 'Anda tidak memiliki akses ke halaman tersebut.');
        $this->assertDatabaseCount('pesertas', 0);
        $this->assertSame(0, Peserta::count());
    }
}
