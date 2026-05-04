<?php

namespace App\Policies;

use App\Models\ProgramDiklat;
use App\Models\User;

class ProgramDiklatPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function view(User $user, ProgramDiklat $programDiklat): bool
    {
        return $this->viewAny($user);
    }

    public function create(User $user): bool
    {
        return $user->role === 'admin';
    }

    public function update(User $user, ProgramDiklat $programDiklat): bool
    {
        return $user->role === 'admin';
    }

    public function delete(User $user, ProgramDiklat $programDiklat): bool
    {
        return $user->role === 'admin';
    }
}
