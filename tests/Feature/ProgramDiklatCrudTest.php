<?php

namespace Tests\Feature;

use App\Models\ProgramDiklat;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProgramDiklatCrudTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_can_create_update_and_delete_program_diklat(): void
    {
        $admin = User::create([
            'username' => 'diklat-admin',
            'email' => 'diklat-admin@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $createResponse = $this->actingAs($admin)->post('/program-diklat', [
            'nama_diklat' => 'Diklat Dasar',
            'tanggal_mulai' => '2026-05-01',
            'tanggal_selesai' => '2026-05-07',
        ]);

        $createResponse->assertRedirect('/program-diklat');
        $this->assertDatabaseHas('program_diklats', [
            'nama_diklat' => 'Diklat Dasar',
        ]);

        $program = ProgramDiklat::firstOrFail();

        $updateResponse = $this->actingAs($admin)->put('/program-diklat/'.$program->id_diklat, [
            'nama_diklat' => 'Diklat Dasar Update',
            'tanggal_mulai' => '2026-05-02',
            'tanggal_selesai' => '2026-05-08',
        ]);

        $updateResponse->assertRedirect('/program-diklat');
        $this->assertDatabaseHas('program_diklats', [
            'id_diklat' => $program->id_diklat,
            'nama_diklat' => 'Diklat Dasar Update',
        ]);

        $deleteResponse = $this->actingAs($admin)->delete('/program-diklat/'.$program->id_diklat);

        $deleteResponse->assertRedirect('/program-diklat');
        $this->assertDatabaseMissing('program_diklats', [
            'id_diklat' => $program->id_diklat,
        ]);
    }
}
