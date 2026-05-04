<?php

namespace Tests\Feature;

use App\Models\Instruktur;
use App\Models\PenempatanPeserta;
use App\Models\Peserta;
use App\Models\ProgramDiklat;
use App\Models\User;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class PenempatanValidationTest extends TestCase
{
    use RefreshDatabase;

    public function test_cannot_create_duplicate_penempatan_for_same_peserta_even_in_different_diklat(): void
    {
        $admin = User::create([
            'username' => 'admin-validate',
            'email' => 'admin-validate@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $instrukturUser = User::create([
            'username' => 'instruktur-validate',
            'email' => 'instruktur-validate@example.com',
            'password' => 'secret123',
            'role' => 'instruktur',
        ]);

        $instruktur = Instruktur::create([
            'id_user' => $instrukturUser->id,
            'nama_instruktur' => 'Instruktur Validasi',
            'email' => 'instruktur-validate@example.com',
            'no_hp' => '081234567800',
            'alamat' => 'Bandung',
        ]);

        $peserta = Peserta::create([
            'nama_peserta' => 'Peserta Validasi',
            'email' => 'peserta-validate@example.com',
            'no_hp' => '081234567801',
            'alamat' => 'Cimahi',
            'instansi' => 'SMK Test',
        ]);

        $diklat = ProgramDiklat::create([
            'nama_diklat' => 'Diklat Uji',
            'tanggal_mulai' => '2026-04-01',
            'tanggal_selesai' => '2026-04-10',
        ]);

        $diklatKedua = ProgramDiklat::create([
            'nama_diklat' => 'Diklat Uji Kedua',
            'tanggal_mulai' => '2026-05-01',
            'tanggal_selesai' => '2026-05-10',
        ]);

        $first = $this->actingAs($admin)->post('/penempatan', [
            'id_peserta' => $peserta->id_peserta,
            'id_diklat' => $diklat->id_diklat,
            'id_instruktur' => $instruktur->id_instruktur,
        ]);

        $first->assertRedirect('/penempatan');
        $this->assertDatabaseCount('penempatan_pesertas', 1);

        $second = $this->actingAs($admin)->post('/penempatan', [
            'id_peserta' => $peserta->id_peserta,
            'id_diklat' => $diklatKedua->id_diklat,
            'id_instruktur' => $instruktur->id_instruktur,
        ]);

        $second->assertSessionHasErrors('id_peserta');
        $this->assertDatabaseCount('penempatan_pesertas', 1);
        $this->assertSame(1, PenempatanPeserta::count());
    }

    public function test_create_form_hides_peserta_that_has_been_placed(): void
    {
        $admin = User::create([
            'username' => 'admin-placed-check',
            'email' => 'admin-placed-check@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $instrukturUser = User::create([
            'username' => 'instruktur-placed-check',
            'email' => 'instruktur-placed-check@example.com',
            'password' => 'secret123',
            'role' => 'instruktur',
        ]);

        $instruktur = Instruktur::create([
            'id_user' => $instrukturUser->id,
            'nama_instruktur' => 'Instruktur Check',
            'email' => 'instruktur-placed-check@example.com',
            'no_hp' => '081234561111',
            'alamat' => 'Bandung',
        ]);

        $diklat = ProgramDiklat::create([
            'nama_diklat' => 'Diklat Check',
            'tanggal_mulai' => '2026-06-01',
            'tanggal_selesai' => '2026-06-10',
        ]);

        $pesertaSudahDitempatkan = Peserta::create([
            'nama_peserta' => 'Peserta Sudah Ditempatkan',
            'email' => 'peserta-placed@example.com',
            'no_hp' => '081234562222',
            'alamat' => 'Cimahi',
            'instansi' => 'SMK A',
        ]);

        $pesertaMasihTersedia = Peserta::create([
            'nama_peserta' => 'Peserta Masih Tersedia',
            'email' => 'peserta-available@example.com',
            'no_hp' => '081234563333',
            'alamat' => 'Bandung',
            'instansi' => 'SMK B',
        ]);

        PenempatanPeserta::create([
            'id_peserta' => $pesertaSudahDitempatkan->id_peserta,
            'id_diklat' => $diklat->id_diklat,
            'id_instruktur' => $instruktur->id_instruktur,
        ]);

        $response = $this->actingAs($admin)->get('/penempatan/create');

        $response->assertOk();
        $response->assertDontSee('Peserta Sudah Ditempatkan');
        $response->assertSee('Peserta Masih Tersedia');
    }

    public function test_database_enforces_unique_peserta_for_penempatan(): void
    {
        $instrukturUser = User::create([
            'username' => 'instruktur-db-unique',
            'email' => 'instruktur-db-unique@example.com',
            'password' => 'secret123',
            'role' => 'instruktur',
        ]);

        $instruktur = Instruktur::create([
            'id_user' => $instrukturUser->id,
            'nama_instruktur' => 'Instruktur DB Unique',
            'email' => 'instruktur-db-unique@example.com',
            'no_hp' => '081234564444',
            'alamat' => 'Bandung',
        ]);

        $peserta = Peserta::create([
            'nama_peserta' => 'Peserta DB Unique',
            'email' => 'peserta-db-unique@example.com',
            'no_hp' => '081234565555',
            'alamat' => 'Bandung',
            'instansi' => 'SMK C',
        ]);

        $diklatPertama = ProgramDiklat::create([
            'nama_diklat' => 'Diklat DB Unique 1',
            'tanggal_mulai' => '2026-07-01',
            'tanggal_selesai' => '2026-07-10',
        ]);

        $diklatKedua = ProgramDiklat::create([
            'nama_diklat' => 'Diklat DB Unique 2',
            'tanggal_mulai' => '2026-08-01',
            'tanggal_selesai' => '2026-08-10',
        ]);

        PenempatanPeserta::create([
            'id_peserta' => $peserta->id_peserta,
            'id_diklat' => $diklatPertama->id_diklat,
            'id_instruktur' => $instruktur->id_instruktur,
        ]);

        $this->expectException(QueryException::class);

        PenempatanPeserta::create([
            'id_peserta' => $peserta->id_peserta,
            'id_diklat' => $diklatKedua->id_diklat,
            'id_instruktur' => $instruktur->id_instruktur,
        ]);
    }
}
