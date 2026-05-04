<?php

namespace Tests\Feature;

use App\Models\ProgramDiklat;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProgramDiklatValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_cannot_create_program_diklat_if_end_date_before_start_date(): void
    {
        $admin = User::create([
            'username' => 'admin-date-validation',
            'email' => 'admin-date-validation@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $response = $this->actingAs($admin)->post('/program-diklat', [
            'nama_diklat' => 'Diklat Invalid Date',
            'tanggal_mulai' => '2026-06-10',
            'tanggal_selesai' => '2026-06-01',
        ]);

        $response->assertSessionHasErrors('tanggal_selesai');
        $this->assertDatabaseMissing('program_diklats', [
            'nama_diklat' => 'Diklat Invalid Date',
        ]);
        $this->assertSame(0, ProgramDiklat::count());
    }
}
