<?php

namespace App\Providers;

use App\Models\Peserta;
use App\Models\PenempatanPeserta;
use App\Models\ProgramDiklat;
use App\Models\Instruktur;
use App\Models\User;
use App\Policies\InstrukturPolicy;
use App\Policies\PenempatanPesertaPolicy;
use App\Policies\ProgramDiklatPolicy;
use App\Policies\PesertaPolicy;
use App\Policies\UserPolicy;
use Illuminate\Pagination\Paginator;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Gate::policy(Peserta::class, PesertaPolicy::class);
        Gate::policy(PenempatanPeserta::class, PenempatanPesertaPolicy::class);
        Gate::policy(ProgramDiklat::class, ProgramDiklatPolicy::class);
        Gate::policy(Instruktur::class, InstrukturPolicy::class);
        Gate::policy(User::class, UserPolicy::class);

        Paginator::useBootstrapFive();
    }
}
