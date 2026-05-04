<?php

namespace App\Services;

use App\Models\Instruktur;
use App\Models\PenempatanPeserta;
use App\Models\Peserta;
use App\Models\ProgramDiklat;
use App\Models\User;
use Illuminate\Database\Eloquent\Builder;

class DashboardService
{
    /**
     * @return array<string, int>
     */
    public function buildStats(User $user): array
    {
        $query = $this->buildRoleScopedQuery($user);

        $totalPenempatan = (clone $query)->count();
        $totalPesertaDitempatkan = (clone $query)->distinct('id_peserta')->count('id_peserta');
        $totalInstrukturAktif = (clone $query)->distinct('id_instruktur')->count('id_instruktur');
        $totalProgramAktif = (clone $query)->distinct('id_diklat')->count('id_diklat');

        $stats = [
            'total_penempatan' => $totalPenempatan,
            'total_peserta_ditempatkan' => $totalPesertaDitempatkan,
            'total_instruktur_aktif' => $totalInstrukturAktif,
            'total_program_aktif' => $totalProgramAktif,
        ];

        if ($user->role === 'admin') {
            $totalPeserta = Peserta::count();

            $stats['total_peserta'] = $totalPeserta;
            $stats['total_instruktur'] = Instruktur::count();
            $stats['total_diklat'] = ProgramDiklat::count();
            $stats['total_peserta_belum_ditempatkan'] = max(0, $totalPeserta - $totalPesertaDitempatkan);
            $stats['total_akun'] = User::count();
            $stats['total_penempatan_bulan_ini'] = PenempatanPeserta::query()
                ->whereYear('created_at', now()->year)
                ->whereMonth('created_at', now()->month)
                ->count();
        } else {
            $stats['total_penempatan_bulan_ini'] = (clone $query)
                ->whereYear('created_at', now()->year)
                ->whereMonth('created_at', now()->month)
                ->count();
        }

        return $stats;
    }

    /**
     * @return array{rows: array<int, array<string, mixed>>, pagination: array<string, int>, byProgram: array<int, array{label: string, total: int}>, byTrainer: array<int, array{label: string, total: int}>}
     */
    public function buildReportData(User $user, int $perPage = 10): array
    {
        $query = $this->buildRoleScopedQuery($user)->with(['peserta', 'programDiklat', 'instruktur']);

        $byProgram = (clone $query)
            ->get()
            ->groupBy('id_diklat')
            ->map(function ($rows) {
                return [
                    'label' => $rows->first()?->programDiklat?->nama_diklat ?? 'Tanpa Program',
                    'total' => $rows->count(),
                ];
            })
            ->sortByDesc('total')
            ->values()
            ->all();

        $byTrainer = (clone $query)
            ->get()
            ->groupBy('id_instruktur')
            ->map(function ($rows) {
                return [
                    'label' => $rows->first()?->instruktur?->nama_instruktur ?? 'Tanpa Instruktur',
                    'total' => $rows->count(),
                ];
            })
            ->sortByDesc('total')
            ->values()
            ->all();

        $penempatans = (clone $query)->latest('id_penempatan')->paginate($perPage);

        return [
            'rows' => $penempatans->items(),
            'pagination' => [
                'total' => $penempatans->total(),
                'currentPage' => $penempatans->currentPage(),
                'lastPage' => $penempatans->lastPage(),
            ],
            'byProgram' => $byProgram,
            'byTrainer' => $byTrainer,
        ];
    }

    private function buildRoleScopedQuery(User $user): Builder
    {
        $query = PenempatanPeserta::query();

        if ($user->role === 'instruktur') {
            $instrukturId = Instruktur::where('id_user', $user->id)->value('id_instruktur');
            if ($instrukturId) {
                $query->where('id_instruktur', $instrukturId);
            } else {
                $query->whereRaw('1 = 0');
            }
        }

        return $query;
    }
}
