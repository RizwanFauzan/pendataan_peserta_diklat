<?php

namespace Tests\Feature;

use App\Models\Instruktur;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class InstrukturCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_update_and_delete_instruktur(): void
    {
        $admin = User::create([
            'username' => 'instruktur-admin',
            'email' => 'instruktur-admin@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $instrukturUser = User::create([
            'username' => 'instruktur-user-1',
            'email' => 'instruktur-user-1@example.com',
            'password' => 'secret123',
            'role' => 'instruktur',
        ]);

        $createResponse = $this->actingAs($admin)->post('/instruktur', [
            'id_user' => $instrukturUser->id,
            'nama_instruktur' => 'Instruktur Satu',
            'email' => 'instruktur-satu@example.com',
            'no_hp' => '081200000001',
            'alamat' => 'Bandung',
        ]);

        $createResponse->assertRedirect('/instruktur');
        $this->assertDatabaseHas('instrukturs', [
            'id_user' => $instrukturUser->id,
            'nama_instruktur' => 'Instruktur Satu',
        ]);

        $instruktur = Instruktur::firstOrFail();

        $updateResponse = $this->actingAs($admin)->put('/instruktur/'.$instruktur->id_instruktur, [
            'id_user' => $instrukturUser->id,
            'nama_instruktur' => 'Instruktur Satu Update',
            'email' => 'instruktur-satu-update@example.com',
            'no_hp' => '081200000002',
            'alamat' => 'Cimahi',
        ]);

        $updateResponse->assertRedirect('/instruktur');
        $this->assertDatabaseHas('instrukturs', [
            'id_instruktur' => $instruktur->id_instruktur,
            'nama_instruktur' => 'Instruktur Satu Update',
            'alamat' => 'Cimahi',
        ]);

        $deleteResponse = $this->actingAs($admin)->delete('/instruktur/'.$instruktur->id_instruktur);

        $deleteResponse->assertRedirect('/instruktur');
        $this->assertDatabaseMissing('instrukturs', [
            'id_instruktur' => $instruktur->id_instruktur,
        ]);
    }
}
