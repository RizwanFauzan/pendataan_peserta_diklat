<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class UserManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_admin_cannot_delete_currently_logged_in_account(): void
    {
        $admin = User::create([
            'username' => 'admin-self-delete-test',
            'email' => 'admin-self-delete-test@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $response = $this->actingAs($admin)->delete('/users/'.$admin->id);

        $response->assertRedirect('/users');
        $response->assertSessionHas('error', 'Akun yang sedang digunakan tidak dapat dihapus.');
        $this->assertDatabaseHas('users', [
            'id' => $admin->id,
            'email' => 'admin-self-delete-test@example.com',
        ]);
    }

    public function test_admin_can_create_update_and_delete_user_account(): void
    {
        $admin = User::create([
            'username' => 'admin-account-test',
            'email' => 'admin-account-test@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $createResponse = $this->actingAs($admin)->post('/users', [
            'username' => 'akun-baru',
            'email' => 'akun-baru@example.com',
            'role' => 'instruktur',
            'password' => 'secret123',
            'password_confirmation' => 'secret123',
        ]);

        $createResponse->assertRedirect('/users');
        $this->assertDatabaseHas('users', [
            'username' => 'akun-baru',
            'email' => 'akun-baru@example.com',
            'role' => 'instruktur',
        ]);

        $target = User::where('username', 'akun-baru')->firstOrFail();

        $updateResponse = $this->actingAs($admin)->put('/users/'.$target->id, [
            'username' => 'akun-update',
            'email' => 'akun-update@example.com',
            'role' => 'admin',
            'password' => '',
            'password_confirmation' => '',
        ]);

        $updateResponse->assertRedirect('/users');
        $this->assertDatabaseHas('users', [
            'id' => $target->id,
            'username' => 'akun-update',
            'email' => 'akun-update@example.com',
            'role' => 'admin',
        ]);

        $deleteResponse = $this->actingAs($admin)->delete('/users/'.$target->id);

        $deleteResponse->assertRedirect('/users');
        $this->assertDatabaseMissing('users', [
            'id' => $target->id,
        ]);
    }

    public function test_instruktur_cannot_access_user_management_pages(): void
    {
        $instruktur = User::create([
            'username' => 'instruktur-account-test',
            'email' => 'instruktur-account-test@example.com',
            'password' => 'secret123',
            'role' => 'instruktur',
        ]);

        $indexResponse = $this->actingAs($instruktur)->get('/users');
        $indexResponse->assertRedirect('/dashboard');
        $indexResponse->assertSessionHas('error', 'Anda tidak memiliki akses ke halaman tersebut.');

        $programResponse = $this->actingAs($instruktur)->get('/program-diklat');
        $programResponse->assertRedirect('/dashboard');
        $programResponse->assertSessionHas('error', 'Anda tidak memiliki akses ke halaman tersebut.');
    }
}
