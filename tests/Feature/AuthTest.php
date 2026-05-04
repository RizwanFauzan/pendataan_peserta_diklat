<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_page_is_accessible_for_guest(): void
    {
        $response = $this->get('/login');

        $response->assertOk();
    }

    public function test_user_can_login_with_valid_credentials(): void
    {
        $user = User::create([
            'username' => 'auth-admin',
            'email' => 'auth-admin@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $response = $this->post('/login', [
            'username' => 'auth-admin',
            'password' => 'secret123',
        ]);

        $response->assertRedirect('/dashboard');
        $this->assertAuthenticatedAs($user);
    }

    public function test_user_cannot_login_with_invalid_credentials(): void
    {
        User::create([
            'username' => 'auth-user',
            'email' => 'auth-user@example.com',
            'password' => 'secret123',
            'role' => 'instruktur',
        ]);

        $response = $this->from('/login')->post('/login', [
            'username' => 'auth-user',
            'password' => 'wrong-password',
        ]);

        $response->assertRedirect('/login');
        $response->assertSessionHasErrors('login');
        $this->assertGuest();
    }

    public function test_authenticated_user_can_logout(): void
    {
        $user = User::create([
            'username' => 'logout-user',
            'email' => 'logout-user@example.com',
            'password' => 'secret123',
            'role' => 'admin',
        ]);

        $response = $this->actingAs($user)->post('/logout');

        $response->assertRedirect('/login');
        $this->assertGuest();
    }
}
