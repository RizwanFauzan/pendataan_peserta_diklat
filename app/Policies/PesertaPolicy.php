<?php

namespace App\Policies;

use App\Models\Peserta;
use App\Models\User;

class PesertaPolicy
{
    public function viewAny(User $user): bool
    {
        return in_array($user->role, ['admin', 'instruktur'], true);
    }

    public function view(User $user, Peserta $peserta): bool
    {
        return $this->viewAny($user);
    }

    public function create(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function update(User $user, Peserta $peserta): bool
    {
        return $user->role === 'admin';
    }

    public function delete(User $user, Peserta $peserta): bool
    {
        return $user->role === 'admin';
    }
}
