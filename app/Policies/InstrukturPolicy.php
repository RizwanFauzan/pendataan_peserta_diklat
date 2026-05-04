<?php

namespace App\Policies;

use App\Models\Instruktur;
use App\Models\User;

class InstrukturPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function view(User $user, Instruktur $instruktur): bool
    {
        return $this->viewAny($user);
    }

    public function create(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function update(User $user, Instruktur $instruktur): bool
    {
        return $user->role === 'admin';
    }

    public function delete(User $user, Instruktur $instruktur): bool
    {
        return $user->role === 'admin';
    }
}
