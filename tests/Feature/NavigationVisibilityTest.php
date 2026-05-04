<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class NavigationVisibilityTest extends TestCase
{
    use RefreshDatabase;

    public function test_instruktur_dashboard_shows_limited_navigation_menu(): void
    {
        $instruktur = User::create([
            'username' => 'instruktur-nav-test',
            'email' => 'instruktur-nav-test@example.com',
            'password' => 'secret123',
            'role' => 'instruktur',
        ]);

        $response = $this->actingAs($instruktur)->get('/dashboard');

        $response->assertOk();
        $response->assertSee('Dashboard');
        $response->assertSee('Peserta');
        $response->assertSee('Laporan');
        $response->assertDontSee('Kelola Akun');
        $response->assertDontSee('Program Diklat');
        $response->assertDontSee('Instruktur');
        $response->assertDontSee('Penempatan');
    }
}
