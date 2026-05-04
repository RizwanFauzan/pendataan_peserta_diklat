<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\LaporanController;
use App\Http\Controllers\InstrukturController;
use App\Http\Controllers\PenempatanPesertaController;
use App\Http\Controllers\PesertaController;
use App\Http\Controllers\ProgramDiklatController;
use App\Http\Controllers\UserController;
use App\Services\DashboardService;
use Illuminate\Support\Facades\Route;

// Route untuk halaman utama
Route::get('/', fn () => redirect()->route('login'));

// Route untuk autentikasi
Route::middleware('guest')->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login'])->name('login.post');
});

// Route untuk halaman yang memerlukan autentikasi
Route::middleware(['auth', 'nocache'])->group(function () {
    Route::get('/dashboard', function (DashboardService $dashboardService) {
        $user = request()->user();
        $stats = $dashboardService->buildStats($user);
        $report = $dashboardService->buildReportData($user, 10);

        return view('dashboard', compact('stats', 'report'));
    })->name('dashboard');

    Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

    Route::get('/laporan', [LaporanController::class, 'index'])->name('laporan.index');
    Route::get('/laporan/export-csv', [LaporanController::class, 'exportCsv'])->name('laporan.export.csv');

    Route::resource('peserta', PesertaController::class)
        ->parameters(['peserta' => 'peserta'])
        ->only(['index', 'show'])
        ->whereNumber('peserta');

    Route::middleware('role:admin')->group(function () {
        Route::resource('users', UserController::class)
            ->parameters(['users' => 'user'])
            ->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);

        Route::resource('peserta', PesertaController::class)
            ->parameters(['peserta' => 'peserta'])
            ->only(['create', 'store', 'edit', 'update', 'destroy'])
            ->whereNumber('peserta');

        Route::resource('program-diklat', ProgramDiklatController::class)
            ->parameters(['program-diklat' => 'program_diklat'])
            ->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);

        Route::resource('instruktur', InstrukturController::class)
            ->parameters(['instruktur' => 'instruktur'])
            ->only(['index', 'show', 'create', 'store', 'edit', 'update', 'destroy'])
            ->whereNumber('instruktur');

        Route::resource('penempatan', PenempatanPesertaController::class)
            ->parameters(['penempatan' => 'penempatan'])
            ->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);
    });

});
