<?php

namespace App\Policies;

use App\Models\PenempatanPeserta;
use App\Models\User;

class PenempatanPesertaPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function view(User $user, PenempatanPeserta $penempatanPeserta): bool
    {
        return $this->viewAny($user);
    }

    public function create(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function update(User $user, PenempatanPeserta $penempatanPeserta): bool
    {
        return $user->role === 'admin';
    }

    public function delete(User $user, PenempatanPeserta $penempatanPeserta): bool
    {
        return $user->role === 'admin';
    }
}
